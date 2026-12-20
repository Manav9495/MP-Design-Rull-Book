# Web app (PWA)

Installable mobile web app: app shell, bottom navigation, screens, sheets and
offline caching — the PulseCareApp / worknest-app shape.

## Copy it

```bash
cp -R templates/web-app-pwa "/Users/manavtyagi/Documents/Manav Folder/Projects/<ProjectName>"
```

## Folder format

```
web-app-pwa/
├── index.html            # App shell: header, <main id="screen">, bottom nav, sheets root
├── offline.html          # Offline fallback page (shown when the cache misses)
├── manifest.webmanifest  # Name, icons, theme and display mode for "Add to Home Screen"
├── sw.js                 # Service worker: precache shell, cache-first assets
├── css/
│   └── style.css         # Tokens, shell layout, screen and component styles
├── js/
│   ├── app.js            # Entry point: router boot, auth gate, theme
│   ├── router.js         # Hash/screen routing between screens
│   ├── components/       # Reusable UI: cards, sheets, lists, forms, …
│   ├── screens/          # One module per screen: home.js, detail.js, booking.js, …
│   ├── services/         # API/auth clients: api.js, auth.js, storage.js
│   ├── store.js          # App state (cart, session, preferences)
│   └── utils/            # formatters.js, dates.js, dom.js, …
└── assets/
    ├── icons/            # App icon set (192, 512, maskable, apple-touch)
    └── images/           # Screen imagery (WebP)
```

## Rules

- One screen = one module in `js/screens/`; the shell in `index.html` never
  grows page markup.
- All network/data access goes through `js/services/`; screens render state
  from `js/store.js`.
- Bump the service-worker cache version on every release so installed apps update.
- Keep an `offline.html` — a blank offline screen reads as broken.
