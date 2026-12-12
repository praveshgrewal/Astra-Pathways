# EspoCRM Setup & Integration Guide (Astra Pathways)

This guide explains how to run EspoCRM locally alongside Astra Pathways using Docker Compose, access the EspoCRM Admin Dashboard, generate an API key, and test end-to-end synchronization.

## 1. Local Docker Setup

1. Ensure Docker is running (either **Docker Desktop**, or lightweight **Docker CLI + Colima** on macOS):

   ```bash
   brew install docker docker-compose colima
   colima start --cpu 2 --memory 2 --disk 12
   ```

2. Create a root `.env` from `.env.example` (never commit `.env`):

   ```bash
   cp .env.example .env
   ```

3. Edit `.env` and set strong values for:
   - `ESPOCRM_DB_ROOT_PASSWORD`
   - `ESPOCRM_DB_PASSWORD`
   - `ESPOCRM_ADMIN_PASSWORD`

4. Start EspoCRM + MariaDB + daemon containers:

   ```bash
   docker compose up -d
   ```

5. Monitor startup logs until installation finishes (~30–60s on first run):

   ```bash
   docker compose logs -f espocrm
   ```

## 2. Accessing the EspoCRM Admin Dashboard

- **Local URL**: `http://localhost:8080` (or custom `ESPOCRM_PORT` from `.env`)
- **Username**: value of `ESPOCRM_ADMIN_USERNAME` (default: `admin`)
- **Password**: value of `ESPOCRM_ADMIN_PASSWORD` from `.env`

## 3. Generating an API User Key for the Express Backend

1. Sign in to `http://localhost:8080` as Admin.
2. Open **Administration** (gear icon) -> **API Users** -> **Create API User**.
3. Set:
   - **Name**: `Astra Pathways Backend`
   - **User Name**: `astra-backend-api`
   - **Authentication Method**: `API Key` (or `HMAC` if you also configure `ESPOCRM_SECRET_KEY`)
   - **Roles**: assign a role with Read/Create/Edit permissions on **Leads** and **Contacts**
   - **Active**: checked
4. Save and copy the generated **API Key**.
5. Add the credentials to `server/.env` (never in `client/`):

   ```env
   ESPOCRM_SYNC_ENABLED=true
   ESPOCRM_URL=http://localhost:8080
   ESPOCRM_API_KEY=<paste_api_key_here>
   ESPOCRM_TIMEOUT_MS=8000
   ```

6. Start (or restart) the Astra Pathways server:

   ```bash
   npm run dev
   ```

## 4. 100% EspoCRM Data Architecture (No SQLite)

All Astra Pathways application data is persisted directly in **EspoCRM** (backed by MariaDB in `docker-compose.yml`). SQLite has been removed completely.

