import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authenticateToken, requireStudent, AuthRequest } from '../middleware/auth.js';
import { espoCreate, espoGetAll, espoResolveRecord, espoUpdate } from '../services/espocrm.js';
import {
  findStudentUserById,
  mapAssignmentFromEspo,
  mapEnrollmentFromEspo,
  mapProgramFromEspo,
  refreshStudentCrmAggregates,
  resolveProgramRecord,
  resolveProgramSlug,
} from '../services/espoStore.js';

const router = Router();

router.use(authenticateToken);
router.use(requireStudent);

// GET /api/student/dashboard
router.get('/dashboard', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user?.id || '';
    const [rawEnrollments, rawAssignments, rawPrograms] = await Promise.all([
      espoGetAll('CEnrollment', {
        where: [{ type: 'equals', attribute: 'userId', value: userId }],
        orderBy: 'createdAt',
        order: 'desc',
      }),
      espoGetAll('CAssignment', {
        where: [{ type: 'equals', attribute: 'userId', value: userId }],
        orderBy: 'modifiedAt',
        order: 'desc',
      }),
      espoGetAll('CProgram', { maxSize: 200 }),
    ]);

    const programMap = new Map<string, ReturnType<typeof mapProgramFromEspo>>();
    for (const p of rawPrograms) {
      const mapped = mapProgramFromEspo(p);
      programMap.set(mapped.id, mapped);
    }

    const enrollments = rawEnrollments.map((e) => {
      const mapped = mapEnrollmentFromEspo(e);
      const prog = programMap.get(mapped.program_id);
      return {
        ...mapped,
        program_title: mapped.program_title || prog?.title || mapped.program_id,
        program_category: mapped.program_category || prog?.category || '',
        program_level: mapped.program_level || prog?.level || '',
      };
    });

    const assignments = rawAssignments.map((a) => {
      const mapped = mapAssignmentFromEspo(a);
      const prog = programMap.get(mapped.program_id);
      return {
        ...mapped,
        program_title: mapped.program_title || prog?.title || mapped.program_id,
      };
    });

    const totalEnrollments = enrollments.length;
    const avgProgress =
      totalEnrollments > 0
        ? Math.round(
            enrollments.reduce((acc, curr) => acc + (curr.progress_percent || 0), 0) /
              totalEnrollments
          )
        : 0;

    const submittedAssignments = assignments.filter(
      (a) => a.status === 'Submitted' || a.status === 'Reviewed'
    ).length;
    const pendingAssignments = assignments.filter((a) => a.status === 'Pending').length;

    res.json({
      success: true,
      stats: {
        totalEnrollments,
        avgProgress,
        submittedAssignments,
        pendingAssignments,
      },
      enrollments,
      recentAssignments: assignments.slice(0, 5),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/student/programs
router.get('/programs', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user?.id || '';
    const [rawEnrollments, rawPrograms] = await Promise.all([
      espoGetAll('CEnrollment', {
        where: [{ type: 'equals', attribute: 'userId', value: userId }],
        orderBy: 'createdAt',
        order: 'desc',
      }),
      espoGetAll('CProgram', { maxSize: 200 }),
    ]);

    const programMap = new Map<string, ReturnType<typeof mapProgramFromEspo>>();
    for (const p of rawPrograms) {
      const mapped = mapProgramFromEspo(p);
      programMap.set(mapped.id, mapped);
    }

    const formatted = rawEnrollments.map((e) => {
      const mapped = mapEnrollmentFromEspo(e);
      const prog = programMap.get(mapped.program_id);
      return {
        ...mapped,
        title: prog?.title || mapped.program_title || mapped.program_id,
        category: prog?.category || mapped.program_category || '',
        level: prog?.level || mapped.program_level || '',
        short_description: prog?.short_description || '',
        curriculum_modules: prog?.curriculum_modules || [],
        sample_projects: prog?.sample_projects || [],
        tools_technologies: prog?.tools_technologies || [],
      };
    });

    res.json({ success: true, enrolledPrograms: formatted });
  } catch (err) {
    next(err);
  }
});

// POST /api/student/enroll
router.post('/enroll', async (req: AuthRequest, res, next) => {
  try {
    const { program_id } = req.body;
    const userId = req.user?.id || '';

    if (!program_id) {
      res.status(400).json({ success: false, message: 'Program ID is required' });
      return;
    }

    const resolvedProgramId = resolveProgramSlug(String(program_id));
    const prog = await resolveProgramRecord(resolvedProgramId);
    if (!prog) {
      res.status(404).json({ success: false, message: 'Program not found' });
      return;
    }

    const existingEnrollments = await espoGetAll('CEnrollment', {
      where: [
        { type: 'equals', attribute: 'userId', value: userId },
        { type: 'equals', attribute: 'programId', value: prog.id },
      ],
    });

    if (existingEnrollments.length > 0) {
      res.status(409).json({ success: false, message: 'Already enrolled in this program' });
      return;
    }

    const studentUser = await findStudentUserById(userId, false);
    const studentName = studentUser?.name || req.user?.name || 'Student';
    const studentEmail = studentUser?.email || req.user?.email || '';

    await espoCreate('CEnrollment', {
      name: `${studentName} — ${prog.title}`.slice(0, 240),
      externalId: 'enr_' + uuidv4().slice(0, 8),
      userId,
      studentEmail,
      programId: prog.id,
      programTitle: prog.title,
      programCategory: prog.category,
      programLevel: prog.level,
      progressPercent: 0,
      enrolledAtIso: new Date().toISOString(),
    });

    await espoCreate('CAssignment', {
      name: 'Milestone 1: Environment Setup & Foundational Implementation',
      externalId: 'asg_' + uuidv4().slice(0, 8),
      userId,
      studentEmail,
      studentName,
      programId: prog.id,
      programTitle: prog.title,
      title: 'Milestone 1: Environment Setup & Foundational Implementation',
      description:
        'Set up your local development workspace, initialize version control, and implement the initial project module.',
      submissionLink: '',
      notes: '',
      assignmentStatus: 'Pending',
      feedback: '',
      score: '',
      submittedAtIso: '',
    });

    await refreshStudentCrmAggregates(userId);
    res.status(201).json({ success: true, message: 'Successfully enrolled in program!' });
  } catch (err) {
    next(err);
  }
});

// GET /api/student/assignments
router.get('/assignments', async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user?.id || '';
    const [rawAssignments, rawPrograms] = await Promise.all([
      espoGetAll('CAssignment', {
        where: [{ type: 'equals', attribute: 'userId', value: userId }],
        orderBy: 'modifiedAt',
        order: 'desc',
      }),
      espoGetAll('CProgram', { maxSize: 200 }),
    ]);

    const titleMap = new Map<string, string>();
    for (const p of rawPrograms) {
      const mapped = mapProgramFromEspo(p);
      titleMap.set(mapped.id, mapped.title);
    }

    const assignments = rawAssignments.map((a) => {
      const mapped = mapAssignmentFromEspo(a);
      return {
        ...mapped,
        program_title: mapped.program_title || titleMap.get(mapped.program_id) || mapped.program_id,
      };
    });

    res.json({ success: true, assignments });
  } catch (err) {
    next(err);
  }
});

