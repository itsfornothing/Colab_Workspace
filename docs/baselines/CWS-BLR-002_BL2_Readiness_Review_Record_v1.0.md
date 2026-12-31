# CWS-BLR-002 — Baseline 2 (BL2) Readiness Review Record

| Document control | |
|---|---|
| **Document title** | Baseline 2 (BL2) Readiness Review Record – Gate Review No. 1 |
| **Document ID / version** | CWS-BLR-002, version 1.0 |
| **Deliverable** | Deliverable 5 – Baseline Management (Team Lead review record) |
| **Prepared by** | Halid Mohammed (0616/15), Team Lead / Project Manager |
| **Date of review** | 21 December 2026 |
| **Governing SCMP** | CWS-SCMP-001 v1.1 – Section 6 (Baseline Management) |
| **Planned baseline** | **BL2** – working prototype after CR-001, CR-002 and CR-003 are implemented and verified (release v1.1) |
| **Related records** | CWS-CIR-001 v1.0 §7.2, CWS-CCB-001, CWS-BLR-001, CWS-RRC-001, CWS-AUD-001 |
| **Decision** | **BL2 NOT APPROVED – establishment blocked (0 of 3 CRs closed; gate criteria not met)** |

---

## 1. Purpose

This record is the Team Lead's readiness review of Baseline 2. It confirms whether the required baseline activities have been completed and enforces the rule that **BL2 must not be established before the approved changes (CR-001, CR-002, CR-003) are implemented and verified**.

Per CWS-CIR-001 §7.2, BL2 freezes all Pending BL2 CIs on the commit made after the three CRs are integrated. Acceptance requires: login, workspace list and workspace creation are demonstrated; each CR is verified by tests and linked to its merged pull request; the Team Lead approves the commit; and the Baseline 2 Record is completed.

## 2. Planned BL2 content (CWS-CIR-001 §7.2)

| Content | CIs | Planned version / status |
|---|---|---|
| Backend services (User, Workspace; Chat, Collaboration, Notification, Media) | CWS-SRC-001, SRC-008 | SHA @ v1.0 (base) → SHA at BL2 |
| Web client and file CIs | CWS-SRC-002, SRC-004 to SRC-007 | SHA @ v1.0 → SHA at BL2 |
| Shared utilities | CWS-SRC-003 | SHA at BL2 |
| Database models and migrations | CWS-DB-001 | SHA at BL2 |
| Deployment and gateway configuration | CWS-CFG-001 | SHA at BL2 |
| Automated tests | CWS-TST-001 | SHA at BL2 |
| Change Request Form and Change Log | CWS-DOC-004 | 1.1 at BL2 |
| Project README | CWS-DOC-002 | 1.1 at BL2 |
| Baseline 2 Record | CWS-REL-002 | 1.0 at BL2 |
| Release Notes v1.1 | CWS-REL-004 | 1.0 at BL2 / Release v1.1 |
| Fixes from CR-001, CR-002, CR-003 | affected CIs above | Implemented, tested and linked to merged PRs |

## 3. Gate criteria assessment (21 December 2026)

