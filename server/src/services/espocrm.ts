import crypto from 'crypto';

export type EspoEntityType = 'Lead' | 'Contact' | 'CStudent';
export type EspoSyncStatus = 'synced' | 'skipped' | 'error';

export interface EspoSyncResult {
  syncStatus: EspoSyncStatus;
  entity: string;
  espocrmId: string;
  studentRecordId?: string;
  action?: 'created' | 'updated' | 'skipped' | 'failed';
  error?: string;
}

export interface EspoStudentPayload {
  userId: string;
  fullName: string;
  email: string;
  phone?: string;
  bio?: string;
  program?: string;
  enrolledPrograms?: string[];
  cohort?: string;
  portalStatus?: 'Active' | 'Enrolled' | 'Completed' | 'Paused';
  progressPercent?: number;
  assignmentsSubmitted?: number;
  latestSubmissionUrl?: string;
  registrationSource?: string;
  rawPayload?: Record<string, unknown>;
}

export interface EspoLeadPayload {
  localId?: string;
  referenceNumber?: string;
  fullName: string;
  email: string;
  phone?: string;
  programOfInterest?: string;
  currentExperience?: string;
  preferredContact?: string;
  bestTimeToConnect?: string;
  message?: string;
  sourceLabel?: string;
  status?: string;
  priority?: string;
  cohort?: string;
  formType?: string;
  notes?: string;
  rawPayload?: Record<string, unknown>;
}

export interface EspoContactPayload {
  userId?: string;
  referenceNumber?: string;
  fullName: string;
  email: string;
  phone?: string;
  title?: string;
  bio?: string;
  role?: string;
  programName?: string;
  cohort?: string;
  enrolledPrograms?: string[];
  rawPayload?: Record<string, unknown>;
  sourceLabel?: string;
}

interface EspoConfig {
  enabled: boolean;
  baseUrl: string;
  apiKey: string;
  secretKey: string;
  studentEntity: string;
  timeoutMs: number;
}

export function getEspoConfig(): EspoConfig {
  const baseUrl = (process.env.ESPOCRM_URL || '').trim().replace(/\/+$/, '');
  const apiKey = (process.env.ESPOCRM_API_KEY || '').trim();
  const secretKey = (process.env.ESPOCRM_SECRET_KEY || '').trim();
  const studentEntity = (process.env.ESPOCRM_STUDENT_ENTITY || 'CStudent').trim();
  const syncEnv = (process.env.ESPOCRM_SYNC_ENABLED ?? 'true').trim().toLowerCase();
  const timeoutRaw = Number(process.env.ESPOCRM_TIMEOUT_MS || 8000);
  const timeoutMs = Number.isFinite(timeoutRaw) && timeoutRaw >= 1000 ? timeoutRaw : 8000;

  return {
    enabled: syncEnv !== 'false' && Boolean(baseUrl) && Boolean(apiKey),
    baseUrl,
    apiKey,
    secretKey,
    studentEntity,
    timeoutMs,
  };
}

export function isEspoConfigured(): boolean {
  return getEspoConfig().enabled;
}

export function splitFullName(fullName: string): { firstName: string; lastName: string } {
  const cleaned = (fullName || '').trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return { firstName: '', lastName: 'Unknown' };
  }
  const parts = cleaned.split(' ');
  if (parts.length === 1) {
    return { firstName: '', lastName: parts[0].slice(0, 100) };
  }
  const firstName = parts[0].slice(0, 100);
  const lastName = parts.slice(1).join(' ').slice(0, 100);
  return { firstName, lastName };
}

export function mapLocalLeadStatus(status?: string): string {
  const normalized = (status || '').trim().toLowerCase();
  switch (normalized) {
    case 'contacted':
      return 'Assigned';
    case 'interested':
    case 'in progress':
    case 'under review':
      return 'In Process';
    case 'enrolled':
    case 'resolved':
    case 'approved':
      return 'Converted';
    case 'closed':
    case 'rejected':
      return 'Dead';
    case 'new':
    default:
      return 'New';
  }
}

