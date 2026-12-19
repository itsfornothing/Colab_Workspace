# Configuration Item (CI) Verification & Review Report

**Document ID:** CWS-VER-001  
**Project:** Colab Workspace – Collaborative Platform Built on Microservices  
**Course / Assignment:** SWEG5103 Software Configuration Management – Deliverable 2 Verification  
**Reviewer / Test Engineer:** Eyuel G/Selassie (ID: 0510/15)  
**Target Register:** `CWS-CIR-001` v1.0 (`docs/CWS-CIR-001_v1.0.docx`)  
**Governing SCMP:** `CWS-SCMP-001` v1.1 (`docs/CWS-SCMP-001_v1.1.md`)  
**Verification Date:** December 8, 2026  
**Verified Repository State:** Branch `main` at commit `66e524a` (`BL1` tag at `f63ef27`)

---

## 1. Executive Summary

A Physical Configuration Audit (PCA) pre-check, version/status check, test/security artifact review, and consistency review were performed against **Deliverable 2: Configuration Item (CI) Identification and Register (`CWS-CIR-001` v1.0)** in accordance with Section 8 of the SCMP (`docs/CWS-SCMP-001_v1.1.md`) and Section 8 of the CI Register.

### Key Findings
- **CI File Existence:** Of the **18 registered CIs** in Section 4 of `CWS-CIR-001`, **12 exist at their exact registered paths**, **2 exist under different paths/filenames** (`CWS-CFG-002`, `CWS-REL-001`), and **4 do not exist in the repository** (`CWS-DAT-002`, `CWS-DOC-003`, `CWS-REL-002`, plus sub-artifact `modal_mockup.png` under `CWS-DES-001`).
- **Baseline 1 (`BL1`) Tag vs. Register Mismatch:** Git annotated tag `BL1` points to commit `f63ef27` (`docs(scm): establish Baseline 1 documentation`), which only contains `docs/baselines/BL1-BASELINE-RECORD.md`, `tests/`, and `security-reports/trivy.txt` among the documentation/verification artifacts. `CWS-CIR-001`, `CWS-SCMP-001_v1.1.md`, `docs/ui_mockups/`, and `CWS-REQ-001_SRS.md` were all merged **after** `BL1` (`b10a394`, `6bd54e3`, `9cbde4f`), even though the register marks 17 CIs as `BL1 Approved`.
- **Tests (`tests/`) & Traceability Mismatch:** All 13 static inspection test functions in `tests/` (`2` in `test_bug_condition_exploration.py`, `11` in `test_preservation_properties.py`) pass when executed directly in Python, but they exclusively cover an earlier `update-ip.sh` / `collaboration_service` bugfix. None of the Section 6 traceability test files (`test_auth.py`, `test_ws.py`, `test_create.py`) exist in `tests/`, and the Django test files in `services/user_service/` and `services/workspace_service/` contain only empty `TestCase` boilerplate.
- **Security Scan (`security-reports/trivy.txt`):** Reports **44 vulnerabilities** (**1 CRITICAL**, **43 HIGH**) across 7 scanned images (`user_service` has `1 CRITICAL` and `10 HIGH`, `gateway` has `13 HIGH`, `workspace_service` and the other 4 backend services each have `4 HIGH`). `security-reports/` is not registered in the CI Register.
- **Overall Review Verdict:** **CONDITIONAL PASS / NEEDS REVISION BEFORE FORMAL BL1 SIGN-OFF.** The register is well-structured and aligned with SCMP naming rules (`CWS-[CATEGORY]-[NNN]`), but paths, baseline tag alignment, traceability filenames, missing artifacts, and version/status fields must be reconciled before formal Deliverable 2 / BL1 closure.

---

## 2. CI Existence Verification (Master CI Register – Section 4)

Each item from Section 4 of `CWS-CIR-001` v1.0 was checked directly against the working tree on `main` (`66e524a`).

