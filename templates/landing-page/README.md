# Landing page

Single-page site: hero, features, proof, pricing, FAQ and a call to action.
Use for product launches, events and campaigns.

## Copy it

```bash
cp -R templates/landing-page "/Users/manavtyagi/Documents/Manav Folder/Projects/<ProjectName>"
```

## Folder format

```
landing-page/
├── index.html            # The whole page (placeholder — replace)
├── sections/             # One HTML fragment per section: hero.html, pricing.html, faq.html, …
├── css/
│   ├── style.css         # Tokens, base and section styles for the page
│   └── components/       # Buttons, cards, nav, footer styles
├── js/
│   ├── main.js           # Entry point: scroll reveal, FAQ accordion, form handling
│   └── components/       # One file per interactive widget
└── assets/
    ├── images/           # Hero visual, product shots, avatars (WebP preferred)
    └── fonts/            # Self-hosted font files
```

## Rules

- Everything visible lives on `index.html`; `sections/` holds the fragments it
  is assembled from, so each section can be edited on its own.
- Keep the page to one scroll: hero → value → proof → pricing → FAQ → CTA.
- Forms post to the project's own endpoint; never fake a submit handler.
