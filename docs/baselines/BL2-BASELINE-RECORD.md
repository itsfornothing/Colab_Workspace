# Baseline 2 (BL2) — Baseline Record

**Project:** Colab Workspace  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Course:** SWEG5103 — Software Configuration Management  
**Baseline ID:** BL2  
**Baseline version:** 1.0  
**Prepared by:** Firaol Tsegaye — Configuration Manager  
**Record date:** 2026-12-24  
**Reconciliation date:** 2026-12-28  
**Status:** **NOT APPROVED** — 0/10 gate criteria closed; the existing lightweight `BL2` tag is a premature tag

## 1. Purpose

Baseline 2 represents the working Colab Workspace prototype after implementation of the project's approved change requests. It establishes a controlled repository snapshot for the second project baseline.

## 2. Baseline Identification

| Field | Value |
|---|---|
| Baseline name | Baseline 2 |
| Proposed tag | `BL2` (existing tag pending disposition) |
| Candidate branch | `main` (remote-tracking branch `origin/main`, verified at `32e828d3c09d54ff004ff48564d2f35599567290` on 2026-12-28) |
| Candidate commit | `32e828d3c09d54ff004ff48564d2f35599567290` (current `main`; not yet declared the approved BL2 commit) |
| Prior candidate commit (2026-12-24) | `a088fc30904b12fcb1e63c65d1919d039df6ee37` (now behind `main`) |
| Existing `BL2` tag | Lightweight tag pointing to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (commit author: `Firaol`, 2026-12-07 20:21:54 UTC) |
| Existing `v1.1` tag | Lightweight tag pointing to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (same commit as `BL2`; GitHub Releases: 0 published) |
| Existing `v1.0` tag | Lightweight tag pointing to `f026484e46d28c9daa13144bc5a6741b66929b6b` (commit author: `Halid Mohamed`, 2026-05-02 08:35:22 UTC; GitHub Releases: 0 published) |
| Tag object SHA | Not applicable — existing tags are lightweight |
| Baseline approval | **NOT APPROVED** — 0/10 gate criteria closed; existing `BL2` tag is premature |
| Tag creation date | Existing tags point to a commit dated 2026-12-07 |

The current candidate commit `32e828d3c09d54ff004ff48564d2f35599567290` is not yet declared the approved BL2 commit. The earlier candidate recorded on 2026-12-24, `a088fc30904b12fcb1e63c65d1919d039df6ee37`, is now behind `main`.

The existing `BL2` and `v1.1` tags both point to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`, the December 7 CI Register/SCMP documentation merge (PR #3). They do not point to the candidate commit and do not include the later change-request work. The existing `BL2` tag must not be silently moved; any correction requires team agreement and documentation of that decision.

## 3. Configuration Items

The proposed baseline includes the following configuration item categories:

- Software Configuration Management Plan (SCMP)
- Configuration Item Register (CI Register)
- Software Requirements Specification (SRS)
- User interface mockups
- Frontend application and authentication interface
- Backend microservices and workspace functionality
- Database models and migrations
- Shared application components
- Automated tests
- Change Request Forms CR-001, CR-002 and CR-003
- Change Log
- Baseline records and release documentation

The final CI list and versions must be reconciled with the CI Register.

## 4. Change Request Status

| CR | Description | Current status |
|---|---|---|
| CR-001 | Workspace creation validation and frontend improvements | **OPEN** — fix PR #14 merged into `main` at `381654d2ae00ebc8d416e24e64104eeea85465a3` on 2026-12-28, formally APPROVED by `Eyuel763`; post-merge verification and CCB closure pending |
| CR-002 | Unique workspace slug generation | **OPEN** — PR #18 remains open with changes requested; slug change not merged on `main` |
| CR-003 | Workspace API regression tests | **OPEN** — auth tests in `services/user_service/` (`accounts/tests.py`, `app/tests.py`) are still placeholders; regression coverage incomplete |

## 5. Baseline Verification

The following repository evidence has been identified:

- PR #9 merged and is included in `origin/main`, merge commit `feb8e5107134a76a27c7527b7d615e53b2d4934e`.
- PR #10 merged and is included in `origin/main`, merge commit `3d78480115f4960b8154235bb26ab2b647a45298`.
- PR #11 merged and is included in `origin/main`, merge commit `6bce712`.
- PR #14 merged into `main` at `381654d2ae00ebc8d416e24e64104eeea85465a3` on 2026-12-28, formally APPROVED by `Eyuel763`; CR-001 remains OPEN pending post-merge verification and CCB closure.
- PR #17 merged into `main` at `4bdc9bf0e835ba7e8a922c3ec9aac448d64c2ccc` on 2026-12-28, formally APPROVED by `fira195`.
- PR #20 merged into `main` at `32e828d3c09d54ff004ff48564d2f35599567290` on 2026-12-28, formally APPROVED by `fira195`; this is the current `main` head at reconciliation.
- BL1 exists as an annotated Git tag; approval is withheld.
- The `origin/main` branch contains the project's implementation and documentation.
- Existing `BL2` and `v1.1` tags point to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`; both are lightweight and not approved.
- Existing `v1.0` tag is a lightweight tag pointing to `f026484e46d28c9daa13144bc5a6741b66929b6b`; GitHub Releases: 0 published.

