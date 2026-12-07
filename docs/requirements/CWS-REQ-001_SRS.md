# Software Requirements Specification (SRS)

**Document ID / Version:** CWS-REQ-001, Version 1.0
**Project:** Colab Workspace – Collaborative Platform Built on Microservices
**Course / Assignment:** SWEG5103 Software Configuration Management – Deliverable 2
**Prepared by:** Fikir Mekonen (Release & Documentation Owner, ID: 0552/15)
**Reviewed / Approved by:** Group 5, Section B
**Governing SCMP:** CWS-SCMP-001_v1.1 (approved Nov 10, 2026)
**Repository:** https://github.com/itsfornothing/Colab_Workspace
**Date:** November 11, 2026

---

## Document Control

| Field | Detail |
|---|---|
| Document title | Software Requirements Specification – Colab Workspace |
| Document ID / version | CWS-REQ-001, version 1.0 |
| Status | BL1 Approved |
| Owner | Fikir Mekonen (Release & Documentation Owner) |
| Repository path | `/docs/requirements/CWS-REQ-001_SRS.md` |
| Baseline | BL1, BL2 |
| Change rule | Changes require CCB review and approval through a formal Change Request (CR). |

---

## Table of Contents

1. Introduction
2. Overall Description
3. Functional Requirements
   - 3.1 User Authentication
   - 3.2 Workspace Listing (Service / Module List)
   - 3.3 Core Action: Create Workspace
4. Non-Functional Requirements
5. External Interface Requirements
6. Data Requirements
7. Constraints and Assumptions
8. Traceability Summary

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional and non-functional requirements for the Colab Workspace platform. It covers the three functions that are demonstrated as part of the SWEG5103 Deliverable 2 scope: user authentication, the workspace listing dashboard, and the create-workspace action.

This document is the authoritative requirements reference for Baseline 1 (BL1). All design, implementation, and test decisions for the demonstration scope must trace back to a requirement listed here.

### 1.2 Project Scope

Colab Workspace is a real-time collaboration platform built on a microservices backend. Teams can write documents together, chat, make video calls, manage tasks, and share files from a single interface. The platform exposes a React web application and is designed to support a Flutter mobile application.

The demonstration scope for this assignment covers:

1. **Authentication / login** – handled by the User Service (`services/user_service/`) and the React login page (`frontend/web/src/pages/auth/LoginPage.jsx`).
2. **Module / workspace list** – handled by the Workspace Picker page (`frontend/web/src/pages/WorkspacePickerPage.jsx`) and the Workspace Service API.
3. **Core action: create workspace** – handled by the create-workspace modal (`frontend/web/src/components/ui/Modal.jsx`) and the Workspace Service (`services/workspace_service/`).

### 1.3 Definitions and Abbreviations

| Term | Definition |
|---|---|
| JWT | JSON Web Token – a signed token used to authenticate API requests |
| DRF | Django REST Framework – the API layer used in all backend services |
| CRDT | Conflict-free Replicated Data Type – used for real-time document sync |
| CCB | Configuration Control Board – the group that approves change requests |
| BL1 | Baseline 1 – the initial approved repository baseline |
| Workspace | An isolated collaboration environment with members, channels, tasks, and documents |
| Slug | A URL-safe identifier derived from the workspace name (must be unique) |
| Owner | The user who created a workspace and holds the highest permission level |
| Member | A user who belongs to a workspace under the owner, admin, member, or guest role |

### 1.4 References

| Document | Description |
|---|---|
| CWS-SCMP-001_v1.1 | Software Configuration Management Plan |
| CWS-CIR-001_v1.0 | Configuration Item Identification and Register |
| `/README.md` | Project architecture overview and setup guide |
| `/FEATURE_IMPLEMENTATION_STATUS.md` | Implementation status of all platform features |
| `/services/user_service/accounts/models.py` | User profile data model |
| `/services/workspace_service/app/models.py` | Workspace, Membership, and related data models |
| `/services/workspace_service/app/views.py` | Workspace API endpoint implementations |

---

## 2. Overall Description

### 2.1 System Context

Colab Workspace is composed of six independent Django services sitting behind an nginx gateway. All client requests pass through the gateway, which handles TLS termination, JWT authentication subrequests, rate limiting, and WebSocket proxying. The two services in scope for this assignment are:

- **User Service** (port 8001) – registration, login, JWT issuance, user profiles, and presence.
- **Workspace Service** (port 8000) – workspaces, memberships, roles, teams, channels, and tasks.

The React web application (`frontend/web/`) communicates with these services via the gateway at `/api/auth/`, `/api/users/`, and `/api/workspaces/`.

