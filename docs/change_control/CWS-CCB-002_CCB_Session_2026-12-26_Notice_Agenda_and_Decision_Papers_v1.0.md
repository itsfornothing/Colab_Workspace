# CWS-CCB-002 — Change Control Board Session No. 2: Notice, Agenda and Decision Papers

| Document control | |
|---|---|
| **Document title** | Change Control Board (CCB) Session No. 2 — Notice, Agenda and Decision Papers |
| **Document ID / version** | CWS-CCB-002, version 1.0 |
| **Deliverable** | Deliverable 4 – Change Control (CCB session record; companion to CWS-CCB-001) |
| **Prepared and convened by** | Halid Mohammed (0616/15), Team Lead / Project Manager, Chair of the Change Control Board |
| **Date of issue** | 25 December 2026 |
| **Session** | **26 December 2026, 19:00 EAT (16:00 UTC)**, online; written positions may be recorded in GitHub issue #15 (https://github.com/itsfornothing/Colab_Workspace/issues/15) until 18:00 EAT on 26 December 2026 |
| **Governing SCMP** | CWS-SCMP-001 v1.1 — Sections 2 (CCB), 4 (Branching), 5 (Change Control) |
| **Distribution** | CCB: Firaol Tsegaye (CM), Ekram Tofik, Ekram Jemal, Eyuel G/Selassie; copy: Fikir Mekonen |
| **Evidence snapshot** | `main` = `2b08c2d82d225c5a8a1d27457e035ff4bd243f45` (24 Dec 2026, 20:46 EAT); PR #13 head `c107c8403b9b69a9f061beb735f2fd7f506061ed`; PR #14 head `bb5c5f901e44590156c98ff64bf201018b104777`; branch-protection capture 25 Dec 2026, 12:48 UTC (15:48 EAT) |
| **Status** | **Session convened; decisions NOT YET TAKEN.** Section 4 contains the Chair's proposed resolutions (decision papers); Section 5 is the minute template to be completed and signed at the session |

> **Record note.** This document is the notice and decision papers for CCB Session No. 2. It does not record any decision as taken: the CCB had not met at the time of issue. When the session is held, Section 5 is completed and signed, and this document becomes the minutes. The written session record is GitHub issue #15 (`itsfornothing/Colab_Workspace`, https://github.com/itsfornothing/Colab_Workspace/issues/15). This document is filed in **PR #16** (https://github.com/itsfornothing/Colab_Workspace/pull/16, branch `docs/halid-d4-d7-records-25dec`). The notice and the PR/comment links were filed on issue #15 on 25 December 2026 at 16:11:56 EAT (https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8067160846).

---

## 1. Notice of meeting

1. The Chair convenes **CCB Session No. 2** for **26 December 2026, 19:00 EAT (16:00 UTC)**, online. The session is held after the 18:00 EAT deadline for the Configuration Manager's baseline-status recording, so that the CCB can review what was recorded.
2. Members who cannot attend record their position on each paper as comments on **GitHub issue #15** before **18:00 EAT on 26 December 2026**. Written positions have the same standing as attendance for quorum purposes.
3. **Quorum and decision rules** (SCMP §2.1, §4, §5.1; CWS-CCB-001 §2): quorum is the Chair + Configuration Manager + owner of the affected CI; the Reviewer / Tester takes part whenever testing is affected (all items). No significant change is approved by its author alone. Decisions are Approved, Approved with conditions, Rejected or Deferred.
4. **Confirmation of previous minutes.** CWS-CCB-001 (21 December 2026) is the record of Session No. 1 and stands as recorded; the 25 December addendum to CWS-CCB-001 updates the status only.
5. Each decision is minuted in Section 5 with the paper reference, the resolution as adopted, the vote and the owner/date of each action.

## 2. Attendance and quorum (to be completed at the session)

| CCB role | Member | Attendance / written position | Signature | Date |
|---|---|---|---|---|
| Chair | Halid Mohammed | | | |
| Configuration Manager | Firaol Tsegaye | | | |
| Owner, frontend CIs | Ekram Tofik | | | |
| Owner, backend / database / infrastructure CIs | Ekram Jemal | | | |
| Reviewer / Tester | Eyuel G/Selassie | | | |
| Copy (non-voting) | Fikir Mekonen | | | |

**Quorum met:** ☐ Yes ☐ No — Chair + CM + owner of the affected CI present or recorded in writing; Reviewer / Tester present. **Agenda adopted:** ☐ Yes ☐ No.