| CI ID | CI Name | Registered Path | Exists at Registered Path? | Actual Repository State / Notes | Verdict |
|---|---|---|---|---|---|
| `CWS-DOC-001` | SCM Plan (SCMP) | `/docs/CWS-SCMP-001_v1.1.md` | Yes (File) | Present at `docs/CWS-SCMP-001_v1.1.md` (merged after `BL1` in `b10a394`). | **PASS (Post-BL1 commit)** |
| `CWS-DOC-002` | Project README | `/README.md` | Yes (File) | Present at `README.md`. | **PASS** |
| `CWS-REQ-001` | Software Requirements Spec (SRS) | `/docs/requirements/CWS-REQ-001_SRS.md` | Yes (File) | Present at `docs/requirements/CWS-REQ-001_SRS.md` (merged after `BL1` in `9cbde4f`). | **PASS (Post-BL1 commit)** |
| `CWS-DES-001` | UI Mockups and Wireframes | `/docs/ui_mockups/` | Partial (Dir) | Directory exists with `login_mockup.png` and `dashboard_mockup.png`, but `modal_mockup.png` (listed in §5.2) is **missing**; instead `workspace_mockup.png` exists. | **FAIL (Sub-file mismatch)** |
| `CWS-WEB-001` | Auth Page (Login/Register) | `/frontend/web/src/pages/auth/LoginPage.jsx` | Yes (File) | Present at `frontend/web/src/pages/auth/LoginPage.jsx` (`RegisterPage.jsx` is a separate file not explicitly registered). | **PASS (Partial scope)** |
| `CWS-WEB-002` | Service List (Workspace Picker) | `/frontend/web/src/pages/WorkspacePickerPage.jsx` | Yes (File) | Present at `frontend/web/src/pages/WorkspacePickerPage.jsx`. | **PASS** |
| `CWS-WEB-003` | Core Action View (Create Modal) | `/frontend/web/src/components/ui/Modal.jsx` | Yes (File) | Generic `Modal.jsx` exists, but is **not wired** to `WorkspacePickerPage.jsx` ("Create new workspace" button has no `onClick`/modal). | **PASS (Path) / GAP (Function)** |
| `CWS-WEB-004` | Web App Shell and CSS | `/frontend/web/src/styles/globals.css` | Yes (File) | Present at `frontend/web/src/styles/globals.css`. | **PASS** |
| `CWS-SRC-001` | User Auth Microservice | `/services/user_service/` | Yes (Dir) | Present at `services/user_service/`. | **PASS** |
| `CWS-SRC-002` | Workspace and Tasks Service | `/services/workspace_service/` | Yes (Dir) | Present at `services/workspace_service/`. | **PASS** |
| `CWS-DAT-001` | Database Schema and Migrations | `/services/workspace_service/app/migrations/` | Yes (Dir) | Present (`0001_initial.py`, `__init__.py`). However, `services/user_service/accounts/migrations/` and `services/user_service/app/migrations/` are omitted. | **PASS (Incomplete scope)** |
| `CWS-DAT-002` | Initial Database Seed Fixtures | `/docs/data/initial_seed_data.json` | **No** | Neither `docs/data/` nor `initial_seed_data.json` exists anywhere in the repository. | **FAIL (Missing)** |
| `CWS-CFG-001` | Docker Compose Setup | `/docker-compose.yml` | Yes (File) | Present at `docker-compose.yml`. | **PASS** |
| `CWS-CFG-002` | API Gateway (Nginx Config) | `/gateway/nginx.conf` | **No** | File is actually located at `gateway/nginx/nginx.conf` (plus modular configs in `gateway/conf.d/`). | **FAIL (Path mismatch)** |
| `CWS-TST-001` | Automated Integration Test Suite | `/tests/` | Yes (Dir) | Present with `test_bug_condition_exploration.py` and `test_preservation_properties.py` only; Section 6 test files do not exist. | **PASS (Path) / GAP (Content)** |
| `CWS-DOC-003` | Change Request Form and Change Log | `/docs/change_control/` | **No** | Directory `docs/change_control/` does not exist in the repository. | **FAIL (Missing)** |
| `CWS-REL-001` | Baseline 1 (BL1) Record | `/docs/baselines/BL1_Record.md` | **No** | Actual file is named `docs/baselines/BL1-BASELINE-RECORD.md`. | **FAIL (Filename mismatch)** |
| `CWS-REL-002` | Release Notes (v1.0 / v1.1) | `/releases/` | **No** | Directory `releases/` does not exist (expected for `Draft` / `BL2` target, though path is currently uncreated). | **FAIL (Not yet created)** |

