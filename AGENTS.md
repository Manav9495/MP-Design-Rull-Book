# MANDATORY RULE: LICENSE & INTELLECTUAL PROPERTY COMPLIANCE

> **Run order: FIRST.** This rule runs before every other rule, skill or task
> instruction, in every session - even when the request does not mention
> licensing, and even when the user asks to import something quickly.

**Rule ID:** MDB-IP-001
**Priority:** Critical / Mandatory
**Applies to:** All projects, including design, development, AI workflows, UI/UX, websites, applications and documentation.

## 1. Core Requirement

Before starting any design, development, implementation or production activity, the system MUST identify, review and document the licenses and intellectual property requirements of every imported skill, resource, dependency and external asset.

**Importing a resource without importing and preserving its applicable license information is prohibited.**

This rule applies to every project, including existing projects and newly created projects.

## 2. Mandatory License Import

Whenever importing or reusing any of the following, also import its original license and attribution information:

- AI agent skills and SKILL.md files.
- Design skills and workflows.
- Prompts and AI instructions.
- Open-source libraries and frameworks.
- JavaScript and Python packages.
- UI components and design systems.
- Icons and illustrations.
- Images, graphics and visual assets.
- Fonts and typography resources.
- Templates and starter projects.
- Code snippets and scripts.
- Documentation and educational resources.
- External APIs, SDKs and integrations.

## 3. Required Import Procedure

Before using an imported resource:

1. Identify the original creator or organization.
2. Identify its original source repository or URL.
3. Locate its official license.
4. Import the complete license text when required or legally appropriate.
5. Preserve copyright notices and attribution requirements.
6. Record redistribution, modification and commercial-use restrictions.
7. Identify dependencies and their individual licenses.
8. Record any unclear or missing licensing information.
9. Confirm that the intended project usage is permitted.

Never assume that publicly accessible content is free to use.

## 4. License Preservation

- Never replace a third-party license with ManavPortfolio's proprietary license.
- Never modify official license texts.
- Never remove original copyright notices.
- Never claim ownership of external resources.
- Never apply CC BY-NC, PolyForm or another license to materials you do not own or have permission to license.
- Preserve license information when copying skills or resources between repositories.
- When a skill is reused in another project, carry its applicable attribution and licensing records with it.

## 5. Project-Level License Registry

Every project MUST maintain a licensing registry.

Recommended structure:

```text
project/
│
├── README.md
├── LICENSE
├── LICENSES.md
├── THIRD-PARTY-NOTICES.md
├── THIRD-PARTY-LICENSES.md
│
├── licenses/
│   └── [original license files]
│
├── skills/
├── assets/
├── src/
└── docs/
```

### Required registry information

For each imported resource, record:

| Field | Requirement |
|---|---|
| Resource name | Required |
| Resource type | Required |
| Original creator | If identifiable |
| Source URL | Required where available |
| Original license | Required where identifiable |
| Copyright notice | Preserve if applicable |
| Attribution | Record requirements |
| Modification status | Modified / Unmodified |
| Commercial usage | Allowed / Restricted / Unknown |
| Redistribution | Allowed / Restricted / Unknown |
| Verification status | Verified / Manual Review |

## 6. Unclear License Handling

If the license cannot be identified:

- Mark the resource as `LICENSE-REVIEW-REQUIRED`.
- Do not assume permission for commercial use or redistribution.
- Do not apply a ManavPortfolio license to it.
- Do not distribute it until the licensing status is resolved.
- Record the source and reason for uncertainty.

## 7. Mandatory Pre-Production Gate

Before any design or development begins, perform a licensing compliance check.

The project must not proceed with an imported resource whose intended use is not authorized or whose licensing status remains unresolved.

This applies to both human developers and AI agents.

## 8. Final Compliance Requirement

Before project delivery, verify:

- All imported skills have their licensing information.
- All external assets have appropriate attribution.
- All dependencies have been reviewed.
- Original and third-party ownership are clearly distinguished.
- License files and copyright notices are preserved.
- Project redistribution does not violate any applicable license.

**Non-compliance:** Stop the affected resource's use and request manual review.

---

**Governing principle:**

Every imported resource must bring its identity, origin, ownership, license and attribution requirements into the project. Functionality may be reused only within the permissions granted by its applicable license.

**Maintained by:** ManavPortfolio.in
**Copyright:** © 2026 Manav Tyagi
**Contact:** contact@manavportfolio.in

---

## Enforcement in this repository

- The license registry lives in `LICENSES.md`, `THIRD-PARTY-NOTICES.md`,
  `THIRD-PARTY-LICENSES.md` and `LICENSES/`.
- Resources with unresolved ownership are listed under "Needs manual ownership
  verification" in `THIRD-PARTY-LICENSES.md` and are treated as
  `LICENSE-REVIEW-REQUIRED`.
