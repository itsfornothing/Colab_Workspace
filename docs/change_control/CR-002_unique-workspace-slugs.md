# Change Request CR-002 — Unique Workspace Slugs

| Field | Record |
|---|---|
| Project | Colab Workspace |
| CR ID | CR-002 |
| Version | 1.0 |
| Request owner | Configuration Manager: Firaol Tsegaye |
| Date recorded | 2026-12-21 |
| Change category | Backend / data behavior |
| Decision | **Pending CCB confirmation — no approval or rejection evidence recorded in this repository review** |
| Implementation status | **Partially implemented; requirement remains open** |

## 1. Description

Generate and persist a unique URL-friendly slug for each newly created workspace, with collision handling, rather than leaving the workspace slug empty.

## 2. Reason for change

The Workspace model defines a unique slug field, but the workspace creation service currently creates a workspace using only `name`, `description`, and `owner`. The service does not generate or supply a slug. The field is nullable and blankable, so a successful workspace creation can leave it unset. This does not satisfy the intended unique-slug behavior.

## 3. Affected configuration items

| CI | Item | Repository path | Expected impact |
|---|---|---|---|
| CWS-SRC-001 | Backend services / Workspace Service | `services/workspace_service/` | Slug generation in workspace creation |
| CWS-DB-001 | Database models and migrations | `services/workspace_service/app/models.py` and migration directory | Unique constraint / nullability behavior; migration assessment required |
| CWS-TST-001 | Automated tests | `services/workspace_service/app/tests.py` | Slug generation and collision tests |
| CWS-REQ-001 | SRS | Register-listed SRS path | Requirement traceability |

## 4. Impact analysis

- **Functional:** new workspaces should receive stable, unique slugs.
- **Data/schema:** the existing model field is `SlugField(max_length=255, unique=True, null=True, blank=True)`. A migration may be required if nullability or defaults are changed.
- **Existing records:** a migration/backfill strategy may be needed before making the field non-null.
- **Testing:** test normal slug creation, duplicate workspace names, collision handling, and existing data behavior.
- **Compatibility:** confirm whether any API or frontend consumer relies on the slug field being nullable.

## 5. Implementation and review evidence

- Pull request: [#10 — workspace API hardening and tests](https://github.com/itsfornothing/Colab_Workspace/pull/10)
- Merge commit: `3d78480115f4960b8154235bb26ab2b647a45298`
- PR head SHA: `605dff197c504dfcdde32dc2f634d7cffc1c0de2`
- PR state at record time: **Merged** on 2026-12-21.
- The merged change includes workspace API hardening and regression tests.
- Repository inspection after merge confirms:
  - `services/workspace_service/app/models.py` declares `slug = models.SlugField(max_length=255, unique=True, null=True, blank=True)`.
  - `create_workspace_service()` calls `Workspace.objects.create(name=name, description=description, owner=user)` and does not provide a slug.
- Therefore PR #10 is relevant implementation evidence, but **CR-002 is not complete**: slug generation is not present in the inspected service implementation.

## 6. CCB decision

| Decision field | Value |
|---|---|
| Decision | Pending — not evidenced |
| Conditions / requested actions | Record CCB decision; implement slug generation and collision handling; assess/backfill existing rows and migration needs; add tests; obtain reviewer verification |
| CCB members / signatures | Not recorded |
| Decision date | Not recorded |

## 7. Closure criteria

Close CR-002 only when slug generation is implemented, data/migration impact is addressed, tests cover uniqueness and collisions, the change is reviewed and merged, and the CCB disposition is recorded.