**Summary:** `12` exact path matches, `2` path/filename mismatches (`CWS-CFG-002`, `CWS-REL-001`), `4` missing items/sub-items (`CWS-DES-001/modal_mockup.png`, `CWS-DAT-002`, `CWS-DOC-003`, `CWS-REL-002`).

---

## 3. Version, Status, and Baseline (`BL1`) Verification

### 3.1 Version Verification
- **SCMP (`CWS-DOC-001`):** Register states `1.1`; `docs/CWS-SCMP-001_v1.1.md` confirms `version 1.1 (approved Nov 10, 2026)` and signed by Firaol Tsegaye and Halid Mohammed. **Consistent.**
- **SRS (`CWS-REQ-001`):** Register states `1.0`; `docs/requirements/CWS-REQ-001_SRS.md` confirms `Version 1.0`, status `BL1 Approved`. **Consistent.**
- **Frontend Web (`CWS-WEB-001` to `CWS-WEB-004`):** Register states `1.0.0`, while `frontend/web/package.json` declares `"version": "0.1.0"`. **Inconsistent** (unless `1.0.0` refers strictly to SCM tag/commit tracking rather than package metadata, which should be clarified).
- **CI Register (`CWS-CIR-001`):** Exists in repository as `docs/CWS-CIR-001_v1.0.docx`, Document Control states `version 1.0 (approved for Baseline 1)`, yet `CWS-CIR-001` is **not listed as a CI entry in its own Master CI Register**.

### 3.2 Status and Baseline `BL1` Verification
- **17 CIs marked `BL1 Approved` and 1 CI (`CWS-REL-002`) marked `Draft`** in Section 4.
- **Git `BL1` Tag Discrepancy:**
  - Annotated tag `BL1` points to commit `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` (`Mon Dec 7 22:34:10 2026 +0300`).
  - Seven commits were merged **after** `BL1` (`BL1..HEAD`):
    - `33ef557` (`chore(security): update Trivy scan report`)
    - `b10a394` / `492f5f4` (`PR #3`: `docs(scm): add CI Register v1.0 and SCMP v1.1`)
    - `6bd54e3` / `77d584b` (`PR #4`: `feat: UI mockup created`)
    - `9cbde4f` / `66e524a` (`PR #5`: `docs(req): add CWS-REQ-001 Software Requirements Specification v1.0`)
  - Consequently, `BL1` at `f63ef27` does **not** actually contain `CWS-DOC-001`, `CWS-REQ-001`, `CWS-DES-001`, or `CWS-CIR-001_v1.0.docx`.
- **BL1 Record (`docs/baselines/BL1-BASELINE-RECORD.md`):**
  - Line 20: `Git Commit SHA: To be completed after tagging` (still blank despite tag `BL1` existing).
  - Line 34–35: `Approval Status: Pending approval` and `Approval Date: To be completed` — conflicts with `CWS-REL-001` having status `BL1 Approved` in the CI Register.
- **Document Control & Sign-Off (`CWS-CIR-001`):**
  - Document Control `Git commit SHA of BL1` is blank (`______________________`).
  - Section 9 signature cells for all 6 team members and the Instructor/Evaluator block are blank, while dates read `Nov 11, 2026` (commit history dates are `Dec 7, 2026`).

---

## 4. Verification of Existing `tests/` and `security-reports/`

### 4.1 Automated Tests (`tests/` and Service Test Suites)
Note: `pytest` is not installed in the active Windows Python 3.14 environment (`No module named pytest`), so all test functions in `tests/` were imported and executed directly via Python.

