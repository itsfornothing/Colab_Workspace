# Colab Workspace — Change Log

**Document ID:** CWS-DOC-004 (as assigned in the CI Register)  
**Version:** 1.2  
**Owner:** Firaol Tsegaye — Configuration Manager  
**Last updated:** 2026-12-31  
**Status:** Updated with verified repository facts as of 2026-12-31. CR statuses reflect the CCB Session No. 3 closeout motion recorded on GitHub Issue #15; final quorum confirmation on Issue #15 remains required. CCB decisions of 21 December 2026 (CWS-CCB-001) remain on record; the CCB Session No. 2 minute recorded no quorum and no decisions adopted, and the CCB Session No. 3 minute records no quorum at the time of filing.

This log records the current evidence-backed status of CR-001 through CR-003 and the known limitations deferred to v1.2. A merged pull request is implementation evidence, not by itself proof of CCB approval or functional acceptance.

## 1. Change request status — as of 2026-12-31

| CR | Summary | Affected CIs (initial) | GitHub evidence | Decision (as recorded) | Implementation status | Status | Next action |
|---|---|---|---|---|---|---|---|
| CR-001 | Workspace creation validation and user-facing error handling | CWS-SRC-002, CWS-SRC-004, CWS-SRC-005, CWS-SRC-006, CWS-SRC-001, CWS-TST-001 | PR #9 merge `feb8e5107134a76a27c7527b7d615e53b2d4934e`; PR #14 formal APPROVED by `Eyuel763` (review 6515487652), merged into `main` at `381654d2ae00ebc8d416e24e64104eeea85465a3` (2026-12-28); PR #25 frontend gateway/auth routing and CRA cleanup, merged at `5c605e81cd93fe83d646d35320919f7fb6bf620a` (2026-12-31) | CCB Session No. 3 closeout motion on Issue #15 (pending final CCB quorum confirmation) | Fixes and frontend routing/tests merged via PR #14 and PR #25 | **CLOSED** (pending final CCB quorum confirmation) | Record final quorum confirmation on Issue #15 and archive closure evidence |
| CR-002 | Generate unique workspace slugs | CWS-SRC-001, CWS-DB-001, CWS-TST-001 | PR #10 merge `3d78480115f4960b8154235bb26ab2b647a45298` (partial); PR #18 reopened and updated onto `main` `5c605e81` (head `a72e97adcd`), not approved and not merged | CCB Session No. 3 closeout motion on Issue #15: deferred as a v1.2 known limitation | Partial; unique slug generation is not merged on `main`; unique slug race/`IntegrityError` handling and `PATCH` rename behaviour are deferred | **DEFERRED (v1.2 Known Limitation)** | Carry unique slug race handling and `PATCH` rename behaviour to v1.2; complete PR #18 review and tests in v1.2 |
| CR-003 | Workspace API regression tests | CWS-TST-001, CWS-SRC-001, CWS-DB-001 | PR #10 merge `3d78480115f4960b8154235bb26ab2b647a45298` (13 workspace-service tests); PR #14 merge `381654d2ae00ebc8d416e24e64104eeea85465a3` (frontend picker tests); PR #24 merge `04d19f9746c02c9c425197ff5684055541ee9746` (2026-12-31): real `user_service` authentication and profile tests, 18 test methods, removing the previous placeholder condition; PR #25 frontend tests | CCB Session No. 3 closeout motion on Issue #15 (pending final CCB quorum confirmation) | Workspace-service tests, real `user_service` authentication/profile tests (18 test methods), and frontend validation/routing tests merged | **CLOSED** (pending final CCB quorum confirmation) | Record final quorum confirmation on Issue #15; slug tests remain deferred with CR-002 |

## 2. Merged pull request entries — as of 2026-12-31

| PR | Summary | Merge commit SHA | Merged | Review / approval | Notes |
|---|---|---|---|---|---|
| PR #14 | CR-001 workspace picker validation | `381654d2ae00ebc8d416e24e64104eeea85465a3` | 2026-12-28 | Formally **APPROVED** by `Eyuel763` (review 6515487652) | Merged into `main`; CR-001 closure recorded as CLOSED pending final CCB quorum confirmation. |
| PR #17 | A-14 Trivy report artifact workflow | `4bdc9bf0e835ba7e8a922c3ec9aac448d64c2ccc` | 2026-12-28 | Formally **APPROVED** by `fira195` | Workflow change publishing the Trivy report as an artifact instead of pushing to protected `main`. |
| PR #20 | CCB Session No. 2 minute and 27 December 2026 checkpoint | `32e828d3c09d54ff004ff48564d2f35599567290` | 2026-12-28 | Formally **APPROVED** by `fira195` | Records the CCB Session No. 2 minute and 27 December checkpoint. |
| PR #24 | `user_service` authentication and profile tests | `04d19f9746c02c9c425197ff5684055541ee9746` | 2026-12-31 | Approved by `fira195` (2026-12-31 06:22:31 UTC) | Adds real authentication and profile tests in `services/user_service/` (3 files, +479/−3; 18 test methods: `app/tests.py` 15, `accounts/tests.py` 3), removing the previous placeholder condition for CR-003. |
| PR #25 | Frontend gateway/auth routing and CRA cleanup | `5c605e81cd93fe83d646d35320919f7fb6bf620a` | 2026-12-31 | Approved by `itsfornothing` (review 6571520067) | Adds Vite dev proxy and gateway-origin routing, axios refresh queue, auth provider/router fixes, removal of CRA leftovers, Vercel SPA rewrite, tests, and gateway routing docs/scripts. **Supersedes PR #19** (closed 2026-12-31; commit `1c384c4` included via PR #25). |
| PR #26 | Gate Review No. 2 and CCB Session No. 3 records | `c9fe3945fec317e222cec914e710b2e52617f998` | 2026-12-31 | Merge of records PR #26 | Adds Gate Review No. 2 (31 Dec 2026), CCB Session No. 3 notice/minute/decision papers, and 31 December addenda. Current `main` HEAD at 2026-12-31. |

