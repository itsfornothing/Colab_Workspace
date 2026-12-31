# CWS-COORD-001 — PR #14 Verification and Baseline Coordination Record

| Document control | |
|---|---|
| **Document title** | PR #14 Check Verification, Response to the Frontend Developer, and Coordination of the Backend/Infrastructure Findings and the Baseline Status Recording |
| **Document ID / version** | CWS-COORD-001, version 1.0 |
| **Deliverable** | Team Lead coordination record (cross-cutting: D4 Change Control, D5 Baseline Management, D6 Release Management, D7 Audit follow-up) |
| **Prepared by** | Halid Mohammed (0616/15), Team Lead / Project Manager, Chair of the Change Control Board |
| **Date of record** | 25 December 2026 |
| **Checkpoint update** | 27 December 2026, 18:00 EAT (A-12) — statuses of A-02..A-14 and the related findings updated from GitHub evidence captured 27 December 2026, 15:00–15:30 UTC (18:00–18:30 EAT); see Section 7 and Section 10 |
| **Input** | Ekram Tofik's report of 25 December 2026 on PR #14 (`fix/cr-001-workspace-picker-validation`), including the request to coordinate with Ekram Jemal (backend/infrastructure findings) and Firaol Tsegaye (recording the baseline status) |
| **Repository snapshot** | **25 Dec 2026:** `main` = `2b08c2d82d225c5a8a1d27457e035ff4bd243f45` (24 Dec 2026, 20:46 EAT); PR #13 head `c107c84`; PR #14 head `bb5c5f9`; branch protection enabled and re-captured 15:44–15:48 EAT (12:44–12:48 UTC). **27 Dec 2026 checkpoint:** `main` unchanged at `2b08c2d`; PR #13 `c107c84` (open, 0 reviews); PR #14 `bb5c5f9` (open, 1 APPROVED review, not merged); PR #16 `324b715` (open, 1 APPROVED review, not merged); PR #17 `3213194` (open, 0 reviews); PR #18 `3b87f32` (open, 0 reviews, 22 checks success + 1 skipped); PR #19 `1c384c4` (open, 0 reviews); tags `BL1`, `BL2`, `v1.0`, `v1.1` unchanged; Releases 0; branch protection unchanged |
| **Distribution** | Ekram Tofik (reply); Ekram Jemal; Firaol Tsegaye; Eyuel G/Selassie; Fikir Mekonen; CCB file |
| **Status** | PR #14 claim **verified and accepted**; PR #14 **formally approved by Eyuel763 on 26 Dec 18:40:47 EAT** (review 6515487652; 3 AUD-004 defects verified resolved; 13 picker tests / 16 suites / 332 tests reproduced), **not merged**; PR #16 formally approved by Eyuel763 on 26 Dec 18:41:55 EAT (review 6515494821), not merged. **Checkpoint 27 Dec 18:00 EAT: 0 of 3 CRs closed; no CCB Session No. 2 decisions (quorum not met); security/slug/gateway fixes opened in PR #18 with all 8 previously failing checks green (unreviewed, unmerged); Vite fix opened in PR #19 (unreviewed, unmerged); A-14 PR #17 still open; CM baseline actions (A-07) and auth tests/final audit (A-11) have no new evidence.** Detailed status in Section 7 and Section 10 |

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

