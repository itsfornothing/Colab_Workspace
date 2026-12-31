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