## 3. Agenda

| Item | Topic | Lead | Decision paper |
|---|---|---|---|
| 1 | Confirmation of CWS-CCB-001 and CR status confirmation: CR-001, CR-002, CR-003; CR-004 motion; PR #11 disposition; auth-test requirement (E1) | Chair | Paper 4 |
| 2 | **Security decision F-14 / AUD-011** (G8; R1.4): no risk acceptance; remediation conditions; motion to open and approve **CR-004** | Ekram Jemal, Chair | Paper 1 |
| 3 | **BL1 disposition** (AUD-001; CWS-BLR-001): confirm approval withheld; `BL1` kept as historical tag; path to the corrected tag | Chair, CM | Paper 2 |
| 4 | **Misplaced tags** `v1.0`, `BL2`, `v1.1` (AUD-002 / F-27): minute misplacement; delete; recreate as annotated tags at approved commits at release time | CM, Chair | Paper 3 |
| 5 | **Retrospective review notes** for PRs #3–#5 and #9–#12 (F-18 / E-04; CR-002 D2) | Chair, Eyuel | Paper 5 |
| 6 | **Release and gate status** (v1.0 not ready; v1.1 blocked by BL2); Gate Review No. 2 on 29 December 2026 | Chair | Paper 6 |
| 7 | Procedural: branch protection enabled 25 December 2026; CI consequence for the Trivy-report job (A-14) | Chair | Paper 7 |

## 4. Decision papers

### Paper 1 — Security findings F-14 / AUD-011 (G8; R1.4)

**Lead:** Ekram Jemal (owner); Chair. **References:** CWS-COORD-001 §5.1–5.2; CWS-AUD-001 F-14, AUD-011; CWS-BLR-002 G8; CWS-RRC-001 R1.4; CWS-CCB-001 U-07.

**Facts (verified 25 December 2026).**

- `security-reports/trivy.txt` at `a088fc3` (24 Dec 2026, 20:30 EAT) reports **52 findings — 45 HIGH and 7 CRITICAL — across 7 images**: `user_service` 13 (11 HIGH, 2 CRITICAL); `workspace_service`, `chat_service`, `collaboration_service`, `notification_service`, `media_service` 6 each (5 HIGH, 1 CRITICAL); `gateway` 9 HIGH. The report is unchanged from the 21 December report (`b9f6fa5`).
- Eight checks fail on `main` `2b08c2d` **and** on PR #14 `bb5c5f9`: `Dependency audit` and the 7 `Trivy image scan (...)` jobs. All six Django CI `test (...)` jobs pass on both. The same eight checks failed on 21 December (F-14).
- Every reported finding has a fixed version available:
  - **Django** 5.2.17 → **5.2.20** (CVE-2026-132092 CRITICAL; CVE-2026-124827 HIGH) — all six services;
  - **djangorestframework** 3.15.2 → **3.18.2** (CVE-2026-114136, CVE-2026-114137, CVE-2026-114138 HIGH) — all six services;
  - **msgpack** 1.2.1 → **1.2.3** (CVE-2026-114613 HIGH) — all six services;
  - **PyJWT** 2.13.0 → **2.14.0** (CVE-2026-102268 CRITICAL and six HIGH) — `services/user_service/requirements.txt`;
  - **gateway** (`FROM nginx:alpine`): busybox 1.37.0-r31 → 1.37.0-r35 (CVE-2026-124747, CVE-2026-140044, CVE-2026-38754 HIGH) — refresh the base image.
- `Dependency audit` (the `pip-audit` job in `.github/workflows/sast.yml`) fails before auditing: all six services pin `psycopg[binary]==3.2.3`, which has **no cp314 wheels**, and the audit runs on Python 3.14. The first 3.2.x release with cp314 wheels is 3.2.10; **3.2.13** is recommended.
- Pinning the audit environment to Python 3.13 would hide the stale pin and is **not** preferred; it needs a CCB decision if proposed.
- The remediation is assigned as **A-05** (Ekram Jemal): one `fix/*` PR, open 27 December, merged 28 December.

**Chair's proposed resolution 1 (for decision).**

