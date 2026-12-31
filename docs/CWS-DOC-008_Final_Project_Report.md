# CWS-DOC-008 — Final Project Report

| Document Control | |
|---|---|
| **Document ID / version** | CWS-DOC-008, version 1.0 |
| **Project** | Colab Workspace — Collaborative Platform Built on Microservices |
| **Course / assignment** | SWEG5103 — Software Configuration Management |
| **Group** | Group 5, Section B |
| **Document Owner** | Fikir Mekonen (`@beserk678`, 0552/15) — Release & Documentation Owner |
| **Date** | 2026-12-31 |
| **Repository** | https://github.com/itsfornothing/Colab_Workspace |
| **Audited main commit** | `966d4959208ce076f7ec49697a162634fd9a76a2` |

## Team Members

| Role | Name | Student ID | GitHub handle |
|---|---|---|---|
| Team Lead / Project Manager / CCB Chair | Halid Mohammed | 0616/15 | `@itsfornothing` |
| Configuration Manager | Firaol Tsegaye | 0561/15 | `@fira195` |
| Frontend Developer | Ekram Tofik | 0421/15 | `@EkramTofik` |
| Reviewer / Test Engineer | Eyuel G/Selassie | 0510/15 | `@Eyuel763` |
| Release & Documentation Owner | Fikir Mekonen | 0552/15 | `@beserk678` |
| Database & Infrastructure Owner | Ekram Jemal | 0420/15 | `@EkramJemalH` |

---

## 1. Executive Summary

Colab Workspace is a collaborative platform built on microservices, demonstrating three core user functions: authentication/login, workspace listing, and workspace creation. This SWEG5103 Software Configuration Management mini-project applied configuration identification, change control, baseline management, release management, and configuration auditing to the Colab Workspace repository.

