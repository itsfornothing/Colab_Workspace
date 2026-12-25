# Physical Configuration Audit (PCA) Checklist and Results

**Document ID:** CWS-AUD-PCA-001  
**Project:** Colab Workspace – Collaborative Platform Built on Microservices  
**Course / Assignment:** SWEG5103 Software Configuration Management – Deliverable 7  
**Auditor (Reviewer / Test Engineer):** Eyuel G/Selassie (ID: 0510/15)  
**Baseline / Branch Audited:** `main` at commit `2b08c2d` (PR #12 merged)  
**Audit Date:** December 25, 2026  
**Status:** Preliminary Audit Complete — Final Closure Pending `BL2` Tag, `CR-001`/`CR-002`/`CR-003` Fixes, and `v1.0`/`v1.1` Release Merge

---

## 1. PCA Scope & Criteria
Per Section 8 of `CWS-SCMP-001_v1.1.md` and Deliverable 7 requirements, this Physical Configuration Audit verifies:
1. Repository documentation and registered paths match the actual repository (`CWS-CIR-001` v1.0).
2. Configuration Item (CI) IDs follow `CWS-[CATEGORY]-[NNN]` consistently across all documents.
3. Declared versions match file headers and package manifests.
4. `BL1` and `BL2` records accurately reflect Git tags and full 40-character commit SHAs.
5. Release records (`v1.0`, `v1.1`) match published GitHub Releases.

---

## 2. CI Register Physical Check (`CWS-CIR-001` v1.0 vs. `main` @ `2b08c2d`)

| Check ID | CI ID | CI Name | Registered Path | Actual State on `main` (`2b08c2d`) | Version / Naming Check | PCA Result |
|---|---|---|---|---|---|---|
| PCA-01 | `CWS-DOC-001` | SCM Plan (SCMP) | `/docs/CWS-SCMP-001_v1.1.md` | Exists (`docs/CWS-SCMP-001_v1.1.md`). Absent from `BL1` tag (`f63ef27`). | Header `v1.1` matches register (`1.1`). | **CONDITIONAL PASS** *(Post-BL1)* |
| PCA-02 | `CWS-DOC-002` | Project README | `/README.md` | Exists (`README.md`). | Register `1.0`; README title uses `Colaba Workspace` and lists unpushed `frontend/mobile/mobile_app/`. | **PASS (Minor discrepancy)** |
| PCA-03 | `CWS-REQ-001` | Software Requirements Spec (SRS) | `/docs/requirements/CWS-REQ-001_SRS.md` | Exists (`docs/requirements/CWS-REQ-001_SRS.md`). Absent from `BL1` tag (`f63ef27`). | Header `Version 1.0` matches register; §8 cites `test_auth.py`, `test_ws.py`, `test_create.py` (missing). | **CONDITIONAL PASS** *(Post-BL1)* |
| PCA-04 | `CWS-DES-001` | UI Mockups and Wireframes | `/docs/ui_mockups/` | Directory exists (`login_mockup.png`, `dashboard_mockup.png`, `workspace_mockup.png`). `modal_mockup.png` (§5.2) missing. Absent from `BL1` tag. | §6 abbreviates filenames (`login.png`, `dash.png`, `modal.png`). | **FAIL** *(Filename & BL1 mismatch)* |
| PCA-05 | `CWS-WEB-001` | Auth Page (Login/Register) | `/frontend/web/src/pages/auth/LoginPage.jsx` | Exists (`LoginPage.jsx` updated in PR #9; `RegisterPage.jsx` exists alongside). | Register `1.0.0` vs `frontend/web/package.json` `0.1.0`. | **CONDITIONAL PASS** *(Version mismatch)* |
| PCA-06 | `CWS-WEB-002` | Service List (Workspace Picker) | `/frontend/web/src/pages/WorkspacePickerPage.jsx` | Exists (updated in PR #9 `feb8e51` for listing, modal creation, switching). | Register `1.0.0` vs `package.json` `0.1.0`. | **CONDITIONAL PASS** *(Version mismatch)* |
| PCA-07 | `CWS-WEB-003` | Core Action View (Create Modal) | `/frontend/web/src/components/ui/Modal.jsx` | Exists and is now imported/rendered by `WorkspacePickerPage.jsx` (PR #9). | Register `1.0.0` vs `package.json` `0.1.0`. | **CONDITIONAL PASS** *(Version mismatch)* |
| PCA-08 | `CWS-WEB-004` | Web App Shell and CSS | `/frontend/web/src/styles/globals.css` | Exists (`frontend/web/src/styles/globals.css`). | Register `1.0.0` vs `package.json` `0.1.0`. | **CONDITIONAL PASS** *(Version mismatch)* |
| PCA-09 | `CWS-SRC-001` | User Auth Microservice | `/services/user_service/` | Exists (`services/user_service/`). | Register `1.0.0`. | **PASS** |
| PCA-10 | `CWS-SRC-002` | Workspace and Tasks Service | `/services/workspace_service/` | Exists (updated in PR #10 `605dff1`). | Register `1.0.0`. | **PASS** |
| PCA-11 | `CWS-DAT-001` | Database Schema and Migrations | `/services/workspace_service/app/migrations/` | Exists (`0001_initial.py`, `__init__.py`). `services/user_service/*/migrations/` omitted from path. | Register `1.0`. | **CONDITIONAL PASS** *(Incomplete scope)* |
| PCA-12 | `CWS-DAT-002` | Initial Database Seed Fixtures | `/docs/data/initial_seed_data.json` | **MISSING** — `docs/data/` does not exist in repository. | Marked `BL1 Approved` despite absence. | **FAIL** *(Missing artifact)* |
| PCA-13 | `CWS-CFG-001` | Docker Compose Setup | `/docker-compose.yml` | Exists (`docker-compose.yml`). | Register `1.0`. | **PASS** |
| PCA-14 | `CWS-CFG-002` | API Gateway (Nginx Config) | `/gateway/nginx.conf` | **Path mismatch** on `main`: actual gateway config is at `gateway/nginx/nginx.conf` + `gateway/conf.d/*.conf` (updated in PR #11). | Unmerged branch `feat/analytics-gateway` had root `gateway/nginx.conf`, not `main`. | **FAIL** *(Path mismatch)* |
| PCA-15 | `CWS-TST-001` | Automated Integration Test Suite | `/tests/` | Exists (`test_bug_condition_exploration.py`, `test_preservation_properties.py`), plus `services/workspace_service/app/tests.py` added in PR #10. | §6 names `test_auth.py`, `test_ws.py`, `test_create.py` (do not exist). | **FAIL** *(Test filename mismatch)* |
| PCA-16 | `CWS-DOC-003` | Change Request Form and Change Log | `/docs/change_control/` | **Exists now** (added in PR #12): `CHANGE-LOG.md`, `CR-001`..`CR-003`. | `CHANGE-LOG.md` header calls itself **`CWS-DOC-004`** instead of **`CWS-DOC-003`**. | **CONDITIONAL PASS** *(ID mismatch)* |
| PCA-17 | `CWS-REL-001` | Baseline 1 (BL1) Record | `/docs/baselines/BL1_Record.md` | **Filename mismatch**: actual file is `docs/baselines/BL1-BASELINE-RECORD.md` (updated in PR #12). | Approval status is `NOT CONFIRMED / WITHHELD` (conflicts with `BL1 Approved`). | **FAIL** *(Filename & status mismatch)* |
| PCA-18 | `CWS-REL-002` | Release Notes (v1.0 / v1.1) | `/releases/` | **MISSING on `main`** (Fikir’s release files are on unmerged branch `origin/feature/srs-cws-req-001` under `docs/releases/`, not `/releases/`). | `Draft` / `BL2` target; path mismatch `/releases/` vs `docs/releases/`. | **PENDING / FAIL** *(Not merged & path mismatch)* |

---

## 3. Cross-Document CI ID & Naming Consistency Check

| Check ID | Artifact / Section | Observed Value | Expected Value (`CWS-CIR-001` v1.0) | PCA Result |
|---|---|---|---|---|
| PCA-19 | `CWS-CIR-001_v1.0.docx` | Not listed in Master CI Register (§4) | Controlled deliverable should have a `CWS-DOC-*` entry | **FAIL** *(Unregistered CI)* |
| PCA-20 | `docs/change_control/CHANGE-LOG.md` | Document ID `CWS-DOC-004` | CI Register assigns `CWS-DOC-003` to `/docs/change_control/` | **FAIL** *(ID mismatch)* |
| PCA-21 | `CHANGE-LOG.md` & `CR-001`–`CR-003` Affected CIs | Uses `CWS-SRC-001` (Workspace Service), `CWS-SRC-002` (React client), `CWS-SRC-005` (WorkspacePickerPage), `CWS-SRC-006` (Modal), `CWS-DB-001` | Register defines `CWS-SRC-001` = User Service, `CWS-SRC-002` = Workspace Service, `CWS-WEB-002` = WorkspacePickerPage, `CWS-WEB-003` = Modal, `CWS-DAT-001` = DB Migrations | **FAIL** *(CI ID collisions across D4 docs)* |
| PCA-22 | `CHANGE-LOG.md` line 13 | States `CR-001`: `PR #9 ... open` | PR #9 was merged in `feb8e51` (`CR-001` file was updated in `c1d1c03`, `CHANGE-LOG.md` was not) | **FAIL** *(Stale status)* |
| PCA-23 | `security-reports/trivy.txt` & `.github/workflows/` | Active files updated on `main` (`a088fc3`) | Neither registered in §4 nor excluded in §1.3 | **FAIL** *(Unscoped controlled files)* |

---

## 4. Baseline & GitHub Release Record Verification

| Check ID | Item | Repository Fact Observed | Expected / Required State | PCA Result |
|---|---|---|---|---|
| PCA-24 | `BL1` Git Tag | Annotated tag `158c6506601dadf2e88929b08af70ab558f327b5` → commit `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` (2026-12-07). Missing SCMP, CIR, SRS, mockups, and change control. | Recorded accurately in `BL1-BASELINE-RECORD.md` (`NOT CONFIRMED / WITHHELD`); team disposition required. | **OPEN FINDING** *(Tracked in BL1-F-01..05)* |
| PCA-25 | `BL2` Git Tag & Record | Lightweight tag `BL2` currently points to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (Dec 7 PR #3). `BL2-BASELINE-RECORD.md` flags this and leaves `Final BL2 tag` & `Final approved commit SHA` as `Pending`. | Move/re-establish `BL2` after `CR-001`–`CR-003` completion & audit verification, with full 40-char SHA recorded. | **PENDING** *(Waiting on CRs & team disposition)* |
| PCA-26 | `v1.0` Git Tag | Lightweight tag `v1.0` points to `f026484e46d28c9daa13144bc5a6741b66929b6b` (PR #2 architecture merge). | Verify against `v1.0-RELEASE-NOTES.md` and GitHub Release `v1.0` once PR is merged. | **PENDING** *(Waiting on Fikir’s PR merge & GitHub Release)* |
| PCA-27 | `v1.1` Git Tag | Lightweight tag `v1.1` currently points to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (Dec 7 PR #3). | Must align with final `BL2` commit and GitHub Release `v1.1` once CRs are closed and release is published. | **PENDING** *(Waiting on BL2 & Fikir’s PR/Release)* |
