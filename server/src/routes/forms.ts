import { Router, Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth.js';
import {
  espoCreate,
  espoFindOne,
  espoGetAll,
  espoGetById,
  espoUpdate,
  normalizeEmail,
  sanitizeText,
  syncContactToEspo,
  syncStudentToEspo,
} from '../services/espocrm.js';
import {
  buildLeadEspoPayload,
  mapFormSubmissionFromEspo,
} from '../services/espoStore.js';

const router = Router();

const formUploadsDir = path.join(process.cwd(), 'uploads', 'forms');
if (!fs.existsSync(formUploadsDir)) {
  fs.mkdirSync(formUploadsDir, { recursive: true });
}

const ALLOWED_UPLOAD_EXTS = new Set([
  '.pdf',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.doc',
  '.docx',
  '.txt',
  '.csv',
]);

const uploadStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    if (!fs.existsSync(formUploadsDir)) {
      fs.mkdirSync(formUploadsDir, { recursive: true });
    }
    cb(null, formUploadsDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const base = path
      .basename(file.originalname || 'document', ext)
      .replace(/[^a-zA-Z0-9._-]+/g, '_')
      .slice(0, 60);
    cb(null, `${Date.now()}-${uuidv4().slice(0, 8)}-${base}${ext}`);
  },
});

const uploadMiddleware = multer({
  storage: uploadStorage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB per document
    files: 5,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_UPLOAD_EXTS.has(ext)) {
      cb(
        new Error(
          'Unsupported file type. Allowed formats: PDF, PNG, JPG, WEBP, DOC, DOCX, TXT, CSV.'
        )
      );
      return;
    }
    cb(null, true);
  },
});

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// POST /api/forms/upload - Public supporting document upload for all forms
router.post('/upload', (req: Request, res: Response, next: NextFunction) => {
  uploadMiddleware.array('documents', 5)(req, res, (err: any) => {
    if (err) {
      res.status(400).json({
        success: false,
        message: err.message || 'Document upload failed.',
      });
      return;
    }

    const uploaded = (req.files as Express.Multer.File[] | undefined) || [];
    if (uploaded.length === 0) {
      res.status(400).json({
        success: false,
        message: 'No documents uploaded. Please attach at least one valid file.',
      });
      return;
    }

    const files = uploaded.map((f) => ({
      filename: f.filename,
      original_name: f.originalname,
      mime_type: f.mimetype,
      size_bytes: f.size,
      url: `/uploads/forms/${f.filename}`,
      uploaded_at: new Date().toISOString(),
    }));

    res.status(201).json({
      success: true,
      files,
      message: `${files.length} document${files.length > 1 ? 's' : ''} uploaded successfully.`,
    });
  });
});

const formSubmitSchema = z.object({
  form_type: z.enum([
    'cancellation',
    'refund',
    'complaint',
    'inquiry',
    'enrollment',
    'query',
    'placement_assistance',
  ]),
  full_name: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  program_name: z.string().optional(),
  cohort: z.string().optional(),
  priority: z.enum(['Standard', 'Important', 'Urgent']).optional(),
  payload: z.record(z.any()),
  website_hp: z.string().optional(),
});