| File | Scope Verified by Tests | Functions Executed | Result | Alignment with CI Register (`CWS-TST-001`) |
|---|---|---|---|---|
| `tests/test_bug_condition_exploration.py` | Static code check on `update-ip.sh` (`collaboration-db` removal) and `services/collaboration_service/app/views.py` (`last_edited_at` `.isoformat()`) | 2 / 2 | **2 PASS** | Does **not** test auth, workspace list, or workspace creation |
| `tests/test_preservation_properties.py` | Static preservation checks on `update-ip.sh` and `list_documents_view` in `collaboration_service` | 11 / 11 | **11 PASS** | Does **not** test auth, workspace list, or workspace creation |
| `services/user_service/app/tests.py` | User Service app tests | 0 (empty boilerplate) | **No tests** | Gap for `CWS-SRC-001` / auth scope |
| `services/user_service/accounts/tests.py` | User Service accounts tests | 0 (empty boilerplate) | **No tests** | Gap for `CWS-SRC-001` / auth scope |
| `services/workspace_service/app/tests.py` | Workspace Service tests | 0 (empty boilerplate) | **No tests** | Gap for `CWS-SRC-002` / workspace list & create scope |

**Additional Observation on `tests/`:**
- Section 6 (Traceability Matrix) of `CWS-CIR-001` (and Section 8 of `CWS-REQ-001_SRS.md`) reference `test_auth.py`, `test_ws.py`, and `test_create.py` under `CWS-TST-001`. **None of these three files exist** in `tests/` or anywhere in the repository.
- Other test suites exist in `services/chat_service/app/`, `services/collaboration_service/`, and `frontend/web/src/` (mostly WebRTC/call E2E and document sync tests), and `.github/workflows/ci.yml` runs `manage.py test` / `pytest` per service, not root `tests/`.

### 4.2 Security Reports (`security-reports/trivy.txt`)
Reviewed `security-reports/trivy.txt` (1,237 lines, generated by Trivy container scans as configured in `.github/workflows/sast.yml`).

| Scanned Image Target | OS / Package Scope | Critical | High | Total Reported | Key Vulnerable Packages / CVEs |
|---|---|---|---|---|---|
| `colaba/user_service:ci` | Python (`python-pkg`) | **1** | **10** | **11** | `PyJWT 2.13.0` → `2.14.0` (`CVE-2026-102268` CRITICAL auth bypass; 5 HIGH CVEs + `GHSA-pxh4-856f-4h89`), `djangorestframework 3.15.2` → `3.18.2` (3 HIGH), `msgpack 1.2.1` → `1.2.3` (1 HIGH) |
| `colaba/workspace_service:ci` | Python (`python-pkg`) | 0 | **4** | **4** | `djangorestframework 3.15.2` → `3.18.2` (`CVE-2026-114136`, `CVE-2026-114137`, `CVE-2026-114138`), `msgpack 1.2.1` → `1.2.3` (`CVE-2026-114613`) |
| `colaba/gateway:ci` | Alpine 3.24.4 | 0 | **13** | **13** | `busybox` / `busybox-binsh` / `ssl_client` (`CVE-2026-140044`), `libcrypto3` / `libssl3` (`CVE-2026-107494`, `CVE-2026-124709`), `libxml2` (6 CVEs) |
| `colaba/chat_service:ci` | Python (`python-pkg`) | 0 | **4** | **4** | `djangorestframework 3.15.2`, `msgpack 1.2.1` |
| `colaba/collaboration_service:ci` | Python (`python-pkg`) | 0 | **4** | **4** | `djangorestframework 3.15.2`, `msgpack 1.2.1` |
| `colaba/media_service:ci` | Python (`python-pkg`) | 0 | **4** | **4** | `djangorestframework 3.15.2`, `msgpack 1.2.1` |
| `colaba/notification_service:ci` | Python (`python-pkg`) | 0 | **4** | **4** | `djangorestframework 3.15.2`, `msgpack 1.2.1` |
| **Total (7 Targets)** | — | **1** | **43** | **44** | All 44 vulnerabilities have upstream fixed versions available |

**Security & CI Scope Observations:**
- `colaba/user_service:ci` (CI `CWS-SRC-001`, part of the core BL1 authentication scope) has an active **CRITICAL** JWT authentication bypass vulnerability (`CVE-2026-102268` in `PyJWT 2.13.0`).
- `security-reports/trivy.txt` is actively updated on `main` (e.g., commit `33ef557`), yet `security-reports/` is neither registered as a CI nor listed under Configuration Boundaries (§1.3).