1. The CCB **does not accept the residual security risk and does not waive any finding**. The eight failing checks are made green by remediation.
2. The CCB approves the remediation scope: the version changes and base-image refresh listed above, with no change to the audit environment and no bypass of any check.
3. The remediation is a configuration change and is placed under change control as **CR-004 "Security dependency and base-image remediation"** (raised and owned by Ekram Jemal; CR form prepared by the CM). **CR-004 is approved with conditions:** (a) one PR on a `fix/*` branch linked to CR-004; (b) at least one approving review by a non-author; (c) on the PR, all 6 `test (...)` jobs green and all 8 previously failing checks green; (d) no unrelated changes; (e) merged by 28 December 2026; (f) the refreshed `security-reports/trivy.txt` attached after merge.
4. Once the eight checks are green, the CCB adds them to the required status checks of `main` (by 29 December if achieved).
5. If the remediation is not merged by 28 December 2026, 18:00 EAT, Ekram Jemal submits a written risk-acceptance request listing the residual findings; **no v1.0 release is approved while a CRITICAL finding is undecided**.
6. The workflow consequence described in Paper 7 (A-14) is procedural and does not change this resolution.

**Decision (minute):** ______________________________________________________________________________

---

### Paper 2 — BL1 disposition (AUD-001; CWS-BLR-001)

**Lead:** Chair, with the CM. **References:** CWS-BLR-001 (21 Dec) and its 25 Dec addendum; CWS-AUD-001 F-01, F-08, F-13, F-15; CWS-COORD-001 A-07, A-08.

**Facts (verified 25 December 2026).**

