# Release Register

| Field | Value |
|---|---|
| **Document ID** | CWS-REL-REG-001 |
| **Maintained by** | Fikir Mekonen (0552/15) — Release & Documentation Owner |
| **Last updated** | 2026-12-28 |
| **Status** | Active — updated as releases are approved and published |
| **Course** | SWEG5103 — Software Configuration Management |
| **Repository** | https://github.com/itsfornothing/Colab_Workspace |

---

## Release records

| Release | Tag | Tag type | Commit SHA | Date published | Baseline | Description | GitHub Release | Status |
|---|---|---|---|---|---|---|---|---|
| v1.0 | `v1.0` | Annotated (pending CM creation) | *TBD — on R1.1–R1.7 closure* | *TBD* | BL1 | Initial working system: login, workspace list, create workspace (CR-001) | *TBD* | **NOT READY** |
| v1.1 | `v1.1` | Annotated (pending CM creation) | *TBD — on BL2 approval* | *TBD* | BL2 | CR-001/CR-002/CR-003 integration: validation, slug generation, regression tests | *TBD* | **BLOCKED** |

---

## Baseline cross-reference

| Baseline | Tag | Tag type | Commit SHA | Approval status | Used in release |
|---|---|---|---|---|---|
| BL1 | `BL1` | Annotated | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` | Withheld — C-01..C-06 open (CWS-BLR-001) | v1.0 (prerequisite) |
| BL2 | `BL2` | Lightweight — pending CCB disposition | `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e` (current, unapproved position) | Not approved — Gate Review No. 2 on 29 Dec 2026 (CWS-BLR-002) | v1.1 (prerequisite) |

---

## Tag disposition note

The lightweight tags `v1.0` (at `f026484e46d28c9daa13144bc5a6741b66929b6b`), `v1.1` (at `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`), and `BL2` (at `492f5f42b5d411a5e79bc1b442bc6fe4fe456f3e`) are **not approved release or baseline tags**. Paper 3 of CWS-CCB-002 (CCB Session No. 2, 26 Dec 2026) raised their disposition but was deferred — no decision was recorded. These tags remain pending CCB disposition. Per the agreed release process (CWS-RRC-001 §1), annotated tags will be created by the Configuration Manager on CCB-approved commits only.

---

## Release notes files

| Document ID | File | Release | Status |
|---|---|---|---|
| CWS-REL-003 | `releases/RELEASE_NOTES_v1.0.md` | v1.0 | Draft |
| CWS-REL-004 | `releases/RELEASE_NOTES_v1.1.md` | v1.1 | Draft — blocked |
