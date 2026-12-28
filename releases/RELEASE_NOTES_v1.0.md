# Release Notes — v1.0 (REL-003)

| Field | Value |
|---|---|
| **Document ID** | CWS-REL-003 |
| **Release version** | v1.0 |
| **Release name** | Initial Working System |
| **Prepared by** | Fikir Mekonen (0552/15) — Release & Documentation Owner |
| **Date prepared** | 2026-12-28 |
| **Status** | Draft — pending R1.1–R1.7 closure and Team Lead confirmation |
| **Governing record** | CWS-RRC-001 §2 — Release v1.0 readiness conditions |
| **Baseline** | BL1 (prerequisite — approval pending; see CWS-BLR-001) |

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
| Tag type | Annotated (to be created by CM on the approved commit) |
| Release commit SHA | *To be recorded on Team Lead confirmation of R1.3* |
| Branch | `main` |
| GitHub Release URL | *To be published after tag and Team Lead sign-off* |

> **Note:** The lightweight tag `v1.0` currently pointing to `f026484e46d28c9daa13144bc5a6741b66929b6b` is not the approved release tag. It is pending CCB disposition under Paper 3 of CWS-CCB-002 (deferred — no decision recorded). Per the agreed release process (CWS-RRC-001 §1), an annotated tag will be created by the Configuration Manager on the CCB-approved commit only.

---

## 3. Configuration items included

| CI ID | Item | Path | Version / commit |
|---|---|---|---|
| CWS-SRC-001 | Workspace Service | `services/workspace_service/` | `main` @ *release SHA* |
| CWS-SRC-002 | React / Vite web client | `frontend/web/` | `main` @ *release SHA* |
| CWS-SRC-003 | User Service | `services/user_service/` | `main` @ *release SHA* |
| CWS-SRC-004 | Collaboration Service | `services/collaboration_service/` | `main` @ *release SHA* |
| CWS-SRC-005 | Workspace picker page | `frontend/web/src/pages/WorkspacePickerPage.jsx` | `main` @ *release SHA* |
| CWS-INF-001 | Nginx gateway | `gateway/` | `main` @ *release SHA* |
| CWS-INF-002 | Docker Compose | `docker-compose.yml` | `main` @ *release SHA* |
| CWS-DOC-001 | SCMP | `docs/CWS-SCMP-001_v1.1.md` | v1.1 |
| CWS-REQ-001 | SRS | `docs/requirements/CWS-REQ-001_SRS.md` | v1.0 |

*CI IDs and versions to be reconciled with the final CI Register (CWS-CIR-001) at sign-off.*

---

## 4. Included changes (CR coverage)

| CR | Description | Implementation evidence | Status at release |
|---|---|---|---|
| CR-001 | Workspace creation validation and user-facing error handling | PR #9 (`feb8e51`), PR #14 merged (`381654d`), verification pending | To be confirmed closed before R1.2 |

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
| R1.1 | BL1 withholding closed (C-01..C-06) | Firaol T., Fikir M., Halid M., Eyuel G/S. | Open |
| R1.2 | CR-001 conditions met; PR #9 retrospective review; PR #14 verified | Eyuel G/S., Ekram T., Firaol T. | Open — PR #14 merged `381654d`; verification pending |
| R1.3 | End-to-end demonstration recorded (login, workspace list, create workspace) | Eyuel G/S. | Open |
| R1.4 | CCB decision on security findings F-14; security gate passed | Halid M. (CCB), Ekram Jemal | Open |
| R1.5 | This document filed in `/releases/` | Fikir M. | **Done** |
| R1.6 | Register updated (SHA @ v1.0, README, statuses); change log updated | Firaol T. | Open |
| R1.7 | Annotated tag `v1.0` created by CM on approved commit; GitHub Release published | Firaol T. | Open |

---

## 8. Team Lead release confirmation

*To be completed when R1.1–R1.7 are closed.*

| Item | Value |
|---|---|
| Release commit SHA at tag `v1.0` | |
| Demonstration evidence reference | |
| Security decision reference (F-14) | |
| **Release status** | ☐ APPROVED ☐ Not ready |

| Role | Name | Date |
|---|---|---|
| Release & Documentation Owner | Fikir Mekonen | |
| Configuration Manager | Firaol Tsegaye | |
| Team Lead / PM | Halid Mohammed | |
| Reviewer / Tester | Eyuel G/Selassie | |
