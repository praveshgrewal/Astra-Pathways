import crypto from 'crypto';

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
  followUpDate?: string | null;
  assignedTo?: string;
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

export interface EspoConfig {
  enabled: boolean;
  baseUrl: string;
  apiKey: string;
  secretKey: string;
  studentEntity: string;
  timeoutMs: number;
}

export interface EspoWhereClause {
  type:
    | 'equals'
    | 'notEquals'
    | 'contains'
    | 'startsWith'
    | 'endsWith'
    | 'isTrue'
    | 'isFalse'
    | 'isNull'
    | 'isNotNull'
    | 'in';
  attribute: string;
  value?: unknown;
}

export interface EspoListParams {
  maxSize?: number;
  offset?: number;
  orderBy?: string;
  order?: 'asc' | 'desc';
  where?: EspoWhereClause[];
  select?: string[];
}

export interface EspoListResponse<T = any> {
  total: number;
  list: T[];
}

/**
 * Reads live EspoCRM configuration from environment variables.
 */
export function getEspoConfig(): EspoConfig {
  const rawUrl = (process.env.ESPOCRM_URL || '').trim().replace(/\/+$/, '');
  const baseUrl =
    rawUrl && !/^https?:\/\//i.test(rawUrl) ? `http://${rawUrl}` : rawUrl;
  const apiKey = (process.env.ESPOCRM_API_KEY || '').trim();
  const secretKey = (process.env.ESPOCRM_SECRET_KEY || '').trim();
  const studentEntity = (process.env.ESPOCRM_STUDENT_ENTITY || 'CStudent').trim();
  const syncEnv = (process.env.ESPOCRM_SYNC_ENABLED ?? 'true').trim().toLowerCase();
  const timeoutRaw = Number(process.env.ESPOCRM_TIMEOUT_MS || 10000);
  const timeoutMs = Number.isFinite(timeoutRaw) && timeoutRaw >= 1000 ? timeoutRaw : 10000;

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

export function normalizeEmail(email: string): string {
  return (email || '').trim().toLowerCase();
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
  return {
    firstName: parts[0].slice(0, 100),
    lastName: parts.slice(1).join(' ').slice(0, 100),
  };
}

export function mapLocalLeadStatus(status?: string): string {
  const normalized = (status || '').trim().toLowerCase();
  switch (normalized) {
    case 'contacted':
      return 'Assigned';
    case 'interested':
    case 'follow-up':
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

export function reverseMapEspoLeadStatus(status?: string): string {
  const normalized = (status || '').trim().toLowerCase();
  switch (normalized) {
    case 'assigned':
      return 'Contacted';
    case 'in process':
      return 'Follow-up';
    case 'converted':
      return 'Enrolled';
    case 'dead':
    case 'recycled':
      return 'Closed';
    case 'new':
    default:
      return 'New';
  }
}

export function sanitizeText(val: unknown, maxLen = 4000): string {
  if (val === null || val === undefined) return '';
  const str = typeof val === 'string' ? val : JSON.stringify(val, null, 2);
  return str.trim().slice(0, maxLen);
}

export function parseJsonSafe<T = unknown>(val: unknown, fallback: T): T {
  if (val === null || val === undefined || val === '') return fallback;
  if (typeof val !== 'string') return val as T;
  try {
    return JSON.parse(val) as T;
  } catch {
    return fallback;
  }
}

function buildAuthHeaders(
  config: EspoConfig,
  method: string,
  apiPath: string,
  extraHeaders?: Record<string, string>
): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...extraHeaders,
  };

  if (method !== 'GET' && method !== 'DELETE') {
    headers['Content-Type'] = 'application/json';
  }

  if (config.secretKey) {
    const normalizedPath = apiPath.replace(/^\/+/, '');
    const signTarget = `${method.toUpperCase()} /${normalizedPath}`;
    const hmacDigest = crypto.createHmac('sha256', config.secretKey).update(signTarget).digest();
    headers['X-Hmac-Authorization'] = Buffer.concat([
      Buffer.from(`${config.apiKey}:`, 'utf8'),
      hmacDigest,
    ]).toString('base64');
  } else {
    headers['X-Api-Key'] = config.apiKey;
  }

  return headers;
}

export class EspoHttpError extends Error {
  status: number;
  body: any;

  constructor(status: number, message: string, body: any) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

function assertEspoConfigured(): EspoConfig {
  const config = getEspoConfig();
  if (!config.baseUrl || !config.apiKey) {
    throw new Error('EspoCRM connection is not configured. Check ESPOCRM_URL and ESPOCRM_API_KEY.');
  }
  return config;
}

export async function espoRequest<T = any>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  endpoint: string,
  body?: Record<string, unknown>,
  extraHeaders?: Record<string, string>
): Promise<T> {
  const config = assertEspoConfigured();
  const cleanEndpoint = endpoint.replace(/^\/+/, '');
  const apiPath = cleanEndpoint.startsWith('api/v1/') ? cleanEndpoint : `api/v1/${cleanEndpoint}`;
  const url = `${config.baseUrl}/${apiPath}`;
  const pathForHmac = cleanEndpoint.startsWith('api/v1/')
    ? cleanEndpoint.slice('api/v1/'.length)
    : cleanEndpoint;

  const res = await fetch(url, {
    method,
    headers: buildAuthHeaders(config, method, pathForHmac, extraHeaders),
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(config.timeoutMs),
  });

  const text = await res.text();
  let parsed: any = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
  }

  if (!res.ok) {
    const msg =
      (parsed && typeof parsed === 'object' && (parsed.message || parsed.reason)) ||
      (typeof parsed === 'string' && parsed) ||
      `EspoCRM HTTP ${res.status}`;
    throw new EspoHttpError(res.status, `EspoCRM ${method} ${endpoint} failed: ${msg}`, parsed);
  }

  return parsed as T;
}