function sanitizeText(val: unknown, maxLen = 4000): string {
  if (val === null || val === undefined) return '';
  const str = typeof val === 'string' ? val : JSON.stringify(val, null, 2);
  return str.trim().slice(0, maxLen);
}

function buildAuthHeaders(config: EspoConfig, method: string, apiPath: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (method !== 'GET' && method !== 'DELETE') {
    headers['Content-Type'] = 'application/json';
  }

  if (config.secretKey) {
    // EspoCRM HMAC auth: base64(apiKey + ':' + raw_hmac_sha256(METHOD + ' /' + path, secretKey))
    const normalizedPath = apiPath.replace(/^\/+/, '');
    const signTarget = `${method.toUpperCase()} /${normalizedPath}`;
    const hmacDigest = crypto.createHmac('sha256', config.secretKey).update(signTarget).digest();
    const tokenBuffer = Buffer.concat([Buffer.from(`${config.apiKey}:`, 'utf8'), hmacDigest]);
    headers['X-Hmac-Authorization'] = tokenBuffer.toString('base64');
  } else {
    headers['X-Api-Key'] = config.apiKey;
  }

  return headers;
}

class EspoHttpError extends Error {
  status: number;
  body: any;

  constructor(status: number, message: string, body: any) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

async function espoRequest<T = any>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  endpoint: string,
  body?: Record<string, unknown>
): Promise<T> {
  const config = getEspoConfig();
  const cleanEndpoint = endpoint.replace(/^\/+/, '');
  const apiPath = cleanEndpoint.startsWith('api/v1/') ? cleanEndpoint : `api/v1/${cleanEndpoint}`;
  const url = `${config.baseUrl}/${apiPath}`;
  const pathForHmac = cleanEndpoint.startsWith('api/v1/')
    ? cleanEndpoint.slice('api/v1/'.length)
    : cleanEndpoint;

  const res = await fetch(url, {
    method,
    headers: buildAuthHeaders(config, method, pathForHmac),
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(config.timeoutMs),
  });

  const text = await res.text();
  let parsed: any = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { raw: text };
    }
  }

  if (!res.ok) {
    const serverMsg =
      res.headers.get('X-Status-Reason') ||
      parsed?.message ||
      parsed?.reason ||
      `EspoCRM HTTP ${res.status}`;
    throw new EspoHttpError(res.status, serverMsg, parsed);
  }

  return parsed as T;
}

function extractDuplicateId(errorBody: any): string | null {
  if (!errorBody) return null;
  if (Array.isArray(errorBody) && errorBody[0]?.id) {
    return String(errorBody[0].id);
  }
  if (Array.isArray(errorBody?.data) && errorBody.data[0]?.id) {
    return String(errorBody.data[0].id);
  }
  if (errorBody?.id) {
    return String(errorBody.id);
  }
  return null;
}

async function findByEmail(entity: string, email: string): Promise<any | null> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return null;
  const selectFields =
    entity === 'Lead' || entity === 'Contact'
      ? 'id,firstName,lastName,emailAddress,phoneNumber,title,description,status'
      : 'id,firstName,lastName,emailAddress,phoneNumber,description,portalStatus';
  const params = new URLSearchParams({
    'where[0][type]': 'equals',
    'where[0][attribute]': 'emailAddress',
    'where[0][value]': normalized,
    maxSize: '1',
    select: selectFields,
  });
  const data = await espoRequest<{ list?: any[] }>('GET', `${entity}?${params.toString()}`);
  return data?.list?.[0] || null;
}

function appendDescription(existing: string | undefined, entry: string): string {
  const prev = (existing || '').trim();
  const next = entry.trim();
  if (!prev) return next.slice(0, 12000);
  if (prev.includes(next)) return prev.slice(0, 12000);
  return `${prev}\n\n---\n${next}`.slice(-12000);
}

