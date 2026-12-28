# Colab Workspace — Change Log

**Document ID:** CWS-DOC-004 (as assigned in the CI Register)  
**Version:** 1.2  
**Owner:** Firaol Tsegaye — Configuration Manager  
**Last updated:** 2026-12-29  
**Status:** Under review; updated with verified repository facts as of 2026-12-29. CCB decisions of 21 December 2026 (CWS-CCB-001) remain on record; CCB Session No. 2 minute recorded no quorum and no decisions adopted.

This log records the current evidence-backed status of CR-001 through CR-005. A merged pull request is implementation evidence, not by itself proof of CCB approval or functional acceptance. No CR is marked CLOSED in this update.

## 1. Change request status — as of 2026-12-28

| CR | Summary | Affected CIs (initial) | GitHub evidence | Decision (as recorded) | Implementation status | Status | Next action |
|---|---|---|---|---|---|---|---|
| CR-001 | Workspace creation validation and user-facing error handling | CWS-SRC-002, CWS-SRC-004, CWS-SRC-005, CWS-SRC-006, CWS-SRC-001, CWS-TST-001 | PR #9 merge `feb8e5107134a76a27c7527b7d615e53b2d4934e`; PR #14 formal APPROVED by `Eyuel763` (review 6515487652), merged into `main` at `381654d2ae00ebc8d416e24e64104eeea85465a3` (2026-12-28) | CWS-CCB-001 (21 Dec 2026): Approved with conditions | Fix merged into `main` via PR #14; post-merge verification pending; CR-001 remains **OPEN** pending post-merge verification and CCB closure | **OPEN** | Complete post-merge verification and CCB closure; record remaining condition dispositions |
| CR-002 | Generate unique workspace slugs | CWS-SRC-001, CWS-DB-001, CWS-TST-001 | PR #10 merge `3d78480115f4960b8154235bb26ab2b647a45298` (partial); PR #18 open with changes requested, not merged | CWS-CCB-001 (21 Dec 2026): Approved with conditions — rework | Partial; unique slug generation is not merged on `main` (PR #18 open with changes requested) | **OPEN** | Resolve PR #18 requested changes; complete slug generation/collision handling/tests, review and CCB closure |
| CR-003 | Workspace API regression tests | CWS-TST-001, CWS-SRC-001, CWS-DB-001 | PR #10 merge `3d78480115f4960b8154235bb26ab2b647a45298` (13 workspace-service tests); PR #14 merge `381654d2ae00ebc8d416e24e64104eeea85465a3` (frontend picker tests); auth tests in `services/user_service/` (`accounts/tests.py`, `app/tests.py`) remain placeholders | CWS-CCB-001 (21 Dec 2026): Approved — partial delivery accepted | Partial; authentication tests in `services/user_service/` are still placeholders and remaining regression coverage is incomplete | **OPEN** | Implement authentication tests in `services/user_service/`, complete regression coverage and evidence, CCB closure |
| CR-005 | SRS API contract correction — FR-WS-001 and FR-WS-002 | CWS-REQ-001 | `docs/change_control/CR-005_srs-api-contract-correction.md` | **Pending CCB approval** | **Pending CCB approval** — no edit made to SRS until CCB decision is recorded | **OPEN** | Obtain CCB approval; then update SRS v1.0 → v1.1 and raise implementation PR |

## 2. Merged pull request entries — as of 2026-12-28

| PR | Summary | Merge commit SHA | Merged | Review / approval | Notes |
|---|---|---|---|---|---|
| PR #14 | CR-001 workspace picker validation | `381654d2ae00ebc8d416e24e64104eeea85465a3` | 2026-12-28 | Formally **APPROVED** by `Eyuel763` | Merged into `main`. **CR-001 remains OPEN** pending post-merge verification and CCB closure. |
| PR #17 | A-14 Trivy report artifact workflow | `4bdc9bf0e835ba7e8a922c3ec9aac448d64c2ccc` | 2026-12-28 | Formally **APPROVED** by `fira195` | Workflow change publishing the Trivy report as an artifact instead of pushing to protected `main`. |
| PR #20 | CCB Session No. 2 minute and 27 December 2026 checkpoint | `32e828d3c09d54ff004ff48564d2f35599567290` | 2026-12-28 | Formally **APPROVED** by `fira195` | Current `main` HEAD at 2026-12-28. Records the CCB Session No. 2 minute and 27 December checkpoint. |

**Current `main` / `origin/main`:** `32e828d3c09d54ff004ff48564d2f35599567290` (verified 2026-12-28).

## 3. Baseline and tag status — as of 2026-12-28

