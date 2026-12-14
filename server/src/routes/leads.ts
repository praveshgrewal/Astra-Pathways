import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth.js';
import {
  espoCreate,
  espoDelete,
  espoGetAll,
  espoResolveRecord,
  espoUpdate,
  mapLocalLeadStatus,
  normalizeEmail,
} from '../services/espocrm.js';
import { buildLeadEspoPayload, mapLeadFromEspo } from '../services/espoStore.js';

const router = Router();

const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  program_of_interest: z.string().optional(),
  current_experience: z.string().optional(),
  preferred_contact: z.string().optional(),
  best_time_to_connect: z.string().optional(),
  message: z.string().max(2000, 'Message is too long').optional(),
  source: z.string().optional(),
  consent: z.boolean().optional(),
  uploaded_documents: z
    .array(
      z.object({
        original_name: z.string(),
        url: z.string(),
        size_bytes: z.number().optional(),
      })
    )
    .optional(),
  website_hp: z.string().optional(),
});

function parseEspoDateMs(isoOrSql?: string | null): number {
  if (!isoOrSql) return 0;
  const normalized = isoOrSql.includes('T')
    ? isoOrSql
    : `${isoOrSql.replace(' ', 'T')}Z`;
  const ts = Date.parse(normalized);
  return Number.isNaN(ts) ? 0 : ts;
}

// POST /api/leads - Public inquiry submission directly persisted in EspoCRM
router.post('/', async (req, res, next) => {
  try {
    const result = leadSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: result.error.errors.map((e) => e.message),
      });
      return;
    }

    const {
      name,
      email,
      phone,
      program_of_interest,
      current_experience,
      preferred_contact,
      best_time_to_connect,
      message,
      source,
      consent,
      uploaded_documents,
      website_hp,
    } = result.data;

    // Spam Honeypot Check
    if (website_hp && website_hp.trim().length > 0) {
      res.status(200).json({
        success: true,
        message: 'Thank you for your enquiry. We will be in touch shortly.',
      });
      return;
    }

    const normalizedEmail = normalizeEmail(email);

    // Deduplication guard: check recent Lead for same email in last 2 minutes
    const recentForEmail = await espoGetAll('Lead', {
      maxSize: 5,
      orderBy: 'createdAt',
      order: 'desc',
      where: [{ type: 'equals', attribute: 'emailAddress', value: normalizedEmail }],
    });
    const twoMinutesAgo = Date.now() - 2 * 60 * 1000;
    const recentDup = recentForEmail.find((r: any) => parseEspoDateMs(r.createdAt) >= twoMinutesAgo);
    if (recentDup) {
      res.status(200).json({
        success: true,
        duplicate: true,
        message: 'We have received your recent enquiry. An advisor will contact you soon.',
      });
      return;
    }

    const leadId = 'lead_' + uuidv4().slice(0, 8);
    const docsList =
      Array.isArray(uploaded_documents) && uploaded_documents.length > 0
        ? `Attached documents: ${uploaded_documents.map((d) => `${d.original_name} (${d.url})`).join(', ')}`
        : '';
    const notesParts = [
      consent !== undefined ? `Consent given: ${Boolean(consent)}` : '',
      docsList,
    ].filter(Boolean);
    const payload = await buildLeadEspoPayload({
      externalId: leadId,
      name: name.trim(),
      email: normalizedEmail,
      phone: phone ? phone.trim() : '',
      program_of_interest: program_of_interest || 'General Inquiry',
      current_experience: current_experience || 'Not specified',
      preferred_contact: preferred_contact || 'Email',
      best_time_to_connect: best_time_to_connect || 'Anytime',
      message: [message ? message.trim() : '', docsList].filter(Boolean).join('\n\n'),
      source: source || 'Website Contact Form',
      status: 'New',
      notes: notesParts.join(' | '),
    });

    const created = await espoCreate('Lead', payload, { skipDuplicateCheck: true });

    res.status(201).json({
      success: true,
      lead_id: leadId,
      crm_sync_status: 'synced',
      espocrm_id: created?.id || undefined,
      message:
        'Thank you for reaching out to Astra Pathways! Our academic team will be in touch with you shortly.',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/leads (Admin only)
router.get('/', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const { status, search } = req.query;

    const allRecords = await espoGetAll('Lead', {
      orderBy: 'createdAt',
      order: 'desc',
    });

    const allLeads = allRecords.map(mapLeadFromEspo);

    const counts = allLeads.reduce((acc: Record<string, number>, cur) => {
      const s = cur.status || 'New';
      acc[s] = (acc[s] || 0) + 1;
      return acc;
    }, {});

    let filtered = allLeads;
    if (status && status !== 'All') {
      filtered = filtered.filter((l) => l.status === String(status));
    }
    if (search) {
      const term = String(search).toLowerCase();
      filtered = filtered.filter(
        (l) =>
          l.name.toLowerCase().includes(term) ||
          l.email.toLowerCase().includes(term) ||
          l.phone.toLowerCase().includes(term) ||
          l.program_of_interest.toLowerCase().includes(term)
      );
    }

    res.json({
      success: true,
      leads: filtered,
      counts,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/leads/export/csv (Admin only)
router.get('/export/csv', authenticateToken, requireAdmin, async (_req: AuthRequest, res, next) => {
  try {
    const records = await espoGetAll('Lead', {
      orderBy: 'createdAt',
      order: 'desc',
    });
    const leads = records.map(mapLeadFromEspo);

    const headers = [
      'ID',
      'Date',
      'Name',
      'Email',
      'Phone',
      'Program of Interest',
      'Experience',
      'Contact Method',
      'Status',
      'Notes',
      'Follow-up Date',
    ];
    const rows = leads.map((l) => [
      l.id,
      l.created_at || '',
      `"${(l.name || '').replace(/"/g, '""')}"`,
      `"${(l.email || '').replace(/"/g, '""')}"`,
      `"${(l.phone || '').replace(/"/g, '""')}"`,
      `"${(l.program_of_interest || '').replace(/"/g, '""')}"`,
      `"${(l.current_experience || '').replace(/"/g, '""')}"`,
      `"${(l.preferred_contact || '').replace(/"/g, '""')}"`,
      l.status,
      `"${(l.notes || '').replace(/"/g, '""')}"`,
      l.follow_up_date || '',
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="astra_pathways_leads.csv"');
    res.send(csvContent);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/leads/:id (Admin only)
router.patch('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existing = await espoResolveRecord('Lead', req.params.id, 'cExternalId');
    if (!existing) {
      res.status(404).json({ success: false, message: 'Lead record not found' });
      return;
    }

    const { status, notes, follow_up_date, assigned_to } = req.body;
    const patch: Record<string, unknown> = {};
    if (status !== undefined) {
      patch.cAstraStatus = status;
      patch.status = mapLocalLeadStatus(status);
    }
    if (notes !== undefined) patch.cNotes = notes;
    if (follow_up_date !== undefined) patch.cFollowUpDate = follow_up_date;
    if (assigned_to !== undefined) patch.cAssignedToName = assigned_to;

    const updated = await espoUpdate('Lead', existing.id, patch);
    res.json({ success: true, lead: mapLeadFromEspo(updated) });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/leads/:id (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existing = await espoResolveRecord('Lead', req.params.id, 'cExternalId');
    if (!existing) {
      res.status(404).json({ success: false, message: 'Lead record not found' });
      return;
    }
    await espoDelete('Lead', existing.id);
    res.json({ success: true, message: 'Lead record removed' });
  } catch (err) {
    next(err);
  }
});

export default router;