| Ref | Action | Owner | Due (EAT) | Closure evidence (status at 27 Dec 2026, 18:00 EAT) |
|---|---|---|---|---|
| A-01 | Reply to Ekram Tofik confirming the verified claim and next steps | Halid | 25 Dec | **Done 25 Dec** — comment posted on PR #14 at 16:11:30 EAT: https://github.com/itsfornothing/Colab_Workspace/pull/14#issuecomment-8067152189 (text and Sent log in `coordination/2026-12-25_Coordination_Messages.md` §6) |
| A-02 | Review PR #14 against the three CR-001 defects; reproduce the 13 Jest tests and full `npm test`; post verdict; verify after merge | Eyuel | 26 Dec | **Partially done** — formal APPROVED review 6515487652 on PR #14, 26 Dec 18:40:47 EAT (https://github.com/itsfornothing/Colab_Workspace/pull/14#pullrequestreview-6515487652): all 3 AUD-004 defects verified resolved; 13 new tests and 16/16 suites, 332/332 tests reproduced on `bb5c5f9`. **Missing:** PR #14 is not merged (open, `mergeable_state: unstable`); post-merge verification pending. CR-001 remains OPEN |
| A-03 | Confirm Vercel status; link PR #14 to CR-001; keep PR #14 open and scoped to the 2 files | Ekram Tofik | 25 Dec | **Partially done (overdue)** — PR #14 title/body reference CR-001 and the scope remains 2 files (+408/−64); PR #14 is open. **Missing:** no Vercel status is recorded (0 commit statuses, 0 deployments; combined status has no contexts; no author comment) |
| A-04 | CR-002 unique-slug implementation + migration assessment + tests on `fix/*` PR | Ekram Jemal | 27 Dec | **Partially done** — PR #18 `fix/ekram-jemal-a04-a05-a06` open (26 Dec 23:08:30 EAT; head `3b87f32`, 11 files +74/−28, 0 reviews, `blocked`; https://github.com/itsfornothing/Colab_Workspace/pull/18): commit `4a792fd` adds `_generate_unique_slug()` (slugify, `-2`/`-3` collision suffix, max-length handling), fallback `workspace`, and 2 new tests (workspace-service tests 15; `test (workspace_service)` success). **Missing:** PR #18 description is a stale copy of PR #9's frontend text (not linked to CR-002); no migration/backfill assessment evidenced; unreviewed and unmerged |
| A-05 | Security remediation PR: Django 5.2.20 + DRF 3.18.2 + msgpack 1.2.3 (six services), PyJWT 2.14.0 (`user_service`), psycopg[binary] ≥ 3.2.10 (six services), gateway base refresh | Ekram Jemal | 27 Dec | **Partially done** — PR #18 head `3b87f32` (commits `166dffd`, `3b87f32`) updates all six `requirements.txt` (Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, psycopg[binary] 3.2.13; **PyJWT 2.15.0** rather than 2.14.0) and adds `apk upgrade --no-cache` to `gateway/DockerFile`. On PR #18: **Dependency audit and all 7 `Trivy image scan (...)` jobs success**, all 6 `test (...)` jobs success (22 success, 1 skipped `Commit scan report`). **Missing:** PR #18 unreviewed/unmerged; no CR-004 form or change record raised; no reviewed decision on PyJWT 2.15.0 / scope; no refreshed tracked `security-reports/trivy.txt`; only PR-level evidence |
| A-06 | Gateway `/auth` Host 500 fix (AUD-015) and workspace Dockerfile build reliability (AUD-016) | Ekram Jemal | 27 Dec | **Partially done** — PR #18 commit `2dba86f`: `proxy_set_header Host $http_host;` added in `gateway/conf.d/api.conf`; both `apt-get upgrade` steps removed from `services/workspace_service/Dockerfile`; `Trivy image scan (workspace_service)` and `(gateway)` success on PR #18 (images build). **Missing:** no gateway functional re-test or E2E evidence; PR unreviewed/unmerged |
| A-07 | Record baseline status: BL1/BL2 decisions, tag inventory + CCB disposition, commit revised CI Register, fix paths, update change log/CR forms, Source Map or de-scope, SCMP cross-ref, register Team Lead records | Firaol | 26–27 Dec | **Open — no evidence (overdue)** — `main` unchanged at `2b08c2d`; no branch/PR/comment from fira195 after 25 Dec; `CHANGE-LOG.md` still last updated 21 Dec 2026 (PR #9 "open", decisions "Pending CCB evidence", no PR #11–#14/#18/#19 entries, no CR-004); `docs/CWS-CIR-001_v1.0.docx` unchanged (earlier register); `/src/SOURCE_MAP.md` absent; BL1/BL2 records and SCMP cross-reference unchanged; no register rows for the Team Lead records |
| A-08 | CCB Session No. 2 (26 Dec, 19:00 EAT): security decision F-14 (Paper 1), misplaced-tag disposition (Paper 3), BL1 disposition (Paper 2), CR status confirmation and CR-004 motion (Paper 4), retrospective review notes for PRs #3–#5 and #9–#12 (Paper 5), release/gate status (Paper 6), branch-protection/CI consequence (Paper 7). **Branch protection on `main` enabled 25 Dec 2026, 15:44 EAT** — six Django CI checks required (strict), 1 approving review, conversation resolution, force-push/deletion blocked, admins enforced | Halid (CCB) | 26 Dec | **Partially done** — branch protection remains enabled (re-read 27 Dec, unchanged); session called for 26 Dec 19:00 EAT; written positions received only from Eyuel763 (18:45:52 EAT, comment 8096932540) and EkramJemalH (23:28:16 EAT, comment 8102542743), both after the 18:00 EAT deadline; **no position from CM fira195, frontend owner EkramTofik or copy beserk678**; **quorum NOT met; no motion/seconder/vote; no decisions; Papers 1–7 deferred / not minuted; minute recorded 27 Dec in CWS-CCB-002 §2/§5; summary posted on issue #15 as comment 8123767813 (27 Dec 18:26:12 EAT); this update, records PR #20**. **Missing:** CM written position; Chair decision on reconvening/resuming; signed/recorded decisions |
| A-09 | Vite boot blocker fix (AUD-014 / F-20): `src/App.js` vs `App.jsx`, JSX in `useAuth.js` → `.jsx`, Vite port 5173, `VITE_API_URL` via gateway | Ekram Tofik | 27 Dec | **Partially done** — PR #19 `fix/aud-014-vite-startup` open (27 Dec 13:54:42 EAT; head `1c384c4`, 4 files +5/−5, 0 reviews, `blocked`; https://github.com/itsfornothing/Colab_Workspace/pull/19): `main.jsx` imports `./App.jsx`; `useAuth.js` renamed `useAuth.jsx`; Vite port 5173; `start-project.ps1` uses `VITE_API_URL=http://localhost` and gateway ports 80/443. Author reports `npm run build` PASS, dev server ready on 5173 with `/` and `/login` HTTP 200, `npm test` 15 suites/319 tests PASS on 1c384c4. **Missing:** PR unreviewed/unmerged; no live gateway/backend E2E or screenshots (author notes Docker daemon not running; obsolete `App.js` left in place); no CI frontend build check; 8 pre-existing failing SAST checks remain on the PR |
| A-10 | Rewrite release notes / release register for the approved commits at the registered `/releases/` path | Fikir | 27–28 Dec | **Open — no evidence** — `/releases/` absent on `main`; release documents remain only on `feature/srs-cws-req-001` (`90d4287`, under `docs/releases/`, defining v1.0 = `f026484`, v1.1 = `492f5f4`); no new branch/PR/comment from beserk678 |
| A-11 | Auth tests for `user_service` (CR-003 E1); final PCA/FCA and `CWS-DOC-007` at `docs/audit/`; close AUD findings | Eyuel | 28 Dec | **Open — no evidence yet** — `services/user_service/accounts/tests.py` and `app/tests.py` remain 3-line placeholders (0 tests) on `main`; PR #13 unchanged (`c107c84`, open, 0 reviews, 1 comment; draft report still headed CWS-AUD-001); no `docs/audit/` on `main`; no final CWS-DOC-007 |
| A-12 | Checkpoint: verify closures and update this record / CWS-AUD-001 | Halid | 27 Dec 18:00 | **Done 27 Dec 2026, 18:00 EAT** — evidence capture 15:00–15:30 UTC (18:00–18:30 EAT); A-02..A-14 assessed in Section 10 and Appendix B; CWS-AUD-001 Addendum 2; issue #15 checkpoint comment 8123777304 (27 Dec 18:26:41 EAT; https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8123777304); records PR #20 from `main` |
| A-13 | BL2 Gate Review No. 2 (re-issue CWS-BLR-002) | Halid | 29 Dec (target) | **Scheduled — not yet due** — automation `aut_2b1a2b3ca002jRbS2H4lw6xQ5P` active, due 29 Dec 2026, 19:00 EAT; Gate Review No. 2 has not been held; BL2 remains not approved (0/10 met, G5 partial) |
| A-14 | Adapt the `trivy-report` job (`Commit scan report`, `.github/workflows/sast.yml`) to branch protection: open a PR for `security-reports/trivy.txt` (e.g. `peter-evans/create-pull-request`) or upload the report as an artifact, instead of `git push` to `main`; no bypass or exemption | Halid with Ekram Jemal, Firaol | 27 Dec (before next merge to `main`) | **Partially done** — PR #17 `fix/a-14-trivy-report-artifact` open since 26 Dec 12:14:45 EAT (head `3213194`, `.github/workflows/sast.yml` only, 1 file +18/−14, 0 reviews, `blocked`; requested reviewers fira195, Eyuel763, EkramJemalH; https://github.com/itsfornothing/Colab_Workspace/pull/17): `Publish scan report` job has no checkout/commit/push; uploads artifact `trivy-scan-report` (90 days) + job summary; `contents: write` removed. **Missing:** unreviewed/unmerged; `Publish scan report` is skipped on PRs by design; no push to `main` since 25 Dec (latest SAST push run on `main` is 24 Dec 20:46 EAT, run 51637341047, old `Commit scan report` job); no `trivy-scan-report` artifact exists yet. **Merge PR #17 before any other PR to `main`** |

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

## 10. Checkpoint — 27 December 2026, 18:00 EAT (A-12)

**Basis.** Live GitHub API and git capture on 27 December 2026, 15:00–15:30 UTC (18:00–18:30 EAT). Every state and count below was re-fetched at the checkpoint; it is not carried forward from the 25–26 December captures. Posted on GitHub issue #15 as comment **8123777304** (27 December 2026, 18:26:41 EAT; https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8123777304); the CCB Session No. 2 minute summary is issue #15 comment **8123767813** (18:26:12 EAT; https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8123767813).

### 10.1 Repository and open pull requests at the checkpoint

`main` = `2b08c2d82d225c5a8a1d27457e035ff4bd243f45` (24 December 2026, 20:46 EAT) — **unchanged; no pull request has been merged since 24 December**. Tags unchanged (`BL1` annotated → `f63ef27`; `BL2` and `v1.1` lightweight → `492f5f4`; `v1.0` lightweight → `f026484`); GitHub Releases 0; deployments 0; branch protection on `main` re-read and unchanged (six `test (...)` contexts strict, 1 approving review, conversation resolution, force pushes/deletions blocked, `enforce_admins: true`, no bypass list). The latest SAST push run on `main` is still 51637341047 (24 December 2026, 20:46 EAT); no `trivy-scan-report` artifact exists; tracked `security-reports/trivy.txt` is still at `a088fc3` (52 findings: 45 HIGH, 7 CRITICAL).

| PR | Author | Head | Files | Reviews | Check runs (27 Dec) | State / note |
|---|---|---|---|---|---|---|
| #13 | Eyuel763 | `c107c84` | 5 files +285 | 0 reviews; 1 comment (Chair, 25 Dec) | 14 success / 8 failure / 1 skipped | `blocked` — preliminary PCA/FCA, conclusion **HOLD**; unchanged since 25 Dec |
| #14 | EkramTofik | `bb5c5f9` | 2 files +408/−64 | **1 APPROVED** — Eyuel763, 26 Dec 18:40:47 EAT, review 6515487652 | 14 success / 8 failure / 1 skipped | `unstable` — approved, **not merged** |
| #16 | itsfornothing | `324b715` | 7 files +1,667 | **1 APPROVED** — Eyuel763, 26 Dec 18:41:55 EAT, review 6515494821 | 14 success / 8 failure / 1 skipped | `unstable` — approved, **not merged** |
| #17 | itsfornothing | `3213194` | 1 file +18/−14 | 0 reviews; requested fira195, Eyuel763, EkramJemalH | 14 success / 8 failure / 1 skipped (`Publish scan report` skipped on PR) | `blocked` — A-14 workflow fix |
| #18 | EkramJemalH | `3b87f32` | 11 files +74/−28 | 0 reviews; no requested reviewers | **22 success / 0 failure / 1 skipped** (`Commit scan report`) | `blocked` — A-04/A-05/A-06; PR description is a stale copy of PR #9's frontend text |
| #19 | EkramTofik | `1c384c4` | 4 files +5/−5 | 0 reviews; no requested reviewers | 14 success / 8 failure / 1 skipped | `blocked` — A-09 Vite startup fix |

The 8 failures on PRs #13, #14, #16, #17 and #19 are the same pre-existing `Dependency audit` + 7 `Trivy image scan (...)` checks that fail on `main` `2b08c2d` (19 runs: 11 success, 8 failure). PR #18 is the first PR on which all 8 pass (PR-level evidence only; `main` still fails them).

### 10.2 Action status at the checkpoint

| Ref | Action | Owner | Status at 27 Dec 2026, 18:00 EAT | Remaining closure evidence |
|---|---|---|---|---|
| A-01 | Reply to Ekram Tofik | Halid | **Done 25 Dec** — PR #14 comment 8067152189 | — |
| A-02 | PR #14 review and test reproduction; verify after merge | Eyuel | **Partial** — formal APPROVED review 6515487652 (26 Dec 18:40:47 EAT); 13 new tests and 16/16 suites, 332/332 tests reproduced; PR #14 not merged | Merge by a non-author; post-merge verification; CR-001 closure |
| A-03 | Vercel status; CR-001 link; keep PR #14 scoped | Ekram Tofik | **Partial / overdue** — PR #14 open, scoped and linked to CR-001; no Vercel status recorded (0 commit statuses, 0 deployments) | Vercel status confirmed in the PR or a PR comment |
| A-04 | CR-002 unique slugs + migration assessment + tests | Ekram Jemal | **Partial** — PR #18 (`4a792fd`): `_generate_unique_slug()` (slugify, `-2`/`-3` collision suffix, max-length handling), fallback `workspace`, 2 new tests (workspace-service 15; `test (workspace_service)` success); PR body stale and not linked to CR-002 | Correct PR #18 description and link CR-002; migration/backfill assessment; review; merge |
| A-05 | Security remediation PR (Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, PyJWT, psycopg ≥ 3.2.10, gateway base) | Ekram Jemal | **Partial** — PR #18 (`166dffd`, `3b87f32`): six services on Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, psycopg[binary] 3.2.13; `user_service` **PyJWT 2.15.0** (not 2.14.0); gateway `apk upgrade --no-cache`; Dependency audit + 7 Trivy green on PR #18 | Review and merge (after PR #17); CR-004 form; reviewed note on PyJWT 2.15.0; refreshed tracked `security-reports/trivy.txt`; green checks confirmed on `main` |
| A-06 | Gateway `/auth` Host 500 + workspace Dockerfile build reliability | Ekram Jemal | **Partial** — PR #18 (`2dba86f`): `proxy_set_header Host $http_host;` in `gateway/conf.d/api.conf`; both `apt-get upgrade` steps removed from `services/workspace_service/Dockerfile`; gateway and workspace_service images build (Trivy green) | Gateway functional re-test / live E2E; review; merge |
| A-07 | Record baseline status (BL1/BL2, tags, CI Register, change log/CR forms, Source Map, register rows) | Firaol | **Open — overdue** — no commit, branch, PR or comment from fira195 since 25 Dec; `main` unchanged; `CHANGE-LOG.md` still dated 21 Dec 2026; CI Register still the earlier `docs/CWS-CIR-001_v1.0.docx`; `/src/SOURCE_MAP.md` absent | All A-07 items as commit SHAs on `main` |
| A-08 | CCB Session No. 2 | Halid (CCB) | **Partly done — no quorum, no decisions** — positions only from Eyuel763 (comment 8096932540, 18:45:52 EAT) and EkramJemalH (comment 8102542743, 23:28:16 EAT), both late; no CM position; Papers 1–7 deferred / not minuted; minute recorded in CWS-CCB-002 §2/§5; minute summary posted as issue #15 comment 8123767813 (18:26:12 EAT) | CM written position on Papers 1–7; Chair decision on reconvening or closing a written vote |
| A-09 | Vite boot blocker fix (AUD-014 / F-20) | Ekram Tofik | **Partial** — PR #19 (`1c384c4`): `main.jsx` imports `./App.jsx`; `useAuth.js` renamed `useAuth.jsx`; Vite port 5173; `start-project.ps1` sets `VITE_API_URL=http://localhost` and gateway ports 80/443; author-reported `npm run build` PASS, dev server `/` and `/login` HTTP 200, `npm test` 15 suites / 319 tests PASS | Review; live login → workspace list → create through the gateway with screenshots (after PR #18 merges); merge |
| A-10 | Release notes / register at `/releases/` | Fikir | **Open** — `/releases/` absent on `main`; release documents remain only on `feature/srs-cws-req-001` (`90d4287`, under `docs/releases/`); no new activity from beserk678 | Rebased and rewritten documents merged at `/releases/` after the gates |
| A-11 | `user_service` auth tests (CR-003 E1); final PCA/FCA `CWS-DOC-007`; close findings | Eyuel | **Open** — `services/user_service/accounts/tests.py` and `app/tests.py` remain 3-line placeholders; PR #13 unchanged (`c107c84`, 0 reviews); no `docs/audit/` on `main`; no CWS-DOC-007 | Auth tests merged; updated PR #13 with final report CWS-DOC-007; closure re-audit |
| A-12 | Checkpoint; update records | Halid | **Done 27 Dec 2026, 18:00 EAT** — this section and Appendix B; CWS-AUD-001 Addendum 2; issue #15 comments 8123767813 and 8123777304; records PR #20 | — |
| A-13 | BL2 Gate Review No. 2 | Halid | **Scheduled — not yet due** — automation `aut_2b1a2b3ca002jRbS2H4lw6xQ5P` active for 29 Dec 2026, 19:00 EAT; Gate Review No. 2 not held; BL2 not approved (0/10 gates met, G5 partial) | Re-assess G1–G10 from live evidence on 29 Dec; re-issue CWS-BLR-002 only if met |
| A-14 | Adapt `trivy-report` job to branch protection (artifact, no bypass) | Halid with Ekram Jemal, Firaol | **Partial** — PR #17 open since 26 Dec 12:14:45 EAT (head `3213194`, 0 reviews, requested fira195, Eyuel763, EkramJemalH): `Publish scan report`, artifact `trivy-scan-report` (90 days) + job summary, no checkout/commit/push, `contents: write` removed; no push to `main` since 24 Dec | Review; merge **before any other PR to `main`**; confirm `Publish scan report` green and artifact present on the next `main` push |

**Totals at the checkpoint: 2 done (A-01, A-12) · 8 partial (A-02, A-03, A-04, A-05, A-06, A-08, A-09, A-14) · 3 open (A-07, A-10, A-11) · 1 scheduled (A-13).**

### 10.3 Events verified since 25 December 2026

- **26 Dec 18:40:47 EAT** — Eyuel763 submitted a formal **APPROVED** review on PR #14 (review 6515487652, commit `bb5c5f9`; all three AUD-004 defects verified, 13 new tests and 16/16 suites, 332/332 tests reproduced). **26 Dec 18:41:55 EAT** — formal **APPROVED** review on PR #16 (review 6515494821, commit `324b715`). Both PRs remain unmerged.
- **26 Dec 18:45:52 EAT** — Eyuel763 posted written positions on issue #15 (comment 8096932540), approving the Chair's proposed resolutions on Papers 1–7. **26 Dec 23:28:16 EAT** — EkramJemalH posted written positions on issue #15 (comment 8102542743), supporting Papers 1–7 subject to the documented conditions and verification and accepting A-04, A-05 and A-06. Both were posted after the 18:00 EAT deadline; no position was recorded from fira195 (CM), EkramTofik or beserk678. **Quorum not met; no decisions; minute recorded in CWS-CCB-002.**
- **26 Dec 23:08:30 EAT** — PR #18 opened by EkramJemalH (branch `fix/ekram-jemal-a04-a05-a06`, head `3b87f32`, 4 commits `166dffd`, `4a792fd`, `2dba86f`, `3b87f32`, 11 files +74/−28): A-05 dependency bumps and gateway base refresh, A-04 unique slug + 2 tests, A-06 gateway Host header and workspace Dockerfile. All 22 non-skipped check runs succeed on the PR.
- **27 Dec 13:54:42 EAT** — PR #19 opened by EkramTofik (branch `fix/aud-014-vite-startup`, head `1c384c4`, 4 files +5/−5): A-09 Vite startup fix.

### 10.4 What has not changed (verified absences)

- **0 of 3 CRs closed** (CR-001, CR-002, CR-003 all OPEN); no CR-004 form exists; `docs/change_control/CHANGE-LOG.md` on `main` is still dated 21 December 2026 (PR #9 "open", decisions "Pending CCB evidence", no entries for PR #11–#14, #18, #19).
- `docs/CWS-CIR-001_v1.0.docx` on `main` is still the earlier register; `/src/SOURCE_MAP.md`, `/releases/` and `docs/audit/` are absent on `main`.
- No retrospective review note has been posted on PRs #3–#5 or #9–#12: no issue comments on those PRs after 25 Dec 13:12 UTC, and their only reviews are `github-advanced-security[bot]` COMMENTED reviews on PR #9 and PR #10 (21 Dec).
- No Vercel status (0 commit statuses, 0 deployments on PR #14 `bb5c5f9`); PR #13 has 0 reviews and 1 comment.
- PR #18 has no requested reviewers and its description is still the PR #9 frontend text; PR #19 has no requested reviewers; PR #17 has 0 reviews.
- No SAST push run on `main` since 24 December; tracked `security-reports/trivy.txt` at `a088fc3` still reports 52 findings (45 HIGH, 7 CRITICAL).

### 10.5 Gate and release position at the checkpoint

| Item | Position at 27 Dec 2026, 18:00 EAT | Basis |
|---|---|---|
| CR-001 | **OPEN** — PR #14 formally approved, not merged; C1–C4/C-conditions open | PR #14 review 6515487652; no merge commit on `main` |
| CR-002 | **OPEN** — unique-slug fix only in open PR #18 (`4a792fd`); not linked to CR-002 | PR #18; no merge commit on `main` |
| CR-003 | **OPEN — partial** — workspace 15 tests on PR #18 branch (not merged); `user_service` auth tests still 0 | PR #18 branch; `user_service` test files on `main` |
| BL1 | **Approval withheld** — `BL1` (`f63ef27`) not moved; conditions C-01, C-02, C-03, C-05 open/partial; no CM recording | tags API; `main` files unchanged |
| BL2 | **Not approved** — 0 of 10 gates met (G5 partial); no Gate Review No. 2 yet | CWS-BLR-002; live evidence |
| Release v1.0 | **NOT READY** — R1.1–R1.7 open; fixes for F-20, F-21, F-14 exist only in open PRs #19 and #18 | CWS-RRC-001; PR #18/#19 |
| Release v1.1 | **BLOCKED by BL2** | CWS-BLR-002 |
| Audit findings | **30 findings: 0 closed, 12 partial, 3 addressed pending register commit, 15 open** | CWS-AUD-001 Addendum 2 (27 Dec 2026) |

### 10.6 Decisions and actions for the Team Lead (Halid)

1. **Review/merge PR #17 first (A-14)** — it has 0 reviews and blocks every other merge to `main`; ask Eyuel763, fira195 or EkramJemalH for the approving review. After merge, confirm `Publish scan report` green and the `trivy-scan-report` artifact on the next `main` push.
2. **Chase the Configuration Manager (Firaol)** — written position on Papers 1–7 is the only missing quorum element for CCB Session No. 2; A-07 baseline recording (BL1/BL2, tag inventory/disposition, revised CI Register, change log/CR forms, Source Map or de-scope, register rows) is overdue with no evidence. Decide whether to reconvene the session or set a written-vote closing date.
3. **PR #18 (A-04/A-05/A-06)** — ask Ekram Jemal to replace the stale PR #9 description, link CR-002 and the CR-004 motion, and request reviewers; arrange review (Eyuel763, EkramTofik, fira195); after PR #17 merges, merge PR #18, confirm the 8 SAST checks green on `main`, then have the refreshed `security-reports/trivy.txt` raised for review. A reviewed note is needed for PyJWT 2.15.0 (planned 2.14.0).
4. **PR #19 (A-09)** — arrange review; after PR #18 merges, run the live login → workspace list → create demonstration through the gateway, capture screenshots for `docs/audit/screenshots/`, then merge.
5. **PR #14 (A-02)** — formally approved; merge after PR #17 by a non-author and record post-merge verification. **PR #16 / records PR #20** — this updated 7-record set supersedes PR #16; decide whether to merge PR #20 and close PR #16 after PR #17 merges.
6. **Eyuel G/Selassie** — formal reviews for PR #17, #18, #19; retrospective review notes for PRs #3–#5 and #9–#12 (Paper 5); post-merge verification of PR #18; `user_service` auth tests and final `CWS-DOC-007` (A-11).
7. **Fikir Mekonen** — `/releases/` release documents rebased to `main` (A-10) and retrospective review of PR #12 with Eyuel.
8. **Gate Review No. 2 — 29 December 2026, 19:00 EAT** — on current evidence BL2 remains 0/10 (G5 partial) and v1.0/v1.1 remain not ready/blocked; the automation `aut_2b1a2b3ca002jRbS2H4lw6xQ5P` will re-assess from live evidence on 29 December.

### 10.7 Issue #15 comments posted at the checkpoint

| Comment | ID | Posted (EAT) | URL |
|---|---|---|---|
| CCB Session No. 2 — minute summary (recorded 27 December 2026) | 8123767813 | 27 Dec 2026, 18:26:12 | https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8123767813 |
| Checkpoint — 27 December 2026, 18:00 EAT (A-12) | 8123777304 | 27 Dec 2026, 18:26:41 | https://github.com/itsfornothing/Colab_Workspace/issues/15#issuecomment-8123777304 |

---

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

## Appendix B — Evidence capture (27 December 2026, 15:00–15:30 UTC / 18:00–18:30 EAT)

All items below were read live from `itsfornothing/Colab_Workspace` on 27 December 2026; the JSON captures are archived locally with the Team Lead (not committed to the repository).

| Check | Method | Observed result |
|---|---|---|
| `main` head | GitHub API `/branches/main`; `git log origin/main` | `2b08c2d82d225c5a8a1d27457e035ff4bd243f45`, 24 Dec 2026 20:46:04 EAT (merge of PR #12); no later commit |
| Remote branches | `git for-each-ref --sort=-committerdate refs/remotes/origin`; `/branches` | Newest commits: `fix/aud-014-vite-startup` `1c384c4` (27 Dec 13:54:09 EAT); `fix/ekram-jemal-a04-a05-a06` `3b87f32` (26 Dec 23:18:21 EAT); `fix/a-14-trivy-report-artifact` `3213194` (26 Dec 12:14:18 EAT); `docs/halid-d4-d7-records-25dec` `324b715` (25 Dec 16:17:04 EAT); `fix/cr-001-workspace-picker-validation` `bb5c5f9`; `docs/d7-configuration-audit` `c107c84`. No branch newer than 25 Dec authored by fira195, EkramTofik or beserk678 |
| Open pull requests | GitHub API `/pulls?state=open`, `/pulls/{13,14,16,17,18,19}` | 6 open PRs: #13 `c107c84` (0 reviews, `blocked`); #14 `bb5c5f9` (1 APPROVED, `unstable`); #16 `324b715` (1 APPROVED, `unstable`); #17 `3213194` (0 reviews, `blocked`, requested fira195/Eyuel763/EkramJemalH); #18 `3b87f32` (0 reviews, `blocked`, author EkramJemalH, 11 files +74/−28, 4 commits, no requested reviewers); #19 `1c384c4` (0 reviews, `blocked`, author EkramTofik, 4 files +5/−5, 1 commit, no requested reviewers). None merged |
| PR #14 review | `/pulls/14/reviews`; `/pulls/14/comments` | Review 6515487652: Eyuel763, APPROVED, 2026-12-26T15:40:47Z (18:40:47 EAT), commit `bb5c5f9`: all 3 AUD-004 fixes verified; `npm --prefix frontend/web test -- --watchAll=false` → 16/16 suites, 332/332 tests passed. 3 issue comments (8067152189, 8074264951, 8089491833); 0 review comments |
| PR #16 review | `/pulls/16/reviews`; `/pulls/16/comments` | Review 6515494821: Eyuel763, APPROVED, 2026-12-26T15:41:55Z (18:41:55 EAT), commit `324b715`: all 7 records verified against repository evidence; 2 non-blocking notes (CWS-DOC-007 ID, `/releases/`). 2 issue comments (8074302231, 8089491520) |
| Check runs | `/commits/{sha}/check-runs` for `bb5c5f9`, `324b715`, `3213194`, `3b87f32`, `1c384c4`, `c107c84`, `2b08c2d` | PR #13, #14, #16, #17, #19: 23 runs each = 14 success, 8 failure (`Dependency audit` + 7 `Trivy image scan (...)`), 1 skipped (PR #17: `Publish scan report`; others: `Commit scan report`). PR #18: 23 runs = **22 success, 1 skipped** (`Commit scan report`), 0 failure. `main` `2b08c2d`: 19 runs = 11 success, 8 failure (same 8) |
| PR #18 branch | `git log`/`git diff origin/main...origin/fix/ekram-jemal-a04-a05-a06` | Commits `166dffd` (dependency bumps), `4a792fd` (unique slug + tests), `2dba86f` (gateway Host header; Dockerfile `apt-get upgrade` removed from builder and runtime), `3b87f32` (PyJWT 2.15.0). Six `requirements.txt`: Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, psycopg[binary] 3.2.13; `user_service` PyJWT 2.15.0. `gateway/DockerFile` + `RUN apk upgrade --no-cache`. `gateway/conf.d/api.conf` `+proxy_set_header Host $http_host;`. `services/workspace_service/app/services.py` `_generate_unique_slug()` (max_length from model field; suffix `-2`, `-3`, …; fallback `workspace`). `app/tests.py` 15 `def test_` (2 new test methods + assertions in `test_create_workspace`). Total 11 files +74/−28 |
| PR #19 branch | `git log`/`git diff origin/main...origin/fix/aud-014-vite-startup` | Commit `1c384c4` (27 Dec 13:54:09 EAT): `frontend/web/src/main.jsx` → `./App.jsx`; `frontend/web/src/hooks/useAuth.js` renamed `useAuth.jsx` (0 content diff); `vite.config.js` port 5173; `start-project.ps1` `VITE_API_URL=http://localhost`, ports 80/443. 4 files +5/−5. Obsolete `src/App.js` still present. PR description reports `npm test` 15 suites/319 tests, `npm run build` PASS, dev server `/` and `/login` HTTP 200, Docker daemon not running (no live backend/gateway E2E) |
| Issue #15 comments | `/issues/15/comments`; `/issues/15/timeline` | Before posting: 4 comments — 8067160846 (itsfornothing, 25 Dec 16:11:56 EAT), 8089492150 (itsfornothing, 26 Dec 12:15:28 EAT), 8096932540 (Eyuel763, 26 Dec 18:45:52 EAT), 8102542743 (EkramJemalH, 26 Dec 23:28:16 EAT); 37 timeline events. Posted 27 Dec: 8123767813 (18:26:12 EAT, CCB minute summary) and 8123777304 (18:26:41 EAT, checkpoint). Issue open |
| All issue/PR comments since 25 Dec 13:12 UTC | GitHub API `/issues/comments?since=2026-12-25T13:12:00Z` | 7 comments before posting: 8074264951 (PR #14), 8074302231 (PR #16), 8089491520 (PR #16), 8089491833 (PR #14), 8089492150 (issue #15), 8096932540 (issue #15), 8102542743 (issue #15). None on PRs #3–#5 or #9–#12; none by fira195, EkramTofik or beserk678 |
| Retrospective-review PRs | `/pulls/{3,4,5,9,10,11,12}/reviews`; issue comments | PRs #3, #4, #5, #11, #12: 0 reviews. PR #9: 1 review — `github-advanced-security[bot]` COMMENTED (21 Dec 08:28:59 UTC). PR #10: 1 review — `github-advanced-security[bot]` COMMENTED (21 Dec 10:48:55 UTC). No human review note posted |
| PR #13 | `/pulls/13`, `/issues/13/comments`, `/pulls/13/reviews` | Open, head `c107c84`, 5 files +285, 0 reviews, 1 comment (Chair 8067157799, 25 Dec); preliminary PCA/FCA unchanged |
| Tags | `/tags`; `git ls-remote --tags` | `BL1` annotated → `f63ef27`; `BL2` lightweight → `492f5f4`; `v1.1` lightweight → `492f5f4`; `v1.0` lightweight → `f026484` — unchanged |
| Releases / deployments | `/releases`; `/deployments`; commit statuses for `bb5c5f9`, `3b87f32`, `1c384c4` | Releases 0; deployments 0; combined status `pending` with no statuses for each head (no Vercel status exposed) |
| Branch protection | `GET /branches/main/protection` (27 Dec) | Unchanged: strict required contexts `test (chat_service)`, `test (collaboration_service)`, `test (media_service)`, `test (notification_service)`, `test (user_service)`, `test (workspace_service)`; 1 approving review, dismiss stale; conversation resolution; force pushes and deletions blocked; `enforce_admins: true`; no bypass list |
| SAST workflow runs | `/actions/workflows/sast.yml/runs` | Latest push run on `main`: 51637341047, `2b08c2d`, created 2026-12-24T17:46:07Z (20:46:07 EAT), conclusion failure; its `Commit scan report` job succeeded (old workflow). No SAST push run on `main` since 24 Dec; no `trivy-scan-report` artifact |
| Repository files on `main` | `git show origin/main:...`; tree listing | `CHANGE-LOG.md` last updated 21 Dec 2026; no `CR-004`; no `/releases/`; no `docs/audit/`; no `/src/SOURCE_MAP.md`; `services/user_service/accounts/tests.py` and `app/tests.py` = 3-line placeholders; `security-reports/trivy.txt` still at `a088fc3` (52 findings: 45 HIGH, 7 CRITICAL); `docs/CWS-CIR-001_v1.0.docx` unchanged (earlier register) |

---

## 11. Addendum — Gate Review No. 2 and status at 31 December 2026 (A-13)

> Live capture 31 December 2026, 07:08–07:28 UTC (10:08–10:28 EAT) at `main` = `5c605e81cd93fe83d646d35320919f7fb6bf620a` (merge of PR #25, 07:18:59 UTC), after PR #24 (`04d19f9746c02c9c425197ff5684055541ee9746`, 06:22:53 UTC); closure update 07:31–07:36 UTC (minute, PR #13/#18 closed without merge, issue #15 administrative note); reopen update 07:41–07:42 UTC (PR #18 reopened, branch updated onto `main` to `a72e97adcd`, title/body corrected, reviewers requested, issue #15 update 8247893727). Local evidence archive: `evidence/2026-12-31_github/`. This section supersedes the 27 Dec checkpoint status; §7 and §10 are retained as history.

### 11.1 Events since the 27 December checkpoint

| Date (UTC) | Event | Result |
|---|---|---|
| 28 Dec 07:55–13:21 | PRs #14, #17, #20, #21, #23, #22 merged after branch updates / approvals (details in CWS-BLR-002 addendum §3; README §2.2) | `main` moved `2b08c2d` → `01bbef62`; PR #16 closed as superseded by #20 |
| 28 Dec 08:17 | `fira195` posted written positions on CCB Session No. 2 Papers 1–7 (issue #15 comment 8144005602) | Late written positions only; Session No. 2 minute stands (no quorum, no decisions) |
| 28 Dec 13:25 | Chair acknowledgement (issue #15 comment 8151744936) | Minute stands; no CR-004; Gate Review No. 2 is a readiness review |
| 28 Dec 18:46–19:01 | `Eyuel763` posted seven retrospective review notes: PRs #3 (8160669986), #4 (8160878855), #5 (8160915420), #9 (8160956239), #10 (8161000631), #11 (8161033090), and PR #12 (8161047618, posted on PR #11) | Late single-reviewer notes; defects/follow-ups recorded (AUD-004, AUD-005, AUD-010, AUD-012, AUD-014, AUD-015); two-reviewer requirement of Paper 5 not met |
| 31 Dec 06:22:53 | **PR #24 merged** `04d19f97` (author Eyuel763; approved by fira195 06:22:31 UTC, review 6571040122) | `user_service` auth/profile tests (3 files +479/−3; 18 test methods) on `main`; CR-003 E1 automated-test part satisfied |
| 31 Dec 07:16–07:18 | PR #25 branch updated onto `04d19f97` (`21e02e4` → `adaf3a06`); Halid approved `adaf3a06` (review 6571520067); **PR #25 merged** `5c605e81` at 07:18:59 UTC | Frontend gateway/auth routing, CRA cleanup, `.env` update, Vercel SPA rewrite, tests; 59 files +4117/−249; local Jest 36 passed / 2 skipped suites (442 passed / 9 skipped), build passed; 3 CodeQL/Semgrep threads resolved |
| 31 Dec 07:19 | PR #13/#18/#19 status comments posted (8247445965 / 8247446471 / 8247445544 + clarification 8247458109); PR #19 closed as superseded by #25 | PR #19 shows merged via ancestry (`1c384c4` in `main` via #25; no separate merge commit); open PRs now **2** (#13, #18), both `CHANGES_REQUESTED` |
| 31 Dec 07:23 | **CCB Session No. 3 notice** posted on issue #15 (comment 8247523982) — Papers 1–5, quorum rule, written positions requested, Chair's positions recorded | No member positions recorded at the time of this capture; no decisions |
| 31 Dec 07:24 | **Gate Review No. 2 — 29 December 2026** result posted on issue #15 (comment 8247547849; held 31 Dec) | **BL2 NOT APPROVED — 0/10 met (2 partial: G3, G5; 8 not met)**; BL1 withheld; v1.0 NOT READY; v1.1 BLOCKED |
| 31 Dec 07:31 | **CCB Session No. 3 minute** posted on issue #15 (comment 8247679862) | Written record: Chair present (Approve Papers 1–5); no member positions → **quorum NOT met, no decisions, Papers 1–5 deferred / not minuted**; session remains open for written positions |
| 31 Dec 07:35 | **PR #13 closed without merge** (07:35:50 UTC; closure comment 8247763807) and **PR #18 closed without merge** (07:35:53 UTC; closure comment 8247764241) by the Chair | Both were still at 28 Dec heads (`c107c840` / `3b87f324`, base `2b08c2d`), `CHANGES_REQUESTED`; closure is an administrative action, **not a CCB decision** — no CR closed, no finding closed, no gate met; `main` unchanged. **PR #18 reopened at 07:41 UTC (see below)**; PR #13 remains closed |
| 31 Dec 07:36 | Administrative note on issue #15 (comment 8247778661) | Records the closures and that Gate Review No. 2, the Session No. 3 minute, CR/baseline/release statuses and `main` checks are unchanged; records PR #26 linked. Reopening of PR #18 at 07:41 UTC supersedes the part saying PR #18 required a replacement PR (issue #15 comment 8247893727) |
| 31 Dec 07:41–07:42 | **PR #18 reopened** (PATCH state=open, 07:41 UTC); branch updated onto `main` `5c605e81` (head `3b87f324` → `a72e97adcd`, 5 commits, 11 files +74/−28); title/body corrected (stale PR #9 frontend text and non-existent CR-004 citation removed); reviewers requested `fira195`, `Eyuel763` (HTTP 201); PR comment 8247893194 (07:42:20 UTC); issue #15 update 8247893727 (07:42:22 UTC) | Reopened on the Chair's review-and-merge recommendation: **PR #13 stays closed** (final CWS-DOC-007 still requires a new PR after live E2E); PR #18 is **open, not approved**; check runs queued on `a72e97adcd`; CR-002 remains OPEN; `main` unchanged at `5c605e81` |

### 11.2 Actions tracker — status at 31 December 2026

| Ref | Action | Owner | Status at 31 Dec 2026 |
|---|---|---|---|
| A-01 | Reply to Ekram Tofik on PR #14 | Halid | **Done** (25 Dec) |
| A-02 | Review PR #14; reproduce tests; post verdict; verify after merge | Eyuel | **Partially done** — PR #14 approved (review 6515487652) and merged `381654d2` (28 Dec); PR #22/#25 add frontend tests; post-merge verification and CR-001 CCB closure still pending |
| A-03 | Confirm Vercel status; keep PR #14 scoped | Ekram Tofik | **Partially done** — PR #14 merged; no Vercel status/deployment recorded (deployments 0) |
| A-04 | CR-002 unique-slug implementation + migration assessment + tests | Ekram Jemal | **Open — PR #18 reopened 31 Dec 07:41 UTC** (open; head `a72e97adcd` after branch update onto `5c605e81`; 11 files +74/−28; `CHANGES_REQUESTED` of 28 Dec, 1 unresolved thread; PR body corrected, reviewers `fira195`/`Eyuel763` requested); D1 race/`IntegrityError`, rename behaviour/tests and migration/NULL-backfill assessment still missing; **not approved**; CR-002 remains OPEN |
| A-05 | Security remediation PR | Ekram Jemal | **Partially done — PR #18 reopened 31 Dec 07:41 UTC** (head `a72e97adcd`, branch updated onto `main` `5c605e81`; previously green at `3b87f324` on all 8 failing checks: Django 5.2.20, DRF 3.18.2, msgpack 1.2.3, psycopg[binary] 3.2.13, PyJWT 2.15.0, gateway `apk upgrade`); checks re-running on `a72e97adcd`; not merged; no CCB decision on F-14/PyJWT; `main` still fails 8 checks |
| A-06 | Gateway `/auth` Host 500 + workspace Dockerfile | Ekram Jemal | **Partially done — PR #18 reopened 31 Dec 07:41 UTC**; fix present on branch (head `a72e97adcd`, `proxy_set_header Host $http_host`, Dockerfile fixes) but not merged; gateway `/auth` on `main` still lacks `Host $http_host`; no E2E re-test |
| A-07 | CM baseline recording (BL1/BL2, tag inventory, revised CI Register, change log/CR forms, Source Map, register rows) | Firaol | **Partially done** — PR #23 merged `/src/SOURCE_MAP.md`, reconciled BL1/BL2 records and CHANGE-LOG v1.1 (C-02 met); C-01 revised CI Register, C-03 corrected tag re-review, C-04 signed BL1 record, C-05 second reviewer, C-06 register statuses, CR-form alignment remain open |
| A-08 | CCB Session No. 2 / CCB decisions | Halid | **Partially done** — branch protection unchanged/active; Session No. 2 no quorum/no decisions; late positions from Eyuel763, EkramJemalH, fira195 recorded; Session No. 3 notice posted 31 Dec (comment 8247523982) and minute posted 07:31:31 UTC (comment 8247679862): no member positions → quorum not met, no decisions, Papers 1–5 deferred / not minuted; session remains open for positions; CWS-CCB-001 remains the only decisions |
| A-09 | Vite boot blocker fix (AUD-014 / F-20) | Ekram Tofik | **Done in code; E2E evidence open** — PR #19 commit `1c384c4` carried into `main` via PR #25 (`5c605e81`); Vite proxy/gateway/auth routing and tests merged; live E2E not performed |
| A-10 | Release notes / release register at `/releases/` | Fikir | **Done (content follow-ups open)** — PR #21 merged `52879e3d` (28 Dec): `releases/RELEASE-REGISTER.md`, `RELEASE_NOTES_v1.0.md`, `RELEASE_NOTES_v1.1.md`; Draft notes with commit SHA blanks and 3 non-blocking follow-ups; no release approved |
| A-11 | `user_service` auth tests (CR-003 E1); final CWS-DOC-007; close AUD findings | Eyuel | **Partially done** — PR #24 merged `04d19f97` (31 Dec): 18 test methods; **PR #13 closed without merge 31 Dec 07:35:50 UTC** (head `c107c840`, `CHANGES_REQUESTED`; closure comment 8247763807), not reissued as CWS-DOC-007; no live E2E; findings not formally closed; **new PR for final CWS-DOC-007 required** |
| A-12 | Checkpoint | Halid | **Done** (27 Dec) |
| A-13 | BL2 Gate Review No. 2 (re-issue CWS-BLR-002) | Halid | **Done 31 Dec 2026** — held 31 Dec from live evidence (scheduled 29 Dec; no 29–30 Dec activity); CWS-BLR-002 addendum; issue #15 comment 8247547849; result **BL2 NOT APPROVED — 0/10 met, 2 partial (G3, G5), 8 not met**; closure and PR #18 reopening later on 31 Dec did not change the result; re-review after PR #18 is fixed/approved/merged and a new PR carries final CWS-DOC-007 after live E2E, plus a quorate CCB decision |
| A-14 | Adapt `Commit scan report` to branch protection | Halid with Ekram Jemal, Firaol | **Done** — PR #17 merged `4bdc9bf0` (28 Dec); `Publish scan report` success and artifact `trivy-scan-report` verified on `main` after merge |

**Totals at 31 December 2026: 5 done (A-01, A-10, A-12, A-13, A-14; A-09 done in code with E2E evidence open) · 8 partially done / open (A-02, A-03, A-04, A-05, A-06, A-07, A-08, A-11) · 0 not started.**

### 11.3 Evidence capture (31 December 2026)

| Check | Method | Observed result |
|---|---|---|
| `main` | GitHub API `/commits/main`; `git fetch origin` | `5c605e81cd93fe83d646d35320919f7fb6bf620a` (31 Dec 07:18:59 UTC, PR #25 merge by itsfornothing), prior `04d19f97` (PR #24, 06:22:53 UTC) |
| Checks on `main` `5c605e81` | `/commits/5c605e81/check-runs`; `/actions/runs?head_sha=5c605e81` | 19 check runs: 11 success, 8 failure (`Dependency audit` + 7 `Trivy image scan`); Django CI run 52922440566 success; SAST run 52922440592 failure |
| PR #25 | `/pulls/25`, `/reviews`, `/files`, `/comments`, check-runs on `21e02e4` and `adaf3a06` | Head `21e02e4` → branch updated to `adaf3a06` (base `04d19f97`); 59 files +4117/−249; 8 commits; approved by itsfornothing (review 6571520067, 07:18:44 UTC); merged `5c605e81` 07:18:59 UTC; 14 success / 8 failure / 1 skipped on `adaf3a06`; 3 threads resolved; local Jest 36 passed / 2 skipped suites (442 passed / 9 skipped), build passed |
| PR #24 | `/pulls/24`, `/reviews`, `/files` | Merged `04d19f97` 06:22:53 UTC; author Eyuel763; approved by fira195 06:22:31 UTC (review 6571040122); 3 files +479/−3 |
| PR #13 / #18 | `/pulls/13`, `/pulls/18`, reviews, review comments, closure/reopen PATCH, update-branch, comments | #13 head `c107c840` unchanged, CHANGES_REQUESTED 28 Dec (6527735537); **closed without merge 31 Dec 07:35:50 UTC** (comment 8247763807), remains closed. #18 was closed without merge 31 Dec 07:35:53 UTC (comment 8247764241); **reopened 31 Dec 07:41 UTC**; branch updated onto `main` `5c605e81`, head `3b87f324` → `a72e97adcd` (5 commits, 11 files +74/−28); title/body corrected; reviewers `fira195`/`Eyuel763` requested; reviews on record: CHANGES_REQUESTED 28 Dec (6527736354), blank APPROVED by fira195 28 Dec 13:48:45Z (6531297562); unresolved thread `services.py:31`; PR comment 8247893194 |
| PR #19 | `/pulls/19`, timeline | Closed 31 Dec; `merged: true` via commit ancestry (`1c384c4` in `main` through #25); no separate merge commit; clarification comment 8247458109 |
| Tags / releases / deployments | `/tags`, `/releases`, `/deployments` | 4 tags unchanged; releases 0; deployments 0 |
| Branch protection | `/branches/main/protection` | Strict; six required `test (...)` contexts; 1 approving review; dismiss stale; conversation resolution; admins enforced; no bypass list |
| Retrospective notes | `/issues/{3,4,5,9,10,11,12}/comments` | Seven notes by Eyuel763 on 28 Dec 18:46–19:01 UTC; no other reviewer |
| Issue #15 | `/issues/15`, `/issues/15/comments` | 8 comments before 31 Dec; posted 8247523982 (CCB Session No. 3 notice, 07:23:32 UTC), 8247547849 (Gate Review No. 2, 07:24:45 UTC, edited 07:24:51 UTC), 8247679862 (Session No. 3 minute, 07:31:31 UTC), 8247778661 (administrative note on PR #13/#18 closure, 07:36:32 UTC) and 8247893727 (PR #18 reopened update, 07:42:22 UTC); no member positions at capture |
| PR #13/#18 closure, #18 reopen and records PR #26 | `/pulls/13`, `/pulls/18` PATCH closed/reopen, update-branch, comments; `/pulls/26`; open-PR list | #13 closed without merge 07:35:50 UTC; #18 closed 07:35:53 UTC then **reopened 07:41 UTC**, head `a72e97adcd` after branch update; open PRs after reopening: **#18, #26**. PR #26 records: 6 files +415, head `8f1aee9e` (3 commits), requested reviewers fira195/Eyuel763, 0 reviews at 07:39 UTC; not merged pending approving review |
| Repository files | `git show origin/main:...`; tree | `CHANGE-LOG.md` v1.1 (28 Dec); `src/SOURCE_MAP.md`; `releases/` REL-003/REL-004/RELEASE-REGISTER; `docs/audit/CWS-AUD-001` only (no CWS-DOC-007); `services/user_service/app/tests.py` 15 test methods, `accounts/tests.py` 3; gateway `/auth` lacks `Host $http_host`; `security-reports/trivy.txt` last updated `a088fc3` (52 findings: 45 HIGH, 7 CRITICAL); `docs/CWS-CIR-001_v1.0.docx` unchanged |
