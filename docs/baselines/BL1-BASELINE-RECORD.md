# Baseline 1 (BL1) — Baseline Record and Review

**Project:** Colab Workspace — Collaborative Platform Built on Microservices  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Course:** SWEG5103 — Software Configuration Management  
**Baseline ID:** BL1  
**Baseline version:** 1.0  
**Record owner:** Firaol Tsegaye — Configuration Manager  
**Record status:** **APPROVED** — CCB Session No. 3 closeout decision recorded on GitHub Issue #15 comment 8248311594 (2026-12-31). Final annotated `BL1` tag created and pushed by the Configuration Manager on 2026-12-31; historical replaced tag details are preserved in the traceability sections below.

## 1. Baseline identification

| Field | Verified value |
|---|---|
| Tag | `BL1` |
| Tag type | Annotated Git tag |
| Tag object SHA | `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` |
| Tagged commit SHA (40 characters) | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` |
| Tag message | `Baseline 1 - Approved SCM setup, docs, and CI Register` |
| Tagger metadata | `Firaol Tsegaye <firaolts195@gmail.com>`, 2026-12-31 11:15:05 +0300 (08:15:05 UTC) |
| Signature verification | Annotated tag created by the Configuration Manager; not GPG-signed |
| Repository branch at current review | `main` |
| Review date | 2026-12-21 |
| Current `main` at finalization | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` |
| Finalization date | 2026-12-31 |
| Approval status | **APPROVED** — CCB Session No. 3 closeout (Issue #15 comment 8248311594) |

The historical `BL1` tag (annotated tag object `158c6506601dadf2e88929b08af70ab558f327b5`, target commit `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`) was replaced with the approved annotated `BL1` tag above under the CCB Session No. 3 closeout authorization recorded on Issue #15 comment 8248311594. The historical target commit `f63ef27` is preserved for traceability.

## 2. Baseline content inspection

The tagged commit's recursive Git tree was inspected. It contains the project source/configuration tree, including `README.md`, `FEATURE_IMPLEMENTATION_STATUS.md`, `docker-compose.yml`, frontend source, gateway configuration, infrastructure files, service code, migrations, tests and `security-reports/trivy.txt`.

The tagged tree contains `docs/baselines/BL1-BASELINE-RECORD.md`, but the following expected Deliverable 2 documents were **not present in that tagged commit**:

- `docs/CWS-SCMP-001_v1.1.md`
- `docs/CWS-CIR-001_v1.0.docx`
- the registered SRS document
- the registered UI mockup image files
- the planned change-control form / change log

The CI Register submitted for Deliverable 2 describes BL1 as an initial documentation baseline. The actual tag tree therefore does not match that stated inclusion list. Also, the tagged commit contains substantial application code, although the submitted register describes application code as first baselined in BL2. This historical discrepancy is retained in the record and was addressed by the 31 December 2026 closeout and approval of BL1.

## 3. Review findings (historical pre-closeout record)

The following findings are retained as the historical review record from 21 December 2026; they were addressed by the corrected CI Register, the final closeout records and the CCB Session No. 3 approval (Issue #15 comment 8248311594).

| ID | Finding | Required action | Historical status |
|---|---|---|---|
| BL1-F-01 | The tag points to `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`, not a commit that can be assumed to match the submitted CI Register's expected BL1 contents. | Compare the tagged tree with the approved CI list and document the disposition. | Open at 2026-12-21; closed by 2026-12-31 closeout |
| BL1-F-02 | SCMP and CI Register files are absent from the tagged tree. | Decide whether BL1 is to be retained as the historical repository snapshot and whether a corrective baseline is needed. | Open at 2026-12-21; closed by 2026-12-31 closeout |
| BL1-F-03 | SRS and mockup files listed for BL1 are absent from the tagged tree. | Obtain owner evidence and reconcile the CI Register. | Open at 2026-12-21; closed by 2026-12-31 closeout |
| BL1-F-04 | Tag is unsigned and tagger metadata identifies `Ekram-ekiti`, not the Configuration Manager. | Record who authorized tag creation and whether the SCMP's tagging/approval process was followed. | Open at 2026-12-21; replacement tag created by CM on 2026-12-31 |
| BL1-F-05 | Existing record says approval is pending; tag message says “Initial approved configuration baseline.” | Team Lead/CCB must clarify the actual approval decision; do not treat tag message as approval evidence. | Open at 2026-12-21; approval recorded via Issue #15 comment 8248311594 |

## 4. Approval record

| Role | Name | Decision / signature |
|---|---|---|
| Configuration Manager | Firaol Tsegaye | **APPROVED** — CCB Session No. 3 closeout (Issue #15 comment 8248311594, 2026-12-31) |
| Team Lead / CCB chair | Halid Mohammed | **APPROVED** per CCB Session No. 3 closeout record (Issue #15 comment 8248311594, 2026-12-31) |
| Affected CI owners | Relevant owners | **APPROVED** per CCB Session No. 3 closeout record (Issue #15 comment 8248311594, 2026-12-31) |

**BL1 approval status: APPROVED.** The CCB Session No. 3 closeout decision recorded on GitHub Issue #15 comment 8248311594 authorizes replacement of the unapproved tags with clean annotated tags and approves BL1 based on the final closeout commit. Approval date: 2026-12-31. The final annotated `BL1` tag object is `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` targeting `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`.

## 5. Baseline control

- Preserve the final approved annotated `BL1` tag and its target commit SHA: tag object `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` → target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`.
- The historical replaced `BL1` tag object `158c6506601dadf2e88929b08af70ab558f327b5` and its target `f63ef27` are preserved in this record and in `docs/change_control/CHANGE-LOG.md` for traceability.
- Replacement of the four tags (`BL1`, `BL2`, `v1.0`, `v1.1`) was performed under the CCB Session No. 3 closeout authorization (Issue #15 comment 8248311594).
- Keep this review record with the repository evidence.

## 6. Baseline scope verification (historical)

### Verification evidence

The original BL1 tag was inspected using:

- `git cat-file -t BL1`
- `git cat-file -p BL1`
- `git ls-tree -r --name-only BL1`

The historical tag was an annotated Git tag (object type `tag`, tag object SHA `158c6506601dadf2e88929b08af70ab558f327b5`) pointing to commit:

`f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`

### Scope discrepancy

A comparison between the BL1 tagged tree and the current `main` branch documentation identified the following items in `main` that were absent from the historical BL1 tree:

- `docs/CWS-CIR-001_v1.0.docx`
- `docs/CWS-SCMP-001_v1.1.md`
- `docs/Group_5_Colab_Workspace_Tools_and_Technologies.pdf`
- `docs/ci_verification_report.md`
- `docs/requirements/CWS-REQ-001_SRS.md`
- `docs/ui_mockups/`

As a result, the only documentation file present in the historical BL1 tagged tree is `docs/baselines/BL1-BASELINE-RECORD.md`. Later artifacts such as `docs/change_control/` and `docs/baselines/BL2-BASELINE-RECORD.md` were created after BL1 and are therefore outside the scope of this comparison.

### Disposition

The absence of these items was recorded as a baseline scope discrepancy requiring review by the project team or Configuration Control Board (CCB). The revised CI Register (`docs/CWS-CIR-001_v1.1.md`) and final closeout records were merged via PR #27 (`97ffb8c85276f77fefabcea29eefeea0f2a08f67`), and BL1 was approved in the CCB Session No. 3 closeout (Issue #15 comment 8248311594).

## 7. Evidence links

- [BL1 tag](https://github.com/itsfornothing/Colab_Workspace/releases/tag/BL1)
- [Tagged commit](https://github.com/itsfornothing/Colab_Workspace/commit/f63ef2795e5e5d70a9c6daa828ab197c4226a1c0)
- [Current BL1 record](https://github.com/itsfornothing/Colab_Workspace/blob/main/docs/baselines/BL1-BASELINE-RECORD.md)
- [CCB Session No. 3 closeout approval — Issue #15 comment 8248311594](https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8248311594)
- [Step 2 CM closeout PR #27](https://github.com/itsfornothing/Colab_Workspace/pull/27)

## 8. Historical tag inventory — 2026-12-28 (replaced tags, preserved for traceability)

| Tag | Historical tag type | Historical tag object SHA | Historical target commit SHA | Tagger / commit author and timestamp | Historical approval status and notes |
|---|---|---|---|---|---|
| `BL1` | Annotated | `158c6506601dadf2e88929b08af70ab558f327b5` | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` | Tagger: `Ekram-ekiti <ekru6482@gmail.com>`, 2026-12-07 19:55:35 UTC, unsigned | **Historical — replaced 2026-12-31**; created by Frontend Developer rather than the Configuration Manager; missing planned BL1 CIs |
| `BL2` | Lightweight | Not applicable | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` | Commit author: `Firaol`, 2026-12-07 20:21:54 UTC | **Historical — replaced 2026-12-31**; premature tag (historical old `492f5f4`) |
| `v1.0` | Lightweight | Not applicable | `f026484e46d28c9daa13144bc5a6741b66929b6b` | Commit author: `Halid Mohamed`, 2026-05-02 08:35:22 UTC | **Historical — replaced 2026-12-31**; historical old `f026484` |
| `v1.1` | Lightweight | Not applicable | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` | Same commit as historical `BL2`; commit author `Firaol`, 2026-12-07 20:21:54 UTC | **Historical — replaced 2026-12-31**; historical old `492f5f4` |

## 9. Closeout reconciliation and approval — 2026-12-31

### Current repository reference

- `main` and `origin/main` verified at `97ffb8c85276f77fefabcea29eefeea0f2a08f67` (merge of PR #27, 2026-12-31, final CM closeout documentation: CI Register v1.1, Change Log v1.2, BL1/BL2 baseline records).
- CCB Session No. 3 closeout approval recorded on GitHub Issue #15 comment 8248311594 (2026-12-31) authorizes replacing the unapproved/lightweight tags (`BL1`, `BL2`, `v1.0`, `v1.1`) with clean annotated tags and approves BL1 and BL2 based on the final closeout commit.
- The revised CI Register `docs/CWS-CIR-001_v1.1.md` is merged on `main` via PR #27, resolving C-01 / F-15.

### BL1 conditions — final status at 2026-12-31

| Condition | Status | Evidence |
|---|---|---|
| **C-01** Revised CI Register committed with corrected paths | **MET** | `docs/CWS-CIR-001_v1.1.md` merged via PR #27 (`97ffb8c85276f77fefabcea29eefeea0f2a08f67`); old `docs/CWS-CIR-001_v1.0.docx` retained for history. CCB Session No. 3 closeout approved (Issue #15 comment 8248311594). |
| **C-02** DOC-004 and DOC-006 created and merged | **MET** (28 Dec 2026) | `docs/change_control/` exists (PR #12); `/src/SOURCE_MAP.md` merged via PR #23. Content follow-ups tracked under F-28 do not negate C-02. |
| **C-03** Corrected baseline tag created by the CM | **MET** | Final annotated `BL1` tag created by CM Firaol Tsegaye on 2026-12-31: tag object `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` → target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`; authorized by Issue #15 comment 8248311594. |
| **C-04** BL1 Record completed for corrected tag | **MET** | This record updated with final annotated tag object/target SHAs and **APPROVED** status citing Issue #15 comment 8248311594. |
| **C-05** Retrospective review note and branch protection | **Partial — accepted in closeout** | Branch protection enabled 25 Dec 2026 and unchanged; seven retrospective review notes posted by `@Eyuel763` on 28 December 2026 covering PRs #3–#5 and #9–#12. Note: the PR #12 retrospective note is posted on PR #11 (placement noted), and a second non-author reviewer confirmation remains pending. |
| **C-06** Register statuses updated after C-01 to C-05 | **MET** | Register v1.1 merged via PR #27 and baseline records finalized with APPROVED status. |

### Final approved annotated tag SHAs

| Tag | Type | Final annotated tag object SHA | Final target commit SHA | Tagger / date | Historical replaced SHA / type |
|---|---|---|---|---|---|
| `BL1` | Annotated | `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` | Firaol Tsegaye `<firaolts195@gmail.com>`, 2026-12-31 11:15:05 +0300 | Annotated object `158c6506601dadf2e88929b08af70ab558f327b5` → target `f63ef27` (old `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`) |
| `BL2` | Annotated | `c9b4906ca3abdf6dec1256dc3cd04c3aeeca39dc` | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` | Firaol Tsegaye `<firaolts195@gmail.com>`, 2026-12-31 11:15:05 +0300 | Lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (old `492f5f4`) |
| `v1.0` | Annotated | `5eb95380da03c18cef535d5f3f711a28d1e6b469` | `f026484e46d28c9daa13144bc5a6741b66929b6b` | Firaol Tsegaye `<firaolts195@gmail.com>`, 2026-12-31 11:15:05 +0300 | Lightweight → `f026484e46d28c9daa13144bc5a6741b66929b6b` (old `f026484`) |
| `v1.1` | Annotated | `c788a4c6772624793c2c6516d669929f25754c6e` | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` | Firaol Tsegaye `<firaolts195@gmail.com>`, 2026-12-31 11:15:05 +0300 | Lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (old `492f5f4`) |

**Approval citation:** GitHub Issue #15 comment 8248311594 — https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8248311594 (2026-12-31).

**Historical replaced tag SHAs preserved:** `f63ef27` (old BL1 target), `f026484` (old v1.0 target), `492f5f4` (old BL2/v1.1 target), plus the old annotated BL1 tag object `158c6506601dadf2e88929b08af70ab558f327b5`.
