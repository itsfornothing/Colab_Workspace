# Release Notes — v1.1 (REL-004)

| Field | Value |
|---|---|
| **Document ID** | CWS-REL-004 |
| **Release version** | v1.1 |
| **Release name** | CR-001 / CR-002 / CR-003 Integration Release |
| **Prepared by** | Fikir Mekonen (0552/15) — Release & Documentation Owner |
| **Date prepared** | 2026-12-28 |
| **Status** | Draft — blocked; full review deferred until BL2 is approved (CWS-RRC-001 §3.3) |
| **Governing record** | CWS-RRC-001 §3 — Release v1.1 readiness conditions |
| **Baseline** | BL2 (prerequisite — not yet approved; Gate Review No. 2 scheduled 29 Dec 2026) |

---

## 1. Release scope

Release v1.1 is the post-CR integration release. It extends v1.0 with the verified implementation of CR-001, CR-002, and CR-003, and is built on the approved BL2 baseline.

Planned improvements over v1.0:

- **CR-001** — workspace creation validation: client-side and server-side input validation, user-facing error messages, toast notifications, and improved loading/error states in the workspace picker
- **CR-002** — unique workspace slug generation: automatic slug generation on workspace creation and collision handling. The `slug` column and index already exist in `0001_initial.py`; CR-002 adds the application-layer generation logic only — no new database migration is introduced by PR #18
- **CR-003** — workspace API regression tests: full test coverage for workspace listing, creation, and member management; authentication service tests (CR-003 E1)

---

## 2. Release identification

| Field | Value |
|---|---|
| Git tag | `v1.1` |
| Tag type | Annotated (to be created by CM on the BL2-approved commit) |
| Release commit SHA | *To be recorded after BL2 Gate Review No. 2 passes* |
| Branch | `main` |
| GitHub Release URL | *To be published after BL2 approval and Team Lead sign-off* |

> **Note:** The lightweight tag `v1.1` currently pointing to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` is not the approved release tag. It is pending CCB disposition under Paper 3 of CWS-CCB-002 (deferred — no decision recorded). Per the agreed release process (CWS-RRC-001 §1), an annotated tag will be created by the Configuration Manager on the BL2-approved commit only.

---

## 3. Configuration items included

All CIs from v1.0, plus the following changes:

| CI ID | Item | Change | Implementation evidence |
|---|---|---|---|
| CWS-SRC-005 | Workspace picker page | CR-001: loading/empty/error states, create-workspace modal wired | PR #9 (`feb8e51`), PR #14 merged (`381654d`) |
| CWS-SRC-002 | React / Vite web client | CR-001: login validation, toast errors | PR #14 merged (`381654d`) |
| CWS-SRC-001 | Workspace Service | CR-002: slug generation logic and collision handling | PR #18 (pending merge) |
| CWS-TST-001 | Automated tests | CR-003: workspace and authentication regression tests | PR #10 (`3d78480`), PR #14 merged (`381654d`), auth tests pending (E1) |

Note: No new database migration is introduced by CR-002. The `slug` column (`SlugField`, `unique=True`) and its index are already present in `services/workspace_service/app/migrations/0001_initial.py`.

---

## 4. CR closure status

| CR | Description | Required for v1.1 | Status |
|---|---|---|---|
| CR-001 | Workspace creation validation | Yes | Open — PR #14 merged (`381654d`); post-merge verification pending |
| CR-002 | Unique workspace slug generation | Yes | Open — implementation in PR #18, awaiting merge |
| CR-003 | Workspace API regression tests | Yes | Open — partial (workspace tests merged); auth tests required (CR-003 E1) |

---

## 5. Known limitations (anticipated at time of draft)

- Authentication service tests (CR-003 E1) are required before v1.1 can be released; `services/user_service/accounts/tests.py` is currently an empty placeholder.
- BL2 gate criteria (G1–G10, CWS-BLR-002) must all be met before the release tag is created.
- Security findings (F-14) must be resolved and the CCB decision recorded before v1.1 is published.
- This document will be updated with the actual release commit SHA, demonstration evidence, and audit findings at the time of BL2 Gate Review No. 2.

---

## 6. Release readiness conditions

| # | Condition | Owner | Status |
|---|---|---|---|
| BL2.1 | BL2 approved (G1–G10 all met) | Firaol T., Halid M. | **Blocked** — Gate Review No. 2 on 29 Dec 2026 |
| BL2.2 | CR-001 closed: PR #14 verified, retrospective review complete | Eyuel G/S., Ekram T. | Open — PR #14 merged `381654d`; verification pending |
| BL2.3 | CR-002 closed: PR #18 merged, slug generation verified | Ekram Jemal | Open |
| BL2.4 | CR-003 closed: auth tests added and passing (E1) | Eyuel G/S. | Open |
| BL2.5 | v1.0 published (prerequisite) | Fikir M., Firaol T. | Open |
| BL2.6 | PCA and FCA complete; all findings closed or accepted | Eyuel G/S. | Open |
| BL2.7 | This document updated with actual SHA, evidence, and known issues | Fikir M. | In progress |
| BL2.8 | Annotated tag `v1.1` created by CM on the BL2 commit; GitHub Release published | Firaol T. | Open |

---

## 7. Team Lead release confirmation

*To be completed after BL2 Gate Review No. 2 and all conditions above are closed.*

| Item | Value |
|---|---|
| BL2 approval reference and commit SHA | |
| Demonstration evidence reference | |
| CRs closed (CR-001, CR-002, CR-003) | |
| **Release status** | ☐ APPROVED ☐ Not ready |

| Role | Name | Date |
|---|---|---|
| Release & Documentation Owner | Fikir Mekonen | |
| Configuration Manager | Firaol Tsegaye | |
| Team Lead / PM | Halid Mohammed | |
| Reviewer / Tester | Eyuel G/Selassie | |
