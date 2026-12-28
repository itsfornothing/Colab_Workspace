# Change Request CR-005 — SRS API Contract Correction (FR-WS-001 and FR-WS-002)

| Field | Record |
|---|---|
| **Project** | Colab Workspace |
| **CR ID** | CR-005 |
| **Version** | 1.0 |
| **Request owner** | Fikir Mekonen (0552/15) — Release & Documentation Owner |
| **Date recorded** | 2026-12-29 |
| **Change category** | Documentation — requirements correction |
| **Decision** | **Pending CCB approval** |
| **Implementation status** | **Pending CCB approval** |

---

## 1. Description

Correct two requirements in `docs/requirements/CWS-REQ-001_SRS.md` (CWS-REQ-001 v1.0) to match the implemented and merged Workspace Service API.

### FR-WS-001 — List endpoint route

**Current text:**
> The system shall return a list of all active workspaces that the authenticated user is a member of via `GET /api/workspaces/`.

**Proposed text:**
> The system shall return a list of all active workspaces that the authenticated user is a member of via `GET /api/workspaces/list/`.

**Reason:** The implemented route registered in `services/workspace_service/app/urls.py` is `workspaces/list/` (mapped to `list_workspaces`), not `workspaces/`. The SRS text does not match the working implementation. `GET /api/workspaces/` is not registered as a list endpoint; `POST /api/workspaces/` is the create endpoint.

### FR-WS-002 — Workspace list response fields

**Current text:**
> Each workspace entry in the list shall include: workspace `id`, `name`, `slug`, `description`, `avatar_url`, and the user's `role` in that workspace.

**Proposed text:**
> Each workspace entry in the list shall include: workspace `id`, `name`, `slug`, `description`, `avatar_url`, `owner_id`, `owner_email`, and `member_count`. The user's `role` in that workspace is accessible via `GET /api/workspaces/<id>/members/`.

**Reason:** `WorkspaceSerializer` (in `services/workspace_service/app/serializers.py`) returns `id`, `name`, `slug`, `description`, `avatar_url`, `owner_id`, `owner_email`, `member_count`, and `is_active`. It does not include `role`. The user's role is returned separately by `MembershipSerializer` via `GET /api/workspaces/<id>/members/`. The SRS text as written would require a test to fail on a correct implementation.

Also correct the API summary table at §6 (line 240) to list `GET /api/workspaces/list/` as the list endpoint, keeping `POST /api/workspaces/` as the create endpoint.

---

## 2. Reason for change

The discrepancy was identified during the configuration audit (CWS-AUD-001, finding AUD-010 / F-24). The SRS text was written before the implementation was finalised. The implementation is merged and working; the SRS must be corrected to match it so that test evidence, traceability, and audit findings are consistent.

This is a documentation-only correction. No code, schema, or test change is required.

---

## 3. Affected configuration items

| CI ID | Item | Repository path | Expected impact |
|---|---|---|---|
| CWS-REQ-001 | Software Requirements Specification | `docs/requirements/CWS-REQ-001_SRS.md` | FR-WS-001 and FR-WS-002 text corrected; API table updated; version bumped to v1.1 |

No other CI is affected. The implementation (`WorkspaceSerializer`, `urls.py`) is already correct and does not change.

---

## 4. Impact analysis

- **Functional:** None — this is a documentation correction to match existing, working code.
- **Tests:** Closes the gap between the SRS requirements and the actual API behaviour. No new tests required; existing tests already match the corrected requirements.
- **Audit:** Resolves finding AUD-010 / F-24 (CWS-AUD-001).
- **Traceability:** The corrected FR-WS-001 and FR-WS-002 will accurately trace to `services/workspace_service/app/urls.py` and `services/workspace_service/app/serializers.py`.
- **Baseline:** CWS-REQ-001 is a BL1 CI. This correction requires CCB approval before the file is edited, per the BL1 change rule.

---

## 5. Proposed implementation

Once CCB approval is recorded:

1. Update `docs/requirements/CWS-REQ-001_SRS.md`:
   - FR-WS-001: change `GET /api/workspaces/` → `GET /api/workspaces/list/`
   - FR-WS-002: replace field list with the actual serializer fields; add note about `role` via members endpoint
   - API table §6: update list endpoint row
   - Version: bump to v1.1; add revision history entry
2. Raise a PR targeting `main`, request review from CM (`@fira195`) and Team Lead (`@itsfornothing`).
3. Update CHANGE-LOG.md with CR-005 entry.

---

## 6. Approval

| Role | Name | Decision | Date |
|---|---|---|---|
| Request owner | Fikir Mekonen | Submitted | 2026-12-29 |
| Configuration Manager | Firaol Tsegaye | Pending | |
| Team Lead / CCB Chair | Halid Mohammed | Pending | |
| Reviewer / Tester | Eyuel G/Selassie | Pending | |