function buildLeadDescription(input: EspoLeadPayload): string {
  const lines = [
    `[Astra Pathways Sync · ${new Date().toISOString()}]`,
    input.localId ? `Local ID: ${input.localId}` : '',
    input.referenceNumber ? `Reference Number: ${input.referenceNumber}` : '',
    input.formType ? `Form Type: ${input.formType}` : '',
    input.sourceLabel ? `Origin Source: ${input.sourceLabel}` : '',
    input.programOfInterest ? `Program of Interest: ${input.programOfInterest}` : '',
    input.cohort ? `Cohort: ${input.cohort}` : '',
    input.priority ? `Priority: ${input.priority}` : '',
    input.currentExperience ? `Experience Level: ${input.currentExperience}` : '',
    input.preferredContact ? `Preferred Contact: ${input.preferredContact}` : '',
    input.bestTimeToConnect ? `Best Time to Connect: ${input.bestTimeToConnect}` : '',
    input.message ? `Message:\n${input.message}` : '',
    input.notes ? `Internal Notes: ${input.notes}` : '',
  ].filter(Boolean);

  if (input.rawPayload && Object.keys(input.rawPayload).length > 0) {
    lines.push(`Submitted Payload:\n${sanitizeText(input.rawPayload, 5000)}`);
  }

  return lines.join('\n');
}

function buildContactDescription(input: EspoContactPayload): string {
  const lines = [
    `[Astra Pathways Contact Sync · ${new Date().toISOString()}]`,
    input.userId ? `Student User ID: ${input.userId}` : '',
    input.referenceNumber ? `Reference Number: ${input.referenceNumber}` : '',
    input.sourceLabel ? `Source: ${input.sourceLabel}` : '',
    input.role ? `Role: ${input.role}` : '',
    input.programName ? `Program: ${input.programName}` : '',
    input.cohort ? `Cohort: ${input.cohort}` : '',
    input.enrolledPrograms && input.enrolledPrograms.length > 0
      ? `Enrolled Programs: ${input.enrolledPrograms.join(', ')}`
      : '',
    input.bio ? `Bio: ${input.bio}` : '',
  ].filter(Boolean);

  if (input.rawPayload && Object.keys(input.rawPayload).length > 0) {
    lines.push(`Submitted Details:\n${sanitizeText(input.rawPayload, 5000)}`);
  }

  return lines.join('\n');
}

export async function syncLeadToEspoCrm(input: EspoLeadPayload): Promise<EspoSyncResult> {
  const config = getEspoConfig();
  if (!config.enabled) {
    return { syncStatus: 'skipped', entity: 'Lead', espocrmId: '', action: 'skipped' };
  }

  const email = input.email.trim().toLowerCase();
  const { firstName, lastName } = splitFullName(input.fullName);
  const entryDesc = buildLeadDescription(input);
  const titleText = sanitizeText(input.programOfInterest || input.formType || 'Program Inquiry', 100);

  try {
    const existing = await findByEmail('Lead', email);
    if (existing?.id) {
      const updated = await espoRequest<{ id: string }>('PUT', `Lead/${existing.id}`, {
        firstName: firstName || existing.firstName || '',
        lastName: lastName || existing.lastName,
        emailAddress: email,
        ...(input.phone ? { phoneNumber: input.phone.trim() } : {}),
        ...(titleText ? { title: titleText } : {}),
        description: appendDescription(existing.description, entryDesc),
      });
      return {
        syncStatus: 'synced',
        entity: 'Lead',
        espocrmId: updated?.id || existing.id,
        action: 'updated',
      };
    }

    const payload = {
      firstName,
      lastName,
      emailAddress: email,
      phoneNumber: (input.phone || '').trim(),
      source: 'Web Site',
      status: mapLocalLeadStatus(input.status),
      title: titleText,
      description: entryDesc,
    };

    try {
      const created = await espoRequest<{ id: string }>('POST', 'Lead', payload);
      return {
        syncStatus: 'synced',
        entity: 'Lead',
        espocrmId: created.id,
        action: 'created',
      };
    } catch (err) {
      if (err instanceof EspoHttpError && err.status === 409) {
        const dupId = extractDuplicateId(err.body) || (await findByEmail('Lead', email))?.id;
        if (dupId) {
          const existingRecord = await espoRequest<any>('GET', `Lead/${dupId}`);
          await espoRequest('PUT', `Lead/${dupId}`, {
            ...(input.phone ? { phoneNumber: input.phone.trim() } : {}),
            ...(titleText ? { title: titleText } : {}),
            description: appendDescription(existingRecord?.description, entryDesc),
          });
          return {
            syncStatus: 'synced',
            entity: 'Lead',
            espocrmId: dupId,
            action: 'updated',
          };
        }
      }
      throw err;
    }
  } catch (err: any) {
    const errorMsg = sanitizeText(err?.message || 'Unknown EspoCRM Lead sync error', 500);
    console.warn(`[EspoCRM] Lead sync warning (${email}): ${errorMsg}`);
    return {
      syncStatus: 'error',
      entity: 'Lead',
      espocrmId: '',
      action: 'failed',
      error: errorMsg,
    };
  }
}