**Current `main` / `origin/main`:** `c9fe3945fec317e222cec914e710b2e52617f998` (verified 2026-12-31).

## 3. Known limitations deferred to v1.2

The following items are explicitly deferred to v1.2 and remain open known limitations:

| Item | Description | Status / owner |
|---|---|---|
| PR #18 / CR-002 — unique slug race and rename | Unique workspace slug generation, race/`IntegrityError` handling, and `PATCH` workspace rename behaviour remain unmerged in PR #18 (reopened and updated, not approved). The slug race/rename work is deferred to v1.2. | **DEFERRED to v1.2** — Ekram Jemal / Eyuel G/Selassie |
| Tracked `gateway/certs/privkey.pem` | The private key `gateway/certs/privkey.pem` is currently tracked in the repository alongside `gateway/certs/fullchain.pem`. Secrets and keys are excluded from configuration control; the committed private key remains a pending PCA/security finding for disposition. | **Known limitation** — pending disposition (Ekram Jemal / CCB) |
| 8 failing SAST/Trivy checks on `main` | `Dependency audit` and seven `Trivy image scan` checks fail on `main` (11 success / 8 failure); the tracked Trivy report still records 52 findings (45 HIGH, 7 CRITICAL). PyJWT/dependency and image updates (including PyJWT 2.15.0 and Django 5.2.20) remain unmerged with PR #18 and are deferred to v1.2. No security waiver is recorded. | **Known limitation** — F-14/AUD-011 open; Ekram Jemal / CCB |

## 4. Baseline and tag status — as of 2026-12-31

