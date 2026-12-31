# CWS-CCB-003 — Change Control Board Session No. 3: Notice, Agenda and Decision Papers

| Document control | |
|---|---|
| **Document title** | Change Control Board (CCB) Session No. 3 — Notice, Agenda and Decision Papers |
| **Document ID / version** | CWS-CCB-003, version 1.0 |
| **Deliverable** | Deliverable 4 – Change Control (CCB session record; companion to CWS-CCB-001 and CWS-CCB-002) |
| **Prepared and convened by** | Halid Mohammed (0616/15), Team Lead / Project Manager, Chair of the Change Control Board |
| **Date of issue** | 31 December 2026 |
| **Minute recorded** | 31 December 2026, 07:31:31 UTC (10:31:31 EAT) — posted on GitHub issue #15 as comment 8247679862, from the written record: **no member written positions recorded; quorum not met; no decisions taken** |
| **Session** | **31 December 2026**, asynchronous written session on GitHub issue #15 (https://github.com/itsfornothing/Colab_Workspace/issues/15); notice posted 07:23:32 UTC (comment 8247523982) |
| **Governing SCMP** | CWS-SCMP-001 v1.1 — Sections 2 (CCB), 4 (Branching), 5 (Change Control) |
| **Distribution** | CCB: Firaol Tsegaye (CM), Ekram Tofik, Ekram Jemal, Eyuel G/Selassie; copy: Fikir Mekonen |
| **Evidence snapshot** | 31 Dec 2026, 07:08–07:28 UTC: `main` = `5c605e81cd93fe83d646d35320919f7fb6bf620a` (merge of PR #25, 07:18:59 UTC), after PR #24 (`04d19f97`, 06:22:53 UTC); 11 check runs SUCCESS / 8 FAILURE on `main`; open PRs #13 and #18; tags unchanged; releases 0 |
| **Status** | **Session opened 31 December 2026; quorum NOT met on the written record at the time of this record; NO decisions recorded.** Papers 1–5 remain **deferred / not minuted**. The 21 December 2026 decisions (CWS-CCB-001) remain the only CCB decisions on record; the CCB Session No. 2 minute (CWS-CCB-002: no quorum, no decisions) stands. |

> **Record note.** This document records the notice, decision papers and the written-record outcome of CCB Session No. 3. It records **no decision as taken**: no member other than the Chair had posted a written position or attendance by the time the written record was closed for this record, and quorum requires the Chair + Configuration Manager + owner of the affected CI (with the Reviewer / Tester where testing is affected). Any positions subsequently posted on issue #15 should be added to the live minute there; the filed record is not to be altered to imply decisions that were not taken.

---

## 1. Notice of meeting

1. The Chair convenes **CCB Session No. 3** as an asynchronous written session on **GitHub issue #15**, opened **31 December 2026, 07:23:32 UTC (10:23:32 EAT)** (comment 8247523982). The session is convened to conclude the semester's change-control decisions on the Gate Review No. 2 evidence and the merged PRs #14–#25.
2. Members record attendance and their position on each paper as comments on **GitHub issue #15**. Written positions have the same standing as attendance for quorum purposes. Silence is not consent; no decision is recorded without written member positions.
3. **Quorum and decision rules** (SCMP §2.1, §4, §5.1; CWS-CCB-001 §2): quorum is the Chair + Configuration Manager + owner of the affected CI; the Reviewer / Tester takes part whenever testing is affected (all items of this session). No significant change is approved by its author alone. Decisions are Approved, Approved with conditions, Rejected or Deferred.
4. **Confirmation of previous minutes.** CWS-CCB-001 (21 December 2026) is the record of Session No. 1 and stands as recorded. The CCB Session No. 2 minute (CWS-CCB-002, recorded 27 December 2026) stands: quorum not met, no decisions, Papers 1–7 deferred / not minuted. The Configuration Manager's written positions of 28 December 2026 (issue #15 comment 8144005602) are recorded as late written positions on Session No. 2, not as decisions (Chair's note 8151744936, 28 Dec 2026). No CR-004 exists.
5. Each decision is to be minuted in Section 5 with the paper reference, the resolution as adopted, the vote and the owner/date of each action. No vote was taken.