export async function syncContactToEspoCrm(input: EspoContactPayload): Promise<EspoSyncResult> {
  const config = getEspoConfig();
  if (!config.enabled) {
    return { syncStatus: 'skipped', entity: 'Contact', espocrmId: '', action: 'skipped' };
  }

  const email = input.email.trim().toLowerCase();
  const { firstName, lastName } = splitFullName(input.fullName);
  const entryDesc = buildContactDescription(input);
  const titleText = sanitizeText(input.title || input.programName || 'Astra Pathways Student', 100);

  try {
    const existing = await findByEmail('Contact', email);
    if (existing?.id) {
      const updated = await espoRequest<{ id: string }>('PUT', `Contact/${existing.id}`, {
        firstName: firstName || existing.firstName || '',
        lastName: lastName || existing.lastName,
        emailAddress: email,
        ...(input.phone ? { phoneNumber: input.phone.trim() } : {}),
        ...(titleText ? { title: titleText } : {}),
        description: appendDescription(existing.description, entryDesc),
      });
      return {
        syncStatus: 'synced',
        entity: 'Contact',
        espocrmId: updated?.id || existing.id,
        action: 'updated',
      };
    }

    const payload = {
      firstName,
      lastName,
      emailAddress: email,
      phoneNumber: (input.phone || '').trim(),
      title: titleText,
      description: entryDesc,
    };

    try {
      const created = await espoRequest<{ id: string }>('POST', 'Contact', payload);
      return {
        syncStatus: 'synced',
        entity: 'Contact',
        espocrmId: created.id,
        action: 'created',
      };
    } catch (err) {
      if (err instanceof EspoHttpError && err.status === 409) {
        const dupId = extractDuplicateId(err.body) || (await findByEmail('Contact', email))?.id;
        if (dupId) {
          const existingRecord = await espoRequest<any>('GET', `Contact/${dupId}`);
          await espoRequest('PUT', `Contact/${dupId}`, {
            ...(input.phone ? { phoneNumber: input.phone.trim() } : {}),
            ...(titleText ? { title: titleText } : {}),
            description: appendDescription(existingRecord?.description, entryDesc),
          });
          return {
            syncStatus: 'synced',
            entity: 'Contact',
            espocrmId: dupId,
            action: 'updated',
          };
        }
      }
      throw err;
    }
  } catch (err: any) {
    const errorMsg = sanitizeText(err?.message || 'Unknown EspoCRM Contact sync error', 500);
    console.warn(`[EspoCRM] Contact sync warning (${email}): ${errorMsg}`);
  return {
    syncStatus: 'error',
    entity: 'Contact',
    espocrmId: '',
    action: 'failed',
    error: errorMsg,
  };
}
}

