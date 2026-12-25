# Functional Configuration Audit (FCA) Checklist and Results

**Document ID:** CWS-AUD-FCA-001  
**Project:** Colab Workspace – Collaborative Platform Built on Microservices  
**Course / Assignment:** SWEG5103 Software Configuration Management – Deliverable 7  
**Auditor (Reviewer / Test Engineer):** Eyuel G/Selassie (ID: 0510/15)  
**Codebase Audited:** `main` at commit `2b08c2d`  
**Audit Date:** December 25, 2026  
**Status:** Preliminary Code & Test Audit Complete — Live Runtime & `CR-001`/`CR-002`/`CR-003` Re-Verification Pending

---

## 1. FCA Scope & Methodology
Per Section 8 of `CWS-SCMP-001_v1.1.md` and Deliverable 7 requirements, this Functional Configuration Audit verifies:
1. The three core demonstration functions against `docs/requirements/CWS-REQ-001_SRS.md` (§3.1, §3.2, §3.3).
2. Implemented Change Requests (`CR-001`, `CR-002`, `CR-003`).
3. Automated test execution evidence and security compliance (`security-reports/trivy.txt`).

---

## 2. Core Functional Requirements Verification

### 2.1 Function 1: User Authentication (SRS §3.1 — `FR-AUTH-001` to `FR-AUTH-015`)

