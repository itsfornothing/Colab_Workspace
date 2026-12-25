# CWS-COORD-001 — PR #14 Verification and Baseline Coordination Record

| Document control | |
|---|---|
| **Document title** | PR #14 Check Verification, Response to the Frontend Developer, and Coordination of the Backend/Infrastructure Findings and the Baseline Status Recording |
| **Document ID / version** | CWS-COORD-001, version 1.0 |
| **Deliverable** | Team Lead coordination record (cross-cutting: D4 Change Control, D5 Baseline Management, D6 Release Management, D7 Audit follow-up) |
| **Prepared by** | Halid Mohammed (0616/15), Team Lead / Project Manager, Chair of the Change Control Board |
| **Date of record** | 25 December 2026 |
| **Input** | Ekram Tofik's report of 25 December 2026 on PR #14 (`fix/cr-001-workspace-picker-validation`), including the request to coordinate with Ekram Jemal (backend/infrastructure findings) and Firaol Tsegaye (recording the baseline status) |
| **Repository snapshot** | `main` = `2b08c2d82d225c5a8a1d27457e035ff4bd243f45` (24 Dec 2026, 20:46 EAT); PR #14 head `bb5c5f901e44590156c98ff64bf201018b104777`; PR #13 head `c107c8403b9b69a9f061beb735f2fd7f506061ed`; evidence captured 25 Dec 2026, 15:20–15:30 EAT; branch protection enabled and re-captured 15:44–15:48 EAT (12:44–12:48 UTC) |
| **Distribution** | Ekram Tofik (reply); Ekram Jemal; Firaol Tsegaye; Eyuel G/Selassie; Fikir Mekonen; CCB file |
| **Status** | PR #14 claim **verified and accepted**; PR #14 remains **open** awaiting Eyuel's review; actions assigned to Ekram Jemal, Firaol Tsegaye, Eyuel G/Selassie, Ekram Tofik, Fikir Mekonen and the Team Lead (Section 7) |

---

## 1. Purpose

On 25 December 2026 Ekram Tofik (Frontend Developer) reported the results of his audit of the CI checks on **PR #14** (`fix/cr-001-workspace-picker-validation`):

- the eight failing SAST checks also exist on `main`, so they are pre-existing baseline issues and not introduced by his frontend change;
- the failures are seven Trivy HIGH/CRITICAL image scans (backend services and gateway) and one pip-audit failure (`psycopg-binary==3.2.3` cannot be installed in the Python 3.14 audit environment);
- the Django CI workflow passed, including all six backend service test jobs; Vercel is still queued;
- no security check was changed or bypassed; PR #14 remains open awaiting Eyuel's review.

He asked the Team Lead to coordinate with **Ekram Jemal** on the backend/infrastructure findings and with **Firaol Tsegaye** on recording the baseline status.

This record: (a) verifies the report against the repository and GitHub evidence; (b) records the Team Lead's assessment of PR #14; (c) issues the coordination directives to Ekram Jemal (Section 5) and Firaol (Section 6); (d) registers the follow-up actions, owners and target dates (Section 7). The messages were sent as GitHub comments on 25 December 2026 (16:11:30–16:11:51 EAT): PR #14 comment 8067152189, PR #11 comment 8067153617, PR #12 comment 8067155727, PR #13 comment 8067157799, PR #5 comment 8067159207; the text and the Sent log are in `coordination/2026-12-25_Coordination_Messages.md` §6. This record and the other six Team Lead records are filed in **PR #16** (https://github.com/itsfornothing/Colab_Workspace/pull/16, opened 25 Dec 2026, 16:05:47 EAT; docs-only; requested reviewers Eyuel763 and fira195). CCB Session No. 2 is convened by CWS-CCB-002 and GitHub issue #15 (follow-up comment 8067160846, 16:11:56 EAT).

## 2. PR #14 and repository state at 25 December 2026

### 2.1 Pull request facts

| Field | Value |
|---|---|
| PR | **#14** — "fix(web): address CR-001 workspace picker review findings" |
| Author | EkramTofik (Ekram Tofik, Frontend Developer) |
| Branch | `fix/cr-001-workspace-picker-validation` → `main` (base `2b08c2d`) |
| Head commit | `bb5c5f901e44590156c98ff64bf201018b104777` — 1 commit, 25 Dec 2026 13:39:25 EAT — "fix(web): address CR-001 workspace picker review findings" |
| Opened | 25 Dec 2026, 13:40:37 EAT |
| State | **OPEN**, non-draft; `mergeable_state: unstable` (mergeable, failing checks) |
| Files changed | **2 files, +408 / −64**: `frontend/web/src/pages/WorkspacePickerPage.jsx` (+98 / −64) and `frontend/web/src/pages/__tests__/WorkspacePickerPage.test.jsx` (+310, new) |
| Reviews / comments | **0 reviews, 0 comments**; requested reviewer: **Eyuel763** |
| Scope | Frontend only — no backend, gateway, Docker, workflow, requirements, or documentation files |
| CI at capture | 23 check runs: 14 success, 1 skipped, **8 failure** (Section 3) |

### 2.2 Repository state

