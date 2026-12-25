# CWS-CCB-001 — Change Control Board Review and Approval Records

| Document control | |
|---|---|
| **Document title** | Change Control Board Review and Approval Records – CR-001, CR-002 and CR-003 |
| **Document ID / version** | CWS-CCB-001, version 1.0 |
| **Deliverable** | Deliverable 4 – Change Control (Team Lead / CCB Chair evidence) |
| **Prepared and recorded by** | Halid Mohammed (0616/15), Team Lead / Project Manager, Chair of the Change Control Board |
| **Date of record** | 21 December 2026 |
| **Governing SCMP** | CWS-SCMP-001 v1.1 – Sections 2 (CCB), 4 (Branching), 5 (Change Control) |
| **Related CIs** | CWS-DOC-004 (Change Request Form and Change Log), CWS-DOC-005 (Change Requests CR-001 to CR-003) |
| **Repository state examined** | `main` at `b9f6fa5` (21 December 2026, 14:58 EAT). PR, review and check evidence captured at `daf553f` (14:56 EAT); the later automated commit `b9f6fa5` only updates `security-reports/trivy.txt` |
| **Status** | CCB decisions recorded 21 December 2026; **all three CRs remain open** |

> **Record note.** This document is the Team Lead's record of the CCB reviews and approval decisions for CR-001, CR-002 and CR-003. It is the approval evidence for Deliverable 4. The formal CR forms (CWS-DOC-005) and the change log (CWS-DOC-004) are Configuration Manager artifacts; the `/docs/change_control/` folder does not yet exist in the repository (finding F-02 in CWS-AUD-001). Section 7 is written so that the Configuration Manager can transfer it directly into the change log.

---

## 1. Purpose and scope

This record shows how the Team Lead:

1. coordinated the submission of the three planned Change Requests (CR-001, CR-002, CR-003);
2. organised the CCB review of each proposed change against the submitted implementation evidence;
3. recorded the approval decision and the justification for each request;
4. confirmed whether developers implemented only approved changes; and
5. set up monitoring of implementation progress and unresolved requests.

The three CRs and their planned scope come from **CWS-CIR-001 v1.0, Section 7.2** ("Planned changes"). The evidence examined is the live repository: pull requests #3–#10, commit history, GitHub Actions check results, the Trivy report in `security-reports/trivy.txt`, and the Reviewer's pre-audit report **CWS-VER-001** (`docs/ci_verification_report.md`).

## 2. Change Control Board: composition and decision rules

| CCB role | Member | Relevant ownership |
|---|---|---|
| Chair | **Halid Mohammed** (0616/15), Team Lead / Project Manager | Backend / Module Owner: SRC-001, SRC-008 |
| Configuration Manager | **Firaol Tsegaye** (0561/15) | SCMP, CI Register, CR forms and change log; creates baseline tags |
| Owner of affected CI – frontend | **Ekram Tofik** (0421/15), Frontend Developer | DES-001, SRC-002, SRC-004 to SRC-007 |
| Owner of affected CI – backend / database | **Ekram Jemal** (0420/15), Backend / Module Owner (Database & Infrastructure) | SRC-003, DB-001, CFG-001 |
| Reviewer / Tester (testing affected) | **Eyuel G/Selassie** (0510/15) | TST-001, DOC-007 |

**Rules applied** (SCMP §2.1, §4, §5.1; CWS-CIR-001 §2.1):

- Quorum for a decision: **Chair + Configuration Manager + owner of the affected CI**. The Reviewer / Tester takes part whenever testing is affected (all three CRs).
- **No significant change is approved by its author alone.** The author presents; the other members decide.
- Decision options: **Approved**, **Approved with conditions**, **Rejected**, **Deferred**.
- A change is merged into `main` only after the decision conditions are met and the change is verified. Each merge into `main` is a candidate configuration for a baseline.

## 3. Change requests submitted for review

The Team Lead tabled the three requests at the CCB session of 21 December 2026 together with the implementation evidence available in the repository.

| CR | Title | Raised by | Affected CIs | Planned scope in CWS-CIR-001 §7.2 | Implementation evidence examined |
|---|---|---|---|---|---|
| **CR-001** | Wire the create-workspace modal and add input validation | Ekram Tofik (Frontend Developer) | CWS-SRC-005 (Workspace Picker Page), CWS-SRC-004 (Login Page); CWS-SRC-006 (Modal – reused, not modified) | "CR-001 input validation in the create modal (SRC-006)" | PR **#9**, branch `feature/frontend-workspace-implementation`, head `9a814d1`; 6 commits; 14 files, +5,495 / −38 |
| **CR-002** | Workspace creation integrity: server-side validation and unique workspace slugs | Ekram Jemal (Backend / Module Owner – Database & Infrastructure) | CWS-SRC-001 (User Service and Workspace Service), CWS-DB-001 (models and migrations) | "CR-002 unique workspace slugs in the Workspace Service (SRC-001)" | PR **#10**, branch `feature/backend-workspace-verification`, head `605dff1`, merged as `3d78480`; 5 files, +311 / −15 |
| **CR-003** | Regression tests for the three core functions and the CR-001 / CR-002 fixes | Eyuel G/Selassie (Reviewer / Tester) | CWS-TST-001 (Automated Tests) | "CR-003 regression tests (TST-001)" | Test portion of PR **#10**: `services/workspace_service/app/tests.py` (+243 lines, 13 tests), `services/workspace_service/workspace_service/test_settings.py`; GitHub Actions "Django CI" run on `605dff1` |