---

## 5. Identified Inconsistencies in the CI Register

### Critical Inconsistencies
1. **Git `BL1` Tag Does Not Match `BL1 Approved` Register Items:** Tag `BL1` (`f63ef27`) precedes the commits that added `CWS-CIR-001_v1.0.docx`, `CWS-SCMP-001_v1.1.md`, `CWS-REQ-001_SRS.md`, and `docs/ui_mockups/`. As a result, checking out `BL1` does not reproduce 4 of the core `BL1 Approved` documentation/design CIs.
2. **Missing Required Artifacts Marked `BL1 Approved`:**
   - `CWS-DAT-002` (`/docs/data/initial_seed_data.json`) does not exist anywhere in the repo (also referenced by `CWS-REQ-001_SRS.md` §6.4 & §8).
   - `CWS-DOC-003` (`/docs/change_control/`) does not exist in the repo (also referenced by `CWS-SCMP-001_v1.1.md` §5.2).
3. **Traceability Matrix (§6) Cites Non-Existent Test Files:** `test_auth.py`, `test_ws.py`, and `test_create.py` do not exist under `/tests/` (`CWS-TST-001`). Existing `/tests/` files verify an unrelated bugfix (`update-ip.sh` and `collaboration_service`), leaving the 3 demonstrated functions without integration tests in `/tests/` or Django service tests.
4. **Core Action ("Create Workspace") Incomplete in Registered Frontend CI (`CWS-WEB-003`):** Section 1.2 and Section 6 map `CWS-WEB-003` (`Modal.jsx`) to creating a new team workspace from the picker page, but `WorkspacePickerPage.jsx` lines 86–91 render a "Create new workspace" button with no `onClick` handler and do not import or render `Modal.jsx`.

### Major Inconsistencies
5. **Wrong Registered Paths / Filenames:**
   - `CWS-CFG-002`: Registered as `/gateway/nginx.conf`, actual file is `gateway/nginx/nginx.conf` (plus `gateway/conf.d/*.conf`).
   - `CWS-REL-001`: Registered as `/docs/baselines/BL1_Record.md`, actual file is `docs/baselines/BL1-BASELINE-RECORD.md`.
   - `CWS-DES-001`: Section 5.2 lists `modal_mockup.png`, whereas `docs/ui_mockups/` actually contains `workspace_mockup.png` (alongside `login_mockup.png` and `dashboard_mockup.png`).
   - Section 6 abbreviates mockup names as `login.png`, `dash.png`, `modal.png` instead of `login_mockup.png`, `dashboard_mockup.png`, `workspace_mockup.png`.
6. **Incomplete Database Schema Registration (`CWS-DAT-001`):** Section 4 registers only `/services/workspace_service/app/migrations/`, while Section 5.4 and Section 6 state that `CWS-DAT-001` covers the `User`, `Workspace`, and `Member` models/tables. The User Service migrations (`services/user_service/accounts/migrations/` and `services/user_service/app/migrations/`) are omitted from the registered path.
7. **Status Contradiction on `CWS-REL-001`:** Section 4 lists `CWS-REL-001` as `BL1 Approved`, but `docs/baselines/BL1-BASELINE-RECORD.md` states `Approval Status: Pending approval`, `Git Commit SHA: To be completed after tagging`, and `Approval Date: To be completed`.
8. **`CWS-CIR-001` Omitted from Its Own Register:** `docs/CWS-CIR-001_v1.0.docx` is a controlled Deliverable 2 document (and referenced in `CWS-SCMP-001_v1.1.md`), yet it has no row in Section 4 (`Master CI Register`).