export async function syncStudentToEspoCrm(input: EspoStudentPayload): Promise<EspoSyncResult> {
  const config = getEspoConfig();
  if (!config.enabled) {
    return { syncStatus: 'skipped', entity: config.studentEntity, espocrmId: '', action: 'skipped' };
  }

  const email = input.email.trim().toLowerCase();
  const { firstName, lastName } = splitFullName(input.fullName);
  const enrolledList = (input.enrolledPrograms || []).filter(Boolean);
  const primaryProgram = sanitizeText(input.program || enrolledList[0] || 'General Track', 180);

  // Keep CRM Contact synchronized and obtain contactId to link onto the dedicated Students tab record
  const contactRes = await syncContactToEspoCrm({
    userId: input.userId,
    fullName: input.fullName,
    email,
    phone: input.phone || '',
    bio: input.bio || '',
    role: 'student',
    programName: primaryProgram,
    cohort: input.cohort || '',
    enrolledPrograms: enrolledList,
    title: primaryProgram || 'Student — Astra Pathways',
    sourceLabel: input.registrationSource || 'Student Portal',
    rawPayload: input.rawPayload,
  });

  const entryDesc = buildContactDescription({
    userId: input.userId,
    fullName: input.fullName,
    email,
    phone: input.phone || '',
    bio: input.bio || '',
    role: 'student',
    programName: primaryProgram,
    cohort: input.cohort || '',
    enrolledPrograms: enrolledList,
    sourceLabel: input.registrationSource || 'Student Portal',
    rawPayload: input.rawPayload,
  });

  const studentFields: Record<string, unknown> = {
    firstName,
    lastName,
    emailAddress: email,
    phoneNumber: (input.phone || '').trim(),
    studentUserId: sanitizeText(input.userId, 64),
    program: primaryProgram,
    enrolledPrograms: enrolledList.join('\n'),
    cohort: sanitizeText(input.cohort || '', 120),
    portalStatus: input.portalStatus || 'Active',
    progressPercent: Math.min(100, Math.max(0, Math.round(Number(input.progressPercent) || 0))),
    assignmentsSubmitted: Math.max(0, Math.round(Number(input.assignmentsSubmitted) || 0)),
    ...(input.latestSubmissionUrl ? { latestSubmissionUrl: sanitizeText(input.latestSubmissionUrl, 255) } : {}),
    bio: sanitizeText(input.bio || '', 4000),
    registrationSource: sanitizeText(input.registrationSource || 'Student Portal', 120),
    lastActiveAt: new Date().toISOString(),
    ...(contactRes.espocrmId ? { contactId: contactRes.espocrmId } : {}),
  };

  try {
    const existing = await findByEmail(config.studentEntity, email);
    if (existing?.id) {
      const updated = await espoRequest<{ id: string }>('PUT', `${config.studentEntity}/${existing.id}`, {
        ...studentFields,
        firstName: firstName || existing.firstName || '',
        lastName: lastName || existing.lastName,
        description: appendDescription(existing.description, entryDesc),
      });
      return {
        syncStatus: 'synced',
        entity: config.studentEntity,
        espocrmId: contactRes.espocrmId || '',
        studentRecordId: updated?.id || existing.id,
        action: 'updated',
      };
    }

    try {
      const created = await espoRequest<{ id: string }>('POST', config.studentEntity, {
        ...studentFields,
        description: entryDesc,
      });
      return {
        syncStatus: 'synced',
        entity: config.studentEntity,
        espocrmId: contactRes.espocrmId || '',
        studentRecordId: created.id,
        action: 'created',
      };
    } catch (err) {
      if (err instanceof EspoHttpError && err.status === 409) {
        const dupId = extractDuplicateId(err.body) || (await findByEmail(config.studentEntity, email))?.id;
        if (dupId) {
          const existingRecord = await espoRequest<any>('GET', `${config.studentEntity}/${dupId}`);
          await espoRequest('PUT', `${config.studentEntity}/${dupId}`, {
            ...studentFields,
            description: appendDescription(existingRecord?.description, entryDesc),
          });
          return {
            syncStatus: 'synced',
            entity: config.studentEntity,
            espocrmId: contactRes.espocrmId || '',
            studentRecordId: dupId,
            action: 'updated',
          };
        }
      }
      throw err;
    }
  } catch (err: any) {
    const errorMsg = sanitizeText(err?.message || 'Unknown EspoCRM Student tab sync error', 500);
    console.warn(`[EspoCRM] Student tab sync warning (${email}): ${errorMsg}`);
    return {
      syncStatus: contactRes.syncStatus === 'synced' ? 'error' : 'error',
      entity: config.studentEntity,
      espocrmId: contactRes.espocrmId || '',
      studentRecordId: '',
      action: 'failed',
      error: errorMsg,
    };
  }
}

