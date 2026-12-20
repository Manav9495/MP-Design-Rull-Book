---
name: Project Licensing
description: Choose and install the right license for a new or existing project - ManavPortfolio Proprietary, PolyForm Noncommercial, CC BY-NC or CC BY-NC-ND - with LICENSE and NOTICE files, the manavportfolio.in ownership line, client-work exceptions and third-party credits. Use when starting a project, publishing a repo, adding icons or illustrations, or deciding whether others may reuse the work.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Project Licensing

> **Mandatory first rule:** apply
> [`references/MDB-IP-001-LICENSE-IP-COMPLIANCE.md`](references/MDB-IP-001-LICENSE-IP-COMPLIANCE.md)
> before importing or reusing any resource. Every imported resource keeps its
> own license and attribution.

Every project in this book ships with an explicit license. No project is left
"unlicensed" (which legally means all rights reserved, but says nothing to the
person reading it).

## The ownership line

Always use the same line in every file:

```text
Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in
```

## Content-level licensing

Inside any project, rights are split by content type:

| Content | License |
|---|---|
| Book structure and original curation | ManavPortfolio Proprietary |
| Original AI Agent Skills | CC BY-NC 4.0 |
| Original prompts and instructions | CC BY-NC 4.0 |
| Original design guidelines | CC BY-NC 4.0 |
| Website rendering code | PolyForm Noncommercial 1.0.0 |
| Original illustrations | CC BY-NC-ND 4.0 |
| Original icons | CC BY-NC-ND 4.0 |
| Third-party icons | Their original licenses |
| Third-party images | Their original licenses |
| Third-party fonts | Their original licenses |
| External scripts and libraries | Their original licenses |

The project-level table below picks the primary `LICENSE` file for a project;
this table decides which rights apply to which files and is what `NOTICE.md`
should spell out.

## Decision table

| What the project is | License | References file |
|---|---|---|
| Client / commissioned work (the client owns the site) | Proprietary to the client, design credit to Manav | write a custom `LICENSE` |
| Portfolio, case studies, concept brands, design systems | ManavPortfolio Proprietary | `references/ManavPortfolio-Proprietary.txt` |
| Personal website or web/React app | PolyForm Noncommercial 1.0.0 | `references/PolyForm-Noncommercial-1.0.0.txt` |
| AI agent skills and prompt collections | CC BY-NC 4.0 | `references/CC-BY-NC-4.0.txt` |
| Original illustrations, icons, artwork | CC BY-NC-ND 4.0 | `references/CC-BY-NC-ND-4.0.txt` |

The license set is manavportfolio's own: there is **no MIT**. Even a repo meant
for reuse uses one of the manavportfolio licenses.

Rules of thumb:
- If someone paid for it, they own it. Never attach an open license.
- If it is a live website or app of yours: PolyForm Noncommercial.
- If it is a study, concept or design system: ManavPortfolio Proprietary.
- If it is something people are meant to *learn from or run with an agent*:
  CC BY-NC 4.0.
- Illustrations are always CC BY-NC-ND on top of the code license - credit
  required, no commercial use, no derivatives.

## What to put in a project

```text
LICENSE            the applicable license text, with an "Applies to" header
NOTICE.md          design assets, fonts and third-party code credits
```

`LICENSE` header format (project name and description first, then the license
text unchanged):

```text
Project: <project name>
Description: <one line - what the project is>

Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in

<full license text follows, copied exactly from references/>
```

`NOTICE.md` minimum:

```markdown
# Notices - <project>

## Design assets
Icons, illustrations, graphics and imagery:
Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in
Licensed CC BY-NC-ND 4.0 - credit "Design by Manav Tyagi (manavportfolio.in)",
no commercial use, no derivatives.

## Fonts / third-party
<font name> - SIL OFL 1.1 · <library> - <license>
```

## New project rule

Every time a project is created, before its first commit:

1. Pick the license from the decision table above.
2. Copy the matching reference file exactly.
3. Change **only the project name and description** in the header. Keep the
   copyright line exactly as it is.
4. Never edit, shorten, reorder or reword the license text itself.
5. Add `NOTICE.md` for assets and third-party credits.
6. Link the license from the README.

If the project changes type later (a demo becomes client work), switch to the
right license the same way: replace the file and adapt only the description.

## Workflow

1. Identify the project type in the table above.
2. Copy the matching reference into `LICENSE` and adapt the Project /
   Description header.
3. Add `NOTICE.md` with the asset line and any third-party credits.
4. Point to it from the README (and the site footer if there is one).
5. For client work, write a custom LICENSE naming the client as owner and
   Manav as designer/developer, with the credit line and contact email.
6. Re-check when a project changes nature (demo becomes client work, etc.).

## Never

- Never leave a project with no license file.
- Never put an open license on client work.
- Never remove a third-party notice (fonts, React Bits, bundled skills).
- Never claim ownership of assets you did not make.
- Never paste a license text from memory - copy it from `references/`.

## References

- `references/MDB-IP-001-LICENSE-IP-COMPLIANCE.md` - mandatory license/IP
  compliance rule (runs first)
- `references/ManavPortfolio-Proprietary.txt`
- `references/PolyForm-Noncommercial-1.0.0.txt`
- `references/CC-BY-NC-4.0.txt`
- `references/CC-BY-NC-ND-4.0.txt`

The source of these texts is manavportfolio.in's My CV project
(https://github.com/Manav9495/My-CV - `LICENSE` + `licences/`).
