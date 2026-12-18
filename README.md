# Manav-Design-Rull-Book

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Maintained by Manav Tyagi.

**The second main project after the portfolio itself** and the complete, continuously updateable book of the manavportfolio.in project: a portable record of the portfolio's pages, content, design system, assets, skills and rules, generated from the live source project and kept in sync with a single script.

**It is also the single source of truth for skills across every project.** All projects under `Projects/` consume their skill copies from this book: edit a skill here, run `node scripts/sync-skills.mjs --apply`, and every project is updated. See [`PROJECTS-REGISTRY.md`](PROJECTS-REGISTRY.md) for the project map.

Start with [`FULL-BOOK.md`](FULL-BOOK.md).

---

## What is in the book

| File | What it holds |
|---|---|
| [`FULL-BOOK.md`](FULL-BOOK.md) | The main book (~5.1k lines): project overview, technology + architecture, identity + contact, design system, skills, project rules, page inventory, complete page contents, documentation inventory, SEO/AI discovery, assets + wiring, verification findings and the update workflow |
| [`SKILL-INDEX.md`](SKILL-INDEX.md) | Index of every registered skill (61) with its description and files |
| [`SKILLS.html`](SKILLS.html) | Browsable skill catalogue: every skill with its description, source repo and license, with search and group filters |
| [`CONTENT-INDEX.md`](CONTENT-INDEX.md) | Index of all site content and markdown sources |
| [`PROJECT-INVENTORY.md`](PROJECT-INVENTORY.md) | Full file inventory of the source project with sizes and counts |
| [`PROJECTS-REGISTRY.md`](PROJECTS-REGISTRY.md) | Every project under `Projects/`, the skills it carries, and how skills flow from this book |
| [`ASSETS-INDEX.md`](ASSETS-INDEX.md) | Every image, font and static asset referenced by the site |
| [`UPDATES.md`](UPDATES.md) | Log of regeneration runs |
| [`UPDATE-GUIDE.md`](UPDATE-GUIDE.md) | How to refresh the book safely |
| [`BOOK-STATE.json`](BOOK-STATE.json) | Machine-readable snapshot: source fingerprint, counts, git status at generation time |
| `skills/` | All 61 skills, the canonical copies every project syncs from (`skills-lock.json` kept for provenance) |
| `scripts/update-full-book.mjs` | The generator that rebuilds the book from the source project |
| `scripts/sync-skills.mjs` | Syncs the canonical skills into every project (check / `--apply` / `--import`) |

Counts from the last generation (2026-12-18): **1,378 assets**, **200 project files**, **15 pages**, **61 skills** (872 skill files after pruning tests, metadata and nested copies).

## Updating the book

```bash
node scripts/update-full-book.mjs --project="/Users/manavtyagi/Documents/My CV"
```

The script re-scans the source project, regenerates `FULL-BOOK.md` and every companion index, and rewrites `BOOK-STATE.json` with a fresh source fingerprint. `sourceFingerprintChangedSincePreviousRun` tells you whether anything actually changed since the last run; `gitStatus` records any uncommitted files in the source project at generation time.

### Syncing skills into every project

```bash
node scripts/sync-skills.mjs            # check all projects (no writes, exit 1 on drift)
node scripts/sync-skills.mjs --apply    # push the book's skills into every project
node scripts/sync-skills.mjs --import   # pull project-only skills into the book
```

Skills registered in `skills-lock.json` with `sourceType: "local"` belong to this book and survive regeneration; everything else in `skills/` is a mirror of the portfolio source. See [`PROJECTS-REGISTRY.md`](PROJECTS-REGISTRY.md) for the full flow.

See [`UPDATE-GUIDE.md`](UPDATE-GUIDE.md) for the full workflow and [`UPDATES.md`](UPDATES.md) for the run history.

## Structure

```
Manav-Design-Rull-Book/
├── FULL-BOOK.md              # The book itself
├── SKILL-INDEX.md            # Skills chapter
├── SKILLS.html               # Browsable skill catalogue (search + filters)
├── CONTENT-INDEX.md          # Content chapter
├── PROJECT-INVENTORY.md      # File inventory
├── PROJECTS-REGISTRY.md      # Every project + its skills + the sync flow
├── ASSETS-INDEX.md           # Asset inventory
├── UPDATES.md                # Regeneration log
├── UPDATE-GUIDE.md           # How to update
├── BOOK-STATE.json           # Machine-readable snapshot
├── skills-lock.json          # Skill provenance lock (local skills = sourceType "local")
├── scripts/
│   ├── update-full-book.mjs  # The generator
│   └── sync-skills.mjs       # Canonical skills → every project
└── skills/                   # 61 canonical skills (21st-*, seo-*, hallmark, unslop, light-tunnel, prism, ...)
```

## Notes

- The book is generated output: edit the source project, then re-run the script instead of hand-editing `FULL-BOOK.md`.
- Paths in `BOOK-STATE.json` are absolute to the machine that generated it; the book itself is portable and domain-first (`https://manavportfolio.in/`).
- `skills/` is the canonical skill registry: projects consume copies from here, and this book keeps the only originals.
- Skills are created or updated **here first**, then synced out with `scripts/sync-skills.mjs --apply`. Project-only skills are pulled in with `--import` and registered in `skills-lock.json`.

## License

© Manav Tyagi. All rights reserved. The book documents proprietary work; the skills inside it keep their own upstream licenses (see each skill folder).

---

**Property of [manavportfolio.in](https://manavportfolio.in)**
