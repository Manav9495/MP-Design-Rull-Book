# Portfolio

Personal portfolio with a home page and long-form case studies, following the
manavportfolio.in shape.

## Copy it

```bash
cp -R templates/portfolio "/Users/manavtyagi/Documents/Manav Folder/Projects/<ProjectName>"
```

## Folder format

```
portfolio/
├── index.html            # Home: hero, selected work, about, contact
├── case-study/           # One file per project: <slug>.html
├── partials/             # Header, sidebar/nav and footer fragments
├── css/
│   ├── common.css        # Design tokens and shared styles
│   ├── components/       # Cards, buttons, nav, footer styles
│   └── pages/            # home.css, case-study.css, contact.css, …
├── js/
│   ├── main.js           # Entry point: nav, scroll effects, shared behaviour
│   └── components/       # Sliders, lightboxes, text loops, …
└── assets/
    ├── images/           # Portrait, project shots, certificates (WebP preferred)
    ├── fonts/            # Self-hosted font files
    └── icons/            # Logo, favicon, social icons (SVG)
```

## Rules

- Every case study is its own page in `case-study/<slug>.html` and follows the
  same section order: summary → problem → process → outcome → next project.
- The home page only previews work; depth lives on the case-study pages.
- Portrait and logo assets live in `assets/` with the icons, never inline
  base64 in the HTML.
