# Configuration Item (CI) Identification and Register — Colab Workspace

| Document control | |
|---|---|
| **Document ID / version** | CWS-CIR-001, version 1.1 |
| **Project** | Colab Workspace — Collaborative Platform Built on Microservices |
| **Course / assignment** | SWEG5103 Software Configuration Management — Deliverable 2 |
| **Prepared by** | Group 5, Section B |
| **Document owner** | Firaol Tsegaye — Configuration Manager |
| **Repository** | https://github.com/itsfornothing/Colab_Workspace |
| **Base** | `main` commit `c9fe3945fec317e222cec914e710b2e52617f998` (2026-12-31) |
| **Governing SCMP** | CWS-SCMP-001 v1.1 (`/docs/CWS-SCMP-001_v1.1.md`) |
| **Status** | Revised register — committed to resolve C-01 / F-15; pending CCB sign-off (Issue #15 quorum) |

> **Revision note — v1.1 supersedes v1.0.** This revised CI Register supersedes `CWS-CIR-001 v1.0` (`/docs/CWS-CIR-001_v1.0.docx`, retained for historical traceability and not deleted) to resolve audit finding **C-01 / F-15**. Every CI ID, owner, category, version and repository path is aligned with `/src/SOURCE_MAP.md` and the current `main` repository layout (`/docs`, `/src`, `/tests`, `/releases`, plus the service, frontend, shared, gateway and infrastructure folders). The superseded v1.0 register is retained unchanged as a historical record; it is not the controlling register after this revision.

## 1. Purpose and scope

### 1.1 Purpose

This document is Deliverable 2 of the Colab Workspace SCM project. It follows the Software Configuration Management Plan (CWS-SCMP-001 v1.1) and identifies every configuration item (CI) kept under control: source code, documentation, requirements, design mockups, database definitions and migrations, configuration files, tests and release records. Each CI has an ID, category, version, owner, repository path, status and baseline assignment.

### 1.2 Project and demonstration scope

The controlled scope covers the Colab Workspace platform, including the demonstrated functions:

- **Authentication / login:** `services/user_service/` (CWS-SRC-001) and `frontend/web/src/pages/auth/LoginPage.jsx` (CWS-SRC-004), within the React/Vite web client `frontend/web/` (CWS-SRC-002).
- **Workspace list / picker:** `frontend/web/src/pages/WorkspacePickerPage.jsx` (CWS-SRC-005) working with `services/workspace_service/` (CWS-SRC-001).
- **Create workspace:** the shared modal `frontend/web/src/components/ui/Modal.jsx` (CWS-SRC-006) and the Workspace Service API in `services/workspace_service/` (CWS-SRC-001).
- **Data storage:** database models and migrations under `services/user_service/` and `services/workspace_service/` (CWS-DB-001).
- **Platform services:** chat, collaboration, notification and media services (CWS-SRC-008); shared utilities (CWS-SRC-003); gateway, infrastructure and root compose configuration (CWS-CFG-001).

### 1.3 Configuration boundaries

Configuration control covers versioned files in the repository: documentation under `/docs`, the source map under `/src`, source code under `services/`, `frontend/` and `shared/`, configuration under `gateway/`, `infrastructure/` and the root `docker-compose.yml`, tests under `/tests` and service/frontend test locations, and release records under `/releases`.

Excluded from configuration control (per `/src/SOURCE_MAP.md` §4):

- Live runtime databases and caches.
- Secrets and keys — including the currently tracked `gateway/certs/privkey.pem` (alongside `gateway/certs/fullchain.pem`), which is flagged as a pending PCA/security finding for disposition and is deferred as a v1.2 known limitation.
- User uploads and runtime media files.
- Build outputs and generated dependencies (for example `node_modules/`, `build/`, `dist/`, `__pycache__/`, compiled bytecode and coverage/log artifacts).
- The unpushed Flutter mobile app (`frontend/mobile/mobile_app/`), which is not present in the repository.
- `scripts/` is not assigned in `/src/SOURCE_MAP.md`; CI allocation for auxiliary scripts remains pending reconciliation.
- The superseded `docs/CWS-CIR-001_v1.0.docx` is retained for traceability only and is not the controlling register.

## 2. SCM roles and CI ownership

| SCM role | Name (ID) | CIs owned |
|---|---|---|
| Configuration Manager | Firaol Tsegaye (0561/15) | CWS-DOC-001, CWS-DOC-003, CWS-DOC-004, CWS-DOC-005, CWS-DOC-006 |
| Team Lead / Project Manager | Halid Mohammed (0616/15) | CWS-SRC-001, CWS-SRC-008 |
| Frontend Developer | Ekram Tofik (0421/15) | CWS-DES-001, CWS-SRC-002, CWS-SRC-004, CWS-SRC-005, CWS-SRC-006, CWS-SRC-007 |
| Reviewer / Test Engineer | Eyuel G/Selassie (0510/15) | CWS-TST-001, CWS-DOC-007 |
| Release & Documentation Owner | Fikir Mekonen (0552/15) | CWS-DOC-002, CWS-DOC-008, CWS-REQ-001, CWS-REL-001, CWS-REL-002, CWS-REL-003, CWS-REL-004 |
| Database & Infrastructure Owner | Ekram Jemal (0420/15) | CWS-SRC-003, CWS-DB-001, CWS-CFG-001 |

## 3. CI identification rules

### 3.1 Selection criteria

An artifact is registered as a CI if it meets at least one of these conditions:

- **Requirement impact:** it defines or limits system requirements or visual design.
- **Functional implementation:** it directly implements login, workspace listing or workspace creation.
- **Change target:** an approved Change Request (CR-001, CR-002 or CR-003) is likely to modify it.
- **Baseline reproducibility:** it is needed to build, run or verify baselines (BL1, BL2) and releases (v1.0, v1.1).

### 3.2 Naming convention

Each CI has a permanent ID of the form `CWS-[CATEGORY]-[NNN]`, where:

- `CWS` stands for Colab Workspace.
- `CATEGORY` is one of `DOC`, `REQ`, `DES`, `SRC`, `DB`, `CFG`, `TST` or `REL`.
- `NNN` is a three-digit sequence number.

### 3.3 Status definitions

- **Draft:** artifact is still being written and may change often.
- **Under Review:** artifact is finished and has been sent for peer or CCB review.
- **BL1 Approved:** artifact passed review and is frozen in Baseline 1 (BL1).
- **Under Change:** artifact is being modified on its own feature/fix branch under an approved CR.
- **BL2 Approved:** artifact passed regression testing and is frozen again in Baseline 2 (BL2).

No artifact is marked `BL1 Approved` or `BL2 Approved` in this revision while approval remains pending CCB Session No. 3 quorum on Issue #15.

## 4. Master CI Register (25 CIs)

| CI ID | Name | Category | Ver. | Owner | Repository path | Status | Baseline |
|---|---|---|---|---|---|---|---|
| CWS-DOC-001 | Software Configuration Management Plan (SCMP) | DOC — Documentation | 1.1 | Firaol Tsegaye | `/docs/CWS-SCMP-001_v1.1.md` | Under Review | BL1 target |
| CWS-DOC-002 | Project README | DOC — Documentation | 1.0 | Fikir Mekonen | `/README.md` | Under Review | BL1 target |
| CWS-DOC-003 | Configuration Item Register (CWS-CIR-001) | DOC — Documentation | 1.1 | Firaol Tsegaye | `/docs/CWS-CIR-001_v1.1.md` | Under Review | BL1 target |
| CWS-DOC-004 | Change Request Form and Change Log | DOC — Documentation | 1.2 | Firaol Tsegaye | `/docs/change_control/CHANGE-LOG.md` | Under Review | BL1 target |
| CWS-DOC-005 | Change Request Forms CR-001 to CR-003 | DOC — Documentation | 1.0 | Firaol Tsegaye | `/docs/change_control/CR-001_workspace-creation-validation.md`, `/docs/change_control/CR-002_unique-workspace-slugs.md`, `/docs/change_control/CR-003_workspace-regression-tests.md` | Under Review | BL1 target |
| CWS-DOC-006 | Source Map | DOC — Documentation | 1.0 | Firaol Tsegaye | `/src/SOURCE_MAP.md` | Under Review | BL1 target |
| CWS-DOC-007 | Configuration Audit Report (PCA/FCA) | DOC — Documentation | 1.0 | Eyuel G/Selassie | `/docs/audit/` (formal report pending; tracker at `/docs/audit/CWS-AUD-001_Audit_Coordination_and_Finding_Followup_v1.0.md`) | Draft — not yet issued | BL2 target |
| CWS-DOC-008 | Project Documentation and Guides | DOC — Documentation | 1.0 | Fikir Mekonen | `/docs/` (`EVIDENCE_PACKAGE.md`, `FRONTEND_IMPLEMENTATION.md`, `IMPLEMENTATION_SUMMARY.md`, `PULL_REQUEST_TEMPLATE.md`, `QUICK_START_GUIDE.md`, `TESTING_CHECKLIST.md`, `Group_5_Colab_Workspace_Tools_and_Technologies.pdf`) | Under Review | BL1 target |
| CWS-REQ-001 | Software Requirements Specification (SRS) | REQ — Requirements | 1.0 | Fikir Mekonen | `/docs/requirements/CWS-REQ-001_SRS.md` | Under Review | BL1 target |
| CWS-DES-001 | UI Mockups and Wireframes | DES — Design / UI | 1.0 | Ekram Tofik | `/docs/ui_mockups/` (`login_mockup.png`, `dashboard_mockup.png`, `workspace_mockup.png`) | Under Review | BL1 target |
| CWS-SRC-001 | Backend Services — User Service and Workspace Service | SRC — Source | SHA @ `c9fe3945` | Halid Mohammed | `services/user_service/`, `services/workspace_service/` | Under Change / review | BL2 target |
| CWS-SRC-002 | React / Vite Web Client | SRC — Source | SHA @ `c9fe3945` | Ekram Tofik | `frontend/web/` (source under `frontend/web/src/`) | Under Change / review | BL2 target |
| CWS-SRC-003 | Shared Python Utilities | SRC — Source | SHA @ `c9fe3945` | Ekram Jemal | `shared/` (`event_bus.py`, `service_events.py`, `setup.py`) | Under Review | BL2 target |
| CWS-SRC-004 | Login Page (Authentication UI) | SRC — Source | SHA @ `c9fe3945` | Ekram Tofik | `frontend/web/src/pages/auth/LoginPage.jsx` | Under Change / review | BL1 target |
| CWS-SRC-005 | Workspace Picker Page | SRC — Source | SHA @ `c9fe3945` | Ekram Tofik | `frontend/web/src/pages/WorkspacePickerPage.jsx` | Under Change / review | BL1 target |
| CWS-SRC-006 | Shared Modal UI Component | SRC — Source | SHA @ `c9fe3945` | Ekram Tofik | `frontend/web/src/components/ui/Modal.jsx` | Under Change / review | BL1 target |
| CWS-SRC-007 | Global Web Client Styles | SRC — Source | SHA @ `c9fe3945` | Ekram Tofik | `frontend/web/src/styles/globals.css` | Under Review | BL1 target |
| CWS-SRC-008 | Platform Services — Chat, Collaboration, Notification and Media | SRC — Source | SHA @ `c9fe3945` | Halid Mohammed | `services/chat_service/`, `services/collaboration_service/`, `services/notification_service/`, `services/media_service/` | Under Review | BL2 target |
| CWS-DB-001 | Database Models and Migrations | DB — Database | SHA @ `c9fe3945` | Ekram Jemal | `services/user_service/accounts/migrations/`, `services/user_service/app/migrations/`, `services/workspace_service/app/migrations/` (with service `models.py` files) | Under Review | BL1 target |
| CWS-CFG-001 | Deployment, Gateway and Infrastructure Configuration | CFG — Configuration | SHA @ `c9fe3945` | Ekram Jemal | `gateway/` (`gateway/nginx/nginx.conf`, `gateway/conf.d/`, `gateway/DockerFile`, `gateway/entrypoint.sh`), `infrastructure/` (`infrastructure/docker-compose.yml`, `infrastructure/monitoring/prometheus.yml`), `/docker-compose.yml` | Under Review | BL1 target |
| CWS-TST-001 | Automated Test Suite | TST — Tests | SHA @ `c9fe3945` | Eyuel G/Selassie | `/tests/` (`test_bug_condition_exploration.py`, `test_preservation_properties.py`), service test files (`services/workspace_service/app/tests.py`; `services/user_service/accounts/tests.py` and `services/user_service/app/tests.py`; `services/chat_service/app/test_*.py` and `app/tests.py`; `services/collaboration_service/app/test_*.py`, `app/tests.py` and `services/collaboration_service/tests/`; `services/notification_service/app/tests.py`; `services/media_service/app/tests.py`), frontend Jest tests under `frontend/web/src/` (`frontend/web/src/pages/__tests__/WorkspacePickerPage.test.jsx`, `frontend/web/src/__tests__/e2e/`, `frontend/web/src/components/calls/__tests__/`, `frontend/web/src/lib/webrtc/*.test.js`) | Under Review | BL2 target |
| CWS-REL-001 | Baseline 1 (BL1) Record | REL — Release | 1.0 | Fikir Mekonen | `/docs/baselines/BL1-BASELINE-RECORD.md` | Under Review — pending CCB Session No. 3 quorum | BL1 target |
| CWS-REL-002 | Baseline 2 (BL2) Record | REL — Release | 1.0 | Fikir Mekonen | `/docs/baselines/BL2-BASELINE-RECORD.md` | Under Review — pending CCB Session No. 3 quorum | BL2 target |
| CWS-REL-003 | Release Notes v1.0 | REL — Release | 1.0 | Fikir Mekonen | `/releases/RELEASE_NOTES_v1.0.md` | Draft | BL1 / v1.0 target |
| CWS-REL-004 | Release Notes v1.1 | REL — Release | 1.0 | Fikir Mekonen | `/releases/RELEASE_NOTES_v1.1.md` | Draft — blocked | BL2 / v1.1 target |

**Version note.** Source, database, configuration and test CIs are tracked by commit SHA at the current `main` base `c9fe3945fec317e222cec914e710b2e52617f998` rather than by `package.json` metadata. Documentation and release records use their document versions. `/releases/RELEASE-REGISTER.md` is the maintained release index owned by the Release & Documentation Owner.

## 5. Profiles of the core CIs

### 5.1 Requirements document — CWS-REQ-001

| Field | Value |
|---|---|
| CI ID and name | CWS-REQ-001: Software Requirements Specification (SRS) |
| Category / version | REQ — Requirements, version 1.0 |
| Owner | Fikir Mekonen (Release & Documentation Owner) |
| Repository path | `/docs/requirements/CWS-REQ-001_SRS.md` |
| Scope | Functional requirements for user authentication, workspace listing and workspace creation. |
| Change rule | Changes require CCB review and approval through a formal Change Request (CR). |

### 5.2 UI mockups — CWS-DES-001

| Field | Value |
|---|---|
| CI ID and name | CWS-DES-001: UI Mockups and Wireframes |
| Category / version | DES — Design / UI, version 1.0 |
| Owner | Ekram Tofik (Frontend Developer) |
| Repository path | `/docs/ui_mockups/` (`login_mockup.png`, `dashboard_mockup.png`, `workspace_mockup.png`) |
| Scope | Layouts for input forms, buttons, dashboard cards and modal dialogs. |
| Change rule | Wireframes must be reviewed before matching frontend code changes are merged. |

### 5.3 Web client CIs — CWS-SRC-002 and CWS-SRC-004 to CWS-SRC-007

| Field | Value |
|---|---|
| CI ID and name | CWS-SRC-002 (web client) and CWS-SRC-004 to CWS-SRC-007 (LoginPage, WorkspacePickerPage, Modal, globals.css) |
| Category / version | SRC — Source, SHA @ `c9fe3945` |
| Owner | Ekram Tofik (Frontend Developer) |
| Repository paths | `frontend/web/`; `frontend/web/src/pages/auth/LoginPage.jsx`; `frontend/web/src/pages/WorkspacePickerPage.jsx`; `frontend/web/src/components/ui/Modal.jsx`; `frontend/web/src/styles/globals.css` |
| Scope | React/Vite client screens and supporting source for login, workspace selection and the create-workspace modal. |
| Change rule | Changes are made on feature/fix branches and require a peer-reviewed pull request before merging into `main`. |

### 5.4 Backend services — CWS-SRC-001 and CWS-SRC-008

| Field | Value |
|---|---|
| CI ID and name | CWS-SRC-001: User Service and Workspace Service; CWS-SRC-008: Chat, Collaboration, Notification and Media services |
| Category / version | SRC — Source, SHA @ `c9fe3945` |
| Owner | Halid Mohammed (Team Lead / Project Manager) |
| Repository paths | `services/user_service/`, `services/workspace_service/`; `services/chat_service/`, `services/collaboration_service/`, `services/notification_service/`, `services/media_service/` |
| Scope | Authentication/account and workspace/membership APIs; real-time collaboration, chat, notifications and media services. |
| Change rule | Changes require branch work, tests and peer-reviewed pull requests; CR-linked changes require CCB disposition. |

### 5.5 Shared utilities and database — CWS-SRC-003 and CWS-DB-001

| Field | Value |
|---|---|
| CI ID and name | CWS-SRC-003: Shared Python Utilities; CWS-DB-001: Database Models and Migrations |
| Category / version | SRC — Source / DB — Database, SHA @ `c9fe3945` |
| Owner | Ekram Jemal (Database & Infrastructure Owner) |
| Repository paths | `shared/` (`event_bus.py`, `service_events.py`, `setup.py`); `services/user_service/accounts/migrations/`, `services/user_service/app/migrations/`, `services/workspace_service/app/migrations/` and service `models.py` files |
| Scope | Shared Python events/utilities and Django models/migrations for the User and Workspace services (and related service models). |
| Change rule | Live databases are excluded. Schema changes require a migration assessment and CCB approval where applicable. |

### 5.6 Configuration — CWS-CFG-001

| Field | Value |
|---|---|
| CI ID and name | CWS-CFG-001: Deployment, Gateway and Infrastructure Configuration |
| Category / version | CFG — Configuration, SHA @ `c9fe3945` |
| Owner | Ekram Jemal (Database & Infrastructure Owner) |
| Repository paths | `gateway/` (`gateway/nginx/nginx.conf`, `gateway/conf.d/`, `gateway/DockerFile`, `gateway/entrypoint.sh`), `infrastructure/` (`infrastructure/docker-compose.yml`, `infrastructure/monitoring/prometheus.yml`), `/docker-compose.yml` |
| Scope | Nginx API gateway, TLS configuration, infrastructure compose and Prometheus monitoring configuration, and root multi-service composition. The tracked `gateway/certs/privkey.pem` is excluded as a secret pending disposition. |
| Change rule | Changes require peer-reviewed pull requests and configuration/security review. |

### 5.7 Documentation and tests — CWS-DOC-001 to CWS-DOC-008 and CWS-TST-001

| Field | Value |
|---|---|
| CI ID and name | CWS-DOC-001 to CWS-DOC-008 (SCMP, README, CI Register, Change Log, CR forms, Source Map, Audit Report, project documentation) and CWS-TST-001 (Automated Test Suite) |
| Category / version | DOC — Documentation / TST — Tests |
| Owners | Firaol Tsegaye (DOC-001, DOC-003 to DOC-006); Fikir Mekonen (DOC-002, DOC-008); Eyuel G/Selassie (DOC-007, TST-001) |
| Repository paths | `/docs/CWS-SCMP-001_v1.1.md`; `/README.md`; `/docs/CWS-CIR-001_v1.1.md`; `/docs/change_control/`; `/src/SOURCE_MAP.md`; `/docs/audit/`; `/docs/`; `/tests/` and service/frontend test locations listed in Section 4 |
| Scope | Governance, requirements support, change control, source mapping, audit evidence, project guides and automated regression tests. |
| Change rule | Documentation changes require CM/CCB review; tests are updated with code changes and verified by the Reviewer / Tester. |

## 6. Traceability matrix

| Function | Requirement | UI mockup | Frontend | Backend | Database | Test |
|---|---|---|---|---|---|---|
| 1. User authentication | CWS-REQ-001 §3.1 | CWS-DES-001 (`login_mockup.png`) | CWS-SRC-004 (`LoginPage.jsx`) within CWS-SRC-002 | CWS-SRC-001 (`services/user_service/`) | CWS-DB-001 (User/account models and migrations) | CWS-TST-001 (`services/user_service/app/tests.py` 15 tests; `services/user_service/accounts/tests.py` 3 tests — 18 test methods merged via PR #24; frontend auth tests under `frontend/web/src/`) |
| 2. Workspace listing | CWS-REQ-001 §3.2 | CWS-DES-001 (`dashboard_mockup.png`) | CWS-SRC-005 (`WorkspacePickerPage.jsx`) within CWS-SRC-002 | CWS-SRC-001 (`services/workspace_service/`) | CWS-DB-001 (Workspace/membership models and migrations) | CWS-TST-001 (`services/workspace_service/app/tests.py`; `frontend/web/src/pages/__tests__/WorkspacePickerPage.test.jsx`) |
| 3. Core action: create workspace | CWS-REQ-001 §3.3 | CWS-DES-001 (`workspace_mockup.png`) | CWS-SRC-006 (`Modal.jsx`) with CWS-SRC-005 (`WorkspacePickerPage.jsx`) | CWS-SRC-001 (`services/workspace_service/` API) | CWS-DB-001 (`services/workspace_service/app/models.py` and migrations) | CWS-TST-001 (`services/workspace_service/app/tests.py`; frontend picker/modal tests under `frontend/web/src/`) |

**Traceability note.** The SRS-named files `test_auth.py`, `test_ws.py` and `test_create.py` do not exist in the repository; the real test locations above are the controlling references. CR-002 unique-slug tests remain in unmerged PR #18 and are deferred to v1.2.

## 7. Baseline allocation (BL1 and BL2)

### 7.1 Baseline 1 (BL1)

- **Purpose:** approved repository structure, SCM documents, requirements, UI mockups and initial verified application code.
- **Tag:** `BL1` (existing annotated tag, historical target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`; re-tagging pending CCB Session No. 3 quorum).
- **CIs:** documentation, requirements, design and initial source/database/configuration/test CIs listed in Section 4 as BL1 targets, frozen at their first versions.
- **Acceptance:** all required files exist at registered paths, naming convention is checked, and the Baseline 1 Record (`CWS-REL-001`) is completed and signed. Approval status remains **Pending CCB Session No. 3 Quorum**; C-02 is MET, C-01 is pending revised CI Register commit / CCB sign-off, and C-05 is Partial (branch protection enabled, Eyuel's retrospective notes posted; PR #12 placement and second reviewer pending).

### 7.2 Baseline 2 (BL2)

- **Purpose:** improved prototype after CR-001, CR-002 and CR-003 integration (release v1.1).
- **Tag:** `BL2` / `v1.1` — existing lightweight tags at `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` are unapproved; annotated re-tagging is pending CCB Session No. 3 quorum.
- **CIs that change:** CWS-SRC-001 (workspace slug logic — deferred to v1.2), CWS-SRC-002/004/005/006/007 (frontend validation, gateway/auth routing and tests), CWS-TST-001 (regression tests), CWS-DOC-002 (README), CWS-DOC-004 (Change Log), CWS-REL-002 and CWS-REL-004.
- **Acceptance:** CRs dispositioned, tests verified, pull requests reviewed and merged, and configuration audit completed. Gate Review No. 2 records 0/10 gate criteria met; approval remains **Pending CCB Session No. 3 Quorum**.

### 7.3 Final annotated tag SHA placeholders

| Tag | Final annotated tag SHA (placeholder) | Historical old SHA / type |
|---|---|---|
| `BL1` | `TBD — to be filled immediately after CCB quorum authorizes re-tagging` | Annotated tag object `158c6506601dadf2e88929b08af70ab558f327b5` → `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` (old `f63ef27`) |
| `BL2` | `TBD — to be filled immediately after CCB quorum authorizes re-tagging` | Lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (old `492f5f4`) |
| `v1.0` | `TBD — to be filled immediately after CCB quorum authorizes re-tagging` | Lightweight → `f026484e46d28c9daa13144bc5a6741b66929b6b` (old `f026484`) |
| `v1.1` | `TBD — to be filled immediately after CCB quorum authorizes re-tagging` | Lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (old `492f5f4`) |

## 8. Status accounting and audit protocol

- **Physical Configuration Audit (PCA):** confirm repository files match registered paths, naming convention `CWS-[CAT]-[NNN]` and declared versions.
- **Functional Configuration Audit (FCA):** confirm the application performs login, workspace listing and workspace creation, and that approved CR fixes work.
- Audit evidence is maintained by the Reviewer / Tester; the formal audit report is `CWS-DOC-007` under `/docs/audit/`.

## 9. Known limitations deferred to v1.2

- **PR #18 / CR-002:** unique workspace slug generation, race/`IntegrityError` handling and `PATCH` workspace rename behaviour remain unmerged and are deferred to v1.2.
- **Tracked secret:** `gateway/certs/privkey.pem` is currently tracked and remains a pending PCA/security disposition item.
- **Security checks:** 8 SAST/Trivy checks fail on `main` (`Dependency audit` + 7 `Trivy image scan`); PyJWT/dependency and image updates remain unmerged and deferred to v1.2.

## 10. Approval and sign-off

Sign-off is pending CCB Session No. 3 quorum confirmation on GitHub Issue #15. No signatures or `APPROVED` status are fabricated in this revision.

| Role | Name | ID | Signature | Date |
|---|---|---|---|---|
| Configuration Manager | Firaol Tsegaye | 0561/15 | | Pending CCB Session No. 3 quorum |
| Team Lead / PM | Halid Mohammed | 0616/15 | | Pending CCB Session No. 3 quorum |
| Frontend Developer | Ekram Tofik | 0421/15 | | Pending CCB Session No. 3 quorum |
| Reviewer / Test Engineer | Eyuel G/Selassie | 0510/15 | | Pending CCB Session No. 3 quorum |
| Release & Docs Owner | Fikir Mekonen | 0552/15 | | Pending CCB Session No. 3 quorum |
| Database & Infra Owner | Ekram Jemal | 0420/15 | | Pending CCB Session No. 3 quorum |

Instructor / Evaluator approval: ____________________  
Date of evaluation: ____________________  
Grade / Remarks: ____________________
