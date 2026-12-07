# Software Configuration Management Plan (SCMP)

**Project:** Colab Workspace – Collaborative Platform Built on Microservices
**Document ID / version:** CWS-SCMP-001, version 1.1
**Owner:** Firaol Tsegaye (Configuration Manager)
**Course / assignment:** SWEG5103 Software Configuration Management – Mini Project
**Repository:** https://github.com/itsfornothing/Colab_Workspace

| Document control | |
|---|---|
| Document title | Software Configuration Management Plan – Colab Workspace |
| Document ID / version | CWS-SCMP-001, version 1.1 (approved Nov 10, 2026) |
| Prepared by | Firaol Tsegaye (Configuration Manager) |
| Reviewed / approved by | Group 5, Section B |
| Related document | CWS-CIR-001_v1.0 – Configuration Item (CI) Identification and Register |

---

## 1. Introduction

### 1.1 Purpose
This plan defines how Group 5 controls changes to the Colab Workspace project. It describes the roles, the configuration items (CIs), the version control and branching model, the change control process, baseline management and configuration audits.

### 1.2 Scope
Configuration control covers all versioned files in the repository: documentation, source code, database migrations, configuration files, tests and release records. Live runtime databases, secrets, build output and unpushed mobile code are outside the scope of this plan.

### 1.3 References
- CWS-CIR-001_v1.0 – Configuration Item (CI) Identification and Register
- SWEG5103 Software Configuration Management assignment guidelines

---

## 2. Organization and Roles

| Role | Name (ID) | Responsibility |
|---|---|---|
| Configuration Manager | Firaol Tsegaye (0561/15) | Owns the SCMP, the CI Register, baseline tags and the change log |
| Team Lead / Project Manager | Halid Mohammed (0616/15) | Workspace service CIs, CCB change review |
| Frontend Developer | Ekram Tofik (0421/15) | UI mockups and web client CIs |
| Reviewer / Test Engineer | Eyuel G/Selassie (0510/15) | Tests, verification reports, audit checklists |
| Release & Documentation Owner | Fikir Mekonen (0552/15) | Requirements, README, release notes |
| Database & Infrastructure Owner | Ekram Jemal (0420/15) | Database schema, seed data, Docker, Nginx gateway |

The Configuration Control Board (CCB) is made up of the Configuration Manager and the Team Lead; significant changes also require the owner of the affected CI.

---

## 3. Configuration Identification

### 3.1 CI Categories and Naming
Every controlled artifact is registered in the CI Register with a permanent ID of the form `CWS-[CATEGORY]-[NNN]`:

| Category | Meaning |
|---|---|
| DOC | Documentation and plans |
| REQ | Requirements |
| DES | Design / UI mockups |
| WEB | Web frontend source |
| SRC | Backend service source |
| DAT | Database schema and data |
| CFG | Configuration files |
| TST | Tests |
| REL | Releases and baseline records |

### 3.2 Configuration Items
The full list of CIs, their versions, owners, repository paths, status and baseline assignment is maintained in **CWS-CIR-001_v1.0**.

### 3.3 Status Values
Draft, Under Review, BL1 Approved, Under Change, BL2 Approved.

---

## 4. Version Control and Branching

- The main branch holds only reviewed, baseline-ready work.
- New work is done on short-lived `feature/*` or `fix/*` branches and merged through a pull request.
- Merge into `main` requires at least one peer review.
- Each merge into `main` is a candidate configuration for a baseline.

---

## 5. Change Control

### 5.1 Change Request Process
1. Raise a Change Request (CR-00x) describing the change and the affected CIs.
2. The Configuration Manager assigns the CR and records it in the change log.
3. The CCB reviews and approves or rejects the CR.
4. The change is implemented on a `fix/*` branch and the CIs move to status **Under Change**.
5. After review and testing, the change is merged and the CIs return to an approved status.

### 5.2 Change Log
The Configuration Manager keeps the change log in `/docs/change_control/` (CI `CWS-DOC-003`).

---

## 6. Baseline Management

| Baseline | Purpose | Tag |
|---|---|---|
| BL1 | Foundation: repository structure, SCM documents, requirements, mockups and first verified code | Git tag `BL1` |
| BL2 | Working prototype after CR-001, CR-002 and CR-003 are implemented and tested (release v1.1) | Git tag `BL2` / `v1.1` |

A baseline is frozen after its acceptance checks pass and the baseline record is signed (see `CWS-REL-001` in the CI Register).

---

## 7. Configuration Status Accounting

The current state of every CI (ID, name, version, owner, status, baseline) is recorded in the CI Register. The Configuration Manager updates the register at every baseline and after every approved change.

---

## 8. Configuration Audits

- **Physical Configuration Audit (PCA):** confirm the files in the repository match the registered paths, the naming convention and the declared versions.
- **Functional Configuration Audit (FCA):** confirm the application performs the three core functions (login, workspace list, workspace creation) and that approved CR fixes work.

Audit evidence is kept by the Reviewer / Test Engineer.

---

## 9. Tools

| Tool | Use |
|---|---|
| Git / GitHub | Version control, branching, pull requests, tags |
| CI Register (CWS-CIR-001) | CI identification and status accounting |
| Change log | Tracking approved changes |

---

## 10. Approval

| Role | Name | Date |
|---|---|---|
| Configuration Manager | Firaol Tsegaye (0561/15) | Nov 10, 2026 |
| Team Lead / PM | Halid Mohammed (0616/15) | Nov 10, 2026 |

**Revision history**

| Version | Date | Change |
|---|---|---|
| 1.0 | Nov 09, 2026 | Initial plan |
| 1.1 | Nov 10, 2026 | Roles, baseline and audit sections completed and approved |
