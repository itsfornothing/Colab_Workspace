# CWS-RRC-001 — Release Readiness Review and Confirmation (v1.0 and v1.1)

| Document control | |
|---|---|
| **Document title** | Release Readiness Review and Confirmation – Release v1.0 and Release v1.1 |
| **Document ID / version** | CWS-RRC-001, version 1.0 |
| **Deliverable** | Deliverable 6 – Release Management (Team Lead readiness confirmation) |
| **Prepared by** | Halid Mohammed (0616/15), Team Lead / Project Manager |
| **Date of review** | 21 December 2026 |
| **Governing SCMP** | CWS-SCMP-001 v1.1 – Section 6 (Baseline Management), Section 7 (Status Accounting) |
| **Planned releases** | **v1.0** – initial working system (after BL1) · **v1.1** – after CR-001 to CR-003 are implemented and verified (after BL2) |
| **Related records** | CWS-CIR-001 v1.0 §7.2, CWS-REL-003, CWS-REL-004, CWS-BLR-001, CWS-BLR-002, CWS-CCB-001, CWS-AUD-001 |
| **Decision** | **v1.0: NOT READY – release not approved** · **v1.1: NOT READY – blocked by BL2** |

---

## 1. Purpose and agreed release process

This record documents the Team Lead's coordination of the release readiness reviews for v1.0 and v1.1, checks that each planned release corresponds to **actual project functionality**, and confirms that the release process follows the **agreed project configuration**.

**Agreed release process** (CWS-CIR-001 §3.3, §7.2; SCMP §6):

1. The release is cut from a reviewed commit on `main` that belongs to an **approved baseline** (v1.0 after BL1; v1.1 after BL2).
2. Each release has **release notes** (REL-003 for v1.0, REL-004 for v1.1) stating the scope, the CIs included, the full commit SHA, the test evidence and the known issues.
3. Each release is identified by an **annotated Git tag** (`v1.0`, `v1.1`) created by the Configuration Manager on the approved commit. v1.0 is published on GitHub Releases after BL1; v1.1 is released from the BL2 commit (the `BL2` and `v1.1` tags may point to the same commit).
4. The **release content must match demonstrated functionality** – login, workspace list and create workspace – and the CI Register (versions recorded as "SHA @ v1.0" for code CIs).
5. A published tag is **never moved or reused**. The release is confirmed by the Team Lead only after the readiness conditions are met.

## 2. Release v1.0 readiness review

### 2.1 Planned content

- Initial working system: **login / authentication**, **workspace list**, **create workspace** (CWS-CIR-001 §7.2).
- Release notes **REL-003** (`releases/RELEASE_NOTES_v1.0.md`) recording the commit SHA at tag `v1.0`.
- Tag `v1.0` on the approved commit after BL1; GitHub Release published.

### 2.2 Release content versus actual project functionality

| Function | Required evidence (REQ-001) | State on `main` (code unchanged at `daf553f` / `b9f6fa5`) | State in PR #9 (open, `9a814d1`) | Verdict |
|---|---|---|---|---|
| **1. Login / authentication** | User Service login endpoint + login page; working credentials path; error handling | `services/user_service/` and `frontend/web/src/pages/auth/LoginPage.jsx` exist; Django CI `test (user_service)` passes; no automated authentication tests (test files are empty boilerplate per CWS-VER-001) | Adds email/password presence checks, email format check, toast and API error handling | **PARTIAL** – code present; improved validation unmerged; no test evidence |
| **2. Workspace list** | Workspace Service list endpoint + workspace picker page; loading/empty/error states | `frontend/web/src/pages/WorkspacePickerPage.jsx` lists workspaces via `/api/workspaces/list/`; PR #10 (merged) hardened listing, cache invalidation and added list tests | Adds loading, empty and error states; calls `/api/workspaces/switch/` on selection | **PARTIAL** – basic list present and backend tested; improved states and switching unmerged |
| **3. Create workspace (core action)** | Create-workspace modal wired in the picker page + Workspace Service create endpoint; validation; persistence (FR-CREATE-001 to FR-CREATE-012) | **Not functional on `main`:** the "Create new workspace" button is not wired to `Modal.jsx` (CWS-VER-001 §5 item 4; confirmed on `main`). Backend `POST /api/workspaces/` exists and PR #10 (merged) hardened validation and added tests | Wires `Modal.jsx`, adds the create form, client-side validation (required, 2–100 characters), API error display, list refresh and auto-switch | **NOT COMPLETE** – the core action only becomes demonstrable from the web client once PR #9 is merged |