| # | Gate criterion (CWS-CIR-001 §7.2; SCMP §6) | Required evidence | Status at 21 Dec 2026 | Verdict | Owner |
|---|---|---|---|---|---|
| **G1** | BL1 approved and closed | CWS-BLR-001 conditions C-01 to C-06 closed; corrected tag; signed BL1 Record | BL1 approval **withheld** on 21 Dec 2026 (BL1-R-01 to R-07 open) | **NOT MET** | Firaol T., Fikir M., Halid M. |
| **G2** | Release v1.0 published as planned | Tag `v1.0`; REL-003 Release Notes with commit SHA; GitHub Release | No tag, no release (GitHub Releases: 0), no `/releases/`, REL-003 not created | **NOT MET** | Fikir M., Firaol T. |
| **G3** | CR-001 implemented, peer-reviewed, verified and merged | PR #9 merged after conditions C1–C4; verification record | PR #9 **open** (`9a814d1`); 0 human reviews; frontend testing and verification pending | **NOT MET** | Ekram T., Eyuel G/S. |
| **G4** | CR-002 implemented and verified (unique workspace slugs + validation, FR-CREATE-003) | Slug generation, uniqueness and tests merged on a `fix/*` branch; retrospective review of PR #10 | Unique-slug logic **not implemented** (`slug` stays NULL); PR #10 merged partially (`3d78480`); D1–D4 open | **NOT MET** | Ekram Jemal, Eyuel G/S. |
| **G5** | CR-003 complete: regression tests for the three core functions and the fixes pass in CI | Auth tests, workspace list/create regression tests, frontend validation tests, slug tests; CI green | **Partial:** 13 workspace-service tests merged and passing; auth, frontend, root-level regression and slug tests missing | **PARTIAL** | Eyuel G/S. |
| **G6** | All Pending BL2 CIs exist at registered paths; register versions/statuses updated | PCA path check; register v1.1 (README v1.1, change log v1.1); statuses "BL2 Approved" after approval | Revised register (25 CIs) not committed; path mismatches (DOC-001, REQ-001, REL-001, DES-001); DOC-004/005/006 missing; `/releases/` missing; README not at v1.1 | **NOT MET** | Firaol T., Fikir M. |
| **G7** | PCA and FCA executed; findings closed or formally accepted | CWS-DOC-007 audit report (2–3 pages); finding tracker closed | Only the pre-audit report CWS-VER-001 exists. CWS-AUD-001 tracker: 19 findings – 0 closed, 7 partially addressed, 12 open | **NOT MET** | Eyuel G/S., Halid M. |
| **G8** | Security findings reviewed by the CCB; release-blocking findings resolved or formally accepted | CCB decision record; clean scan or documented exception | Trivy report (21 Dec, `b9f6fa5`): **52 findings (45 HIGH, 7 CRITICAL)** across 7 images – `Django 5.2.17` `CVE-2026-132092` (CRITICAL) in six services and `PyJWT==2.13.0` `CVE-2026-102268` (CRITICAL) in `user_service`; SAST failing on PR #9, PR #10 and `main` | **NOT MET** | Halid M. (CCB), Ekram Jemal |
| **G9** | BL2 Record (REL-002) and Release Notes v1.1 (REL-004) completed with commit SHA | `docs/baselines/BL2_Record.docx`; `releases/RELEASE_NOTES_v1.1.md` | Not created | **NOT MET** | Fikir M. |
| **G10** | All three CRs closed with test evidence and linked to merged PRs | CWS-CCB-001 closure entries | **0 of 3 CRs closed** (all three open after the 21 Dec CCB session) | **NOT MET** | Halid M. |

**Gate result: 0 of 10 criteria met; 1 partial; 9 not met.**

### 3.1 What is genuinely in place (credit where due)

- `main` at `daf553f` passes **Django CI** for all six services; the 13 new workspace-service tests from PR #10 are merged and pass.
- PR #9 contains a complete frontend implementation of the create-workspace modal, validation and workspace switching, pending review and verification.
- The pre-audit report CWS-VER-001 is merged (`docs/ci_verification_report.md`) and the findings are assigned in CWS-AUD-001.
- The revised CI Register (25 CIs) has been drafted by the Configuration Manager and addresses several pre-audit findings; it needs to be committed.

None of these satisfies a BL2 gate on its own.

## 4. Decision

**BL2 is NOT approved for establishment.**

The Configuration Manager is directed **not to create tag `BL2` or tag `v1.1`** until this record is re-issued with every gate criterion met and the Team Lead's approval is signed.

**Justification.** CWS-CIR-001 §7.2 and SCMP §6 require the three approved CRs to be implemented and verified before BL2. Today: CR-001 is not merged or verified, CR-002's defining requirement (unique slugs) is not implemented, CR-003 is only partially delivered, BL1 itself is not approved, and no release notes or audit report exist. Establishing BL2 now would freeze a baseline containing unverified and incomplete changes and would make the BL2/v1.1 release non-reproducible.

## 5. Sequence to unblock BL2

| Step | Action | Owner | Target |
|---|---|---|---|
| 1 | Close BL1 conditions C-01 to C-06 (corrected tag, signed record, register committed, DOC-004/006 created, branch protection) | Firaol T., Fikir M., Halid M., Eyuel G/S. | 24–25 Dec 2026 |
| 2 | CR-001: peer review, verification record, CM scope note; merge PR #9 | Eyuel G/S., Ekram T., Firaol T. | 24 Dec 2026 |
| 3 | CR-002: implement slug generation, uniqueness and tests on a `fix/*` branch; retrospective review of PR #10; merge | Ekram Jemal, Eyuel G/S., Firaol T. | 26 Dec 2026 |
| 4 | CR-003: add authentication, workspace regression, frontend validation and slug tests; record evidence | Eyuel G/S., Ekram T., Ekram Jemal | 26 Dec 2026 |
| 5 | CCB decision on security findings F-14 (remediate or documented exception) | Halid M., Ekram Jemal | Before v1.0 |
| 6 | Release v1.0: REL-003 Release Notes with SHA, tag `v1.0`, GitHub Release (see CWS-RRC-001) | Fikir M., Firaol T., Halid M. | 26–27 Dec 2026 |
| 7 | Commit register v1.1 (README v1.1, change log v1.1); update versions/statuses | Firaol T., Fikir M. | 27 Dec 2026 |
| 8 | Formal PCA and FCA (CWS-DOC-007); close findings; re-audit | Eyuel G/S., Halid M. | 27–28 Dec 2026 |
| 9 | Complete REL-002 BL2 Record and REL-004 Release Notes v1.1 with the commit SHA | Fikir M. | 28 Dec 2026 |
| 10 | BL2 gate review No. 2 (this record re-issued); Team Lead approval; **then** CM creates `BL2` and `v1.1` on the same approved commit and publishes GitHub Release v1.1 | Halid M., Firaol T. | 28 Dec 2026 |