function isPhoneValidationError(err: unknown): boolean {
  if (!(err instanceof EspoHttpError) || err.status !== 400) return false;
  const serialized = `${err.message} ${JSON.stringify(err.body || '')}`.toLowerCase();
  return serialized.includes('phonenumber') || serialized.includes('phone');
}

function sanitizePhoneFieldForPayload(payload: Record<string, unknown>): Record<string, unknown> {
  const clone: Record<string, unknown> = { ...payload };
  if (typeof clone.phoneNumber === 'string') {
    const digits = clone.phoneNumber.replace(/\D/g, '');
    if (digits.length < 7) {
      delete clone.phoneNumber;
    } else {
      clone.phoneNumber = clone.phoneNumber.trim();
    }
  }
  return clone;
}

function stripPhoneNumberField(payload: Record<string, unknown>): Record<string, unknown> {
  const clone = { ...payload };
  delete clone.phoneNumber;
  return clone;
}

/**
 * Queries a paginated list from any EspoCRM entity.
 */
export async function espoList<T = any>(
  entity: string,
  params: EspoListParams = {}
): Promise<EspoListResponse<T>> {
  const qs = new URLSearchParams();
  qs.set('maxSize', String(params.maxSize ?? 200));
  qs.set('offset', String(params.offset ?? 0));
  if (params.orderBy) qs.set('orderBy', params.orderBy);
  if (params.order) qs.set('order', params.order);
  if (params.select && params.select.length > 0) {
    qs.set('select', params.select.join(','));
  }

  (params.where || []).forEach((clause, idx) => {
    qs.set(`where[${idx}][type]`, clause.type);
    qs.set(`where[${idx}][attribute]`, clause.attribute);
    if (clause.value !== undefined) {
      if (Array.isArray(clause.value)) {
        clause.value.forEach((v, vIdx) => {
          qs.set(`where[${idx}][value][${vIdx}]`, String(v));
        });
      } else {
        qs.set(`where[${idx}][value]`, String(clause.value));
      }
    }
  });

  const data = await espoRequest<EspoListResponse<T>>('GET', `${entity}?${qs.toString()}`);
  return {
    total: typeof data?.total === 'number' ? data.total : (data?.list?.length || 0),
    list: Array.isArray(data?.list) ? data.list : [],
  };
}