### 2.2 User Classes

| User class | Description |
|---|---|
| Unauthenticated visitor | Can access only the login and registration pages. |
| Authenticated user | Can view their workspace list and create new workspaces. |
| Workspace owner | Created the workspace; has full administrative rights. |
| Workspace admin | Can invite members, manage roles, and modify workspace settings. |
| Workspace member | Can use workspace features according to role permissions. |
| Workspace guest | Has restricted access; can only see channels they are explicitly added to. |

### 2.3 Operating Environment

- **Backend:** Python 3.13, Django 5, Django REST Framework, Gunicorn + UvicornWorker (ASGI), PostgreSQL 16, Redis 7.
- **Frontend:** React 18, Vite, Zustand, Tailwind CSS.
- **Gateway:** nginx with TLS, JWT `auth_request`, WebSocket proxying, and rate limiting.
- **Deployment:** Docker and Docker Compose for local development; all services run as containers.

---

## 3. Functional Requirements

### 3.1 User Authentication

These requirements cover the login and registration flow served by the User Service.

#### 3.1.1 User Registration

| ID | Requirement |
|---|---|
| FR-AUTH-001 | The system shall allow a new user to create an account by providing a unique username, a valid email address, and a password. |
| FR-AUTH-002 | The system shall reject registration if the username or email is already in use, and return an appropriate error message. |
| FR-AUTH-003 | Upon successful registration, the system shall create a `UserProfile` record linked to the new user account with default values: `online_status = "offline"`, `timezone = "UTC"`, `locale = "en"`. |
| FR-AUTH-004 | The system shall return an access token (JWT) and a refresh token to the client immediately after successful registration, so the user does not need to log in separately. |

#### 3.1.2 User Login

| ID | Requirement |
|---|---|
| FR-AUTH-005 | The system shall allow a registered user to log in using their username or email address and their password. |
| FR-AUTH-006 | The system shall return a short-lived JWT access token and a longer-lived refresh token upon successful login. |
| FR-AUTH-007 | The system shall reject login attempts with invalid credentials and return a 401 Unauthorized response without revealing which field was incorrect. |
| FR-AUTH-008 | The React login page (`LoginPage.jsx`) shall store the JWT access token in memory and the refresh token in a secure, HttpOnly cookie or equivalent secure storage. |

#### 3.1.3 Token Refresh and Session Management

| ID | Requirement |
|---|---|
| FR-AUTH-009 | The system shall provide a token refresh endpoint (`POST /api/auth/token/refresh`) that accepts a valid refresh token and returns a new access token. |
| FR-AUTH-010 | The system shall reject expired or tampered tokens with a 401 response. |
| FR-AUTH-011 | The nginx gateway shall validate the JWT access token via an `auth_request` subrequest before forwarding any request to a protected service. |

#### 3.1.4 User Profile

| ID | Requirement |
|---|---|
| FR-AUTH-012 | An authenticated user shall be able to retrieve their own profile via `GET /api/users/me`, including: `profile_picture`, `job_title`, `bio`, `online_status`, `timezone`, and `locale`. |
| FR-AUTH-013 | An authenticated user shall be able to update their `profile_picture`, `job_title`, `bio`, `timezone`, and `locale` via `PATCH /api/users/me`. |
| FR-AUTH-014 | An authenticated user shall be able to set their presence status to one of: `online`, `away`, `dnd`, or `offline`. |
| FR-AUTH-015 | Public profile information (profile picture, job title, online status) shall be accessible to any authenticated user via `GET /api/users/{id}/`. |

---

### 3.2 Workspace Listing (Service / Module List)

These requirements cover the dashboard that shows a user's workspaces, served by the Workspace Picker page and the Workspace Service.

| ID | Requirement |
|---|---|
| FR-WS-001 | The system shall return a list of all active workspaces that the authenticated user is a member of via `GET /api/workspaces/`. |
| FR-WS-002 | Each workspace entry in the list shall include: workspace `id`, `name`, `slug`, `description`, `avatar_url`, and the user's `role` in that workspace. |
| FR-WS-003 | The workspace list response shall be cached per user (cache key: `user_workspaces_{user_id}`) with a time-to-live of 300 seconds to reduce database load. |
| FR-WS-004 | The cache for a user's workspace list shall be invalidated whenever that user creates, updates, or leaves a workspace. |
| FR-WS-005 | The `WorkspacePickerPage.jsx` shall display the workspace list to the authenticated user and allow them to select a workspace to enter. |
| FR-WS-006 | Selecting a workspace shall call `POST /api/workspaces/switch/` with the target `workspace_id`, and the service shall store the selected workspace in the user's session cache (key: `current_workspace:{user_id}`, TTL: 3600 seconds). |
| FR-WS-007 | Workspaces where `is_active = False` shall not appear in the workspace list. |