## 6. Re-review and approval sign-off

To be completed at Gate Review No. 2.

| Gate | G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Met? (Y/N) | | | | | | | | | | |

| Item | Value |
|---|---|
| Approved commit for BL2 / v1.1 | ____________________________________ |
| Tag `BL2` created by CM on | ____________________ (date) |
| Tag `v1.1` created by CM on | ____________________ (date) |
| **Re-review decision** | ☐ **BL2 APPROVED** ☐ BL2 not approved |

| Role | Name | Signature | Date |
|---|---|---|---|
| Team Lead / PM (approver) | Halid Mohammed | | |
| Configuration Manager | Firaol Tsegaye | | |
| Release / Documentation Owner | Fikir Mekonen | | |
| Reviewer / Tester (concurrence) | Eyuel G/Selassie | | |

*Evidence captured on 21 December 2026 from `itsfornothing/Colab_Workspace` (`main` = `b9f6fa5`; Django CI and PR evidence at `daf553f`).*

---

## Addendum — gate re-check at 25 December 2026

> Gate Review No. 1 (21 Dec 2026) found 0 of 10 criteria met. This addendum re-checks the gates against `main` = `2b08c2d` (24 Dec 2026, 20:46 EAT), PR #13 head `c107c84` and PR #14 head `bb5c5f9` (captured 25 Dec 2026, 12:20–12:30 UTC); branch protection enabled and re-captured 12:44–12:48 UTC (15:44–15:48 EAT). The decision is unchanged: **BL2 is NOT APPROVED and must not be established or tagged.** Detail: CWS-COORD-001; tracker: CWS-AUD-001 (25 Dec addendum); CCB Session No. 2 (26 Dec, 19:00 EAT): CWS-CCB-002 (GitHub issue #15).

### 1. Gate criteria — status at 25 December 2026

