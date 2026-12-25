# Configuration Audit Report (Deliverable 7)

**Document ID:** CWS-AUD-001 (Draft / Pre-Closure Edition)  
**Project:** Colab Workspace – Collaborative Platform Built on Microservices  
**Course / Assignment:** SWEG5103 Software Configuration Management – Deliverable 7  
**Auditor (Reviewer / Test Engineer):** Eyuel G/Selassie (ID: 0510/15)  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Governing SCMP:** `docs/CWS-SCMP-001_v1.1.md`  
**Audited Commit (`main`):** `2b08c2d`  
**Audit Date:** December 25, 2026  
**Audit Conclusion:** **HOLD / CONDITIONAL — Corrective Actions Required Prior to BL2 & v1.1 Release Closure**

---

## 1. Executive Summary

This report summarizes the Physical Configuration Audit (PCA) and Functional Configuration Audit (FCA) performed on **Colab Workspace** against the governing SCMP (`CWS-SCMP-001` v1.1), CI Register (`CWS-CIR-001` v1.0), Software Requirements Specification (`CWS-REQ-001` v1.0), Change Requests (`CR-001`–`CR-003`), and Baseline Records (`BL1`, `BL2`).

### Audit Evidence Package
1. **PCA Checklist & Results:** `docs/audit/PCA_Checklist.md` (`CWS-AUD-PCA-001`)
2. **FCA Checklist & Results:** `docs/audit/FCA_Checklist.md` (`CWS-AUD-FCA-001`)
3. **Audit Findings & Corrective Actions:** `docs/audit/Audit_Findings_Table.md` (`CWS-AUD-FND-001`)
4. **Prior D2 CI Verification Baseline:** `docs/ci_verification_report.md` (`CWS-VER-001`)
5. **Functional Testing Screenshots:** *Pending live Docker/browser run (`docs/audit/screenshots/`)*

---

## 2. Physical Configuration Audit (PCA) Summary

*Reference: `docs/audit/PCA_Checklist.md` (Checks `PCA-01` to `PCA-27`)*

