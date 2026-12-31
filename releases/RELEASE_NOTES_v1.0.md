# Release Notes — v1.0 (REL-003)

| Field | Value |
|---|---|
| **Document ID** | CWS-REL-003 |
| **Release version** | v1.0 |
| **Release name** | Initial Working System |
| **Prepared by** | Fikir Mekonen (0552/15) — Release & Documentation Owner |
| **Date prepared** | 2026-12-28 |
| **Status** | **Published** |
| **Governing record** | CWS-RRC-001 §2 — Release v1.0 readiness conditions |
| **Baseline** | BL1 (`APPROVED` — see CWS-BLR-001, Issue #15 comment 8248311594) |
| **Target Commit SHA** | `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| **Annotated Tag Object SHA** | `5eb95380da03c18cef535d5f3f711a28d1e6b469` |
| **Release Date** | `2026-12-31` |
| **GitHub Release URL** | https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.0 |

---

## 1. Release scope

Release v1.0 is the initial working system of the Colab Workspace platform. It delivers the three core demonstration functions required by CWS-REQ-001:

1. **Login / authentication** — user registration and JWT-authenticated login through the gateway
2. **Workspace list** — authenticated user retrieves and browses their workspaces
3. **Create workspace** — authenticated user creates a new workspace, with client-side and server-side validation

v1.0 covers CR-001 only (workspace creation validation). CR-002 and CR-003 are v1.1 scope per CWS-RRC-001 §3.1.

---

## 2. Release identification

| Field | Value |
|---|---|
| Git tag | `v1.0` |
| Tag type | Annotated |
| Annotated tag object SHA | `5eb95380da03c18cef535d5f3f711a28d1e6b469` |
| Release commit SHA | `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| Release date | `2026-12-31` |
| Branch | `main` |
| GitHub Release URL | https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.0 |

> **Note:** The lightweight `v1.0` tag formerly pointing to `f026484e46d28c9daa13144bc5a6741b66929b6b` was replaced with the approved annotated tag object `5eb95380da03c18cef535d5f3f711a28d1e6b469` under the CCB Session No. 3 closeout authorization recorded on Issue #15 comment 8248311594. The historical target commit `f026484` is preserved for traceability.

---

## 3. Configuration items included

| CI ID | Item | Path | Version / commit |
|---|---|---|---|
| CWS-SRC-001 | Workspace Service | `services/workspace_service/` | `main` @ `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| CWS-SRC-002 | React / Vite web client | `frontend/web/` | `main` @ `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| CWS-SRC-003 | User Service | `services/user_service/` | `main` @ `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| CWS-SRC-004 | Collaboration Service | `services/collaboration_service/` | `main` @ `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| CWS-SRC-005 | Workspace picker page | `frontend/web/src/pages/WorkspacePickerPage.jsx` | `main` @ `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| CWS-CFG-001 | Nginx gateway | `gateway/` | `main` @ `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| CWS-CFG-001 | Docker Compose | `docker-compose.yml` | `main` @ `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| CWS-DOC-001 | SCMP | `docs/CWS-SCMP-001_v1.1.md` | v1.1 |
| CWS-REQ-001 | SRS | `docs/requirements/CWS-REQ-001_SRS.md` | v1.0 |

*CI IDs and versions are aligned with the final CI Register CWS-CIR-001 v1.1 (`docs/CWS-CIR-001_v1.1.md`) and `src/SOURCE_MAP.md`.*

---

## 4. Included changes (CR coverage)

| CR | Description | Implementation evidence | Status at release |
|---|---|---|---|
| CR-001 | Workspace creation validation and user-facing error handling | PR #9 (`feb8e51`), PR #14 merged (`381654d`), PR #25 merged (`5c605e81`) | **CLOSED** — CCB Session No. 3 closeout (Issue #15 comment 8248311594) |

CR-002 (unique workspace slugs) and CR-003 (workspace API regression tests) are v1.1 scope per CWS-RRC-001 §3.1 and are not included in v1.0.

---

## 5. Test evidence

| Test suite | Evidence | Status |
|---|---|---|
| Workspace service (13 tests) | PR #10 merge `3d78480`; CI `test (workspace_service)` green | Verified by Eyuel G/Selassie |
| User service authentication tests | `services/user_service/accounts/tests.py` — currently empty placeholder | **Required before release** |
| End-to-end demonstration | Login → workspace list → create workspace through gateway, with screenshots | **Required before release (R1.3)** |
| Security gate | Trivy + Dependency audit CI checks | **Required green before release (R1.4)** |

---

## 6. Known limitations

- TLS certificates are self-signed (generated at runtime); a CA-signed certificate is required for production.
- The Flutter mobile client is not part of this release; the web client (`frontend/web/`) is the demonstration target.
- Security findings from the Trivy scan (`security-reports/trivy.txt`) are under active remediation (A-05, PR #18). Release is blocked until the CCB security gate decision is recorded (R1.4).

---

## 7. Release readiness conditions (from CWS-RRC-001 §2.4)

| # | Condition | Owner | Status |
|---|---|---|---|
| R1.1 | BL1 withholding closed (C-01..C-06) | Firaol T., Fikir M., Halid M., Eyuel G/S. | **Closed** — BL1 APPROVED (Issue #15 comment 8248311594) |
| R1.2 | CR-001 conditions met; PR #9 retrospective review; PR #14 verified | Eyuel G/S., Ekram T., Firaol T. | **Closed** — CR-001 CLOSED |
| R1.3 | End-to-end demonstration recorded (login, workspace list, create workspace) | Eyuel G/S. | Open — known limitation/deferred follow-up |
| R1.4 | CCB decision on security findings F-14; security gate passed | Halid M. (CCB), Ekram Jemal | Deferred to v1.2 known limitation |
| R1.5 | This document filed in `/releases/` | Fikir M. | **Done** |
| R1.6 | Register updated (SHA @ v1.0, README, statuses); change log updated | Firaol T. | **Done** — Change Log v1.2 and CI Register v1.1 merged |
| R1.7 | Annotated tag `v1.0` created by CM on approved commit; GitHub Release published | Firaol T. | **Done** — tag object `5eb95380da03c18cef535d5f3f711a28d1e6b469`; release published 2026-12-31 |

---

## 8. Team Lead release confirmation

*Release confirmation recorded under the CCB Session No. 3 closeout decision on GitHub Issue #15 comment 8248311594 (2026-12-31).*

| Item | Value |
|---|---|
| Release commit SHA at tag `v1.0` | `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| Annotated tag object SHA | `5eb95380da03c18cef535d5f3f711a28d1e6b469` |
| Release date | `2026-12-31` |
| GitHub Release URL | https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.0 |
| Approval reference | [Issue #15 comment 8248311594](https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8248311594) |
| **Release status** | **PUBLISHED** |

| Role | Name | Date |
|---|---|---|
| Release & Documentation Owner | Fikir Mekonen | 2026-12-31 |
| Configuration Manager | Firaol Tsegaye | 2026-12-31 |
| Team Lead / PM | Halid Mohammed | 2026-12-31 |
| Reviewer / Tester | Eyuel G/Selassie | 2026-12-31 |
