# Dashboard / admin app

Admin dashboard or workspace SPA in React + TypeScript + Vite + Tailwind —
the TASKFLOW AI shape. Folder format only; scaffold the app with Vite inside
this structure (or copy an existing dashboard repo and reshape it).

## Copy it

```bash
cp -R templates/dashboard-admin "/Users/manavtyagi/Documents/Manav Folder/Projects/<ProjectName>"
# then scaffold the Vite app into it, e.g.:
npm create vite@latest . -- --template react-ts
```

## Folder format

```
dashboard-admin/
├── index.html            # Vite entry (title, meta, root div)
├── public/               # Favicon, robots.txt, static files served as-is
└── src/
    ├── main.tsx          # App boot: router, providers, global styles
    ├── App.tsx           # Route table and shell assembly
    ├── pages/            # One file per route: Overview.tsx, Tasks.tsx, Settings.tsx, …
    ├── components/
    │   ├── ui/           # Primitives: Button, Input, Dialog, Tabs, …
    │   ├── layout/       # Sidebar, Topbar, Shell, Breadcrumbs
    │   ├── charts/       # Chart wrappers (one per chart type)
    │   └── tables/       # DataTable, pagination, column helpers
    ├── hooks/            # use*.ts hooks: useDebounce, useAuth, useMediaQuery, …
    ├── store/            # Client state: slices per domain (auth, tasks, ui)
    ├── services/         # API layer: apiClient.ts, *Service.ts per resource
    ├── utils/            # formatters, cn(), dates, constants
    ├── types/            # Shared TypeScript types and API contracts
    └── assets/           # Images and fonts imported by components
```

## Rules

- A **page** assembles components; it never owns raw API calls — those live in
  `services/`, state in `store/`, reusable logic in `hooks/`.
- Primitives in `components/ui/` stay dependency-free of pages and services.
- Types shared across domains go in `types/`; page-local types stay in the page.
- Keep `public/` for files that must keep their URL (favicon, `robots.txt`).
