import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import {
  announcementsSeedData,
  blogsData,
  faqsData,
  initialLeads,
  programsData,
} from '../data/seedCatalog.js';
import {
  espoCreate,
  espoGetAll,
  espoUpdate,
  getEspoConfig,
  normalizeEmail,
  splitFullName,
  syncContactToEspo,
} from '../services/espocrm.js';
import {
  buildLeadEspoPayload,
  buildProgramEspoPayload,
  refreshStudentCrmAggregates,
} from '../services/espoStore.js';

/**
 * Ensures EspoCRM contains required starter catalog, portal users, and sample records.
 * Idempotent: skips already-present records so existing CRM edits are preserved.
 */
export async function ensureEspoDatabaseSeeded(force = false): Promise<void> {
  const studentEntity = getEspoConfig().studentEntity || 'CStudent';

  // 1. Seed Programs (12 dual-track programs across 6 domains, including Agentic AI + AI-enriched tracks)
  const existingPrograms = await espoGetAll('CProgram', { maxSize: 200 });
  const existingProgramSlugs = new Set(
    existingPrograms.map((p: any) => p.slugId).filter(Boolean)
  );
  const needsCatalogSync =
    force ||
    !existingProgramSlugs.has('agentic-ai-learners') ||
    !existingProgramSlugs.has('agentic-ai-skill-to-scale');
  for (let idx = 0; idx < programsData.length; idx++) {
    const p = programsData[idx];
    if (!existingProgramSlugs.has(p.id) || needsCatalogSync) {
      const payload = buildProgramEspoPayload({ ...p, sort_order: idx + 1 });
      const match = existingPrograms.find((ep: any) => ep.slugId === p.id);
      if (match?.id) {
        await espoUpdate('CProgram', match.id, payload);
      } else {
        await espoCreate('CProgram', payload);
      }
    }
  }

  // 2. Seed Blogs
  const existingBlogs = await espoGetAll('CBlog', { maxSize: 100 });
  const existingBlogSlugs = new Set(
    existingBlogs.flatMap((b: any) => [b.externalId, b.slug]).filter(Boolean)
  );
  for (const b of blogsData) {
    if (existingBlogSlugs.has(b.id) || existingBlogSlugs.has(b.slug)) continue;
    await espoCreate('CBlog', {
      name: b.title,
      externalId: b.id,
      slug: b.slug,
      title: b.title,
      category: b.category,
      tagsJson: b.tags,
      readTime: b.read_time,
      summary: b.summary,
      content: b.content,
      authorName: b.author_name,
      authorRole: b.author_role,
      publishedAtIso: new Date().toISOString(),
      published: Boolean(b.published),
    });
  }

  // 3. Seed FAQs
  const existingFaqs = await espoGetAll('CFaq', { maxSize: 100 });
  const existingFaqIds = new Set(
    existingFaqs.map((f: any) => f.externalId).filter(Boolean)
  );
  if (existingFaqs.length === 0 || force) {
    for (const f of faqsData) {
      if (existingFaqIds.has(f.id)) continue;
      await espoCreate('CFaq', {
        name: f.question.slice(0, 200),
        externalId: f.id,
        category: f.category,
        question: f.question,
        answer: f.answer,
        orderNum: f.order_num,
      });
    }
  }

  // 4. Seed Announcements
  const existingAnnouncements = await espoGetAll('CAnnouncement', { maxSize: 20 });
  if (existingAnnouncements.length === 0) {
    for (const a of announcementsSeedData) {
      await espoCreate('CAnnouncement', {
        name: a.title.slice(0, 200),
        externalId: a.id,
        title: a.title,
        badge: a.badge,
        linkUrl: a.link_url,
        isActive: Boolean(a.is_active),
        createdAtIso: new Date().toISOString(),
      });
    }
  }

  // 5. Seed Portal Admin & Starter Student inside CStudent + Contact
  const existingStudents = await espoGetAll(studentEntity, { maxSize: 200 });
  const byEmail = new Map<string, any>();
  for (const s of existingStudents) {
    if (s.emailAddress) {
      byEmail.set(normalizeEmail(s.emailAddress), s);
    }
  }

  const salt = bcrypt.genSaltSync(10);

  // Admin account
  const adminEmail = 'admin@madyanholdings.com';
  let adminRec = byEmail.get(adminEmail);
  if (!adminRec) {
    const adminUserId = 'usr_admin_' + uuidv4().slice(0, 8);
    const adminPassHash = bcrypt.hashSync('AdminPass123!', salt);
    const contactSync = await syncContactToEspo({
      userId: adminUserId,
      fullName: 'Madyan Administrator',
      email: adminEmail,
      phone: '+1 (307) 317-7151',
      bio: 'System Administrator & Operations Lead',
      role: 'admin',
      sourceLabel: 'Platform Admin Account',
    });
    const { firstName, lastName } = splitFullName('Madyan Administrator');
    adminRec = await espoCreate(
      studentEntity,
      {
        firstName,
        lastName,
        emailAddress: adminEmail,
        phoneNumber: '+1 (307) 317-7151',
        rawPhone: '+1 (307) 317-7151',
        studentUserId: adminUserId,
        userRole: 'admin',
        passwordHash: adminPassHash,
        portalStatus: 'Active',
        bio: 'System Administrator & Operations Lead',
        registrationSource: 'System Seed',
        lastActiveAt: new Date().toISOString(),
        ...(contactSync.espocrmId ? { contactId: contactSync.espocrmId } : {}),
      },
      { skipDuplicateCheck: true }
    );
  } else if (!adminRec.passwordHash || adminRec.userRole !== 'admin') {
    await espoUpdate(studentEntity, adminRec.id, {
      userRole: 'admin',
      ...(adminRec.passwordHash ? {} : { passwordHash: bcrypt.hashSync('AdminPass123!', salt) }),
    });
  }

  // Starter Student account (Alex Morgan)
  const studentEmail = 'student@madyanholdings.com';
  let starterStudentRec = byEmail.get(studentEmail);
  let starterStudentUserId = starterStudentRec?.studentUserId;
  if (!starterStudentRec) {
    starterStudentUserId = 'usr_student_' + uuidv4().slice(0, 8);
    const studentPassHash = bcrypt.hashSync('StudentPass123!', salt);
    const contactSync = await syncContactToEspo({
      userId: starterStudentUserId,
      fullName: 'Alex Morgan',
      email: studentEmail,
      phone: '+1 (307) 317-7151',
      bio: 'Learner focusing on Artificial Intelligence & Machine Learning',
      role: 'student',
      programName: "AI & Machine Learning — Learner's Program (6–9 Months)",
      enrolledPrograms: ["AI & Machine Learning — Learner's Program (6–9 Months)"],
      sourceLabel: 'Student Portal Seed',
    });
    const { firstName, lastName } = splitFullName('Alex Morgan');
    starterStudentRec = await espoCreate(
      studentEntity,
      {
        firstName,
        lastName,
        emailAddress: studentEmail,
        phoneNumber: '+1 (307) 317-7151',
        rawPhone: '+1 (307) 317-7151',
        studentUserId: starterStudentUserId,
        userRole: 'student',
        passwordHash: studentPassHash,
        program: "AI & Machine Learning — Learner's Program (6–9 Months)",
        enrolledPrograms: "AI & Machine Learning — Learner's Program (6–9 Months)",
        portalStatus: 'Enrolled',
        progressPercent: 42,
        assignmentsSubmitted: 1,
        latestSubmissionUrl: 'https://github.com/example/ai-pipeline-submission',
        bio: 'Learner focusing on Artificial Intelligence & Machine Learning',
        registrationSource: 'Student Portal Seed',
        lastActiveAt: new Date().toISOString(),
        ...(contactSync.espocrmId ? { contactId: contactSync.espocrmId } : {}),
      },
      { skipDuplicateCheck: true }
    );
  } else if (!starterStudentRec.passwordHash) {
    starterStudentUserId = starterStudentRec.studentUserId || starterStudentRec.id;
    await espoUpdate(studentEntity, starterStudentRec.id, {
      studentUserId: starterStudentUserId,
      userRole: 'student',
      passwordHash: bcrypt.hashSync('StudentPass123!', salt),
    });
  }

  // Ensure starter enrollments & assignments exist for Alex Morgan if CEnrollment empty
  if (starterStudentUserId) {
    const existingEnrollments = await espoGetAll('CEnrollment', {
      where: [{ type: 'equals', attribute: 'userId', value: starterStudentUserId }],
    });
    if (existingEnrollments.length === 0) {
      await espoCreate('CEnrollment', {
        name: "Alex Morgan — AI & Machine Learning — Learner's Program (6–9 Months)",
        externalId: 'enr_' + uuidv4().slice(0, 8),
        userId: starterStudentUserId,
        studentEmail: studentEmail,
        programId: 'ai-and-machine-learning-learners',
        programTitle: "AI & Machine Learning — Learner's Program (6–9 Months)",
        programCategory: 'Artificial Intelligence and Machine Learning',
        programLevel: "Learner's Program (6–9 Months)",
        progressPercent: 42,
        enrolledAtIso: new Date().toISOString(),
      });
    }

    const existingAssignments = await espoGetAll('CAssignment', {
      where: [{ type: 'equals', attribute: 'userId', value: starterStudentUserId }],
    });
    if (existingAssignments.length === 0) {
      await espoCreate('CAssignment', {
        name: 'Milestone 2: Scikit-Learn Model Pipeline & Feature Evaluation',
        externalId: 'asg_' + uuidv4().slice(0, 8),
        userId: starterStudentUserId,
        studentEmail: studentEmail,
        studentName: 'Alex Morgan',
        programId: 'ai-and-machine-learning-learners',
        programTitle: "AI & Machine Learning — Learner's Program (6–9 Months)",
        title: 'Milestone 2: Scikit-Learn Model Pipeline & Feature Evaluation',
        description:
          'Implement an end-to-end classification pipeline evaluating accuracy, precision, and recall on customer data.',
        submissionLink: 'https://github.com/example/ai-pipeline-submission',
        notes: 'Completed all stretch challenges including hyperparameter tuning.',
        assignmentStatus: 'Reviewed',
        feedback:
          'Clean data preprocessing and modular model evaluation architecture. Excellent documentation.',
        score: '96 / 100',
        submittedAtIso: new Date().toISOString(),
      });

      await espoCreate('CAssignment', {
        name: 'Milestone 3: FastAPI Model Serving & Containerized Endpoint',
        externalId: 'asg_' + uuidv4().slice(0, 8),
        userId: starterStudentUserId,
        studentEmail: studentEmail,
        studentName: 'Alex Morgan',
        programId: 'ai-and-machine-learning-learners',
        programTitle: "AI & Machine Learning — Learner's Program (6–9 Months)",
        title: 'Milestone 3: FastAPI Model Serving & Containerized Endpoint',
        description:
          'Build and containerize an asynchronous REST API that loads the trained model and returns real-time predictions.',
        submissionLink: '',
        notes: '',
        assignmentStatus: 'Pending',
        feedback: '',
        score: '',
        submittedAtIso: '',
      });
    }

    await refreshStudentCrmAggregates(starterStudentUserId);
  }

  // 6. Seed starter Leads if zero Leads exist in EspoCRM
  const existingLeads = await espoGetAll('Lead', { maxSize: 10 });
  if (existingLeads.length === 0) {
    for (const l of initialLeads) {
      const leadPayload = await buildLeadEspoPayload({
        externalId: l.id,
        name: l.name,
        email: l.email,
        phone: l.phone,
        program_of_interest: l.program_of_interest,
        current_experience: l.current_experience,
        preferred_contact: l.preferred_contact,
        message: l.message,
        source: 'Seed Demo Lead',
        status: l.status,
        notes: l.notes,
      });
      await espoCreate('Lead', leadPayload, { skipDuplicateCheck: true });
    }
  }
}

const isMain =
  process.argv[1] &&
  (process.argv[1].endsWith('seedEspo.ts') || process.argv[1].endsWith('seedEspo.js'));

if (isMain) {
  import('dotenv/config')
    .then(() => ensureEspoDatabaseSeeded(true))
    .then(() => {
      console.log('EspoCRM seeded cleanly.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('EspoCRM seed failed:', err);
      process.exit(1);
    });
}