export async function syncUserSnapshotToEspoCrm(
  db: { prepare: (sql: string) => any },
  userId: string,
  options?: {
    registrationSource?: string;
    latestSubmissionUrl?: string;
  }
): Promise<EspoSyncResult> {
  const user = db.prepare('SELECT id, email, name, role, bio, phone FROM users WHERE id = ?').get(userId) as any;
  if (!user) {
    return { syncStatus: 'skipped', entity: getEspoConfig().studentEntity, espocrmId: '', action: 'skipped' };
  }

  const enrollments = db.prepare(`
    SELECT e.progress_percent, p.title, p.level
    FROM student_enrollments e
    JOIN programs p ON e.program_id = p.id
    WHERE e.user_id = ?
    ORDER BY e.enrolled_at DESC
  `).all(userId) as { progress_percent: number; title: string; level: string }[];

  const assignments = db.prepare(`
    SELECT submission_link, status, submitted_at
    FROM student_assignments
    WHERE user_id = ? AND status != 'Pending'
    ORDER BY submitted_at DESC
  `).all(userId) as { submission_link?: string; status: string }[];

  const avgProgress =
    enrollments.length > 0
      ? Math.round(enrollments.reduce((sum, e) => sum + (e.progress_percent || 0), 0) / enrollments.length)
      : 0;

  const portalStatus: EspoStudentPayload['portalStatus'] =
    enrollments.length === 0
      ? 'Active'
      : avgProgress >= 100
      ? 'Completed'
      : 'Enrolled';

  const latestSubmissionUrl =
    options?.latestSubmissionUrl || assignments.find((a) => a.submission_link)?.submission_link || '';

  const res = await syncStudentToEspoCrm({
    userId: user.id,
    fullName: user.name,
    email: user.email,
    phone: user.phone || '',
    bio: user.bio || '',
    program: enrollments[0]?.title || 'General Track',
    enrolledPrograms: enrollments.map((e) => `${e.title} (${e.progress_percent || 0}%)`),
    cohort: enrollments[0]?.level || '',
    portalStatus,
    progressPercent: avgProgress,
    assignmentsSubmitted: assignments.length,
    latestSubmissionUrl,
    registrationSource: options?.registrationSource || 'Student Portal',
  });

  db.prepare(`
    UPDATE users SET
      espocrm_contact_id = CASE WHEN ? != '' THEN ? ELSE espocrm_contact_id END,
      espocrm_student_id = CASE WHEN ? != '' THEN ? ELSE espocrm_student_id END,
      espocrm_sync_status = ?,
      espocrm_last_error = ?
    WHERE id = ?
  `).run(
    res.espocrmId || '',
    res.espocrmId || '',
    res.studentRecordId || '',
    res.studentRecordId || '',
    res.syncStatus,
    res.error || '',
    userId
  );

  return res;
}

