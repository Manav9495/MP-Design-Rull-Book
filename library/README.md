# MP Design Rule Book · Skill Library

The three-column, searchable Skill Library served by the repository root
`index.html`. It is generated from the actual repository registry, not from a
hand-written list.

- **Entry point:** [`../index.html`](../index.html)
- **Data:** `data/library.js` plus lazy `data/skills/<id>.js` chunks
- **Generator:** [`../scripts/build-skill-library.mjs`](../scripts/build-skill-library.mjs)

## What it reads

| Source | Used for |
|---|---|
| `skills-lock.json` | Skill ids, source repositories, commits, install paths and modes |
| `skills/*/SKILL.md` | Names, descriptions, full documentation and code examples |
| `skills/*/**` | File trees, references, scripts, agents, media and template metadata |
| `THIRD-PARTY-NOTICES.md` | Upstream creators, copyright holders, attribution and license text paths |
| `THIRD-PARTY-LICENSES.md` | Directory-wise license record and ownership-review flags |
| `LICENSES.md`, `LICENSES/`, `LICENSE`, `NOTICE` | Manav Portfolio license family and stored upstream texts |
| `docs/`, `templates/`, `scripts/`, `assets/skill-art/`, `index.html` | Book resources |

Counts are computed at build time. Nothing in the navigation is hardcoded, and a
library or skill that is not in the registry is not shown.

## Regenerate

From the repository root:

```bash
node scripts/build-skill-library.mjs
```

This rewrites `data/library.js` and every `data/skills/*.js` chunk. Do not edit
those files by hand. Edit the library shell (root `index.html`), the interface
(`app.js`, `styles.css`) or the generator instead.

## Layout

```text
library/
├── styles.css                  # Design system and responsive layout
├── app.js                      # Routing, trees, filters, palette, views
├── README.md
├── assets/
│   └── mp-logo.svg             # Manav Portfolio wordmark
└── data/
    ├── library.js              # Metadata, libraries, resources, licensing
    └── skills/
        └── <skill-id>.js       # Lazy documentation + file contents per skill
```

## Behavior

- Desktop uses the Atlas overview: navigation and content. Skill and file pages
  add the inspector as a third column.
- At 1240 px and below the inspector becomes a drawer; at 900 px and below the
  sidebar becomes a drawer as well.
- `⌘K` / `Ctrl+K` or `/` opens the command palette.
- Deep trees are expanded lazily. A path such as
  `React Bits → references → src → content → TextAnimations → SplitText`
  is read from the real file tree.
- File chunks load with a classic script tag, so the library also works when
  the root `index.html` is opened directly from disk.

## Licensing

This library keeps the repository's mixed-license structure visible instead of
collapsing it into one notice.

- Original Manav Portfolio material follows the repository map in
  [`../LICENSES.md`](../LICENSES.md): ManavPortfolio Proprietary for structure and
  curation, CC BY-NC 4.0 for original skills and documentation, PolyForm
  Noncommercial 1.0.0 for rendering code, and CC BY-NC-ND 4.0 for original
  illustrations and icons.
- Every imported skill keeps its upstream license, copyright notice and
  attribution. The library displays them per skill and in the Licensing view.
  Nothing here relicenses third-party work.
- The interface uses system fonts and hand-written SVG icons. It imports no
  external font, icon set or UI framework.
- The MP wordmark in `assets/mp-logo.svg` is Manav Portfolio's own brand asset,
  reused from the original Skill Atlas; it stays under the ManavPortfolio Proprietary
  License.
- Resources flagged in `THIRD-PARTY-LICENSES.md` as needing ownership
  verification stay flagged in the library.

Copyright © 2026 Manav Tyagi · https://manavportfolio.in · contact@manavportfolio.in
Maintained by ManavPortfolio.in