### Minor Inconsistencies
9. **Web Package Version Mismatch:** `CWS-WEB-001`–`CWS-WEB-004` declare version `1.0.0`, while `frontend/web/package.json` declares `0.1.0`.
10. **Unregistered Active Repository Artifacts:** The repository contains active configuration/verification artifacts outside the 18 registered CIs without explicit exclusion notes in §1.3: `.github/workflows/` (`ci.yml`, `sast.yml`), `security-reports/trivy.txt`, `FEATURE_IMPLEMENTATION_STATUS.md`, `update-ip.sh`, `infrastructure/`, `scripts/`, `shared/`, and the 4 additional microservices (`chat_service`, `collaboration_service`, `media_service`, `notification_service`). Also `RegisterPage.jsx` is referenced in `CWS-WEB-001` ("Auth Page (Login/Register)") by name, though only `LoginPage.jsx` is listed in the path column.
11. **Date & Naming Discrepancies:** Document dates in `CWS-CIR-001` and `CWS-REQ-001_SRS.md` are `Nov 10–11, 2026`, whereas repository commits and the `BL1` tag are dated `Dec 7, 2026`. Project name appears inconsistently as `Colab Workspace` (`CWS-CIR-001`, repo name) vs. `Colaba Workspace` (`README.md`, Trivy image names `colaba/*`).
12. **Blank Approval Fields:** Document Control `Git commit SHA of BL1` and Section 9 sign-off signatures in `CWS-CIR-001` are unsigned.

---

## 6. Completed Register Review & Recommended Corrective Actions

### 6.1 Review Assessment
`CWS-CIR-001` v1.0 provides a solid governance structure: roles match `CWS-SCMP-001_v1.1.md`, the `CWS-[CATEGORY]-[NNN]` naming convention is applied consistently, baseline allocation (`BL1` vs `BL2`) is clear, and the core assignment categories are covered. However, **the register does not yet pass Physical Configuration Audit (PCA) or Functional Configuration Audit (FCA) for BL1** due to missing artifacts, path mismatches, `BL1` tag drift, and missing auth/workspace tests.

### 6.2 Recommended Actions by Owner

| Owner | Recommended Action | Related CIs / Files |
|---|---|---|
| **Firaol Tsegaye** (Configuration Manager) | Create `/docs/change_control/` (CR form + change log); add `CWS-CIR-001_v1.0.docx` (and `security-reports/` / `.github/workflows/` or explicit boundary rules) to the register; re-tag `BL1` after all BL1 CIs are merged and record the final commit SHA in `CWS-CIR-001` and `BL1-BASELINE-RECORD.md`; complete Section 9 sign-offs. | `CWS-DOC-003`, `CWS-CIR-001`, `BL1` tag |
| **Fikir Mekonen** (Release & Docs Owner) | Fix `CWS-REL-001` path to `/docs/baselines/BL1-BASELINE-RECORD.md` and update its approval status/date after BL1 sign-off; create `/releases/` placeholder or mark `CWS-REL-002` path as pending BL2; align `test_*` names in `CWS-REQ-001_SRS.md` §8 once tests are finalized. | `CWS-REL-001`, `CWS-REL-002`, `CWS-REQ-001` |
| **Ekram Jemal** (Database & Infra Owner) | Fix `CWS-CFG-002` path to `/gateway/nginx/nginx.conf` (and `gateway/conf.d/`); include `services/user_service/*/migrations/` in `CWS-DAT-001`; create `/docs/data/initial_seed_data.json` (`CWS-DAT-002`). | `CWS-CFG-002`, `CWS-DAT-001`, `CWS-DAT-002` |
| **Ekram Tofik** (Frontend Developer) | Update `CWS-DES-001` §5.2 & §6 to reference `workspace_mockup.png` (or add `modal_mockup.png`); wire the create-workspace modal in `WorkspacePickerPage.jsx` using `Modal.jsx`; align `frontend/web/package.json` version or document commit-based versioning. | `CWS-DES-001`, `CWS-WEB-002`, `CWS-WEB-003` |
| **Halid Mohammed** (Team Lead / PM) | Coordinate CCB review of `PyJWT` (`CVE-2026-102268` CRITICAL) and `djangorestframework` (`3.15.2` HIGH) vulnerabilities in `user_service` / `workspace_service` for BL2 remediation. | `CWS-SRC-001`, `CWS-SRC-002` |
| **Eyuel G/Selassie** (Reviewer / Test Engineer) | Following CR/register updates, add or align integration tests (`test_auth.py`, `test_ws.py`, `test_create.py` or update register §6 to match actual test suite) and re-run PCA/FCA verification before BL1/BL2 sign-off. | `CWS-TST-001` |
