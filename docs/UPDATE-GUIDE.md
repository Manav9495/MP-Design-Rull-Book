# Continuously Updating This Full Book

## One command

```bash
node scripts/update-full-book.mjs --project="/Users/manavtyagi/Documents/My CV"
```

The source project is only read. This book is rebuilt outside it.

## Environment override

```bash
PROJECT_SOURCE="/Users/manavtyagi/Documents/My CV" node scripts/update-full-book.mjs
```

## Generated outputs

- `FULL-BOOK.md`
- `SKILL-INDEX.md`
- `CONTENT-INDEX.md`
- `PROJECT-INVENTORY.md`
- `ASSETS-INDEX.md`
- `BOOK-STATE.json`
- `UPDATES.md`
- `skills/` (merged: source skills + the book's own local skills, then pruned of tests/metadata/nested copies)
- `project-snapshot/` only when you pass `--snapshot` (a full copy of the source project, 15 MB+; off by default)

## Skills: this book is the source of truth

Skills live here and are copied into the projects, never the other way around.

```bash
# 1. Check every project against the book (no writes; exits 1 on drift)
node scripts/sync-skills.mjs

# 2. Push the book's skills into every project
node scripts/sync-skills.mjs --apply

# 3. Or only named projects
node scripts/sync-skills.mjs --apply Wallora WorkNest

# 4. Pull a project-only skill into the book (then register it in skills-lock.json)
node scripts/sync-skills.mjs --import

# 5. Override the projects root (default: sibling of this book)
node scripts/sync-skills.mjs --projects="/path/to/Projects"
```

Rules:

- Edit a skill **in this book** (`skills/<id>/`), then sync out.
- Skills with `sourceType: "local"` in `skills-lock.json` belong to the book and survive `update-full-book.mjs`.
- `WorkNest/skills/apple-design` is a known variant and is protected from sync unless `--force` is passed.
- After syncing into projects, commit each project repo.

## Update checklist

- [ ] Source changes saved
- [ ] Source checks run
- [ ] Run updater
- [ ] Inspect generated diffs
- [ ] Review update log
- [ ] Verify no secrets were included
- [ ] Verify no pages, sections, IDs, classes, links, images, skills, references, or docs disappeared
- [ ] Re-render affected pages
- [ ] Re-run accessibility, responsive, SEO, contrast, keyboard, reduced-motion checks

## Notes

The generated update log is append-only. Manual notes can be added. Re-running replaces only generated snapshots and generated inventory chapters; it does not delete manual `UPDATES.md` entries.

No build step is needed for the website. No extra packages are needed for this book.
