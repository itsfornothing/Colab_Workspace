# Baseline 1 (BL1) — Baseline Record and Review

**Project:** Colab Workspace — Collaborative Platform Built on Microservices  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Course:** SWEG5103 — Software Configuration Management  
**Baseline ID:** BL1  
**Baseline version:** 1.0  
**Record owner:** Firaol Tsegaye — Configuration Manager  
**Record status:** **Pending CCB Session No. 3 Quorum**; reconciliation with the tag inventory and current `main` updated 2026-12-31. Earlier withholding recorded 2026-12-28 remains historical context; no approval is recorded until Issue #15 quorum is confirmed.

## 1. Baseline identification

| Field | Verified value |
|---|---|
| Tag | `BL1` |
| Tag type | Annotated Git tag |
| Tag object SHA | `158c6506601dadf2e88929b08af70ab558f327b5` |
| Tagged commit SHA (40 characters) | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` |
| Tag message | `Baseline 1 - Initial approved configuration baseline` |
| Tagger metadata | `Ekram-ekiti <ekru6482@gmail.com>`, dated 2026-12-07T19:55:35Z (UTC) |
| Signature verification | Unsigned; GitHub reports `verified: false` |
| Repository branch at current review | `main` |
| Review date | 2026-12-21 |
| Current `main` at reconciliation | `c9fe3945fec317e222cec914e710b2e52617f998` |
| Reconciliation date | 2026-12-31 |

The tag is already published. **Do not move, delete, or recreate BL1.** Any correction must use a new, separately named baseline/tag after the team agrees on the corrective procedure.

## 2. Baseline content inspection

The tagged commit's recursive Git tree was inspected. It contains the project source/configuration tree, including `README.md`, `FEATURE_IMPLEMENTATION_STATUS.md`, `docker-compose.yml`, frontend source, gateway configuration, infrastructure files, service code, migrations, tests and `security-reports/trivy.txt`.

The tagged tree contains `docs/baselines/BL1-BASELINE-RECORD.md`, but the following expected Deliverable 2 documents were **not present in that tagged commit**:

- `docs/CWS-SCMP-001_v1.1.md`
- `docs/CWS-CIR-001_v1.0.docx`
- the registered SRS document
- the registered UI mockup image files
- the planned change-control form / change log

The CI Register submitted for Deliverable 2 describes BL1 as an initial documentation baseline. The actual tag tree therefore does not match that stated inclusion list. Also, the tagged commit contains substantial application code, although the submitted register describes application code as first baselined in BL2. This discrepancy must be reviewed and reconciled by the Team Lead, Configuration Manager and CI owners.

## 3. Review findings

| ID | Finding | Required action | Status |
|---|---|---|---|
| BL1-F-01 | The tag points to `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`, not a commit that can be assumed to match the submitted CI Register's expected BL1 contents. | Compare the tagged tree with the approved CI list and document the disposition. | Open |
| BL1-F-02 | SCMP and CI Register files are absent from the tagged tree. | Decide whether BL1 is to be retained as the historical repository snapshot and whether a corrective baseline is needed. | Open |
| BL1-F-03 | SRS and mockup files listed for BL1 are absent from the tagged tree. | Obtain owner evidence and reconcile the CI Register. | Open |
| BL1-F-04 | Tag is unsigned and tagger metadata identifies `Ekram-ekiti`, not the Configuration Manager. | Record who authorized tag creation and whether the SCMP's tagging/approval process was followed. | Open |
| BL1-F-05 | Existing record says approval is pending; tag message says “Initial approved configuration baseline.” | Team Lead/CCB must clarify the actual approval decision; do not treat tag message as approval evidence. | Open |

## 4. Approval record

| Role | Name | Decision / signature |
|---|---|---|
| Configuration Manager | Firaol Tsegaye | Review recorded; approval not granted in this record |
| Team Lead / CCB chair | Halid Mohammed | Pending CCB Session No. 3 quorum confirmation |
| Affected CI owners | Relevant owners | Pending CCB Session No. 3 quorum confirmation |

**BL1 approval status: Pending CCB Session No. 3 Quorum.** The existing `BL1` tag was created by the Frontend Developer rather than the Configuration Manager and is missing planned BL1 CIs. No `APPROVED` signature or approval date is fabricated in this record; approval remains pending confirmation of quorum on GitHub Issue #15.

## 5. Baseline control

- Preserve the existing `BL1` tag and its target commit SHA.
- Do not create or move BL2 until the baseline contents, CI Register and approvals are reconciled.
- If the team decides a corrected baseline is required, create a new tag name and record its full SHA after formal review and approval.
- Keep this review record with the repository evidence.

## 6. Baseline scope verification

### Verification evidence

The BL1 tag was inspected using:

- `git cat-file -t BL1`
- `git cat-file -p BL1`
- `git ls-tree -r --name-only BL1`

The tag is an annotated Git tag (object type `tag`, tag object SHA `158c6506601dadf2e88929b08af70ab558f327b5`) pointing to commit:

`f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`

### Scope discrepancy

A comparison between the BL1 tagged tree and the current `main` branch documentation identified the following items in `main` that are absent from BL1:

- `docs/CWS-CIR-001_v1.0.docx`
- `docs/CWS-SCMP-001_v1.1.md`
- `docs/Group_5_Colab_Workspace_Tools_and_Technologies.pdf`
- `docs/ci_verification_report.md`
- `docs/requirements/CWS-REQ-001_SRS.md`
- `docs/ui_mockups/`

As a result, the only documentation file present in the BL1 tagged tree is `docs/baselines/BL1-BASELINE-RECORD.md`. Later artifacts such as `docs/change_control/` and `docs/baselines/BL2-BASELINE-RECORD.md` were created after BL1 and are therefore outside the scope of this comparison.

### Disposition

The absence of these items is recorded as a baseline scope discrepancy requiring review by the project team or Configuration Control Board (CCB).

No changes have been made to the existing BL1 tag. Formal approval status remains unconfirmed pending documented review and disposition.

## 7. Evidence links

- [BL1 tag](https://github.com/itsfornothing/Colab_Workspace/releases/tag/BL1)
- [Tagged commit](https://github.com/itsfornothing/Colab_Workspace/commit/f63ef2795e5e5d70a9c6daa828ab197c4226a1c0)
- [Current BL1 record](https://github.com/itsfornothing/Colab_Workspace/blob/main/docs/baselines/BL1-BASELINE-RECORD.md)

## 8. Tag Inventory and reconciliation — 2026-12-28

### Verified tag inventory

| Tag | Tag type | Tag object SHA | Target commit SHA | Tagger / commit author and timestamp | Approval status and notes |
|---|---|---|---|---|---|
| `BL1` | Annotated | `158c6506601dadf2e88929b08af70ab558f327b5` | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` | Tagger: `Ekram-ekiti <ekru6482@gmail.com>`, 2026-12-07 19:55:35 UTC, unsigned | **Approval WITHHELD** — created by Frontend Developer rather than the Configuration Manager; missing planned BL1 CIs |
| `BL2` | Lightweight | Not applicable | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` | Commit author: `Firaol`, 2026-12-07 20:21:54 UTC | **NOT APPROVED** — 0/10 gate criteria closed; premature tag |
| `v1.0` | Lightweight | Not applicable | `f026484e46d28c9daa13144bc5a6741b66929b6b` | Commit author: `Halid Mohamed`, 2026-05-02 08:35:22 UTC | Not approved; GitHub Releases: **0 published** |
| `v1.1` | Lightweight | Not applicable | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` | Same commit as `BL2`; commit author `Firaol`, 2026-12-07 20:21:54 UTC | Not approved; GitHub Releases: **0 published** |

