# Updates

Continuously appended sync + verification log.

## 2026-12-11T07:02:09.875Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 10
- Registered skills: 59
- Skill `SKILL.md` files incl. nested copies: 61
- Total skill files: 1178
- Snapshot files: 160
- Project Markdown outside skills: 3
- Source fingerprint: `a2d6a2f05fb9af40a81806270605b6b2a82aa9a11d7003ae36b909ba907ce8d4`
- Fingerprint changed since previous run: initial run
- Regenerated: FULL-BOOK.md, SKILL-INDEX.md, CONTENT-INDEX.md, PROJECT-INVENTORY.md, ASSETS-INDEX.md, BOOK-STATE.json, project-snapshot/, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
M case-study/canopy-paws.html
 M case-study/dsk-legal.html
 M case-study/taskflow-ai.html
 M contact.html
 M css/all-css-files/case-study-v2.css
 M css/all-css-files/portfolio.css
 M css/common-css/common.css
 M index.html
 M llms.txt
 M projects.html
```

## 2026-12-11T07:03:37.536Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 10
- Registered skills: 59
- Skill `SKILL.md` files incl. nested copies: 61
- Total skill files: 1178
- Snapshot files: 160
- Project Markdown outside skills: 3
- Source fingerprint: `ba175b9efdb1e435fafb4d34fe273f28da1aa79f40e28a73056315ca33505077`
- Fingerprint changed since previous run: yes
- Regenerated: FULL-BOOK.md, SKILL-INDEX.md, CONTENT-INDEX.md, PROJECT-INVENTORY.md, ASSETS-INDEX.md, BOOK-STATE.json, project-snapshot/, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
M case-study/canopy-paws.html
 M case-study/dsk-legal.html
 M case-study/taskflow-ai.html
 M contact.html
 M css/all-css-files/case-study-v2.css
 M css/all-css-files/portfolio.css
 M css/common-css/common.css
 M index.html
 M llms.txt
 M projects.html
```

## 2026-12-11T07:07:02.542Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 10
- Registered skills: 59
- Skill `SKILL.md` files incl. nested copies: 61
- Total skill files: 1178
- Snapshot files: 160
- Project Markdown outside skills: 3
- Source fingerprint: `ba175b9efdb1e435fafb4d34fe273f28da1aa79f40e28a73056315ca33505077`
- Fingerprint changed since previous run: no
- Regenerated: FULL-BOOK.md, SKILL-INDEX.md, CONTENT-INDEX.md, PROJECT-INVENTORY.md, ASSETS-INDEX.md, BOOK-STATE.json, project-snapshot/, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
M case-study/canopy-paws.html
 M case-study/dsk-legal.html
 M case-study/taskflow-ai.html
 M contact.html
 M css/all-css-files/case-study-v2.css
 M css/all-css-files/portfolio.css
 M css/common-css/common.css
 M index.html
 M llms.txt
 M projects.html
