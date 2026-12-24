# Baseline 2 (BL2) — Baseline Record

**Project:** Colab Workspace  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Course:** SWEG5103 — Software Configuration Management  
**Baseline ID:** BL2  
**Baseline version:** 1.0  
**Prepared by:** Firaol Tsegaye — Configuration Manager  
**Record date:** 2026-12-24  
**Status:** Candidate — pending completion and approval

## 1. Purpose

Baseline 2 represents the working Colab Workspace prototype after implementation of the project's approved change requests. It establishes a controlled repository snapshot for the second project baseline.

## 2. Baseline Identification

| Field | Value |
|---|---|
| Baseline name | Baseline 2 |
| Proposed tag | `BL2` (existing tag pending disposition) |
| Candidate branch | `main` (remote-tracking branch `origin/main`) |
| Candidate commit | `a088fc30904b12fcb1e63c65d1919d039df6ee37` |
| Existing `BL2` tag | Lightweight tag pointing to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` |
| Existing `v1.1` tag | Lightweight tag pointing to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` |
| Tag object SHA | Not applicable — existing tags are lightweight |
| Baseline approval | Pending actual team approval |
| Tag creation date | Existing tags point to a commit dated 2026-12-07 |

The candidate commit `a088fc30904b12fcb1e63c65d1919d039df6ee37` is not yet declared the approved BL2 commit.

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
| CR-001 | Workspace creation validation and frontend improvements | Implementation merged through PR #9; verification evidence pending |
| CR-002 | Unique workspace slug generation | Partially implemented; completion required |
| CR-003 | Workspace API regression tests | Tests added through PR #10; test execution evidence pending |

## 5. Baseline Verification

The following repository evidence has been identified:

- PR #9 merged and is included in `origin/main`, merge commit `feb8e5107134a76a27c7527b7d615e53b2d4934e`.
- PR #10 merged and is included in `origin/main`, merge commit `3d78480115f4960b8154235bb26ab2b647a45298`.
- PR #11 merged and is included in `origin/main`, merge commit `6bce712`.
- BL1 exists as an annotated Git tag.
- The `origin/main` branch contains the project's implementation and documentation.
- Existing `BL2` and `v1.1` tags point to `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`.

Test results are not asserted as passing in this record; test execution evidence has not yet been recorded.

Outstanding verification:

- Complete CR-002 implementation and testing.
- Obtain test execution and reviewer evidence for CR-003.
- Obtain test execution and reviewer evidence for CR-001.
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

BL2 is currently a candidate baseline. The proposed commit and configuration items have been identified, but the baseline must not be tagged as approved until the outstanding change implementation, verification and approval requirements are completed.

The existing `BL2` tag remains at `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` and has not been moved. Once the team agrees that it is an incorrectly placed baseline, the tag may be corrected and that decision documented.

**Final BL2 tag:** Pending team decision  
**Final approved commit SHA:** Pending team approval  
**Approval date:** Pending
