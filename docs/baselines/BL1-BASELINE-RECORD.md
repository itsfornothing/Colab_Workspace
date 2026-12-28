# Baseline 1 (BL1) — Baseline Record and Review

**Project:** Colab Workspace — Collaborative Platform Built on Microservices  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Course:** SWEG5103 — Software Configuration Management  
**Baseline ID:** BL1  
**Baseline version:** 1.0  
**Record owner:** Firaol Tsegaye — Configuration Manager  
**Record status:** Approval WITHHELD; reconciliation with the tag inventory and current `main` recorded 2026-12-28.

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
| Current `main` at reconciliation | `32e828d3c09d54ff004ff48564d2f35599567290` |
| Reconciliation date | 2026-12-28 |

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
| Team Lead / CCB chair | Halid Mohammed | Pending confirmation |
| Affected CI owners | Relevant owners | Pending confirmation |

**BL1 approval status: WITHHELD.** The tag was created by the Frontend Developer rather than the Configuration Manager and is missing planned BL1 CIs.  
No approval date or signature is fabricated in this record.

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