The project produced a governing Software Configuration Management Plan (CWS-SCMP-001 v1.1), a revised Configuration Item Register aligned to the real repository layout (CWS-CIR-001 v1.1), traceable change-control records (Change Log v1.2 and CR-001 to CR-003 under CCB Issue #15), approved annotated baselines (`BL1`, `BL2`), published annotated releases (`v1.0`, `v1.1`), and a final PCA/FCA configuration audit report (CWS-DOC-007). The emphasis throughout was on SCM process discipline — repository governance, peer-reviewed pull requests, branch protection, traceability, and honest disposition of deferred items as documented v1.2 known limitations.

---

## 2. Deliverables 1–7 Evidence

| Deliverable | Artifact Path | Key Evidence / PR / SHA | Status |
|---|---|---|---|
| **D1 — SCMP** | `docs/CWS-SCMP-001_v1.1.md` | CWS-SCMP-001 v1.1 (approved Nov 10, 2026); roles, branching, change control, baseline and audit process | **Complete** |
| **D2 — CI Register** | `docs/CWS-CIR-001_v1.1.md` | CI Register v1.1 (25 CIs) supersedes `CWS-CIR-001_v1.0.docx`; aligned with `src/SOURCE_MAP.md`; PR #27 (`97ffb8c85276f77fefabcea29eefeea0f2a08f67`); resolves C-01 / F-15 | **Complete** |
| **D3 — GitHub Setup** | `/docs`, `/src/SOURCE_MAP.md`, `/tests`, `/releases`, merged PRs and branches | Repository structure and traceability map; branch protection enabled (required `test (...)` checks, ≥1 approval, force-push/delete blocked); merged PRs #9, #10, #11, #14, #17, #20, #21, #22, #23, #24, #25, #26, #27, #28, #29 | **Complete** |
| **D4 — Change Control** | `docs/change_control/CHANGE-LOG.md` v1.2; `CR-001`..`CR-003` forms; Issue #15 | Change Log v1.2 (2026-12-31) records PR #24/#25/#26, CR outcomes and deferred limitations; CCB Session No. 3 closeout on Issue #15 comment 8248311594 | **Complete** |
| **D5 — Baselines** | `BL1`/`BL2` annotated tags; `docs/baselines/BL1-BASELINE-RECORD.md`, `docs/baselines/BL2-BASELINE-RECORD.md` | Final approved annotated tag SHAs and **APPROVED** status (Issue #15 comment 8248311594); PR #27 and PR #28 (`fd8a590ef5ecf0c5d6c9a57f649371078f12a33c`); historical replaced SHAs preserved | **Complete** |
| **D6 — Release Management** | `releases/RELEASE_NOTES_v1.0.md`, `releases/RELEASE_NOTES_v1.1.md`, `releases/RELEASE-REGISTER.md` | PR #29 (`966d4959208ce076f7ec49697a162634fd9a76a2`); **Published** status; live releases: https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.0 and https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.1 | **Complete** |
| **D7 — Configuration Audit** | `docs/audit/CWS-DOC-007_Final_Audit_Report.md` | Final PCA/FCA report, v1.0 dated 2026-12-31; PCA PASS; FCA PASS with documented v1.2 known limitations; sign-off block for Owner/Reviewer/CCB Chair | **Complete** |

---

## 3. Final Baselines, Tags and Releases

| Item | Type | Object / Commit SHA | Status |
|---|---|---|---|
| `BL1` | Annotated tag `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` | Target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` | **APPROVED** |
| `BL2` | Annotated tag `c9b4906ca3abdf6dec1256dc3cd04c3aeeca39dc` | Target `97ffb8c85276f77fefabcea29eefeea0f2a08f67` | **APPROVED** |
| `v1.0` | Annotated tag `5eb95380da03c18cef535d5f3f711a28d1e6b469` | Target `f026484e46d28c9daa13144bc5a6741b66929b6b` | **Published** |
| `v1.1` | Annotated tag `c788a4c6772624793c2c6516d669929f25754c6e` | Target `97ffb8c85276f77fefabcea29eefeea0f2a08f67` | **Published** |

Historical replaced tag SHAs preserved in the change log and baseline records: `f63ef27` (old BL1 target), `f026484` (old v1.0 target), `492f5f4` (old BL2/v1.1 target), and old annotated BL1 tag object `158c6506601dadf2e88929b08af70ab558f327b5`.

---

## 4. Known Limitations and Future Work (v1.2)

- **PR #18 / CR-002 — unique slug race and `PATCH` rename:** concurrent `IntegrityError` slug-race handling, `PATCH` workspace rename behaviour, and related regression tests are deferred to v1.2. CR-002 is recorded as **DEFERRED (v1.2 Known Limitation)**.
- **Tracked `gateway/certs/privkey.pem`:** the private key remains tracked alongside `gateway/certs/fullchain.pem`; secret/certificate cleanup and proper secret management remain future work.
- **8 failing SAST/Trivy CI checks:** `Dependency audit` and seven `Trivy image scan` jobs fail on `main`; the tracked Trivy report records 52 findings (45 HIGH, 7 CRITICAL). PyJWT/dependency and image updates remain unmerged/deferred to v1.2; no security waiver is recorded.
- **Live gateway E2E verification:** the live login → workspace list → create/switch flow through the gateway was not executed in this closeout due to local stack/secret configuration constraints; automated unit/service/frontend tests provide the recorded evidence.
- **Quorum documentation:** CCB Session No. 3 closeout is recorded on Issue #15 comment 8248311594; multi-member written quorum confirmation on Issue #15 is recommended for the final record.

---

## 5. Lessons Learned / SCM Reflections

- **Branch protection matters:** enabling required status checks and peer review on `main` after early unprotected merges made subsequent changes reviewable and traceable; enforcing it from the start would have prevented late remediation of historical merges.
- **Annotated tags must be created by the Configuration Manager on approved commits:** replacing misplaced lightweight tags with clean annotated tags, while preserving old SHAs for traceability, restored baseline/release integrity without losing history.
- **Change control discipline:** keeping CRs open until implementation, review, test, and CCB evidence is complete — and explicitly deferring incomplete scope instead of silently merging — protected the integrity of the baseline.
- **Traceability through real paths and versions:** aligning the CI Register, Source Map, Change Log, baseline records, and release notes to the actual repository layout eliminated the ID/path conflicts identified in the audit.
- **Document known limitations honestly:** recording PR #18/CR-002, the tracked private key, failing security checks, and missing live E2E as v1.2 limitations preserves credibility and gives the next cycle actionable follow-ups.

---

## 6. Final Submission Links and Screenshot Checklist

**Repository / records**
- Repository: https://github.com/itsfornothing/Colab_Workspace
- Audited `main` commit: https://github.com/itsfornothing/Colab_Workspace/commit/966d4959208ce076f7ec49697a162634fd9a76a2
- CCB Session No. 3 closeout (Issue #15): https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8248311594
- Final audit report (CWS-DOC-007): `docs/audit/CWS-DOC-007_Final_Audit_Report.md`
- Final project report (CWS-DOC-008): `docs/CWS-DOC-008_Final_Project_Report.md`
- Release v1.0: https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.0
- Release v1.1: https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.1
- Key merged PRs: #27 (CI Register v1.1 / Change Log v1.2 / baseline records), #28 (baseline tag SHAs), #29 (release notes / release register)

**Screenshot checklist (attach to submitted PDF/document if required)**
- [ ] GitHub **Tags** page showing annotated `BL1`, `BL2`, `v1.0`, `v1.1` tags.
- [ ] GitHub **Releases** page showing published `v1.0` and `v1.1` releases.
- [ ] GitHub **Merged Pull Requests** view showing PR #27, #28, #29 (and earlier key PRs #24, #25, #26).
- [ ] Issue #15 closeout comment 8248311594 (CCB Session No. 3 authorization).
- [ ] Branch protection rule on `main` (required checks / approving review).
- [ ] Repository root / `/docs`, `/src`, `/tests`, `/releases` layout view.
