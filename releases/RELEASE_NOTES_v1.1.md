# Release Notes — v1.1 (REL-004)

| Field | Value |
|---|---|
| **Document ID** | CWS-REL-004 |
| **Release version** | v1.1 |
| **Release name** | CR-001 / CR-002 / CR-003 Integration Release |
| **Prepared by** | Fikir Mekonen (0552/15) — Release & Documentation Owner |
| **Date prepared** | 2026-12-28 |
| **Status** | **Published** |
| **Governing record** | CWS-RRC-001 §3 — Release v1.1 readiness conditions |
| **Baseline** | BL2 (`APPROVED` — see CWS-BLR-002, Issue #15 comment 8248311594) |
| **Target Commit SHA** | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` |
| **Annotated Tag Object SHA** | `c788a4c6772624793c2c6516d669929f25754c6e` |
| **Release Date** | `2026-12-31` |
| **GitHub Release URL** | https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.1 |

---

## 1. Release scope

Release v1.1 is the post-CR integration release. It extends v1.0 with the verified implementation of CR-001, CR-002, and CR-003, and is built on the approved BL2 baseline.

Planned improvements over v1.0:

- **CR-001** — workspace creation validation: client-side and server-side input validation, user-facing error messages, toast notifications, and improved loading/error states in the workspace picker
- **CR-002** — unique workspace slug generation: automatic slug generation on workspace creation and collision handling. The `slug` column and index already exist in `0001_initial.py`; CR-002 adds the application-layer generation logic only — no new database migration is introduced by PR #18
- **CR-003** — workspace API regression tests: full test coverage for workspace listing, creation, and member management; authentication and profile tests (CR-003 E1) — real `user_service` authentication and profile tests (18 test methods) merged on `main` via **PR #24** (`04d19f97`)

---

## 2. Release identification

| Field | Value |
|---|---|
| Git tag | `v1.1` |
| Tag type | Annotated |
| Annotated tag object SHA | `c788a4c6772624793c2c6516d669929f25754c6e` |
| Release commit SHA | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` |
| Release date | `2026-12-31` |
| Branch | `main` |
| GitHub Release URL | https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.1 |

> **Note:** The lightweight `v1.1` tag formerly pointing to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` was replaced with the approved annotated tag object `c788a4c6772624793c2c6516d669929f25754c6e` under the CCB Session No. 3 closeout authorization recorded on Issue #15 comment 8248311594. The historical target commit `492f5f4` is preserved for traceability.

---

## 3. Configuration items included

All CIs from v1.0, plus the following changes:

| CI ID | Item | Change | Implementation evidence |
|---|---|---|---|
| CWS-SRC-005 | Workspace picker page | CR-001: loading/empty/error states, create-workspace modal wired | PR #9 (`feb8e51`), PR #14 merged (`381654d`), PR #25 merged (`5c605e81`) |
| CWS-SRC-002 | React / Vite web client | CR-001: login validation, toast errors, gateway/auth routing and CRA cleanup | PR #14 merged (`381654d`), PR #25 merged (`5c605e81`) |
| CWS-SRC-001 | Workspace Service | CR-002: slug generation logic and collision handling | PR #18 (reopened, deferred to v1.2 — not merged) |
| CWS-TST-001 | Automated tests | CR-003: workspace and authentication regression tests | PR #10 (`3d78480`), PR #14 merged (`381654d`), PR #22 merged (`01bbef62`), PR #24 merged (`04d19f97` — 18 `user_service` test methods), PR #25 merged (`5c605e81`) |

Note: No new database migration is introduced by CR-002. The `slug` column (`SlugField`, `unique=True`) and its index are already present in `services/workspace_service/app/migrations/0001_initial.py`. CR-002 unique slug race/`PATCH` rename work remains deferred to v1.2 (PR #18).

---

## 4. CR closure status

| CR | Description | Required for v1.1 | Status |
|---|---|---|---|
| CR-001 | Workspace creation validation | Yes | **CLOSED** — PR #14 merged (`381654d`), PR #25 merged (`5c605e81`); CCB Session No. 3 closeout (Issue #15 comment 8248311594) |
| CR-002 | Unique workspace slug generation | Yes | **DEFERRED (v1.2 Known Limitation)** — PR #18 reopened and updated, not approved/merged; unique slug race/`PATCH` rename deferred to v1.2 |
| CR-003 | Workspace API regression tests | Yes | **CLOSED** — real `user_service` authentication and profile tests (18 test methods) merged on `main` via **PR #24** (`04d19f97`), plus workspace/frontend tests; CCB Session No. 3 closeout (Issue #15 comment 8248311594) |

---

## 5. Known Limitations (Deferred to v1.2)

- **PR #18 — CR-002 unique slug race/`PATCH` rename handling:** unique workspace slug generation, race/`IntegrityError` handling, and `PATCH` workspace rename behaviour remain unmerged in PR #18 and are deferred to v1.2.
- **Tracked `gateway/certs/privkey.pem`:** the private key is currently tracked in the repository alongside `gateway/certs/fullchain.pem`; secrets and keys are excluded from configuration control and disposition remains pending.
- **8 failing SAST/Trivy checks (`PyJWT`/dependency updates):** `Dependency audit` and seven `Trivy image scan` checks fail on `main`; the tracked Trivy report records 52 findings (45 HIGH, 7 CRITICAL). PyJWT/dependency and image updates remain unmerged with PR #18 and are deferred to v1.2. No security waiver is recorded.

Additional release limitations:
- TLS certificates are self-signed (generated at runtime); a CA-signed certificate is required for production.
- The Flutter mobile client is not part of this release; the web client (`frontend/web/`) is the demonstration target.

---

## 6. Release readiness conditions

| # | Condition | Owner | Status |
|---|---|---|---|
| BL2.1 | BL2 approved (G1–G10 all met) | Firaol T., Halid M. | **Closed** — BL2 APPROVED (Issue #15 comment 8248311594) |
| BL2.2 | CR-001 closed: PR #14 verified, retrospective review complete | Eyuel G/S., Ekram T. | **Closed** — CR-001 CLOSED |
| BL2.3 | CR-002 closed: PR #18 merged, slug generation verified | Ekram Jemal | **Deferred to v1.2** — known limitation |
| BL2.4 | CR-003 closed: auth tests added and passing (E1) | Eyuel G/S. | **Closed** — PR #24 (`04d19f97`), 18 test methods |
| BL2.5 | v1.0 published (prerequisite) | Fikir M., Firaol T. | **Done** — v1.0 published 2026-12-31 |
| BL2.6 | PCA and FCA complete; all findings closed or accepted | Eyuel G/S. | Deferred findings documented in Known Limitations |
| BL2.7 | This document updated with actual SHA, evidence, and known issues | Fikir M. | **Done** |
| BL2.8 | Annotated tag `v1.1` created by CM on the BL2 commit; GitHub Release published | Firaol T. | **Done** — tag object `c788a4c6772624793c2c6516d669929f25754c6e`; release published 2026-12-31 |

---

## 7. Team Lead release confirmation

*Release confirmation recorded under the CCB Session No. 3 closeout decision on GitHub Issue #15 comment 8248311594 (2026-12-31).*

| Item | Value |
|---|---|
| BL2 approval reference and commit SHA | [Issue #15 comment 8248311594](https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8248311594) / `97ffb8c85276f77fefabcea29eefeea0f2a08f67` |
| Annotated tag object SHA | `c788a4c6772624793c2c6516d669929f25754c6e` |
| Release date | `2026-12-31` |
| GitHub Release URL | https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.1 |
| CRs closed (CR-001, CR-002, CR-003) | CR-001 CLOSED; CR-002 DEFERRED to v1.2; CR-003 CLOSED |
| **Release status** | **PUBLISHED** |

| Role | Name | Date |
|---|---|---|
| Release & Documentation Owner | Fikir Mekonen | 2026-12-31 |
| Configuration Manager | Firaol Tsegaye | 2026-12-31 |
| Team Lead / PM | Halid Mohammed | 2026-12-31 |
| Reviewer / Tester | Eyuel G/Selassie | 2026-12-31 |
