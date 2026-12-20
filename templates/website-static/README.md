# Website (static)

Multi-page marketing / company website in plain HTML, CSS and JavaScript —
no build step. Use for business sites like Ayushi Elevators or PulseCare.

## Copy it

```bash
cp -R templates/website-static "/Users/manavtyagi/Documents/Manav Folder/Projects/<ProjectName>"
```

## Folder format

```
website-static/
├── index.html            # Home page (placeholder — replace)
├── pages/                # Extra pages: about.html, services.html, contact.html, …
├── partials/             # Reused header / footer / nav fragments
├── legal/                # privacy-policy.html, terms.html, disclaimer.html, …
├── css/
│   ├── common.css        # Design tokens, base, utilities (shared by all pages)
│   ├── components/       # One file per component: header.css, buttons.css, cards.css, …
│   └── pages/            # One file per page: home.css, about.css, …
├── js/
│   ├── main.js           # Entry point: nav, reveal animations, shared behaviour
│   └── components/       # One file per widget: slider.js, form.js, modal.js, …
├── assets/
│   ├── images/           # Photos and illustrations (WebP preferred)
│   ├── fonts/            # Self-hosted font files
│   └── icons/            # SVG icons and the favicon
└── skills/               # Managed copies from the rule book — sync, never edit by hand
```

## Rules

- Page CSS lives in `css/pages/<page>.css`; shared design-system CSS lives in
  `css/common.css` and `css/components/`.
- Repeated markup (nav, footer) goes in `partials/` and is stitched in, so a
  footer change is made once.
- Legal pages always go in `legal/`, never at the root.
- Get skills with `node scripts/sync-skills.mjs --apply <ProjectName>` from the book.