/**
 * Fetches all matching records across pages cleanly.
 */
export async function espoGetAll<T = any>(
  entity: string,
  params: Omit<EspoListParams, 'offset'> = {}
): Promise<T[]> {
  const pageSize = Math.min(params.maxSize ?? 200, 200);
  const all: T[] = [];
  let offset = 0;

  while (true) {
    const page = await espoList<T>(entity, { ...params, maxSize: pageSize, offset });
    all.push(...page.list);
    if (page.list.length < pageSize || all.length >= page.total) {
      break;
    }
    offset += pageSize;
    if (offset > 5000) break;
  }

  return all;
}

/**
 * Fetches a single record by its native EspoCRM ID, returning null if not found.
 */
export async function espoGetById<T = any>(entity: string, id: string): Promise<T | null> {
  const cleanId = (id || '').trim();
  if (!cleanId) return null;
  try {
    return await espoRequest<T>('GET', `${entity}/${encodeURIComponent(cleanId)}`);
  } catch (err) {
    if (err instanceof EspoHttpError && (err.status === 404 || err.status === 400)) {
      return null;
    }
    throw err;
  }
}

/**
 * Finds the first record matching attribute == value.
 */
export async function espoFindOne<T = any>(
  entity: string,
  attribute: string,
  value: string | number | boolean
): Promise<T | null> {
  const res = await espoList<T>(entity, {
    maxSize: 1,
    where: [{ type: 'equals', attribute, value }],
  });
  return res.list[0] || null;
}

/**
 * Resolves a record by custom external/slug attribute OR native EspoCRM ID.
 */
export async function espoResolveRecord<T = any>(
  entity: string,
  idOrExternal: string,
  externalAttr = 'externalId'
): Promise<T | null> {
  const key = (idOrExternal || '').trim();
  if (!key) return null;

  const byExt = await espoFindOne<T>(entity, externalAttr, key);
  if (byExt) return byExt;

  return espoGetById<T>(entity, key);
}

/**
 * Creates a record in EspoCRM with automatic non-E.164 phone fallback.
 */
export async function espoCreate<T = any>(
  entity: string,
  payload: Record<string, unknown>,
  options: { skipDuplicateCheck?: boolean } = {}
): Promise<T> {
  const prepared = sanitizePhoneFieldForPayload(payload);
  const headers = options.skipDuplicateCheck ? { 'X-Skip-Duplicate-Check': 'true' } : undefined;

  try {
    return await espoRequest<T>('POST', entity, prepared, headers);
  } catch (err) {
    if (isPhoneValidationError(err) && 'phoneNumber' in prepared) {
      return espoRequest<T>('POST', entity, stripPhoneNumberField(prepared), headers);
    }
    throw err;
  }
}

/**
 * Updates an existing record in EspoCRM with automatic non-E.164 phone fallback.
 */
export async function espoUpdate<T = any>(
  entity: string,
  id: string,
  payload: Record<string, unknown>
): Promise<T> {
  const prepared = sanitizePhoneFieldForPayload(payload);
  try {
    return await espoRequest<T>('PUT', `${entity}/${encodeURIComponent(id)}`, prepared);
  } catch (err) {
    if (isPhoneValidationError(err) && 'phoneNumber' in prepared) {
      return espoRequest<T>(
        'PUT',
        `${entity}/${encodeURIComponent(id)}`,
        stripPhoneNumberField(prepared)
      );
    }
    throw err;
  }
}

/**
 * Deletes a record by native EspoCRM ID.
 */