| Test ID | Requirement | Target Artifact | Inspection / Test Observation | FCA Status |
|---|---|---|---|---|
| FCA-AUTH-01 | `FR-AUTH-001`–`008` Login & validation | `frontend/web/src/pages/auth/LoginPage.jsx`, `hooks/useAuth.js`, `services/user_service/` | `LoginPage.jsx` validates empty email, email regex, empty password, posts to `/api/auth/login/`, stores tokens via `setTokens()`, and navigates to `/workspaces` (PR #9). | **VERIFIED IN CODE / RUNTIME PENDING** |
| FCA-AUTH-02 | `FR-AUTH-009`–`011` JWT & gateway `auth_request` | `services/user_service/accounts/views.py`, `gateway/` | `validate_token` checks `Authorization: Bearer` + Redis session cache (`session:<token>`), returns `X-User-ID`, `X-User-Email`, `X-User-Role`, `X-Workspace-ID`. | **VERIFIED IN CODE / RUNTIME PENDING** |
| FCA-AUTH-03 | Automated auth tests (`CWS-SRC-001` / `CWS-TST-001`) | `services/user_service/app/tests.py`, `accounts/tests.py`, `tests/` | Both `user_service` test files contain only 3-line empty Django boilerplate; `tests/test_auth.py` (cited in SRS §8 & CIR §6) does not exist. | **FAIL (Missing test coverage)** |

### 2.2 Function 2: Workspace Listing & Switching (SRS §3.2 — `FR-WS-001` to `FR-WS-007`)

| Test ID | Requirement | Target Artifact | Inspection / Test Observation | FCA Status |
|---|---|---|---|---|
| FCA-WS-01 | `FR-WS-001` & `FR-WS-007` List active workspaces | `services/workspace_service/app/views.py`, `WorkspacePickerPage.jsx` | Backend `list_workspaces` filters `members__user=request.user, is_active=True` on `/api/workspaces/list/` (note: SRS §3.2/§5.1 documents `/api/workspaces/`, creating a doc-vs-code route mismatch). | **PASS WITH DOC FINDING** |
| FCA-WS-02 | `FR-WS-002` Serialized workspace fields | `services/workspace_service/app/serializers.py`, `WorkspacePickerPage.jsx` | `WorkspaceSerializer` returns `id`, `name`, `slug`, `description`, `avatar_url`, `owner_id`, `owner_email`, `member_count`, `is_active`, `created_at` — **omits `role`** required by `FR-WS-002` (UI falls back to `'Member'`). | **FAIL (Missing `role` field)** |
| FCA-WS-03 | `FR-WS-003` & `FR-WS-004` Cache & invalidation | `services/workspace_service/app/views.py`, `app/tests.py` | `list_workspaces` caches `user_workspaces_{user_id}` (TTL 300s); `_invalidate_workspace_members_cache()` clears member caches on PATCH/DELETE; `create_workspace` clears creator cache. | **VERIFIED IN CODE / TEST RUN PENDING** |
| FCA-WS-04 | `FR-WS-005` & `FR-WS-006` Picker UI & switch | `WorkspacePickerPage.jsx`, `views.py` (`switch_workspace`) | Backend validates UUID + active membership and sets `current_workspace:{user_id}` (TTL 3600s). **UI Defect:** `WorkspacePickerPage.jsx` line 166 reads `switchWorkspaceMutation.isLoading` (invalid in React Query v5; should be `isPending`), and `handleSelect` navigates immediately without awaiting switch completion. | **FAIL (React Query v5 defect)** |

### 2.3 Function 3: Core Action — Create Workspace (SRS §3.3 — `FR-CREATE-001` to `FR-CREATE-012`)

| Test ID | Requirement | Target Artifact | Inspection / Test Observation | FCA Status |
|---|---|---|---|---|
| FCA-CRT-01 | `FR-CREATE-001`, `002`, `004` Input & validation | `views.py` (`create_workspace`), `WorkspacePickerPage.jsx` | Backend checks `isinstance(raw_name, str)`, `.strip()`, empty (`"Workspace name is required."`), and `len(name) > 255`. Frontend checks untrimmed `workspaceName.length < 2` / `> 100` (inconsistent with backend `1..255` trimmed rule). | **CONDITIONAL PASS (Validation mismatch)** |
| FCA-CRT-02 | `FR-CREATE-003` Automatic unique slug | `services/workspace_service/app/services.py` (`create_workspace_service`), `models.py` | `create_workspace_service()` creates `Workspace(name=name, description=description, owner=user)` **without generating `slug`**. `slug` remains `None` (`null=True, blank=True`). | **FAIL (`CR-002` incomplete)** |
| FCA-CRT-03 | `FR-CREATE-005`–`008` Atomic owner membership & cache | `services.py`, `views.py` | Wrapped in `transaction.atomic()`; creates `Workspace`, owner `Membership`, `#general` `Channel`, and invalidates `user_workspaces_{user_id}`; returns HTTP 201. | **VERIFIED IN CODE / TEST RUN PENDING** |
| FCA-CRT-04 | `FR-CREATE-009`–`012` Create modal UI & refresh | `WorkspacePickerPage.jsx`, `Modal.jsx` | Modal opens with `name` & `description` inputs, displays inline error, and posts to `/api/workspaces/`. **UI Defects (React Query v5):** line 50 uses `invalidateQueries(['workspaces'])` instead of `{ queryKey: ['workspaces'] }`, and lines 230/258/270/282/289 read `createWorkspaceMutation.isLoading` instead of `isPending`. | **FAIL (React Query v5 defects)** |

---

## 3. Change Request (`CR-001`–`CR-003`) Audit Summary

| CR ID | Summary | PR / Commit Evidence | Verification Result | Open Issues Blocking Closure |
|---|---|---|---|---|
| `CR-001` | Workspace creation validation & error handling | PR #9 (`feb8e51` / `c2ea96f`) | **FAIL / INCOMPLETE** | React Query v5 `isLoading`/`invalidateQueries` bugs in `WorkspacePickerPage.jsx`; untrimmed vs trimmed validation mismatch; no Jest/live UI screenshot evidence; CCB approval pending. |
| `CR-002` | Unique workspace slugs | PR #10 (`3d78480` / `605dff1`) | **FAIL / INCOMPLETE** | Slug generation & collision handling not implemented in `create_workspace_service()`; no migration assessment or slug tests; CCB approval pending. |
| `CR-003` | Workspace API regression tests | PR #10 (`3d78480` / `605dff1`) | **PARTIAL / PENDING EXECUTION** | 13 Django test methods added in `services/workspace_service/app/tests.py`, but could not be executed locally (no Django installed in Windows Python & Docker Desktop stopped). `user_service` & `tests/` still lack auth/workspace coverage; CCB approval pending. |

---

## 4. Executed & Inspected Test Suites

| Suite / File | Execution Method | Result Observed | Notes |
|---|---|---|---|
| `tests/test_bug_condition_exploration.py` | Executed directly in Python 3.14 (Dec 25, 2026) | **2 / 2 PASS** | Static tests for `update-ip.sh` and `collaboration_service` `list_documents_view` only. |
| `tests/test_preservation_properties.py` | Executed directly in Python 3.14 (Dec 25, 2026) | **11 / 11 PASS** | Static preservation tests for `update-ip.sh` and `collaboration_service` only. |
| `services/workspace_service/app/tests.py` | Not executed locally (`django` absent, Docker daemon stopped) | **NOT RUN (0 / 13 verified at runtime)** | 13 test methods present in code; requires Django/Docker test run evidence. |
| `services/user_service/*/tests.py` | Code inspection | **0 tests** | Empty Django boilerplate (`TestCase` stub only). |
| `frontend/web/` Jest suite | Not executed (`node_modules` absent) | **NOT RUN** | Requires `npm install` + `npm test` execution evidence. |

---

## 5. Security & Non-Functional Check (`security-reports/trivy.txt` @ `2b08c2d`)

| Target Image | Critical | High | Total | Notable Findings Affecting Core Scope |
|---|---|---|---|---|
| `colaba/user_service:ci` | **2** | **11** | **13** | `Django 5.2.17` (`CVE-2026-132092` CRITICAL), `PyJWT 2.13.0` (`CVE-2026-102268` CRITICAL auth bypass + 6 HIGH), `djangorestframework 3.15.2` (3 HIGH), `msgpack 1.2.1` (1 HIGH). |
| `colaba/workspace_service:ci` | **1** | **5** | **6** | `Django 5.2.17` (`CVE-2026-132092` CRITICAL, `CVE-2026-124827` HIGH), `djangorestframework 3.15.2` (3 HIGH), `msgpack 1.2.1` (1 HIGH). |
| `colaba/gateway:ci` | 0 | **9** | **9** | Alpine `libcrypto3`/`libssl3`, `libxml2` HIGH CVEs. |
| Other 4 services (`chat`, `collaboration`, `media`, `notification`) | **1 each (4)** | **5 each (20)** | **24** | Same `Django 5.2.17`, `djangorestframework 3.15.2`, `msgpack 1.2.1` CVEs. |
| **Total (7 Targets)** | **7** | **45** | **52** | All reported CVEs list upstream fixed versions (`Django 5.2.20`, `PyJWT 2.14.0`, `DRF 3.18.2`, `msgpack 1.2.3`). |

---

## 6. Functional Testing Screenshot Log *(To Be Populated During Live Docker/Browser Run)*

| Screenshot ID | Scenario (`TESTING_CHECKLIST.md` / SRS) | Expected Evidence File | Status |
|---|---|---|---|
| `FCA-IMG-01` | Login validation & successful JWT login (`LoginPage.jsx`) | `docs/audit/screenshots/fca_login_flow.png` | **Pending live stack run** |
| `FCA-IMG-02` | Workspace listing (`WorkspacePickerPage.jsx`) | `docs/audit/screenshots/fca_workspace_list.png` | **Pending live stack run** |
| `FCA-IMG-03` | Create workspace modal & validation (`CR-001`) | `docs/audit/screenshots/fca_create_workspace.png` | **Pending CR-001 fix & live run** |
| `FCA-IMG-04` | Automated test run output (`workspace_service` + `tests/`) | `docs/audit/screenshots/fca_test_run.png` | **Pending Docker/venv test run** |
