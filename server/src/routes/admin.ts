import { Router } from 'express';
import { db } from '../db/index.js';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth.js';
import {
  checkEspoCrmHealth,
  syncFormSubmissionToEspoCrm,
  syncLeadToEspoCrm,
  syncUserSnapshotToEspoCrm,
} from '../services/espocrm.js';

const router = Router();

router.use(authenticateToken);
router.use(requireAdmin);

// GET /api/admin/metrics
router.get('/metrics', (_req: AuthRequest, res) => {
  const totalLeads = (db.prepare('SELECT COUNT(*) as count FROM leads').get() as any).count;
  const newLeads = (db.prepare("SELECT COUNT(*) as count FROM leads WHERE status = 'New'").get() as any).count;
  const activePrograms = (db.prepare('SELECT COUNT(*) as count FROM programs WHERE published = 1').get() as any).count;
  const publishedBlogs = (db.prepare('SELECT COUNT(*) as count FROM blogs WHERE published = 1').get() as any).count;
  const totalStudents = (db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'student'").get() as any).count;
  const totalSubmissions = (db.prepare("SELECT COUNT(*) as count FROM student_assignments WHERE status != 'Pending'").get() as any).count;

  // Real recent activity events
  const recentLeads = db.prepare(`
    SELECT id, name, program_of_interest, created_at, 'lead' as type
    FROM leads ORDER BY created_at DESC LIMIT 4
  `).all() as any[];

  const recentSubmissions = db.prepare(`
    SELECT a.id, u.name as student_name, a.title, a.submitted_at as created_at, 'submission' as type
    FROM student_assignments a
    JOIN users u ON a.user_id = u.id
    WHERE a.submitted_at IS NOT NULL
    ORDER BY a.submitted_at DESC LIMIT 3
  `).all() as any[];

  res.json({
    success: true,
    metrics: {
      totalLeads,
      newLeads,
      activePrograms,
      publishedBlogs,
      totalStudents,
      totalSubmissions
    },
    recentActivity: [...recentLeads, ...recentSubmissions].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 6)
  });
});

// GET /api/admin/students
router.get('/students', (_req: AuthRequest, res) => {
  const students = db.prepare(`
    SELECT u.id, u.name, u.email, u.phone, u.bio, u.created_at,
      COUNT(e.id) as enrolled_count
    FROM users u
    LEFT JOIN student_enrollments e ON u.id = e.user_id
    WHERE u.role = 'student'
    GROUP BY u.id
    ORDER BY u.created_at DESC
  `).all();

  res.json({ success: true, students });
});

// GET /api/admin/assignments
router.get('/assignments', (_req: AuthRequest, res) => {
  const assignments = db.prepare(`
    SELECT a.*, u.name as student_name, u.email as student_email, p.title as program_title
    FROM student_assignments a
    JOIN users u ON a.user_id = u.id
    JOIN programs p ON a.program_id = p.id
    ORDER BY CASE WHEN a.status = 'Submitted' THEN 0 ELSE 1 END, a.submitted_at DESC
  `).all();

  res.json({ success: true, assignments });
});

// PATCH /api/admin/assignments/:id/review
router.patch('/assignments/:id/review', (req: AuthRequest, res) => {
  const { feedback, score, status } = req.body;

  db.prepare(`
    UPDATE student_assignments SET
      feedback = COALESCE(?, feedback),
      score = COALESCE(?, score),
      status = COALESCE(?, status)
    WHERE id = ?
  `).run(feedback, score, status || 'Reviewed', req.params.id);

  const updated = db.prepare(`
    SELECT a.*, u.name as student_name, p.title as program_title
    FROM student_assignments a
    JOIN users u ON a.user_id = u.id
    JOIN programs p ON a.program_id = p.id
    WHERE a.id = ?
  `).get(req.params.id);

  res.json({ success: true, assignment: updated });
});

// GET /api/admin/crm/status
router.get('/crm/status', async (_req: AuthRequest, res) => {
  const crm = await checkEspoCrmHealth();
  const countByStatus = (table: string, extraWhere = '') =>
    db
      .prepare(`SELECT espocrm_sync_status as status, COUNT(*) as count FROM ${table} ${extraWhere} GROUP BY espocrm_sync_status`)
      .all() as { status: string; count: number }[];

  res.json({
    success: true,
    crm,
    queue: {
      leads: countByStatus('leads'),
      forms: countByStatus('forms_submissions'),
      students: countByStatus('users', "WHERE role = 'student'"),
    },
  });
});

// POST /api/admin/crm/sync-pending
router.post('/crm/sync-pending', async (_req: AuthRequest, res) => {
  const health = await checkEspoCrmHealth();
  if (!health.configured || !health.reachable) {
    res.status(503).json({
      success: false,
      message: health.error || 'EspoCRM instance is not configured or reachable.',
      crm: health,
    });
    return;
  }

  let synced = 0;
  let failed = 0;

  const pendingStudents = db
    .prepare("SELECT * FROM users WHERE role = 'student' AND COALESCE(espocrm_sync_status, 'pending') != 'synced'")
    .all() as any[];

  for (const stu of pendingStudents) {
    const r = await syncUserSnapshotToEspoCrm(db, stu.id, {
      registrationSource: 'Admin Backlog CRM Sync',
    });
    if (r.syncStatus === 'synced') synced++;
    else failed++;
  }

  const pendingLeads = db
    .prepare("SELECT * FROM leads WHERE COALESCE(espocrm_sync_status, 'pending') != 'synced'")
    .all() as any[];

  for (const lead of pendingLeads) {
    const r = await syncLeadToEspoCrm({
      localId: lead.id,
      fullName: lead.name,
      email: lead.email,
      phone: lead.phone || '',
      programOfInterest: lead.program_of_interest || 'General',
      currentExperience: lead.current_experience || '',
      preferredContact: lead.preferred_contact || 'Email',
      bestTimeToConnect: lead.best_time_to_connect || '',
      message: lead.message || '',
      sourceLabel: lead.source || 'Website',
      status: lead.status || 'New',
      notes: lead.notes || '',
    });
    db.prepare('UPDATE leads SET espocrm_id = ?, espocrm_sync_status = ?, espocrm_last_error = ? WHERE id = ?')
      .run(r.espocrmId, r.syncStatus, r.error || '', lead.id);
    if (r.syncStatus === 'synced') synced++;
    else failed++;
  }

  const pendingForms = db
    .prepare("SELECT * FROM forms_submissions WHERE COALESCE(espocrm_sync_status, 'pending') != 'synced'")
    .all() as any[];

  for (const sub of pendingForms) {
    let parsedPayload: Record<string, unknown> = {};
    try {
      parsedPayload = JSON.parse(sub.payload);
    } catch {}
    const { primary: r } = await syncFormSubmissionToEspoCrm({
      id: sub.id,
      referenceNumber: sub.reference_number,
      formType: String(sub.form_type),
      fullName: sub.full_name,
      email: sub.email,
      phone: sub.phone || '',
      programName: sub.program_name || '',
      cohort: sub.cohort || '',
      priority: sub.priority || 'Standard',
      status: sub.status || 'New',
      payload: parsedPayload,
    });
    db.prepare('UPDATE forms_submissions SET espocrm_id = ?, espocrm_entity = ?, espocrm_sync_status = ?, espocrm_last_error = ? WHERE id = ?')
      .run(r.espocrmId, r.entity, r.syncStatus, r.error || '', sub.id);
    if (r.syncStatus === 'synced') synced++;
    else failed++;
  }

  res.json({
    success: true,
    synced,
    failed,
  });
});

export default router;
