# CWS-AUD-001 — Configuration Audit Coordination and Finding Follow-Up Record

| Document control | |
|---|---|
| **Document title** | Configuration Audit Coordination and Finding Follow-Up Record |
| **Document ID / version** | CWS-AUD-001, version 1.0 |
| **Deliverable** | Deliverable 7 – Configuration Audit (Team Lead coordination and follow-up evidence) |
| **Prepared by** | Halid Mohammed (0616/15), Team Lead / Project Manager (audit coordination) |
| **Audit lead (execution)** | Eyuel G/Selassie (0510/15), Reviewer / Tester – owner of CWS-DOC-007 |
| **Date of record** | 21 December 2026 |
| **Governing SCMP** | CWS-SCMP-001 v1.1 – Section 8 (Configuration Audits); CWS-CIR-001 v1.0 §8 |
| **Inputs** | CWS-VER-001 (`docs/ci_verification_report.md`), CWS-CIR-001 v1.0, CWS-SCMP-001 v1.1, repository at `main` = `b9f6fa5` (evidence captured at `daf553f`; `b9f6fa5` updates only the Trivy report) |
| **Status** | Audit in progress – pre-audit complete; **19 findings: 0 closed, 7 partially addressed, 12 open**; formal PCA/FCA pending |

---

## 1. Purpose

This record is the Team Lead's evidence for Deliverable 7. It documents how the audit activities were coordinated, how the audit findings were assigned for correction, and how unresolved findings are being followed up until closure.

Per CWS-CIR-001 §8, before BL2 the Configuration Manager and the Reviewer / Tester carry out the audit required by Deliverable 7 and record the result in a 2–3 page Audit Report (**CWS-DOC-007**, `/docs/audit/`):

- **Physical Configuration Audit (PCA):** documents match the repository (every registered path exists), CIs are named per §3.2, and versions are consistent between the register, the SCMP, the Baseline Records and the release notes.
- **Functional Configuration Audit (FCA):** each CR is implemented and closed with its pull request and test result, and the system performs the three core functions in the SRS (login, workspace list, workspace creation).

Findings are logged with an owner and a corrective action (SCMP §8.1), and the register is corrected before the baseline is approved.

## 2. Audit team, scope and method

| Role | Member | Responsibility |
|---|---|---|
| Audit coordination | Halid Mohammed (Team Lead / PM) | Schedules audits, assigns findings, tracks closure, escalates unresolved items, confirms readiness for BL2 |
| Audit execution (lead) | Eyuel G/Selassie (Reviewer / Tester) | Performs PCA and FCA checks, writes CWS-VER-001 and CWS-DOC-007, verifies corrections |
| Configuration records | Firaol Tsegaye (CM) | Provides the CI Register, change log, tags and baseline records; corrects CM-owned findings |
| CI owners | Ekram Tofik (frontend), Ekram Jemal (backend/DB/infra), Halid Mohammed (backend services), Fikir Mekonen (docs/releases) | Correct findings in their CIs |
| Independent check | Members do not verify their own artifacts | The Reviewer / Tester is not the author of the audited deliverables |

**Scope of the audit:** the 25 CIs in CWS-CIR-001 v1.0; the BL1 tag and its content; the three CRs and their PRs; the release records; the repository state on `main`.

**Method:** Git object inspection (tag target, tree content, history), GitHub API checks (pull requests, reviews, checks, releases, branch protection), CI run results, Trivy report review, and path/version comparison against the register.

## 3. Audit coordination timeline