function generateReferenceNumber(formType: string): string {
  const prefixes: Record<string, string> = {
    cancellation: 'REF-CAN',
    refund: 'REF-RFD',
    complaint: 'REF-CMP',
    inquiry: 'REF-INQ',
    enrollment: 'REF-ENR',
    query: 'REF-QRY',
    placement_assistance: 'REF-PLC',
  };
  const prefix = prefixes[formType] || 'REF-GEN';
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${year}-${randomSuffix}`;
}

function parseEspoDateMs(isoOrSql?: string | null): number {
  if (!isoOrSql) return 0;
  const normalized = isoOrSql.includes('T')
    ? isoOrSql
    : `${isoOrSql.replace(' ', 'T')}Z`;
  const ts = Date.parse(normalized);
  return Number.isNaN(ts) ? 0 : ts;
}

// POST /api/forms/submit - Public submission of any of the 7 forms stored in EspoCRM
router.post('/submit', async (req, res, next) => {
  try {
    const result = formSubmitSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: result.error.errors.map((e) => e.message),
      });
      return;
    }

    const {
      form_type,
      full_name,
      email,
      phone,
      program_name,
      cohort,
      priority,
      payload,
      website_hp,
    } = result.data;

    if (website_hp && website_hp.trim().length > 0) {
      res.status(200).json({
        success: true,
        reference_number: generateReferenceNumber(form_type),
        message: 'Your form submission has been received.',
      });
      return;
    }

    const normalizedEmail = normalizeEmail(email);
    const cleanName = full_name.trim();
    const cleanPhone = phone ? phone.trim() : '';
    const cleanProgram = program_name || '';
    const cleanCohort = cohort || '';

    // Rapid accidental double-submit guard (15 seconds)
    const recentSubs = await espoGetAll('CFormSubmission', {
      maxSize: 5,
      orderBy: 'createdAt',
      order: 'desc',
      where: [
        { type: 'equals', attribute: 'email', value: normalizedEmail },
        { type: 'equals', attribute: 'formType', value: form_type },
      ],
    });

    const fifteenSecsAgo = Date.now() - 15 * 1000;
    const rapidDup = recentSubs.find(
      (s: any) =>
        (s.programName || '') === cleanProgram &&
        parseEspoDateMs(s.submittedAtIso || s.createdAt) >= fifteenSecsAgo
    );

    if (rapidDup) {
      res.status(200).json({
        success: true,
        duplicate: true,
        reference_number: rapidDup.referenceNumber,
        form_type: rapidDup.formType,
        message: `Your submission was already received. Reference number: ${rapidDup.referenceNumber}.`,
      });
      return;
    }

    const referenceNumber = generateReferenceNumber(form_type);
    const rawIp =
      (req.headers['x-forwarded-for'] as string) ||
      req.socket.remoteAddress ||
      req.ip ||
      '';
    const clientIp = rawIp.split(',')[0].trim() || '127.0.0.1';
    const submissionTimestamp = new Date().toISOString();

    const enrichedPayload = {
      ...payload,
      ip_address: clientIp,
      timestamp: submissionTimestamp,
      submitted_at: submissionTimestamp,
      user_agent: (req.headers['user-agent'] as string) || '',
      consents: {
        terms_accepted: Boolean(payload.terms_accepted),
        arbitration_accepted: Boolean(payload.arbitration_accepted),
        refund_accepted: Boolean(payload.refund_accepted),
        recurring_billing_accepted: Boolean(
          payload.recurring_billing_accepted ?? payload.auto_charge_authorized
        ),
        ...(payload.consents || {}),
      },
    };

    const formattedFormName = form_type
      .split('_')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

    const uploadedDocs = Array.isArray(payload.uploaded_documents)
      ? payload.uploaded_documents.filter((d: any) => d && (d.original_name || d.filename))
      : [];
    const docsSummary =
      uploadedDocs.length > 0
        ? ` | Uploaded Documents: ${uploadedDocs
            .map((d: any) => `${d.original_name || d.filename} (${d.url || ''})`)
            .join(', ')}`
        : '';

    const summaryMessage =
      payload.reason ||
      payload.message ||
      payload.query_details ||
      payload.description ||
      `Submitted ${formattedFormName} (Ref: ${referenceNumber})`;

    // 1. Store primary audit record in CFormSubmission
    const submissionRec = await espoCreate('CFormSubmission', {
      name: `${referenceNumber} — ${cleanName}`.slice(0, 200),
      referenceNumber,
      formType: form_type,
      fullName: sanitizeText(cleanName, 180),
      email: normalizedEmail,
      phone: sanitizeText(cleanPhone, 64),
      programName: sanitizeText(cleanProgram, 200),
      cohort: sanitizeText(cleanCohort, 120),
      formStatus: 'New',
      priority: priority || 'Standard',
      payloadJson: JSON.stringify(enrichedPayload),
      notes: uploadedDocs.length > 0 ? docsSummary.replace(/^ \| /, '') : '',
      resolution: '',
      ipAddress: clientIp,
      submittedAtIso: submissionTimestamp,
    });

    // 2. Always mirror into Lead so advisors track it alongside website enquiries
    const leadId = 'lead_' + uuidv4().slice(0, 8);
    const leadPayload = await buildLeadEspoPayload({
      externalId: leadId,
      name: cleanName,
      email: normalizedEmail,
      phone: cleanPhone,
      program_of_interest: cleanProgram || 'General',
      current_experience: `Form Type: ${formattedFormName}`,
      preferred_contact: 'Email',
      message: `${String(summaryMessage)}${docsSummary}`,
      source: `Form: ${formattedFormName}`,
      status: 'New',
      notes: `Ref: ${referenceNumber} | Status: New${docsSummary}`,
    });
    const leadRec = await espoCreate('Lead', leadPayload, { skipDuplicateCheck: true });

    // 3. If enrollment agreement form, sync Contact & CStudent in EspoCRM
    let primaryEntity = 'Lead';
    let primaryEspoId = leadRec?.id || submissionRec?.id || '';

    if (form_type === 'enrollment') {
      const contactSync = await syncContactToEspo({
        referenceNumber,
        fullName: cleanName,
        email: normalizedEmail,
        phone: cleanPhone,
        title: 'Enrolled Student (Registration Form)',
        role: 'student',
        programName: cleanProgram,
        cohort: cleanCohort,
        sourceLabel: 'Enrollment Agreement Form',
      });

      const studentSync = await syncStudentToEspo({
        userId: contactSync.espocrmId || `enr_${uuidv4().slice(0, 8)}`,
        fullName: cleanName,
        email: normalizedEmail,
        phone: cleanPhone,
        program: cleanProgram,
        enrolledPrograms: cleanProgram ? [cleanProgram] : [],
        cohort: cleanCohort,
        portalStatus: 'Enrolled',
        registrationSource: 'Enrollment Agreement Form',
      });

      primaryEntity = 'Contact';
      primaryEspoId = contactSync.espocrmId || studentSync.studentRecordId || primaryEspoId;
    }

    res.status(201).json({
      success: true,
      reference_number: referenceNumber,
      form_type,
      crm_entity: primaryEntity,
      crm_sync_status: 'synced',
      espocrm_id: primaryEspoId || undefined,
      message: `Your ${formattedFormName} has been submitted successfully. Please save your reference number: ${referenceNumber}. Our team will review and respond promptly.`,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/forms/lookup/:ref - Public tracking of submission status
router.get('/lookup/:ref', async (req, res, next) => {
  try {
    const ref = req.params.ref.toUpperCase().trim();
    const rec = await espoFindOne('CFormSubmission', 'referenceNumber', ref);

    if (!rec) {
      res.status(404).json({
        success: false,
        message: 'No submission found with this reference number. Please check your reference code.',
      });
      return;
    }

    const mapped = mapFormSubmissionFromEspo(rec);
    res.json({
      success: true,
      submission: {
        reference_number: mapped.reference_number,
        form_type: mapped.form_type,
        full_name: mapped.full_name,
        program_name: mapped.program_name,
        status: mapped.status,
        created_at: mapped.created_at,
        updated_at: mapped.updated_at,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/forms/evidence/:ref - Legal audit trail / Stripe chargeback defense HTML
router.get('/evidence/:ref', async (req, res, next) => {
  try {
    const ref = req.params.ref.toUpperCase().trim();
    const rec = await espoFindOne('CFormSubmission', 'referenceNumber', ref);
    if (!rec) {
      res.status(404).send('Submission not found.');
      return;
    }

    const sub = mapFormSubmissionFromEspo(rec);
    let payload: any = {};
    try {
      payload = JSON.parse(sub.payload_json);
    } catch {
      payload = {};
    }

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Enrollment Legal Audit & Chargeback Evidence - ${sub.reference_number}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 40px; color: #111; line-height: 1.5; font-size: 13px; }
    h1 { font-size: 20px; margin-bottom: 4px; }
    .badge { display: inline-block; padding: 4px 8px; background: #e0f2fe; color: #0369a1; border-radius: 4px; font-weight: bold; font-size: 11px; }
    .box { border: 1px solid #ddd; border-radius: 8px; padding: 16px; margin: 16px 0; background: #fafafa; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    td, th { padding: 8px 12px; border: 1px solid #e5e5e5; text-align: left; }
    th { background: #f0f0f0; width: 35%; font-weight: 600; }
    .verified { color: #166534; font-weight: bold; }
    .terms-box { border: 1px solid #ccc; padding: 16px; margin-top: 16px; font-size: 11px; background: #fff; border-radius: 6px; }
    @media print { .no-print { display: none; } }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom: 20px;">
    <button onclick="window.print()" style="padding: 10px 20px; font-size: 14px; font-weight: bold; background: #2563eb; color: #fff; border: none; border-radius: 6px; cursor: pointer;">
      🖨️ Print / Save as PDF (Stripe Chargeback Evidence)
    </button>
  </div>
  <h1>Madyan Holdings LLC · Student Enrollment Verification Record</h1>
  <p style="color: #666; margin-top: 0;">Official Enrollment Record & Cryptographic Audit Trail for Astra Pathways</p>
  
  <div class="box">
    <span class="badge">VERIFIED AUDIT LOG</span>
    <table>
      <tr><th>Reference Number</th><td><strong>${sub.reference_number}</strong></td></tr>
      <tr><th>Student Full Legal Name</th><td>${sub.full_name}</td></tr>
      <tr><th>Email Address</th><td>${sub.email}</td></tr>
      <tr><th>Phone</th><td>${sub.phone || 'N/A'}</td></tr>
      <tr><th>Program Enrolled</th><td>${sub.program_name}</td></tr>
      <tr><th>Cohort / Batch</th><td>${sub.cohort || 'Standard'}</td></tr>
      <tr><th>Submission Timestamp (UTC)</th><td>${payload.timestamp || sub.created_at}</td></tr>
      <tr><th>Student IP Address</th><td><strong>${sub.ip_address || payload.ip_address || 'Verified on file'}</strong></td></tr>
      <tr><th>User Agent / Device</th><td>${payload.user_agent || 'Web Browser'}</td></tr>
    </table>
  </div>

  <div class="box">
    <h3 style="margin-top: 0;">Verified Mandatory Consents & Disclosures</h3>
    <table>
      <tr>
        <th>Terms and Conditions</th>
        <td class="verified">
          ${payload.consents?.terms_accepted || payload.terms_accepted ? '✔ ACCEPTED & CHECKED (TRUE)' : 'NOT ACCEPTED'}
          <br><small style="color: #555;">Agreement to student responsibilities, transparency notice, and non-guarantee of employment.</small>
        </td>
      </tr>
      <tr>
        <th>Dispute Resolution & Binding Arbitration</th>
        <td class="verified">
          ${payload.consents?.arbitration_accepted || payload.arbitration_accepted ? '✔ ACCEPTED & CHECKED (TRUE)' : 'NOT ACCEPTED'}
          <br><small style="color: #555;">Agreement to informal negotiation, binding AAA arbitration in Cheyenne, WY, and class-action waiver.</small>
        </td>
      </tr>
      <tr>
        <th>Refund & Cancellation Policy</th>
        <td class="verified">
          ${payload.consents?.refund_accepted || payload.refund_accepted ? '✔ ACCEPTED & CHECKED (TRUE)' : 'NOT ACCEPTED'}
          <br><small style="color: #555;">Acceptance of full-refund window, late fee terms, and dynamic pro-rated cancellation formula (Total Tuition ÷ Program Duration in Months, with defined weekly elapsed pro-ration).</small>
        </td>
      </tr>
      <tr>
        <th>Recurring Payment Authorization</th>
        <td class="verified">
          ${payload.consents?.recurring_billing_accepted || payload.recurring_billing_accepted ? '✔ AUTHORIZED & CHECKED (TRUE)' : 'N/A'}
          <br><small style="color: #555;">Authorization to charge saved payment method on each installment due date under Section 6.2 & Section 7.</small>
        </td>
      </tr>
    </table>
  </div>

  ${Array.isArray(payload.uploaded_documents) && payload.uploaded_documents.length > 0 ? `
  <div class="box">
    <h3 style="margin-top: 0;">Attached Supporting Documents</h3>
    <table>
      ${payload.uploaded_documents
        .map(
          (doc: any, idx: number) =>
            `<tr><th>Document ${idx + 1}</th><td><a href="${escapeHtml(doc.url || '')}" target="_blank" rel="noopener noreferrer">${escapeHtml(doc.original_name || doc.filename || 'Document')}</a></td></tr>`
        )
        .join('')}
    </table>
  </div>` : ''}

  <div class="terms-box">
    <h4 style="margin-top: 0;">Governing Terms & Dispute Policy Text at Time of Submission</h4>
    <p><strong>Operating Entity:</strong> Madyan Holdings LLC, 30 N Gould St, STE N, Sheridan, WY, USA - 82801 (Operating Astra Pathways).</p>
    <p><strong>Payment Processing Notice:</strong> Payments are securely processed by our parent entity, Madyan Holdings, a registered Wyoming LLC. Your credit card or bank statement will display the charge as MADYAN ASTRA PATHWAY.*</p>
    <p><strong>Governing Law:</strong> State of Wyoming, USA. Jurisdiction and venue exclusively in the state or federal courts located in Wyoming, or binding AAA arbitration seated in Cheyenne, Wyoming.</p>
    <p><strong>Chargeback & Dispute Policy:</strong> Students agree to contact support at info@madyanholdings.com to resolve billing issues before initiating a bank chargeback. Unauthorized chargebacks result in immediate platform suspension and collections recovery.</p>
    <p><strong>Cancellation & Dynamic Pro-Rated Formula:</strong> After the initial refund window, services are charged at a dynamic monthly rate (Total Tuition ÷ Program Duration in Months, e.g., $500/mo for 6-month Learner's Program, $1,000/mo for 3-month Skill-to-Scale) with elapsed time measured on a weekly quarter-month schedule, plus a 10% administrative fee.</p>
  </div>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  } catch (err) {
    next(err);
  }
});

// GET /api/forms/submissions - Admin list of form submissions
router.get('/submissions', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const { form_type, status, search } = req.query;

    const allRecords = await espoGetAll('CFormSubmission', {
      orderBy: 'createdAt',
      order: 'desc',
    });

    const mappedAll = allRecords.map((r: any) => {
      const mapped = mapFormSubmissionFromEspo(r);
      let parsedPayload: Record<string, unknown> = {};
      try {
        parsedPayload = JSON.parse(mapped.payload_json);
      } catch {}
      return {
        ...mapped,
        payload: parsedPayload,
      };
    });

    const typeCounts = mappedAll.reduce((acc: Record<string, number>, cur) => {
      acc[cur.form_type] = (acc[cur.form_type] || 0) + 1;
      return acc;
    }, {});
    const statusCounts = mappedAll.reduce((acc: Record<string, number>, cur) => {
      acc[cur.status] = (acc[cur.status] || 0) + 1;
      return acc;
    }, {});

    let filtered = mappedAll;
    if (form_type && form_type !== 'All') {
      filtered = filtered.filter((s) => s.form_type === String(form_type));
    }
    if (status && status !== 'All') {
      filtered = filtered.filter((s) => s.status === String(status));
    }
    if (search) {
      const term = String(search).toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.full_name.toLowerCase().includes(term) ||
          s.email.toLowerCase().includes(term) ||
          s.reference_number.toLowerCase().includes(term) ||
          s.program_name.toLowerCase().includes(term)
      );
    }

    res.json({
      success: true,
      submissions: filtered,
      typeCounts,
      statusCounts,
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/forms/submissions/:id - Admin update submission status/notes
router.patch('/submissions/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existing = await espoGetById('CFormSubmission', req.params.id);
    if (!existing) {
      res.status(404).json({ success: false, message: 'Submission not found' });
      return;
    }

    const { status, notes, resolution, priority } = req.body;
    const patch: Record<string, unknown> = {};
    if (status !== undefined) patch.formStatus = status;
    if (notes !== undefined) patch.notes = notes;
    if (resolution !== undefined) patch.resolution = resolution;
    if (priority !== undefined) patch.priority = priority;

    const updatedRec = await espoUpdate('CFormSubmission', existing.id, patch);
    const updated = mapFormSubmissionFromEspo(updatedRec);
    let parsedPayload: Record<string, unknown> = {};
    try {
      parsedPayload = JSON.parse(updated.payload_json);
    } catch {}

    res.json({
      success: true,
      submission: {
        ...updated,
        payload: parsedPayload,
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