### Current repository state

- `main` and `origin/main` verified at `32e828d3c09d54ff004ff48564d2f35599567290` (merge of PR #20, 2026-12-28).
- Earlier merges on 2026-12-28 included PR #14 (`381654d2ae00ebc8d416e24e64104eeea85465a3`) and PR #17 (`4bdc9bf0e835ba7e8a922c3ec9aac448d64c2ccc`).
- CCB Session No. 2 minute recorded no quorum and no decisions adopted.

**No tags were moved or deleted; formal CCB authorization is required for Paper 3 tag disposition.**

## 9. Closeout reconciliation — 2026-12-31

### Current repository reference

- `main` and `origin/main` verified at `c9fe3945fec317e222cec914e710b2e52617f998` (merge of PR #26, 2026-12-31; after PR #24 `04d19f9746c02c9c425197ff5684055541ee9746` and PR #25 `5c605e81cd93fe83d646d35320919f7fb6bf620a`).
- Gate Review No. 2 (31 December 2026) records BL1 as not approved; CCB Session No. 3 was convened on Issue #15 and its filed minute records no quorum at the time of filing. Approval status remains **Pending CCB Session No. 3 Quorum**.
- The revised CI Register `docs/CWS-CIR-001_v1.1.md` is committed on this branch to resolve finding C-01 / F-15 and awaits CCB sign-off.

### BL1 conditions — status at 2026-12-31

| Condition | Status | Evidence / what remains |
|---|---|---|
| **C-01** Revised CI Register committed with corrected paths | **Pending revised CI Register commit / CCB sign-off** | `docs/CWS-CIR-001_v1.1.md` prepared from `src/SOURCE_MAP.md` and current `main` layout; old `docs/CWS-CIR-001_v1.0.docx` retained for history. Final CCB sign-off pending Issue #15 quorum. |
| **C-02** DOC-004 and DOC-006 created and merged | **MET** (28 Dec 2026) | `docs/change_control/` exists (PR #12); `/src/SOURCE_MAP.md` merged via PR #23. Content follow-ups tracked under F-28 do not negate C-02. |
| **C-03** Corrected baseline tag created by the CM | Pending CCB quorum authorization for re-tagging | No corrected tag created; existing `BL1` tag untouched. |
| **C-04** BL1 Record completed for corrected tag | Pending corrected tag and CCB approval | Approval status and signatures remain pending Issue #15 quorum. |
| **C-05** Retrospective review note and branch protection | **Partial** | Branch protection enabled 25 Dec 2026 and unchanged; seven retrospective review notes posted by `@Eyuel763` on 28 December 2026 covering PRs #3–#5 and #9–#12. Note: the PR #12 retrospective note is posted on PR #11 (placement noted), and a second non-author reviewer confirmation remains pending. |
| **C-06** Register statuses updated after C-01 to C-05 | Pending C-01 to C-05 closure | No `BL1 Approved` status recorded while approval remains pending quorum. |

### Final annotated tag SHA placeholders

To be filled in immediately after CCB quorum authorizes re-tagging. Historical old SHAs are preserved for traceability.

| Tag | Final annotated tag SHA (placeholder) | Historical old SHA / type | Notes |
|---|---|---|---|
| `BL1` | `TBD — to be filled immediately after CCB quorum authorizes re-tagging` | Annotated tag object `158c6506601dadf2e88929b08af70ab558f327b5` → target commit `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` (historical old `f63ef27`) | Existing tag untouched |
| `BL2` | `TBD — to be filled immediately after CCB quorum authorizes re-tagging` | Lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (historical old `492f5f4`) | Existing tag untouched |
| `v1.0` | `TBD — to be filled immediately after CCB quorum authorizes re-tagging` | Lightweight → `f026484e46d28c9daa13144bc5a6741b66929b6b` (historical old `f026484`) | Existing tag untouched |
| `v1.1` | `TBD — to be filled immediately after CCB quorum authorizes re-tagging` | Lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (historical old `492f5f4`) | Existing tag untouched |

**No tags were moved, created, or deleted in this update; final annotated tag SHAs remain placeholders pending Issue #15 quorum.**