```

## 2026-12-18 — Manual skill additions from Wallora

- Added `skills/prism/` and `skills/light-tunnel/` (copied from `Projects/Wallora/skills/`).
- `prism` is the archived Prism WebGL backdrop; `light-tunnel` is the LightTunnel backdrop (vanilla port, upstream React Bits JS+CSS source and props).
- These were added manually because the source project was not changed. A future `update-full-book.mjs` run mirrors `skills/` from the source project's `.agents/skills` and will drop them unless they are also installed there.
- `SKILL-INDEX.md`, `skills-lock.json` and the counts in `README.md`/`BOOK-STATE.json` were not regenerated.

## 2026-12-18 — Rull book becomes the canonical skill registry

- Registered `light-tunnel` and `prism` in `skills-lock.json` as book-owned skills (`sourceType: "local"`, source `manavportfolio/rull-book`). Registry now holds 61 skills.
- `scripts/update-full-book.mjs` now **merges** the source project's skills instead of wiping `skills/`: local skills survive regeneration, and `skills-lock.json` is merged (source entries win, local entries are kept).
- `README.md` and `UPDATE-GUIDE.md` are only generated when missing, so hand-maintained notes are no longer overwritten.
- Added `scripts/sync-skills.mjs`: checks, pushes (`--apply`) and imports (`--import`) skills between this book and every project under `Projects/`.
- Added `PROJECTS-REGISTRY.md`: every project, its skills and locations, and the sync flow.
- Direction of truth reversed: projects consume skill copies from this book; new skills or updates are made here first (Wallora's AGENTS.md updated accordingly).

## 2026-12-18T13:31:17.761Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 15
- Registered skills: 61
- Skill `SKILL.md` files incl. nested copies: 63
- Total skill files: 1186
- Snapshot files: 200
- Project Markdown outside skills: 3
- Source fingerprint: `c81bcc1d2b5ab9eb4f9bb3bdd381b53809a9f987543b7c68feea0a45caaa1e44`
- Fingerprint changed since previous run: yes
- Regenerated: FULL-BOOK.md, SKILL-INDEX.md, CONTENT-INDEX.md, PROJECT-INVENTORY.md, ASSETS-INDEX.md, BOOK-STATE.json, project-snapshot/, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```

## 2026-12-18T14:15:20.115Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 15
- Registered skills: 61
- Skill `SKILL.md` files incl. nested copies: 61
- Total skill files: 872
- Skill files pruned: 184 entries, 3103411 bytes
- Project Markdown outside skills: 3
- Source fingerprint: `376de143ba994775a177216de33aeb6f4489d4859891f5a8806654a827a7e41c`
- Fingerprint changed since previous run: yes
- Regenerated: FULL-BOOK.md, SKILL-INDEX.md, CONTENT-INDEX.md, PROJECT-INVENTORY.md, ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```

## 2026-12-18T14:16:07.777Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 15
- Registered skills: 61
- Skill `SKILL.md` files incl. nested copies: 61
- Total skill files: 872
- Skill files pruned: 184 entries, 3103411 bytes
- Project Markdown outside skills: 3
- Source fingerprint: `376de143ba994775a177216de33aeb6f4489d4859891f5a8806654a827a7e41c`
- Fingerprint changed since previous run: no
- Regenerated: FULL-BOOK.md, SKILL-INDEX.md, CONTENT-INDEX.md, PROJECT-INVENTORY.md, ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```

## 2026-12-18T17:19:55.891Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 15
- Registered skills: 62
- Skill `SKILL.md` files incl. nested copies: 62
- Total skill files: 875
- Skill files pruned: 184 entries, 3103411 bytes
- Project Markdown outside skills: 3
- Source fingerprint: `45296852c95d520b3c4da8dbabd4f3ff6c847a309600051861191767b966e41f`
- Fingerprint changed since previous run: yes
- Regenerated: FULL-BOOK.md, SKILL-INDEX.md, CONTENT-INDEX.md, PROJECT-INVENTORY.md, ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```

## 2026-12-18T17:37:01.161Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 15
- Registered skills: 63
- Skill `SKILL.md` files incl. nested copies: 63
- Total skill files: 877
- Skill files pruned: 184 entries, 3103411 bytes
- Project Markdown outside skills: 3
- Source fingerprint: `c15538cb98b9ff7513d9e4e63d62e68157dc1484d62d27c1d976b9116689ff00`
- Fingerprint changed since previous run: yes
- Regenerated: FULL-BOOK.md, SKILL-INDEX.md, CONTENT-INDEX.md, PROJECT-INVENTORY.md, ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```

