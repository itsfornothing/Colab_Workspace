# Baseline 2 (BL2) — Baseline Record

**Project:** Colab Workspace  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Course:** SWEG5103 — Software Configuration Management  
**Baseline ID:** BL2  
**Baseline version:** 1.0  
**Prepared by:** Firaol Tsegaye — Configuration Manager  
**Record date:** 2026-12-24  
**Finalization date:** 2026-12-31  
**Status:** **APPROVED** — CCB Session No. 3 closeout decision recorded on GitHub Issue #15 comment 8248311594 (2026-12-31). Final annotated `BL2` and `v1.1` tags created and pushed by the Configuration Manager on 2026-12-31.

## 1. Purpose

Baseline 2 represents the working Colab Workspace prototype after implementation of the project's approved change requests. It establishes a controlled repository snapshot for the second project baseline.

## 2. Baseline Identification

| Field | Value |
|---|---|
| Baseline name | Baseline 2 |
| Final annotated `BL2` tag | Tag object `c9b4906ca3abdf6dec1256dc3cd04c3aeeca39dc` → target commit `97ffb8c85276f77fefabcea29eefeea0f2a08f67` |
| Final annotated `v1.1` tag | Tag object `c788a4c6772624793c2c6516d669929f25754c6e` → target commit `97ffb8c85276f77fefabcea29eefeea0f2a08f67` |
| Final annotated `BL1` tag | Tag object `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` → target commit `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` |
| Final annotated `v1.0` tag | Tag object `5eb95380da03c18cef535d5f3f711a28d1e6b469` → target commit `f026484e46d28c9daa13144bc5a6741b66929b6b` |
| Candidate branch | `main` (remote-tracking branch `origin/main`, verified at `97ffb8c85276f77fefabcea29eefeea0f2a08f67` on 2026-12-31) |
| Approved commit | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` (final closeout commit; merge of PR #27) |
| Prior candidate commit (2026-12-28) | `32e828d3c09d54ff004ff48564d2f35599567290` (historical) |
| Earlier candidate commit (2026-12-24) | `a088fc30904b12fcb1e63c65d1919d039df6ee37` (historical) |
| Historical replaced `BL2` tag | Lightweight tag pointing to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (historical old `492f5f4`; replaced 2026-12-31) |
| Historical replaced `v1.1` tag | Lightweight tag pointing to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (historical old `492f5f4`; replaced 2026-12-31) |
| Historical replaced `v1.0` tag | Lightweight tag pointing to `f026484e46d28c9daa13144bc5a6741b66929b6b` (historical old `f026484`; replaced 2026-12-31) |
| Historical replaced `BL1` tag | Annotated tag object `158c6506601dadf2e88929b08af70ab558f327b5` → target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` (historical old `f63ef27`; replaced 2026-12-31) |
| Tag object SHAs | `BL2` `c9b4906ca3abdf6dec1256dc3cd04c3aeeca39dc`; `v1.1` `c788a4c6772624793c2c6516d669929f25754c6e`; `BL1` `2153bc7b05197e8924ca89f83e51bef8fe9d81d4`; `v1.0` `5eb95380da03c18cef535d5f3f711a28d1e6b469` |
| Baseline approval | **APPROVED** — CCB Session No. 3 closeout (Issue #15 comment 8248311594, 2026-12-31) |
| Tag creation date | 2026-12-31 11:15:05 +0300 (08:15:05 UTC) |

The final approved commit for BL2 is `97ffb8c85276f77fefabcea29eefeea0f2a08f67`, the merge of the Step 2 CM closeout PR #27 containing CI Register v1.1, Change Log v1.2, and the BL1/BL2 baseline records. The historical lightweight `BL2`/`v1.1` tags at `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` and the historical lightweight `v1.0` tag at `f026484e46d28c9daa13144bc5a6741b66929b6b` were replaced with approved annotated tags under the CCB Session No. 3 closeout authorization (Issue #15 comment 8248311594). Their historical SHAs are preserved in this record and in `docs/change_control/CHANGE-LOG.md`.

## 3. Configuration Items

The approved baseline includes the following configuration item categories:

- Software Configuration Management Plan (SCMP)
- Configuration Item Register (CI Register v1.1)
- Software Requirements Specification (SRS)
- User interface mockups
- Frontend application and authentication interface
- Backend microservices and workspace functionality
- Database models and migrations
- Shared application components
- Automated tests
- Change Request Forms CR-001, CR-002 and CR-003
- Change Log v1.2
- Baseline records and release documentation

The final CI list and versions are recorded in `docs/CWS-CIR-001_v1.1.md` (merged via PR #27).

## 4. Change Request Status

| CR | Description | Final status |
|---|---|---|
| CR-001 | Workspace creation validation and frontend improvements | **CLOSED** — CCB Session No. 3 closeout (Issue #15 comment 8248311594); PR #14 merged at `381654d2ae00ebc8d416e24e64104eeea85465a3`; PR #25 frontend gateway/auth routing merged at `5c605e81cd93fe83d646d35320919f7fb6bf620a` |
| CR-002 | Unique workspace slug generation | **DEFERRED (v1.2 Known Limitation)** — PR #18 reopened and updated, not approved/merged; unique slug race/`IntegrityError` handling and `PATCH` rename deferred to v1.2 (Issue #15 comment 8248311594) |
| CR-003 | Workspace API regression tests | **CLOSED** — CCB Session No. 3 closeout (Issue #15 comment 8248311594); PR #24 adds real `user_service` authentication and profile tests (18 test methods), removing the previous placeholder condition |

## 5. Baseline Verification

The following repository evidence has been identified:

- PR #9 merged and is included in `origin/main`, merge commit `feb8e5107134a76a27c7527b7d615e53b2d4934e`.
- PR #10 merged and is included in `origin/main`, merge commit `3d78480115f4960b8154235bb26ab2b647a45298`.
- PR #11 merged and is included in `origin/main`, merge commit `6bce712`.
- PR #14 merged into `main` at `381654d2ae00ebc8d416e24e64104eeea85465a3` on 2026-12-28, formally APPROVED by `Eyuel763`; CR-001 closed by CCB Session No. 3 closeout.
- PR #17 merged into `main` at `4bdc9bf0e835ba7e8a922c3ec9aac448d64c2ccc` on 2026-12-28, formally APPROVED by `fira195`.
- PR #20 merged into `main` at `32e828d3c09d54ff004ff48564d2f35599567290` on 2026-12-28, formally APPROVED by `fira195`.
- PR #24 merged into `main` at `04d19f9746c02c9c425197ff5684055541ee9746` on 2026-12-31, adding real `user_service` authentication and profile tests (18 test methods) and removing the placeholder condition.
- PR #25 merged into `main` at `5c605e81cd93fe83d646d35320919f7fb6bf620a` on 2026-12-31, adding frontend gateway/auth routing, CRA cleanup and tests; supersedes PR #19.
- PR #26 merged into `main` at `c9fe3945fec317e222cec914e710b2e52617f998` on 2026-12-31, recording Gate Review No. 2 and CCB Session No. 3.
- PR #27 merged into `main` at `97ffb8c85276f77fefabcea29eefeea0f2a08f67` on 2026-12-31, adding CI Register v1.1, Change Log v1.2, and the BL1/BL2 baseline records; this is the approved BL2 / v1.1 commit.
- Final annotated `BL1` tag `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` → `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`; final annotated `v1.0` tag `5eb95380da03c18cef535d5f3f711a28d1e6b469` → `f026484e46d28c9daa13144bc5a6741b66929b6b`.
- Final annotated `BL2` tag `c9b4906ca3abdf6dec1256dc3cd04c3aeeca39dc` → `97ffb8c85276f77fefabcea29eefeea0f2a08f67`; final annotated `v1.1` tag `c788a4c6772624793c2c6516d669929f25754c6e` → `97ffb8c85276f77fefabcea29eefeea0f2a08f67`.
- Historical replaced tags: `BL1` object `158c6506601dadf2e88929b08af70ab558f327b5` → `f63ef27`; `BL2`/`v1.1` lightweight → `492f5f4`; `v1.0` lightweight → `f026484`. These old SHAs are preserved for traceability.
- The `origin/main` branch contains the project's implementation and documentation.

Known limitations deferred to v1.2 (per Issue #15 comment 8248311594): PR #18 (`CR-002` unique slug race/rename), tracked `gateway/certs/privkey.pem`, and the 8 failing SAST/Trivy checks on `main` (PyJWT/dependency updates).

## 6. Approval Record

| Responsibility | Name | Decision |
|---|---|---|
| Configuration Manager | Firaol Tsegaye | **APPROVED** — CCB Session No. 3 closeout (Issue #15 comment 8248311594, 2026-12-31) |
| Team Lead | Halid Mohammed | **APPROVED** per CCB Session No. 3 closeout record (Issue #15 comment 8248311594, 2026-12-31) |
| Reviewer / Test Engineer | Eyuel G/Selassie | **APPROVED** per CCB Session No. 3 closeout record (Issue #15 comment 8248311594, 2026-12-31) |

## 7. Baseline Status

BL2 approval status is **APPROVED** under the CCB Session No. 3 closeout decision recorded on GitHub Issue #15 comment 8248311594 (2026-12-31). The approved commit is `97ffb8c85276f77fefabcea29eefeea0f2a08f67`. Gate Review No. 2 (31 December 2026) recorded 0 of 10 gate criteria met at that snapshot; the CCB closeout subsequently approved BL1 and BL2 based on the final closeout commit and authorized replacement of the unapproved tags with clean annotated tags.

**Final annotated `BL2` tag object SHA:** `c9b4906ca3abdf6dec1256dc3cd04c3aeeca39dc` → target `97ffb8c85276f77fefabcea29eefeea0f2a08f67`  
**Final annotated `v1.1` tag object SHA:** `c788a4c6772624793c2c6516d669929f25754c6e` → target `97ffb8c85276f77fefabcea29eefeea0f2a08f67`  
**Final annotated `BL1` tag object SHA:** `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` → target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`  
**Final annotated `v1.0` tag object SHA:** `5eb95380da03c18cef535d5f3f711a28d1e6b469` → target `f026484e46d28c9daa13144bc5a6741b66929b6b`  
**Final approved commit SHA:** `97ffb8c85276f77fefabcea29eefeea0f2a08f67`  
**Approval date:** 2026-12-31

## 8. Historical tag inventory — 2026-12-28 (replaced tags, preserved for traceability)

| Tag | Historical tag type | Historical tag object SHA | Historical target commit SHA | Tagger / commit author and timestamp | Historical approval status and notes |
|---|---|---|---|---|---|
| `BL1` | Annotated | `158c6506601dadf2e88929b08af70ab558f327b5` | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` | Tagger: `Ekram-ekiti <ekru6482@gmail.com>`, 2026-12-07 19:55:35 UTC, unsigned | **Historical — replaced 2026-12-31**; created by Frontend Developer rather than the Configuration Manager; missing planned BL1 CIs |
| `BL2` | Lightweight | Not applicable | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` | Commit author: `Firaol`, 2026-12-07 20:21:54 UTC | **Historical — replaced 2026-12-31**; premature tag (historical old `492f5f4`) |
| `v1.0` | Lightweight | Not applicable | `f026484e46d28c9daa13144bc5a6741b66929b6b` | Commit author: `Halid Mohamed`, 2026-05-02 08:35:22 UTC | **Historical — replaced 2026-12-31**; historical old `f026484` |
| `v1.1` | Lightweight | Not applicable | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` | Same commit as historical `BL2`; commit author `Firaol`, 2026-12-07 20:21:54 UTC | **Historical — replaced 2026-12-31**; historical old `492f5f4` |

## 9. Final approved annotated tag SHAs and BL2 reconciliation — 2026-12-31

### Current repository reference

- `main` and `origin/main` verified at `97ffb8c85276f77fefabcea29eefeea0f2a08f67` (merge of PR #27, 2026-12-31; after PR #24 `04d19f9746c02c9c425197ff5684055541ee9746`, PR #25 `5c605e81cd93fe83d646d35320919f7fb6bf620a`, and PR #26 `c9fe3945fec317e222cec914e710b2e52617f998`).
- Approval status is **APPROVED** — CCB Session No. 3 closeout decision recorded on GitHub Issue #15 comment 8248311594 (2026-12-31).
- Known limitations deferred to v1.2: PR #18 (`CR-002` unique slug race/rename), tracked `gateway/certs/privkey.pem`, and the 8 failing SAST/Trivy checks on `main` (PyJWT/dependency updates).

### Final approved annotated tags

| Tag | Type | Final annotated tag object SHA | Final target commit SHA | Tagger / date | Historical replaced SHA / type |
|---|---|---|---|---|---|
| `BL1` | Annotated | `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` | Firaol Tsegaye `<firaolts195@gmail.com>`, 2026-12-31 11:15:05 +0300 | Annotated object `158c6506601dadf2e88929b08af70ab558f327b5` → target `f63ef27` (old `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`) |
| `BL2` | Annotated | `c9b4906ca3abdf6dec1256dc3cd04c3aeeca39dc` | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` | Firaol Tsegaye `<firaolts195@gmail.com>`, 2026-12-31 11:15:05 +0300 | Lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (old `492f5f4`) |
| `v1.0` | Annotated | `5eb95380da03c18cef535d5f3f711a28d1e6b469` | `f026484e46d28c9daa13144bc5a6741b66929b6b` | Firaol Tsegaye `<firaolts195@gmail.com>`, 2026-12-31 11:15:05 +0300 | Lightweight → `f026484e46d28c9daa13144bc5a6741b66929b6b` (old `f026484`) |
| `v1.1` | Annotated | `c788a4c6772624793c2c6516d669929f25754c6e` | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` | Firaol Tsegaye `<firaolts195@gmail.com>`, 2026-12-31 11:15:05 +0300 | Lightweight → `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (old `492f5f4`) |

**Approval citation:** GitHub Issue #15 comment 8248311594 — https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8248311594 (2026-12-31).

**Historical replaced tag SHAs preserved:** `f63ef27` (old BL1 target), `f026484` (old v1.0 target), `492f5f4` (old BL2/v1.1 target), plus the old annotated BL1 tag object `158c6506601dadf2e88929b08af70ab558f327b5`.

**GitHub Releases were not published as part of this step; release publication remains Step 4.**