---

### 3.3 Core Action: Create Workspace

These requirements cover the create-workspace modal and the corresponding API endpoint.

#### 3.3.1 Input and Validation

| ID | Requirement |
|---|---|
| FR-CREATE-001 | The system shall allow an authenticated user to create a new workspace by providing at minimum a workspace `name`. |
| FR-CREATE-002 | The workspace `name` field shall be required and non-empty; the API shall return a 400 Bad Request with the message `"Workspace name is required."` if it is missing or blank. |
| FR-CREATE-003 | The system shall automatically generate a unique `slug` from the workspace name. If the generated slug conflicts with an existing slug, it shall be made unique (e.g., by appending a numeric suffix). |
| FR-CREATE-004 | The user may optionally provide a `description` for the workspace; if omitted, the description defaults to an empty string. |

#### 3.3.2 Creation and Membership

| ID | Requirement |
|---|---|
| FR-CREATE-005 | On successful creation, the system shall return HTTP 201 Created with the serialized workspace object. |
| FR-CREATE-006 | The system shall automatically create a `Membership` record linking the creating user to the new workspace with `role = "owner"`. |
| FR-CREATE-007 | The creating user shall be recorded as the `owner` field on the `Workspace` model. |
| FR-CREATE-008 | The user's workspace list cache (key: `user_workspaces_{user_id}`) shall be invalidated immediately after a workspace is created, so the next list request returns up-to-date data. |

#### 3.3.3 Frontend Modal

| ID | Requirement |
|---|---|
| FR-CREATE-009 | The `Modal.jsx` component shall provide input fields for `name` and `description`. |
| FR-CREATE-010 | The modal shall display an inline validation error if the user attempts to submit with an empty name field. |
| FR-CREATE-011 | On successful API response, the modal shall close and the workspace list on `WorkspacePickerPage.jsx` shall refresh to include the newly created workspace. |
| FR-CREATE-012 | On API error, the modal shall display the error message returned by the server without closing. |

---

## 4. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-001 | **Performance:** The workspace list endpoint shall respond within 300 ms for a user with up to 50 workspaces under normal load conditions (cache warm). |
| NFR-002 | **Security:** All API endpoints except `POST /api/auth/register` and `POST /api/auth/login` shall require a valid JWT access token. The gateway enforces this via an `auth_request` subrequest. |
| NFR-003 | **Security:** Passwords shall never be stored in plain text. The User Service shall use Django's default password hashing (PBKDF2-SHA256). |
| NFR-004 | **Security:** JWT tokens shall be signed and shall expire. Access tokens shall have a short lifetime (recommended: 15 minutes). Refresh tokens shall have a longer lifetime (recommended: 7 days). |
| NFR-005 | **Reliability:** Workspace creation shall be atomic. If the `Membership` record for the owner cannot be created, the `Workspace` record shall also be rolled back. |
| NFR-006 | **Scalability:** Each service shall use its own isolated PostgreSQL database. No cross-service foreign keys exist at the database level. |
| NFR-007 | **Usability:** The login page and workspace picker page shall load and become interactive within 2 seconds on a standard broadband connection. |
| NFR-008 | **Maintainability:** All backend endpoints shall return structured JSON error responses with a `"detail"` key so the frontend can display user-facing messages consistently. |

---

## 5. External Interface Requirements

### 5.1 API Endpoints in Scope

| Endpoint | Method | Service | Description |
|---|---|---|---|
| `/api/auth/register` | POST | User Service | Register a new user account |
| `/api/auth/login` | POST | User Service | Authenticate and receive JWT tokens |
| `/api/auth/token/refresh` | POST | User Service | Obtain a new access token using a refresh token |
| `/api/users/me` | GET | User Service | Retrieve the authenticated user's profile |
| `/api/users/me` | PATCH | User Service | Update the authenticated user's profile |
| `/api/users/{id}/` | GET | User Service | Retrieve a public profile by user ID |
| `/api/workspaces/` | GET | Workspace Service | List the user's active workspaces |
| `/api/workspaces/` | POST | Workspace Service | Create a new workspace |
| `/api/workspaces/{id}/` | GET | Workspace Service | Retrieve workspace details |
| `/api/workspaces/switch/` | POST | Workspace Service | Set the active workspace for the session |

### 5.2 Authentication Header

All protected requests must include:

```
Authorization: Bearer <access_token>
```

The nginx gateway validates this header before forwarding the request to any service.

