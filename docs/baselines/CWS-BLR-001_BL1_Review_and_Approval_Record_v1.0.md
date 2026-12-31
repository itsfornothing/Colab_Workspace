# CWS-BLR-001 — Baseline 1 (BL1) Review and Approval Record

| Document control | |
|---|---|
| **Document title** | Baseline 1 (BL1) Review and Approval Record |
| **Document ID / version** | CWS-BLR-001, version 1.0 |
| **Deliverable** | Deliverable 5 – Baseline Management (Team Lead review and approval record) |
| **Prepared by** | Halid Mohammed (0616/15), Team Lead / Project Manager |
| **Date of review** | 21 December 2026 |
| **Governing SCMP** | CWS-SCMP-001 v1.1 – Section 6 (Baseline Management) |
| **Baseline under review** | **BL1** – tag `BL1`, target commit `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` |
| **Related records** | CWS-REL-001 (BL1 Record, `docs/baselines/BL1-BASELINE-RECORD.md`), CWS-CIR-001 v1.0 §7.1, CWS-VER-001 (`docs/ci_verification_report.md`) |
| **Decision** | **BL1 approval WITHHELD – corrective actions required (see Section 6)** |

---

## 1. Purpose

This record documents the Team Lead's review of the proposed Baseline 1 content against CWS-CIR-001 v1.0 §7.1 and the baseline acceptance criteria, the verification of the `BL1` tag in the repository, the findings raised, and the approval decision.

Per CWS-CIR-001 §7.1, BL1 is the baseline for the repository setup, the initial documents and the CI Register. Its acceptance requires that all listed files exist at their registered paths, the document versions match the register, the Team Lead approves the selected commit, and the Baseline Record is completed with the full commit SHA.

## 2. Proposed BL1 content (CWS-CIR-001 §7.1)

The register lists **8 CIs** for BL1:

| CI ID | Name | Registered path (CWS-CIR-001 §4) | Version | Owner |
|---|---|---|---|---|
| CWS-DOC-001 | SCM Plan (SCMP) | `/docs/CWS-SCMP-001_v1.1.docx` | 1.1 | Firaol T. |
| CWS-DOC-002 | Project README | `/README.md` | 1.0 | Fikir M. |
| CWS-DOC-003 | CI Register (CWS-CIR-001) | `/docs/CWS-CIR-001_v1.0.docx` | 1.0 | Firaol T. |
| CWS-DOC-004 | Change Request Form and Change Log | `/docs/change_control/` | 1.0 | Firaol T. |
| CWS-DOC-006 | Source Map | `/src/SOURCE_MAP.md` | 1.0 | Firaol T. |
| CWS-REQ-001 | Software Requirements Specification (SRS) | `/docs/CWS-REQ-001_v1.0.docx` | 1.0 | Fikir M. |
| CWS-DES-001 | UI Mockups and Wireframes | `/docs/ui_mockups/` (login_mockup.png, dashboard_mockup.png, modal_mockup.png) | 1.0 | Ekram T. |
| CWS-REL-001 | Baseline 1 Record | `/docs/baselines/BL1_Record.docx` | 1.0 | Fikir M. |

## 3. Verification of the BL1 tag and content

### 3.1 Tag facts (captured 21 December 2026)

