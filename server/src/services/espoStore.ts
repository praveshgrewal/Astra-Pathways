import {
  buildPublicStudentSelect,
  espoCreate,
  espoFindOne,
  espoGetAll,
  espoUpdate,
  getEspoConfig,
  mapLocalLeadStatus,
  normalizeEmail,
  parseJsonSafe,
  reverseMapEspoLeadStatus,
  sanitizeText,
  splitFullName,
} from './espocrm.js';

export const LEGACY_PROGRAM_ALIASES: Record<string, string> = {
  'ai-and-machine-learning': 'ai-and-machine-learning-learners',
  'data-science-and-analytics': 'data-science-and-analytics-learners',
  'cybersecurity-fundamentals': 'cybersecurity-fundamentals-learners',
  'cloud-computing-and-devops': 'cloud-computing-and-devops-learners',
  'applied-ai-engineer': 'applied-ai-engineer-learners',
  'agentic-ai': 'agentic-ai-learners',
};

export function resolveProgramSlug(rawId: string): string {
  const key = (rawId || '').trim();
  return LEGACY_PROGRAM_ALIASES[key] || key;
}

export function serializeField(val: unknown, fallback = '[]'): string {
  if (val === undefined || val === null) return fallback;
  if (typeof val === 'string') return val;
  return JSON.stringify(val);
}

export function mapProgramFromEspo(rec: any) {
  return {
    id: rec.slugId || rec.id,
    espocrm_id: rec.id,
    title: rec.title || rec.name || '',
    category: rec.category || '',
    level: rec.level || '',
    short_description: rec.shortDescription || '',
    full_overview: rec.fullOverview || '',
    who_is_it_for: parseJsonSafe<string[]>(rec.whoIsItFor, []),
    prerequisites: parseJsonSafe<string[]>(rec.prerequisites, []),
    learning_objectives: parseJsonSafe<string[]>(rec.learningObjectives, []),
    skills_covered: parseJsonSafe<string[]>(rec.skillsCovered, []),
    tools_technologies: parseJsonSafe<string[]>(rec.toolsTechnologies, []),
    curriculum_modules: parseJsonSafe<any[]>(rec.curriculumModules, []),
    sample_projects: parseJsonSafe<any[]>(rec.sampleProjects, []),
    learning_methodology: rec.learningMethodology || '',
    mentorship_support: rec.mentorshipSupport || '',
    assessment_approach: rec.assessmentApproach || '',
    career_pathways: parseJsonSafe<string[]>(rec.careerPathways, []),
    placement_support_info: rec.placementSupportInfo || '',
    learning_format: rec.learningFormat || '',
    featured: Boolean(rec.featured),
    published: rec.published === undefined ? true : Boolean(rec.published),
    sort_order: Number(rec.sortOrder ?? 0),
    created_at: rec.createdAt || null,
    updated_at: rec.modifiedAt || null,
  };
}

export function buildProgramEspoPayload(input: Record<string, any>) {
  const slug = sanitizeText(input.id || input.slugId || '', 160);
  const title = sanitizeText(input.title || input.name || '', 240);
  return {
    name: title,
    slugId: slug,
    title,
    category: sanitizeText(input.category || '', 160),
    level: sanitizeText(input.level || '', 120),
    shortDescription: sanitizeText(input.short_description ?? input.shortDescription ?? '', 4000),
    fullOverview: sanitizeText(input.full_overview ?? input.fullOverview ?? '', 8000),
    whoIsItFor: serializeField(input.who_is_it_for ?? input.whoIsItFor, '[]'),
    prerequisites: serializeField(input.prerequisites, '[]'),
    learningObjectives: serializeField(input.learning_objectives ?? input.learningObjectives, '[]'),
    skillsCovered: serializeField(input.skills_covered ?? input.skillsCovered, '[]'),
    toolsTechnologies: serializeField(input.tools_technologies ?? input.toolsTechnologies, '[]'),
    curriculumModules: serializeField(input.curriculum_modules ?? input.curriculumModules, '[]'),
    sampleProjects: serializeField(input.sample_projects ?? input.sampleProjects, '[]'),
    learningMethodology: sanitizeText(input.learning_methodology ?? input.learningMethodology ?? '', 4000),
    mentorshipSupport: sanitizeText(input.mentorship_support ?? input.mentorshipSupport ?? '', 4000),
    assessmentApproach: sanitizeText(input.assessment_approach ?? input.assessmentApproach ?? '', 4000),
    careerPathways: serializeField(input.career_pathways ?? input.careerPathways, '[]'),
    placementSupportInfo: sanitizeText(
      input.placement_support_info ?? input.placementSupportInfo ?? '',
      4000
    ),
    learningFormat: sanitizeText(input.learning_format ?? input.learningFormat ?? '', 200),
    featured: Boolean(input.featured),
    published: input.published === undefined ? true : Boolean(input.published),
    sortOrder: Number(input.sort_order ?? input.sortOrder ?? 0),
  };
}