- **Verified Improvements Since D2:** `docs/change_control/` (`CHANGE-LOG.md`, `CR-001`, `CR-002`, `CR-003`) and `docs/baselines/BL2-BASELINE-RECORD.md` are now present on `main` (`PR #12`), and `WorkspacePickerPage.jsx` now imports and uses `Modal.jsx` (`PR #9`).
- **Remaining Physical Gaps:**
  - **Baseline Tag Drift (`AUD-001`, `AUD-002`):** `BL1` (`f63ef279...`) lacks core D2 documentation; `BL2` and `v1.1` lightweight tags currently point to `492f5f42...` (PR #3, Dec 7) rather than the post-CR `BL2` candidate commit.
  - **Missing / Unmerged Deliverables (`AUD-006`, `AUD-008`):** `docs/data/initial_seed_data.json` (`CWS-DAT-002`) does not exist; release notes (`docs/releases/*`) remain on unmerged branch `origin/feature/srs-cws-req-001` (`90d4287`), and no GitHub Releases are verified on `main` yet.
  - **CI ID & Path Mismatches (`AUD-007`, `AUD-009`, `AUD-012`):** `CHANGE-LOG.md` uses `CWS-DOC-004`, `CWS-SRC-005`, `CWS-SRC-006`, and `CWS-DB-001` instead of the CI Register IDs (`CWS-DOC-003`, `CWS-WEB-002`, `CWS-WEB-003`, `CWS-DAT-001`); `CWS-CFG-002`, `CWS-REL-001`, `CWS-DES-001`, and `CWS-TST-001` paths/filenames in `CWS-CIR-001` do not match the repository; `package.json` (`0.1.0`) differs from `CWS-WEB-*` (`1.0.0`).

---

## 3. Functional Configuration Audit (FCA) Summary

*Reference: `docs/audit/FCA_Checklist.md`*

- **Root Static Tests (`tests/`):** `2 / 2` passed in `test_bug_condition_exploration.py` and `11 / 11` passed in `test_preservation_properties.py` when run directly in Python 3.14 on Dec 25, 2026 (covering `update-ip.sh` and `collaboration_service` only).
- **Workspace Service Backend (`PR #10` / `605dff1`):**
  - Static review confirms hardened input validation on `create_workspace`, UUID/membership checks on `switch_workspace`, multi-member cache invalidation, `WorkspaceSerializer` / `MembershipSerializer` remote `user_id` fixes, and 13 new test methods in `services/workspace_service/app/tests.py`.
  - **Runtime execution verified (`CR-003`):** All **13 / 13 tests PASS** (`0.182s`) inside `python:3.13-slim` using `workspace_service.test_settings`. Service-to-service E2E calls (`user_service` + `workspace_service` + Postgres 16 + Redis 7) also succeeded (`register` `201`, `login` `200`, `list` `200`, `create` `201`, `switch` `200`).
  - **Open CR, gateway & SRS gaps (`AUD-003`, `AUD-010`, `AUD-015`):** `CR-002` (unique slug generation in `create_workspace_service()`) is not implemented (`slug: None` confirmed live); `WorkspaceSerializer` omits `role` (`FR-WS-002`); `services/user_service/` test files remain empty (`0` tests); and the real nginx gateway (`gateway/conf.d/api.conf` `location = /auth`) returns **HTTP `500`** on protected routes due to `Host: auth_service` failing Django `DisallowedHost`.
- **Web Frontend (`PR #9` / `feb8e51`):**
  - **Jest suite:** **15 / 15 suites, 319 / 319 tests PASS** (`49.71s`), covering WebRTC/calls only (`0` tests for `LoginPage.jsx` or `WorkspacePickerPage.jsx`).
  - **Live UI blocked on boot (`AUD-014`):** Navigating to `http://localhost:5173/login` fails with a Vite HTTP `500` error overlay (`docs/audit/screenshots/fca_vite_boot_blocker.png`) because leftover CRA `src/App.js` shadows `src/App.jsx` and `src/hooks/useAuth.js` contains JSX in a `.js` file.
  - **React Query v5 bugs (`AUD-004`):** `WorkspacePickerPage.jsx` also uses removed React Query v4 APIs (`invalidateQueries(['workspaces'])`, `mutation.isLoading` instead of `isPending`) and untrimmed vs. trimmed name length validation (`2..100` vs. `1..255`).
- **Security Posture (`security-reports/trivy.txt` @ `a088fc3`):**
  - **52 total vulnerabilities** (**7 CRITICAL**, **45 HIGH**) across 7 images, including `PyJWT 2.13.0` (`CVE-2026-102268` CRITICAL) in `user_service` and `Django 5.2.17` (`CVE-2026-132092` CRITICAL) across all 6 backend services (`AUD-011`).

---

## 4. Findings Summary & Closure Gate

| Severity | Open | Closed / Superseded | Key Blocking IDs |
|---|---|---|---|
| **Critical** | 7 | 0 | `AUD-001`, `AUD-002`, `AUD-003`, `AUD-004`, `AUD-005`, `AUD-014`, `AUD-015` |
| **Major** | 7 | 0 | `AUD-006`, `AUD-007`, `AUD-008`, `AUD-009`, `AUD-010`, `AUD-011`, `AUD-016` |
| **Minor** | 1 | 0 | `AUD-012` |
| **Resolved Pre-BL2** | 0 | 1 | `AUD-013` |

### Required Gates Before Final Audit Approval
1. **Halid & Firaol:** Record CCB disposition for `BL1`, record formal CCB approvals for `CR-001`–`CR-003`, and reconcile CI IDs in `CHANGE-LOG.md` & `CWS-CIR-001`.
2. **Ekram Jemal:** Implement unique slug generation + tests (`CR-002`), fix `gateway/conf.d/api.conf` `location = /auth` (`Host` header `500` bug, `AUD-015`), address `initial_seed_data.json` (`CWS-DAT-002`), and resolve or obtain CCB waiver for Trivy `CRITICAL` CVEs.
3. **Ekram Tofik:** Resolve Vite boot blockers (`App.js` shadowing `App.jsx`, JSX in `useAuth.js`, port/API URL config — `AUD-014`) and fix React Query v5 calls (`isPending`, `{ queryKey: ['workspaces'] }`) & validation alignment in `WorkspacePickerPage.jsx` (`CR-001` / `AUD-004`).
4. **Fikir:** Reconcile & merge release documentation (`v1.0`, `v1.1`) and publish GitHub Releases after `BL2` verification.
5. **Eyuel (Re-Audit):** Re-run live end-to-end UI tests via the gateway once `AUD-014` and `AUD-015` are fixed, capture passing screenshots in `docs/audit/screenshots/`, verify `AUD-001`–`AUD-016` closure, and issue the **Final Approved Audit Conclusion**.

---

## 5. Preliminary Audit Sign-Off

| Role | Name | Status | Date |
|---|---|---|---|
| Reviewer / Test Engineer (Auditor) | Eyuel G/Selassie (0510/15) | Preliminary audit submitted (`HOLD` pending corrective actions) | 2026-12-25 |
| Team Lead / Project Manager | Halid Mohammed (0616/15) | Pending finding assignment & follow-up | — |
| Configuration Manager | Firaol Tsegaye (0561/15) | Pending baseline/CR reconciliation | — |