| Astra Domain | Endpoints | EspoCRM Entity | Key Fields |
| --- | --- | --- | --- |
| Website Inquiries & Advisor Requests (`ContactPage.tsx`, `EnquiryModal.tsx`) | `POST /api/leads`, `GET/PATCH/DELETE /api/leads` | **Lead** | `firstName`, `lastName`, `emailAddress`, `phoneNumber`, `cRawPhone`, `cExternalId`, `cAstraStatus`, `cProgramOfInterest`, `cCurrentExperience`, `cPreferredContact`, `cBestTimeToConnect`, `cMessageText`, `cSourceLabel`, `cNotes`, `cFollowUpDate`, `cAssignedToName` |
| Formal Submissions & Legal Audit Trail (`FormsHubPage.tsx`, `EnrollmentFormPage.tsx`) | `POST /api/forms/submit`, `GET /api/forms/lookup/:ref`, `GET /api/forms/evidence/:ref` | **CFormSubmission** (+ **Lead**, + **Contact** & **CStudent** for enrollment) | `referenceNumber`, `formType`, `fullName`, `email`, `phone`, `programName`, `cohort`, `formStatus`, `priority`, `payloadJson` (consents + IP + UTC), `ipAddress`, `submittedAtIso` |
| Student Portal Accounts & CRM Contacts | `POST /api/auth/register`, `POST /api/auth/login`, `PUT /api/auth/profile` | **CStudent** (+ linked **Contact**) | `firstName`, `lastName`, `emailAddress`, `phoneNumber`, `rawPhone`, `studentUserId`, `userRole`, `program`, `enrolledPrograms`, `portalStatus`, `progressPercent`, `assignmentsSubmitted`, `latestSubmissionUrl`, `bio`, `registrationSource`, `lastActiveAt` |
| Student Enrollments & Progress | `POST /api/student/enroll`, `POST /api/student/programs/:id/progress` | **CEnrollment** | `externalId`, `userId`, `studentEmail`, `programId`, `programTitle`, `progressPercent`, `enrolledAtIso`, `completedAtIso` |
| Student Milestones & Mentor Reviews | `GET /api/student/assignments`, `POST /api/student/assignments/:id/submit`, `PATCH /api/admin/assignments/:id/review` | **CAssignment** | `externalId`, `userId`, `programId`, `title`, `submissionLink`, `notes`, `assignmentStatus`, `feedback`, `score`, `submittedAtIso` |
| Programs, Blogs, FAQs, Announcements, Testimonials | `/api/programs`, `/api/content/*` | **CProgram**, **CBlog**, **CFaq**, **CAnnouncement**, **CTestimonial** | `slugId` / `externalId`, structured JSON syllabus fields on `CProgram`, published flags |

## 5. Admin Verification & Refresh Endpoints

While signed in to the Astra Pathways Admin Console:
- `GET /api/admin/crm/status` — verifies live EspoCRM reachability, API authentication, and entity counts across Leads, Forms, Students, Programs, Enrollments, and Assignments.
- `POST /api/admin/crm/sync-pending` — recalculates and refreshes live student progress/assignment aggregates directly on **CStudent** records in EspoCRM.
- `npm --prefix server run seed` (`tsx src/db/seedEspo.ts`) — idempotently ensures starter programs, FAQs, blogs, announcements, and default accounts exist in EspoCRM.

## 6. Deploying EspoCRM + Astra Pathways to Render (Paid Starter Blueprint)

`render.yaml` defines a complete 3-service Blueprint for paid Render plans (`starter`):

1. **`astra-espocrm-db`** (Private Service, Docker, MariaDB 11 + 5 GB persistent disk `/var/lib/mysql`)
2. **`astra-espocrm`** (Public Web Service, Docker + 2 GB persistent disk `/var/www/html/data` + baked-in custom Astra schemas in `espocrm/custom/`)
3. **`astra-pathways`** (Public Node Web Service linked automatically to `astra-espocrm` via `fromService` internal `hostport` + shared `ESPOCRM_BACKEND_API_KEY`)

### Steps in Render Dashboard

1. Commit and push all repository changes (`render.yaml`, `espocrm/`, `espocrm-db/`, `.gitignore`, `server/`).
2. In Render, open **New + -> Blueprint** (or open your existing Blueprint) and select this repository on branch `main`.
3. When Render prompts for `ESPOCRM_ADMIN_PASSWORD` on `astra-espocrm`, enter your desired EspoCRM admin password (e.g., `Astra@2026`).
4. Click **Apply** and wait ~2–4 minutes for:
   - `astra-espocrm-db` to initialize MariaDB
   - `astra-espocrm` to run its first-time setup and auto-provision all 11 Astra entities, role `Astra Backend CRM`, and API user `astra-backend-api`
   - `astra-pathways` to connect and auto-seed the 10 programs, 3 blogs, 8 FAQs, announcement, starter leads, and default portal accounts
5. Visit `https://<your-espocrm-service>.onrender.com` to open the EspoCRM Admin UI (`astrapathway` / your password) and `https://<your-app-service>.onrender.com/api/health` to confirm `"storage": "espocrm"` and `"connected": true`.