- `main` = `2b08c2d` (merge of PR #12, 24 Dec 2026 20:46:04 EAT). Recent history: PR #9 merged `feb8e51` (24 Dec 20:27 EAT), PR #11 merged `6bce712` (24 Dec 20:27 EAT), automated Trivy report commit `a088fc3` (24 Dec 20:30 EAT), PR #12 merged `2b08c2d` (24 Dec 20:46 EAT).
- Open PRs: **#13** (Deliverable 7 preliminary audit, Eyuel763, head `c107c84`, 5 files, 0 reviews) and **#14**.
- Tags: `BL1` (annotated → `f63ef27`), `BL2` (lightweight → `492f5f4`), `v1.1` (lightweight → `492f5f4`), `v1.0` (lightweight → `f026484`). GitHub Releases: **0**. At the 21 Dec capture only `BL1` existed (see CWS-BLR-002 and CWS-RRC-001 addenda).
- **`main` branch protection enabled 25 Dec 2026, 15:44 EAT (12:44 UTC)** (was `protected: false` at the 15:20–15:30 EAT capture). Settings captured at 15:48 EAT: required status checks **strict** — the six `test (...)` Django CI jobs (`chat_service`, `collaboration_service`, `media_service`, `notification_service`, `user_service`, `workspace_service`); **1 approving review** required, stale reviews dismissed; conversation resolution required; force pushes and deletions blocked; `enforce_admins: true` (the owner is bound too); no bypass list. The SAST checks are not yet required (they are failing). Source: GitHub API `GET /branches/main/protection`.
- All three merges of 24 Dec were made with **0 human approving reviews**: PR #11 (author EkramJemalH) and PR #9 (author EkramTofik) were merged by the Configuration Manager (fira195) at 20:27 EAT, 22 seconds apart; PR #12 was self-merged by its author (fira195) at 20:46:04 EAT, 14 seconds after opening (20:45:50 EAT). This is a further instance of finding F-18 (CWS-AUD-001 addendum, 25 Dec).
- **Operational consequence of branch protection (A-14):** the `trivy-report` job ("Commit scan report") in `.github/workflows/sast.yml` runs on push to `main` with `contents: write` and pushes `security-reports/trivy.txt` directly to `main` as `github-actions[bot]`. With protected `main`, `enforce_admins` and no bypass list, that push will be rejected on the next merge to `main` (the job will fail) until it is adapted to open a PR for the report or upload it as an artifact. No exemption is to be given to the job; A-14 (Section 7) covers the adaptation.
- Reviewer findings of 25 Dec 2026: PR #9 comment at 10:53 EAT lists three defects in `WorkspacePickerPage.jsx` and states CR-001 cannot be verified/closed; PR #10 comment at 10:57 EAT confirms CR-002 slug generation is still missing and asks for test-run evidence for CR-003.
- PR #12 (24 Dec) added `docs/change_control/` (change log, CR-001..003 forms), rewrote the BL1 record and added a BL2 candidate record. The repository CI Register copy is still the earlier register (see Section 6.1 item 4).

### 2.3 Why PR #14 exists

PR #14 addresses the three CR-001 defects raised by the reviewer on PR #9 (audit finding AUD-004 / tracker F-23). It does not replace the reviewer's verdict: it is the fix that must be reviewed and verified before CR-001 can close.

## 3. Verification of the PR #14 check claims

### 3.1 Check-run comparison: PR #14 head versus `main`

Check runs were retrieved from the GitHub API for `bb5c5f9` (PR #14 head, 23 runs) and for `2b08c2d` (`main`, 19 runs).

| Check | PR #14 (`bb5c5f9`) | `main` (`2b08c2d`) | Same on both? |
|---|---|---|---|
| test (chat_service) | success | success | yes |
| test (collaboration_service) | success | success | yes |
| test (media_service) | success | success | yes |
| test (notification_service) | success | success | yes |
| test (user_service) | success | success | yes |
| test (workspace_service) | success | success | yes |
| Dependency audit | **failure** | **failure** | yes |
| Trivy image scan (gateway) | **failure** | **failure** | yes |
| Trivy image scan (user_service) | **failure** | **failure** | yes |
| Trivy image scan (workspace_service) | **failure** | **failure** | yes |
| Trivy image scan (chat_service) | **failure** | **failure** | yes |
| Trivy image scan (collaboration_service) | **failure** | **failure** | yes |
| Trivy image scan (notification_service) | **failure** | **failure** | yes |
| Trivy image scan (media_service) | **failure** | **failure** | yes |
| Bandit, Semgrep, CodeQL (python), CodeQL (javascript-typescript), Trivy (filesystem scan) | success | success | yes |
| Additional checks reported by the `github-advanced-security` app on the PR: Bandit (second run), CodeQL, Semgrep OSS | success | not present on the `main` push run | n/a — pull-request checks |
| Commit scan report | skipped (job runs on push to `main` only) | success | n/a by design |
| **Total check runs** | **23: 14 success, 8 failure, 1 skipped** | **19: 11 success, 8 failure** | **same 8 failures** |
| Vercel | **not present** in the API: 0 commit statuses, 0 deployments | not present | n/a — author reports "queued"; confirm in the PR UI |

**Result — the claim is confirmed.**

- PR #14 has **8 failing checks**: `Dependency audit` + 7 `Trivy image scan (...)` jobs. The identical 8 checks fail on `main` at `2b08c2d`.
- PR #14 changes only two frontend files (`WorkspacePickerPage.jsx` and its new test file). It cannot have introduced backend image or dependency-audit failures.
- No workflow file, dependency file, or check configuration is modified in PR #14. There is **no evidence of a bypass**: the workflow definitions are unchanged, and no `continue-on-error` or skip condition was added.

### 3.2 Nature of the eight failures

- **Seven Trivy image scan jobs.** `.github/workflows/sast.yml` builds each image and runs Trivy with `severity: CRITICAL,HIGH`, `ignore-unfixed: true`, `exit-code: 1`. The committed report `security-reports/trivy.txt` at `a088fc3` lists **52 findings (45 HIGH, 7 CRITICAL)** across the seven images. Breakdown and remediation are in Section 5.1.
- **One Dependency audit job.** `.github/workflows/sast.yml` job `pip-audit` (display name "Dependency audit") uses `pypa/gh-action-pip-audit@v1.1.0` over the six `services/*/requirements.txt`. All six pin `psycopg[binary]==3.2.3`. That release publishes wheels for cp39–cp313 only; on the runner's Python 3.14 environment pip cannot install it, so the job fails before auditing. This is consistent with Django CI passing: the service images and test jobs use `python:3.13-slim`. Details and the fix are in Section 5.2.

### 3.3 What was not independently verified

| Item | Status | Who closes it |
|---|---|---|
| Local Jest results reported by the author: targeted suite 13/13 pass, `npm test` 16 suites / 332 tests pass, `npm run build` fails on a pre-existing Vite blocker | Author-reported; not reproduced by the Team Lead | Eyuel (A-02) |
| pip-audit job log text | Author-reported; the unauthenticated API exposes no check-run output. Corroborated by the workflow definition, the six `psycopg[binary]==3.2.3` pins and the PyPI wheel data | Ekram Jemal (A-05) |
| Vercel "queued" | Not exposed by the GitHub API at capture | Ekram Tofik (A-03) |

## 4. Assessment of PR #14 against the reviewer's CR-001 findings

| Reviewer defect on PR #9 (25 Dec 2026; AUD-004 / F-23) | Change in PR #14 | Assessment |
|---|---|---|
| **1. React Query v5 API mismatch** — `queryClient.invalidateQueries(['workspaces'])`; `createWorkspaceMutation.isLoading` / `switchWorkspaceMutation.isLoading` (lines 50, 166, 230, 258, 270, 282, 289) | `invalidateQueries({ queryKey: ['workspaces'] })`; `.isPending` in all guards and loading states; pending indicator with `role="status"`, `aria-busy` on cards and form | Addressed in code — reviewer to verify |
| **2. Untrimmed length validation** — `workspaceName.length < 2` checked before trimming, so `" a "` passes | Name trimmed once (`trimmedName`); empty, <2 and >100 checks on the trimmed value; trimmed name and description submitted; duplicate-submit guard | Addressed in code — reviewer to verify |
| **3. Navigation before switch completes** — `switchWorkspaceMutation.mutate(ws.id)` followed immediately by `navigate(...)` | `handleSelect` is async and uses `mutateAsync`; store update and `navigate` happen only after the switch API succeeds; on failure the user stays on the picker with an error toast; in-flight ref and disabled cards prevent duplicate selection; creation auto-switch awaits the same path | Addressed in code — reviewer to verify |

**Tests added.** `frontend/web/src/pages/__tests__/WorkspacePickerPage.test.jsx` (+310 lines) contains **13 tests**: 6 standalone tests (list render, awaited switch success, switch failure, pending/duplicate guard, auto-switch failure, create error) plus two `test.each` tables (4 rejected inputs, 3 accepted trimmed inputs) — matching the 13 tests reported by the author. The test dependencies (`@testing-library/react`, `jest`, `jest-environment-jsdom`) are already in `frontend/web/package.json` on `main`. The run results remain author-reported until the reviewer reproduces them.

**One point for the reviewer (length rule).** CWS-REQ-001 FR-CREATE-002 and FR-CREATE-010 require a non-empty name and an inline validation error, but state no length limit; the backend accepts up to 255 characters (`services/workspace_service/app/views.py`), while the UI uses 2–100 characters. PR #14 keeps the trimmed 2–100 UI rule. The reviewer should confirm the rule; the SRS or UI mockup should record it.

**Not in PR #14 (out of scope, tracked separately):** Vite boot blocker AUD-014 (F-20); gateway `/auth` HTTP 500 AUD-015 (F-21); CR-002 unique slugs AUD-003 (F-22); auth and LoginPage tests AUD-005 (F-04); security findings AUD-011 (F-14).

**Team Lead position.** The pre-existing-baseline explanation is accepted, and the author is right not to bypass any check. "Pre-existing" does not make the findings non-blocking: the same eight failures are the release-gating issues F-14 / G8, they keep `main` red, and they prevent SAST from being required by branch protection. PR #14 is to remain open until Eyuel posts an approving review and the tests are reproduced; it is not to be merged on the strength of the author's local runs alone (SCMP §4).

## 5. Coordination with Ekram Jemal — backend and infrastructure findings

**To:** Ekram Jemal (Backend / DB & Infra Owner). **From:** Halid Mohammed (Team Lead). **Copy:** Firaol Tsegaye (CM), Eyuel G/Selassie.
**Subject:** remediation of the 7 Trivy image scan failures and the pip-audit failure on `main` and PR #14; plus CR-002 and the gateway/build findings.

Ekram Tofik's diagnosis is confirmed. The eight failing checks are repository-wide and sit with the backend and infrastructure images, so they are assigned to you. The failures do not come from PR #14; they fail identically on `main` `2b08c2d`.

### 5.1 The seven Trivy image scan failures

Source: `security-reports/trivy.txt` at `a088fc3` (bot commit, 24 Dec 2026 20:30 EAT; unchanged from the 21 Dec report) and `.github/workflows/sast.yml`.

| Image | Total | CRITICAL | HIGH | Findings (installed → fixed) |
|---|---|---|---|---|
| user_service | 13 | 2 | 11 | Django 5.2.17 → 5.2.20 (CVE-2026-132092 CRITICAL; CVE-2026-124827 HIGH); PyJWT 2.13.0 → 2.14.0 (CVE-2026-102268 CRITICAL + 6 HIGH); djangorestframework 3.15.2 → 3.18.2 (CVE-2026-114136, CVE-2026-114137, CVE-2026-114138 HIGH); msgpack 1.2.1 → 1.2.3 (CVE-2026-114613 HIGH) |
| workspace_service | 6 | 1 | 5 | Django, djangorestframework, msgpack (as above, no PyJWT) |
| chat_service | 6 | 1 | 5 | Django, djangorestframework, msgpack |
| collaboration_service | 6 | 1 | 5 | Django, djangorestframework, msgpack |
| notification_service | 6 | 1 | 5 | Django, djangorestframework, msgpack |
| media_service | 6 | 1 | 5 | Django, djangorestframework, msgpack |
| gateway | 9 | 0 | 9 | busybox 1.37.0-r31 → 1.37.0-r35 (CVE-2026-124747, CVE-2026-140044, CVE-2026-38754, each against busybox, busybox-binsh and ssl_client) |
| **Total** | **52** | **7** | **45** | |

**Aggregate by package — what to change**

| Package | Installed | Fixed | CVEs | Where pinned / built |
|---|---|---|---|---|
| Django | 5.2.17 | **5.2.20** (latest 5.2.x; other fixed lines 6.0.11, 6.1.4) | CVE-2026-132092 (CRITICAL), CVE-2026-124827 (HIGH) | `requirements.txt` in all six services |
| djangorestframework | 3.15.2 | **3.18.2** | CVE-2026-114136, CVE-2026-114137, CVE-2026-114138 (HIGH) | `requirements.txt` in all six services |
| msgpack | 1.2.1 | **1.2.3** | CVE-2026-114613 (HIGH) | `requirements.txt` in all six services |
| PyJWT | 2.13.0 | **2.14.0** | CVE-2026-102268 (CRITICAL) + CVE-2026-102266, CVE-2026-102267, CVE-2026-102271, CVE-2026-102272, CVE-2026-102273 (HIGH) | `services/user_service/requirements.txt` |
| busybox | 1.37.0-r31 | **1.37.0-r35** | CVE-2026-124747, CVE-2026-140044, CVE-2026-38754 (HIGH × 3 binaries) | `gateway/DockerFile` (`FROM nginx:alpine` base image) |

**Facts verified by the Team Lead (25 Dec 2026):**

- All 52 findings are reported with fixes available; Trivy runs with `ignore-unfixed: true` and `exit-code: 1`, so removing these versions should turn all seven jobs green.
- The fixed versions exist on PyPI: Django 5.2.20 (latest 5.2.x; released 2 Dec 2026), djangorestframework 3.18.2, msgpack 1.2.3, PyJWT 2.14.0.
- The gateway image uses the unpinned `nginx:alpine` base; busybox comes from that base. Rebuilding after pulling the current base (or `apk upgrade` in the Dockerfile) should bring busybox to 1.37.0-r35 or later.
- DRF 3.15.2 → 3.18.2 and PyJWT 2.13.0 → 2.14.0 are larger jumps than a patch: run all six `test (...)` jobs and the 13 workspace-service tests, and check `djangorestframework-simplejwt==5.5.1` compatibility, before requesting review.

**Required action (A-05):** one pull request on a `fix/*` branch (e.g. `fix/security-dependency-bump`) that updates the pins in all six `services/*/requirements.txt` and refreshes the gateway base image. Evidence: the CI run on the PR showing **all 7 `Trivy image scan (...)` jobs green and `Dependency audit` green**, plus all six `test (...)` jobs green. After merge, the bot refreshes `security-reports/trivy.txt`; attach that commit SHA. Target: PR open **27 Dec 2026**, merged **28 Dec 2026**.

### 5.2 The pip-audit ("Dependency audit") failure

| Item | Finding |
|---|---|
| Job | `.github/workflows/sast.yml` → `pip-audit` (name "Dependency audit"), `pypa/gh-action-pip-audit@v1.1.0`, inputs: the six service requirements files |
| Immediate cause (author's job log) | `psycopg-binary==3.2.3` cannot be installed in the audit environment (Python 3.14) |
| Root cause verified | All six services pin `psycopg[binary]==3.2.3`. PyPI files for 3.2.3 (released 29 Sep 2024): 64 files, cp313 wheels: 11, **cp314 wheels: 0**. The first 3.2.x release with cp314 wheels is **3.2.10** (8 Sep 2025); 3.2.13 and the 3.3.x line also ship cp314 wheels. The audit job installs the requirements on the runner's Python 3.14 and fails before auditing. The service images and Django CI use `python:3.13-slim`, which is why tests pass |
| Recommended fix | Bump `psycopg[binary]` in all six requirements files to a cp314-capable release — **3.2.13** (stays on the 3.2 line) is suggested; evaluate 3.3.x separately if desired. Then the job runs and reports any real advisories (fix or request CCB risk acceptance for those) |
| Alternative (not preferred) | Pin the audit job's Python to 3.13 or change how the action resolves dependencies. This hides the stale pin; only with CCB approval and a recorded decision. Team Lead direction: prefer the upgrade |
| Acceptance | `Dependency audit` green on the PR and on `main` after merge |

The `psycopg` bump can be included in the same PR as 5.1 (A-05), so one CI run demonstrates all eight checks green.

### 5.3 Other backend/infrastructure items assigned to Ekram Jemal

| Ref (audit / tracker) | Item | Required action | Target |
|---|---|---|---|
| CR-002 D1 / AUD-003 / F-22 | **Unique slug not implemented.** `create_workspace_service()` still creates the Workspace without `slug`; the model field is `unique=True, null=True, blank=True`. Reviewer re-confirmed on 25 Dec | Implement slug generation and collision suffix (FR-CREATE-003), assess backfill/migration, add slug and collision tests in `services/workspace_service/app/tests.py`; PR on `fix/*` linked to CR-002 | 27 Dec 2026 |
| AUD-015 / F-21 | **Gateway `location = /auth` returns HTTP 500 on protected routes.** With `Host: auth_service` (underscore invalid) Django `user_service` answers 400 `DisallowedHost`; observed through the real nginx gateway on `2b08c2d` (i.e. after PR #11) | Add `proxy_set_header Host $http_host;` (or an equivalent `proxy_params` include with a valid Host) in `gateway/conf.d/api.conf`; re-test protected routes through the gateway | 27 Dec 2026 |
| AUD-016 / F-26 | **`services/workspace_service/Dockerfile` build timeout**: `apt-get update && apt-get upgrade` timed out against `deb.debian.org` during a local `docker compose build` (psycopg binary wheels do not need libpq-dev) | Remove the unnecessary `apt-get upgrade` or otherwise make the build reliable; verify a clean `docker compose build` | 27 Dec 2026 |
| AUD-006 / F-25 | **CWS-DAT-002 `/docs/data/initial_seed_data.json` missing** although referenced by the SRS and marked approved in the repository register copy | Add the seed fixture, or request a CCB de-scope and register amendment (with Firaol) | 27 Dec 2026 |
| AUD-010 / F-24 | **SRS/API contract mismatch**: `WorkspaceSerializer` omits `role` (FR-WS-002) and the implemented route is `/api/workspaces/list/` vs `GET /api/workspaces/` in the SRS | Agree with Fikir whether the serializer/route or the SRS changes; PR | 27 Dec 2026 |
| — | **PR #11** (gateway CORS/routing, merged `6bce712` 24 Dec, 0 reviews, no CR linked) is a configuration change outside change control. The `/auth` defect above still exists on current `main` | No action from you beyond AUD-015; CM to link PR #11 to a CR retroactively | CM |
| CR-003 E1 | **`services/user_service/` has 0 tests.** Team Lead decision: authentication tests are required for CR-003 (not waived) | Eyuel owns the tests; support him on fixtures/endpoints | 28 Dec 2026 |

### 5.4 What to report back

Send the Team Lead: PR link(s), head and merge SHAs, the CI run URL showing all 8 previously failing checks green (and the 6 test jobs), the bot's refreshed `security-reports/trivy.txt` commit after merge, and any remaining finding for which you request CCB risk acceptance. If any item cannot be fixed by 28 Dec, submit a written risk-acceptance request to the CCB **before** v1.0; no release while a CRITICAL finding is undecided.

**Consequence if not done:** gate G8 (security) stays NOT MET; 8 red checks remain on every PR; the SAST checks cannot be added to the branch-protection required checks; BL2, v1.0 and v1.1 stay blocked.

## 6. Coordination with Firaol Tsegaye — recording the baseline status

**To:** Firaol Tsegaye (Configuration Manager). **From:** Halid Mohammed (Team Lead). **Copy:** Fikir Mekonen, Ekram Jemal.
**Subject:** record the baseline status on `main` — BL1/BL2 decisions, the misplaced tags, the CI Register, the change log.

**Acknowledged first.** PR #12 (merged 24 Dec 2026 20:46 EAT as `2b08c2d`) added `docs/change_control/CHANGE-LOG.md` and the CR-001..CR-003 forms, rewrote `docs/baselines/BL1-BASELINE-RECORD.md` and added `docs/baselines/BL2-BASELINE-RECORD.md`. The rewritten BL1 record accurately states "Review required; approval is not established by the available evidence" and "BL1 approval status: NOT CONFIRMED / WITHHELD pending reconciliation". This closes part of F-02 and F-08 and is the right basis for the following actions.

**One process point, recorded without prejudice.** PR #12 was opened at 20:45:50 EAT and merged at 20:46:04 EAT by its author, with 0 reviews. The content is accepted as a working draft; per SCMP §4 the PR needs a retrospective review note by two non-authors, as do PR #9 and PR #11 (merged by the CM the same evening, also with 0 reviews). Branch protection on `main` was enabled by the Team Lead on 25 Dec 2026 at 15:44 EAT (A-08); the three merges remain subject to the retrospective reviews.

The following must now be recorded.

### 6.1 Baseline status to record (verified 25 December 2026)

| # | Fact at 25 Dec 2026 | What the CM must record / do | Due |
|---|---|---|---|
| 1 | **BL1 decision.** Tag `BL1` is annotated (tag object `158c6506601dadf2e88929b08af70ab558f327b5`), target `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0`, tagger `Ekram-ekiti` 7 Dec 2026 22:55:35 EAT; unsigned. CWS-BLR-001 (21 Dec) withheld approval; the BL1 record still lists the Team Lead as "Pending confirmation" | In `BL1-BASELINE-RECORD.md` §4 record the decision: "**BL1 approval WITHHELD — 21 December 2026** (CWS-BLR-001). Tag `BL1` (`f63ef27`) is retained as the historical repository snapshot and will not be moved. The tag message 'Initial approved configuration baseline' does not constitute approval. A corrected baseline tag is required once conditions C-01 to C-05 are closed." Add date and signature line. Keep the existing evidence sections | 26 Dec |
| 2 | **BL2 decision.** The BL2 record (24 Dec) lists candidate commit `a088fc3` — already stale (`main` is `2b08c2d`, and further commits are expected). Approval fields say "Pending" | Record the CCB decision (CWS-BLR-002, re-checked 25 Dec): "**BL2 NOT APPROVED — must not be established or tagged**; 0 of 10 gate criteria met." Re-identify the candidate commit at Gate Review No. 2; leave approval fields pending | 26 Dec |
| 3 | **Misplaced tags.** `v1.0` is a lightweight tag on `f026484e46d28c9daa13144bc5a6741b66929b6b` (merge of PR #2, 2 May 2026 11:35 EAT). `BL2` and `v1.1` are lightweight tags on `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (merge of PR #3, 7 Dec 2026 23:21 EAT). None existed at the 21 Dec capture; GitHub Releases = 0; lightweight tags carry no tagger, date or message. They contradict CWS-CIR-001 §7 (v1.0 = initial working system after BL1; v1.1 = after CR-001..003 and BL2) | Record the tag inventory (name, type, target SHA, commit date, released: no) in the change log and the BL2 record. Put the disposition to the CCB on 26 Dec. **Team Lead recommendation:** minuted CCB decision that the three tags are incorrectly placed; delete them (no GitHub Release exists, so nothing published depends on them) and recreate `v1.0`, `BL2`, `v1.1` as **annotated** tags on the approved commits at release time. Either way, record the decision, the old target SHAs (`f026484`, `492f5f4`) and the new SHAs in the change log. Do not move `BL1`; create no new tag before the decision | 26 Dec |
| 4 | **CI Register.** `docs/CWS-CIR-001_v1.0.docx` on `main` is still the earlier register: 20 CI IDs (CWS-WEB-001..004, CWS-DAT-001/002, CWS-DOC-001..003, CWS-CFG-001/002, CWS-REL-001/002, …) with no DOC-004..008, SRC-003..008, REL-003/004. The revised 25-CI register is not committed. This is why the change-control documents' IDs (`CWS-DOC-004`, `CWS-SRC-005`, `CWS-SRC-006`, `CWS-DB-001`) conflict with the repository copy (AUD-007) | Commit the revised CI Register (v1.0 or v1.1) at the registered path. Correct the text "BL1 has not been tagged yet" (the tag exists; approval is withheld). Fix the registered paths flagged in CWS-BLR-001 §3.2 / AUD-009 (DOC-001 `.md`, REQ-001 `docs/requirements/CWS-REQ-001_SRS.md`, REL-001 `BL1-BASELINE-RECORD.md`, DES-001 `modal_mockup.png` vs `workspace_mockup.png`). Add rows for CWS-CIR-001 itself, `docs/audit/`, `security-reports/`, `.github/workflows/`, `scripts/` — or exclude them explicitly in §1.3. Record the tag inventory | 26 Dec |
| 5 | **Change log and CR forms.** `CHANGE-LOG.md` is dated 21 Dec, still shows PR #9 as "open", decisions as "Pending CCB evidence", and has no entry for PR #11, #12, #13 or #14. The three CR forms also say "Pending CCB confirmation" | Update to 25 Dec: record the 21 Dec CCB decisions from CWS-CCB-001 (CR-001 Approved with conditions; CR-002 Approved with conditions / rework; CR-003 Approved, partial). Add: PR #9 merged `feb8e51` 24 Dec 20:27 EAT (0 approvals); reviewer defects found 25 Dec (AUD-004) → CR-001 remains open; PR #14 `bb5c5f9` open, awaiting review; CR-002 still open — slug not implemented (AUD-003); CR-003 partial — workspace-service 13/13 tests verified, auth tests required; PR #11 merged `6bce712` (gateway change — link to a CR or record as configuration change); PR #12 merged `2b08c2d`; PR #13 open (preliminary audit, HOLD); PR #14 open | 26 Dec |
| 6 | **Source Map.** `/src/SOURCE_MAP.md` (DOC-006) still does not exist | Create and merge it, or record a CCB de-scope and amend the register (F-03) | 26 Dec |
| 7 | **Release documents.** Fikir's `docs/releases/RELEASE-REGISTER.md`, `v1.0-RELEASE-NOTES.md`, `v1.1-RELEASE-NOTES.md` exist only on unmerged branch `feature/srs-cws-req-001` (`90d4287`, 24 Dec 13:33 EAT), under `docs/releases/` not the registered `/releases/`. They define v1.0 = `f026484` (PR #2) and v1.1 = `492f5f4` (PR #3) and link GitHub Releases URLs that do not exist | Do not merge them as they stand. Fikir to rebase onto `main` and rewrite against the approved release commits and the registered `/releases/` path once the gates are met. Record the conflict in the change log | 27 Dec |
| 8 | **SCMP cross-reference.** SCMP §5.2 assigns the change log to `CWS-DOC-003`; the revised register assigns `CWS-DOC-004` (F-16; AUD-007) | Issue SCMP v1.2 (or align the register) and reference the 21 Dec CCB decisions | 27 Dec |
| 9 | **Team Lead records not yet registered.** CWS-CCB-001, CWS-BLR-001, CWS-BLR-002, CWS-RRC-001, CWS-AUD-001 and this record (CWS-COORD-001) have no register row | Add rows / map them to DOC-004, DOC-005, DOC-007, REL-001..004 when they are committed into the repository | 27 Dec |

### 6.2 Evidence to send back

Commit SHA(s) on `main`, the updated `BL1-BASELINE-RECORD.md` and `BL2-BASELINE-RECORD.md`, the committed register, and the change-log diff. Target: **26 December 2026, 18:00 EAT** for items 1–6 and 8; item 7 with Fikir by 27 Dec.

## 7. Actions tracker

| Ref | Action | Owner | Due (EAT) | Closure evidence |
|---|---|---|---|---|
| A-01 | Reply to Ekram Tofik confirming the verified claim and next steps | Halid | 25 Dec | **Done 25 Dec** — comment posted on PR #14 at 16:11:30 EAT: https://github.com/itsfornothing/Colab_Workspace/pull/14#issuecomment-8067152189 (text and Sent log in `coordination/2026-12-25_Coordination_Messages.md` §6) |
| A-02 | Review PR #14 against the three CR-001 defects; reproduce the 13 Jest tests and full `npm test`; post verdict; verify after merge | Eyuel | 26 Dec | Approving review on PR #14 + test log |
| A-03 | Confirm Vercel status; link PR #14 to CR-001; keep PR #14 open and scoped to the 2 files | Ekram Tofik | 25 Dec | PR comment |
| A-04 | CR-002 unique-slug implementation + migration assessment + tests on `fix/*` PR | Ekram Jemal | 27 Dec | PR link, CI green |
| A-05 | Security remediation PR: Django 5.2.20 + DRF 3.18.2 + msgpack 1.2.3 (six services), PyJWT 2.14.0 (`user_service`), psycopg[binary] ≥ 3.2.10 (six services), gateway base refresh | Ekram Jemal | 27 Dec | PR with 7 Trivy jobs + Dependency audit green + 6 test jobs green |
| A-06 | Gateway `/auth` Host 500 fix (AUD-015) and workspace Dockerfile build reliability (AUD-016) | Ekram Jemal | 27 Dec | PR + gateway re-test |
| A-07 | Record baseline status: BL1/BL2 decisions, tag inventory + CCB disposition, commit revised CI Register, fix paths, update change log/CR forms, Source Map or de-scope, SCMP cross-ref, register Team Lead records | Firaol | 26–27 Dec | Commit SHAs on `main` |
| A-08 | CCB Session No. 2 (26 Dec, 19:00 EAT): security decision F-14 (Paper 1), misplaced-tag disposition (Paper 3), BL1 disposition (Paper 2), CR status confirmation and CR-004 motion (Paper 4), retrospective review notes for PRs #3–#5 and #9–#12 (Paper 5), release/gate status (Paper 6), branch-protection/CI consequence (Paper 7). **Branch protection on `main` enabled 25 Dec 2026, 15:44 EAT** — six Django CI checks required (strict), 1 approving review, conversation resolution, force-push/deletion blocked, admins enforced | Halid (CCB) | 26 Dec | **Partly done** — branch protection enabled 25 Dec; Session convened for 26 Dec: CWS-CCB-002 filed in PR #16 and notice posted in GitHub issue #15 (follow-up comment 8067160846); one-off Chair reminder scheduled for 26 Dec 19:00 EAT (`aut_2ad532abd001un6qktwP7SFW7b`); minute template (CWS-CCB-002 §5) to be completed and signed only at the session |
| A-09 | Vite boot blocker fix (AUD-014 / F-20): `src/App.js` vs `App.jsx`, JSX in `useAuth.js` → `.jsx`, Vite port 5173, `VITE_API_URL` via gateway | Ekram Tofik | 27 Dec | PR + live `/login` screenshot |
| A-10 | Rewrite release notes / release register for the approved commits at the registered `/releases/` path | Fikir | 27–28 Dec | Files on `main` after gate |
| A-11 | Auth tests for `user_service` (CR-003 E1); final PCA/FCA and `CWS-DOC-007` at `docs/audit/`; close AUD findings | Eyuel | 28 Dec | Test log; final audit report; PR #13 updated / merged |
| A-12 | Checkpoint: verify closures and update this record / CWS-AUD-001 | Halid | 27 Dec 18:00 | Updated records |
| A-13 | BL2 Gate Review No. 2 (re-issue CWS-BLR-002) | Halid | 29 Dec (target) | Signed re-review |
| A-14 | Adapt the `trivy-report` job (`Commit scan report`, `.github/workflows/sast.yml`) to branch protection: open a PR for `security-reports/trivy.txt` (e.g. `peter-evans/create-pull-request`) or upload the report as an artifact, instead of `git push` to `main`; no bypass or exemption | Halid with Ekram Jemal, Firaol | 27 Dec (before next merge to `main`) | Workflow PR merged; report job succeeds on the next push to `main` |

## 8. Summary of the reply to Ekram Tofik

- The audit of the PR #14 checks is **confirmed**: the 8 failures (7 Trivy image scans + Dependency audit) are the same 8 that fail on `main` `2b08c2d`; PR #14 changes only 2 frontend files; the Django CI test jobs all pass on both; no check was bypassed. Thank you for not bypassing them.
- PR #14 stays **open** for Eyuel's review (requested). CR-001 stays open until the review and test reproduction close the three defects.
- Two small follow-ups for you: confirm the Vercel status in the PR UI (the API shows no Vercel check or status yet), and link PR #14 to CR-001 in the PR description.
- Separately, the Vite boot blocker (`App.js` shadowing `App.jsx`, JSX in `useAuth.js`, port/`VITE_API_URL`) is a critical release blocker (AUD-014) and is assigned to you as A-09, target 27 Dec. It is needed for the live login / workspace list / create demonstration.
- Ekram Jemal has been tasked with the backend/infrastructure remediation (7 Trivy image scans + pip-audit + gateway `/auth` + slug work); Firaol has been tasked with recording the baseline status and the tag disposition.

## 9. Sign-off

| Role | Name | Signature | Date |
|---|---|---|---|
| Team Lead / Project Manager, CCB Chair | Halid Mohammed | | 25 Dec 2026 |
| Distribution | Ekram Tofik; Ekram Jemal; Firaol Tsegaye; Eyuel G/Selassie; Fikir Mekonen | | |

*Evidence captured on 25 December 2026 from `itsfornothing/Colab_Workspace` (`main` = `2b08c2d`; PR #14 head `bb5c5f9`; PR #13 head `c107c84`). GitHub API timestamps (UTC) are converted to EAT (UTC+3).*

## Appendix A — Evidence capture (25 December 2026)

| Check | Method | Observed result |
|---|---|---|
| `main` head | `git log origin/main`; GitHub API | `2b08c2d82d225c5a8a1d27457e035ff4bd243f45`, 24 Dec 2026 20:46:04 EAT (merge PR #12) |
| PR #14 head and scope | `git log origin/main..origin/fix/cr-001-workspace-picker-validation`; `git diff --stat` | 1 commit `bb5c5f9`; 2 files +408/−64 (`WorkspacePickerPage.jsx` +98/−64; `__tests__/WorkspacePickerPage.test.jsx` +310) |
| PR #14 metadata | GitHub API `/pulls/14`, `/pulls/14/reviews`, `/issues/14/comments`, `/pulls/14/requested_reviewers` | open, non-draft, `mergeable_state: unstable`; 0 reviews, 0 comments; requested reviewer `Eyuel763` |
| PR #14 checks | GitHub API `/commits/bb5c5f9/check-runs` | 23 runs: 14 success, 1 skipped (`Commit scan report`), 8 failure (Dependency audit + 7 Trivy image scans); 6 `test (...)` success |
| `main` checks | GitHub API `/commits/2b08c2d/check-runs` | 19 runs: 11 success, 8 failure (same 8) |
| Vercel | GitHub API commit statuses and deployments for `bb5c5f9` | 0 statuses, 0 deployments (not exposed) |
| Trivy report | `git show origin/main:security-reports/trivy.txt` (repo at `a088fc3`) | 52 findings: 45 HIGH, 7 CRITICAL; per image and per package as in Section 5.1 |
| Trivy workflow | `.github/workflows/sast.yml` | severity CRITICAL,HIGH; `ignore-unfixed: true`; `exit-code: 1`; `Commit scan report` runs only on push to `main` |
| pip-audit pins | `grep psycopg services/*/requirements.txt` | `psycopg[binary]==3.2.3` in all six services; Dockerfiles `FROM python:3.13-slim` |
| psycopg-binary wheels | PyPI JSON API, release files | 3.2.3: 0 cp314 wheels (11 cp313); first 3.2.x with cp314 = 3.2.10; 3.2.13 and 3.3.x ship cp314 wheels |
| Fixed versions on PyPI | PyPI JSON API | Django 5.2.20 (latest 5.2.x), djangorestframework 3.18.2, msgpack 1.2.3, PyJWT 2.14.0 exist |
| Tags | `git for-each-ref refs/tags`; `git cat-file -t` | `BL1` annotated → `f63ef27`; `BL2` lightweight → `492f5f4`; `v1.1` lightweight → `492f5f4`; `v1.0` lightweight → `f026484` |
| Releases | GitHub API `/releases` | 0 |
| Branch protection | GitHub API `/branches/main` (15:20–15:30 EAT) and `/branches/main/protection` (15:48 EAT / 12:48 UTC); request log on file with the Team Lead | `protected: false` at the first capture; **enabled 25 Dec 2026, 15:44 EAT (12:44 UTC)**: required checks strict — `test (chat_service)`, `test (collaboration_service)`, `test (media_service)`, `test (notification_service)`, `test (user_service)`, `test (workspace_service)`; 1 approving review, dismiss stale reviews; conversation resolution; allow force pushes `false`; allow deletions `false`; `enforce_admins: true`; no bypass list; `restrictions: null`. Consequence: `trivy-report` direct push will be rejected (A-14) |
| PR #9 and #10 reviewer comments | GitHub API `/issues/9/comments`, `/issues/10/comments` | 25 Dec 2026 10:53 and 10:57 EAT (contents in Section 2.2 and 4) |
| PR #13 | GitHub API `/pulls/13`; branch `docs/d7-configuration-audit` | open, head `c107c84`, 5 files (+285), 0 reviews; preliminary audit conclusion HOLD; AUD-001..AUD-016 |
| Release branch | `git log origin/main..origin/feature/srs-cws-req-001` | `90d4287` (24 Dec 13:33 EAT); `docs/releases/RELEASE-REGISTER.md`, `v1.0-RELEASE-NOTES.md`, `v1.1-RELEASE-NOTES.md` |
| Repository register copy | `git show origin/main:docs/CWS-CIR-001_v1.0.docx` (text extraction) | 20 CI IDs: CWS-WEB-001..004, CWS-DAT-001/002, CWS-DOC-001..003, CWS-REL-001/002, CWS-CFG-001/002, …; no DOC-004..008, SRC-003..008, REL-003/004 |
| Change log | `git show origin/main:docs/change_control/CHANGE-LOG.md` | last updated 21 Dec 2026; PR #9 marked open; decisions "Pending CCB evidence" |
| Branch protection (actuation) | GitHub API `PUT /branches/main/protection` (25 Dec 12:44 UTC / 15:44 EAT), payload and response on file with the Team Lead; `GET` re-capture 12:48 UTC | enabled: 6 required contexts strict, 1 approving review (dismiss stale), conversation resolution, force pushes/deletions blocked, admins enforced, no bypass list, `restrictions: null`; bypass-allowance attempt rejected HTTP 422 on a personal repository |
| Records PR | GitHub API `POST /pulls` (25 Dec 13:05:47 UTC / 16:05:47 EAT); `POST /pulls/16/requested_reviewers`; follow-up pushes | **PR #16** open, base `main`; docs-only, 7 files (~+1,670, no deletions), 0 reviews; `mergeable_state: blocked` (awaiting review); requested reviewers `fira195`, `Eyuel763`. Commits: `6b2b9ed` (records), `d983b1b` (filing references, comment links), and a final follow-up correcting the PR reference itself |
| Coordination comments | GitHub API `POST /issues/{14,11,12,13,5}/comments` (25 Dec 13:11:30–13:11:51 UTC) | comment IDs 8067152189 (PR #14), 8067153617 (PR #11), 8067155727 (PR #12), 8067157799 (PR #13), 8067159207 (PR #5); text identical to `coordination/2026-12-25_Coordination_Messages.md` §1–§5 with header and CWS-COORD-001/PR #16 link |
| CCB Session No. 2 notice | GitHub API `POST /issues` (25 Dec 12:59:36 UTC / 15:59:36 EAT); follow-up comment 13:11:56 UTC | issue **#15** (label `documentation`, open); follow-up comment 8067160846 with PR #16 and the five comment URLs (16:11:56 EAT); one-off automation `aut_2ad532abd001un6qktwP7SFW7b` next due 26 Dec 2026 19:00 EAT |