| # | Gate criterion | Evidence at 25 Dec 2026 | Verdict | Owner |
|---|---|---|---|---|
| **G1** | BL1 approved and closed | BL1 approval withheld; `BL1-BASELINE-RECORD.md` (PR #12) now records "NOT CONFIRMED / WITHHELD pending reconciliation" (BL1-F-01..BL1-F-05); no corrected tag; C-01..C-06 open/partial (CWS-BLR-001 addendum) | **NOT MET** | Firaol, Fikir, Halid |
| **G2** | Release v1.0 published as planned | Tag `v1.0` exists but is a **lightweight** tag on `f026484` (PR #2, 2 May 2026) — unapproved and inconsistent with CWS-CIR-001 §7; no release notes on `main` at `/releases/`; 0 GitHub Releases; release docs are on an unmerged branch (F-27, F-29) | **NOT MET** | Fikir, Firaol |
| **G3** | CR-001 implemented, peer-reviewed, verified and merged | PR #9 merged as `feb8e51` on 24 Dec 20:27 EAT by the CM (fira195) with 0 human approving reviews, C1–C3 not evidenced. Reviewer found 3 defects on 25 Dec (React Query v5 API misuse, untrimmed validation, navigation before switch completes — F-23/AUD-004). Fix PR #14 (`bb5c5f9`, 13 Jest tests) is open awaiting review; 6/6 Django CI jobs pass; the 8 failing SAST checks are pre-existing on `main` | **NOT MET** | Ekram T., Eyuel |
| **G4** | CR-002 implemented and verified (unique workspace slugs + validation) | `create_workspace_service()` still sets no `slug`; the Reviewer confirmed `slug: None` live; PR #10 delivered only the validation part; D1–D4 open | **NOT MET** | Ekram Jemal, Eyuel |
| **G5** | CR-003 complete: regression tests for the three core functions and fixes pass in CI | **Runtime evidence now exists:** workspace-service 13/13 PASS in `python:3.13-slim` (25 Dec, PR #13); root static tests 2/2 + 11/11 PASS on Python 3.14; Jest 15 suites / 319 tests PASS (WebRTC only). PR #14 adds 13 picker tests (author-reported pass, pending review). **Still missing:** auth tests in `services/user_service/` (0 tests; Team Lead decision: required, not waived), slug tests, the SRS-named `tests/test_auth.py`, `test_ws.py`, `test_create.py` | **PARTIAL** | Eyuel, Ekram Jemal, Ekram T. |
| **G6** | All Pending BL2 CIs exist at registered paths; register versions/statuses updated | `docs/change_control/` now exists (PR #12) but the change log is stale and its IDs conflict with the repository register copy; revised 25-CI register still not committed; DOC-006 `/src/SOURCE_MAP.md` absent; `/releases/` absent on `main`; README not v1.1; path mismatches remain (F-06, F-28) | **NOT MET** | Firaol, Fikir |
| **G7** | PCA and FCA executed; findings closed or formally accepted | Preliminary PCA/FCA issued as **PR #13** (`c107c84`, open, 0 reviews): draft audit report "HOLD", findings AUD-001..AUD-016 (7 critical, 7 major, 1 minor open; 1 closed). Not merged; not the final CWS-DOC-007. Tracker re-checked 25 Dec: 30 findings, 0 closed | **NOT MET** | Eyuel, Halid |
| **G8** | Security findings reviewed by the CCB; release-blocking findings resolved or formally accepted | Trivy report at `a088fc3`: **52 findings (45 HIGH, 7 CRITICAL)** across 7 images — unchanged; `Dependency audit` and the 7 `Trivy image scan` checks fail on `main` `2b08c2d` **and** on PR #14. Remediation assigned to Ekram Jemal (A-05: Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, PyJWT 2.14.0, psycopg[binary] 3.2.13, gateway base refresh; PR 27 Dec, merged 28 Dec); CCB decision A-08 on 26 Dec | **NOT MET** | Halid (CCB), Ekram Jemal |
| **G9** | BL2 Record (REL-002) and Release Notes v1.1 (REL-004) completed with commit SHA | `docs/baselines/BL2-BASELINE-RECORD.md` added 24 Dec (PR #12, revised `7583961`) as "**Candidate — pending completion and approval**", candidate commit `a088fc3` (already behind `main`), approval fields Pending, final tag/SHA/date pending. Release docs (`docs/releases/v1.1-RELEASE-NOTES.md`) exist only on unmerged `feature/srs-cws-req-001` (`90d4287`) and are inconsistent with the register; REL-004 not on `main` | **NOT MET** | Fikir, Firaol |
| **G10** | All three CRs closed with test evidence and linked to merged PRs | 0 of 3 CRs closed (CWS-CCB-001 25 Dec addendum) | **NOT MET** | Halid |

**Gate result at 25 Dec 2026: 0 of 10 criteria met; 1 partial (G5); 9 not met.** Unchanged from Gate Review No. 1.

### 2. New critical-path findings since Gate Review No. 1

| Ref (CWS-AUD-001 addendum) | Finding | Owner | Target |
|---|---|---|---|
| F-20 / AUD-014 | Web client cannot boot: leftover `src/App.js` shadows `App.jsx`; JSX in `hooks/useAuth.js`; Vite port 3000 vs CORS 5173; `VITE_API_URL` points at :8000 | Ekram Tofik (A-09) | 27 Dec |
| F-21 / AUD-015 | Gateway `location = /auth` returns HTTP 500 on protected routes (`Host: auth_service` → Django `DisallowedHost`) — persists after PR #11 | Ekram Jemal (A-06) | 27 Dec |
| F-22 / AUD-003 | CR-002 unique slugs still not implemented (`slug: None` live) | Ekram Jemal (A-04) | 27 Dec |
| F-23 / AUD-004 | CR-001 implementation merged with three defects (PR #9); fix in PR #14 open | Ekram Tofik / Eyuel (A-02) | 26 Dec |
| F-27 / AUD-002 | Misplaced lightweight tags `v1.0`, `BL2`, `v1.1` | Firaol / CCB (A-07, A-08) | 26 Dec |
| F-18 | Three further merges on 24 Dec with 0 human approving reviews (PR #9 and #11 merged by the CM; PR #12 self-merged by its author); **branch protection enabled 25 Dec 15:44 EAT** — retrospective reviews still open | Halid (A-08) / Eyuel | 26–27 Dec |

### 3. What is genuinely in place at 25 December 2026

- `docs/change_control/CHANGE-LOG.md` and the three CR forms exist on `main` (PR #12) — a real step on F-02; the BL1 record now states the withholding; the BL2 candidate record exists and correctly warns it must not be tagged.
- `Modal.jsx` wiring merged (PR #9, `feb8e51`) — F-05 addressed in code; functional verification is blocked by F-20, F-21 and F-23.
- `workspace-service` tests verified at runtime (13/13); root tests 2/2 + 11/11; Jest 319/319; PR #14 adds 13 picker tests; gateway CORS/routing change merged (PR #11).
- Preliminary PCA/FCA (PR #13) provides 27 PCA checks and FCA evidence with one screenshot; the audit is now evidence-based and actionable.

None of these closes a gate.

### 4. Decision and next review

**BL2 remains NOT APPROVED.** The existing `BL2` and `v1.1` tags (lightweight, `492f5f4`, 7 Dec 2026) do **not** represent an approved BL2 and must not be cited as the baseline. The BL2 candidate commit will be re-identified at Gate Review No. 2.

**Gate Review No. 2 target: 29 December 2026** (moved from 28 Dec to allow the remediation PRs targeting merge on 28 Dec and the re-audit). Re-issue this record with every gate met and the sign-off table in Section 6 completed only after: BL1 conditions closed and corrected tag; PR #14 reviewed and merged and CR-001 verified; CR-002 slug PR merged; CR-003 auth tests merged; security PR merged with the 8 checks green; revised register, Source Map and release documents on `main` at registered paths; final PCA/FCA (CWS-DOC-007) issued after re-audit and findings closed or accepted; all three CRs closed.

The sign-off table in Section 6 remains blank.

---

## Addendum — Gate Review No. 2, held 31 December 2026 (scheduled 29 December 2026)

> Gate Review No. 2 was scheduled for 29 December 2026, 19:00 EAT (25 December addendum). No review record was produced on 29 December and no repository change occurred on 29–30 December. The review was held on **31 December 2026** from live evidence captured 07:08–07:28 UTC (10:08–10:28 EAT); the result was posted on GitHub issue #15 as **"Gate Review No. 2 — 29 December 2026"** (comment 8247547849, 31 Dec 07:24:45 UTC). Local evidence archive: `evidence/2026-12-31_github/` (not committed). CCB Session No. 3 was convened on issue #15 the same day (comment 8247523982); see CWS-CCB-003. The 21 December 2026 decision and the 25 December 2026 re-check are unchanged; this addendum re-assesses the gates and records the Team Lead's decision. No CCB approval is recorded in this addendum.

### 1. Repository state at 31 December 2026

| Item | State at 31 December 2026 |
|---|---|
| `main` | `5c605e81cd93fe83d646d35320919f7fb6bf620a` — merge of PR #25 (`itsfornothing`, 31 Dec 07:18:59 UTC), after PR #24 (`04d19f9746c02c9c425197ff5684055541ee9746`, merged by `fira195` 31 Dec 06:22:53 UTC) |
| Merges since 25 December | 28 Dec: PR #14 `381654d2`, PR #17 `4bdc9bf0`, PR #20 `32e828d3`, PR #21 `52879e3d`, PR #23 `19c6e037`, PR #22 `01bbef62`; 31 Dec: PR #24 `04d19f97`, PR #25 `5c605e81`. PR #16 closed 28 Dec; PR #19 closed 31 Dec as superseded by #25 (commit `1c384c4` is in `main` via #25; no separate merge commit) |
| Open PRs | **2** — #18 (`3b87f324`, `CHANGES_REQUESTED`, 1 unresolved thread, based on `2b08c2d`); #13 (`c107c840`, `CHANGES_REQUESTED`, based on `2b08c2d`) |
| Checks on `main` `5c605e81` | 19 check runs: **11 SUCCESS** (all six required `test (...)` jobs + CodeQL/Semgrep/Bandit etc.), **8 FAILURE** (`Dependency audit` + 7 `Trivy image scan`); `Django CI` run 52922440566 success; `SAST` run 52922440592 failure |
| Tags | `BL1` annotated object `158c6506601dadf2e88929b08af70ab558f327b5` → target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` (tagger `Ekram-ekiti`, 7 Dec, unsigned); `BL2` and `v1.1` lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`; `v1.0` lightweight → `f026484e46d28c9daa13144bc5a6741b66929b6b` — **unchanged, not moved** |
| GitHub Releases / deployments | **0** releases; **0** deployments |
| Branch protection | Unchanged: strict required contexts = six `test (...)` jobs; 1 approving review; dismiss stale reviews; conversation resolution required; `enforce_admins: true`; no bypass list |
| CR status | CR-001, CR-002, CR-003 all **OPEN** (0 of 3 closed); no CR-004 exists |
| Security report | `security-reports/trivy.txt` last updated at `a088fc3` (24 Dec): **52 findings (45 HIGH, 7 CRITICAL)** across 7 images |

### 2. Gate criteria — status at 31 December 2026

| # | Gate criterion | Evidence at 31 December 2026 | Verdict | Owner |
|---|---|---|---|---|
| **G1** | BL1 approved and closed | BL1 approval **withheld**. **C-02 met** (`docs/change_control/` and `/src/SOURCE_MAP.md` merged, PR #23); **C-05 partial** (branch protection active since 25 Dec; @Eyuel763 posted seven retrospective review notes on 28 Dec for PRs #3–#5 and #9–#12 — a single reviewer, not the two non-author reviewers required by Paper 5); C-01 (revised CI Register), C-03 (corrected tag), C-04 (completed/signed BL1 Record), C-06 (register statuses) open. `BL1` tag unchanged | **NOT MET** | Firaol, Fikir, Halid, Eyuel |
| **G2** | Release v1.0 published as planned | No release. `v1.0` remains an unapproved lightweight tag on `f026484`; `releases/RELEASE_NOTES_v1.0.md` (REL-003) merged via PR #21 but **Draft**, commit SHA blank, follow-ups open; GitHub Releases **0** | **NOT MET** | Fikir, Firaol |
| **G3** | CR-001 implemented, peer-reviewed, verified and merged | PR #14 merged `381654d2` (28 Dec) after @Eyuel763 approval 6515487652 (3 defects fixed, 13 tests); PR #22 merged `01bbef62` (LoginPage validation, 8/8 tests); PR #25 merged `5c605e81` (frontend gateway/auth routing, CRA leftovers removed, tests; 59 files +4117/−249; local run at pre-update head `21e02e4`: 36 suites passed / 2 skipped, **442 tests passed / 9 skipped**, `npm run build` passed). **Still absent:** post-merge functional verification, CM disposition of PR #9's 10 Markdown + 2 PowerShell files, CCB closure; no live E2E | **PARTIAL** | Ekram T., Eyuel, Firaol |
| **G4** | CR-002 implemented and verified (unique workspace slugs) | Not implemented on `main`. PR #18 (`3b87f324`, base `2b08c2d`) open with `CHANGES_REQUESTED` and 1 unresolved thread: `_generate_unique_slug()` lacks race/`IntegrityError` handling; rename behaviour (`PATCH /api/workspaces/<id>/`) and tests missing | **NOT MET** | Ekram Jemal, Eyuel |
| **G5** | CR-003 complete: regression tests for the three core functions and fixes pass in CI | **Progress:** PR #24 merged `04d19f97` (31 Dec) — `services/user_service` auth/profile tests, 3 files +479/−3, 18 test methods (`app/tests.py` 15, `accounts/tests.py` 3); workspace-service 13 tests; frontend validation/routing tests (PR #14/#22/#25; 442 passed locally). **Still missing:** slug tests (only in unmerged PR #18), SRS-named root tests, live E2E, CCB acceptance | **PARTIAL** | Eyuel, Ekram Jemal, Ekram T. |
| **G6** | All Pending BL2 CIs exist at registered paths; register versions/statuses updated | `/releases/` (RELEASE-REGISTER, REL-003, REL-004) merged via PR #21; `/src/SOURCE_MAP.md` merged via PR #23; `docs/audit/` present. **Still open:** revised 25-CI register not committed (`docs/CWS-CIR-001_v1.0.docx` is the earlier issue); register versions/statuses not updated; `CHANGE-LOG.md` v1.1 (28 Dec) predates PR #24/#25; README not v1.1; path/name mismatches remain | **NOT MET** | Firaol, Fikir |
| **G7** | PCA and FCA executed; findings closed or formally accepted | PR #13 (`c107c840`) unchanged since 28 Dec, `CHANGES_REQUESTED`: still headed `CWS-AUD-001`, audits the 25 Dec snapshot, lacks live E2E, findings/body mismatch. No final `CWS-DOC-007` on `main`. Tracker: 30 findings, **0 formally closed** pending re-audit (CWS-AUD-001 Addendum 3) | **NOT MET** | Eyuel, Halid |
| **G8** | Security findings reviewed by CCB; release-blocking findings resolved or formally accepted | Tracked report unchanged: **52 findings (45 HIGH, 7 CRITICAL)** across 7 images (Django 5.2.17, DRF 3.15.2, msgpack 1.2.1, PyJWT 2.13.0, Alpine 3.24.4). 8 checks still fail on `main`. PR #18 head `3b87f324` is green on all 8 (22 success / 1 skipped; Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, psycopg[binary] 3.2.13, PyJWT 2.15.0, gateway `Host $http_host`, base-image refresh) but is unmerged; gateway `/auth` on `main` still lacks `Host $http_host`. **No CCB decision on F-14** (Session No. 2 no quorum; Session No. 3 notice only) | **NOT MET** | Halid (CCB), Ekram Jemal |
| **G9** | BL2 Record (REL-002) and Release Notes v1.1 (REL-004) completed with commit SHA | `docs/baselines/BL2-BASELINE-RECORD.md` still **NOT APPROVED**, candidate `32e828d` (stale); `releases/RELEASE_NOTES_v1.1.md` exists (PR #21) as Draft with commit SHA to be recorded after BL2, auth-tests line stale; 0 releases | **NOT MET** | Fikir, Firaol |
| **G10** | All three CRs closed with test evidence and linked merged PRs | **0 of 3 CRs closed** (CR-001, CR-002, CR-003 all OPEN). CWS-CCB-001 (21 Dec) remains the only recorded CCB decisions; Session No. 2 minute: no quorum/no decisions; no CR-004 | **NOT MET** | Halid |

**Gate result at 31 December 2026: 0 of 10 criteria met; 2 partial (G3, G5); 8 not met.** The overall result is unchanged from Gate Review No. 1 and the 25 December re-check; implementation, test, documentation and review evidence increased substantially (PRs #14, #17, #20, #21, #22, #23, #24, #25 merged; release notes and Source Map on `main`; auth tests merged; frontend gateway/auth routing and tests merged), but no gate is fully met.

### 3. New evidence since 25 December 2026

| PR / event | Date / SHA | What it contributes | What remains open |
|---|---|---|---|
| PR #14 — CR-001 fixes (author Ekram Tofik) | Merged `381654d2` (28 Dec); approved by `Eyuel763` (review 6515487652) | React Query v5 API, trimmed validation, await switch; 13 Jest tests | CR-001 post-merge verification, PR #9 retrospective/CM disposition, CCB closure |
| PR #17 — SAST workflow artifact (author `fira195`) | Merged `4bdc9bf0` (28 Dec); approved by `fira195` | `Publish scan report` job; artifact `trivy-scan-report` verified on `main` | 8 SAST checks still failing (dependency/image fixes in PR #18) |
| PR #20 — CCB Session No. 2 minute + 27 Dec checkpoint records | Merged `32e828d3` (28 Dec); approved by `fira195` | 7-record set superseding PR #16 (closed) | — |
| PR #21 — REL-003, REL-004, RELEASE-REGISTER (author Fikir Mekonen) | Merged `52879e3d` (28 Dec); approved by `fira195` and `itsfornothing` (review 6530811847) | `/releases/` populated | Draft release notes; 3 non-blocking follow-ups (CI IDs, #14/#9 attribution, v1.0 auth-tests scope); tag/release not approved |
| PR #23 — Source Map, BL1/BL2 records, CHANGE-LOG v1.1 | Merged `19c6e037` (28 Dec); approved by `itsfornothing` (review 6530885027) | `/src/SOURCE_MAP.md` (CWS-DOC-006); reconciled BL1/BL2 records and change log | Addresses C-02 only; C-01, C-03–C-06 open |
| PR #22 — LoginPage validation + tests | Merged `01bbef62` (28 Dec); approved by `itsfornothing` (review 6530950678) | LoginPage validation tests 8/8; full Jest 17 suites / 340 tests at that time | Partial AUD-005; auth tests/E2E still open |
| @Eyuel763 retrospective review notes | 7 comments on 28 Dec, 18:46–19:01 UTC (PRs #3–#5, #9–#12; PR #12 note posted on PR #11) | Late retrospective review evidence for C-05 | Single reviewer, not the two non-author reviewers required by Paper 5; defects/follow-ups recorded (AUD-004, AUD-005, AUD-010, AUD-012, AUD-014, AUD-015) |
| PR #24 — `user_service` auth/profile tests (author Eyuel) | Merged `04d19f97` (31 Dec, 06:22:53 UTC); approved by `fira195` 06:22:31 UTC | 3 files +479/−3; 18 test methods; clears automated-test part of CR-003 E1 | CR-003 still needs slug tests, E2E and CCB acceptance |
| PR #25 — frontend gateway/auth routing (author Ekram Tofik) | Merged `5c605e81` (31 Dec, 07:18:59 UTC); approved by `itsfornothing` 07:18:44 UTC (review 6571520067) after branch update `adaf3a06` | 59 files +4117/−249; 8 commits; Vite proxy + gateway HTTPS origin; axios refresh queue; auth provider/router fixes; CRA leftovers removed; `start-project.ps1` updates existing `.env`; Vercel SPA rewrite; 3 CodeQL/Semgrep threads resolved; local Jest 36 suites passed / 2 skipped (442 passed / 9 skipped), build passed | Non-blocking follow-ups: live E2E, stale PR-body paragraph on CRA leftovers, backend/gateway gaps (docs/collab, chat detail/DELETE message, WS auth/calls, media calls route, `document_count`), bundle-size warning |
| PR #19 — Vite startup fix | Closed 31 Dec; superseded by #25 | Commit `1c384c4` is in `main` via #25 | Live E2E still outstanding |

### 4. Decision and next steps

**BL2 is NOT APPROVED.** Gate Review No. 2 result: **0 of 10 gate criteria met (2 partial — G3, G5; 8 not met)**.

- The Configuration Manager is directed **not to create tag `BL2` or tag `v1.1`** and not to move, delete or recreate any existing tag; the existing lightweight `BL2`, `v1.1` and `v1.0` tags are unapproved and must not be cited as approved baselines/releases.
- **BL1 remains WITHHELD**; **v1.0 remains NOT READY**; **v1.1 remains BLOCKED**.
- The Section 6 re-review fields and sign-off remain **blank**; no baseline approval was given or recorded. Any approval requires a recorded CCB decision; CWS-CCB-001 (21 Dec) remains the only decision record, Session No. 2 had no quorum, and Session No. 3 (notice 31 Dec, issue #15 comment 8247523982) has no member positions recorded as of this addendum.
- **Re-review trigger:** closure of PR #18 (CR-002 D1/rename/tests, gateway `Host`, dependency/image remediation) with the 8 checks green on `main`; a final CWS-DOC-007 audit after a recorded live E2E; and a quorate CCB decision on the resulting evidence.

| Open gate dependency | Required action | Owner |
|---|---|---|
| G4, G8, part of G5 | PR #18: fix CR-002 D1 race/`IntegrityError` + rename behaviour/tests, resolve the inline thread, replace stale PR body, record migration assessment/NULL backfill, remove CR-004 citation, update branch onto `5c605e81`, re-request review | Ekram Jemal; review Eyuel/Halid |
| G7, G5, G3 | PR #13: re-audit at `5c605e81`, reissue as final **CWS-DOC-007**, record live gateway E2E (after PR #18 merges and env configured); no claim of E2E from unit tests | Eyuel; Halid |
| G1, G6 | Revised CI Register at registered path; BL1 record completion/re-review (corrected tag only after C-01/C-05); second non-author retrospective confirmation; register/README/release notes updates | Firaol, Fikir, Eyuel |
| G10, all | CCB Session No. 3 written positions on Papers 1–5; CR-001/002/003 closure decisions only after evidence is merged and verified | Halid (Chair), all members |
| G2, G9 | Release notes completion, commit SHA, annotated tags and GitHub Releases only after BL1/BL2 approval and CCB decision | Fikir, Firaol |

### 5. Closure of PR #13 and PR #18 — later on 31 December 2026

> After the gate review above was posted (issue #15 comment 8247547849, 07:24:45 UTC), the Chair closed the two remaining open pull requests **without merging**. This is an administrative action of the Chair, **not a CCB decision**; the gate result below does not change.

| PR | Closed (UTC) | Head / base | Closure comment | Effect on the gates |
|---|---|---|---|---|
| **#13** — preliminary PCA/FCA (author Eyuel763) | 2026-12-31 07:35:50 UTC | `c107c840` / `2b08c2d` | 8247763807 (posted 07:35:48 UTC) | Not merged; no approval; no finding closed. **G7 remains NOT MET**; G3/G5 remain partial. Final **CWS-DOC-007** must come in a new PR after live E2E |
| **#18** — CR-002 slugs + security/infrastructure (author EkramJemalH) | 2026-12-31 07:35:53 UTC | `3b87f324` / `2b08c2d` | 8247764241 (posted 07:35:49 UTC) | Not merged; no approval; CR-002 stays OPEN. **G4 and G8 remain NOT MET**; G5 remains partial. A new PR must carry the CR-002 race/rename work and the dependency/image/gateway remediation |

**Gate result unchanged: 0 of 10 met; 2 partial (G3, G5); 8 not met.** Closing the PRs does not meet any gate, close any CR or finding, or change `main` (`5c605e81`), the 8 failing checks (`Dependency audit` + 7 `Trivy image scan`), tags, releases (0) or deployments (0). At 07:38 UTC no replacement PR existed; the only open PR was records PR #26.

### 6. Update — PR #18 reopened (31 December 2026, 07:41–07:42 UTC)

On the Chair's review-and-merge recommendation, **PR #18 was reopened at 07:41 UTC** and its branch updated onto current `main` `5c605e81` (head `3b87f324` → `a72e97adcd`; 5 commits, 11 files +74/−28). Its title and description were corrected (stale PR #9 frontend text and the non-existent CR-004 citation removed), reviewers `fira195` and `Eyuel763` were requested, and the action was recorded in PR #18 comment 8247893194 and issue #15 comment 8247893727. **PR #13 remains closed without merge** and still requires a new PR for final `CWS-DOC-007` after live E2E.

**Gate result still unchanged: 0 of 10 met; 2 partial (G3, G5); 8 not met.** PR #18 is **not approved**; the requested changes of 28 December still stand (D1 race/`IntegrityError`, rename behaviour/tests, migration/NULL-backfill assessment, unresolved thread `services.py:31`), and check runs were queued on `a72e97adcd` at capture. CR-002 remains OPEN; `main` still fails the 8 checks until a fix is approved and merged. Re-review is due after PR #18 is fixed/approved/merged and final CWS-DOC-007 is filed with live E2E evidence and a quorate CCB decision.
