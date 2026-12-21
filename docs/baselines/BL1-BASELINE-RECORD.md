# Baseline 1 (BL1) — Baseline Record and Review

**Project:** Colab Workspace — Collaborative Platform Built on Microservices  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Course:** SWEG5103 — Software Configuration Management  
**Baseline ID:** BL1  
**Baseline version:** 1.0  
**Record owner:** Firaol Tsegaye — Configuration Manager  
**Record status:** Review required; approval is not established by the available evidence.

## 1. Baseline identification

| Field | Verified value |
|---|---|
| Tag | `BL1` |
| Tag type | Annotated Git tag |
| Tag object SHA | `158c6506601dadf2e88929b08af70ab558f327b5` |
| Tagged commit SHA (40 characters) | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` |
| Tag message | `Baseline 1 - Initial approved configuration baseline` |
| Tagger metadata | `Ekram-ekiti`, dated 2026-12-07T19:55:35Z |
| Signature verification | Unsigned; GitHub reports `verified: false` |
| Repository branch at current review | `main` |
| Review date | 2026-12-21 |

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

**BL1 approval status: NOT CONFIRMED / WITHHELD pending reconciliation.**  
No approval date or signature is fabricated in this record.

## 5. Baseline control

- Preserve the existing `BL1` tag and its target commit SHA.
- Do not create or move BL2 until the baseline contents, CI Register and approvals are reconciled.
- If the team decides a corrected baseline is required, create a new tag name and record its full SHA after formal review and approval.
- Keep this review record with the repository evidence.

## 6. Evidence links

- [BL1 tag](https://github.com/itsfornothing/Colab_Workspace/releases/tag/BL1)
- [Tagged commit](https://github.com/itsfornothing/Colab_Workspace/commit/f63ef2795e5e5d70a9c6daa828ab197c4226a1c0)
- [Current BL1 record](https://github.com/itsfornothing/Colab_Workspace/blob/main/docs/baselines/BL1-BASELINE-RECORD.md)