- Decision of 21 December 2026 (CWS-BLR-001 §6): **BL1 approval is WITHHELD**.
- Tag `BL1` is annotated: tag object `158c6506601dadf2e88929b08af70ab558f327b5` → commit `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` (7 Dec 2026, 22:34:10 EAT); tagger `Ekram-ekiti` (Ekram Tofik), 7 Dec 2026, 22:55:35 EAT; unsigned. The tag message reads "Baseline 1 - Initial approved configuration baseline".
- **Tag content: 2 of the 8 BL1 CIs are present** — CWS-DOC-002 README (registered path) and CWS-REL-001 BL1 Record (as `docs/baselines/BL1-BASELINE-RECORD.md`). Absent from the tag: CWS-DOC-001 SCMP, CWS-DOC-003 CI Register, CWS-REQ-001 SRS and CWS-DES-001 mockups (merged 26 minutes after the tag in PRs #3–#5, 7 Dec 23:21–23:46 EAT); CWS-DOC-004 CR form and change log (present on `main` since PR #12, not in the tag); CWS-DOC-006 Source Map (`/src/SOURCE_MAP.md`, still missing).
- On `main` (`2b08c2d`), `docs/baselines/BL1-BASELINE-RECORD.md` (PR #12) now records "NOT CONFIRMED / WITHHELD pending reconciliation" and findings BL1-F-01..BL1-F-05 (all open); the approval fields are still pending.
- Conditions C-01 to C-06 at 25 December: **C-01 open**; **C-02 partial** (DOC-004 present, DOC-006 absent); **C-03 open** (no corrected tag); **C-04 interim**; **C-05 partially met** (branch protection enabled 25 Dec 15:44 EAT; retrospective review notes pending); **C-06 not applicable yet**.

**Chair's proposed resolution 2 (for decision).**

1. The CCB **confirms BL1 approval remains WITHHELD** (21 December 2026 decision stands). The `BL1` tag (`f63ef27`) is retained as a historical repository snapshot and is **not moved or deleted**; its tag message is not evidence of approval.
2. The CM records the withholding and the 21 December decision, with date and signature line, in `BL1-BASELINE-RECORD.md` §4 and in the change log; the approval fields stay pending until the re-review (A-07).
3. Path to approval: close C-01 (revised CI Register committed at the registered path with corrected paths), C-02 (Source Map created or a CCB de-scope recorded), and C-05 (retrospective review notes; branch protection is done). The CM then creates a **corrected baseline tag** on the approved `main` commit — e.g. `BL1.1` or `BL1-corrected` — annotated and created by the CM (not by moving or deleting `BL1`); the BL1 Record is completed for that tag (C-04) and the register updated (C-06). Re-review at the first CCB session after 27 December 2026.
4. The disposition of the three misplaced lightweight tags is dealt with separately in Paper 3.

**Decision (minute):** ______________________________________________________________________________

---

### Paper 3 — Misplaced tags `v1.0`, `BL2`, `v1.1` (AUD-002 / F-27)

**Lead:** CM, with the Chair. **References:** CWS-AUD-001 F-17, F-27; CWS-COORD-001 §6.1 item 3; CWS-BLR-002 G2.

**Facts (verified 25 December 2026).**

| Tag | Type | Target commit | Target commit date | Tagger / message | GitHub Release |
|---|---|---|---|---|---|
| `v1.0` | lightweight | `f026484e46d28c9daa13144bc5a6741b66929b6b` (merge of PR #2, "architecture") | 2 May 2026, 11:35 EAT | none — lightweight tags carry no tagger, date or message | none (0 releases, 0 deployments) |
| `BL2` | lightweight | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (merge of PR #3, CI Register + SCMP) | 7 Dec 2026, 23:21 EAT | none | none |
| `v1.1` | lightweight | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (same commit as `BL2`) | 7 Dec 2026, 23:21 EAT | none | none |

- None of the three tags was created or approved by the CCB. They contradict CWS-CIR-001 §7 (v1.0 after BL1; v1.1 after CR-001..CR-003 and BL2): `v1.0` points at a May 2026 architecture merge six months before the system existed, and `BL2` and `v1.1` point at a 7 December documentation merge that predates the CR work and contains none of the later fixes.
- No baseline or release record recognises them; GitHub Releases = 0 and deployments = 0. Nothing published depends on them; branches and PRs are unaffected by their deletion.
- Deleting a tag is destructive and visible to anyone who has fetched it; hence a CCB decision is taken before any tag is touched. If the CM's repository permission does not allow tag deletion, the repository owner performs the deletion at the CM's request under the same decision.

**Chair's proposed resolution 3 (for decision).**

1. The CCB **minutes that `v1.0`, `BL2` and `v1.1` are incorrectly placed and were not approved**; they are not baselines or releases and must not be cited in release notes, the README or the register.
2. The CCB directs the CM to **delete the three lightweight tags** (`v1.0`, `BL2`, `v1.1`) — with the repository owner, if the CM's permission does not allow tag deletion — and to record the tag inventory with the old target SHAs (`f026484`, `492f5f4`, `492f5f4`) in the change log and the BL2 record (A-07); the CM reports the deletion at the session or by 26 December 2026, 20:00 EAT.
3. `v1.0`, `BL2` and `v1.1` are recreated **only as annotated tags**, created by the CM on the commit the CCB approves, at the time of the BL2 approval / v1.0 release / v1.1 release respectively; each tag message references the CCB record and the full commit SHA. The new SHAs are recorded in the register, change log and release records.
4. No tag is created, moved or deleted without a CCB decision. `BL1` is not affected by this resolution (Paper 2).
5. The CM brings a short tag procedure note to the next SCMP/register revision: annotated (and signed where possible) tags, CM as tagger, CCB reference in the message, and a tag-protection rule.

**Decision (minute):** ______________________________________________________________________________

---

### Paper 4 — CR status confirmation, CR-004 motion and PR #11 disposition

**Lead:** Chair. **References:** CWS-CCB-001 (21 Dec) and its 25 Dec addendum; CWS-AUD-001 F-22, F-23, F-28, F-30; CWS-COORD-001 §4, §7.

**Facts (verified 25 December 2026).**

| CR | Decision of 21 Dec | Status at 25 Dec | Conditions at 25 Dec |
|---|---|---|---|
| **CR-001** | Approved with conditions | **OPEN** — PR #9 (`feb8e51`) was merged on 24 Dec by the CM (fira195) with 0 human approving reviews and C1–C3 unmet; the Reviewer found 3 defects on 25 Dec (React Query v5 API misuse; untrimmed validation; navigation before the switch completes — AUD-004 / F-23). Fix **PR #14** (`bb5c5f9`, 2 files +408/−64, 13 Jest tests) is open, requested reviewer Eyuel763, 0 reviews. After branch protection it shows `mergeable_state: blocked` (review required) | **C1 not met** (no approving review on PR #9; retrospective review required); **C2 in progress** (PR #14; Reviewer reproduction pending); **C3 not evidenced** (CM disposition of the 10 Markdown documents + 2 PowerShell scripts merged with PR #9); **C4 partial** (CR form and change log exist; PR #14 not linked to CR-001) |
| **CR-002** | Approved with conditions — rework | **OPEN** — PR #10 (`3d78480`) delivered validation, cache invalidation and serializer changes only; unique slugs are still not implemented (`slug: None` confirmed live by the Reviewer on 25 Dec — AUD-003 / F-22) | **D1 open** (slug generation, collision handling and tests; `fix/*` PR, target 27 Dec); **D2 open** (retrospective review of PR #10); **D3 n/a** until the follow-up PR; **D4 open** (serializer contract note) |
| **CR-003** | Approved — partial delivery | **OPEN — partial** — workspace-service tests 13/13 verified passing at runtime in `python:3.13-slim` (PR #13); root tests 2/2 + 11/11; Jest 15 suites / 319 tests (WebRTC only); PR #14 adds 13 picker tests (author-reported 16 suites / 332 tests, pending review); **auth tests in `services/user_service/` = 0** | **E1 open — Team Lead decision: authentication tests required, not waived** (Eyuel, 28 Dec); **E2 open**; **E3 part-delivered** (picker tests in PR #14 pending review; slug tests with D1); **E4 pending** (command, SHA, counts in PR and CWS-DOC-007) |

- **PR #11** (`6bce712`, `fix/cors-and-gateway-routing`, author EkramJemalH) was merged by the CM on 24 Dec 20:27 EAT with 0 reviews, 4 gateway files (+31/−5), not linked to any CR; the `/auth` HTTP 500 defect persists (F-21 / AUD-015).
- **PR #9** (author EkramTofik) was merged by the CM on 24 Dec 20:27 EAT; **PR #12** (author fira195) was self-merged on 24 Dec 20:46 EAT, 14 seconds after opening. A motion to open **CR-004** is in Paper 1.

**Chair's proposed resolution 4 (for decision).**

1. The CCB confirms that the 21 December decisions stand and directs the CM to transfer them verbatim into `CHANGE-LOG.md` and the CR forms, correcting the "Pending CCB confirmation" / "Pending CCB evidence" statements (O-7; F-28).
2. **CR-001 remains OPEN.** It closes only after: (a) Eyuel posts an approving review on PR #14 and reproduces the Jest runs; (b) PR #14 is merged; (c) two non-authors post the retrospective review note on PR #9; (d) the CM records the disposition of the 10 Markdown documents and 2 PowerShell scripts merged with PR #9 (C3); (e) the CR form/change log are updated and PR #14 is linked to CR-001 (C4).
3. **CR-002 remains OPEN.** D1 (unique slugs) on a `fix/*` PR linked to CR-002 by 27 Dec; D2 (retrospective review of PR #10) by 27 Dec; D4 serializer contract note by Ekram T. and Ekram Jemal.
4. **CR-003 remains OPEN (partial).** The CCB confirms the Team Lead decision that authentication tests for `services/user_service/` are **required for CR-003 — not waived** (E1, owner Eyuel, target 28 Dec). E2 and E4 stay open; E3 is partly delivered in PR #14 (pending review) and with the slug tests under D1.
5. **CR-004** — the motion in Paper 1 is put to the vote; if adopted, the CM opens the CR form (CWS-DOC-005 series) and the change log gains a CR-004 row.
6. **PR #11** is brought under change control retrospectively: the CCB records the gateway configuration change in the change log with this minute as the authorising reference, and directs the retrospective review under Paper 5.

**Decision (minute):** ______________________________________________________________________________

---

### Paper 5 — Retrospective reviews for PRs #3–#5 and #9–#12 (F-18 / E-04; CR-002 D2)

**Lead:** Chair, with Eyuel G/Selassie (Reviewer / Tester). **References:** CWS-AUD-001 F-18, F-30, E-04; CWS-CCB-001 O-3; CWS-BLR-002 G3; CWS-BLR-001 BL1-R-07.

**Facts (GitHub API and git, 25 December 2026).**

| PR | Subject / branch | Author | Merged by | Merged (EAT) | Merge commit | Approving reviews at merge | Note |
|---|---|---|---|---|---|---|---|
| #3 | CI Register v1.0 + SCMP v1.1 (`docs/scm-ci-register`) | fira195 (Firaol) | fira195 — author | 7 Dec, 23:21:55 | `492f5f4` | 0 | 2 files, +144 |
| #4 | UI mockups (`UIMockup`) | EkramTofik | itsfornothing (Halid) | 7 Dec, 23:40:03 | `77d584b` | 0 | 3 files |
| #5 | SRS v1.0 (`feature/srs-cws-req-001`) | beserk678 (Fikir) | fira195 | 7 Dec, 23:46:12 | `66e524a` | 0 | 1 file, +333 |
| #9 | Frontend workspace implementation (`feature/frontend-workspace-implementation`) | EkramTofik | fira195 | 24 Dec, 20:27:52 | `feb8e51` | 0 — only a `github-advanced-security[bot]` review comment (21 Dec) | 14 files, +5,495/−38: 2 code files + 10 Markdown documents + 2 PowerShell scripts; merged with C1–C3 unmet; defects found 25 Dec (F-23 / AUD-004) |
| #10 | Backend workspace hardening (`feature/backend-workspace-verification`) | EkramJemalH | itsfornothing (Halid) | 21 Dec, 14:55:13 | `3d78480` | 0 | 5 files, +311/−15; merged before the CCB decision (D2) |
| #11 | Gateway CORS / routing (`fix/cors-and-gateway-routing`) | EkramJemalH | fira195 | 24 Dec, 20:27:30 | `6bce712` | 0 | 4 files, +31/−5; no CR linked (F-30); `/auth` 500 persists (F-21) |
| #12 | Change control and baselines (`docs/change-control-baselines`) | fira195 | fira195 — author | 24 Dec, 20:46:04 | `2b08c2d` | 0 | Opened 20:45:50 EAT, merged 14 seconds later; 6 files, +407/−24 |

- All seven PRs were merged with **0 approving reviews by a non-author** (SCMP §4). PR #9 was merged with conditions C1–C3 unmet; PR #10 merged before the CCB decision. PRs #9, #11 and #12 are the three merges of 24 December that aggravated F-18: #9 and #11 were merged by the CM without an approving review; #12 was self-merged by its author 14 seconds after opening.
- Branch protection on `main` was enabled on 25 December 2026 at 15:44 EAT (Paper 7); it prevents a silent repeat but does not replace the reviews owed for the merged PRs.

**Chair's proposed resolution 5 (for decision).**

1. The CCB notes the seven merges without an approving review and directs a **retrospective review note on each PR by two non-authors**, recorded as a comment on the PR and summarised in the change log, by **27 December 2026, 18:00 EAT**. Authors do not review their own PR. Each note states the commit SHA reviewed, what was checked, the outcome (accepted / defects / follow-up), the reviewers and the date.
2. Reviewer assignments:

| PR | Reviewers (non-authors) |
|---|---|
| #3 | Eyuel G/Selassie + Ekram Jemal |
| #4 | Eyuel G/Selassie + Ekram Jemal |
| #5 | Eyuel G/Selassie + Ekram Jemal |
| #9 | Eyuel G/Selassie + Firaol Tsegaye (scope: code defects plus the 10 Markdown documents and 2 scripts) |
| #10 | Eyuel G/Selassie + Firaol Tsegaye (CR-002 D2) |
| #11 | Eyuel G/Selassie + Ekram Tofik |
| #12 | Eyuel G/Selassie + Fikir Mekonen |

3. Defects found in a retrospective review are entered in CWS-AUD-001 as findings with an owner and target; the change log records whether the PR content is accepted or requires follow-up.
4. The CM records the completion of each retrospective review in the change log; A-08 closes only when all seven notes are posted.

**Decision (minute):** ______________________________________________________________________________

---

### Paper 6 — Release and gate status; Gate Review No. 2 on 29 December 2026

**Lead:** Chair. **References:** CWS-RRC-001 (21 Dec) and its 25 Dec addendum; CWS-BLR-002 addendum; CWS-AUD-001 addendum.

**Facts (25 December 2026).**

- **v1.0: NOT READY** — conditions R1.1–R1.7 remain open (CWS-RRC-001 addendum). Two live-system blockers must be fixed before the end-to-end demonstration can pass: **F-20 / AUD-014** (Vite boot: leftover `src/App.js` shadows `src/App.jsx`, JSX in `hooks/useAuth.js`, Vite port 3000 vs CORS 5173, `VITE_API_URL` :8000 — owner Ekram Tofik, target 27 Dec) and **F-21 / AUD-015** (gateway `location = /auth` → HTTP 500, `Host: auth_service` → Django `DisallowedHost` — owner Ekram Jemal, target 27 Dec).
- **v1.1: BLOCKED by BL2** — BL2 is not approved; Gate Review No. 1 found 0 of 10 criteria met, and the 25 Dec re-check is unchanged (G5 partial; 9 not met).
- Release documents (`docs/releases/RELEASE-REGISTER.md`, `v1.0-RELEASE-NOTES.md`, `v1.1-RELEASE-NOTES.md`) exist only on the unmerged `feature/srs-cws-req-001` (`90d4287`), under `docs/releases/` not the registered `/releases/`, and are mis-scoped (they define v1.0 = `f026484` and v1.1 = `492f5f4`) — F-29 / AUD-008; owner Fikir, rebase/rewrite 27–28 Dec after the CCB.
- Schedule to closure: **26 Dec** — CCB Session No. 2; baseline-status recording due 18:00 EAT (A-07); PR #14 review due (A-02). **27 Dec** — fixes due: security PR open (A-05), unique slugs (A-04), gateway `/auth` and Dockerfile (A-06), Vite boot (A-09), seed data and SRS/API alignment (F-25, F-24); retrospective review notes (Paper 5); **18:00 EAT checkpoint** (A-12). **28 Dec** — PR #14 merged, security PR merged, auth tests merged (A-11), re-audit and final CWS-DOC-007 at `docs/audit/`. **29 Dec** — **Gate Review No. 2** (A-13) and v1.0 release decision if R1.1–R1.7 close.

**Chair's proposed resolution 6 (for decision).**

1. The CCB confirms the 25 December statuses: v1.0 not ready; v1.1 blocked by BL2; BL2 not approved.
2. Gate Review No. 2 is set for **29 December 2026**. CWS-BLR-002 is re-issued only when gates G1–G10 are met; CWS-RRC-001 is re-issued for v1.0/v1.1 per its conditions.
3. No release tag and no GitHub Release is created before the corresponding conditions are met and the CCB approves the release.
4. The Chair holds the 27 December 2026, 18:00 EAT checkpoint (A-12) and reports slippage to the CCB immediately.

**Decision (minute):** ______________________________________________________________________________

---

### Paper 7 — Procedural: branch protection on `main` and CI consequence (A-14)

**Lead:** Chair. **References:** CWS-AUD-001 F-18, E-04; CWS-BLR-001 C-05; CWS-COORD-001 §7 (A-08).

**Facts (GitHub API, verified 25 December 2026, 12:48 UTC / 15:48 EAT).**

- On **25 December 2026 at 15:44 EAT (12:44 UTC)** the repository owner enabled branch protection on `main` (repository `itsfornothing/Colab_Workspace`):
  - **required status checks (strict — the branch must be up to date with `main`):** `test (chat_service)`, `test (collaboration_service)`, `test (media_service)`, `test (notification_service)`, `test (user_service)`, `test (workspace_service)`;
  - **1 approving review required**, dismiss stale reviews on new commits; conversation resolution required;
  - **force pushes blocked; deletions blocked; `enforce_admins: true`** (the owner is bound too);
  - **no bypass list**: GitHub rejects bypass allowances on this personal repository with HTTP 422 ("Only organization repositories can have users and team restrictions"); the protection has no bypass and none is to be added (the workflow-bot push in A-14 is fixed in the workflow, not exempted).
- Effect: PR #13 and PR #14 now report `mergeable_state: blocked` pending review; direct pushes to `main` — including by the owner — are rejected. The setting came after the 24 December merges; it closes the platform gap in F-18 but does not replace the retrospective reviews in Paper 5.
- **Consequence — action A-14.** The `trivy-report` job ("Commit scan report") in `.github/workflows/sast.yml` pushes `security-reports/trivy.txt` directly to `main` (`git push` with the workflow token) after each push. Branch protection will reject that push on the next merge to `main`. The job must be adapted to open a PR for the report (e.g. `peter-evans/create-pull-request`) or to publish the report as an artifact. No exemption is to be given to the job. Owner: Halid with Ekram Jemal and Firaol Tsegaye; target 27 December 2026, before the next merge to `main`.
- The SAST checks (including the 8 currently failing) are **not** required status checks; they are added once green (Paper 1, item 4).

**Chair's proposed resolution 7 (for decision).**

1. The CCB notes the branch-protection settings and confirms that no change is made to them without a CCB decision.
2. The CCB directs **A-14** as described; the workflow change is procedural and is raised as its own small PR (no bypass, no `continue-on-error`).
3. The CCB confirms the sequence for requiring SAST checks: after CR-004 is merged and the eight checks are green.

**Decision (minute):** ______________________________________________________________________________

---

## 5. Minutes — to be completed and signed at the session (26 December 2026)

**Session opened:** ______ EAT · **Session closed:** ______ EAT · **Chair:** Halid Mohammed
**Attendance and quorum:** see Section 2 — Quorum met ☐ Yes ☐ No

**Confirmation of CWS-CCB-001 (Session No. 1, 21 December 2026):** ☐ Confirmed ☐ Confirmed with corrections ☐ Deferred

**Decision log**

| Item | Paper | Resolution as adopted (or amended) | Moved by | Seconded by | Vote (for–against–abstain) | Decision | Action owner / due |
|---|---|---|---|---|---|---|---|
| 1 | Paper 4 | | | | | ☐ Approved ☐ Approved with conditions ☐ Rejected ☐ Deferred | |
| 2 | Paper 1 | | | | | ☐ Approved ☐ Approved with conditions ☐ Rejected ☐ Deferred | |
| 3 | Paper 2 | | | | | ☐ Approved ☐ Approved with conditions ☐ Rejected ☐ Deferred | |
| 4 | Paper 3 | | | | | ☐ Approved ☐ Approved with conditions ☐ Rejected ☐ Deferred | |
| 5 | Paper 5 | | | | | ☐ Approved ☐ Approved with conditions ☐ Rejected ☐ Deferred | |
| 6 | Paper 6 | | | | | ☐ Approved ☐ Approved with conditions ☐ Rejected ☐ Deferred | |
| 7 | Paper 7 | | | | | ☐ Approved ☐ Approved with conditions ☐ Rejected ☐ Deferred | |

**Next session:** Gate Review No. 2 — 29 December 2026 (A-13).

| Role | Name | Signature | Date |
|---|---|---|---|
| Chair / Team Lead | Halid Mohammed | | |
| Configuration Manager | Firaol Tsegaye | | |
| Owner, frontend CIs | Ekram Tofik | | |
| Owner, backend / DB / infrastructure CIs | Ekram Jemal | | |
| Reviewer / Tester | Eyuel G/Selassie | | |

> Until Section 5 is completed and signed, every item is **for decision**; the decisions of 21 December 2026 (CWS-CCB-001) remain the only decisions on record.

## 6. References and evidence

- **Records:** CWS-CCB-001 (21 Dec 2026) and its 25 Dec addendum; CWS-COORD-001; CWS-BLR-001 and CWS-BLR-002 (with 25 Dec addenda); CWS-RRC-001 (with 25 Dec addendum); CWS-AUD-001 (with 25 Dec addendum); `coordination/2026-12-25_Coordination_Messages.md`.
- **Repository evidence (captured 25 Dec 2026, 12:20–12:50 UTC):** GitHub API pull requests #3, #4, #5, #9, #10, #11, #12, #13 and #14 (authors, mergers, reviews, merge commits, timestamps); check runs for `bb5c5f9` (23 runs: 14 success, 8 failure, 1 skipped) and `2b08c2d` (19 runs: 11 success, 8 failure); tags `BL1`, `BL2`, `v1.0`, `v1.1` (types and targets); releases (0); deployments (0); branch protection for `main` (`GET /branches/main/protection`, 25 Dec 12:48 UTC).
- **Filing and notices (25 Dec 2026, 13:05–13:12 UTC / 16:05–16:12 EAT):** PR #16 (7 records, docs-only; requested reviewers Eyuel763 and fira195); GitHub issue #15 "CCB Session No. 2 — 26 December 2026, 19:00 EAT — notice, agenda and decision papers" (opened 15:59:36 EAT) and follow-up comment 8067160846 (16:11:56 EAT); the five coordination comments under CWS-COORD-001 (16:11:30–16:11:51 EAT, URLs in CWS-COORD-001 Appendix A).
- **Files:** `security-reports/trivy.txt` at `a088fc3`; `.github/workflows/sast.yml`; `.github/workflows/ci.yml`; the six `services/*/requirements.txt`; `gateway/DockerFile`; `docs/change_control/CHANGE-LOG.md` and the CR forms; `docs/baselines/BL1-BASELINE-RECORD.md` and `BL2-BASELINE-RECORD.md`; PR #13 documents (`docs/audit/`); PR #14 diff and test file; PyPI release data (Django 5.2.20, djangorestframework 3.18.2, msgpack 1.2.3, PyJWT 2.14.0; `psycopg-binary` 3.2.3 = no cp314 wheels, first 3.2.x with cp314 = 3.2.10, 3.2.13 ships cp314 wheels).

*Issued on 25 December 2026 by Halid Mohammed (0616/15), Team Lead / PM, Chair of the Change Control Board. Evidence timestamps converted from UTC to EAT (UTC+3).*