export function mapBlogFromEspo(rec: any) {
  return {
    id: rec.externalId || rec.id,
    espocrm_id: rec.id,
    slug: rec.slug || rec.externalId || rec.id,
    title: rec.title || rec.name || '',
    category: rec.category || '',
    tags: parseJsonSafe<string[]>(rec.tagsJson, []),
    read_time: rec.readTime || '5 min read',
    summary: rec.summary || '',
    content: rec.content || '',
    author_name: rec.authorName || 'Editorial Team',
    author_role: rec.authorRole || 'Astra Pathways Faculty',
    published_at: rec.publishedAtIso || rec.createdAt || new Date().toISOString(),
    published: rec.published === undefined ? true : Boolean(rec.published),
  };
}

export function mapFaqFromEspo(rec: any) {
  return {
    id: rec.externalId || rec.id,
    espocrm_id: rec.id,
    category: rec.category || '',
    question: rec.question || rec.name || '',
    answer: rec.answer || '',
    order_num: Number(rec.orderNum ?? 0),
  };
}

export function mapAnnouncementFromEspo(rec: any) {
  return {
    id: rec.externalId || rec.id,
    espocrm_id: rec.id,
    title: rec.title || rec.name || '',
    badge: rec.badge || 'Update',
    link_url: rec.linkUrl || '/programs',
    is_active: Boolean(rec.isActive),
    created_at: rec.createdAtIso || rec.createdAt || null,
  };
}

export function mapTestimonialFromEspo(rec: any) {
  return {
    id: rec.externalId || rec.id,
    espocrm_id: rec.id,
    quote: rec.quote || '',
    author: rec.author || rec.name || '',
    role: rec.role || '',
    program_name: rec.programName || '',
    is_verified: Boolean(rec.isVerified),
    is_active: Boolean(rec.isActive),
  };
}

export function mapLeadFromEspo(rec: any) {
  const fullName =
    rec.name ||
    [rec.firstName, rec.lastName].filter(Boolean).join(' ') ||
    'Unknown Lead';
  return {
    id: rec.cExternalId || rec.externalId || rec.id,
    espocrm_id: rec.id,
    espocrm_entity: 'Lead',
    crm_sync_status: 'synced',
    crm_synced_at: rec.modifiedAt || rec.createdAt || null,
    name: fullName,
    email: rec.emailAddress || '',
    phone: rec.cRawPhone || rec.phoneNumber || '',
    program_of_interest: rec.cProgramOfInterest || '',
    current_experience: rec.cCurrentExperience || '',
    preferred_contact: rec.cPreferredContact || 'Email',
    best_time_to_connect: rec.cBestTimeToConnect || '',
    message: rec.cMessageText || rec.description || '',
    source: rec.cSourceLabel || rec.source || 'Website',
    status: rec.cAstraStatus || reverseMapEspoLeadStatus(rec.status) || 'New',
    notes: rec.cNotes || '',
    follow_up_date: rec.cFollowUpDate || null,
    assigned_to: rec.cAssignedToName || '',
    created_at: rec.createdAt || null,
    updated_at: rec.modifiedAt || null,
  };
}

