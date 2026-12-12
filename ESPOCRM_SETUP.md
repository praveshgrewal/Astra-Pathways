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

## 4. Field Mapping Summary

| Astra Source | Endpoint | EspoCRM Entity | Mapped Fields |
| --- | --- | --- | --- |
| Contact Form (`ContactPage.tsx`) | `POST /api/leads` | **Lead** | `firstName`, `lastName`, `emailAddress`, `phoneNumber`, `source: "Web Site"`, `status`, `title` (program), `description` (full message + metadata) |
| Advisor / Enquiry Modal (`EnquiryModal.tsx`) | `POST /api/leads` | **Lead** | Same Lead mapping with origin source & experience/availability metadata |
| Inquiry / Query / Refund / Cancellation / Complaint / Placement Forms | `POST /api/forms/submit` | **Lead** | All form metadata, `reference_number`, `cohort`, `priority`, IP/timestamp audit, consents, and full JSON `payload` stored in `description` |
| Enrollment Form (`EnrollmentFormPage.tsx`) | `POST /api/forms/submit` | **Contact** (+ Lead ref) | `firstName`, `lastName`, `emailAddress`, `phoneNumber`, `title` (program), `description` (cohort, payment plan, reference, consents & IP/UTC audit) |
| Student Registration / Profile / Enrollment | `POST /api/auth/register`, `PUT /api/auth/profile`, `POST /api/student/enroll` | **Contact** | `firstName`, `lastName`, `emailAddress`, `phoneNumber`, `title`, `description` (user ID, bio, enrolled programs) |

## 5. Admin Verification & Retry Endpoints

While signed in to the Astra Pathways Admin Console:
- `GET /api/admin/crm/status` — verifies EspoCRM reachability and API User authentication without exposing credentials.
- `POST /api/admin/crm/sync-pending` — retries syncing any locally stored leads, forms, or student contacts marked `pending` or `error` while EspoCRM was offline.