| Item | Verified status |
|---|---|
| `BL1` | **WITHHELD / NOT APPROVED** — annotated tag object `158c6506601dadf2e88929b08af70ab558f327b5` → target commit `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`; tagger `Ekram-ekiti <ekru6482@gmail.com>`, 2026-12-07 19:55:35 UTC, unsigned; created by Frontend Developer rather than the Configuration Manager; missing planned BL1 CIs |
| `BL2` | **NOT APPROVED** — lightweight tag → target commit `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (commit author `Firaol`, 2026-12-07 20:21:54 UTC); 0/10 gate criteria closed; premature tag |
| `v1.0` | Lightweight tag → target commit `f026484e46d28c9daa13144bc5a6741b66929b6b` (commit author `Halid Mohamed`, 2026-05-02 08:35:22 UTC); GitHub Releases: **0 published**; not approved |
| `v1.1` | Lightweight tag → target commit `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (same commit as `BL2`; commit author `Firaol`, 2026-12-07 20:21:54 UTC); GitHub Releases: **0 published**; not approved |

**No tags were moved or deleted; formal CCB authorization is required for Paper 3 tag disposition.**

## 4. Change control notes — 2026-12-28

- **No approved CR-004 exists.** The CR-004 motion in CWS-CCB-002 Paper 1 was not adopted.
- **CCB Session No. 2 minute** (recorded 2026-12-27 in CWS-CCB-002) recorded **no quorum and no decisions adopted**. The 21 December 2026 decisions in CWS-CCB-001 remain the only decisions on record.
- **CR-001** remains **OPEN** pending post-merge verification and CCB closure, despite PR #14 being merged into `main`.
- **CR-002** remains **OPEN**; PR #18 is open with changes requested and is not merged.
- **CR-003** remains **OPEN**; auth tests in `services/user_service/` are still placeholders.
- **BL1** is **WITHHELD** and **BL2** is **NOT APPROVED**.

## 5. Decision and status rules

1. The Configuration Manager records CR IDs, affected CIs, links, SHAs and status.
2. The CCB decision must be explicitly recorded as Approved, Approved with Conditions, Rejected, or Deferred. Do not infer approval from a merge.
3. Implementation status is tracked separately from approval status.
4. A CR is closed only when its decision, implementation, review and verification evidence are complete.
5. Update this log after each CCB decision, merge, test result or audit finding.
6. No tag is moved or deleted without formal CCB authorization; Paper 3 tag disposition remains pending.

## 6. Prior entries retained (v1.0 — last updated 2026-12-21)

At v1.0 this log recorded the following status, retained here for history and superseded by Section 1:

- **CR-001** — Decision: Pending CCB evidence; Implementation status: In progress / unverified; PR #9 open (head `9a814d117352077b24c4781add035436a389f73e`); frontend testing and reviewer verification pending.
- **CR-002** — Decision: Pending CCB evidence; Implementation status: Partial; slug field exists but creation service does not generate slug; PR #10 merge `3d78480115f4960b8154235bb26ab2b647a45298`.
- **CR-003** — Decision: Pending CCB evidence; Implementation status: Partial; 13 workspace-service test methods added; full suite execution not established by that record; PR #10 merge `3d78480115f4960b8154235bb26ab2b647a45298`.

## 7. Evidence references

- [PR #9 — frontend workspace implementation](https://github.com/itsfornothing/Colab_Workspace/pull/9)
- [PR #10 — backend workspace verification](https://github.com/itsfornothing/Colab_Workspace/pull/10)
- [PR #14 — CR-001 workspace picker validation](https://github.com/itsfornothing/Colab_Workspace/pull/14)
- [PR #17 — A-14 Trivy report artifact workflow](https://github.com/itsfornothing/Colab_Workspace/pull/17)
- [PR #18 — open CR-002 / A-04–A-06 changes](https://github.com/itsfornothing/Colab_Workspace/pull/18)
- [PR #20 — CCB Session No. 2 minute and 27 Dec checkpoint](https://github.com/itsfornothing/Colab_Workspace/pull/20)
- PR #10 merge commit: `3d78480115f4960b8154235bb26ab2b647a45298`
- PR #10 head commit: `605dff197c504dfcdde32dc2f634d7cffc1c0de2`
- PR #9 head commit: `9a814d117352077b24c4781add035436a389f73e`
- PR #14 merge commit: `381654d2ae00ebc8d416e24e64104eeea85465a3`
- PR #17 merge commit: `4bdc9bf0e835ba7e8a922c3ec9aac448d64c2ccc`
- PR #20 merge commit: `32e828d3c09d54ff004ff48564d2f35599567290`