export function mapStudentUserFromEspo(rec: any, includeSecret = false) {
  const fullName =
    rec.name ||
    [rec.firstName, rec.lastName].filter(Boolean).join(' ') ||
    'Student';
  const base = {
    id: rec.studentUserId || rec.id,
    espocrm_id: rec.id,
    email: rec.emailAddress || '',
    name: fullName,
    role: (rec.userRole || 'student').toLowerCase(),
    bio: rec.bio || '',
    phone: rec.rawPhone || rec.phoneNumber || '',
    crm_contact_id: rec.contactId || '',
    crm_student_id: rec.id,
    crm_sync_status: 'synced',
    crm_synced_at: rec.lastActiveAt || rec.modifiedAt || null,
    created_at: rec.createdAt || null,
  };
  if (includeSecret) {
    return { ...base, password_hash: rec.passwordHash || '' };
  }
  return base;
}

export function mapEnrollmentFromEspo(rec: any) {
  return {
    id: rec.externalId || rec.id,
    espocrm_id: rec.id,
    user_id: rec.userId || '',
    student_email: rec.studentEmail || '',
    program_id: rec.programId || '',
    title: rec.programTitle || rec.name || '',
    program_title: rec.programTitle || rec.name || '',
    category: rec.programCategory || '',
    program_category: rec.programCategory || '',
    level: rec.programLevel || '',
    program_level: rec.programLevel || '',
    progress_percent: Number(rec.progressPercent ?? 0),
    enrolled_at: rec.enrolledAtIso || rec.createdAt || null,
    completed_at: rec.completedAtIso || null,
  };
}

export function mapAssignmentFromEspo(rec: any) {
  return {
    id: rec.externalId || rec.id,
    espocrm_id: rec.id,
    user_id: rec.userId || '',
    student_email: rec.studentEmail || '',
    student_name: rec.studentName || '',
    program_id: rec.programId || '',
    program_title: rec.programTitle || '',
    title: rec.title || rec.name || '',
    description: rec.description || '',
    submission_link: rec.submissionLink || '',
    notes: rec.notes || '',
    status: rec.assignmentStatus || 'Pending',
    feedback: rec.feedback || '',
    score: rec.score || '',
    submitted_at: rec.submittedAtIso || rec.modifiedAt || null,
    created_at: rec.createdAt || null,
  };
}

export function mapFormSubmissionFromEspo(rec: any) {
  return {
    id: rec.id,
    espocrm_id: rec.id,
    reference_number: rec.referenceNumber || '',
    form_type: rec.formType || '',
    full_name: rec.fullName || '',
    email: rec.email || '',
    phone: rec.phone || '',
    program_name: rec.programName || '',
    cohort: rec.cohort || '',
    status: rec.formStatus || 'New',
    priority: rec.priority || 'Standard',
    payload_json: rec.payloadJson || '{}',
    notes: rec.notes || '',
    resolution: rec.resolution || '',
    crm_sync_status: 'synced',
    crm_entity: 'CFormSubmission',
    ip_address: rec.ipAddress || '',
    created_at: rec.submittedAtIso || rec.createdAt || null,
    updated_at: rec.modifiedAt || null,
  };
}

export async function findStudentUserByEmail(email: string, includeSecret = false) {
  const entity = getEspoConfig().studentEntity || 'CStudent';
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return null;

  const list = await espoGetAll(entity, {
    where: [{ type: 'equals', attribute: 'emailAddress', value: cleanEmail }],
    ...(includeSecret ? {} : { select: buildPublicStudentSelect() }),
  });

  if (list.length === 0) return null;
  // Prefer a record that actually has passwordHash if duplicates exist
  const preferred = list.find((r: any) => Boolean(r.passwordHash)) || list[0];
  return mapStudentUserFromEspo(preferred, includeSecret);
}