**Finding:** the release content does **not yet correspond to the promised v1.0 functionality**. Two of the three functions are present only in basic form, and the core action (create workspace) is not available in the web client on `main`.

### 2.3 Release artifacts and configuration checks

| Check | Required | Status at 21 Dec 2026 | Verdict |
|---|---|---|---|
| BL1 approved (prerequisite for v1.0) | BL1 tag containing all BL1 CIs; signed BL1 Record | Approval withheld (CWS-BLR-001); tag `BL1` at `f63ef27` lacks 4 of 8 BL1 CIs | **FAIL** |
| Release notes REL-003 | `releases/RELEASE_NOTES_v1.0.md` with scope, CIs, commit SHA, test evidence, known issues | File and `/releases/` folder do not exist | **FAIL** |
| Tag `v1.0` | Annotated tag created by the CM on the approved commit | Not created (only tag in the repository: `BL1`) | **FAIL** |
| GitHub Release | Published release referencing the release notes | 0 releases on GitHub | **FAIL** |
| Register version entries | Code CIs recorded as "SHA @ v1.0"; statuses updated | Not filled; revised register not committed | **FAIL** |
| README v1.0 | Getting-started steps valid for the release; version/status current | Present, but not updated for a release; titled "Colaba Workspace" and clone URL points to `Colaba_Workspace` | **FAIL** |
| Peer-reviewed release commit | Every merged PR reviewed by a non-author (SCMP §4) | 0 human approving reviews on PRs #3–#10; PR #9 still open | **FAIL** |
| Automated tests | Regression tests for the three core functions pass in CI | Django CI green on `main` and PR #9; 13 workspace-service tests merged; no auth, frontend or root-level core-function tests | **PARTIAL** |
| Security gate | No unresolved release-blocking vulnerability, or a CCB-approved exception | SAST failing on PR #9, PR #10 and `main`; Trivy report (21 Dec, `b9f6fa5`): 52 findings (45 HIGH, 7 CRITICAL); `Django 5.2.17` CRITICAL in six services and `PyJWT==2.13.0` CRITICAL in `user_service` | **FAIL** |
| Demonstration evidence | Recorded evidence that login, workspace list and create workspace work end-to-end | Not recorded | **FAIL** |

### 2.4 Decision

**Release v1.0 is NOT APPROVED – the release is not ready.**

**Justification.** Releasing v1.0 now would publish a version whose core action (create workspace) is not wired in the web client, without release notes, without a release tag, on top of an unapproved BL1, and with a critical authentication vulnerability open in the User Service. The release content would not correspond to the actual functionality.

**Conditions to release v1.0**

| # | Condition | Owner | Target |
|---|---|---|---|
| R1.1 | Close BL1 withholding (CWS-BLR-001 conditions C-01 to C-06) | Firaol T., Fikir M., Halid M., Eyuel G/S. | 25 Dec 2026 |
| R1.2 | CR-001 conditions C1–C4 met; PR #9 peer-reviewed, verified and merged; PR #9's documentation/scripts given a CM disposition | Eyuel G/S., Ekram T., Firaol T. | 24 Dec 2026 |
| R1.3 | End-to-end demonstration of login, workspace list and create workspace on the release candidate commit, recorded with date, commit SHA, tester and result (screenshots or test log) | Eyuel G/S. | 25 Dec 2026 |
| R1.4 | CCB decision on security findings F-14 (remediate or documented risk acceptance); no critical finding left undecided | Halid M. (CCB), Ekram Jemal | Before tag `v1.0` |
| R1.5 | REL-003 Release Notes v1.0 created in `/releases/` with scope, CIs, commit SHA, test evidence, known issues | Fikir M. | 26 Dec 2026 |
| R1.6 | Register updated: code CIs "SHA @ v1.0", README v1.0, statuses; change log updated | Firaol T. | 26 Dec 2026 |
| R1.7 | Tag `v1.0` created by the CM on the approved commit and GitHub Release published with the release notes | Firaol T. | 26–27 Dec 2026 |

### 2.5 Re-review and confirmation (v1.0)

