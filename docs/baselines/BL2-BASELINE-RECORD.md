# Baseline 2 (BL2) Record

**Project:** Colab Workspace  
**Repository:** https://github.com/itsfornothing/Colab_Workspace  
**Baseline ID:** BL2  
**Baseline Name:** Security-Hardened and SCM-Complete Baseline  
**Course:** SWEG5103 – Software Configuration Management  
**Deliverable:** Deliverable 5

## 1. Baseline Description

Baseline 2 captures the approved configuration of the Colab Workspace project after security hardening and completion of SCM documentation. It extends BL1 with all security fixes, the SAST pipeline, the CI Register, and the SCMP v1.1.

## 2. Baseline Identification

- Baseline ID: BL2
- Baseline Version: 1.0
- Repository Branch: main
- Git Tag: BL2
- Git Commit SHA: 492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e

## 3. Configuration Items

The following configuration items are included in BL2 in addition to all items from BL1:

| CI ID | Description | Commit |
|---|---|---|
| CWS-DOC-003 | SCMP v1.1 (`docs/CWS-SCMP-001_v1.1.md`) | `b10a394` |
| CWS-DOC-004 | CI Register v1.0 (`docs/CWS-CIR-001_v1.0.docx`) | `b10a394` |
| CWS-DOC-005 | BL1 Baseline Record (`docs/baselines/BL1-BASELINE-RECORD.md`) | `f63ef27` |
| CWS-SRC-ALL | All six backend services – security-patched (Django 5.1.15, Bandit fixes) | `56cec36`–`e51f1da` |
| CWS-INF-002 | SAST/Trivy workflow (`.github/workflows/`) | `72b41c9` |

## 4. Changes from BL1

- Django bumped to 5.1.15 across all services
- Bandit findings B608, B310, B324 resolved
- TLS certificates moved to runtime generation
- Trivy SBOM artefacts removed from Docker images
- Base images upgraded and vulnerable transitives pinned
- SAST CI workflow added
- SCM documentation (SCMP, CI Register, BL1 record) published

## 5. Verification

The team reviewed security scan results, CI pipeline status, and documentation completeness before approving BL2.

## 6. Approval

- Configuration Manager: Firaol T.
- Team Lead: Halid M.
- Approval Status: Approved
- Approval Date: 2026-12-07

## 7. Baseline Control

BL2 is identified using the Git tag `BL2` on commit `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`. Future modifications must follow the change control procedures defined in `CWS-SCMP-001_v1.1.md`.