| Check | Result |
|---|---|
| Tag | Annotated tag `BL1` |
| Target commit | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` – "docs(scm): establish Baseline 1 documentation", 7 Dec 2026 22:34:10 EAT |
| Tag created | 7 Dec 2026 22:55:35 EAT |
| Tagger | `Ekram-ekiti <ekru6482@gmail.com>` (Ekram Tofik, Frontend Developer) – **not the Configuration Manager**, although CWS-CIR-001 §2 and §3.3 assign tag creation to the Configuration Manager |
| Tag message | "Baseline 1 - Initial approved configuration baseline" |
| Content added by target commit | `docs/baselines/BL1-BASELINE-RECORD.md` only (39 lines) |
| Other tags / releases | None. Only `BL1` exists; GitHub Releases: 0 |
| `main` HEAD at review | `daf553f6f6cce0a044db83a74bb388927eac7c58` (21 Dec 2026 14:56 EAT); the automated Trivy-report commit `b9f6fa5` followed at 14:58 EAT and does not change any document |

### 3.2 Content check: expected BL1 CIs versus tag `BL1`

| CI | Registered path | In tag `BL1` (`f63ef27`)? | On `main` (`daf553f`)? | Observation |
|---|---|---|---|---|
| CWS-DOC-001 SCMP v1.1 | `/docs/CWS-SCMP-001_v1.1.docx` | **No** – merged later in `b10a394` (PR #3, 23:21 EAT, 26 min after the tag) | Yes – as `docs/CWS-SCMP-001_v1.1.md` | File extension differs from the registered path (`.md` vs `.docx`) |
| CWS-DOC-002 README v1.0 | `/README.md` | **Yes** | Yes | Only BL1 CI present at its registered path; file carries no version marker and is titled "Colaba Workspace" |
| CWS-DOC-003 CI Register v1.0 | `/docs/CWS-CIR-001_v1.0.docx` | **No** – merged later in `b10a394` (PR #3) | Yes – but the repository copy is the earlier 18-CI issue audited by CWS-VER-001, not the revised 25-CI register | Revised register (25 CIs) is held outside the repository (finding F-15) |
| CWS-DOC-004 CR Form and Change Log v1.0 | `/docs/change_control/` | **No** | **No** | Folder does not exist in the repository (F-02) |
| CWS-DOC-006 Source Map v1.0 | `/src/SOURCE_MAP.md` | **No** | **No** | `/src` directory does not exist (F-03) |
| CWS-REQ-001 SRS v1.0 | `/docs/CWS-REQ-001_v1.0.docx` | **No** – merged later in `9cbde4f` (PR #5, 23:46 EAT) | Yes – as `docs/requirements/CWS-REQ-001_SRS.md` | Path and extension differ from the registered path |
| CWS-DES-001 UI Mockups v1.0 | `/docs/ui_mockups/` (login, dashboard, modal) | **No** – merged later in `6bd54e3` (PR #4, 23:40 EAT) | Yes – `login_mockup.png`, `dashboard_mockup.png`, `workspace_mockup.png` | `modal_mockup.png` does not exist; `workspace_mockup.png` exists instead (F-06) |
| CWS-REL-001 BL1 Record v1.0 | `/docs/baselines/BL1_Record.docx` | **Yes** – as `docs/baselines/BL1-BASELINE-RECORD.md` (added by `f63ef27`) | Yes | Filename differs; content still shows "Git Commit SHA: To be completed after tagging", "Approval Status: Pending approval", "Approval Date: To be completed" |

**Content result:** of the 8 BL1 CIs – **1** is present at its registered path (DOC-002), **1** is present under a different filename (REL-001), **4** are absent from tag `BL1` but present on `main` (DOC-001, DOC-003, REQ-001, DES-001), and **2** are absent from the repository (DOC-004, DOC-006).

### 3.3 Timeline on 7–8 December 2026 (EAT, UTC+3)

| Time | Event | Commit / tag |
|---|---|---|
| 7 Dec 22:34 | "docs(scm): establish Baseline 1 documentation" adds the BL1 Record | `f63ef27` |
| 7 Dec 22:55 | Annotated tag `BL1` created by Ekram Tofik | tag `BL1` → `f63ef27` |
| 7 Dec 23:21 | PR #3 merged: CI Register v1.0 + SCMP v1.1 | `b10a394` (merge `492f5f4`) |
| 7 Dec 23:40 | PR #4 merged: UI mockups | `6bd54e3` (merge `77d584b`) |
| 7 Dec 23:46 | PR #5 merged: SRS v1.0 | `9cbde4f` (merge `66e524a`) |
| 8 Dec 00:46 | CWS-VER-001 pre-audit report committed by the Reviewer (PR #6) | `5394920` |
| 21 Dec 14:56 | PR #6 merged into `main` | `daf553f` |

The tag was created **before** the CI Register, SCMP, SRS and UI mockups were merged. Checking out `BL1` therefore does not reproduce 4 of the 8 documents the register assigns to BL1. This confirms finding 1 of CWS-VER-001.

## 4. Acceptance criteria assessment (CWS-CIR-001 §7.1)

| # | Acceptance criterion | Result | Verdict |
|---|---|---|---|
| AC-1 | All listed files exist at their registered paths in the baseline | 1 of 8 at the registered path; 1 under another filename; 4 merged after the tag; 2 absent from the repository | **FAIL** |
| AC-2 | Document versions match the register | SCMP, CI Register, SRS and mockups are not in BL1; the revised register is not in the repository; REL-001 is still a draft with blank fields | **FAIL** |
| AC-3 | Tag created by the Configuration Manager on the approved commit (register §2, §3.3) | Tag created by Ekram Tofik; no Team Lead approval existed at tagging time | **FAIL** |
| AC-4 | Baseline Record completed with the full commit SHA, approval status and date | SHA, approval status and approval date are blank in `BL1-BASELINE-RECORD.md` | **FAIL** |
| AC-5 | Team Lead approves the selected commit | **Withheld** by this record | **WITHHELD** |
| AC-6 | Published tag is never moved or reused (register §3.3) | `BL1` still points to `f63ef27`; it must not be moved | **PASS** |

## 5. Findings from the BL1 review

| Ref | Finding | Severity | Owner | Required corrective action |
|---|---|---|---|---|
| **BL1-R-01** | Tag `BL1` (`f63ef27`) does not contain DOC-001, DOC-003, REQ-001 and DES-001; they were merged after the tag. BL1 is not reproducible as registered. | High | Firaol T. (CM) | Create a **corrected baseline tag** (e.g. `BL1.1` or `BL1-corrected`) on the `main` commit that contains all approved BL1 CIs. Do **not** move or delete `BL1` (SCMP §3.3). Record the new tag, SHA and date in the register and BL1 Record. |
| **BL1-R-02** | BL1 Record shows blank SHA, "Pending approval" and blank approval date. | High | Fikir M. (Release / Docs) with Halid M. | Complete the BL1 Record for the corrected tag: tag name, full SHA, approval status, approval date, signatures. |
| **BL1-R-03** | Tag was created by a developer, not by the Configuration Manager as the register states. | Medium | Firaol T. | The corrected tag is created by the CM; note the deviation in the change log. |
| **BL1-R-04** | DOC-004 (`/docs/change_control/`) and DOC-006 (`/src/SOURCE_MAP.md`) do not exist in the repository. | High | Firaol T. | Create and merge both artifacts before the corrected tag, or record a CCB decision de-scoping them and amend the register. |
| **BL1-R-05** | Registered paths do not match the repository: DOC-001 `.docx` vs `.md`; REQ-001 `/docs/CWS-REQ-001_v1.0.docx` vs `docs/requirements/CWS-REQ-001_SRS.md`; REL-001 `BL1_Record.docx` vs `BL1-BASELINE-RECORD.md`; DES-001 `modal_mockup.png` missing (`workspace_mockup.png` exists). | Medium | Firaol T., Fikir M., Ekram T. | Correct the register paths/names, or add the files at the registered paths, before the corrected tag. |
| **BL1-R-06** | The repository copy of `docs/CWS-CIR-001_v1.0.docx` is the earlier 18-CI issue audited by CWS-VER-001, not the revised 25-CI register. The revised register still states "BL1 has not been tagged yet" although tag `BL1` exists. | High | Firaol T. | Commit the revised register v1.0; correct its BL1 status text to match the corrected baseline tag. |
| **BL1-R-07** | PRs #3, #4 and #5 were merged without any human approving review (SCMP §4). | Medium | Halid M., Eyuel G/S. | Retrospective review note for the three documentation PRs; enable branch protection on `main`. |

## 6. Decision

**BL1 approval is WITHHELD as of 21 December 2026.**

BL1 as tagged at `f63ef27` is **not accepted** as the approved Baseline 1. The tag remains in the repository as a historical record and must not be moved. The Configuration Manager is directed to establish a corrected BL1 tag once the conditions below are met.

**Justification.** Approving BL1 at `f63ef27` would freeze a baseline that does not contain the SCMP, CI Register, SRS or UI mockups that the register assigns to BL1. The Physical Configuration Audit would fail, and the BL2 and v1.0 traceability would rest on documents that are not in the baseline. Withholding approval and correcting the tag keeps the baseline reproducible.

**Conditions to lift the withholding**

| # | Condition | Owner | Target |
|---|---|---|---|
| C-01 | Revised CI Register v1.0 (25 CIs) committed at `docs/CWS-CIR-001_v1.0.docx`, with registered paths corrected to the real files (DOC-001 `.md`, REQ-001 `docs/requirements/CWS-REQ-001_SRS.md`, REL-001 `docs/baselines/BL1-BASELINE-RECORD.md`, DES-001 mockup names) or files added at the registered paths | Firaol T. | 24 Dec 2026 |
| C-02 | DOC-004 (CR form and change log, at least v1.0 with CR-001 to CR-003) and DOC-006 (Source Map) created and merged – or a CCB de-scope decision recorded and the register amended | Firaol T. | 24 Dec 2026 |
| C-03 | Corrected baseline tag (e.g. `BL1.1` / `BL1-corrected`) created **by the CM** on the `main` commit containing all BL1 CIs; `BL1` left untouched; new tag, SHA and date recorded in the change log and register | Firaol T. | 25 Dec 2026 |
| C-04 | BL1 Record completed for the corrected tag: full commit SHA, approval status "Approved", approval date, signatures of the CM and the Team Lead | Fikir M., Halid M. | 25 Dec 2026 |
| C-05 | Retrospective review note for PRs #3–#5; branch protection enabled on `main` (require ≥1 approval, require "Django CI", block force pushes) | Halid M., Eyuel G/S. | 24 Dec 2026 |
| C-06 | Register statuses updated to "BL1 Approved" for the 8 BL1 CIs only after C-01 to C-05 are closed; all other CIs keep their current status | Firaol T. | On closure |

## 7. Re-review and approval sign-off

To be completed at the re-review when conditions C-01 to C-05 are closed.

| Re-review item | Result |
|---|---|
| Corrected tag name and target commit SHA | ______________________________ |
| Tag created by Configuration Manager (tagger) | ☐ Yes |
| All 8 BL1 CIs present at registered paths at the corrected tag | ☐ Yes ☐ No |
| BL1 Record completed and signed | ☐ Yes ☐ No |
| Retrospective review note and branch protection done | ☐ Yes ☐ No |
| **Re-review decision** | ☐ **BL1 APPROVED** at corrected tag ____________ on ____________ (date) |

| Role | Name | Signature | Date |
|---|---|---|---|
| Team Lead / PM (approver) | Halid Mohammed | | |
| Configuration Manager | Firaol Tsegaye | | |
| Release / Documentation Owner | Fikir Mekonen | | |
| Reviewer / Tester (concurrence) | Eyuel G/Selassie | | |

*Evidence captured on 21 December 2026 from `itsfornothing/Colab_Workspace` (tag `BL1`; `main` = `b9f6fa5`; the documentation state is unchanged from `daf553f`).*

---

## Addendum — status re-check at 25 December 2026

> The decision of 21 December 2026 stands: **BL1 approval is WITHHELD**. This addendum records the position of the tag, the BL1 CIs and the conditions C-01 to C-06 at 25 December 2026. Evidence: `main` = `2b08c2d`; captured 25 Dec 2026, 12:20–12:30 UTC; branch protection enabled and re-captured 12:44–12:48 UTC (15:44–15:48 EAT). Detail: CWS-COORD-001 §6; tracker: CWS-AUD-001 (25 Dec addendum); CCB Session No. 2 (26 Dec, 19:00 EAT): CWS-CCB-002 (GitHub issue #15).

### 1. Tag and repository state

| Item | State at 25 December 2026 |
|---|---|
| Tag `BL1` | Unchanged: annotated tag object `158c6506601dadf2e88929b08af70ab558f327b5`, target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`; tagger `Ekram-ekiti`; 7 Dec 2026 22:55:35 EAT; unsigned; **not moved** |
| Corrected BL1 tag | **Not created** |
| Other tags | **New since 21 Dec:** `v1.0` lightweight → `f026484e46d28c9daa13144bc5a6741b66929b6b` (merge of PR #2, 2 May 2026 11:35 EAT); `BL2` lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (merge of PR #3, 7 Dec 2026 23:21 EAT); `v1.1` lightweight → `492f5f4` (same commit). None approved by the CCB; none matches CWS-CIR-001 §7 (see CWS-BLR-002 addendum; F-27) |
| GitHub Releases | 0 |
| `main` | `2b08c2d` (24 Dec 2026, 20:46 EAT); **branch protection enabled 25 Dec 2026, 15:44 EAT** (six `test (...)` Django CI checks required, strict; 1 approving review; conversation resolution; force-push/deletion blocked; admins enforced; no bypass list) |
| Merges of 24 Dec | PR #9 (`feb8e51`, author EkramTofik) and PR #11 (`6bce712`, author EkramJemalH) merged by the CM (fira195); PR #12 (`2b08c2d`, author fira195) self-merged 14 seconds after opening. All three with 0 human approving reviews |

### 2. BL1 content and record

| CI | In tag `BL1`? | On `main` (`2b08c2d`)? | Change since 21 Dec |
|---|---|---|---|
| CWS-DOC-001 SCMP v1.1 | No | Yes — `docs/CWS-SCMP-001_v1.1.md` (path differs from register) | Unchanged |
| CWS-DOC-002 README v1.0 | Yes | Yes | Unchanged; still titled "Colaba Workspace" |
| CWS-DOC-003 CI Register v1.0 | No | Yes — but still the **earlier register issue** (20 IDs); revised 25-CI register not committed | Unchanged |
| CWS-DOC-004 CR Form and Change Log v1.0 | No | **Yes** — `docs/change_control/CHANGE-LOG.md` and CR-001..CR-003 forms added by PR #12 (`2b08c2d`) | **Absent → present.** Content is dated 21 Dec, does not record the CCB decisions, still shows PR #9 as "open" (F-28); no separate CR form template file |
| CWS-DOC-006 Source Map v1.0 | No | **No** — `/src` directory absent | Unchanged |
| CWS-REQ-001 SRS v1.0 | No | Yes — `docs/requirements/CWS-REQ-001_SRS.md` (path differs) | Unchanged |
| CWS-DES-001 UI Mockups v1.0 | No | Yes — `workspace_mockup.png` (register names `modal_mockup.png`) | Unchanged |
| CWS-REL-001 BL1 Record v1.0 | Yes — as `docs/baselines/BL1-BASELINE-RECORD.md` | Yes — **rewritten in PR #12 (24 Dec)**: records full tag details, absent BL1 documents and findings BL1-F-01..BL1-F-05 (all open); status "**NOT CONFIRMED / WITHHELD pending reconciliation**"; approval still "Team Lead/CCB pending confirmation" | **Improved** — the record now states the withholding; the CCB disposition signature is still missing (AUD-001) |

### 3. Conditions C-01 to C-06 — status at 25 December 2026

| Condition | Status | Evidence / what remains |
|---|---|---|
| **C-01** Register committed with corrected paths | **Open** | Repository `docs/CWS-CIR-001_v1.0.docx` unchanged (earlier issue, 20 IDs). Audit AUD-009 adds path mismatches: `CWS-CFG-002` `/gateway/nginx.conf` vs `gateway/nginx/nginx.conf`; `CWS-DAT-001` omits `user_service` migrations; `CWS-CIR-001` itself, `docs/audit/` and `security-reports/` not covered. Owner Firaol, 26 Dec (A-07) |
| **C-02** DOC-004 and DOC-006 created and merged (or de-scoped) | **Partially met** | `docs/change_control/` exists (change log + CR-001..CR-003 forms, PR #12) — content must be aligned (F-28). `/src/SOURCE_MAP.md` still absent — create or record a CCB de-scope. Owner Firaol, 26 Dec |
| **C-03** Corrected baseline tag created by the CM | **Open** | No corrected tag exists. Only `BL1` (`f63ef27`) and the three unapproved lightweight tags (`v1.0`, `BL2`, `v1.1`). Owner Firaol, after CCB re-review |
| **C-04** BL1 Record completed for the corrected tag | **Interim / Open** | Record updated to show the withheld status and tag details; final completion (corrected tag SHA, approval status "Approved", approval date, signatures) can only follow C-03 and the CCB re-review. Fikir M. with Halid M. |
| **C-05** Retrospective review note and branch protection | **Partially met** | **Branch protection enabled 25 Dec 2026, 15:44 EAT** (A-08): six Django CI checks required (strict), 1 approving review, conversation resolution, force-push/deletion blocked, admins enforced. **Retrospective review notes not yet recorded** — PRs #9 and #11 (merged by the CM) and #12 (self-merged by its author) each had 0 human approving reviews on 24 Dec; PRs #3–#5 also have none. Owner Halid M. / Eyuel for retrospective reviews — target 27 Dec (CWS-CCB-002 Paper 5) |
| **C-06** Register statuses updated after C-01 to C-05 | Not applicable yet | — |

### 4. Unchanged decision and next step

**BL1 remains WITHHELD.** `BL1` (`f63ef27`) must not be moved; no new baseline tag is to be created for BL1 until the CCB re-review recorded in Section 7. The three new lightweight tags `v1.0`, `BL2` and `v1.1` are **not** baselines and must not be cited as BL1- or BL2-related approvals; their disposition is a CCB decision on 26 Dec 2026 (CWS-COORD-001 §6.1 item 3; CWS-CCB-002 Paper 3).

Next re-review: when C-01, C-02 and C-05 are evidenced and C-03 is proposed — target CCB session 26–27 Dec 2026; corrected tag target 27 Dec 2026 at the earliest.

---

## Addendum 2 — status re-check at 31 December 2026 (Gate Review No. 2 evidence)

> **BL1 approval remains WITHHELD.** This addendum records the status of conditions C-01 to C-06 and the BL1 tag at 31 December 2026 from live evidence at `main` = `5c605e81cd93fe83d646d35320919f7fb6bf620a` (captured 07:08–07:28 UTC); it is part of Gate Review No. 2 (CWS-BLR-002 addendum, issue #15 comment 8247547849). No corrected tag was created and no approval signature is recorded.

### 1. Tag and repository state

| Item | State at 31 December 2026 |
|---|---|
| Tag `BL1` | Unchanged: annotated tag object `158c6506601dadf2e88929b08af70ab558f327b5` → target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`; tagger `Ekram-ekiti`; 7 Dec 2026 22:55:35 EAT; unsigned; **not moved** |
| Corrected BL1 tag | **Not created** |
| Other tags | `BL2` lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`; `v1.1` lightweight → `492f5f42...`; `v1.0` lightweight → `f026484e46d28c9daa13144bc5a6741b66929b6b` — all unchanged; none approved; no tag created, moved or deleted |
| `main` | `5c605e81` (31 Dec 2026, 07:18:59 UTC, merge of PR #25); branch protection unchanged (strict, six required `test (...)` checks, 1 approving review, stale reviews dismissed, conversation resolution, admins enforced, no bypass list) |
| GitHub Releases / deployments | 0 releases; 0 deployments |

### 2. BL1 content on `main` at 31 December 2026

| CI | In tag `BL1`? | On `main`? | Change since 25 Dec |
|---|---|---|---|
| CWS-DOC-001 SCMP v1.1 | No | Yes — `docs/CWS-SCMP-001_v1.1.md` (path differs from register) | Unchanged |
| CWS-DOC-002 README v1.0 | Yes | Yes | Unchanged; still titled "Colaba Workspace" |
| CWS-DOC-003 CI Register v1.0 | No | Yes — still the **earlier register issue** (20 IDs); revised 25-CI register not committed | Unchanged |
| CWS-DOC-004 CR Form and Change Log v1.0 | No | Yes — `docs/change_control/CHANGE-LOG.md` (v1.1, 28 Dec; PR #23) and CR-001..CR-003 forms | Change log updated v1.1; does not yet record PR #24/#25 or the 31 Dec merges; CR forms alignment still open (F-28) |
| CWS-DOC-006 Source Map v1.0 | No | **Yes** — `/src/SOURCE_MAP.md` merged via PR #23 (`19c6e037`, 28 Dec) | **Absent → present** |
| CWS-REQ-001 SRS v1.0 | No | Yes — `docs/requirements/CWS-REQ-001_SRS.md` (path differs) | Unchanged |
| CWS-DES-001 UI Mockups v1.0 | No | Yes — `workspace_mockup.png` (register names `modal_mockup.png`) | Unchanged |
| CWS-REL-001 BL1 Record v1.0 | Yes — as `docs/baselines/BL1-BASELINE-RECORD.md` | Yes — updated in PR #23 (28 Dec) with the tag inventory and recorded withholding | Still **WITHHELD / NOT APPROVED**; approval fields/signature blank |

### 3. Conditions C-01 to C-06 at 31 December 2026

| Condition | Status at 31 Dec 2026 | Evidence / what remains |
|---|---|---|
| **C-01** Revised CI Register committed with corrected paths | **Open** | `docs/CWS-CIR-001_v1.0.docx` on `main` is still the earlier register; revised 25-CI register not committed. Owner Firaol |
| **C-02** DOC-004 and DOC-006 created and merged | **Met (28 Dec 2026)** | `docs/change_control/` exists (PR #12); `/src/SOURCE_MAP.md` merged via PR #23. Content follow-ups on the change log/CR forms are tracked under F-28, not a failure of C-02 |
| **C-03** Corrected baseline tag created by the CM | **Open** | No corrected tag exists; tags unchanged; creation requires CCB re-review after C-01/C-05 and corrected baseline commit |
| **C-04** BL1 Record completed for corrected tag | **Open** | Record still states WITHHELD; approval status/date/signatures cannot be completed before C-03 and CCB approval |
| **C-05** Retrospective review note and branch protection | **Partial** | Branch protection enabled 25 Dec and unchanged 31 Dec. **New:** @Eyuel763 posted seven retrospective review notes on 28 December 2026 (18:46–19:01 UTC) covering PRs #3, #4, #5, #9, #10, #11 and #12 (the PR #12 note is posted on PR #11). They are single-reviewer notes (not the two non-author reviewers required by CWS-CCB-002 Paper 5), and the PR #9 note records defects/follow-up (AUD-004, AUD-014) and requires CM disposition of the 10 docs + 2 scripts (C3). A second non-author confirmation remains open. Owner Halid / Eyuel |
| **C-06** Register statuses updated after C-01 to C-05 | **Open / not applicable** | Register not updated; no "BL1 Approved" status may be recorded while approval is withheld |

### 4. Decision and next step

**BL1 remains WITHHELD.** `BL1` (`f63ef27`) must not be moved; no corrected baseline tag is to be created until C-01 and C-05 are closed, C-03 is proposed, and the CCB approves the corrected baseline. The Section 7 re-review sign-off remains blank. Next re-review: on submission of the corrected baseline tag proposal and closure of C-01/C-05 (CWS-BLR-002 addendum §4; CWS-COORD-001 §11).