export async function findStudentUserById(idOrUserId: string, includeSecret = false) {
  const entity = getEspoConfig().studentEntity || 'CStudent';
  const key = (idOrUserId || '').trim();
  if (!key) return null;

  const byUserId = await espoFindOne(entity, 'studentUserId', key);
  if (byUserId) return mapStudentUserFromEspo(byUserId, includeSecret);

  try {
    const all = await espoGetAll(entity, {
      where: [{ type: 'equals', attribute: 'id', value: key }],
      ...(includeSecret ? {} : { select: buildPublicStudentSelect() }),
    });
    if (all[0]) return mapStudentUserFromEspo(all[0], includeSecret);
  } catch {
    // fallback empty
  }
  return null;
}

export async function resolveProgramRecord(rawId: string) {
  const resolvedSlug = resolveProgramSlug(rawId);
  let rec = await espoFindOne('CProgram', 'slugId', resolvedSlug);
  if (!rec && rawId !== resolvedSlug) {
    rec = await espoFindOne('CProgram', 'slugId', rawId);
  }
  if (!rec) {
    const all = await espoGetAll('CProgram', {
      where: [{ type: 'equals', attribute: 'id', value: resolvedSlug }],
    });
    rec = all[0] || null;
  }
  return rec ? mapProgramFromEspo(rec) : null;
}