To be completed when conditions R1.1–R1.7 are closed.

| Item | Value |
|---|---|
| Release commit SHA at tag `v1.0` | ____________________________________ |
| REL-003 release notes file and version | ____________________________________ |
| Demonstration evidence reference | ____________________________________ |
| Security decision reference (F-14) | ____________________________________ |
| **Team Lead release readiness confirmation** | ☐ **v1.0 READY – release approved** ☐ Not ready |

| Role | Name | Signature | Date |
|---|---|---|---|
| Team Lead / PM (confirmation) | Halid Mohammed | | |
| Configuration Manager | Firaol Tsegaye | | |
| Release / Documentation Owner | Fikir Mekonen | | |
| Reviewer / Tester | Eyuel G/Selassie | | |

## 3. Release v1.1 readiness review

### 3.1 Planned content

- Release made **after** CR-001, CR-002 and CR-003 are implemented, tested and integrated (CWS-CIR-001 §7.2).
- Release notes **REL-004** (`releases/RELEASE_NOTES_v1.1.md`) with the commit SHA.
- Tag `v1.1` on the BL2 commit (same commit as `BL2`); GitHub Release published.

### 3.2 Prerequisite status (21 December 2026)

| Prerequisite | Status | Verdict |
|---|---|---|
| BL2 approved (CWS-BLR-002 gate G1–G10) | 0 of 10 gates met; 1 partial; BL2 not approved | **BLOCKED** |
| CR-001 closed (implementation verified and merged) | Open – PR #9 not merged | **BLOCKED** |
| CR-002 closed (unique slugs implemented and verified) | Open – slug requirement not implemented | **BLOCKED** |
| CR-003 closed (regression tests complete) | Open – 13 tests merged, remaining scope missing | **BLOCKED** |
| Release v1.0 published | Not released | **BLOCKED** |
| PCA and FCA complete; findings closed | Not performed; 19 findings open/partial | **BLOCKED** |
| REL-004 Release Notes v1.1 | Not created | **BLOCKED** |
| Tag `v1.1` and GitHub Release | Not created | **BLOCKED** |

### 3.3 Decision

**Release v1.1 is NOT READY. The readiness review is deferred and blocked by the BL2 gate.**

A full readiness review for v1.1 will be scheduled only after BL2 is approved. At that point the review will repeat the checks of Section 2 against the v1.1 content: the three core functions demonstrated on the BL2 commit, the CR-001 to CR-003 fixes verified by tests, REL-004 release notes with the commit SHA, and tag `v1.1` created on the approved BL2 commit.

**Conditions to release v1.1:** all BL2 gate criteria (CWS-BLR-002 §3) met and BL2 approved; REL-004 created with the commit SHA; tag `v1.1` and GitHub Release published on the BL2 commit; register statuses updated to "BL2 Approved"; release notes list the closed CRs with their PRs and test evidence.

### 3.4 Re-review and confirmation (v1.1)

| Item | Value |
|---|---|
| BL2 approval reference and commit SHA | ____________________________________ |
| REL-004 release notes file and version | ____________________________________ |
| Tag `v1.1` / GitHub Release | ____________________________________ |
| **Team Lead release readiness confirmation** | ☐ **v1.1 READY – release approved** ☐ Not ready |

| Role | Name | Signature | Date |
|---|---|---|---|
| Team Lead / PM (confirmation) | Halid Mohammed | | |
| Configuration Manager | Firaol Tsegaye | | |
| Release / Documentation Owner | Fikir Mekonen | | |
| Reviewer / Tester | Eyuel G/Selassie | | |

## 4. Summary of release readiness

| Release | Review date | Status | Decision | Next review |
|---|---|---|---|---|
| **v1.0** | 21 Dec 2026 | Not ready | Release not approved; conditions R1.1–R1.7 open | On closure of R1.1–R1.7 |
| **v1.1** | 21 Dec 2026 | Blocked | Not ready; blocked by BL2 gate | After BL2 approval |

*Evidence captured on 21 December 2026 from `itsfornothing/Colab_Workspace` (`main` = `b9f6fa5`; PR/check evidence at `daf553f`); GitHub Releases API returned 0 releases; repository tags: `BL1` only.*

---

## Addendum — status re-check at 25 December 2026