// POST /api/student/assignments/:id/submit
router.post('/assignments/:id/submit', async (req: AuthRequest, res, next) => {
  try {
    const { submission_link, notes } = req.body;
    const userId = req.user?.id || '';

    if (!submission_link) {
      res.status(400).json({
        success: false,
        message: 'Submission repository or document URL is required',
      });
      return;
    }

    const assignmentRec = await espoResolveRecord('CAssignment', req.params.id);
    if (!assignmentRec || assignmentRec.userId !== userId) {
      res.status(404).json({ success: false, message: 'Assignment not found' });
      return;
    }

    await espoUpdate('CAssignment', assignmentRec.id, {
      submissionLink: String(submission_link).trim().slice(0, 500),
      notes: notes ? String(notes).slice(0, 4000) : '',
      assignmentStatus: 'Submitted',
      submittedAtIso: new Date().toISOString(),
    });

    // Increment progress for this program
    const enrollments = await espoGetAll('CEnrollment', {
      where: [
        { type: 'equals', attribute: 'userId', value: userId },
        { type: 'equals', attribute: 'programId', value: assignmentRec.programId },
      ],
    });
    if (enrollments[0]) {
      const newProgress = Math.min(100, (Number(enrollments[0].progressPercent) || 0) + 20);
      await espoUpdate('CEnrollment', enrollments[0].id, {
        progressPercent: newProgress,
        ...(newProgress >= 100 ? { completedAtIso: new Date().toISOString() } : {}),
      });
    }

    await refreshStudentCrmAggregates(userId);
    res.json({
      success: true,
      message: 'Milestone project successfully submitted for review!',
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/student/programs/:id/progress
router.post('/programs/:id/progress', async (req: AuthRequest, res, next) => {
  try {
    const { progress_percent } = req.body;
    const userId = req.user?.id || '';
    const programId = resolveProgramSlug(req.params.id);
    const validProgress = Math.min(100, Math.max(0, Number(progress_percent) || 0));

    const enrollments = await espoGetAll('CEnrollment', {
      where: [
        { type: 'equals', attribute: 'userId', value: userId },
        { type: 'equals', attribute: 'programId', value: programId },
      ],
    });

    if (enrollments[0]) {
      await espoUpdate('CEnrollment', enrollments[0].id, {
        progressPercent: validProgress,
        ...(validProgress >= 100 ? { completedAtIso: new Date().toISOString() } : {}),
      });
    }

    await refreshStudentCrmAggregates(userId);
    res.json({ success: true, progress_percent: validProgress });
  } catch (err) {
    next(err);
  }
});

export default router;