Test results are not asserted as passing in this record; test execution evidence has not yet been recorded.

Outstanding verification:

- Complete CR-002 implementation and testing; resolve PR #18 changes requested.
- Obtain test execution and reviewer evidence for CR-003, including authentication tests in `services/user_service/`.
- Complete post-merge verification and CCB closure for CR-001.
- Verify the working prototype.
- Reconcile the CI Register and baseline contents.
- Complete the configuration audit.
- Obtain baseline approval from the team.

## 6. Approval Record

| Responsibility | Name | Decision |
|---|---|---|
| Configuration Manager | Firaol Tsegaye | Prepared |
| Team Lead | Halid Mohammed | Pending |
| Reviewer / Test Engineer | Eyuel G/Selassie | Pending verification |

## 7. Baseline Status

BL2 is **NOT APPROVED**. The 21 December 2026 gate review (CWS-BLR-002) found **0 of 10 gate criteria closed** (1 partial, 9 not met), and the 25 December 2026 re-check was unchanged. The proposed commit and configuration items have been identified, but the baseline must not be tagged as approved until the outstanding change implementation, verification and approval requirements are completed.

The existing `BL2` tag remains at `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` and has not been moved. Once the team agrees that it is an incorrectly placed baseline, the tag may be corrected and that decision documented.

**Final BL2 tag:** Pending CCB decision (existing `BL2` tag not approved)  
**Final approved commit SHA:** Pending CCB approval (current `main` at reconciliation: `32e828d3c09d54ff004ff48564d2f35599567290`)  
**Approval date:** Pending

**No tags were moved or deleted; formal CCB authorization is required for Paper 3 tag disposition.**

## 8. Tag Inventory and reconciliation — 2026-12-28

| Tag | Tag type | Tag object SHA | Target commit SHA | Tagger / commit author and timestamp | Approval status and notes |
|---|---|---|---|---|---|
| `BL1` | Annotated | `158c6506601dadf2e88929b08af70ab558f327b5` | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` | Tagger: `Ekram-ekiti <ekru6482@gmail.com>`, 2026-12-07 19:55:35 UTC, unsigned | **Approval WITHHELD** — created by Frontend Developer rather than the Configuration Manager; missing planned BL1 CIs |
| `BL2` | Lightweight | Not applicable | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` | Commit author: `Firaol`, 2026-12-07 20:21:54 UTC | **NOT APPROVED** — 0/10 gate criteria closed; premature tag |
| `v1.0` | Lightweight | Not applicable | `f026484e46d28c9daa13144bc5a6741b66929b6b` | Commit author: `Halid Mohamed`, 2026-05-02 08:35:22 UTC | Not approved; GitHub Releases: **0 published** |
| `v1.1` | Lightweight | Not applicable | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` | Same commit as `BL2`; commit author `Firaol`, 2026-12-07 20:21:54 UTC | Not approved; GitHub Releases: **0 published** |

Current repository state at reconciliation: `main` and `origin/main` are at `32e828d3c09d54ff004ff48564d2f35599567290` (merge of PR #20, 2026-12-28). CCB Session No. 2 minute recorded no quorum and no decisions adopted. No tags were moved or deleted; formal CCB authorization is required for Paper 3 tag disposition.