> The decisions of 21 December 2026 stand: **v1.0 NOT READY; v1.1 NOT READY (blocked by BL2)**. This addendum records the position of the release prerequisites at 25 December 2026 (`main` = `2b08c2d`; PR #13 `c107c84`; PR #14 `bb5c5f9`; captured 12:20–12:30 UTC; branch protection enabled and re-captured 12:44–12:48 UTC / 15:44–15:48 EAT). Detail: CWS-COORD-001; gates: CWS-BLR-002 addendum; findings: CWS-AUD-001 addendum; CCB Session No. 2 (26 Dec, 19:00 EAT): CWS-CCB-002 (GitHub issue #15).

### 1. Release-relevant changes since 21 December 2026

| Change | Effect on release readiness |
|---|---|
| PR #9 merged `feb8e51` (24 Dec 20:27 EAT) — 0 human reviews, C1–C3 not evidenced | `Modal.jsx` is now wired on `main` (core action present in code), **but** the Reviewer found 3 defects on 25 Dec (F-23/AUD-004); CR-001 remains open; fix is PR #14 (`bb5c5f9`, open) |
| PR #11 merged `6bce712` (gateway CORS/routing; 0 reviews; no CR linked) | Gateway CORS/routing configuration changed outside change control (F-30); the `/auth` Host defect persists (F-21/AUD-015: HTTP 500 on protected routes) |
| PR #12 merged `2b08c2d` (change log, CR forms, BL1 record, BL2 candidate record) | Documentation basis improved; change log/CR forms stale, register not committed; BL2 record is a candidate only |
| Tags `v1.0`, `BL2`, `v1.1` exist as **lightweight** tags (`f026484`, `492f5f4`, `492f5f4`) | **Not approved release tags** — contradict CWS-CIR-001 §7 and this record's release process; CCB disposition 26 Dec (F-27). GitHub Releases: 0 |
| PR #13 opened (`c107c84`, 0 reviews): preliminary PCA/FCA, HOLD; AUD-001..AUD-016 | Confirms release blockers: Vite boot blocker (F-20), gateway `/auth` 500 (F-21), slug missing (F-22), CR-001 defects (F-23), CVEs (F-14) |
| Fikir's release docs on unmerged `feature/srs-cws-req-001` (`90d4287`) | Define v1.0 = `f026484` (PR #2) and v1.1 = `492f5f4` (PR #3), under `docs/releases/` not `/releases/` — must be rebased and rewritten (F-29) |

### 2. Release v1.0 — conditions R1.1 to R1.7 at 25 December 2026

| # | Condition | Status at 25 Dec 2026 | Owner / next step |
|---|---|---|---|
| **R1.1** | BL1 withholding closed (C-01..C-06) | **Open** — BL1 still withheld; no corrected tag; register not committed. Branch protection was enabled on 25 Dec 15:44 EAT (C-05 partially met); retrospective review notes still open (CWS-BLR-001 addendum) | Firaol, Fikir, Halid — CCB 26 Dec |
| **R1.2** | CR-001 conditions met; PR #9 reviewed, verified, merged; doc/script disposition | **Open (changed)** — PR #9 was merged without C1–C4 and carries three defects; PR #14 (`bb5c5f9`) fixes them in code and adds 13 tests, awaiting Reviewer approval (A-02). Retrospective review of PR #9 and CM disposition of the 10 documents + 2 scripts still required | Eyuel, Ekram T., Firaol — 26 Dec |
| **R1.3** | End-to-end demonstration of login, workspace list and create workspace | **Open — blocked.** The live web client cannot start: Vite compile error from leftover `src/App.js` shadowing `App.jsx` and JSX in `hooks/useAuth.js` (F-20/AUD-014); through the gateway, protected routes return HTTP 500 because `location = /auth` sends `Host: auth_service` (F-21/AUD-015). Service-to-service calls succeeded in isolation (register 201, login 200, list 200, create 201, switch 200 — PR #13). The demonstration must be re-run through the gateway after A-06, A-09 and A-02 | Ekram Tofik (A-09), Ekram Jemal (A-06), Eyuel (re-run) — 27–28 Dec |
| **R1.4** | CCB decision on security findings F-14 | **Open** — Trivy report unchanged (52 findings: 45 HIGH, 7 CRITICAL at `a088fc3`); the 8 failing checks (`Dependency audit` + 7 Trivy image scans) fail on `main` and PR #14. Remediation PR assigned to Ekram Jemal (A-05: PR 27 Dec, merged 28 Dec); CCB decision 26 Dec (A-08) | Halid (CCB), Ekram Jemal |
| **R1.5** | REL-003 Release Notes v1.0 in `/releases/` | **Open** — no `/releases/` on `main`; Fikir's `docs/releases/v1.0-RELEASE-NOTES.md` is on an unmerged branch and mis-scoped (defines v1.0 = PR #2 of 2 May 2026) | Fikir — rebase/rewrite 27–28 Dec |
| **R1.6** | Register updated ("SHA @ v1.0", README v1.0, statuses); change log updated | **Open** — revised register not committed; change log dated 21 Dec still shows PR #9 "open"; README still "Colaba Workspace", not updated for release; path mismatches remain | Firaol, Fikir — 26–27 Dec |
| **R1.7** | Tag `v1.0` created by CM on the approved commit; GitHub Release published | **Open** — tag `v1.0` exists only as an unapproved lightweight tag on `f026484`; GitHub Releases 0. It cannot stand as the release tag; dispose and re-create as an annotated tag at release time | Firaol, CCB — 26 Dec decision |

**v1.0 decision at 25 Dec 2026: NOT READY — release not approved.** The condition set R1.1–R1.7 is unchanged. Two live-system blockers (F-20, F-21) must also be fixed and the end-to-end demonstration re-run before R1.3 can close, even after the PRs merge.

### 3. Release v1.1 — prerequisite status at 25 December 2026

| Prerequisite | Status at 25 Dec 2026 | Verdict |
|---|---|---|
| BL2 approved (G1–G10) | 0 of 10 gates met; 1 partial — CWS-BLR-002 addendum | **BLOCKED** |
| CR-001 closed | Open — merged defective, fix in PR #14 awaiting review | **BLOCKED** |
| CR-002 closed | Open — slug still not implemented (`slug: None`) | **BLOCKED** |
| CR-003 closed | Open — workspace 13/13 verified; picker tests in PR #14; auth tests 0 (required) | **BLOCKED** |
| Release v1.0 published | Not released | **BLOCKED** |
| PCA and FCA complete; findings closed | Preliminary audit HOLD (PR #13, open); tracker 30 findings, 0 closed | **BLOCKED** |
| REL-004 Release Notes v1.1 | Not on `main`; unmerged draft on `feature/srs-cws-req-001` is mis-scoped | **BLOCKED** |
| Tag `v1.1` and GitHub Release | Tag `v1.1` exists only as an unapproved lightweight tag on `492f5f4`; 0 GitHub Releases | **BLOCKED** |

**v1.1 decision at 25 Dec 2026: NOT READY — readiness review deferred, blocked by BL2.** The full v1.1 review will be scheduled only after BL2 is approved (Gate Review No. 2 target 29 Dec 2026).

### 4. Summary table — update

| Release | Review date | Status | Decision | Next review |
|---|---|---|---|---|
| **v1.0** | 21 Dec 2026; re-checked 25 Dec 2026 | Not ready | Release not approved; R1.1–R1.7 open; live-system blockers F-20/F-21 | On closure of R1.1–R1.7 (earliest 28–29 Dec) |
| **v1.1** | 21 Dec 2026; re-checked 25 Dec 2026 | Blocked | Not ready; blocked by BL2 gate (0/10 met) | After BL2 approval |

---

## Addendum 2 — status re-check at 31 December 2026 (Gate Review No. 2 evidence)

> The decisions stand: **v1.0 NOT READY — release not approved; v1.1 NOT READY — blocked by BL2.** Live evidence captured 31 December 2026, 07:08–07:28 UTC at `main` = `5c605e81cd93fe83d646d35320919f7fb6bf620a` (merge of PR #25, 07:18:59 UTC), after PR #24 (`04d19f97`, 06:22:53 UTC). Related records: CWS-BLR-002 addendum (Gate Review No. 2, issue #15 comment 8247547849), CWS-BLR-001 addendum 2, CWS-COORD-001 §11. No release or tag action was approved or taken.

### 1. Release-relevant changes since 25 December 2026

| Change | Date / SHA | Effect on release readiness |
|---|---|---|
| PR #14 — CR-001 fixes | Merged `381654d2` (28 Dec), approved by Eyuel763 | React Query v5 / validation / navigation defects fixed; tests added; post-merge verification and CCB closure still pending |
| PR #17 — SAST report artifact | Merged `4bdc9bf0` (28 Dec), approved by fira195 | `Publish scan report` verified on `main`; 8 failing checks remain (dependency/image fixes in PR #18) |
| PR #20 — Session No. 2 minute + checkpoint records | Merged `32e828d3` (28 Dec) | Records on `main`; no decisions adopted |
| PR #21 — REL-003, REL-004, RELEASE-REGISTER | Merged `52879e3d` (28 Dec) | `/releases/` exists; both notes are Draft with commit SHA blank; follow-ups open |
| PR #23 — Source Map, BL records, CHANGE-LOG v1.1 | Merged `19c6e037` (28 Dec) | C-02 met; release/audit records improved; register not committed |
| PR #22 — LoginPage validation tests | Merged `01bbef62` (28 Dec) | Partial AUD-005; 8/8 tests |
| PR #24 — `user_service` auth/profile tests | Merged `04d19f97` (31 Dec), approved by fira195 | 18 test methods merged; CR-003 E1 automated-test evidence on `main` |
| PR #25 — frontend gateway/auth routing | Merged `5c605e81` (31 Dec), approved by itsfornothing (review 6571520067) | Vite proxy/gateway HTTPS routing, axios refresh queue, auth/router fixes, CRA cleanup, `.env` update, Vercel rewrite, tests; 442 passed locally, build passes; live E2E still not performed |
| PR #19 — Vite startup fix | Closed 31 Dec (superseded by #25) | Its commit `1c384c4` is in `main` via PR #25 |
| @Eyuel763 retrospective review notes | Posted 28 Dec (18:46–19:01 UTC) | Late single-reviewer notes for PRs #3–#5, #9–#12; second reviewer pending (C-05 partial) |
| `main` checks | 31 Dec, `5c605e81` | 11 success / 8 failure (`Dependency audit` + 7 `Trivy image scan`); no release gate cleared |

### 2. Release v1.0 — conditions R1.1 to R1.7 at 31 December 2026

| # | Condition | Status at 31 Dec 2026 | Owner / next step |
|---|---|---|---|
| **R1.1** | BL1 withholding closed (C-01..C-06) | **Open** — C-02 met; C-05 partial (retrospective notes posted by one reviewer; branch protection active); C-01, C-03, C-04, C-06 open; BL1 remains withheld | Firaol, Fikir, Eyuel, Halid |
| **R1.2** | CR-001 conditions met; PR #9/#14 reviewed, verified, merged; docs/scripts disposition | **Partial** — PR #14 merged `381654d2`, PR #25 merged `5c605e81` (frontend tests/build); PR #9 retrospective note records defects and CM disposition of 10 Markdown + 2 PowerShell files remains open; post-merge functional verification/CCB closure pending | Ekram Tofik, Firaol, Eyuel, Halid |
| **R1.3** | End-to-end demonstration of login, workspace list and create workspace through the gateway | **Open — not performed.** PR #25 builds and unit tests pass, but no live gateway E2E exists. Gateway `Host $http_host` fix is still unmerged (PR #18; `/auth` on `main` unchanged), and the compose stack needs untracked `services/*/.env.local` secrets not present in this environment | Ekram Jemal (PR #18), Ekram Tofik/Eyuel (E2E after merge and env setup) |
| **R1.4** | CCB decision on security findings F-14 | **Open** — no decision; 8 checks fail on `main`; tracked report `a088fc3` unchanged: 52 findings (45 HIGH, 7 CRITICAL); PR #18 head `3b87f324` is green on all 8 (22 success / 1 skipped) but unmerged; no waiver granted | Halid (CCB), Ekram Jemal |
| **R1.5** | REL-003 Release Notes v1.0 in `/releases/` | **Partial** — `releases/RELEASE_NOTES_v1.0.md` merged 28 Dec (PR #21), Draft; commit SHA blank; follow-ups: CI ID reconciliation, PR #14 vs #9 attribution, auth-tests scope in v1.0 | Fikir |
| **R1.6** | Register updated ("SHA @ v1.0", README v1.0, statuses); change log updated | **Partial** — `CHANGE-LOG.md` v1.1 (28 Dec) on `main` but does not record PR #24/#25 or later merges; revised CI Register not committed; README not updated | Firaol, Fikir |
| **R1.7** | Tag `v1.0` created by CM on the approved commit; GitHub Release published | **Open** — `v1.0` remains an unapproved lightweight tag on `f026484`; GitHub Releases 0; no tag action without CCB decision and BL1 approval | Firaol, CCB |

**v1.0 decision at 31 Dec 2026: NOT READY — release not approved.** R1.1–R1.7 remain open or partial. The release content now includes merged CR-001 fixes and frontend routing/tests, but the release prerequisites (BL1, verified CR closure, live E2E, security gate, CCB decision, release notes/tag) are unmet.

### 3. Release v1.1 — prerequisite status at 31 December 2026

| Prerequisite | Status at 31 Dec 2026 | Verdict |
|---|---|---|
| BL2 approved (CWS-BLR-002 G1–G10) | **Not approved** — Gate Review No. 2 (31 Dec): 0 of 10 met, 2 partial (G3, G5), 8 not met | **BLOCKED** |
| CR-001 closed | **Open** — fixes merged (PR #14, #25); verification/CCB closure pending | **BLOCKED** |
| CR-002 closed | **Open** — slug fix only in unmerged PR #18 (changes requested) | **BLOCKED** |
| CR-003 closed | **Open** — workspace 13 tests, `user_service` 18 test methods (PR #24) and frontend tests merged; slug tests in PR #18, live E2E and CCB acceptance pending | **BLOCKED** |
| Release v1.0 published | Not released (see §2) | **BLOCKED** |
| PCA and FCA complete; findings closed | PR #13 still open with changes requested; no final CWS-DOC-007; tracker 30 findings, 0 formally closed | **BLOCKED** |
| REL-004 Release Notes v1.1 | `releases/RELEASE_NOTES_v1.1.md` merged 28 Dec (Draft) with commit SHA and GitHub Release URL blank; auth-tests/CI-ID follow-ups open (REL-004 line "auth tests pending" is stale after PR #24) | **BLOCKED** |
| Tag `v1.1` and GitHub Release | Lightweight `v1.1` remains at `492f5f4`; unapproved; GitHub Releases 0 | **BLOCKED** |

**v1.1 decision at 31 Dec 2026: NOT READY — readiness review deferred, blocked by BL2.** The full review remains deferred until BL2 is approved and the Section 3.4 items are complete.

### 4. Summary — update at 31 December 2026

| Release | Review date | Status | Decision | Next review |
|---|---|---|---|---|
| **v1.0** | 21 Dec 2026; re-checked 25 Dec and 31 Dec 2026 | Not ready | Release not approved; R1.1–R1.7 open/partial | On closure of R1.1–R1.7 (re-review after PR #18/CWS-DOC-007/live E2E) |
| **v1.1** | 21 Dec 2026; re-checked 25 Dec and 31 Dec 2026 | Blocked | Not ready; blocked by BL2 gate (0/10 met, 2 partial) | After BL2 approval |

The re-review confirmation tables in §2.5 and §3.4 remain blank; no release approval is recorded.

> **Update — later on 31 December 2026:** PR #13 and PR #18 were closed **without merging** (07:35:50 / 07:35:53 UTC; closure comments 8247763807 / 8247764241; issue #15 note 8247778661). The decisions above are unchanged: **v1.0 NOT READY — release not approved; v1.1 NOT READY — blocked by BL2.** R1.2–R1.4 remain open/partial: no gateway `Host` fix, security remediation or CR-002 slug change is on `main`; the 8 checks still fail on `main`; no live E2E or final CWS-DOC-007 exists. Replacement PRs are required for CR-002/security remediation and for final CWS-DOC-007.
>
> **Update — PR #18 reopened (31 December 2026, 07:41 UTC):** PR #18 was reopened and its branch updated onto `main` `5c605e81` (head `a72e97adcd`), with the title/description corrected and reviewers `fira195`/`Eyuel763` requested (PR comment 8247893194; issue #15 comment 8247893727). It is **not approved**; the 28 December requested changes stand, and it carries the candidate CR-002/security/gateway fixes (not merged). **PR #13 remains closed**; final CWS-DOC-007 still requires a new PR after live E2E. Release status is unchanged: **v1.0 NOT READY; v1.1 NOT READY — blocked by BL2**; tags and releases unchanged (releases 0).