| Item | Verified status |
|---|---|
| `BL1` | **Pending CCB Session No. 3 Quorum** — annotated tag object `158c6506601dadf2e88929b08af70ab558f327b5` → target commit `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`; tagger `Ekram-ekiti <ekru6482@gmail.com>`, 2026-12-07 19:55:35 UTC, unsigned; created by Frontend Developer rather than the Configuration Manager; missing planned BL1 CIs. BL1 conditions: C-02 = MET; C-01 = Pending revised CI Register commit / CCB sign-off; C-05 = Partial (branch protection enabled, Eyuel's retrospective notes posted; PR #12 placement and second reviewer pending). |
| `BL2` | **Pending CCB Session No. 3 Quorum** — lightweight tag → target commit `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (commit author `Firaol`, 2026-12-07 20:21:54 UTC); Gate Review No. 2 records 0/10 gate criteria met; premature tag, not approved. |
| `v1.0` | Lightweight tag → target commit `f026484e46d28c9daa13144bc5a6741b66929b6b` (commit author `Halid Mohamed`, 2026-05-02 08:35:22 UTC); GitHub Releases: **0 published**; not approved. |
| `v1.1` | Lightweight tag → target commit `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (same commit as `BL2`; commit author `Firaol`, 2026-12-07 20:21:54 UTC); GitHub Releases: **0 published**; not approved. |

**Final annotated tag SHA placeholders (to be filled immediately after CCB quorum authorizes re-tagging):**

- Final annotated `BL1` tag SHA: `TBD — pending CCB Session No. 3 quorum authorization` (historical old target: `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`)
- Final annotated `BL2` tag SHA: `TBD — pending CCB Session No. 3 quorum authorization` (historical old target: `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`)
- Final annotated `v1.0` tag SHA: `TBD — pending CCB Session No. 3 quorum authorization` (historical old target: `f026484e46d28c9daa13144bc5a6741b66929b6b`)
- Final annotated `v1.1` tag SHA: `TBD — pending CCB Session No. 3 quorum authorization` (historical old target: `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`)

**No tags were moved or deleted; formal CCB authorization is required for tag disposition and re-tagging. Historical old SHAs `f63ef27`, `f026484`, and `492f5f4` are preserved for traceability.**

## 5. Change control notes — 2026-12-31

- **No approved CR-004 exists.** The CR-004 motion in CWS-CCB-002 Paper 1 was not adopted.
- **CCB Session No. 3** was convened on GitHub Issue #15 on 31 December 2026; the filed minute records no quorum and no decisions at the time of filing. CR-001 and CR-003 are recorded as **CLOSED** and CR-002 as **DEFERRED (v1.2 Known Limitation)** per the closeout motion on Issue #15, each pending final CCB quorum confirmation.
- **CR-001** is **CLOSED (pending final CCB quorum confirmation)**; PR #14 and PR #25 are linked as implementation evidence.
- **CR-002** is **DEFERRED (v1.2 Known Limitation)**; PR #18 is reopened and not merged, and unique slug race/`PATCH` rename work is deferred to v1.2.
- **CR-003** is **CLOSED (pending final CCB quorum confirmation)**; PR #24 provides real `user_service` authentication and profile tests (18 test methods) and removes the placeholder condition.
- **BL1 and BL2 approval status remains Pending CCB Session No. 3 Quorum.** No `APPROVED` signature is recorded until Issue #15 quorum is confirmed.

## 6. Decision and status rules

1. The Configuration Manager records CR IDs, affected CIs, links, SHAs and status.
2. The CCB decision must be explicitly recorded as Approved, Approved with Conditions, Rejected, or Deferred. Do not infer approval from a merge.
3. Implementation status is tracked separately from approval status.
4. A CR is closed only when its decision, implementation, review and verification evidence are complete.
5. Update this log after each CCB decision, merge, test result or audit finding.
6. No tag is moved or deleted without formal CCB authorization; tag disposition and re-tagging remain pending CCB quorum.

## 7. Prior entries retained (v1.0 — last updated 2026-12-21; v1.1 — last updated 2026-12-28)

At v1.0 this log recorded the following status, retained here for history and superseded by Section 1:

- **CR-001** — Decision: Pending CCB evidence; Implementation status: In progress / unverified; PR #9 open (head `9a814d117352077b24c4781add035436a389f73e`); frontend testing and reviewer verification pending.
- **CR-002** — Decision: Pending CCB evidence; Implementation status: Partial; slug field exists but creation service does not generate slug; PR #10 merge `3d78480115f4960b8154235bb26ab2b647a45298`.
- **CR-003** — Decision: Pending CCB evidence; Implementation status: Partial; 13 workspace-service test methods added; full suite execution not established by that record; PR #10 merge `3d78480115f4960b8154235bb26ab2b647a45298`.

At v1.1 (2026-12-28) this log recorded CR-001, CR-002 and CR-003 as OPEN, BL1 as WITHHELD and BL2 as NOT APPROVED, with `main` at `32e828d3c09d54ff004ff48564d2f35599567290`. Those statuses are superseded by Sections 1, 3 and 4 of this v1.2 record.

## 8. Evidence references

- [PR #9 — frontend workspace implementation](https://github.com/itsfornothing/Colab_Workspace/pull/9)
- [PR #10 — backend workspace verification](https://github.com/itsfornothing/Colab_Workspace/pull/10)
- [PR #14 — CR-001 workspace picker validation](https://github.com/itsfornothing/Colab_Workspace/pull/14)
- [PR #17 — A-14 Trivy report artifact workflow](https://github.com/itsfornothing/Colab_Workspace/pull/17)
- [PR #18 — CR-002 / A-04–A-06 changes (reopened, deferred to v1.2)](https://github.com/itsfornothing/Colab_Workspace/pull/18)
- [PR #19 — Vite startup fix (superseded by PR #25)](https://github.com/itsfornothing/Colab_Workspace/pull/19)
- [PR #20 — CCB Session No. 2 minute and 27 Dec checkpoint](https://github.com/itsfornothing/Colab_Workspace/pull/20)
- [PR #24 — `user_service` authentication and profile tests](https://github.com/itsfornothing/Colab_Workspace/pull/24)
- [PR #25 — frontend gateway/auth routing and CRA cleanup](https://github.com/itsfornothing/Colab_Workspace/pull/25)
- [PR #26 — Gate Review No. 2 and CCB Session No. 3 records](https://github.com/itsfornothing/Colab_Workspace/pull/26)
- [Issue #15 — CCB session record](https://github.com/itsfornothing/Colab_Workspace/issues/15)
- PR #10 merge commit: `3d78480115f4960b8154235bb26ab2b647a45298`
- PR #10 head commit: `605dff197c504dfcdde32dc2f634d7cffc1c0de2`
- PR #9 head commit: `9a814d117352077b24c4781add035436a389f73e`
- PR #14 merge commit: `381654d2ae00ebc8d416e24e64104eeea85465a3`
- PR #17 merge commit: `4bdc9bf0e835ba7e8a922c3ec9aac448d64c2ccc`
- PR #20 merge commit: `32e828d3c09d54ff004ff48564d2f35599567290`
- PR #24 merge commit: `04d19f9746c02c9c425197ff5684055541ee9746`
- PR #25 merge commit: `5c605e81cd93fe83d646d35320919f7fb6bf620a`
- PR #26 merge commit: `c9fe3945fec317e222cec914e710b2e52617f998`
