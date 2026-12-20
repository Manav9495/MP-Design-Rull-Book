# Project folder templates

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Maintained by Manav Tyagi.

Starter folder structures for new projects, kept in this book next to the skills.
Copy a template into `Projects/`, rename it, and build inside it — the folders
stay, the placeholder files are yours to replace.

The code in these templates is licensed under **PolyForm Noncommercial 1.0.0**
(see the root [`LICENSES.md`](../LICENSES.md)); the documentation is CC BY-NC 4.0.
Commercial use needs a written license from Manav Tyagi.

Required Notice: Copyright © 2026 Manav Tyagi (https://manavportfolio.in)

## Templates

| Template | Use it for | Based on |
|---|---|---|
| [`website-static/`](website-static/README.md) | Multi-page company / clinic / business website (HTML/CSS/JS) | Ayushi, PulseCare, Wallora |
| [`landing-page/`](landing-page/README.md) | One-page product, event or campaign page | Momentra-style sections |
| [`portfolio/`](portfolio/README.md) | Personal portfolio with case studies | manavportfolio.in |
| [`ecommerce/`](ecommerce/README.md) | Storefront: catalogue, product, cart, checkout | — |
| [`web-app-pwa/`](web-app-pwa/README.md) | Installable mobile web app / PWA | PulseCareApp, worknest-app |
| [`dashboard-admin/`](dashboard-admin/README.md) | Admin dashboard / workspace SPA (React + Vite + TS) | TASKFLOW AI |

## How to use

```bash
# from the ManavPortfolio-Design-Rull-Book folder
cp -R templates/website-static "/Users/manavtyagi/Documents/Manav Folder/Projects/MyNewSite"
```

Then:

1. Rename the folder to the project name and `git init` inside it.
2. Replace the placeholder `index.html` (and `main.js` / `style.css` where present).
3. Add skills from this book when the project needs them:

   ```bash
   node scripts/sync-skills.mjs --apply <ProjectName>
   ```

   Skills are never copied by hand — the book stays the source of truth.

## Adding a template

Copy the closest template, adjust its `README.md` (tree + folder purposes), and
add a row to the table above. Keep leaf folders tracked with a `.gitkeep` file.
