import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';
import {
  espoCreate,
  espoUpdate,
  getEspoConfig,
  normalizeEmail,
  sanitizeText,
  splitFullName,
  syncContactToEspo,
} from '../services/espocrm.js';
import {
  createStarterEnrollmentAndAssignment,
  findStudentUserByEmail,
  findStudentUserById,
  mapStudentUserFromEspo,
  resolveProgramRecord,
} from '../services/espoStore.js';

const router = Router();
const JWT_SECRET =
  process.env.JWT_SECRET ||
  'astra_pathways_dev_jwt_secret_key_change_in_production_2026';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  phone: z.string().optional(),
  program_id: z.string().optional(),
  bio: z.string().max(1000).optional(),
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        success: false,
        message: 'Invalid credentials format',
        errors: result.error.errors,
      });
      return;
    }

    const { email, password } = result.data;
    const user = (await findStudentUserByEmail(email, true)) as any;

    if (!user || !user.password_hash) {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
      return;
    }

    const isValid = bcrypt.compareSync(password, user.password_hash);
    if (!isValid) {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
      return;
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        bio: user.bio,
        phone: user.phone,
      },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/register (Student registration directly in EspoCRM Contact + CStudent)
router.post('/register', async (req, res, next) => {
  try {
    const result = registerSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: result.error.errors,
      });
      return;
    }

    const { name, email, password, phone, program_id, bio } = result.data;
    const normalizedEmail = normalizeEmail(email);
    const cleanName = name.trim();
    const cleanPhone = phone ? phone.trim() : '';
    const cleanBio = bio ? bio.trim() : '';
    const targetProgramId = (program_id || 'ai-and-machine-learning-learners').trim();

    const validProgram = await resolveProgramRecord(targetProgramId);
    if (!validProgram) {
      res.status(400).json({ success: false, message: 'Selected program track was not found' });
      return;
    }

    const existing = (await findStudentUserByEmail(normalizedEmail, true)) as any;
    if (existing && existing.password_hash) {
      res.status(409).json({
        success: false,
        message: 'An account with this email address already exists',
      });
      return;
    }

    const studentEntity = getEspoConfig().studentEntity || 'CStudent';
    const userId = existing?.id?.startsWith('usr_')
      ? existing.id
      : 'usr_' + uuidv4().slice(0, 8);
    const passwordHash = bcrypt.hashSync(password, 10);
    const { firstName, lastName } = splitFullName(cleanName);

    const contactSync = await syncContactToEspo({
      userId,
      fullName: cleanName,
      email: normalizedEmail,
      phone: cleanPhone,
      bio: cleanBio,
      role: 'student',
      programName: validProgram.title,
      enrolledPrograms: [validProgram.title],
      sourceLabel: 'Student Portal Registration',
    });

    const studentPayload: Record<string, unknown> = {
      firstName,
      lastName,
      emailAddress: normalizedEmail,
      studentUserId: userId,
      userRole: 'student',
      passwordHash,
      program: sanitizeText(validProgram.title, 180),
      enrolledPrograms: sanitizeText(validProgram.title, 2000),
      portalStatus: 'Enrolled',
      bio: sanitizeText(cleanBio, 2000),
      registrationSource: 'Student Portal Registration',
      lastActiveAt: new Date().toISOString(),
      ...(contactSync.espocrmId ? { contactId: contactSync.espocrmId } : {}),
      ...(cleanPhone ? { phoneNumber: cleanPhone, rawPhone: cleanPhone } : {}),
    };

    const studentRec = existing?.espocrm_id
      ? await espoUpdate(studentEntity, existing.espocrm_id, studentPayload)
      : await espoCreate(studentEntity, studentPayload, { skipDuplicateCheck: true });

    await createStarterEnrollmentAndAssignment({
      userId,
      studentEmail: normalizedEmail,
      studentName: cleanName,
      programId: validProgram.id,
      progressPercent: 0,
    });

    const token = jwt.sign(
      { id: userId, email: normalizedEmail, name: cleanName, role: 'student' },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      token,
      crm_sync_status: 'synced',
      espocrm_contact_id: contactSync.espocrmId || undefined,
      espocrm_student_id: studentRec?.id || undefined,
      user: {
        id: userId,
        email: normalizedEmail,
        name: cleanName,
        role: 'student',
        bio: cleanBio,
        phone: cleanPhone,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me
router.get('/me', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const user = req.user?.id ? await findStudentUserById(req.user.id, false) : null;
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
});

// PUT /api/auth/profile
router.put('/profile', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const { name, bio, phone } = req.body;
    const current = req.user?.id ? await findStudentUserById(req.user.id, false) : null;
    if (!current) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    const studentEntity = getEspoConfig().studentEntity || 'CStudent';
    const nextName = name !== undefined ? String(name).trim() : current.name;
    const nextBio = bio !== undefined ? String(bio) : current.bio;
    const nextPhone = phone !== undefined ? String(phone).trim() : current.phone;
    const { firstName, lastName } = splitFullName(nextName);

    const contactSync = await syncContactToEspo({
      userId: current.id,
      fullName: nextName,
      email: current.email,
      phone: nextPhone,
      bio: nextBio,
      role: current.role,
      sourceLabel: 'Student Profile Update',
    });

    const updatedRec = await espoUpdate(studentEntity, current.espocrm_id, {
      firstName,
      lastName,
      bio: sanitizeText(nextBio, 2000),
      rawPhone: sanitizeText(nextPhone, 64),
      ...(nextPhone ? { phoneNumber: nextPhone } : { phoneNumber: null }),
      lastActiveAt: new Date().toISOString(),
      ...(contactSync.espocrmId ? { contactId: contactSync.espocrmId } : {}),
    });

    res.json({
      success: true,
      user: mapStudentUserFromEspo(updatedRec, false),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