## 2026-12-18T17:38:41.505Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 15
- Registered skills: 63
- Skill `SKILL.md` files incl. nested copies: 63
- Total skill files: 877
- Skill files pruned: 184 entries, 3103411 bytes
- Project Markdown outside skills: 3
- Source fingerprint: `ddc301c9afbe707ca3df1788b312931843240ea251a37e69ce504b5b1954f53f`
- Fingerprint changed since previous run: yes
- Regenerated: FULL-BOOK.md, SKILL-INDEX.md, CONTENT-INDEX.md, PROJECT-INVENTORY.md, ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```

## 2026-12-18T17:41:00.066Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 15
- Registered skills: 63
- Skill `SKILL.md` files incl. nested copies: 63
- Total skill files: 877
- Skill files pruned: 184 entries, 3103411 bytes
- Project Markdown outside skills: 3
- Source fingerprint: `ddc301c9afbe707ca3df1788b312931843240ea251a37e69ce504b5b1954f53f`
- Fingerprint changed since previous run: no
- Regenerated: docs/FULL-BOOK.md, docs/SKILL-INDEX.md, docs/CONTENT-INDEX.md, docs/PROJECT-INVENTORY.md, docs/ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```

## 2026-12-18T17:53:21.444Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 15
- Registered skills: 64
- Skill `SKILL.md` files incl. nested copies: 64
- Total skill files: 1346
- Skill files pruned: 184 entries, 3103411 bytes
- Project Markdown outside skills: 3
- Source fingerprint: `38fec19084e15c6685ef13c9af3e25268b32d030b1df570136037255ba7c9307`
- Fingerprint changed since previous run: yes
- Regenerated: docs/FULL-BOOK.md, docs/SKILL-INDEX.md, docs/CONTENT-INDEX.md, docs/PROJECT-INVENTORY.md, docs/ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```

## 2026-12-19T20:11:47.099Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 20
- Registered skills: 78
- Skill `SKILL.md` files incl. nested copies: 78
- Total skill files: 1360
- Skill files pruned: 0 entries, 0 bytes
- Project Markdown outside skills: 3
- Source fingerprint: `b605c4968d543891e912e5ecaec93e9426d7b866f4d5b68987184b5c032abd2e`
- Fingerprint changed since previous run: yes
- Regenerated: docs/FULL-BOOK.md, docs/SKILL-INDEX.md, docs/CONTENT-INDEX.md, docs/PROJECT-INVENTORY.md, docs/ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```

## 2026-12-20T18:24:22.226Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 27
- Registered skills: 79
- Skill `SKILL.md` files incl. nested copies: 79
- Total skill files: 1366
- Skill files pruned: 0 entries, 0 bytes
- Project Markdown outside skills: 4
- Source fingerprint: `459e5d3460f6bd71e3a4d64b3ef3fe073a721da9d12043fed872df3c2be6ba1f`
- Fingerprint changed since previous run: yes
- Regenerated: docs/FULL-BOOK.md, docs/SKILL-INDEX.md, docs/CONTENT-INDEX.md, docs/PROJECT-INVENTORY.md, docs/ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
M licensing-cc-by-nc-nd.html
 M licensing-cc-by-nc.html
 M licensing-mit.html
 M licensing-polyform.html
 M licensing-proprietary.html
?? README.md
```

## 2026-12-20T21:27:50.213Z — Full project + skills sync

- Source: `/Users/manavtyagi/Documents/My CV`
- Pages: 26
- Registered skills: 79
- Skill `SKILL.md` files incl. nested copies: 79
- Total skill files: 1365
- Skill files pruned: 0 entries, 0 bytes
- Project Markdown outside skills: 4
- Source fingerprint: `21aca8d28c33ecf13e66e8c5bdf82f3b09d86d96dd57e95d1521a074fea98f50`
- Fingerprint changed since previous run: yes
- Regenerated: docs/FULL-BOOK.md, docs/SKILL-INDEX.md, docs/CONTENT-INDEX.md, docs/PROJECT-INVENTORY.md, docs/ASSETS-INDEX.md, BOOK-STATE.json, skills/
- Original project modified: no
- Secrets intentionally excluded: yes

### Source git status at sync

```text
(clean)
```