## 2. Attendance and quorum (recorded from the written record, 31 December 2026)

| CCB role | Member | Attendance / written position | Signature | Date |
|---|---|---|---|---|
| Chair | Halid Mohammed | Convened the session: notice 8247523982 (31 Dec 07:23:32 UTC) and posted the Chair's own positions on Papers 1–5 (Approve as proposed); Gate Review No. 2 result posted at 07:24:45 UTC (comment 8247547849) | | 31 Dec 2026 |
| Configuration Manager | Firaol Tsegaye | **No written position recorded** on issue #15 for Session No. 3 at the time of this record (last comment by fira195 on issue #15 is 28 Dec 08:17:07 UTC, Session No. 2 positions) — **required for quorum** | | |
| Owner, frontend CIs | Ekram Tofik | **No written position recorded** on issue #15 for Session No. 3 at the time of this record | | |
| Owner, backend / database / infrastructure CIs | Ekram Jemal | **No written position recorded** on issue #15 for Session No. 3 at the time of this record | | |
| Reviewer / Tester | Eyuel G/Selassie | **No written position recorded** on issue #15 for Session No. 3 at the time of this record | | |
| Copy (non-voting) | Fikir Mekonen | **No written position recorded** on issue #15 for Session No. 3 at the time of this record | | |

**Quorum met: NO.** The Chair convened the session and recorded his own positions; no other member had posted a written position or attendance on issue #15 as of this record. **Agenda adopted:** not put to a vote. **Decisions recorded:** none.

## 3. Agenda

| Paper | Subject | Linked records |
|---|---|---|
| 1 | Gate Review No. 2 and baseline/release status (BL1, BL2, v1.0, v1.1, tags) | CWS-BLR-002 addendum; CWS-BLR-001 addendum 2; CWS-RRC-001 addendum 2; issue #15 comment 8247547849 |
| 2 | CR-001, CR-002, CR-003 closure | CWS-CCB-001; CWS-COORD-001 §11; CHANGE-LOG v1.1 |
| 3 | Security remediation (F-14 / AUD-011) and the eight failing checks on `main` | CWS-BLR-002 G8; CWS-RRC-001 R1.4; PR #18 |
| 4 | Audit report CWS-DOC-007 and live E2E evidence | CWS-BLR-002 G7; CWS-AUD-001 Addendum 3; PR #13 |
| 5 | Retrospective reviews (C-05) and records status | CWS-CCB-002 Paper 5; CWS-BLR-001 addendum 2; CWS-AUD-001 Addendum 3 |

## 4. Decision papers (Chair's text as posted on issue #15, 31 December 2026)

### Paper 1 — Gate Review No. 2 and baseline/release status

Adopt the Gate Review No. 2 re-assessment of 31 December 2026 against live evidence at `main` = `5c605e81`:

- **BL1:** approval remains **WITHHELD** — C-02 met (`docs/change_control/` and `/src/SOURCE_MAP.md` merged); C-05 partial (branch protection in place; seven retrospective review notes posted by @Eyuel763 on 28 Dec, single reviewer rather than two non-author reviewers); C-01, C-03, C-04, C-06 open; `BL1` tag untouched.
- **BL2:** **NOT APPROVED** — gate result **0 of 10 met, 2 partial (G3, G5), 8 not met**; no `BL2` tag is to be created, and the held Gate Review No. 2 is recorded without approval.
- **v1.0:** **NOT READY** (R1.1–R1.7 open or partial); **v1.1:** **BLOCKED by BL2**.
- Existing lightweight tags `v1.0`, `BL2`, `v1.1` remain unapproved; **no tag is to be moved, deleted or recreated** without a recorded CCB decision.

**Chair's proposed resolution:** Approve Paper 1 as recorded. **Chair's position:** Approve. **Recorded outcome:** no member positions; not decided (deferred / not minuted).

### Paper 2 — CR-001, CR-002, CR-003 closure