| Date (EAT) | Coordination activity | Participants | Output / record |
|---|---|---|---|
| 7 Dec 2026 | BL1 tag created (`f63ef27`); Deliverable 2 documents merged afterwards (PR #3–#5) | Team | tag `BL1`; PRs #3, #4, #5 |
| 8 Dec 2026 00:46 | Pre-audit CI verification **CWS-VER-001** committed by the Reviewer / Tester (PR #6) | Eyuel G/S. | `docs/ci_verification_report.md` (162 lines) |
| 21 Dec 2026 14:56 | PR #6 merged into `main` (`daf553f`); findings formally received by the Team Lead | Halid M. | `main` = `daf553f` |
| 21 Dec 2026 | Findings adopted into this tracker (F-01 to F-19); owners assigned; target dates set | Halid M. | Sections 4 and 5 |
| 21 Dec 2026 | CCB session: CR-001 to CR-003 reviewed; conditions assigned | CCB | CWS-CCB-001 |
| 21 Dec 2026 | BL1 content review: approval withheld; corrective conditions C-01 to C-06 assigned | Halid M. | CWS-BLR-001 |
| 21 Dec 2026 | BL2 gate review No. 1: BL2 blocked | Halid M. | CWS-BLR-002 |
| 21 Dec 2026 | Release readiness reviews v1.0 / v1.1: not ready | Halid M. | CWS-RRC-001 |
| 21 Dec 2026 | Follow-up requests issued to each owner (Section 5); security findings escalated to the CCB (E-01) | Halid M. → owners | Section 5; Section 6 |
| 24 Dec 2026 (target) | Follow-up checkpoint 1: overdue items escalated | Halid M., CCB | Update of this record |
| 27–28 Dec 2026 (target) | Formal PCA and FCA; audit report CWS-DOC-007; closure re-audit | Eyuel G/S., Firaol T., Halid M. | CWS-DOC-007; updated tracker |

## 4. Findings register and corrective action tracker

Status legend: **Open** – no effective correction yet; **Partial** – correction started or accepted in a draft but not closed; **Addressed (pending commit)** – corrected in the revised register, closure waits for the register commit; **Closed** – correction verified in the repository.

| ID | Finding | Source | Severity | Owner (assigned) | Corrective action required | Status @ 21 Dec 2026 |
|---|---|---|---|---|---|---|
| **F-01** | Tag `BL1` (`f63ef27`) excludes 4 of the 8 BL1 CIs (DOC-001, DOC-003, REQ-001, DES-001 merged after the tag); tag created by a developer, not the CM | CWS-VER-001 §3.2; CWS-BLR-001 | High | Firaol T. | Corrected BL1 tag created by the CM on the commit containing all BL1 CIs; `BL1` not moved; SHA recorded | **Open** – BL1 approval withheld |
| **F-02** | `/docs/change_control/` missing (DOC-004 CR form and change log; DOC-005 CR-001 to CR-003) | CWS-VER-001 §2 | High | Firaol T. | Create the folder, the change log and the CR forms; transfer decisions from CWS-CCB-001 §7 | **Open** – CWS-CCB-001 issued 21 Dec for transfer |
| **F-03** | `/src/SOURCE_MAP.md` (DOC-006) missing; `/src` directory absent | CWS-CIR-001 §4 | Medium | Firaol T. | Create the source map, or record a CCB decision de-scoping it and amend the register | **Open** |
| **F-04** | Traceability names test files that do not exist (`test_auth.py`, `test_ws.py`, `test_create.py`); no tests for the three core functions | CWS-VER-001 §4.1 | High | Eyuel G/S. | Align traceability to real test paths; add auth/workspace regression tests (CR-003) | **Partial** – 13 workspace-service tests merged (`3d78480`); auth, frontend and root-level tests missing |
| **F-05** | Create-workspace button on the picker page not wired to `Modal.jsx` (core action incomplete) | CWS-VER-001 §5 (4) | High | Ekram T. | Wire the modal and add validation (CR-001) | **Partial** – implemented in PR #9 (`9a814d1`), open; verification pending |
| **F-06** | Registered paths/names mismatch the repository: DOC-001 `.docx` vs `.md`; REQ-001 `/docs/CWS-REQ-001_v1.0.docx` vs `docs/requirements/CWS-REQ-001_SRS.md`; REL-001 `BL1_Record.docx` vs `BL1-BASELINE-RECORD.md`; DES-001 `modal_mockup.png` missing (`workspace_mockup.png` exists) | CWS-VER-001 §5 (5); CWS-BLR-001 §3.2 | Medium | Firaol T., Fikir M., Ekram T. | Correct the register paths/names, or add files at the registered paths | **Open** – retained in the revised register |
| **F-07** | DB-001 scope omitted the User Service migrations | CWS-VER-001 §5 (6) | Medium | Firaol T. | Include migrations of both services in DB-001 | **Addressed (pending commit)** – revised register covers both services |
| **F-08** | REL-001 status contradiction: register vs record ("Pending approval", blank SHA and date) | CWS-VER-001 §5 (7) | Medium | Fikir M., Halid M. | Complete the BL1 Record after the corrected tag; align status | **Partial** – revised register marks REL-001 Draft; record still blank |
| **F-09** | CI Register omitted from its own register | CWS-VER-001 §5 (8) | Low | Firaol T. | Add the DOC-003 row | **Addressed (pending commit)** – DOC-003 listed in revised register |
| **F-10** | Web package version `0.1.0` vs register `1.0.0` | CWS-VER-001 §5 (9) | Low | Firaol T. | Use SHA-based versioning for code CIs | **Addressed (pending commit)** – "SHA @ v1.0" in revised register |
| **F-11** | Active artifacts outside the register/boundaries: `.github/workflows/`, `security-reports/`, `scripts/`, `FEATURE_IMPLEMENTATION_STATUS.md`, `update-ip.sh`, `shared/`, four other services | CWS-VER-001 §5 (10) | Medium | Firaol T., Ekram Jemal | Register or explicitly exclude | **Partial** – revised register adds SRC-003, SRC-008, CFG-001; workflows, security-reports and scripts still unregistered |
| **F-12** | Naming/date inconsistencies: README "Colaba Workspace" and clone URL `Colaba_Workspace` vs "Colab Workspace"; document dates Nov vs Dec | CWS-VER-001 §5 (11) | Low | Fikir M., Firaol T. | Standardise the project name; correct dates | **Open** |
| **F-13** | Blank approval/sign-off fields (CI Register §9, BL1 Record) | CWS-VER-001 §5 (12) | Medium | Halid M., Firaol T. | Sign off after the approval gates close | **Open** |
| **F-14** | Security: Trivy report (21 Dec, `b9f6fa5`) shows **52 findings (45 HIGH, 7 CRITICAL)** across 7 images – `Django 5.2.17` `CVE-2026-132092` (CRITICAL) in six services and `PyJWT==2.13.0` `CVE-2026-102268` (CRITICAL) in `services/user_service/requirements.txt`; SAST (Trivy image scans, dependency audit) failing on PR #9, PR #10 and `main`. (CWS-VER-001 recorded 44 findings on 8 Dec; the 15 Dec report `6303054` showed 46.) | CWS-VER-001 §4.2 | High | Halid M. (CCB decision), Ekram Jemal (remediation) | CCB review; upgrade/rebuild images; or documented risk acceptance before v1.0 | **Open** – tabled at CCB 21 Dec; decision required before v1.0 |
| **F-15** | Revised CI Register v1.0 (25 CIs) not committed; repository `docs/CWS-CIR-001_v1.0.docx` is the earlier 18-CI issue | CWS-BLR-001 §3.2 | High | Firaol T. | Commit the revised register; align statuses and paths | **Open** |
| **F-16** | SCMP §5.2 assigns the change log to CWS-DOC-003; revised register assigns CWS-DOC-004 | CWS-BLR-001 review | Low | Firaol T. | Update SCMP (v1.2) or correct the register cross-reference | **Open** |
| **F-17** | Release artifacts missing: `/releases/`, REL-002, REL-003, REL-004; no tags `v1.0`, `BL2`, `v1.1`; 0 GitHub Releases | CWS-CIR-001 §4, §7.2 | High | Fikir M., Firaol T. | Create after the BL1 / v1.0 gates are met | **Open** – blocked by gates (CWS-RRC-001) |
| **F-18** | Change-control and peer-review non-conformance: 0 human approving reviews on PRs #3–#10; PR #10 merged without review and before the CCB decision; PR #9 implemented before CCB approval; `main` unprotected | SCMP §4, §5.1; CWS-CCB-001 §9 | High | Halid M., Eyuel G/S. | Retrospective reviews (PRs #3–#5, #10); enable branch protection; enforce CR-first workflow | **Open** – corrective actions assigned 21 Dec |
| **F-19** | Formal audit report CWS-DOC-007 not produced; CWS-VER-001 is a pre-audit check filed at `docs/ci_verification_report.md`, not `/docs/audit/` | CWS-CIR-001 §4, §8 | Medium | Eyuel G/S., Firaol T. | Produce the 2–3 page PCA/FCA report at `/docs/audit/` after corrections; register CWS-VER-001 | **Open** |

**Findings summary (21 December 2026):** 19 findings – **0 closed**, **7 partially addressed** (F-04, F-05, F-08, F-11 partial; F-07, F-09, F-10 addressed in the revised register pending commit), **12 open** (F-01, F-02, F-03, F-06, F-12, F-13, F-14, F-15, F-16, F-17, F-18, F-19).

## 5. Follow-up actions assigned to owners

| Owner | Findings / actions assigned | Follow-up requested by the Team Lead | Target | Status |
|---|---|---|---|---|
| **Firaol Tsegaye** (Configuration Manager) | F-01, F-02, F-03, F-06, F-15, F-16; closure of F-07, F-09, F-10 | Commit the revised register v1.0; create `/docs/change_control/` with change log and CR forms (transfer CWS-CCB-001 §7); create `/src/SOURCE_MAP.md`; correct registered paths; create the corrected BL1 tag; fix the SCMP/register cross-reference | 23–25 Dec 2026 | Assigned 21 Dec – awaiting |
| **Ekram Tofik** (Frontend Developer) | F-05, F-06 (mockup name); CR-001 C1–C4 | Bring PR #9 to peer review and verification; confirm the mockup file name or add `modal_mockup.png`; support the CM on the disposition of the PR's documentation files | 24 Dec 2026 | In progress – PR #9 open |
| **Ekram Jemal** (Backend / DB & Infra Owner) | F-14 (remediation), F-11 (boundaries); CR-002 D1, D3, D4; CR-003 E3 (slug tests) | Implement slug generation, uniqueness and tests on a `fix/*` branch linked to CR-002; prepare a security remediation plan for `user_service` (PyJWT) and the other images; confirm serializer compatibility with the frontend owner | 24–26 Dec 2026 | Assigned 21 Dec – awaiting |
| **Eyuel G/Selassie** (Reviewer / Tester) | F-04, F-18 (retrospective reviews), F-19; CR-003 E1–E4; CR-001 C1–C2 | Add authentication and regression tests for the core functions; verify PR #9; retrospective review of PR #10 (`605dff1`) and PRs #3–#5; perform formal PCA and FCA and write CWS-DOC-007 at `/docs/audit/` | 24–28 Dec 2026 | Assigned 21 Dec – awaiting |
| **Fikir Mekonen** (Release / Documentation Owner) | F-08, F-12, F-17; BL1 Record; REL-003 / REL-004 | Complete the BL1 Record for the corrected tag; standardise the project name in README; create REL-003 and REL-004 in `/releases/` after the gates are met | 25–27 Dec 2026 | Assigned 21 Dec – awaiting |
| **Halid Mohammed** (Team Lead / PM) | F-13, F-14 (CCB decision), F-18 (branch protection, retrospective note) | Table the security decision at the CCB before v1.0; enable branch protection on `main` (require ≥1 approval, require "Django CI", block force pushes); record the retrospective review note; re-review the gates | 24 Dec 2026 | In progress |
| **All members** | F-13 | Sign the CI Register §9, BL1 Record and this record after the gates close | On closure | Pending |

## 6. Escalations

| Ref | Escalated item | Escalated to | Date | Decision / action required | Status |
|---|---|---|---|---|---|
| **E-01** | F-14 – security vulnerabilities (Trivy 21 Dec, `b9f6fa5`: 52 findings, 45 HIGH, 7 CRITICAL – Django 5.2.17 and PyJWT 2.13.0 criticals; SAST failing on PR #9, PR #10 and `main`) | CCB | 21 Dec 2026 | Remediate or record a documented risk acceptance before v1.0; no release while a critical finding is undecided | Open |
| **E-02** | F-01 – BL1 tag/content non-conformance blocks BL2 and v1.0 | CCB / CM | 21 Dec 2026 | Close CWS-BLR-001 conditions C-01 to C-05; corrected tag created by the CM | Open |
| **E-03** | CR-002 – defining scope (unique slugs) not delivered although PR #10 was merged | CCB / backend owner | 21 Dec 2026 | Rework under CR-002 condition D1 on a `fix/*` branch; retrospective review D2 | Open |

Unanswered items are reviewed at the next CCB session (target 24 December 2026) and recorded in the change log.

## 7. Audit status summary and next milestones

| Audit activity | Owner | Status (21 Dec 2026) |
|---|---|---|
| Pre-audit CI verification (CWS-VER-001) – PCA pre-check, version/status check, test and security review | Eyuel G/S. | **Complete** (8 Dec); merged to `main` 21 Dec (`daf553f`) |
| Findings logged, owners assigned, follow-up started | Halid M. | **Complete** (this record) |
| Corrective actions (F-01 to F-19) | Owners above | **In progress** – 0 closed, 7 partial, 12 open |
| Formal Physical Configuration Audit (PCA) | Eyuel G/S. with Firaol T. | **Not started** – scheduled after corrections (27–28 Dec) |
| Formal Functional Configuration Audit (FCA) | Eyuel G/S. | **Not started** – requires CRs closed and the three core functions demonstrated |
| Audit report CWS-DOC-007 (`/docs/audit/`, 2–3 pages) | Eyuel G/S. | **Not started** – due before BL2 gate review No. 2 |
| Closure re-audit and sign-off of findings | Halid M., Eyuel G/S. | **Not started** – due 28 Dec 2026 |

**Exit criteria for the audit (required before BL2 approval):** every High finding closed or formally accepted by the CCB; PCA confirms every registered path exists and versions match; FCA confirms each CR closed with its PR and test result and the three core functions demonstrated; CWS-DOC-007 issued at `/docs/audit/`.

## 8. Sign-off

| Role | Name | Signature | Date |
|---|---|---|---|
| Audit coordination (Team Lead / PM) | Halid Mohammed | | 21 Dec 2026 |
| Audit lead (Reviewer / Tester) | Eyuel G/Selassie | | |
| Configuration Manager | Firaol Tsegaye | | |

## Appendix A – Evidence capture (21 December 2026)

| Check | Command / method | Observed result |
|---|---|---|
| BL1 tag object | `git cat-file -p BL1` | Tagger `Ekram-ekiti <ekru6482@gmail.com>`, 7 Dec 2026 22:55:35 +0300; target `f63ef27…` |
| BL1 content | `git ls-tree -r --name-only BL1 -- docs tests` | `docs/baselines/BL1-BASELINE-RECORD.md`, `tests/test_bug_condition_exploration.py`, `tests/test_preservation_properties.py` only |
| Documents merged after BL1 | `git log --oneline BL1..main -- docs` | `b10a394` (PR #3), `6bd54e3` (PR #4), `9cbde4f` (PR #5), `5394920` (PR #6), `e423cf4` / `4184e95` (tools document) |
| Tags and releases | `git tag -l`; GitHub Releases API | Tags: `BL1` only; releases: 0 |
| Pull requests and reviews | GitHub API `/pulls?state=all`, `/pulls/{n}/reviews` | PRs #3–#8 merged with 0 reviews; PR #9 open with bot comment only; PR #10 merged with bot comment only |
| Branch protection | GitHub API `/branches/main` | `"protected": false` |
| Slug implementation | `grep -n "slug" services/workspace_service/app/models.py services/workspace_service/app/services.py` | `slug` declared at `models.py:20` (`unique=True, null=True`); no slug generation in `services.py` |
| Security pin | `grep -n "PyJWT" services/user_service/requirements.txt` | `PyJWT==2.13.0` |
| Trivy totals | `security-reports/trivy.txt` at `b9f6fa5` (21 Dec, automated update; prior report `6303054`, 15 Dec) | 7 images: **52 findings – 45 HIGH, 7 CRITICAL** (chat 6: 5H/1C; collaboration 6: 5H/1C; gateway 9: 9H; media 6: 5H/1C; notification 6: 5H/1C; user 13: 11H/2C; workspace 6: 5H/1C). Criticals: Django 5.2.17 `CVE-2026-132092` (six services), PyJWT 2.13.0 `CVE-2026-102268` (`user_service`) |
| Workspace-service tests | `grep -c "def test_" services/workspace_service/app/tests.py` | 13 |
| Root tests | `grep -c "def test_" tests/*.py` | `test_bug_condition_exploration.py`: 2; `test_preservation_properties.py`: 11 |

---

## Addendum — audit coordination update, 25 December 2026

> This addendum continues CWS-AUD-001 after the 21 December 2026 record. It records the 24–25 December events, adopts the Reviewer's preliminary audit findings (PR #13, AUD-001..AUD-016) into this tracker, adds findings F-20 to F-30, and updates the status of F-01 to F-19. Evidence: `main` = `2b08c2d`; PR #13 head `c107c84` (`docs/d7-configuration-audit`); PR #14 head `bb5c5f9`; captured 25 Dec 2026, 12:20–12:30 UTC (15:20–15:30 EAT); branch protection enabled and re-captured 12:44–12:48 UTC (15:44–15:48 EAT). Team Lead directive: CWS-COORD-001; CCB Session No. 2 (26 Dec, 19:00 EAT): CWS-CCB-002 (GitHub issue #15).

### 1. Timeline additions

| Date (EAT) | Coordination activity | Participants | Output / record |
|---|---|---|---|
| 24 Dec 20:27 | PR #11 `fix/cors-and-gateway-routing` (author Ekram Jemal) merged as `6bce712` by the CM (fira195), 0 reviews, no CR linked (gateway configuration change outside change control) | Ekram Jemal (author); Firaol T. (merger) | F-30; Section 6 E-04 |
| 24 Dec 20:27 | PR #9 (CR-001 implementation, author Ekram Tofik) merged as `feb8e51` by the CM (fira195), 0 human approving reviews, conditions C1–C3 not evidenced; 14 files including 10 Markdown documents and 2 PowerShell scripts | Ekram Tofik (author); Firaol T. (merger) | F-05, F-18, F-23 |
| 24 Dec 20:30 | Automated Trivy report commit `a088fc3`: 52 findings (45 HIGH, 7 CRITICAL) — unchanged | github-actions bot | F-14 |
| 24 Dec 20:46 | PR #12 `docs/change-control-baselines` merged as `2b08c2d` by its author 14 seconds after opening, 0 reviews: adds `docs/change_control/CHANGE-LOG.md` + CR-001..CR-003 forms; rewrites the BL1 record; adds the BL2 candidate record | Firaol T. | F-02, F-08, F-28, F-18 |
| 25 Dec 10:53 | Reviewer comment on PR #9: three defects in `WorkspacePickerPage.jsx` (React Query v5 API misuse; validation before trim; navigation before switch completes); asks for a follow-up `fix/*` PR and review before closing CR-001 | Eyuel G/S. | F-23 (AUD-004) |
| 25 Dec 10:57 | Reviewer comment on PR #10: CR-003 tests look good; asks for `python manage.py test` run evidence and a Team Lead decision on auth test coverage; CR-002 slug still missing | Eyuel G/S. | F-04, F-22 (AUD-003) |
| 25 Dec 11:35 | PR #13 opened (`c107c84`, 5 files +285, 0 reviews, 0 comments): preliminary PCA/FCA (`PCA_Checklist.md`, `FCA_Checklist.md`, `Audit_Findings_Table.md`, `Final_Audit_Report.md`, screenshot); conclusion **HOLD**; findings AUD-001..AUD-016 | Eyuel G/S. | F-19 |
| 25 Dec 13:40 | PR #14 opened (`bb5c5f9`, 2 files +408/−64, 13 Jest tests): fixes the three CR-001 defects; open, requested reviewer Eyuel763; 23 check runs (14 success, 8 failure = pre-existing `Dependency audit` + 7 `Trivy image scan`, 1 skipped) | Ekram Tofik | F-23 (fix in review) |
| 25 Dec 15:44 | Repository owner enables branch protection on `main`: six `test (...)` Django CI checks required (strict), 1 approving review (stale reviews dismissed), conversation resolution, force-push/deletion blocked, `enforce_admins: true`, no bypass list. CI consequence: `Commit scan report` job's direct push will be rejected — adapt to PR/artifact (A-14) | Halid M. (repository owner) | F-18 (platform gap closed); CWS-COORD-001 §2.2, §7; CWS-CCB-002 Paper 7 |
| 25 Dec | Team Lead verification and coordination record CWS-COORD-001 issued and the five messages sent as GitHub comments on PRs #14, #11, #12, #13 and #5 (comments 8067152189, 8067153617, 8067155727, 8067157799, 8067159207; 16:11:30–16:11:51 EAT); directives to Ekram Jemal (security, slug, gateway, seed, Dockerfile, SRS/API), Firaol (baseline status, tags, register, change log), Eyuel (PR #14 review, auth tests, re-audit), Fikir (release docs), Ekram Tofik (PR #14 follow-ups, Vite boot); the seven Team Lead records filed in PR #16 (opened 16:05:47 EAT, docs-only, requested reviewers Eyuel763 and fira195); CCB Session No. 2 convened for 26 Dec 19:00 EAT (CWS-CCB-002; GitHub issue #15, follow-up comment 8067160846) | Halid M. | CWS-COORD-001; CWS-CCB-002; PR #16; `coordination/2026-12-25_Coordination_Messages.md` §6 |

### 2. Cross-walk: Reviewer's preliminary audit findings (PR #13) to this tracker

| AUD | Severity | Summary | This tracker | Status at 25 Dec 2026 |
|---|---|---|---|---|
| AUD-001 | Critical | `BL1` tag lacks core BL1 documents and is "NOT CONFIRMED / WITHHELD" | F-01, F-08, F-13, F-15 | **Partial** — BL1 record now records the withheld status (PR #12); CCB disposition/signatures pending (A-07, A-08) |
| AUD-002 | Critical | `BL2` & `v1.1` lightweight tags point to `492f5f42` (PR #3, 7 Dec) | **F-27** | **Open** — CCB disposition 26 Dec (A-07, A-08) |
| AUD-003 | Critical | CR-002 unique slugs not implemented; `slug: None` | **F-22** | **Open** — A-04 (Ekram Jemal, 27 Dec) |
| AUD-004 | Critical | CR-001: React Query v5 misuse, validation before trim, switch/navigation race | **F-23** | **In review** — PR #14 open; A-02 (Eyuel, 26 Dec) |
| AUD-005 | Critical | Test gaps: `user_service` tests empty, no Login/Picker Jest tests, `tests/test_auth.py` etc. missing | F-04 | **Partial** — workspace 13/13 verified, root 2/2 + 11/11, Jest 319/319 (WebRTC only), PR #14 adds 13 picker tests; auth tests required (A-11) |
| AUD-006 | Major | `CWS-DAT-002` `/docs/data/initial_seed_data.json` missing | **F-25** | **Open** — A-06 (Ekram Jemal, 27 Dec) or CCB de-scope |
| AUD-007 | Major | `CHANGE-LOG.md` uses CI IDs conflicting with the repository register; PR #9 still "open" | **F-28** | **Open** — A-07 (Firaol, 26 Dec); root cause is the uncommitted revised register (F-15) |
| AUD-008 | Major | Release files unmerged on `feature/srs-cws-req-001` (`90d4287`); `/releases/` absent | **F-29** | **Open** — A-10 (Fikir, 27–28 Dec) |
| AUD-009 | Major | Register path/filename mismatches (CFG-002, REL-001, DES-001, DAT-001); register lacks `CWS-CIR-001`, `docs/audit/`, `security-reports/` | F-06, F-11, F-09 | **Open** — A-07 (Firaol, 26 Dec) |
| AUD-010 | Major | SRS `GET /api/workspaces/` + `role` vs implemented `/api/workspaces/list/` and serializer without `role` | **F-24** | **Open** — Ekram Jemal & Fikir, 27 Dec |
| AUD-011 | Major | CRITICAL CVEs: PyJWT 2.13.0 (`user_service`), Django 5.2.17 (six services) | F-14 | **Open** — A-05 (Ekram Jemal, 27–28 Dec); CCB decision A-08 (26 Dec) |
| AUD-012 | Minor | `package.json` 0.1.0 vs 1.0.0; README "Colaba Workspace" + unpushed mobile path; blank signatures/BL1 SHA | F-10, F-12, F-13 | **Open** — A-07, A-11 |
| AUD-013 | Resolved (pre-BL2) | Create button not wired to `Modal.jsx` | F-05 | **Addressed in code, pending E2E** — wired by PR #9 (`feb8e51`); blocked by F-20, F-21, F-23 |
| AUD-014 | Critical | Vite boot blocker: `src/App.js` shadows `App.jsx`; JSX in `hooks/useAuth.js`; Vite port 3000 vs CORS 5173; `VITE_API_URL` :8000 | **F-20** | **Open** — A-09 (Ekram Tofik, 27 Dec) |
| AUD-015 | Critical | Gateway `location = /auth` → HTTP 500 (`Host: auth_service`, Django `DisallowedHost`) | **F-21** | **Open** — A-06 (Ekram Jemal, 27 Dec) |
| AUD-016 | Major | `workspace_service/Dockerfile` `apt-get upgrade` timeout blocks `docker compose build` | **F-26** | **Open** — A-06 (Ekram Jemal, 27 Dec) |

### 3. New findings added to the tracker (F-20 to F-30)

| ID | Finding | Source | Severity | Owner | Corrective action required | Status @ 25 Dec 2026 |
|---|---|---|---|---|---|---|
| **F-20** | Vite boot blocker: leftover CRA `src/App.js` (JSX) shadows `src/App.jsx` in `main.jsx`; `src/hooks/useAuth.js` contains JSX; `vite.config.js` port 3000 vs CORS 5173; `start-project.ps1` sets `VITE_API_URL=http://localhost:8000`; live `/login` returns a Vite HTTP 500 overlay | AUD-014; PR #13 | Critical | Ekram T. | Fix on a `fix/*` PR; re-test the live UI and capture `/login`, workspace list and create-modal screenshots | **Open** — A-09, 27 Dec |
| **F-21** | Gateway `location = /auth` returns HTTP 500 on every protected route: `Host: auth_service` → Django `DisallowedHost` 400 in `user_service`; persists on `main` after PR #11 | AUD-015; PR #13 runtime | Critical | Ekram Jemal | Add `proxy_set_header Host $http_host;` (or a valid `proxy_params` include) in `gateway/conf.d/api.conf`; re-test protected routes through the gateway | **Open** — A-06, 27 Dec |
| **F-22** | CR-002 unique slug still not implemented: `create_workspace_service()` creates workspaces without slug; `slug: None` confirmed live | AUD-003; PR #10 comment | Critical | Ekram Jemal | Implement slug generation + collision suffix + tests (CR-002 D1); link the PR to CR-002 | **Open** — A-04, 27 Dec |
| **F-23** | CR-001 merged implementation (`feb8e51`) has three defects: `invalidateQueries(['workspaces'])` and `mutation.isLoading` (React Query v5), validation before trim (`" a "` passes), `navigate()` before the switch completes | AUD-004; PR #9 comment 25 Dec | Critical | Ekram T. (fix); Eyuel (verify) | PR #14 (`bb5c5f9`, open): code fixes + 13 Jest tests; reviewer reproduces the tests and posts a verdict; merge only after approval | **In review** — A-02, 26 Dec |
| **F-24** | SRS/API contract mismatch: SRS §3.2/§5.1 specifies `GET /api/workspaces/` and a `role` field (FR-WS-002); code serves `GET /api/workspaces/list/` and `WorkspaceSerializer` omits `role` | AUD-010 | Major | Fikir M., Ekram Jemal | Align the code or the SRS; record the decision in the change log | **Open** — 27 Dec |
| **F-25** | `CWS-DAT-002` (`/docs/data/initial_seed_data.json`) missing although referenced by the SRS and listed in the register | AUD-006 | Major | Ekram Jemal | Create the seed fixture or request a CCB de-scope and register amendment (with Firaol) | **Open** — 27 Dec |
| **F-26** | `services/workspace_service/Dockerfile` `RUN apt-get update && apt-get upgrade` times out against `deb.debian.org` in `docker compose build` (psycopg binary wheels need no libpq-dev) | AUD-016 | Major | Ekram Jemal | Remove the unnecessary upgrade or make the build reliable; verify a clean `docker compose build` | **Open** — A-06, 27 Dec |
| **F-27** | Misplaced tags: `v1.0` lightweight → `f026484` (PR #2, 2 May 2026); `BL2` and `v1.1` lightweight → `492f5f4` (PR #3, 7 Dec 2026). Unapproved; contradict CWS-CIR-001 §7; GitHub Releases 0 | AUD-002 | Critical | Firaol T., Halid M. | CCB disposition 26 Dec; record the tag inventory; Team Lead recommendation: minute the misplacement, delete the three tags (nothing published depends on them), re-create them as annotated tags on approved commits at release time, record old/new SHAs in the change log | **Open** — A-07, A-08, 26 Dec |
| **F-28** | Change log and CR forms stale/conflicting: `CHANGE-LOG.md` (21 Dec) still shows PR #9 "open", decisions "Pending CCB evidence", IDs that conflict with the earlier repository register; CR forms say "Pending CCB confirmation"; no entries for PR #11, #12, #13, #14 | AUD-007 | Major | Firaol T. | Commit the revised CI Register (F-15); transfer the 21 Dec CCB decisions; align IDs; add entries for PR #11–#14 and the tag inventory | **Open** — A-07, 26 Dec |
| **F-29** | Release documents on unmerged branch `feature/srs-cws-req-001` (`90d4287`): `docs/releases/RELEASE-REGISTER.md`, `v1.0-RELEASE-NOTES.md`, `v1.1-RELEASE-NOTES.md`; under `docs/releases/` not the registered `/releases/`; define v1.0 = `f026484` and v1.1 = `492f5f4`; conflict with the PR #12 baselines; no GitHub Releases | AUD-008 | Major | Fikir M., Firaol T. | Do not merge as they stand; rebase onto `main`, move to `/releases/`, rewrite against the approved commits after the gates | **Open** — A-10, 27–28 Dec |
| **F-30** | Gateway configuration change merged outside change control: PR #11 (`6bce712`, 24 Dec, 4 files: `gateway/DockerFile`, `api.conf`, `cors.conf`, `nginx.conf`) — author Ekram Jemal, merged by the CM (fira195) with 0 reviews, not linked to any CR; the `/auth` 500 defect (F-21) remains on `main` | PR #11 API/events | Major | Firaol T. (retrospective link), Ekram Jemal (fix) | Link PR #11 to a CR or record it as an authorised configuration change in the change log; retrospective review note | **Open** — A-07, 26 Dec |

### 4. Status of the 21 December findings F-01 to F-19 at 25 December 2026

| ID | Status @ 25 Dec 2026 | Basis |
|---|---|---|
| F-01 | **Open** | BL1 record rewritten with withheld status; no corrected tag; CCB disposition signature pending (A-07, A-08) |
| F-02 | **Partial** | `docs/change_control/CHANGE-LOG.md` + CR-001..CR-003 forms merged in PR #12 (`2b08c2d`); content stale and decisions not transferred (F-28); no CR form template; DOC-006 still separate (F-03) |
| F-03 | **Open** | `/src/SOURCE_MAP.md` still absent |
| F-04 | **Partial** | Workspace-service 13/13 verified at runtime in `python:3.13-slim` (25 Dec); root 2/2 + 11/11; Jest 15 suites / 319 tests (WebRTC only); PR #14 adds 13 picker tests (in review); `user_service` auth tests 0 — required (A-11); `tests/test_auth.py`, `test_ws.py`, `test_create.py` absent |
| F-05 | **Addressed in code — E2E verification pending** | `Modal.jsx` wired by PR #9 (`feb8e51`); the merged implementation has defects (F-23, fix in PR #14); live demo blocked by F-20 and F-21 |
| F-06 | **Open** | Register paths still mismatch; audit AUD-009 adds CFG-002 (`/gateway/nginx.conf` vs `gateway/nginx/nginx.conf`) and `CWS-DAT-001` omitting `user_service` migrations; revised register not committed (F-15) |
| F-07 | **Addressed (pending commit)** | Unchanged — revised register covers migrations of both services; not committed |
| F-08 | **Partial** | BL1 record now records tag details and "NOT CONFIRMED / WITHHELD"; approval fields still pending corrected tag / CCB sign-off |
| F-09 | **Addressed (pending commit)** | Unchanged — DOC-003 row exists in the revised register; not committed |
| F-10 | **Addressed (pending commit)** | Unchanged; AUD-012 still notes `package.json` 0.1.0 vs register 1.0.0 until the register is committed |
| F-11 | **Partial** | Unchanged for workflows, security-reports and scripts; PR #12 added `docs/change_control/` and PR #13 proposes `docs/audit/` — neither is registered (AUD-009) |
| F-12 | **Open** | README still "Colaba Workspace"; unpushed `frontend/mobile/mobile_app/` referenced (AUD-012); release docs unmerged |
| F-13 | **Open** | Signatures blank (register §9, BL1 record, CR forms "Pending CCB confirmation") |
| F-14 | **Open — remediation assigned** | Trivy at `a088fc3`: 52 findings (45 HIGH, 7 CRITICAL) unchanged; 8 checks fail on `main` `2b08c2d` and on PR #14; A-05: PR 27 Dec, merged 28 Dec; CCB decision A-08 on 26 Dec |
| F-15 | **Open** | Repository `docs/CWS-CIR-001_v1.0.docx` remains the earlier register issue (20 IDs; the issue audited by CWS-VER-001, referred to as the 18-CI issue in the 21 Dec records); revised 25-CI register not committed |
| F-16 | **Open** | Unchanged — SCMP §5.2 (DOC-003) vs revised register (DOC-004) |
| F-17 | **Open — partly superseded by F-27, F-29** | Tags `v1.0`, `BL2`, `v1.1` now exist but as misplaced lightweight tags (F-27); `/releases/` still absent on `main`; 0 GitHub Releases; release docs unmerged (F-29) |
| F-18 | **Open — aggravated; platform gap closed 25 Dec** | PR #9 and #11 (merged by the CM, fira195) and PR #12 (self-merged by its author, fira195) were merged on 24 Dec with 0 human approving reviews; `main` was unprotected at the time and the 21 Dec corrective actions were not executed before those merges. **Branch protection enabled 25 Dec 2026, 15:44 EAT** (six Django CI checks strict; 1 approving review; conversation resolution; force-push/deletion blocked; admins enforced; no bypass list). Retrospective review notes for PRs #3–#5, #9, #10 (D2), #11, #12 remain open — target 27 Dec (CWS-CCB-002 Paper 5) |
| F-19 | **Partial** | Preliminary PCA/FCA opened as PR #13 (`c107c84`, 5 files +285, open, 0 reviews, 0 comments): checklists, findings table AUD-001..AUD-016, draft report "HOLD", screenshot; not merged; the formal report must be registered as **CWS-DOC-007** |

> **Document ID note.** The draft `Final_Audit_Report.md` on PR #13 carries the heading "Document ID: CWS-AUD-001 (Draft / Pre-Closure Edition)", which is the same ID as this Team Lead coordination record. To avoid collision, the formal audit report should be registered as **CWS-DOC-007** (its registered CI ID in CWS-CIR-001 §4) and this record remains CWS-AUD-001 (coordination). The CM allocates the final IDs when the register is committed (A-07).

### 5. Tracker summary at 25 December 2026

**30 findings (F-01 to F-30): 0 closed · 7 partially addressed or in review (F-02, F-04, F-05, F-08, F-11, F-19, F-23) · 3 addressed in the revised register pending commit (F-07, F-09, F-10) · 20 open (F-01, F-03, F-06, F-12, F-13, F-14, F-15, F-16, F-17, F-18, F-20, F-21, F-22, F-24, F-25, F-26, F-27, F-28, F-29, F-30).**

The Reviewer's preliminary audit (PR #13) counts 16 AUD findings: 7 critical open, 7 major open, 1 minor open, 1 closed (AUD-013). Both counts are reconciled in the cross-walk in Section 2.

### 6. Escalations — update

| Ref | Escalated item | Escalated to | Date | Decision / action required | Status |
|---|---|---|---|---|---|
| E-01 | F-14 – 52 Trivy findings; 8 failing checks on `main` and PR #14 | CCB | 21 Dec 2026 | Remediate (A-05) or documented risk acceptance before v1.0 | Open — remediation PR due 27 Dec, merged 28 Dec; CCB decision 26 Dec |
| E-02 | F-01 – BL1 tag/content non-conformance | CCB / CM | 21 Dec 2026 | BL1 record now states withheld; CCB disposition signature; corrected tag after conditions | Open — CWS-COORD-001 §6.1 items 1–2 |
| E-03 | CR-002 defining scope (unique slugs) not delivered | CCB / backend owner | 21 Dec 2026 | Rework D1 on a `fix/*` branch | Open — A-04, 27 Dec |
| **E-04** | F-18 – three further merges on 24 Dec (PR #9, #11, #12) with 0 human approving reviews (PR #9/#11 merged by the CM; PR #12 self-merged by its author); `main` unprotected at the time; 21 Dec corrective actions overdue | CCB / repository owner | 25 Dec 2026 | Branch protection enabled 25 Dec 15:44 EAT; retrospective review notes for PRs #3–#5, #9, #10, #11, #12 by 27 Dec; enforce CR-first workflow; adapt the `Commit scan report` job to branch protection (A-14) | **Partially addressed** — branch protection done 25 Dec (A-08); retrospective reviews open; A-14 due 27 Dec |
| **E-05** | F-20 / F-21 – live web client cannot boot (Vite HTTP 500) and gateway `/auth` returns HTTP 500 on protected routes | CCB / owners | 25 Dec 2026 | Fix on `fix/*` PRs (A-09 Ekram Tofik, A-06 Ekram Jemal; 27 Dec); re-run E2E through the gateway and capture screenshots | Open |
| **E-06** | F-27 – misplaced release/baseline tags `v1.0`, `BL2`, `v1.1` | CCB / CM | 25 Dec 2026 | CCB disposition 26 Dec; no release action on those tags until decided | Open — A-07, A-08 |

### 7. Audit status summary — update

| Audit activity | Owner | Status (25 Dec 2026) |
|---|---|---|
| Pre-audit CI verification (CWS-VER-001) | Eyuel G/S. | Complete (8 Dec); merged 21 Dec (`daf553f`) |
| Preliminary PCA/FCA (PR #13) | Eyuel G/S. | **Draft issued 25 Dec** — 27 PCA checks, FCA evidence, AUD-001..AUD-016; conclusion **HOLD**; PR open, 0 reviews; not yet merged |
| Corrective actions (F-01 to F-30) | Owners per CWS-COORD-001 §7 | In progress — 30 findings: 0 closed, 7 partial/in review, 3 addressed pending commit, 20 open |
| Formal PCA/FCA and audit report CWS-DOC-007 at `/docs/audit/` | Eyuel G/S. | Not yet — after corrective PRs merge and the live E2E passes (target 28 Dec) |
| Closure re-audit and sign-off of findings | Halid M., Eyuel G/S. | Not yet — target 28–29 Dec 2026; Gate Review No. 2 target 29 Dec 2026 |

Exit criteria unchanged (Section 7 of the 21 Dec record). The Team Lead will re-check closure at the 27 Dec 18:00 EAT checkpoint (CWS-COORD-001 A-12).

---

## Addendum 2 — audit coordination update, 27 December 2026 (checkpoint)

> This addendum continues CWS-AUD-001 after Addendum 1. It records only facts verified at the 27 December 2026, 18:00 EAT checkpoint from a live GitHub API and git capture (15:00–15:30 UTC / 18:00–18:30 EAT). **No finding is closed in this addendum:** corrections exist only in open pull requests (PR #17, #18, #19) or in the approved-but-unmerged PR #14. Evidence snapshot: `main` = `2b08c2d82d225c5a8a1d27457e035ff4bd243f45` (unchanged since 24 Dec 2026, 20:46 EAT); PR #14 head `bb5c5f9`; PR #16 head `324b715`; PR #17 head `3213194`; PR #18 head `3b87f32`; PR #19 head `1c384c4`; tags, releases and branch protection unchanged. Full capture in CWS-COORD-001 §10 and Appendix B.

### 1. Timeline additions

| Date (EAT) | Coordination activity | Participants | Output / record |
|---|---|---|---|
| 26 Dec 18:40:47 | Formal **APPROVED** review on PR #14: 3 AUD-004 defects verified fixed; 13 new tests, 16/16 suites, 332/332 tests reproduced on `bb5c5f9` | Eyuel G/S. | PR #14 review 6515487652; F-23 approved, merge pending |
| 26 Dec 18:41:55 | Formal **APPROVED** review on PR #16: all 7 Team Lead records verified against repository evidence; notes on CWS-DOC-007 and `/releases/` | Eyuel G/S. | PR #16 review 6515494821 |
| 26 Dec 18:45:52 and 23:28:16 | Written positions on CCB Session No. 2 (issue #15): Eyuel763 approves the Chair's proposed resolutions; EkramJemalH supports them subject to conditions and verification; no CM, frontend-owner or copy position | Eyuel G/S., Ekram Jemal | Issue #15 comments 8096932540, 8102542743; quorum not met; no decisions (CWS-CCB-002 §5) |
| 26 Dec 23:08:30 | PR #18 opened (branch `fix/ekram-jemal-a04-a05-a06`, head `3b87f32`): A-06 gateway Host header and workspace Dockerfile; A-04 unique slugs + 2 tests; A-05 dependency bumps (Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, psycopg[binary] 3.2.13, PyJWT 2.15.0) and gateway base refresh; 22/22 non-skipped checks success on the PR | Ekram Jemal | PR #18 |
| 27 Dec 13:54:42 | PR #19 opened (branch `fix/aud-014-vite-startup`, head `1c384c4`): Vite startup fix (`App.jsx` import, `useAuth.jsx`, port 5173, gateway URL) | Ekram Tofik | PR #19 |
| 27 Dec 18:00–18:30 | Checkpoint A-12: A-02..A-14 and the findings re-assessed from live evidence; CCB Session No. 2 minute recorded (no quorum, all papers deferred) | Halid M. | CWS-COORD-001 §7, §10 and Appendix B; CWS-CCB-002 §2, §5; issue #15 comments 8123767813, 8123777304 |

### 2. Findings with new evidence since 25 December 2026

| ID | Status @ 27 Dec 2026 | Evidence / basis | Still required |
|---|---|---|---|
| **F-14** | **Partial** (was Open) | PR #18: all six `requirements.txt` on Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, psycopg[binary] 3.2.13; `user_service` PyJWT 2.15.0; gateway `RUN apk upgrade --no-cache`. On PR #18 the `Dependency audit` and all 7 `Trivy image scan (...)` jobs succeed (22 success, 1 skipped overall) | PR #18 unreviewed and unmerged; no CR-004 form; tracked `security-reports/trivy.txt` still at `a088fc3` (52 findings: 45 HIGH, 7 CRITICAL); `main` still fails the 8 checks; CCB Session No. 2 had no quorum, so no risk decision or waiver is recorded |
| **F-20** | **Partial** (was Open) | PR #19 (`1c384c4`): `main.jsx` imports `./App.jsx`; `useAuth.js` renamed `useAuth.jsx`; Vite port 5173; `start-project.ps1` `VITE_API_URL=http://localhost`, ports 80/443. Author reports `npm run build` PASS, dev server `/` and `/login` HTTP 200, `npm test` 15 suites / 319 tests | PR #19 unreviewed and unmerged; no live gateway/backend E2E or screenshots (Docker daemon not running); obsolete `src/App.js` retained; no CI frontend build check |
| **F-21** | **Partial** (was Open) | PR #18 commit `2dba86f`: `proxy_set_header Host $http_host;` added in `gateway/conf.d/api.conf`; `Trivy image scan (gateway)` succeeds (image builds) | No gateway functional re-test or live E2E; PR #18 unreviewed and unmerged |
| **F-22** | **Partial** (was Open) | PR #18 commit `4a792fd`: `_generate_unique_slug()` (slugify, `-2`/`-3` collision suffix, max-length handling), fallback `workspace`, 2 new tests (workspace-service 15; `test (workspace_service)` success) | PR #18 unreviewed and unmerged; description is a stale copy of PR #9 and not linked to CR-002; migration/backfill assessment not evidenced |
| **F-23** | **Partial — approved, merge pending** (was In review) | Formal APPROVED review 6515487652 on PR #14 (26 Dec 18:40:47 EAT, commit `bb5c5f9`): all 3 AUD-004 defects verified; 13 new tests, 16/16 suites, 332/332 tests reproduced | PR #14 not merged; post-merge verification pending; CR-001 remains OPEN |
| **F-26** | **Partial** (was Open) | PR #18 commit `2dba86f`: `apt-get upgrade` removed from both stages of `services/workspace_service/Dockerfile`; `Trivy image scan (workspace_service)` succeeds on PR #18 (image builds) | PR #18 unreviewed and unmerged; clean `docker compose build` not verified end-to-end |

F-04, F-05, F-18 and F-19 have no status change: `user_service` auth tests remain 0 placeholders (`accounts/tests.py`, `app/tests.py`); PR #13 is unchanged (`c107c84`, 0 reviews, 1 comment); no retrospective review note has been posted on PRs #3–#5 or #9–#12. All other findings are unchanged from Addendum 1 §4.

### 3. Tracker status at 27 December 2026

| ID | Status @ 27 Dec 2026 | Basis |
|---|---|---|
| F-01 | **Open** | `BL1` (`f63ef27`) and its content unchanged; approval withheld; CCB disposition not decided (no quorum); no corrected tag |
| F-02 | **Partial** | `docs/change_control/` present (PR #12); change log and CR forms stale (F-28); 21 Dec decisions not transferred; no CR-004 form; no CR template |
| F-03 | **Open** | `/src/SOURCE_MAP.md` absent on `main` |
| F-04 | **Partial** | Workspace service 13 tests on `main` (15 on unmerged PR #18 branch); PR #14 adds 13 picker tests (approved, unmerged); `user_service` auth tests 0 — required, not waived (A-11); root tests unchanged |
| F-05 | **Partial — addressed in code, E2E pending** | Modal wired by PR #9 (`feb8e51`); defects fixed in PR #14 (approved, unmerged); live E2E blocked by F-20 and F-21 |
| F-06 | **Open** | Register path/name mismatches unchanged; revised register not committed (F-15) |
| F-07 | **Addressed (pending commit)** | Revised register covers migrations of both services; not committed |
| F-08 | **Partial** | BL1 record states "NOT CONFIRMED / WITHHELD"; approval fields/signature still blank; no CM update |
| F-09 | **Addressed (pending commit)** | DOC-003 row exists in revised register; not committed |
| F-10 | **Addressed (pending commit)** | SHA-based versioning in revised register; `package.json` 0.1.0 unchanged; not committed |
| F-11 | **Partial** | Workflows, `security-reports/` and `scripts/` still unregistered; unchanged |
| F-12 | **Open** | README naming unchanged; release documents unmerged |
| F-13 | **Open** | Signatures blank in register, BL1 record, CR forms and CCB minute |
| F-14 | **Partial** | PR #18 dependency bumps and gateway base refresh; 8 previously failing checks green on PR #18 only; unmerged; tracked report `a088fc3` unchanged (52 findings); no CR-004 form; no CCB decision |
| F-15 | **Open** | `docs/CWS-CIR-001_v1.0.docx` on `main` still the earlier register; revised 25-CI register not committed |
| F-16 | **Open** | SCMP §5.2 (DOC-003) vs revised register (DOC-004) unchanged |
| F-17 | **Open** | Tags `v1.0`, `BL2`, `v1.1` still misplaced lightweight tags; `/releases/` absent; GitHub Releases 0 |
| F-18 | **Open** | No retrospective review note on PRs #3–#5 or #9–#12 (no comments after 25 Dec; only security-bot COMMENTED reviews on PR #9/#10); branch protection unchanged 27 Dec; platform gap remains closed |
| F-19 | **Partial** | PR #13 unchanged (`c107c84`, 0 reviews, 1 comment, conclusion HOLD); no `docs/audit/` on `main`; no CWS-DOC-007 |
| F-20 | **Partial** | PR #19 Vite startup fix opened; author-reported build/dev-server checks; unreviewed and unmerged; no live E2E |
| F-21 | **Partial** | PR #18 adds `Host $http_host` on gateway `/auth`; unreviewed and unmerged; no gateway functional re-test |
| F-22 | **Partial** | PR #18 adds unique-slug generation + 2 tests; unreviewed and unmerged; not linked to CR-002; no migration assessment |
| F-23 | **Partial — approved, merge pending** | PR #14 formally approved (review 6515487652); not merged; post-merge verification pending |
| F-24 | **Open** | SRS/API contract mismatch unchanged; no activity |
| F-25 | **Open** | `CWS-DAT-002` seed data absent; no activity |
| F-26 | **Partial** | PR #18 removes `apt-get upgrade` from the workspace Dockerfile; image builds on PR #18; unreviewed and unmerged; clean compose build not verified |
| F-27 | **Open** | Three misplaced tags untouched; no CCB disposition (Session No. 2 no quorum) |
| F-28 | **Open** | `CHANGE-LOG.md` unchanged (21 Dec 2026; PR #9 "open"; no entries for PR #11–#14, #18, #19; no CR-004) |
| F-29 | **Open** | Release documents still only on `feature/srs-cws-req-001` (`90d4287`) under `docs/releases/`; `/releases/` absent on `main` |
| F-30 | **Open** | PR #11 not linked to a CR; change log unchanged; no retrospective review |

### 4. Tracker summary at 27 December 2026

**30 findings (F-01 to F-30): 0 closed · 12 partial (F-02, F-04, F-05, F-08, F-11, F-14, F-19, F-20, F-21, F-22, F-23, F-26) · 3 addressed in the revised register pending commit (F-07, F-09, F-10) · 15 open (F-01, F-03, F-06, F-12, F-13, F-15, F-16, F-17, F-18, F-24, F-25, F-27, F-28, F-29, F-30).**

The Reviewer's preliminary audit (PR #13) counts remain 16 AUD findings (7 critical, 7 major, 1 minor open; 1 closed). Cross-walk status for the AUD findings affected by PRs #14, #18 and #19:

| AUD | Tracker | Status @ 27 Dec 2026 |
|---|---|---|
| AUD-003 | F-22 | **Partial** — slug fix in open PR #18 (`4a792fd`) |
| AUD-004 | F-23 | **Partial** — PR #14 formally approved (review 6515487652), not merged |
| AUD-011 | F-14 | **Partial** — dependency/base-image fixes in open PR #18; 8 checks green on PR only |
| AUD-014 | F-20 | **Partial** — Vite startup fix in open PR #19 (`1c384c4`) |
| AUD-015 | F-21 | **Partial** — gateway Host header in open PR #18 (`2dba86f`) |
| AUD-016 | F-26 | **Partial** — workspace Dockerfile fix in open PR #18 (`2dba86f`) |

All other AUD findings keep the status shown in Addendum 1 §2.

### 5. Escalations — update

| Ref | Escalated item | Escalated to | Date | Decision / action required | Status @ 27 Dec 2026 |
|---|---|---|---|---|---|
| E-01 | F-14 — 52 Trivy findings; 8 failing checks on `main` | CCB | 21 Dec 2026 | Remediate (A-05) or documented risk acceptance before v1.0 | **Open — remediation in open PR #18**; all 8 checks green on the PR; no CCB decision (Session No. 2 no quorum); `main` unchanged |
| E-02 | F-01 — BL1 tag/content non-conformance | CCB / CM | 21 Dec 2026 | BL1 record states withheld; CCB disposition signature; corrected tag after conditions | **Open** — BL1 withheld; no CM recording; no CCB decision |
| E-03 | CR-002 unique slugs not delivered | CCB / backend owner | 21 Dec 2026 | Rework D1 on a `fix/*` branch | **Open** — slug fix in open PR #18; no retrospective review of PR #10 |
| E-04 | F-18 — merges with 0 human approving reviews; 21 Dec corrective actions overdue | CCB / repository owner | 25 Dec 2026 | Retrospective reviews; enforce CR-first workflow; adapt `Commit scan report` (A-14) | **Partially addressed** — branch protection unchanged; retrospective reviews still absent; A-14 in open PR #17 (0 reviews), blocking further merges |
| E-05 | F-20 / F-21 — web client cannot boot; gateway `/auth` HTTP 500 | CCB / owners | 25 Dec 2026 | Fix on `fix/*` PRs; re-run E2E through the gateway with screenshots | **Open** — fixes opened in PR #19 (F-20) and PR #18 (F-21); neither merged nor E2E verified |
| E-06 | F-27 — misplaced tags `v1.0`, `BL2`, `v1.1` | CCB / CM | 25 Dec 2026 | CCB disposition; no release action on those tags until decided | **Open** — tags unchanged; no CCB decision (no quorum) |

### 6. Audit status summary — update at 27 December 2026

| Audit activity | Owner | Status (27 Dec 2026) |
|---|---|---|
| Pre-audit CI verification (CWS-VER-001) | Eyuel G/S. | Complete (8 Dec); merged 21 Dec (`daf553f`) |
| Preliminary PCA/FCA (PR #13) | Eyuel G/S. | Draft issued 25 Dec; unchanged 27 Dec: PR open, 0 reviews, 1 comment; conclusion **HOLD** |
| Corrective actions (F-01 to F-30) | Owners per CWS-COORD-001 §7 | In progress — 30 findings: **0 closed, 12 partial, 3 addressed pending commit, 15 open**; six findings moved from open to partial on the basis of unmerged PRs #18/#19 and the approval of PR #14 |
| Formal PCA/FCA and audit report CWS-DOC-007 at `/docs/audit/` | Eyuel G/S. | **Not yet** — after corrective PRs merge and the live E2E passes (target 28 Dec); `main` unchanged at `2b08c2d` |
| Closure re-audit and sign-off of findings | Halid M., Eyuel G/S. | **Not yet** — target 28–29 Dec 2026; Gate Review No. 2 target 29 Dec 2026 |

Exit criteria unchanged (Section 7 of the 21 Dec record). No finding is closed until the correction is verified in the repository on `main`. Next re-check: Gate Review No. 2, 29 December 2026, 19:00 EAT (CWS-COORD-001 A-13; automation `aut_2b1a2b3ca002jRbS2H4lw6xQ5P`).

---

## Addendum 3 — audit coordination update, 31 December 2026 (Gate Review No. 2 evidence)

> Live capture 31 December 2026, 07:08–07:28 UTC, at `main` = `5c605e81cd93fe83d646d35320919f7fb6bf620a` (merge of PR #25), after PR #24 (`04d19f97`). Evidence archive: `evidence/2026-12-31_github/`. Related: CWS-BLR-002 addendum (Gate Review No. 2, issue #15 comment 8247547849), CWS-BLR-001 addendum 2, CWS-RRC-001 addendum 2, CWS-COORD-001 §11.

### 1. Timeline additions (28–31 December 2026)

| Date (UTC) | Event | Audit relevance |
|---|---|---|
| 28 Dec 07:55–13:21 | PRs #14, #17, #20, #21, #23, #22 merged (`381654d2`, `4bdc9bf0`, `32e828d3`, `52879e3d`, `19c6e037`, `01bbef62`) | CR-001 code fixes, SAST artifact, Session No. 2 minute/checkpoint records, release docs at `/releases/`, Source Map + BL records + CHANGE-LOG v1.1, LoginPage tests |
| 28 Dec 08:17 / 13:25 | Firaol posted late written positions on Session No. 2 (issue #15 comment 8144005602); Chair acknowledgement (8151744936) | Positions recorded as late written positions only; minute stands (no quorum/no decisions) |
| 28 Dec 18:46–19:01 | Eyuel763 posted seven retrospective review notes (PRs #3–#5, #9–#12; PR #12 note on PR #11) | C-05 evidence — single reviewer, not the two non-author reviewers required by Paper 5; defects/follow-ups recorded |
| 31 Dec 06:22:53 | PR #24 merged `04d19f97` (author Eyuel763; approved by fira195) | `user_service` auth/profile tests (18 test methods) on `main`; CR-003 E1 automated tests delivered |
| 31 Dec 07:18:59 | PR #25 merged `5c605e81` (author Ekram Tofik; approved by itsfornothing, review 6571520067 after branch update to `adaf3a06`) | Frontend gateway/auth routing, CRA leftovers removed, tests/build pass; PR #19 closed as superseded |
| 31 Dec 07:23–07:24 | CCB Session No. 3 notice (8247523982) and Gate Review No. 2 result (8247547849) posted on issue #15 | Gate Review No. 2 held 31 Dec: **BL2 NOT APPROVED — 0/10 met, 2 partial (G3, G5), 8 not met**; Session No. 3 has no member positions recorded at capture |

### 2. Findings whose status changed at 31 December 2026

| Ref | Status at 31 Dec 2026 | Basis |
|---|---|---|
| F-03 | **Addressed on `main` — closure confirmation pending** | `/src/SOURCE_MAP.md` merged via PR #23 (`19c6e037`) (C-02 met); final audit CWS-DOC-007 to confirm closure |
| F-04 | **Partial (improved)** | `user_service` auth/profile tests merged via PR #24 (18 test methods); workspace-service 13 tests; frontend validation/routing tests via PR #14/#22/#25 (442 passed locally / 9 skipped); slug tests remain only in unmerged PR #18; SRS-named root tests absent |
| F-05 | **Partial — corrected in code, E2E pending** | Modal wiring (PR #9), CR-001 fixes (PR #14 `381654d2`), frontend routing/tests (PR #25 `5c605e81`) merged; no live E2E |
| F-08 | **Partial** | `BL1-BASELINE-RECORD.md` updated in PR #23 with tag inventory and withheld status; approval fields/signature still blank; no CCB re-review |
| F-12 | **Partial** | README naming unchanged; release notes now exist at `/releases/` (PR #21) but are Draft with follow-ups |
| F-14 | **Partial** | PR #18 head `3b87f324` green on all 8 checks (Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, psycopg[binary] 3.2.13, PyJWT 2.15.0, gateway base refresh); unmerged; `main` `5c605e81` still has **11 success / 8 failure** (`Dependency audit` + 7 Trivy) and tracked report `a088fc3` unchanged (52 findings: 45 HIGH, 7 CRITICAL); no CCB decision |
| F-17 | **Partial** | `/releases/` now populated (PR #21: RELEASE-REGISTER, REL-003, REL-004); tags `v1.0`, `BL2`, `v1.1` remain misplaced lightweight tags; GitHub Releases 0; no CCB tag disposition |
| F-18 | **Partial** | Branch protection unchanged/active; PR #24 (approved by fira195) and PR #25 (approved by itsfornothing after review) merged with non-author approvals; retrospective notes posted 28 Dec by one reviewer (Eyuel763) — second non-author reviewer still missing |
| F-19 | **Open / partial** | PR #13 (`c107c840`) still open, `CHANGES_REQUESTED` (28 Dec); draft report still headed CWS-AUD-001, audits 25 Dec snapshot, no live E2E; no final CWS-DOC-007 on `main` |
| F-20 | **Addressed on `main` — E2E evidence pending** | Vite startup/gateway/auth routing fixed and merged via PR #25 (`5c605e81`); build passes; no live gateway E2E recorded (compose needs untracked `.env.local` secrets) |
| F-21 | **Partial** | Gateway `/auth` `Host $http_host` fix remains in unmerged PR #18; `gateway/conf.d/api.conf` on `main` still omits it; no gateway functional re-test |
| F-22 | **Partial** | Unique-slug code/tests remain in unmerged PR #18 (`3b87f324`, `CHANGES_REQUESTED`); D1 race/`IntegrityError` + rename behaviour/tests missing; `slug` still not generated on `main` |
| F-23 | **Addressed on `main` — closure pending** | CR-001 fixes merged via PR #14 (`381654d2`); frontend tests via PR #22/#25; post-merge verification, PR #9 doc/script disposition and CCB closure pending |
| F-26 | **Partial** | Workspace Dockerfile fix in unmerged PR #18; no clean compose build verified |
| F-27 | **Open** | Tags unchanged; no CCB disposition (Session No. 2 no quorum; Session No. 3 notice only) |
| F-28 | **Partial** | `CHANGE-LOG.md` updated to v1.1 (28 Dec, PR #23), no longer the 21 Dec version; still does not record PR #24/#25 or the 31 Dec merges; CR-form/change-log alignment open |
| F-29 | **Addressed on `main` (content follow-ups open)** | REL-003, REL-004 and RELEASE-REGISTER merged at `/releases/` via PR #21 (`52879e3d`); Draft notes with blank commit SHAs, stale auth-tests line in v1.1, CI-ID/attribution follow-ups |
| F-30 | **Open** | PR #11 remains unlinked to a CR; retrospective note records AUD-015 defect; change log still does not link PR #11 |

All other findings keep the status recorded in Addendum 2. **No finding is formally closed in this addendum**; F-03, F-20, F-23 and F-29 are corrected on `main` in whole or part, subject to verification in the final CWS-DOC-007 re-audit.

### 3. Tracker snapshot at 31 December 2026

- **Open corrective actions:** PR #18 (F-14, F-21, F-22, F-26, CR-002 D1), PR #13 reissue as CWS-DOC-007 (F-19), revised CI Register and baseline recording (F-01, F-06, F-07, F-08, F-09, F-10, F-15, F-16, F-27, F-28), second retrospective reviewer (F-18), README/release-note follow-ups (F-12, F-29, F-30), CR-005/SRS contract and seed data (F-24, F-25).
- **Gate Review No. 2 result (CWS-BLR-002 addendum):** BL2 **NOT APPROVED** — G1–G10: 0 met, 2 partial (G3, G5), 8 not met.
- **Audit report status:** preliminary PCA/FCA remains PR #13 (`c107c840`, `CHANGES_REQUESTED`); **final CWS-DOC-007 not issued**; live gateway E2E not performed.
- **Closure re-audit:** pending PR #18 merge, live E2E evidence, PR #13 reissue and a quorate CCB decision (Session No. 3 notice 31 Dec, issue #15 comment 8247523982; no member positions recorded at capture).

> **Update — PR #13 and PR #18 closed without merge (31 December 2026):** PR #13 was closed at 07:35:50 UTC (closure comment 8247763807) and PR #18 at 07:35:53 UTC (closure comment 8247764241), both without merge and without approval; issue #15 note 8247778661. **No finding is closed by this.** F-19 remains open (no final CWS-DOC-007 on `main`; new PR required after live E2E); F-14, F-21, F-22 and F-26 remain open/partial because the dependency pins, gateway `Host` fix, workspace Dockerfile fix and CR-002 slug changes were not merged (`main` `5c605e81` still fails the 8 SAST checks); replacement PRs were required.
>
> **Update — PR #18 reopened (31 December 2026, 07:41 UTC):** PR #18 was reopened and its branch updated onto `main` `5c605e81` (head `a72e97adcd`), title/description corrected and reviewers `fira195`/`Eyuel763` requested (PR comment 8247893194; issue #15 comment 8247893727). It is **not approved**; the requested changes of 28 December (CR-002 D1 race/`IntegrityError`, rename behaviour/tests, migration/NULL-backfill assessment, unresolved thread `services.py:31`) still stand, so the candidate dependency pins, gateway `Host` fix and Dockerfile changes remain **unmerged**. **No finding is closed.** PR #13 remains closed; final **CWS-DOC-007** still requires a new PR after a recorded live gateway E2E. Tracker snapshot counts and Gate Review No. 2 verdicts are unchanged.
