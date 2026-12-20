# Projects Registry

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Maintained by Manav Tyagi.

Snapshot of every project under `Projects/` and the skills each one carries. The
portfolio (`manavportfolio.in`) is the main project; **this rull book is the second
main thing** and the single source of truth for skills. Projects keep managed
copies, never originals.

- Projects root: `/Users/manavtyagi/Documents/Manav Folder/Projects`
- Recorded: 2026-12-18 (commit dates from each repo's latest commit)
- Skill sync: `node scripts/sync-skills.mjs` (check) · `--apply` (write into projects) · `--import` (pull project-only skills into the book)

## How skills flow

```
                 ┌────────────────────────────────────────────┐
   new skill ──► │  Manav-Design-Rull-Book/skills/            │ ◄── --import
                 │  (canonical registry, skills-lock.json)    │
                 └───────────────────┬────────────────────────┘
                                     │  scripts/sync-skills.mjs --apply
        ┌───────────────┬────────────┼────────────┬────────────────┐
        ▼               ▼            ▼            ▼                ▼
     Ayushi         Wallora      PulseCare    WorkNest     ...every other project
```

1. A skill is created or updated **here first** (or imported from a project with `--import`).
2. Register it in `skills-lock.json` (`sourceType: "local"` for skills owned by this book).
3. Run `node scripts/sync-skills.mjs --apply` to push it into every project copy.
4. Projects never edit their `skills/` copies by hand; changes go to the book and sync out.

## Projects

| Project | What it is | Skills | Skill locations | Latest recorded commit |
| --- | --- | ---: | --- | --- |
| **Manav-Design-Rull-Book** (this book) | Canonical skill registry + complete book of the portfolio | 64 | `skills/` | 2026-12-18 · [Manav9495/Manav-Design-Rull-Book](https://github.com/Manav9495/Manav-Design-Rull-Book) |
| Ayushi | Ayushi Elevators company website (static HTML/CSS/JS) | 2 + 2 | `skills/` (light-tunnel, prism), `.agents/skills/` (apple-design, gravitas), `skills-lock.json` | 2026-12-18 · add light-tunnel and prism skills |
| Manav A.I. | Private local AI assistant (Ollama, frontend + backend) | 2 | `skills/` | 2026-12-18 · merge from GitHub |
| Momentra | Event booking website | 2 | `skills/` | 2026-12-18 · add LightTunnel and Prism skills |
| PulseCare | Clinic website (multi-page) | 2 | `skills/` | 2026-12-18 · add light-tunnel and prism skills |
| PulseCareApp | PulseCare web app / PWA | 61 | `skills/`, `skills-lock.json` (59) | 2026-12-18 · add skills, update docs |
| TASKFLOW AI | TaskFlow AI workspace SPA (React 19 + TypeScript + Vite + Tailwind) | 2 | `skills/` | 2026-12-18 · README and skill modules |
| Wallora | Wallora wallpaper site (LightTunnel backdrop, `AGENTS.md` rules) | 2 | `skills/` | 2026-12-18 · remove deprecated opencode skills refs |
| WorkNest | WorkNest co-working website | 17 | `skills/` | 2026-12-18 · add skills, remove opencode config |
| worknest-app | WorkNest web app / PWA | 61 | `skills/`, `skills-lock.json` (59) | 2026-12-18 · add skills, remove opencode config |
| manav-chambers | Manav Chambers law-firm site (fictional firm) | 2 | `skills/` | 2026-12-18 · add LightTunnel and Prism skills |
| manavportfolio design university | MPDU design-university site | 2 | `skills/` | 2026-12-18 · add light-tunnel and prism skills |
| FinPulse CRM Interprise Dashboard | FinPulse CRM enterprise finance dashboard (static HTML/CSS/JS, vanilla SPA; loans, credit cards, insurance, KYC, API usage) | 81 (79 unique) | `skills/` (79), `.agents/skills/` (apple-design, gravitas), `skills-lock.json` | 2026-12-21 · full skill set + licensing kit (LICENSE, NOTICE.md, CODEOWNERS, owner markers) installed |

## Skill coverage

- **Everywhere (2):** `light-tunnel`, `prism` — the custom WebGL2 backdrops, present in all 11 projects.
- **Full set (61):** PulseCareApp, worknest-app.
- **Partial set (17):** WorkNest (21st-*, apple-design, astryx, hairline-*, hallmark, light-tunnel, prism, unslop).
- **Extra agent skills:** Ayushi also carries `apple-design` and `gravitas` in `.agents/skills/`.

## Known exceptions

- `WorkNest/skills/apple-design` is a different, fuller variant (web-build, tokens, pt-BR copy, extra scripts) than the book's upstream install. The sync script leaves it untouched unless run with `--force`; decide which variant becomes canonical before forcing.
- **FinPulse CRM Interprise Dashboard** carries the full skill set (79 in `skills/` + `apple-design`/`gravitas` also in `.agents/skills/`) per owner request 2026-12-21, even though the dark `light-tunnel`/`prism` backdrops it contains are not used in its light purple-on-lavender theme. Code follows the portfolio `design-rule.md` layering (common CSS/JS first, tokens first) in vanilla static form rather than the `dashboard-admin` React template. Licensing: ManavPortfolio Proprietary `LICENSE` + `NOTICE.md` + `CODEOWNERS` + stamped owner markers (`scripts/verify-ownership.py`).
