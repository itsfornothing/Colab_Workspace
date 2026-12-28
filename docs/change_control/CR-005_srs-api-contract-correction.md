# Change Request CR-005 — SRS Corrections (FR-WS-001, FR-WS-002, §6.4, §8)

| Field | Record |
|---|---|
| **Project** | Colab Workspace |
| **CR ID** | CR-005 |
| **Version** | 1.1 |
| **Request owner** | Fikir Mekonen (0552/15) — Release & Documentation Owner |
| **Date recorded** | 2026-12-29 |
| **Last updated** | 2026-12-29 — expanded to cover AUD-005 and AUD-006 per retrospective review by Eyuel G/Selassie (PR #5, 28 Dec 2026) |
| **Change category** | Documentation — requirements correction |
| **Decision** | **Pending CCB approval** |
| **Implementation status** | **Pending CCB approval** |

---

## 1. Description

Correct four items in `docs/requirements/CWS-REQ-001_SRS.md` (CWS-REQ-001 v1.0) identified during configuration audit (CWS-AUD-001) and confirmed by the retrospective review of PR #5 (Eyuel G/Selassie, 28 Dec 2026).

---

### 1.1 FR-WS-001 — List endpoint route (AUD-010 / F-24)

**Current text:**
> The system shall return a list of all active workspaces that the authenticated user is a member of via `GET /api/workspaces/`.

**Proposed text:**
> The system shall return a list of all active workspaces that the authenticated user is a member of via `GET /api/workspaces/list/`.

**Reason:** The implemented route in `services/workspace_service/app/urls.py` is `workspaces/list/` (mapped to `list_workspaces`). `GET /api/workspaces/` is not a registered list endpoint; `POST /api/workspaces/` is the create endpoint.

---

### 1.2 FR-WS-002 — Workspace list response fields (AUD-010 / F-24)

**Current text:**
> Each workspace entry in the list shall include: workspace `id`, `name`, `slug`, `description`, `avatar_url`, and the user's `role` in that workspace.

**Proposed text:**
> Each workspace entry in the list shall include: workspace `id`, `name`, `slug`, `description`, `avatar_url`, `owner_id`, `owner_email`, and `member_count`. The user's `role` in that workspace is accessible via `GET /api/workspaces/<id>/members/`.

**Reason:** `WorkspaceSerializer` in `services/workspace_service/app/serializers.py` returns `id`, `name`, `slug`, `description`, `avatar_url`, `owner_id`, `owner_email`, `member_count`, and `is_active`. It does not include `role`. The user's role is returned by `MembershipSerializer` via `GET /api/workspaces/<id>/members/`.

Also update the API summary table at §6 to list `GET /api/workspaces/list/` as the list endpoint, keeping `POST /api/workspaces/` as the create endpoint.

---

### 1.3 §6.4 — Initial seed data file reference (AUD-005)

**Current text:**
> Demo records for development and testing are stored in `/docs/data/initial_seed_data.json` (CI: CWS-DAT-002).

**Proposed correction:** Remove or qualify the reference to `/docs/data/initial_seed_data.json`. That file does not exist in the repository (`find . -name "*.json" | grep seed` returns nothing). Either:
- (a) Remove the reference and note that seed data is not currently provided, or
- (b) Record it as a known gap: the file is specified but not yet created

The CCB should decide which option to adopt.

---

### 1.4 §8 traceability table — Test file names (AUD-006)

**Current text (§8 traceability table):**

| Function | ... | Test file |
|---|---|---|
| User authentication | ... | `test_auth.py` |
| Workspace listing | ... | `test_ws.py` |
| Create workspace | ... | `test_create.py` |

**Proposed correction:** Replace the non-existent test filenames with the actual test files present in the repository:

| Function | Test file (actual) |
|---|---|
| User authentication | `services/user_service/app/tests.py`, `services/user_service/accounts/tests.py` |
| Workspace listing | `services/workspace_service/app/tests.py` |
| Create workspace | `services/workspace_service/app/tests.py` |

**Reason:** `test_auth.py`, `test_ws.py`, and `test_create.py` do not exist anywhere in the repository. The traceability table references files that cannot be verified, which blocks the configuration audit.

---

## 2. Reason for change

All four items are documentation mismatches between the SRS and the actual implemented and merged code, identified by:
- Configuration audit CWS-AUD-001: AUD-005, AUD-006, AUD-010 / F-24
- Retrospective review of PR #5 by Eyuel G/Selassie (28 Dec 2026, PR #5 comment)

These are documentation-only corrections. No code, schema, or Dockerfile change is required.

---

## 3. Affected configuration items

| CI ID | Item | Repository path | Expected impact |
|---|---|---|---|
| CWS-REQ-001 | Software Requirements Specification | `docs/requirements/CWS-REQ-001_SRS.md` | FR-WS-001, FR-WS-002, §6.4, and §8 traceability table corrected; API table updated; version bumped to v1.1 |

No other CI is affected.

---

## 4. Impact analysis

- **Functional:** None — documentation correction only.
- **Tests:** Closes the gap between SRS requirements and actual API behaviour. No new tests required.
- **Audit:** Resolves AUD-005, AUD-006, and AUD-010 / F-24 (CWS-AUD-001).
- **Traceability:** Corrected FR-WS-001 and FR-WS-002 will accurately trace to `services/workspace_service/app/urls.py` and `services/workspace_service/app/serializers.py`. Corrected §8 will trace to actual test files.
- **Baseline:** CWS-REQ-001 is a BL1 CI. This correction requires CCB approval before the file is edited, per the BL1 change rule.

---

## 5. Proposed implementation

Once CCB approval is recorded:

1. Update `docs/requirements/CWS-REQ-001_SRS.md`:
   - FR-WS-001: `GET /api/workspaces/` → `GET /api/workspaces/list/`
   - FR-WS-002: replace field list with actual serializer fields; add note about `role` via members endpoint
   - API table §6: update list endpoint row
   - §6.4: remove or qualify the `initial_seed_data.json` reference per CCB decision on option (a) or (b)
   - §8 traceability: replace `test_auth.py`, `test_ws.py`, `test_create.py` with actual test file paths
   - Version: bump to v1.1; add revision history entry
2. Raise an implementation PR targeting `main`, request review from CM (`@fira195`) and Team Lead (`@itsfornothing`).
3. Update CHANGE-LOG.md with CR-005 implementation entry.

---

## 6. Approval

| Role | Name | Decision | Date |
|---|---|---|---|
| Request owner | Fikir Mekonen | Submitted | 2026-12-29 |
| Configuration Manager | Firaol Tsegaye | Pending | |
| Team Lead / CCB Chair | Halid Mohammed | Pending | |
| Reviewer / Tester | Eyuel G/Selassie | Pending | |