- **CR-001:** implementation and fixes merged (PR #14 `381654d2`; frontend routing/tests in PR #25 `5c605e81`); post-merge verification, CM disposition of PR #9's documentation/scripts and CCB closure remain open → **stays OPEN**.
- **CR-002:** unique-slug generation, race/`IntegrityError` handling, rename behaviour and tests remain unmerged in PR #18 (changes requested) → **stays OPEN**.
- **CR-003:** workspace-service tests (13), `user_service` auth/profile tests (18 test methods, PR #24 `04d19f97`), and frontend validation/routing tests (PR #14/#22/#25) are merged and CI-green; slug tests remain in PR #18 and no live E2E evidence exists → **stays OPEN pending closure evidence and CCB acceptance**.

**Chair's proposed resolution:** Approve Paper 2: keep all three CRs OPEN until the specific evidence listed in the Gate Review No. 2 record is merged and verified; no CR is closed by this session absent that evidence. **Chair's position:** Approve. **Recorded outcome:** no member positions; not decided (deferred / not minuted).

### Paper 3 — Security remediation (F-14 / AUD-011) and the eight failing checks on `main`

On `main` `5c605e81`, 11 checks succeed and **8 fail** — `Dependency audit` and 7 `Trivy image scan` jobs; the tracked `security-reports/trivy.txt` (`a088fc3`) still reports **52 findings (45 HIGH, 7 CRITICAL)**. PR #18's head `3b87f32` is green on all 8 checks (22 success / 1 skipped) and pins Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, psycopg[binary] 3.2.13, PyJWT 2.15.0, plus gateway `Host $http_host` and base-image hardening — but it is not mergeable until CR-002 D1 and the PR description/citation issues are fixed.

**Chair's proposed resolution:** Approve Paper 3: no waiver of the security gate; direct the backend owner to complete PR #18 (D1 race/rename + tests, migration note, remove CR-004 citation, updated description, branch update), then merge after review so the 8 checks run green on `main` and the refreshed report is attached. F-14 remains open and release-blocking until then. **Chair's position:** Approve. **Recorded outcome:** no member positions; not decided (deferred / not minuted).

### Paper 4 — Audit report CWS-DOC-007 and live E2E evidence

PR #13 remains at `c107c840` with changes requested: report still headed `CWS-AUD-001`, audits the stale 25 Dec snapshot (`2b08c2d`), lacks live gateway E2E evidence, and has a findings/body mismatch. The live E2E (login → workspace list → create/switch through the gateway) has not been performed: the compose stack requires untracked `services/*/.env.local` secrets, and the gateway `Host` fix is still in unmerged PR #18.

**Chair's proposed resolution:** Approve Paper 4: audit gate remains **NOT MET**; PR #13 is to be reissued as final **CWS-DOC-007** after re-audit against `main` `5c605e81` and a recorded live E2E; no E2E or audit result is to be inferred from unit tests. **Chair's position:** Approve. **Recorded outcome:** no member positions; not decided (deferred / not minuted).

### Paper 5 — Retrospective reviews (C-05) and records status

@Eyuel763 posted seven retrospective review notes on 28 December 2026 (PRs #3, #4, #5, #9, #10, #11, and PR #12 recorded on PR #11) covering PRs #3–#5 and #9–#12; each is a single reviewer's note, while CWS-CCB-002 Paper 5 called for two non-author reviewers. The `CHANGE-LOG.md` on `main` is v1.1 (28 Dec) and does not yet record PR #24/#25; the revised CI Register (C-01) is still not committed.

**Chair's proposed resolution:** Approve Paper 5: record the retrospective notes as received (C-05 partial); direct a second non-author confirmation and the revised register/change-log update (C-01, C-06) to the CM, and record that until then BL1 approval remains withheld. **Chair's position:** Approve. **Recorded outcome:** no member positions; not decided (deferred / not minuted).

## 5. Minutes — recorded 31 December 2026 from the written record of the session opened 31 December 2026

| Item | Record |
|---|---|
| Session opened | 31 December 2026, 07:23:32 UTC (10:23:32 EAT), GitHub issue #15 comment 8247523982 |
| Minute posted | 31 December 2026, 07:31:31 UTC (10:31:31 EAT), GitHub issue #15 comment 8247679862 (recorded from the written record as of 07:31:23 UTC) |
| Attendance / written positions | Chair (Halid Mohammed): convened and recorded own positions (Approve on Papers 1–5). No written position or attendance from Firaol Tsegaye (CM), Ekram Tofik, Ekram Jemal, Eyuel G/Selassie or Fikir Mekonen as of this record |
| Quorum | **NOT MET** — Configuration Manager position absent; no affected-CI owner or Reviewer/Tester position recorded; Chair alone cannot constitute quorum |
| Decisions | **None.** Papers 1–5: **deferred / not minuted** (no mover/seconder/vote; no decision recorded) |
| Effect on existing records | None. CWS-CCB-001 (21 Dec 2026) remains the only recorded CCB decisions; CWS-CCB-002 minute (no quorum, no decisions) stands; Gate Review No. 2 result (BL2 not approved, 0/10 met) stands as the Team Lead's assessment; no CR closure, no baseline approval, no release approval, no tag action |
| Signatures | No member signature recorded; signature columns and approval fields remain blank |
| Next step | Members may post written positions on issue #15; if a quorate set of positions is recorded, the Chair will minute the outcome on issue #15. Otherwise the papers remain deferred and the statuses in CWS-BLR-002 / CWS-BLR-001 / CWS-RRC-001 apply unchanged |

## 6. References and evidence

- CCB decisions on record: `docs/change_control/CWS-CCB-001_Change_Approval_Records_v1.0.md` (21 Dec 2026, as amended 25 Dec status addendum).
- CCB Session No. 2: `docs/change_control/CWS-CCB-002_CCB_Session_2026-12-26_Notice_Agenda_and_Decision_Papers_v1.0.md` (no quorum, no decisions).
- Gate Review No. 2: CWS-BLR-002 addendum (31 Dec 2026); issue #15 comment 8247547849.
- Baseline/release status: CWS-BLR-001 addendum 2; CWS-RRC-001 addendum 2; CWS-AUD-001 Addendum 3.
- Live record: GitHub issue #15 comments 8247523982 (Session No. 3 notice), 8247547849 (Gate Review No. 2) and 8247679862 (Session No. 3 minute), plus later comments if any. Records PR #26: https://github.com/itsfornothing/Colab_Workspace/pull/26.
- Local evidence archive: `evidence/2026-12-31_github/` (not committed to the repository).

## 7. Same-day update — closure of PR #13 and PR #18 (not a CCB decision)

After the minute was posted, the Chair closed **PR #13** (07:35:50 UTC; closure comment 8247763807) and **PR #18** (07:35:53 UTC; closure comment 8247764241) **without merging**, and recorded the action on issue #15 (comment 8247778661, 07:36:32 UTC). Both had remained unchanged since 28 December with `CHANGES_REQUESTED`. This was an administrative action of the Chair, **not a CCB decision**: it does not change the Session No. 3 minute (no quorum, no decisions, Papers 1–5 deferred / not minuted), does not close CR-001/002/003 or any audit finding, does not meet any Gate Review No. 2 criterion, and does not change `main` `5c605e81`, the 8 failing checks, tags or releases (0).

**Later on 31 December (07:41 UTC):** on the Chair's review-and-merge recommendation, **PR #18 was reopened** and its branch updated onto `main` `5c605e81` (head `a72e97adcd`), title/description corrected and reviewers `fira195`/`Eyuel763` requested; recorded in PR #18 comment 8247893194 and issue #15 comment 8247893727 (which supersedes the part of 8247778661 stating PR #18 required a replacement PR). PR #18 remains **not approved** and CR-002 remains OPEN. **PR #13 remains closed without merge**; final **CWS-DOC-007** still requires a new PR after live E2E. The notice and Papers 1–5 in §4 remain as posted.

*Prepared by Halid Mohammed (0616/15), Chair of the CCB, 31 December 2026.*
