<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# Manav-Design-Rull-Book


> **Owned by [Manav Portfolio](https://manavportfolio.in)** — published under the
> manavportfolio.in domain. Personal project by Manav Tyagi. Educational and
> inspirational viewing is welcome; any other use requires prior written
> permission — contact [contact@manavportfolio.in](mailto:contact@manavportfolio.in) first.

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Maintained by Manav Tyagi.

**The second main project after the portfolio itself** and the complete, continuously updateable book of the manavportfolio.in project: a portable record of the portfolio's pages, content, design system, assets, skills and rules, generated from the live source project and kept in sync with a single script.

**It is also the single source of truth for skills across every project.** All projects under `Projects/` consume their skill copies from this book: edit a skill here, run `node scripts/sync-skills.mjs --apply`, and every project is updated. See [`PROJECTS-REGISTRY.md`](docs/PROJECTS-REGISTRY.md) for the project map.

Start with [`docs/FULL-BOOK.md`](docs/FULL-BOOK.md).

---

## What is in the book

| File | What it holds |
|---|---|
| [`docs/FULL-BOOK.md`](docs/FULL-BOOK.md) | The main book (~5.1k lines): project overview, technology + architecture, identity + contact, design system, skills, project rules, page inventory, complete page contents, documentation inventory, SEO/AI discovery, assets + wiring, verification findings and the update workflow |
| [`SKILL-INDEX.md`](docs/SKILL-INDEX.md) | Index of every registered skill (78) with its description and files |
| [`SKILLS.html`](SKILLS.html) | Browsable skill catalogue: every skill with its description, source repo and license, with search and group filters |
| [`CONTENT-INDEX.md`](docs/CONTENT-INDEX.md) | Index of all site content and markdown sources |
| [`PROJECT-INVENTORY.md`](docs/PROJECT-INVENTORY.md) | Full file inventory of the source project with sizes and counts |
| [`PROJECTS-REGISTRY.md`](docs/PROJECTS-REGISTRY.md) | Every project under `Projects/`, the skills it carries, and how skills flow from this book |
| [`ASSETS-INDEX.md`](docs/ASSETS-INDEX.md) | Every image, font and static asset referenced by the site |
| [`UPDATES.md`](docs/UPDATES.md) | Log of regeneration runs |
| [`UPDATE-GUIDE.md`](docs/UPDATE-GUIDE.md) | How to refresh the book safely |
| [`BOOK-STATE.json`](BOOK-STATE.json) | Machine-readable snapshot: source fingerprint, counts, git status at generation time |
| `skills/` | All 78 skills, the canonical copies every project syncs from (`skills-lock.json` kept for provenance) |
| `templates/` | Starter folder formats for new projects: website, landing page, portfolio, e-commerce, web app (PWA) and dashboard — copy one into `Projects/` to start |
| `scripts/update-full-book.mjs` | The generator that rebuilds the book from the source project |
| `scripts/sync-skills.mjs` | Syncs the canonical skills into every project (check / `--apply` / `--import`) |

Counts from the last generation (2026-12-19): **1,580 assets**, **233 project files**, **20 pages**, **78 skills** (1360 skill files after pruning tests, metadata and nested copies).

## Updating the book

```bash
node scripts/update-full-book.mjs --project="/Users/manavtyagi/Documents/My CV"
```

The script re-scans the source project, regenerates `docs/FULL-BOOK.md` and every companion index, and rewrites `BOOK-STATE.json` with a fresh source fingerprint. `sourceFingerprintChangedSincePreviousRun` tells you whether anything actually changed since the last run; `gitStatus` records any uncommitted files in the source project at generation time.

### Syncing skills into every project

```bash
node scripts/sync-skills.mjs            # check all projects (no writes, exit 1 on drift)
node scripts/sync-skills.mjs --apply    # push the book's skills into every project
node scripts/sync-skills.mjs --import   # pull project-only skills into the book
```

Skills registered in `skills-lock.json` with `sourceType: "local"` belong to this book and survive regeneration; everything else in `skills/` is a mirror of the portfolio source. See [`PROJECTS-REGISTRY.md`](docs/PROJECTS-REGISTRY.md) for the full flow.

See [`UPDATE-GUIDE.md`](docs/UPDATE-GUIDE.md) for the full workflow and [`UPDATES.md`](docs/UPDATES.md) for the run history.

## Structure

```
Manav-Design-Rull-Book/
├── SKILLS.html               # Browsable skill catalogue (search + filters)
├── docs/                   # Book chapters (generator output)
│   ├── FULL-BOOK.md        # The book itself
│   ├── SKILL-INDEX.md      # Skills chapter
│   ├── CONTENT-INDEX.md    # Content chapter
│   ├── PROJECT-INVENTORY.md # File inventory
│   ├── PROJECTS-REGISTRY.md # Every project + its skills + the sync flow
│   ├── ASSETS-INDEX.md     # Asset inventory
│   ├── UPDATES.md          # Regeneration log
│   └── UPDATE-GUIDE.md     # How to update
├── BOOK-STATE.json           # Machine-readable snapshot
├── skills-lock.json          # Skill provenance lock (local skills = sourceType "local")
├── scripts/
│   ├── update-full-book.mjs  # The generator
│   └── sync-skills.mjs       # Canonical skills → every project
├── templates/                # Folder formats: website-static, landing-page, portfolio,
│   │                         # ecommerce, web-app-pwa, dashboard-admin (copy to start a project)
└── skills/                   # 78 canonical skills (21st-*, seo-*, hallmark, unslop, light-tunnel, prism, ...)
```

## Notes

- The book is generated output: edit the source project, then re-run the script instead of hand-editing `docs/FULL-BOOK.md`.
- Paths in `BOOK-STATE.json` are absolute to the machine that generated it; the book itself is portable and domain-first (`https://manavportfolio.in/`).
- `skills/` is the canonical skill registry: projects consume copies from here, and this book keeps the only originals.
- Skills are created or updated **here first**, then synced out with `scripts/sync-skills.mjs --apply`. Project-only skills are pulled in with `--import` and registered in `skills-lock.json`.

## License

This repository is **source-available under a mixed-license structure** - it is
not open source. Different kinds of content carry different licenses:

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

- **Original skills and documentation** use **CC BY-NC 4.0** - share and adapt
  with attribution, noncommercial only.
- **Original software and rendering code** uses **PolyForm Noncommercial 1.0.0**
  - run, copy and modify for noncommercial purposes; commercial use needs a
    license.
- **Original proprietary creative assets** (structure, curation, branding,
  compositions) remain under the **ManavPortfolio Proprietary License** -
  reproduction requires written permission.
- **Original illustrations** may use **CC BY-NC-ND 4.0** - no distribution of
  adaptations.
- **Third-party resources** (skills, icons, images, fonts, scripts, libraries)
  keep their **respective original licenses** - see
  [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md) and
  [`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md).

Before reusing any resource, check the individual attribution - several skills
were created by other people. Commercial licensing enquiries go to
**Manav Tyagi** at [contact@manavportfolio.in](mailto:contact@manavportfolio.in).

The complete texts are in [`LICENSES/`](LICENSES/) and the structure is
explained in [`LICENSES.md`](LICENSES.md).

Copyright © 2026 Manav Tyagi · https://manavportfolio.in · contact@manavportfolio.in · Maintained by ManavPortfolio.in

---

**Property of [manavportfolio.in](https://manavportfolio.in)**

## Licences

This repository is governed by the licence in the root [`LICENSE`](LICENSE) file
(ManavPortfolio Proprietary). Other Manav Portfolio licences are maintained on the
portfolio and apply only as described for this project below — they do not all
govern the same files at the same time.

| Licence | How it applies to this project | Details |
| --- | --- | --- |
| ManavPortfolio Proprietary | Book structure, curation, branding and presentation are Manav Portfolio property. Educational and inspirational viewing is welcome; reuse requires prior written permission. | [licensing-proprietary](https://manavportfolio.in/licensing-proprietary.html) |
| PolyForm Noncommercial | Website rendering code for this book may be run, copied and modified for noncommercial purposes. Commercial use requires prior written permission. | [licensing-polyform](https://manavportfolio.in/licensing-polyform.html) |
| CC BY-NC 4.0 | The skills and prompt collections in this repository are shared under CC BY-NC 4.0 — reuse noncommercially with attribution to Manav Portfolio. | [licensing-cc-by-nc](https://manavportfolio.in/licensing-cc-by-nc.html) |
| CC BY-NC-ND 4.0 | Reference only — applies to original illustrations if any are added to this repository. | [licensing-cc-by-nc-nd](https://manavportfolio.in/licensing-cc-by-nc-nd.html) |

For licensing or collaboration enquiries, write to
[contact@manavportfolio.in](mailto:contact@manavportfolio.in).

