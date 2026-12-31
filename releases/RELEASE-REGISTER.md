# Release Register

| Field | Value |
|---|---|
| **Document ID** | CWS-REL-REG-001 |
| **Maintained by** | Fikir Mekonen (0552/15) — Release & Documentation Owner |
| **Last updated** | 2026-12-31 |
| **Status** | Active — updated as releases are approved and published |
| **Course** | SWEG5103 — Software Configuration Management |
| **Repository** | https://github.com/itsfornothing/Colab_Workspace |

---

## Release records

| Release | Tag | Tag type | Annotated tag object SHA | Commit SHA | Date published | Baseline | Description | GitHub Release | Status |
|---|---|---|---|---|---|---|---|---|---|
| v1.0 | `v1.0` | Annotated | `5eb95380da03c18cef535d5f3f711a28d1e6b469` | `f026484e46d28c9daa13144bc5a6741b66929b6b` | 2026-12-31 | BL1 | Initial working system: login, workspace list, create workspace (CR-001) | https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.0 | **Published** |
| v1.1 | `v1.1` | Annotated | `c788a4c6772624793c2c6516d669929f25754c6e` | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` | 2026-12-31 | BL2 | Post-CR closeout release: CR-001 and CR-003 closed, CR-002 deferred to v1.2 known limitations | https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.1 | **Published** |

---

## Baseline cross-reference

| Baseline | Tag | Tag type | Annotated tag object SHA | Commit SHA | Approval status | Used in release |
|---|---|---|---|---|---|---|
| BL1 | `BL1` | Annotated | `2153bc7b05197e8924ca89f83e51bef8fe9d81d4` | `f63ef2795e5e5d70a9c6daa828ab197c4226a1c0` | **APPROVED** — Issue #15 comment 8248311594 (2026-12-31) | v1.0 (prerequisite) |
| BL2 | `BL2` | Annotated | `c9b4906ca3abdf6dec1256dc3cd04c3aeeca39dc` | `97ffb8c85276f77fefabcea29eefeea0f2a08f67` | **APPROVED** — Issue #15 comment 8248311594 (2026-12-31) | v1.1 (prerequisite) |

---

## Tag disposition note

The unapproved/lightweight `BL1`, `BL2`, `v1.0`, and `v1.1` tags were replaced with clean annotated tags by the Configuration Manager under the CCB Session No. 3 closeout authorization recorded on GitHub Issue #15 comment 8248311594 (2026-12-31). Historical replaced SHAs are preserved in the change log and baseline records: `f63ef27` (old BL1 target), `f026484` (old v1.0 target), `492f5f4` (old BL2/v1.1 target), and old annotated BL1 tag object `158c6506601dadf2e88929b08af70ab558f327b5`.

---

## Release notes files

| Document ID | File | Release | Status |
|---|---|---|---|
| CWS-REL-003 | `releases/RELEASE_NOTES_v1.0.md` | v1.0 | **Published** |
| CWS-REL-004 | `releases/RELEASE_NOTES_v1.1.md` | v1.1 | **Published** |

---

## Live GitHub Releases

- v1.0 — https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.0
- v1.1 — https://github.com/itsfornothing/Colab_Workspace/releases/tag/v1.1
