# Colab Workspace — Source Map

| Document control | |
|---|---|
| **Document ID** | `CWS-DOC-006` |
| **Version** | 1.0 |
| **Status** | Under Review (BL1 target) |
| **Owner** | Firaol Tsegaye (Configuration Manager) |
| **Base** | `main` commit `32e828d3c09d54ff004ff48564d2f35599567290` |
| **Date** | 2026-12-28 |

## 1. Purpose and layout note

This Source Map satisfies the `/src/SOURCE_MAP.md` location assigned to CI `CWS-DOC-006` while mapping the real Colab Workspace repository layout.

Colab Workspace is an existing microservices repository: source files live in their service and client folders (`services/`, `frontend/`, `shared/`, `gateway/`, `infrastructure/`) rather than directly under `/src/`. The root `/src/` folder exists only to hold this map; no application source code has been moved or duplicated there.

## 2. Source and configuration map

| Repository location | CI ID | Purpose and notable contents |
|---|---|---|
| `services/user_service/` | `CWS-SRC-001` | User authentication and account service. Account/user models and migrations are in `accounts/migrations/` and `app/migrations/` (`CWS-DB-001`). Test files `accounts/tests.py` and `app/tests.py` are placeholders (no authentication tests yet). |
| `services/workspace_service/` | `CWS-SRC-001` | Workspace and membership service. Workspace models and migrations are in `app/models.py` and `app/migrations/` (`CWS-DB-001`). API tests are in `app/tests.py`. |
| `services/chat_service/` | `CWS-SRC-008` | Chat, signaling and WebRTC call service, including consumers, models, migrations and service tests in `app/`. |
| `services/collaboration_service/` | `CWS-SRC-008` | Real-time document collaboration service, including CRDT/OT logic, consumers, models, migrations and tests. |
| `services/notification_service/` | `CWS-SRC-008` | Notification delivery service, including consumers, handlers, models and tests in `app/`. |
| `services/media_service/` | `CWS-SRC-008` | Media upload/storage service, including consumers, tasks, models and tests in `app/`. |
| `frontend/web/` | `CWS-SRC-002` | React/Vite web client (pages, components, hooks, stores, libraries and styles under `frontend/web/src/`). |
| `frontend/web/src/pages/auth/LoginPage.jsx` | `CWS-SRC-004` | Login page and login validation/error handling (demonstration file). |
| `frontend/web/src/pages/WorkspacePickerPage.jsx` | `CWS-SRC-005` | Workspace list/picker page and create-workspace interaction (demonstration file). |
| `frontend/web/src/components/ui/Modal.jsx` | `CWS-SRC-006` | Shared modal UI component used by the create-workspace flow (demonstration file). |
| `frontend/web/src/styles/globals.css` | `CWS-SRC-007` | Global web client styles (demonstration file). |
| `shared/` | `CWS-SRC-003` | Shared Python utilities: `event_bus.py`, `service_events.py`, `setup.py`. |
| `gateway/` | `CWS-CFG-001` | Nginx API gateway configuration, TLS certificates, entrypoint and container definitions. See the excluded/secrets note in Section 4 regarding `gateway/certs/privkey.pem`. |
| `infrastructure/` | `CWS-CFG-001` | Infrastructure compose configuration and Prometheus monitoring configuration (`infrastructure/docker-compose.yml`, `infrastructure/monitoring/prometheus.yml`). |
| `docker-compose.yml` | `CWS-CFG-001` | Root multi-service composition/configuration file. |
| `tests/` | `CWS-TST-001` | Root cross-service tests: `test_bug_condition_exploration.py` and `test_preservation_properties.py`. Additional service/frontend test locations are listed below. |
| `scripts/` | Not assigned in this map | Auxiliary deployment/startup scripts (`deploy-aws.sh`, `deploy-digitalocean.sh`, `start_all.sh`, `stop_all.sh`); CI Register allocation pending reconciliation. |

### Test locations (`CWS-TST-001`)

- Root tests: `tests/test_bug_condition_exploration.py`, `tests/test_preservation_properties.py`.
- Service tests: `services/workspace_service/app/tests.py`; `services/user_service/accounts/tests.py` and `services/user_service/app/tests.py` (placeholders); `services/chat_service/app/test_*.py` and `app/tests.py`; `services/collaboration_service/app/test_*.py`, `app/tests.py` and `services/collaboration_service/tests/`; `services/notification_service/app/tests.py`; `services/media_service/app/tests.py`.
- Frontend tests: Jest tests under `frontend/web/src/`, including `frontend/web/src/pages/__tests__/WorkspacePickerPage.test.jsx`, `frontend/web/src/__tests__/e2e/`, `frontend/web/src/components/calls/__tests__/` and `frontend/web/src/lib/webrtc/*.test.js`.

## 3. CI ID note

The CI IDs above follow the Configuration Manager's working A-07 mapping used for the 2026-12-28 documentation update. The committed `docs/CWS-CIR-001_v1.0.docx` is the earlier CI Register issue audited by CWS-VER-001 (finding F-15); the revised register has not been committed. Reconciliation of register IDs and paths requires Configuration Manager action and CCB sign-off.

## 4. Excluded items

The following are outside this Source Map and are not to be treated as controlled source items:

- **Live runtime databases** and caches.
- **Secrets and keys** — excluded from configuration control. The repository currently tracks `gateway/certs/privkey.pem` (alongside `gateway/certs/fullchain.pem`); the committed private key is flagged as a pending PCA/security finding for disposition.
- **User uploads** and runtime media files.
- **Build outputs** and generated dependencies (for example `node_modules/`, `build/`, `dist/`, `__pycache__/`, compiled bytecode and coverage/log artifacts).
- **Unpushed Flutter mobile app** (`frontend/mobile/mobile_app/` referenced in project documentation but not present in the repository).