---

## 6. Data Requirements

### 6.1 User Profile (User Service — `accounts_userprofile`)

| Field | Type | Constraint | Description |
|---|---|---|---|
| `id` | UUID | Primary key | Auto-generated |
| `user` | FK → User | One-to-one, CASCADE | Django auth user |
| `profile_picture` | URL | Nullable | Cloudinary URL |
| `job_title` | CharField(255) | Optional | Job title |
| `bio` | TextField | Optional | Short biography |
| `online_status` | CharField(10) | Choices: online/away/dnd/offline | Presence status |
| `last_seen` | DateTimeField | Nullable | Last activity timestamp |
| `fcm_token` | TextField | Nullable | Firebase push notification token |
| `timezone` | CharField(64) | Default: UTC | User's timezone |
| `locale` | CharField(10) | Default: en | User's locale |

### 6.2 Workspace (Workspace Service — `app_workspace`)

| Field | Type | Constraint | Description |
|---|---|---|---|
| `id` | UUID | Primary key | Auto-generated |
| `name` | CharField(255) | Required | Display name |
| `slug` | SlugField(255) | Unique, nullable | URL-safe identifier |
| `description` | TextField | Default: "" | Optional description |
| `avatar_url` | URLField | Nullable | Workspace avatar image |
| `owner` | FK → User | CASCADE | Creating user |
| `is_active` | BooleanField | Default: True | Soft-delete flag |
| `created_at` | DateTimeField | Auto | Creation timestamp |
| `updated_at` | DateTimeField | Auto | Last modified timestamp |

### 6.3 Membership (Workspace Service — `app_membership`)

| Field | Type | Constraint | Description |
|---|---|---|---|
| `id` | UUID | Primary key | Auto-generated |
| `user` | FK → User | CASCADE | Member user |
| `workspace` | FK → Workspace | CASCADE | Target workspace |
| `role` | CharField(10) | Choices: owner/admin/member/guest | Member role |
| `joined_at` | DateTimeField | Auto | Join timestamp |

The `(user, workspace)` pair is unique — a user can hold only one role per workspace.

### 6.4 Initial Seed Data

Demo records for development and testing are stored in `/docs/data/initial_seed_data.json` (CI: CWS-DAT-002). The seed file provides at least one user account and one workspace so the three demonstrated functions can be exercised without manual setup.

---

## 7. Constraints and Assumptions

| ID | Constraint / Assumption |
|---|---|
| CA-001 | The Flutter mobile application is not part of the BL1 demonstration scope and is not covered by this SRS. |
| CA-002 | Live runtime databases, secrets, environment files (`.env.*`), and build output are outside configuration control and are not tracked in the repository. |
| CA-003 | The demonstration assumes Docker and Docker Compose are installed on the evaluator's machine. The full stack is started with `docker-compose up -d`. |
| CA-004 | Slug uniqueness (FR-CREATE-003) is enforced at the application layer by the `create_workspace_service` function in `services/workspace_service/app/services.py`. |
| CA-005 | Cross-service communication for JWT validation is performed by the nginx gateway, not by inter-service HTTP calls. |
| CA-006 | The workspace service's `is_active` flag implements soft deletion; workspaces are never hard-deleted through the standard API. |

---

## 8. Traceability Summary

This table maps each demonstrated function to its requirements in this SRS, the corresponding CI entries in the CI Register, and the test file that verifies it.

| Demonstrated Function | Requirements | Frontend CI | Backend CI | Database CI | Test CI |
|---|---|---|---|---|---|
| User authentication (login/register) | FR-AUTH-001 to FR-AUTH-015 | CWS-WEB-001 (LoginPage.jsx) | CWS-SRC-001 (User Service) | CWS-DAT-001 (User table) | CWS-TST-001 (test_auth.py) |
| Workspace listing | FR-WS-001 to FR-WS-007 | CWS-WEB-002 (WorkspacePickerPage.jsx) | CWS-SRC-002 (Workspace Service) | CWS-DAT-001 (Workspace table) | CWS-TST-001 (test_ws.py) |
| Create workspace | FR-CREATE-001 to FR-CREATE-012 | CWS-WEB-003 (Modal.jsx) | CWS-SRC-002 (POST /api/workspaces/) | CWS-DAT-002 (seed_data.json) | CWS-TST-001 (test_create.py) |

---

*End of CWS-REQ-001 — Software Requirements Specification, Version 1.0*
*Prepared by Fikir Mekonen (0552/15), Release & Documentation Owner, Group 5 Section B*
*Addis Ababa Science and Technology University — SWEG5103, November 11, 2026*