export async function buildLeadEspoPayload(input: {
  externalId: string;
  name: string;
  email: string;
  phone?: string;
  program_of_interest?: string;
  current_experience?: string;
  preferred_contact?: string;
  best_time_to_connect?: string;
  message?: string;
  source?: string;
  status?: string;
  notes?: string;
  follow_up_date?: string | null;
  assigned_to?: string;
}) {
  const { firstName, lastName } = splitFullName(input.name);
  const cleanEmail = normalizeEmail(input.email);
  const statusLabel = sanitizeText(input.status || 'New', 40) || 'New';

  const payload: Record<string, unknown> = {
    firstName,
    lastName,
    emailAddress: cleanEmail,
    status: mapLocalLeadStatus(statusLabel),
    source: 'Web Site',
    cExternalId: sanitizeText(input.externalId, 64),
    cAstraStatus: statusLabel,
    cProgramOfInterest: sanitizeText(input.program_of_interest || '', 200),
    cCurrentExperience: sanitizeText(input.current_experience || '', 160),
    cPreferredContact: sanitizeText(input.preferred_contact || 'Email', 60),
    cBestTimeToConnect: sanitizeText(input.best_time_to_connect || '', 100),
    cMessageText: sanitizeText(input.message || '', 4000),
    cSourceLabel: sanitizeText(input.source || 'Website', 120),
    cNotes: sanitizeText(input.notes || '', 4000),
    cFollowUpDate: input.follow_up_date ? sanitizeText(input.follow_up_date, 64) : null,
    cAssignedToName: sanitizeText(input.assigned_to || '', 120),
    description: sanitizeText(
      [
        `Lead ID: ${input.externalId}`,
        input.source ? `Source: ${input.source}` : '',
        input.program_of_interest ? `Program of Interest: ${input.program_of_interest}` : '',
        input.current_experience ? `Experience: ${input.current_experience}` : '',
        input.preferred_contact ? `Preferred Contact: ${input.preferred_contact}` : '',
        input.best_time_to_connect ? `Best Time: ${input.best_time_to_connect}` : '',
        input.message ? `Message: ${input.message}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
      4000
    ),
  };

  if (input.phone?.trim()) {
    payload.phoneNumber = input.phone.trim();
    payload.cRawPhone = input.phone.trim();
  }
  return payload;
}

/**
 * Recomputes enrollment & assignment progress aggregates and updates CStudent in EspoCRM.
 */
export async function refreshStudentCrmAggregates(studentUserId: string) {
  const entity = getEspoConfig().studentEntity || 'CStudent';
  const studentRec = await espoFindOne(entity, 'studentUserId', studentUserId);
  if (!studentRec?.id) return;

  const [enrollments, assignments, programs] = await Promise.all([
    espoGetAll('CEnrollment', {
      where: [{ type: 'equals', attribute: 'userId', value: studentUserId }],
      orderBy: 'createdAt',
      order: 'asc',
    }),
    espoGetAll('CAssignment', {
      where: [{ type: 'equals', attribute: 'userId', value: studentUserId }],
      orderBy: 'modifiedAt',
      order: 'desc',
    }),
    espoGetAll('CProgram', { maxSize: 100 }),
  ]);

  const progTitleMap = new Map<string, string>();
  for (const p of programs) {
    const mapped = mapProgramFromEspo(p);
    progTitleMap.set(mapped.id, mapped.title);
  }

  const enrolledTitles = enrollments
    .map((e: any) => e.programTitle || progTitleMap.get(e.programId) || e.programId)
    .filter(Boolean);

  const avgProgress =
    enrollments.length > 0
      ? Math.round(
          enrollments.reduce((sum: number, e: any) => sum + Number(e.progressPercent || 0), 0) /
            enrollments.length
        )
      : 0;

  const submittedAssignments = assignments.filter(
    (a: any) => a.assignmentStatus === 'Submitted' || a.assignmentStatus === 'Reviewed'
  );
  const latestWithLink = submittedAssignments.find((a: any) => Boolean(a.submissionLink));

  const portalStatus =
    enrolledTitles.length > 0 && avgProgress >= 100
      ? 'Completed'
      : enrolledTitles.length > 0
        ? 'Enrolled'
        : 'Active';

  await espoUpdate(entity, studentRec.id, {
    program: sanitizeText(enrolledTitles[0] || studentRec.program || '', 180),
    enrolledPrograms: sanitizeText(enrolledTitles.join(', '), 2000),
    progressPercent: Math.max(0, Math.min(100, avgProgress)),
    assignmentsSubmitted: submittedAssignments.length,
    portalStatus,
    ...(latestWithLink?.submissionLink
      ? { latestSubmissionUrl: sanitizeText(latestWithLink.submissionLink, 255) }
      : {}),
    lastActiveAt: new Date().toISOString(),
  });
}

export async function createStarterEnrollmentAndAssignment(params: {
  userId: string;
  studentEmail: string;
  studentName: string;
  programId: string;
  progressPercent?: number;
}) {
  const prog = await resolveProgramRecord(params.programId);
  if (!prog) return null;

  const nowIso = new Date().toISOString();
  const enrollment = await espoCreate('CEnrollment', {
    name: `${params.studentName} — ${prog.title}`.slice(0, 240),
    externalId: `enr_${Math.random().toString(36).slice(2, 10)}`,
    userId: params.userId,
    studentEmail: normalizeEmail(params.studentEmail),
    programId: prog.id,
    programTitle: prog.title,
    programCategory: prog.category,
    programLevel: prog.level,
    progressPercent: params.progressPercent ?? 0,
    enrolledAtIso: nowIso,
  });

  await espoCreate('CAssignment', {
    name: `Milestone 1: Environment Setup & Foundational Implementation`,
    externalId: `asg_${Math.random().toString(36).slice(2, 10)}`,
    userId: params.userId,
    studentEmail: normalizeEmail(params.studentEmail),
    studentName: params.studentName,
    programId: prog.id,
    programTitle: prog.title,
    title: 'Milestone 1: Environment Setup & Foundational Implementation',
    description:
      'Configure your development workspace, initialize repository documentation, and submit initial code scaffold.',
    submissionLink: '',
    notes: '',
    assignmentStatus: 'Pending',
    feedback: '',
    score: '',
    submittedAtIso: '',
  });

  await refreshStudentCrmAggregates(params.userId);
  return mapEnrollmentFromEspo(enrollment);
}