export async function espoDelete(entity: string, id: string): Promise<boolean> {
  await espoRequest('DELETE', `${entity}/${encodeURIComponent(id)}`);
  return true;
}

// ============================================================================
// Domain Helpers & Legacy Sync Wrappers (Now 100% Native EspoCRM Persistence)
// ============================================================================

async function findByEmail(entity: string, email: string): Promise<any | null> {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) return null;
  const res = await espoList(entity, {
    maxSize: 1,
    orderBy: 'modifiedAt',
    order: 'desc',
    where: [{ type: 'equals', attribute: 'emailAddress', value: cleanEmail }],
  });
  return res.list[0] || null;
}

export async function syncContactToEspo(payload: EspoContactPayload): Promise<EspoSyncResult> {
  const email = normalizeEmail(payload.email);
  const { firstName, lastName } = splitFullName(payload.fullName);

  const body: Record<string, unknown> = {
    firstName,
    lastName,
    emailAddress: email,
    title: sanitizeText(payload.title || (payload.role === 'admin' ? 'Platform Admin' : 'Registered Student'), 100),
    description: sanitizeText(
      [
        payload.sourceLabel ? `Source: ${payload.sourceLabel}` : '',
        payload.userId ? `Astra User ID: ${payload.userId}` : '',
        payload.referenceNumber ? `Reference: ${payload.referenceNumber}` : '',
        payload.programName ? `Program: ${payload.programName}` : '',
        payload.cohort ? `Cohort: ${payload.cohort}` : '',
        payload.enrolledPrograms?.length
          ? `Enrolled Programs: ${payload.enrolledPrograms.join(', ')}`
          : '',
        payload.bio ? `Bio / Background: ${payload.bio}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    ),
  };

  if (payload.phone?.trim()) {
    body.phoneNumber = payload.phone.trim();
    body.cRawPhone = payload.phone.trim();
  }

  try {
    const existing = await findByEmail('Contact', email);
    if (existing?.id) {
      const updated = await espoUpdate('Contact', existing.id, body);
      return {
        syncStatus: 'synced',
        entity: 'Contact',
        espocrmId: updated?.id || existing.id,
        action: 'updated',
      };
    }

    const created = await espoCreate('Contact', body, { skipDuplicateCheck: true });
    return {
      syncStatus: 'synced',
      entity: 'Contact',
      espocrmId: created?.id || '',
      action: 'created',
    };
  } catch (err: any) {
    return {
      syncStatus: 'error',
      entity: 'Contact',
      espocrmId: '',
      action: 'failed',
      error: err?.message || 'EspoCRM Contact sync failed',
    };
  }
}

export async function syncStudentToEspo(
  payload: EspoStudentPayload
): Promise<EspoSyncResult> {
  const config = getEspoConfig();
  const studentEntity = config.studentEntity || 'CStudent';
  const email = normalizeEmail(payload.email);
  const { firstName, lastName } = splitFullName(payload.fullName);

  const contactResult = await syncContactToEspo({
    userId: payload.userId,
    fullName: payload.fullName,
    email,
    phone: payload.phone,
    bio: payload.bio,
    role: 'student',
    programName: payload.program,
    cohort: payload.cohort,
    enrolledPrograms: payload.enrolledPrograms,
    sourceLabel: payload.registrationSource || 'Student Portal',
  });

  const studentBody: Record<string, unknown> = {
    firstName,
    lastName,
    emailAddress: email,
    studentUserId: sanitizeText(payload.userId, 64),
    program: sanitizeText(payload.program || '', 180),
    enrolledPrograms: sanitizeText((payload.enrolledPrograms || []).join(', '), 2000),
    cohort: sanitizeText(payload.cohort || '', 120),
    portalStatus: payload.portalStatus || (payload.enrolledPrograms?.length ? 'Enrolled' : 'Active'),
    progressPercent: Math.max(0, Math.min(100, Math.round(Number(payload.progressPercent || 0)))),
    assignmentsSubmitted: Math.max(0, Math.round(Number(payload.assignmentsSubmitted || 0))),
    registrationSource: sanitizeText(payload.registrationSource || 'Student Portal Registration', 120),
    lastActiveAt: new Date().toISOString(),
    bio: sanitizeText(payload.bio || '', 2000),
    description: sanitizeText(
      [
        `Student User ID: ${payload.userId}`,
        payload.program ? `Primary Program: ${payload.program}` : '',
        payload.enrolledPrograms?.length
          ? `Enrolled Programs: ${payload.enrolledPrograms.join(', ')}`
          : '',
        payload.bio ? `Career / Learning Goal: ${payload.bio}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    ),
  };

  if (payload.phone?.trim()) {
    studentBody.phoneNumber = payload.phone.trim();
    studentBody.rawPhone = payload.phone.trim();
  }
  if (payload.latestSubmissionUrl?.trim()) {
    studentBody.latestSubmissionUrl = payload.latestSubmissionUrl.trim().slice(0, 255);
  }
  if (contactResult.espocrmId) {
    studentBody.contactId = contactResult.espocrmId;
  }

  let existing = payload.userId
    ? await espoFindOne(studentEntity, 'studentUserId', payload.userId)
    : null;
  if (!existing && email) {
    existing = await findByEmail(studentEntity, email);
  }

  if (existing?.id) {
    const updated = await espoUpdate(studentEntity, existing.id, studentBody);
    return {
      syncStatus: 'synced',
      entity: 'Contact',
      espocrmId: contactResult.espocrmId,
      studentRecordId: updated?.id || existing.id,
      action: 'updated',
    };
  }

  const created = await espoCreate(studentEntity, studentBody, { skipDuplicateCheck: true });
  return {
    syncStatus: 'synced',
    entity: 'Contact',
    espocrmId: contactResult.espocrmId,
    studentRecordId: created?.id || '',
    action: 'created',
  };
}

export async function checkEspoCrmHealth(): Promise<{
  configured: boolean;
  connected: boolean;
  reachable: boolean;
  baseUrl: string;
  studentEntity: string;
  studentEntityReady: boolean;
  user?: string;
  error?: string;
}> {
  const config = getEspoConfig();
  if (!config.enabled) {
    return {
      configured: false,
      connected: false,
      reachable: false,
      baseUrl: config.baseUrl,
      studentEntity: config.studentEntity,
      studentEntityReady: false,
      error: 'EspoCRM is disabled or missing credentials in environment.',
    };
  }

  try {
    const appUser = await espoRequest<any>('GET', 'App/user');
    let studentEntityReady = false;
    try {
      await espoList(config.studentEntity, { maxSize: 1 });
      studentEntityReady = true;
    } catch {
      studentEntityReady = false;
    }

    return {
      configured: true,
      connected: true,
      reachable: true,
      baseUrl: config.baseUrl,
      studentEntity: config.studentEntity,
      studentEntityReady,
      user: appUser?.user?.userName || 'api-user',
    };
  } catch (err: any) {
    return {
      configured: true,
      connected: false,
      reachable: false,
      baseUrl: config.baseUrl,
      studentEntity: config.studentEntity,
      studentEntityReady: false,
      error: err?.message || 'Unable to reach EspoCRM',
    };
  }
}

export function buildPublicStudentSelect(): string[] {
  return [
    'id',
    'name',
    'firstName',
    'lastName',
    'emailAddress',
    'phoneNumber',
    'rawPhone',
    'studentUserId',
    'userRole',
    'program',
    'enrolledPrograms',
    'cohort',
    'portalStatus',
    'progressPercent',
    'assignmentsSubmitted',
    'latestSubmissionUrl',
    'bio',
    'registrationSource',
    'lastActiveAt',
    'contactId',
    'description',
    'createdAt',
    'modifiedAt',
  ];
}
