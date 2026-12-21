# Baseline 2 (BL2) — Baseline Record and Readiness Review

**Project:** Colab Workspace — Collaborative Platform Built on Microservices  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Course:** SWEG5103 — Software Configuration Management  
**Baseline ID:** BL2  
**Baseline version:** 1.0 (proposed)  
**Record owner:** Firaol Tsegaye — Configuration Manager  
**Record status:** Draft — NOT READY FOR TAGGING OR APPROVAL  
**Review date:** 2026-12-21

## 1. Purpose

BL2 is intended to freeze the verified working prototype and the approved changes from CR-001, CR-002 and CR-003. This record is a readiness checklist, not evidence that BL2 has been created.

## 2. Baseline identification

| Field | Value |
|---|---|
| Proposed tag | `BL2` |
| Tag object SHA | Not created |
| Tagged commit SHA (40 characters) | **Not available — do not invent** |
| Candidate branch | `main` |
| Candidate main SHA at review | `b9f6fa56a80eb24577f42f598e64a194c1064c09` |
| Approval status | Not approved |
| Approval date | Not applicable |

The current `main` SHA is recorded only as a point-in-time repository reference. It is **not** declared to be the BL2 commit.

## 3. Readiness checklist

| Gate | Required evidence | Current observation | Status |
|---|---|---|---|
| CR-001 | Approved decision, merged implementation, peer review and test evidence | PR #9 remains open; frontend testing/reviewer verification pending | Not met |
| CR-002 | Unique slug behavior implemented, migration/data impact addressed, tests pass | Model field exists but creation service does not generate slug | Not met |
| CR-003 | Regression tests executed and reviewer evidence recorded | PR #10 merged with 13 workspace-service test methods; complete test-run evidence not established here | Partial |
| CI Register | All baseline CIs and paths reconciled with repository | Register/tag contents have discrepancies requiring owner confirmation | Not met |
| BL1 disposition | Team decision on existing BL1 mismatch and corrective baseline approach | BL1 review findings remain open | Not met |
| Security | Relevant security findings resolved or formally accepted | Security scan report exists; release/security disposition not attached to this record | Not verified |
| Release readiness | Release notes and Team Lead approval | No GitHub Releases found for v1.0 or v1.1 | Not met |
| CCB approval | Explicit approval recorded for baseline scope | No BL2 approval evidence | Not met |

## 4. Required configuration items

Before tagging, verify the actual contents and versions of at least:

- SCMP and CI Register
- SRS and UI mockups
- README and implementation status documentation
- frontend web client
- backend services
- shared utilities
- database models and migrations
- gateway, Docker Compose and infrastructure configuration
- automated tests and reviewer verification report
- CR forms and Change Log
- BL1 and BL2 baseline records
- release notes for the target release

Use the current CI Register as the source of the CI IDs and owners, but reconcile path and status inaccuracies with the owners before approval.

## 5. Required actions before BL2

1. Obtain and record the CCB disposition for CR-001, CR-002 and CR-003.
2. Complete CR-001 implementation, review and frontend/API verification.
3. Implement CR-002 slug generation and collision handling; assess existing data and migrations; add tests.
4. Obtain test execution output and reviewer sign-off for CR-003.
5. Reconcile the CI Register against the actual repository and BL1 tagged tree.
6. Resolve the BL1 approval/content discrepancy and document the Team Lead's decision.
7. Complete the physical and functional configuration audit.
8. Prepare release notes and obtain explicit Team Lead/CCB approval.
9. Select the exact approved commit, record its full 40-character SHA, create the BL2 tag once, and verify the tag resolves to that commit.

## 6. Approval record

| Role | Name | Decision / signature |
|---|---|---|
| Configuration Manager | Firaol Tsegaye | Pending |
| Team Lead / CCB chair | Halid Mohammed | Pending |
| Affected CI owners | Relevant owners | Pending |
| Reviewer / Test Engineer | Eyuel G/Selassie | Pending verification |

**BL2 status: NOT READY. No BL2 tag has been created.**

## 7. Evidence links

- [Current main commit](https://github.com/itsfornothing/Colab_Workspace/commit/b9f6fa56a80eb24577f42f598e64a194c1064c09)
- [PR #9 — frontend workspace implementation](https://github.com/itsfornothing/Colab_Workspace/pull/9)
- [PR #10 — backend workspace verification](https://github.com/itsfornothing/Colab_Workspace/pull/10)
- [BL1 record](./BL1-BASELINE-RECORD.md)