> The CCB noted that the implementation evidence for CR-002 and CR-003 arrived in a single pull request (#10) that was opened and merged **before** the CCB decision. The CCB therefore reviewed the two scopes separately and recorded the process deviation in Section 9.

## 4. CCB review and decision — CR-001

| Field | Record |
|---|---|
| **Review date** | 21 December 2026 |
| **Present** | Halid Mohammed (Chair), Firaol Tsegaye (CM), Ekram Tofik (owner, presenter), Eyuel G/Selassie (Reviewer / Tester) |
| **Quorum** | Met (Chair + CM + affected-CI owner + Reviewer / Tester) |
| **Pull request** | #9 "Feature/frontend workspace implementation", opened 21 Dec 2026 11:27 EAT by EkramTofik; **OPEN**; head `9a814d1`; mergeable, merge state `unstable` (SAST checks failing) |
| **Commits** | `c2ea96f` feat(frontend): workspace listing, creation and switching implementation; `b56798a`, `e6f703a`, `9ead0c5`, `59f9793`, `9a814d1` (documentation and run guides) |
| **Code files changed** | `frontend/web/src/pages/WorkspacePickerPage.jsx` (+241 / −37: modal state, create-workspace mutation, client-side validation: name required, 2–100 characters, API error display, list refresh, auto-switch to the new workspace, loading/empty/error states, `/api/workspaces/switch/` call); `frontend/web/src/pages/auth/LoginPage.jsx` (+23 / −1: email required, password required, email format check, error handling) |
| **Other files in PR** | 10 Markdown documents and 2 PowerShell helper scripts (`start-project.ps1`, `stop-project.ps1`) – not part of the CR-001 code scope |
| **Checks on `9a814d1`** | Django CI: **success** (all six service test jobs). SAST: CodeQL, Semgrep, Bandit success; **Trivy image scan (7 images) and dependency audit failed**. The same SAST failures occur on `main` and on PR #10, so they are repository-wide and tracked as finding F-14. |
| **Human reviews** | **None recorded** (only a `github-advanced-security[bot]` comment). PR body states: "Frontend testing and reviewer verification are pending." |
| **Traceability** | CWS-REQ-001 FR-CREATE-009 to FR-CREATE-012 (modal fields, inline validation, list refresh, error display), FR-WS-005 / FR-WS-006 (picker list and switching), FR-AUTH-005 / FR-AUTH-007 (login); closes CWS-VER-001 §5 item 4 (create button not wired to `Modal.jsx`) |

**Assessment.** The change is within the demonstration scope and is required for the core action "create workspace" to work from the web client. The diff imports and renders `Modal.jsx` from the picker page, validates the workspace name on the client, calls `POST /api/workspaces/`, shows API errors and refreshes the list. The login validation and error handling are a small, relevant improvement. The code jobs pass. Two governance gaps remain: there is no peer review by a person other than the author (SCMP §4), and the Reviewer / Tester has not yet verified the change. The PR also carries unrelated documentation and scripts that need a disposition.

**Decision: APPROVED WITH CONDITIONS.** The scope is approved and may proceed to review and verification; **merge into `main` is withheld until conditions C1–C4 are met**.

**Justification.** The change is traceable to the SRS, is necessary for the v1.0 core functionality, and is low risk (two frontend files). Approval with conditions keeps the change moving while enforcing the SCMP requirements for peer review, verification and scope control.

| Condition | Requirement | Evidence required | Owner | Target |
|---|---|---|---|---|
| **C1** | At least one approving peer review by a person other than the author (SCMP §4) | Approving review recorded on PR #9 | Eyuel G/S. (or another non-author) | 24 Dec 2026 |
| **C2** | Reviewer / Tester verification of login, workspace list and create workspace, including validation cases (empty name, 1 character, more than 100 characters, API error path) | Test record attached to PR #9 (automated frontend test or documented manual test with result) | Eyuel G/S. | 24 Dec 2026 |
| **C3** | Scope control: Configuration Manager confirms the disposition of the 10 Markdown documents and 2 PowerShell scripts in PR #9 (register under DOC-002 / DOC-008 or exclude from the CR-001 merge) | Note in PR #9 by the CM; register updated if registered | Firaol T. | 24 Dec 2026 |
| **C4** | PR #9 is linked to CR-001; the working branch is recorded (SCMP §5.1 prescribes `fix/*`; the CCB accepts `feature/frontend-workspace-implementation` as the CR-001 working branch, deviation recorded) | Link and note on PR #9 and in the change log | Ekram T. / Firaol T. | 24 Dec 2026 |

*Security note:* the SAST failure on PR #9 is not caused by the CR-001 diff; it is handled under finding F-14. It is not a CR-001 merge blocker, but **no release (v1.0) may be approved until the CCB records a decision on F-14**.

**Status after decision: OPEN** – implementation complete in PR #9; awaiting conditions C1–C4.

## 5. CCB review and decision — CR-002

| Field | Record |
|---|---|
| **Review date** | 21 December 2026 |
| **Present** | Halid Mohammed (Chair; backend owner), Firaol Tsegaye (CM), Ekram Jemal (DB / infrastructure owner, presenter), Eyuel G/Selassie (Reviewer / Tester) |
| **Quorum** | Met (Chair + CM + affected-CI owner + Reviewer / Tester) |
| **Pull request** | #10 "fix(workspace): harden workspace APIs, serializers, cache invalidation, and add tests", opened 21 Dec 2026 13:47 EAT by EkramJemalH; **MERGED** 21 Dec 2026 14:55 EAT as `3d78480`; head `605dff1`; 1 commit; 5 files, +311 / −15 |
| **Files changed** | `services/workspace_service/app/views.py`, `services/workspace_service/app/serializers.py`, `services/workspace_service/app/tests.py`, `services/workspace_service/workspace_service/middleware.py`, `services/workspace_service/workspace_service/test_settings.py` |
| **Delivered by PR #10** | `create_workspace`: rejects non-string names, blank names and names longer than 255 characters; `switch_workspace`: validates the UUID and requires an active workspace; cache invalidation for all workspace members on update and delete; serializer user identifiers changed from UUID to username; 13 tests |
| **Not delivered** | **Unique workspace slugs.** `Workspace.slug` is declared `unique=True, null=True` (`services/workspace_service/app/models.py`, line 20), but `create_workspace_service()` (`services/workspace_service/app/services.py`, lines 23–38) creates the workspace without setting a slug. No slug generation exists in the service and no test covers slugs. |
| **Checks on `605dff1`** | Django CI: **success** (all six services). SAST: CodeQL, Semgrep, Bandit success; Trivy image scan and dependency audit failed (repository-wide, F-14). |
| **Human reviews** | **None recorded** before merge (only a `github-advanced-security[bot]` comment) – deviation from SCMP §4, see Section 9. |
| **Traceability** | CWS-REQ-001 FR-CREATE-003 (unique slug generated from the workspace name, numeric suffix on conflict), FR-CREATE-002 (name validation), FR-WS-004 (cache invalidation), CA-004 (slug uniqueness enforced in `create_workspace_service`); CWS-CIR-001 §7.2 (CR-002) |

**Assessment.** PR #10 delivers the server-side validation, cache-invalidation and serializer hardening part of the change, with passing service tests. It **does not implement the unique-slug requirement**, which is the defining scope of CR-002. Merging PR #10 therefore does not close CR-002. In addition, the merge happened before the CCB decision and without a human peer review.

**Decision: APPROVED WITH CONDITIONS — the validation portion of PR #10 is accepted for review; the unique-slug requirement is NOT delivered; CR-002 remains OPEN and BL2 stays blocked.**

**Justification.** FR-CREATE-003 and constraint CA-004 of CWS-REQ-001 require the unique slug to be generated in `create_workspace_service()`. Without slug generation every workspace has `slug = NULL`: the declared uniqueness is never exercised, duplicate workspace names cannot be distinguished by slug, and the workspace list contract (FR-WS-002 requires `slug` in each entry) returns an empty slug. Accepting CR-002 as complete would freeze a baseline in which an approved requirement is missing.

| Condition | Requirement | Evidence required | Owner | Target |
|---|---|---|---|---|
| **D1** | Implement slug generation in `create_workspace_service()`: derive a URL-safe slug from the name (`slugify`), add a unique suffix on collision, enforce uniqueness inside the transaction (handle the race/`IntegrityError` path), and define the behaviour when a workspace is renamed. Add tests: two workspaces with the same name receive different slugs; the slug is returned by the API; the collision path is exercised. | New PR on a `fix/*` branch linked to CR-002, Django CI green | Ekram Jemal | 26 Dec 2026 |
| **D2** | Retrospective peer review of the merged commit `605dff1` (PR #10) by two non-authors | Review comments and approval recorded on PR #10; outcome in the change log | Eyuel G/S., Firaol T. | 24 Dec 2026 |
| **D3** | Follow the SCMP §5.1 workflow for the follow-up: `fix/*` branch, PR linked to CR-002, CI green before merge, no merge before the CCB conditions are met | Branch, PR link, CI run | Ekram Jemal | 26 Dec 2026 |
| **D4** | Confirm no API consumer depends on the previous UUID format of `owner_id` / `user_id` / `sender_id` (serializer contract change in PR #10) | Note in PR #10 / CR form | Ekram T. (frontend), Ekram J. (backend) | 24 Dec 2026 |

**Status after decision: OPEN** – partial implementation merged (`3d78480`); slug requirement outstanding.

## 6. CCB review and decision — CR-003

| Field | Record |
|---|---|
| **Review date** | 21 December 2026 |
| **Present** | Halid Mohammed (Chair), Firaol Tsegaye (CM), Eyuel G/Selassie (owner TST-001, presenter), Ekram Jemal (backend owner) |
| **Quorum** | Met |
| **Evidence examined** | Test portion of PR #10 / commit `605dff1` (merged `3d78480`): `services/workspace_service/app/tests.py` adds 13 tests; `services/workspace_service/workspace_service/test_settings.py` added; Django CI "test (workspace_service)" and the other five service jobs pass on `605dff1` |
| **Tests added (13)** | `test_unauthenticated_requests_return_401`; `test_create_workspace_success_and_db_records`; `test_create_workspace_validation_errors`; `test_list_workspaces_returns_only_active_member_workspaces`; `test_list_workspaces_cache_invalidated_on_create`; `test_delete_workspace_invalidates_cache_for_all_members`; `test_switch_workspace_success_sets_cache`; `test_switch_workspace_missing_id_returns_400`; `test_switch_workspace_invalid_uuid_returns_400`; `test_switch_workspace_nonexistent_returns_404`; `test_switch_workspace_non_member_returns_403`; `test_switch_workspace_inactive_returns_404`; `test_workspace_and_membership_serializers_handle_remote_user_id` |
| **Gaps found** | (1) The root `tests/` folder still contains only the 13 static inspection tests (2 in `test_bug_condition_exploration.py`, 11 in `test_preservation_properties.py`) for `update-ip.sh` and the collaboration service – none covers the three core functions. (2) No authentication tests in the User Service (test files are empty boilerplate per CWS-VER-001). (3) No frontend test for the create-workspace modal or login validation. (4) No slug test (CR-002). (5) The traceability matrix in CWS-CIR-001 §6 still names test types, not the actual test files/locations. |
| **Traceability** | CWS-REQ-001 §8 (traceability summary); CWS-CIR-001 §6; CWS-VER-001 §5 item 3 |

**Assessment.** The 13 tests are a real, passing improvement: they cover workspace creation validation, listing, cache invalidation, switching and serializers at service level. They do not yet cover the authentication function, the frontend validation introduced by CR-001, or the slug behaviour required by CR-002. CR-003 cannot be closed on this evidence, and the Functional Configuration Audit cannot pass for login.

**Decision: APPROVED — partial delivery accepted; CR-003 remains OPEN pending the remaining test scope.**

**Justification.** The delivered tests are relevant and pass in CI; accepting them keeps the work visible in the baseline candidate. Closing CR-003 now would leave two of the three core functions without regression evidence.

| Condition | Requirement | Evidence required | Owner | Target |
|---|---|---|---|---|
| **E1** | Authentication tests in the User Service: login success, wrong credentials, missing fields, token handling | Tests merged, Django CI green | Eyuel G/S. with Halid M. | 26 Dec 2026 |
| **E2** | Regression tests for workspace listing and workspace creation mapped to REQ-001 §3.2 / §3.3, placed at the registered test locations (or the register traceability corrected to the real paths) | Tests merged; traceability updated | Eyuel G/S. | 26 Dec 2026 |
| **E3** | Tests for CR-001 validation rules (frontend) and CR-002 slug uniqueness (backend, see D1) | Test files merged; CI green | Ekram T. / Ekram J. | 26 Dec 2026 |
| **E4** | Test evidence recorded: command, commit SHA, pass/fail counts in the PR and in the audit report CWS-DOC-007 | Evidence section in PR and CWS-DOC-007 | Eyuel G/S. | Before BL2 gate |

**Status after decision: OPEN** – 13 service tests merged; remaining scope outstanding.

## 7. Change log (for transfer to CWS-DOC-004 by the Configuration Manager)

| # | Date | CR | Summary of change | Affected CIs | CCB decision | Status |
|---|---|---|---|---|---|---|
| 1 | 21 Dec 2026 | CR-001 | Wire the create-workspace modal in the picker page; client-side validation (required, 2–100 characters); login validation and error handling; workspace list states and switching | SRC-005, SRC-004 (SRC-006 reused) | Approved with conditions (C1–C4) | Open – PR #9 awaiting conditions |
| 2 | 21 Dec 2026 | CR-002 | Server-side workspace validation, cache invalidation for all members, serializer identifier fix, 13 tests (PR #10, merged `3d78480`); **unique slugs not implemented** | SRC-001, DB-001 | Approved with conditions (D1–D4) | Open – rework required |
| 3 | 21 Dec 2026 | CR-003 | 13 workspace-service regression tests and test settings (PR #10, merged `3d78480`); remaining regression scope outstanding | TST-001 | Approved – partial delivery accepted | Open – remaining tests required |

**Handover to the Configuration Manager:** create `/docs/change_control/`, record rows 1–3 in the change log, and create the CR forms for CWS-DOC-005 with the scope, justification and decision from Sections 4–6 of this record.

## 8. Implementation monitoring and unresolved requests (as of 21 December 2026)

| CR | Owner | Branch / PR | Head commit | Merged to `main`? | Django CI | SAST | Human review | Test evidence | Status | Next action (owner, target) |
|---|---|---|---|---|---|---|---|---|---|---|
| CR-001 | Ekram Tofik | `feature/frontend-workspace-implementation`, PR #9 | `9a814d1` | **No** | Pass (6/6 services) | Fail (Trivy ×7, dependency audit – F-14) | None | Pending | **Open** – conditions C1–C4 | Peer review + verification + CM scope note; merge only when conditions met (24 Dec 2026) |
| CR-002 | Ekram Jemal | `feature/backend-workspace-verification`, PR #10 | `605dff1` → `3d78480` | **Yes** (validation part only) | Pass (6/6) | Fail (same) | None | 13 tests pass | **Open** – slug not implemented | Implement D1 on `fix/*` branch; retrospective review D2 (26 Dec 2026) |
| CR-003 | Eyuel G/S. | PR #10 test portion + follow-up | `605dff1` → `3d78480` | **Yes** (partial) | Pass | Fail (same) | None | 13 workspace-service tests | **Open** – partial | Add auth, regression, frontend and slug tests E1–E4 (26 Dec 2026) |

**Summary:** 3 CRs submitted · 3 decisions recorded (CR-001 Approved with conditions; CR-002 Approved with conditions, rework; CR-003 Approved, partial) · **0 closed** · **3 unresolved** · 0 rejected or deferred.

**Unresolved requests register**

| Ref | Open request | Owner | Raised | Target | Status |
|---|---|---|---|---|---|
| U-01 | CR-001 C1–C4 (peer review, verification, scope disposition, CR link) | Eyuel G/S., Ekram T., Firaol T. | 21 Dec 2026 | 24 Dec 2026 | Open |
| U-02 | CR-002 D1 – slug generation, uniqueness and tests | Ekram Jemal | 21 Dec 2026 | 26 Dec 2026 | Open |
| U-03 | CR-002 D2 – retrospective review of PR #10 / `605dff1` | Eyuel G/S., Firaol T. | 21 Dec 2026 | 24 Dec 2026 | Open |
| U-04 | CR-002 D4 – serializer contract check | Ekram T., Ekram Jemal | 21 Dec 2026 | 24 Dec 2026 | Open |
| U-05 | CR-003 E1–E4 – remaining regression tests and evidence | Eyuel G/S. | 21 Dec 2026 | 26 Dec 2026 | Open |
| U-06 | CWS-DOC-004 / DOC-005 – change log and CR forms in `/docs/change_control/` | Firaol T. | 21 Dec 2026 | 23 Dec 2026 | Open |
| U-07 | F-14 – CCB decision on security findings (Trivy report of 21 Dec, `b9f6fa5`: 52 findings, 45 HIGH, 7 CRITICAL – Django 5.2.17 `CVE-2026-132092` in six services and `PyJWT==2.13.0` `CVE-2026-102268` in `user_service`) | Halid M. (CCB), Ekram Jemal | 21 Dec 2026 | Before v1.0 | Open – CCB decision required |

The Team Lead reviews this register at each CCB session and before each baseline or release gate. Items past their target date are escalated to the CCB and recorded in the change log.

## 9. Compliance observations — "developers implement only approved changes"

| Ref | Observation | Evidence | Assessment | Corrective action | Owner |
|---|---|---|---|---|---|
| O-1 | PR #9 (CR-001 implementation) was opened before the CCB decision | PR #9 opened 21 Dec 11:27 EAT; CCB record 21 Dec | Implementation ahead of approval; regularised by the conditional approval in Section 4 | No merge until C1–C4 are met | Halid M. |
| O-2 | PR #10 (CR-002 / CR-003 scope) was merged **before** the CCB decision and **without a human peer review** | Merged 21 Dec 14:55 EAT as `3d78480`; reviews list contains only `github-advanced-security[bot]` | Deviation from SCMP §4 ("merge into main requires at least one peer review") and §5.1 (CCB decision before implementation) | Retrospective review D2; `605dff1` is not eligible for BL2 until reviewed; record in change log | Eyuel G/S., Firaol T. |
| O-3 | No human approving review on any merged PR (#3–#8) | GitHub reviews API: zero reviews for PRs #3–#8 | Deviation from SCMP §4 | Retrospective review note for the documentation PRs; enable branch protection | Halid M. |
| O-4 | `main` branch is unprotected | GitHub branch API: `"protected": false`; no required reviews or status checks | Process controls are not enforced by the platform | Enable branch protection: require ≥1 approving review, dismiss stale approvals, require "Django CI", block force pushes | Halid M. (repository owner) |
| O-5 | PR #9 mixes 2 code files with 10 Markdown documents and 2 PowerShell scripts | PR #9 file list: 14 files, +5,495 / −38 | Scope control risk | Condition C3 – CM disposition before merge | Firaol T. |
| O-6 | No CR forms or change log exist in the repository | `/docs/change_control/` absent | CM artifacts missing (F-02) | Create from Section 7; record in change log | Firaol T. |

## 10. CCB sign-off

| CCB role | Name | Decision recorded | Signature | Date |
|---|---|---|---|---|
| Chair / Team Lead | Halid Mohammed | Approved CR-001 with conditions; CR-002 with conditions (rework); CR-003 partial | | 21 Dec 2026 |
| Configuration Manager | Firaol Tsegaye | | | |
| Owner, frontend CIs | Ekram Tofik | | | |
| Owner, database and infrastructure CIs | Ekram Jemal | | | |
| Reviewer / Tester | Eyuel G/Selassie | | | |

**Next CCB review:** when CR-001 conditions C1–C3 and CR-002 conditions D1–D2 are evidenced (target 24–26 December 2026).

*Evidence captured on 21 December 2026 from the repository `itsfornothing/Colab_Workspace` (`main` = `b9f6fa5`; PR/check evidence at `daf553f`). GitHub API timestamps (UTC) are converted to EAT (UTC+3).*

---

## Addendum — status re-check at 25 December 2026

> This addendum updates the 21 December 2026 record. The decisions of 21 December 2026 stand as recorded; this section records what changed in the repository and the current status of each CR, condition and unresolved item. Evidence: `main` = `2b08c2d` (24 Dec 2026, 20:46 EAT), PR #13 head `c107c84`, PR #14 head `bb5c5f9`; captured 25 Dec 2026, 12:20–12:30 UTC (15:20–15:30 EAT); branch protection enabled and re-captured 12:44–12:48 UTC (15:44–15:48 EAT). Detail: CWS-COORD-001; tracker: CWS-AUD-001 (25 Dec addendum). **CCB Session No. 2** (26 Dec 2026, 19:00 EAT): notice, agenda and decision papers in CWS-CCB-002; written positions on GitHub issue #15.

### A. Changes since 21 December 2026

| Date (EAT) | Event | Evidence |
|---|---|---|
| 24 Dec 20:27 | PR #11 `fix/cors-and-gateway-routing` (author EkramJemalH) merged as `6bce712` by the CM (fira195), 0 reviews, no CR linked (4 files: `gateway/DockerFile`, `gateway/conf.d/api.conf`, `gateway/conf.d/cors.conf`, `gateway/nginx/nginx.conf`) | F-30, F-18 |
| 24 Dec 20:27 | **PR #9 (CR-001, author EkramTofik) merged as `feb8e51` by the CM (fira195) with 0 human approving reviews, with conditions C1–C3 not evidenced** (the 2 code files were merged together with 10 Markdown documents and 2 PowerShell scripts) | PR #9 API; F-18, F-23 |
| 24 Dec 20:30 | Automated Trivy report commit `a088fc3`: 52 findings (45 HIGH, 7 CRITICAL) — unchanged from 21 Dec | `security-reports/trivy.txt`; F-14 |
| 24 Dec 20:46 | PR #12 `docs/change-control-baselines` merged as `2b08c2d` by its author 14 seconds after opening, 0 reviews: adds `docs/change_control/CHANGE-LOG.md` and the CR-001..CR-003 forms; rewrites `docs/baselines/BL1-BASELINE-RECORD.md`; adds `docs/baselines/BL2-BASELINE-RECORD.md` | F-02, F-08, F-28 |
| 25 Dec 10:53 | Reviewer comment on PR #9: three defects in `WorkspacePickerPage.jsx` (React Query v5 API misuse; validation before trim; navigation before the switch completes) — CR-001 cannot be verified/closed yet | F-23 (AUD-004) |
| 25 Dec 10:57 | Reviewer comment on PR #10: CR-003 tests look good; asks for test-run evidence and a Team Lead decision on auth tests; confirms CR-002 slug generation still missing | F-22 (AUD-003), F-04 |
| 25 Dec 11:35 | PR #13 opened by the Reviewer (`docs/d7-configuration-audit`, `c107c84`, 5 files +285, 0 reviews): preliminary PCA/FCA, conclusion **HOLD**, findings AUD-001..AUD-016 | F-19 |
| 25 Dec 13:40 | PR #14 opened by Ekram Tofik (`fix/cr-001-workspace-picker-validation`, `bb5c5f9`, 2 files +408/−64): fixes the three CR-001 defects and adds 13 Jest tests; open, requested reviewer Eyuel763 | CWS-COORD-001 §4 |
| 25 Dec 15:44 | Repository owner enables branch protection on `main`: six `test (...)` Django CI checks required (strict), 1 approving review (stale reviews dismissed), conversation resolution, force-push/deletion blocked, `enforce_admins: true`, no bypass list. CI consequence: the `Commit scan report` job's direct push to `main` will be rejected — A-14 | GitHub API; CWS-COORD-001 §2.2, §7; CWS-CCB-002 Paper 7 |
| 25 Dec | Team Lead issues CWS-COORD-001 and sends the five coordination messages as GitHub comments (PRs #14, #11, #12, #13, #5; 16:11:30–16:11:51 EAT); CCB Session No. 2 convened for 26 Dec 19:00 EAT — notice, agenda and decision papers CWS-CCB-002, GitHub issue #15 (follow-up comment with PR/comment links at 16:11:56 EAT); the seven records filed in PR #16 at 16:05:47 EAT | CWS-COORD-001; CWS-CCB-002; PR #16; `coordination/2026-12-25_Coordination_Messages.md` §6 |

### B. CR status at 25 December 2026

| CR | Decision (21 Dec) | Status 25 Dec | Conditions — position at 25 Dec |
|---|---|---|---|
| **CR-001** | Approved with conditions | **OPEN** — merged (`feb8e51`) but fails verification; fix in PR #14 open awaiting review | **C1 not met** (PR #9 merged with 0 human reviews — retrospective review required); **C2 in progress** (three defects raised 25 Dec; PR #14 and Reviewer reproduction pending); **C3 not evidenced** (the 10 Markdown documents and 2 scripts were merged; CM disposition to be recorded retrospectively in the change log); **C4 partially met** (CR form and change log now exist; PR #14 to be linked to CR-001) |
| **CR-002** | Approved with conditions — rework | **OPEN** — defining requirement not delivered | **D1 open** (no slug generation; `slug: None` confirmed live by the Reviewer on 25 Dec; assigned A-04, PR target 27 Dec); **D2 open** (no retrospective review of PR #10 recorded); **D3 n/a** until the follow-up PR; **D4 open** (no serializer-contract note recorded) |
| **CR-003** | Approved — partial delivery | **OPEN** — partial | 13 workspace-service tests **verified passing at runtime** (13/13 in `python:3.13-slim`, 25 Dec, PR #13); frontend picker tests added in PR #14 (13 tests, author-reported pass, pending review); Jest baseline 319/319 across 15 suites (WebRTC only); **E1 open — Team Lead decision: auth tests required, not waived** (0 tests in `services/user_service/`; A-11, 28 Dec); E2 and E4 pending; E3 partly in PR #14 (frontend), open for slugs |

**Summary at 25 Dec 2026:** 3 CRs submitted · 3 decisions (unchanged) · **0 closed** · 3 open.

### C. Unresolved requests register — status at 25 December 2026

| Ref | Request | Status at 25 Dec 2026 |
|---|---|---|
| U-01 | CR-001 C1–C4 | **Open / partial** — PR #14 open (A-02); retrospective review of PR #9 required |
| U-02 | CR-002 D1 — slug generation, uniqueness and tests | **Open** — A-04, target 27 Dec |
| U-03 | CR-002 D2 — retrospective review of PR #10 / `605dff1` | **Open** |
| U-04 | CR-002 D4 — serializer contract check | **Open** |
| U-05 | CR-003 E1–E4 — remaining tests and evidence | **Open / partial** — 13 workspace tests verified; frontend tests in PR #14; auth tests required (E1) |
| U-06 | CWS-DOC-004 / DOC-005 — change log and CR forms in `/docs/change_control/` | **Partly met** — files exist (PR #12), but the change log is stale (PR #9 still "open"), the 21 Dec decisions are not transferred and the CI IDs conflict with the repository register; F-28 |
| U-07 | F-14 — CCB decision on security findings | **Open** — Trivy report unchanged (52 findings, 45 HIGH, 7 CRITICAL at `a088fc3`); remediation assigned to Ekram Jemal (A-05: PR 27 Dec, merged 28 Dec); CCB decision A-08 on 26 Dec |

New unresolved items raised after 21 December are tracked as findings F-20 to F-30 in the CWS-AUD-001 addendum and as actions A-01 to A-14 in CWS-COORD-001 §7.

### D. Compliance observations — update

| Ref | Observation | Evidence at 25 Dec 2026 | Assessment | Action |
|---|---|---|---|---|
| O-1 | PR #9 (CR-001) opened before the CCB decision | Regularised by the conditional approval; **but the PR was merged before C1–C3 were met** | Implementation ahead of approval; condition breach | Retrospective review of PR #9; no further merge ahead of conditions |
| O-2 | PR #10 merged before the CCB decision and without peer review | Still no human review on PR #10; no retrospective review recorded | Deviation persists | Retrospective review D2 |
| O-3 | No human approving review on PRs #3–#8 | Also true of PR #9, #11 and #12 | **Aggravated** — three further merges on 24 Dec with 0 human approving reviews: PR #9 and PR #11 merged by the CM (fira195), PR #12 self-merged by its author (fira195) 14 seconds after opening (F-18) | Retrospective review notes by two non-authors for each of PRs #3–#5, #9, #10 (D2), #11, #12 — target 27 Dec (CWS-CCB-002 Paper 5) |
| O-4 | `main` branch unprotected | `protected: false` at 15:20–15:30 EAT; **branch protection enabled 25 Dec 2026, 15:44 EAT** (six `test (...)` Django CI checks strict; 1 approving review, stale reviews dismissed; conversation resolution; force-push/deletion blocked; `enforce_admins: true`; no bypass list) | **Corrected** — the 21 Dec corrective action was executed after the 24 Dec merges; the retrospective reviews remain open | Done 25 Dec (A-08). Adapt the `Commit scan report` job so the Trivy report is proposed by PR or uploaded as an artifact — no bypass (A-14, 27 Dec) |
| O-5 | PR #9 mixes code with documents and scripts | PR #9 merged with all 14 files | Scope-control risk realised | CM to record the disposition of the 10 Markdown documents and 2 scripts in the change log (C3 retrospective) |
| O-6 | No CR forms or change log in the repository | Files now exist (PR #12, `2b08c2d`) | Partly closed; content does not yet reflect the 21 Dec decisions or the 24–25 Dec events | Firaol: update change log and CR forms (A-07) |
| O-7 | Change log and CR forms state "Pending CCB confirmation" / "Pending CCB evidence" | `CHANGE-LOG.md` dated 21 Dec; CR forms: "Decision: Pending CCB confirmation" | The CCB decided on 21 Dec (this record); the CM artifacts misstate the decision status | Firaol: transfer the Section 7 decisions; date and reference CWS-CCB-001 (A-07) |

### E. Next CCB session — agenda (target 26 December 2026)

> **Session convened:** **CCB Session No. 2, 26 December 2026, 19:00 EAT (16:00 UTC)**, online; written positions on GitHub issue #15 (https://github.com/itsfornothing/Colab_Workspace/issues/15) by 18:00 EAT. Notice, Chair's decision papers (proposed resolutions, not yet adopted) and the minute template: **CWS-CCB-002** (`docs/change_control/CWS-CCB-002_CCB_Session_2026-12-26_Notice_Agenda_and_Decision_Papers_v1.0.md`), filed with this record in PR #16. No decision of Session No. 2 is recorded as taken in this addendum.

1. Confirm transfer of the 21 Dec decisions into `CHANGE-LOG.md` and the CR forms (O-7).
2. Security decision F-14: review Ekram Jemal's remediation plan and record the CCB decision (U-07), including the motion to open CR-004.
3. CCB disposition of BL1 (AUD-001) and of the misplaced lightweight tags `v1.0`, `BL2`, `v1.1` (AUD-002 / F-27).
4. CR status confirmation: CR-001 pending PR #14 review; CR-002 rework (D1); CR-003 auth tests required (E1, not waived).
5. Retrospective review notes for PRs #3–#5, #9, #11, #12 (branch protection on `main` was enabled on 25 Dec 2026, 15:44 EAT — see Paper 7).
6. Release and gate status; re-issue CWS-BLR-002 at Gate Review No. 2 (target 29 Dec 2026) when gates G1–G10 are met.
7. Procedural: branch-protection settings and the CI consequence for the `Commit scan report` job in `.github/workflows/sast.yml` (A-14).
