import { Router } from 'express';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth.js';
import {
  buildPublicStudentSelect,
  checkEspoCrmHealth,
  espoGetAll,
  espoResolveRecord,
  espoUpdate,
  getEspoConfig,
} from '../services/espocrm.js';
import {
  mapAssignmentFromEspo,
  mapBlogFromEspo,
  mapLeadFromEspo,
  mapProgramFromEspo,
  mapStudentUserFromEspo,
  refreshStudentCrmAggregates,
} from '../services/espoStore.js';

const router = Router();

router.use(authenticateToken);
router.use(requireAdmin);

// GET /api/admin/metrics
router.get('/metrics', async (_req: AuthRequest, res, next) => {
  try {
    const studentEntity = getEspoConfig().studentEntity || 'CStudent';
    const [rawLeads, rawPrograms, rawBlogs, rawStudents, rawAssignments] =
      await Promise.all([
        espoGetAll('Lead', { orderBy: 'createdAt', order: 'desc' }),
        espoGetAll('CProgram', { maxSize: 200 }),
        espoGetAll('CBlog', { maxSize: 200 }),
        espoGetAll(studentEntity, {
          maxSize: 500,
          select: buildPublicStudentSelect(),
        }),
        espoGetAll('CAssignment', { orderBy: 'modifiedAt', order: 'desc' }),
      ]);

    const leads = rawLeads.map(mapLeadFromEspo);
    const totalLeads = leads.length;
    const newLeads = leads.filter((l) => l.status === 'New').length;
    const activePrograms = rawPrograms
      .map(mapProgramFromEspo)
      .filter((p) => p.published).length;
    const publishedBlogs = rawBlogs
      .map(mapBlogFromEspo)
      .filter((b) => b.published).length;

    const studentUsers = rawStudents
      .map((s) => mapStudentUserFromEspo(s, false))
      .filter((u) => u.role !== 'admin');
    const totalStudents = studentUsers.length;

    const mappedAssignments = rawAssignments.map(mapAssignmentFromEspo);
    const totalSubmissions = mappedAssignments.filter(
      (a) => a.status !== 'Pending'
    ).length;

    const recentLeads = leads.slice(0, 4).map((l) => ({
      id: l.id,
      name: l.name,
      program_of_interest: l.program_of_interest,
      created_at: l.created_at,
      type: 'lead',
    }));

    const recentSubmissions = mappedAssignments
      .filter((a) => Boolean(a.submitted_at))
      .slice(0, 3)
      .map((a) => ({
        id: a.id,
        student_name: a.student_name,
        title: a.title,
        created_at: a.submitted_at,
        type: 'submission',
      }));

    res.json({
      success: true,
      metrics: {
        totalLeads,
        newLeads,
        activePrograms,
        publishedBlogs,
        totalStudents,
        totalSubmissions,
      },
      recentActivity: [...recentLeads, ...recentSubmissions]
        .sort(
          (a, b) =>
            new Date(b.created_at || 0).getTime() -
            new Date(a.created_at || 0).getTime()
        )
        .slice(0, 6),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/students
router.get('/students', async (_req: AuthRequest, res, next) => {
  try {
    const studentEntity = getEspoConfig().studentEntity || 'CStudent';
    const [rawStudents, rawEnrollments] = await Promise.all([
      espoGetAll(studentEntity, {
        orderBy: 'createdAt',
        order: 'desc',
        select: buildPublicStudentSelect(),
      }),
      espoGetAll('CEnrollment', { maxSize: 1000 }),
    ]);

    const enrollmentsByUser = new Map<string, number>();
    for (const e of rawEnrollments) {
      if (e.userId) {
        enrollmentsByUser.set(e.userId, (enrollmentsByUser.get(e.userId) || 0) + 1);
      }
    }

    const students = rawStudents
      .map((s) => mapStudentUserFromEspo(s, false))
      .filter((u) => u.role !== 'admin')
      .map((u) => ({
        id: u.id,
        espocrm_id: u.espocrm_id,
        crm_contact_id: u.crm_contact_id,
        name: u.name,
        email: u.email,
        phone: u.phone,
        bio: u.bio,
        created_at: u.created_at,
        enrolled_count: enrollmentsByUser.get(u.id) || 0,
      }));

    res.json({ success: true, students });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/assignments
router.get('/assignments', async (_req: AuthRequest, res, next) => {
  try {
    const [rawAssignments, rawPrograms] = await Promise.all([
      espoGetAll('CAssignment', {
        orderBy: 'modifiedAt',
        order: 'desc',
      }),
      espoGetAll('CProgram', { maxSize: 200 }),
    ]);

    const programTitles = new Map<string, string>();
    for (const p of rawPrograms) {
      const mapped = mapProgramFromEspo(p);
      programTitles.set(mapped.id, mapped.title);
    }

    const assignments = rawAssignments
      .map((a) => {
        const mapped = mapAssignmentFromEspo(a);
        return {
          ...mapped,
          program_title:
            mapped.program_title || programTitles.get(mapped.program_id) || mapped.program_id,
        };
      })
      .sort((a, b) => {
        if (a.status === 'Submitted' && b.status !== 'Submitted') return -1;
        if (b.status === 'Submitted' && a.status !== 'Submitted') return 1;
        return (
          new Date(b.submitted_at || 0).getTime() -
          new Date(a.submitted_at || 0).getTime()
        );
      });

    res.json({ success: true, assignments });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/assignments/:id/review
router.patch('/assignments/:id/review', async (req: AuthRequest, res, next) => {
  try {
    const existing = await espoResolveRecord('CAssignment', req.params.id);
    if (!existing) {
      res.status(404).json({ success: false, message: 'Assignment not found' });
      return;
    }

    const { feedback, score, status } = req.body;
    const patch: Record<string, unknown> = {
      assignmentStatus: status || existing.assignmentStatus || 'Reviewed',
    };
    if (feedback !== undefined) patch.feedback = feedback;
    if (score !== undefined) patch.score = score;

    const updatedRec = await espoUpdate('CAssignment', existing.id, patch);
    if (existing.userId) {
      await refreshStudentCrmAggregates(existing.userId);
    }

    res.json({ success: true, assignment: mapAssignmentFromEspo(updatedRec) });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/crm/status
router.get('/crm/status', async (_req: AuthRequest, res, next) => {
  try {
    const studentEntity = getEspoConfig().studentEntity || 'CStudent';
    const [crm, leads, forms, students, programs, enrollments, assignments] =
      await Promise.all([
        checkEspoCrmHealth(),
        espoGetAll('Lead', { maxSize: 200 }),
        espoGetAll('CFormSubmission', { maxSize: 200 }),
        espoGetAll(studentEntity, { maxSize: 200, select: ['id', 'userRole'] }),
        espoGetAll('CProgram', { maxSize: 200, select: ['id'] }),
        espoGetAll('CEnrollment', { maxSize: 200, select: ['id'] }),
        espoGetAll('CAssignment', { maxSize: 200, select: ['id'] }),
      ]);

    const studentCount = students.filter((s: any) => s.userRole !== 'admin').length;

    res.json({
      success: true,
      mode: 'espocrm-only',
      crm,
      counts: {
        leads: leads.length,
        forms: forms.length,
        students: studentCount,
        programs: programs.length,
        enrollments: enrollments.length,
        assignments: assignments.length,
      },
      queue: {
        leads: [{ status: 'synced', count: leads.length }],
        forms: [{ status: 'synced', count: forms.length }],
        students: [{ status: 'synced', count: studentCount }],
      },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/admin/crm/sync-pending
router.post('/crm/sync-pending', async (_req: AuthRequest, res, next) => {
  try {
    const health = await checkEspoCrmHealth();
    if (!health.configured || !health.reachable) {
      res.status(503).json({
        success: false,
        message: health.error || 'EspoCRM instance is not configured or reachable.',
        crm: health,
      });
      return;
    }

    const studentEntity = getEspoConfig().studentEntity || 'CStudent';
    const students = await espoGetAll(studentEntity, {
      maxSize: 500,
      select: ['id', 'studentUserId', 'userRole'],
    });

    let synced = 0;
    for (const s of students) {
      if (s.userRole !== 'admin' && s.studentUserId) {
        await refreshStudentCrmAggregates(s.studentUserId);
        synced++;
      }
    }

    res.json({
      success: true,
      mode: 'espocrm-only',
      synced,
      failed: 0,
      message: `All data is stored directly in EspoCRM. Refreshed ${synced} student aggregates.`,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