export async function syncFormSubmissionToEspoCrm(input: {
  id: string;
  leadId?: string;
  referenceNumber: string;
  formType: string;
  fullName: string;
  email: string;
  phone?: string;
  programName?: string;
  cohort?: string;
  priority?: string;
  status?: string;
  summaryMessage?: string;
  payload: Record<string, unknown>;
}): Promise<{ primary: EspoSyncResult; lead?: EspoSyncResult }> {
  const formattedFormName = input.formType
    .split('_')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  const summaryMessage =
    input.summaryMessage ||
    (input.payload.reason as string) ||
    (input.payload.message as string) ||
    (input.payload.query_details as string) ||
    (input.payload.description as string) ||
    `Submitted ${formattedFormName} (Ref: ${input.referenceNumber})`;

  if (input.formType === 'enrollment') {
    const primary = await syncStudentToEspoCrm({
      userId: input.id,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone || '',
      program: input.programName || 'Enrolled Student',
      enrolledPrograms: input.programName ? [input.programName] : [],
      cohort: input.cohort || '',
      portalStatus: 'Enrolled',
      registrationSource: 'Form: Enrollment Application',
      rawPayload: {
        referenceNumber: input.referenceNumber,
        ...input.payload,
      },
    });

    const lead = await syncLeadToEspoCrm({
      localId: input.leadId || input.id,
      referenceNumber: input.referenceNumber,
      formType: formattedFormName,
      sourceLabel: `Form: ${formattedFormName}`,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone || '',
      programOfInterest: input.programName || 'General',
      cohort: input.cohort || '',
      priority: input.priority || 'Standard',
      status: 'Enrolled',
      message: summaryMessage,
      notes: `Contact ID: ${primary.espocrmId || 'pending'} | Student Tab ID: ${primary.studentRecordId || 'pending'} | Ref: ${input.referenceNumber}`,
      rawPayload: input.payload,
    });

    return { primary, lead };
  }

  const primary = await syncLeadToEspoCrm({
    localId: input.leadId || input.id,
    referenceNumber: input.referenceNumber,
    formType: formattedFormName,
    sourceLabel: `Form: ${formattedFormName}`,
    fullName: input.fullName,
    email: input.email,
    phone: input.phone || '',
    programOfInterest: input.programName || 'General',
    cohort: input.cohort || '',
    priority: input.priority || 'Standard',
    status: input.status || 'New',
    message: summaryMessage,
    notes: `Ref: ${input.referenceNumber}`,
    rawPayload: input.payload,
  });

  return { primary, lead: primary };
}

export async function updateEspoRecord(
  entity: EspoEntityType,
  espocrmId: string,
  updates: { status?: string; notes?: string; title?: string; descriptionAppend?: string }
): Promise<EspoSyncResult> {
  const config = getEspoConfig();
  if (!config.enabled || !espocrmId) {
    return { syncStatus: 'skipped', entity, espocrmId: espocrmId || '', action: 'skipped' };
  }

  try {
    const current = await espoRequest<any>('GET', `${entity}/${espocrmId}`);
    const body: Record<string, unknown> = {};

    if (entity === 'Lead' && updates.status) {
      body.status = mapLocalLeadStatus(updates.status);
    }
    if (updates.title) {
      body.title = sanitizeText(updates.title, 100);
    }
    if (updates.descriptionAppend || updates.notes) {
      const noteBlock = [
        `[Admin Update · ${new Date().toISOString()}]`,
        updates.status ? `Status: ${updates.status}` : '',
        updates.notes ? `Notes: ${updates.notes}` : '',
        updates.descriptionAppend || '',
      ]
        .filter(Boolean)
        .join('\n');
      body.description = appendDescription(current?.description, noteBlock);
    }

    if (Object.keys(body).length > 0) {
      await espoRequest('PUT', `${entity}/${espocrmId}`, body);
    }

    return { syncStatus: 'synced', entity, espocrmId, action: 'updated' };
  } catch (err: any) {
    const errorMsg = sanitizeText(err?.message || 'Unknown EspoCRM update error', 500);
    console.warn(`[EspoCRM] Update warning (${entity}/${espocrmId}): ${errorMsg}`);
    return { syncStatus: 'error', entity, espocrmId, action: 'failed', error: errorMsg };
  }
}

export async function checkEspoCrmHealth(): Promise<{
  configured: boolean;
  reachable: boolean;
  url: string;
  user?: string;
  error?: string;
}> {
  const config = getEspoConfig();
  if (!config.enabled) {
    return {
      configured: false,
      reachable: false,
      url: config.baseUrl || '',
      error: 'ESPOCRM_URL or ESPOCRM_API_KEY is not configured (or ESPOCRM_SYNC_ENABLED=false).',
    };
  }

  try {
    const data = await espoRequest<{ user?: { userName?: string } }>('GET', 'App/user');
    return {
      configured: true,
      reachable: true,
      url: config.baseUrl,
      user: data?.user?.userName || 'authenticated',
    };
  } catch (err: any) {
    return {
      configured: true,
      reachable: false,
      url: config.baseUrl,
      error: sanitizeText(err?.message || 'Connection failed', 300),
    };
  }
}
