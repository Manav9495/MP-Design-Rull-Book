#!/usr/bin/env node
/**
 * Rebuild the complete portable project book from a source project.
 *
 * Usage:
 *   node scripts/update-full-book.mjs
 *   node scripts/update-full-book.mjs --project="/path/to/My CV"
 *   PROJECT_SOURCE="/path/to/My CV" node scripts/update-full-book.mjs
 *
 * The original project is read, never modified. Secrets, VCS data, caches,
 * dependency folders, logs, and OS metadata are excluded.
 *
 * License: PolyForm Noncommercial 1.0.0 - see LICENSES.md.
 * Required Notice: Copyright © 2026 Manav Tyagi (https://manavportfolio.in)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const BOOK_ROOT = path.dirname(SCRIPT_DIR);
const projectArg = process.argv.find((arg) => arg.startsWith('--project='))?.slice('--project='.length);
const WITH_SNAPSHOT = process.argv.includes('--snapshot');
const SOURCE = path.resolve(projectArg || process.env.PROJECT_SOURCE || '/Users/manavtyagi/Documents/My CV');
const SNAPSHOT = path.join(BOOK_ROOT, 'project-snapshot');
const SKILLS_SOURCE = path.join(SOURCE, '.agents', 'skills');
const SKILLS_DEST = path.join(BOOK_ROOT, 'skills');
const DOCS_DIR = path.join(BOOK_ROOT, 'docs');
fs.mkdirSync(DOCS_DIR, { recursive: true });
const PREVIOUS_STATE_PATH = path.join(BOOK_ROOT, 'BOOK-STATE.json');
const previousState = readJson(PREVIOUS_STATE_PATH, {});
const generatedAt = new Date().toISOString();
const generatedDate = generatedAt.slice(0, 10);

const EXCLUDED_NAMES = new Set([
  '.git', '.DS_Store', '.cache', '.hallmark', '.21st-cache', 'node_modules',
  'coverage', 'tmp', 'temp', '.tmp', '.next', '.nuxt', '.svelte-kit',
  'dist', 'build', '.vscode', '.claude', '.output', '.parcel-cache', '.turbo'
]);
const EXCLUDED_EXTENSIONS = new Set(['.log']);

function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}
function readText(file, fallback = '') {
  try { return fs.readFileSync(file, 'utf8'); } catch { return fallback; }
}
function exists(file) { return fs.existsSync(file); }
function ensureDir(dir) { fs.mkdirSync(dir, { recursive: true }); }
function escapeMd(value) { return String(value ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim(); }
function escapeHtml(value) { return String(value ?? ''); }
function sha256(value) { return crypto.createHash('sha256').update(value).digest('hex'); }

function shouldCopy(sourcePath) {
  const name = path.basename(sourcePath);
  if (EXCLUDED_NAMES.has(name)) return false;
  if (name.startsWith('.env')) return false;
  if (name === '.secrets' || name === 'secrets') return false;
  if (name.includes('.secret.')) return false;
  if (EXCLUDED_EXTENSIONS.has(path.extname(name).toLowerCase())) return false;
  return true;
}

function copyTree(source, destination, { skipAgentSkills = false } = {}) {
  ensureDir(destination);
  fs.cpSync(source, destination, {
    recursive: true,
    force: true,
    filter(src) {
      if (!shouldCopy(src)) return false;
      if (skipAgentSkills) {
        const rel = path.relative(source, src);
        const agentSkills = path.join('.agents', 'skills');
        if (rel === agentSkills || rel.startsWith(agentSkills + path.sep)) return false;
      }
      return true;
    }
  });
}

function walk(dir) {
  if (!exists(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!shouldCopy(full)) continue;
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() || entry.isSymbolicLink()) out.push(full);
  }
  return out;
}

function pruneSkillMirror(root) {
  // Skills are used, not developed: drop upstream repo/plugin packaging, test
  // suites, translation sources and nested duplicate copies of a skill.
  const removed = [];
  const record = (full) => {
    if (!fs.existsSync(full)) return;
    const files = fs.statSync(full).isDirectory() ? walk(full) : [full];
    const bytes = files.reduce((sum, file) => { try { return sum + fs.statSync(file).size; } catch { return sum; } }, 0);
    fs.rmSync(full, { recursive: true, force: true });
    removed.push({ path: path.relative(root, full), bytes });
  };
  const METADATA_DIRS = new Set(['.github', '.claude-plugin', '.codex-plugin']);
  const METADATA_FILES = new Set(['.gitignore', '.cursorrules', 'GEMINI.md', 'AGENTS.md', 'marketplace.json']);
  const UPSTREAM_DOCS = new Set(['README.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'SECURITY.md']);
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const skillRoot = path.join(root, entry.name);
    for (const file of walk(skillRoot)) {
      if (path.basename(file) === 'SKILL.md' && path.dirname(file) !== skillRoot) {
        record(path.join(skillRoot, path.relative(skillRoot, file).split(path.sep)[0]));
      }
    }
    for (const file of walk(skillRoot)) {
      if (!fs.existsSync(file)) continue;
      const parts = path.relative(skillRoot, file).split(path.sep);
      const base = parts[parts.length - 1];
      const drop =
        parts.slice(0, -1).some((part) => METADATA_DIRS.has(part)) ||
        METADATA_FILES.has(base) ||
        base.endsWith('.po') ||
        /\.(test|spec)\.[^.]+$/.test(base) ||
        base.endsWith('.tape') ||
        parts[0] === 'tests' ||
        (parts.length === 1 && UPSTREAM_DOCS.has(base));
      if (drop) record(file);
    }
  }
  // Directories left empty by pruning are removed too.
  const removeEmptyDirs = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const full = path.join(dir, entry.name);
      removeEmptyDirs(full);
      if (fs.readdirSync(full).length === 0) fs.rmdirSync(full);
    }
  };
  removeEmptyDirs(root);
  return removed;
}

function listPages(source) {
  const pages = [];
  for (const name of fs.readdirSync(source)) {
    if (name.endsWith('.html') && name !== 'google34c44fb30fb428e4.html') pages.push(name);
  }
  const caseDir = path.join(source, 'case-study');
  if (exists(caseDir)) {
    for (const name of fs.readdirSync(caseDir)) {
      if (name.endsWith('.html')) pages.push(path.join('case-study', name));
    }
  }
  return pages.sort();
}

function attr(source, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = source.match(new RegExp(`${escaped}\\s*=\\s*["']([^"']*)["']`, 'i'));
  return match ? match[1].trim() : '';
}
function metaContent(source, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tagMatch = source.match(new RegExp(`<meta\\b[^>]*(?:name|property)\\s*=\\s*["']${escaped}["'][^>]*>`, 'i'));
  if (!tagMatch) return '';
  return attr(tagMatch[0], 'content');
}
function matchAll(source, regex) { return [...source.matchAll(regex)].map((m) => m[1] ?? m[0]); }
function unique(values) { return [...new Set(values.filter(Boolean))].sort(); }
function decodeEntities(value) {
  return String(value)
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ').replace(/&bull;/g, '•').replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–').replace(/&rsquo;/g, '’').replace(/&lsquo;/g, '‘')
    .replace(/&rdquo;/g, '”').replace(/&ldquo;/g, '“').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([a-f0-9]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function visibleText(html) {
  return decodeEntities(html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|section|article|li|h[1-6]|tr|header|footer|main|aside)>/gi, '\n')
    .replace(/<[^>]+>/g, ' '))
    .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
}
function titleOf(html, fallback) {
  return decodeEntities((html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || fallback).replace(/\s+/g, ' ').trim());
}
function descriptionOf(html) { return metaContent(html, 'description') || metaContent(html, 'og:description'); }
function canonicalOf(html) {
  const tag = html.match(/<link\b[^>]*rel\s*=\s*["']canonical["'][^>]*>/i)?.[0];
  return tag ? attr(tag, 'href') : '';
}
function scriptsOf(html) { return unique(matchAll(html, /<script\b[^>]*src\s*=\s*["']([^"']+)["']/gi)); }
function stylesOf(html) { return unique(matchAll(html, /<link\b[^>]*rel\s*=\s*["']stylesheet["'][^>]*href\s*=\s*["']([^"']+)["']/gi)).concat(unique(matchAll(html, /<link\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*rel\s*=\s*["']stylesheet["']/gi))); }
function imagesOf(html) { return unique(matchAll(html, /<img\b[^>]*src\s*=\s*["']([^"']+)["']/gi)); }
function linksOf(html) { return matchAll(html, /<a\b[^>]*href\s*=\s*["']([^"']+)["']/gi); }
function idsOf(html) { return unique(matchAll(html, /\bid\s*=\s*["']([^"']+)["']/gi)); }
function sectionIdsOf(html) { return unique([...html.matchAll(/<section\b([^>]*)>/gi)].map((m) => attr(m[1], 'id') || '(unnamed)')); }
function classesOf(html) { return unique(matchAll(html, /\bclass\s*=\s*["']([^"']+)["']/gi).flatMap((value) => value.split(/\s+/))); }

function frontmatter(markdown) {
  if (!markdown.startsWith('---')) return {};
  const end = markdown.indexOf('\n---', 3);
  if (end === -1) return {};
  const result = {};
  const lines = markdown.slice(3, end).split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) continue;
    let value = match[2].trim();
    if (value === '' || value === '>' || value === '|' || value === '>-' || value === '|-') {
      const block = [];
      while (i + 1 < lines.length && /^\s+/.test(lines[i + 1])) block.push(lines[++i].trim());
      value = block.join(' ');
    }
    value = value.replace(/^["']|["']$/g, '');
    result[match[1]] = value;
  }
  return result;
}

function inventoryFiles(root, base = root) {
  return walk(root).map((file) => {
    let stat = { size: 0 };
    try { stat = fs.statSync(file); } catch { /* broken symlink */ }
    return { file: path.relative(base, file), bytes: stat.size || 0, extension: path.extname(file).toLowerCase() || '(none)' };
  }).sort((a, b) => a.file.localeCompare(b.file));
}

function treeFingerprint(roots) {
  const hash = crypto.createHash('sha256');
  for (const root of roots) {
    for (const file of walk(root).sort()) {
      const rel = path.relative(root, file);
      hash.update(rel); hash.update('\0');
      try { hash.update(fs.readFileSync(file)); } catch { /* broken symlink */ }
      hash.update('\0');
    }
  }
  return hash.digest('hex');
}

function sourceMarkdown(source) {
  return walk(source)
    .filter((file) => /\.mdx?$/i.test(file))
    .filter((file) => !file.startsWith(path.join(source, '.agents', 'skills') + path.sep))
    .map((file) => path.relative(source, file)).sort();
}

function gitStatus(source) {
  try {
    return execFileSync('git', ['status', '--short'], { cwd: source, encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 }).trim();
  } catch { return '(git status unavailable)'; }
}

// ---------- Sync complete project snapshot + every project skill ----------
if (!exists(SOURCE)) throw new Error(`Source project not found: ${SOURCE}`);
fs.rmSync(SNAPSHOT, { recursive: true, force: true });
if (WITH_SNAPSHOT) {
  ensureDir(SNAPSHOT);
  copyTree(SOURCE, SNAPSHOT, { skipAgentSkills: true });
}
ensureDir(SKILLS_DEST);
// This book is the canonical skill registry: merge the source project's skills
// in instead of wiping the book. Skills registered with sourceType "local"
// belong to the book itself and survive regeneration.
const BOOK_LOCK_PATH = path.join(BOOK_ROOT, 'skills-lock.json');
const bookSkillsLock = readJson(BOOK_LOCK_PATH, { skills: {} });
const localSkillIds = new Set(
  Object.entries(bookSkillsLock.skills || {})
    .filter(([, entry]) => entry.sourceType === 'local')
    .map(([id]) => id)
);
for (const entry of fs.readdirSync(SKILLS_DEST, { withFileTypes: true })) {
  if (entry.isDirectory() && !localSkillIds.has(entry.name)) {
    fs.rmSync(path.join(SKILLS_DEST, entry.name), { recursive: true, force: true });
  }
}
if (exists(SKILLS_SOURCE)) copyTree(SKILLS_SOURCE, SKILLS_DEST);
const prunedSkillFiles = pruneSkillMirror(SKILLS_DEST);
ensureDir(BOOK_ROOT);
const sourceSkillsLock = readJson(path.join(SOURCE, 'skills-lock.json'), null);
if (sourceSkillsLock) {
  const mergedLock = { ...sourceSkillsLock, skills: { ...(sourceSkillsLock.skills || {}) } };
  for (const [id, entry] of Object.entries(bookSkillsLock.skills || {})) {
    if (entry.sourceType === 'local' && !mergedLock.skills[id]) mergedLock.skills[id] = entry;
  }
  fs.writeFileSync(BOOK_LOCK_PATH, JSON.stringify(mergedLock, null, 2) + '\n');
}

const pages = listPages(SOURCE);
const pageInfo = pages.map((rel) => {
  const html = readText(path.join(SOURCE, rel));
  const links = linksOf(html);
  return {
    path: rel,
    title: titleOf(html, rel),
    description: descriptionOf(html),
    canonical: canonicalOf(html),
    ids: idsOf(html),
    sections: sectionIdsOf(html),
    classes: classesOf(html),
    links,
    internalLinks: links.filter((href) => !/^(https?:|mailto:|tel:|javascript:|#)/.test(href)),
    externalLinks: links.filter((href) => /^https?:/.test(href)),
    images: imagesOf(html),
    styles: stylesOf(html),
    scripts: scriptsOf(html),
    text: visibleText(html)
  };
});

const topLevelSkills = exists(SKILLS_DEST)
  ? fs.readdirSync(SKILLS_DEST, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .filter((entry) => exists(path.join(SKILLS_DEST, entry.name, 'SKILL.md')))
      .map((entry) => entry.name).sort()
  : [];
const skillsLock = readJson(BOOK_LOCK_PATH, { skills: {} });
const lockedSkills = skillsLock.skills || {};
const skillInfo = topLevelSkills.map((id) => {
  const skillPath = path.join(SKILLS_DEST, id, 'SKILL.md');
  const markdown = readText(skillPath);
  const fm = frontmatter(markdown);
  const files = inventoryFiles(path.join(SKILLS_DEST, id));
  const lock = lockedSkills[id] || {};
  return {
    id,
    name: fm.name || id,
    description: fm.description || '',
    license: fm.license || lock.license || '',
    source: lock.source || '(project-local or harness-provided)',
    sourceType: lock.sourceType || '',
    commit: lock.commit || '',
    originalSkillPath: lock.skillPath || '',
    installedPath: `skills/${id}`,
    fileCount: files.length,
    markdownCount: files.filter((file) => /\.mdx?$/i.test(file.file)).length,
    scriptCount: files.filter((file) => /\.(js|mjs|cjs|ts|py|sh)$/i.test(file.file)).length,
    referenceCount: files.filter((file) => /references\//.test(file.file)).length
  };
});
// Also count nested copies shipped inside skills; they are copied even when not top-level registered.
const allSkillMarkdown = walk(SKILLS_DEST).filter((file) => path.basename(file) === 'SKILL.md');
const allSkillFiles = inventoryFiles(SKILLS_DEST);
const projectMarkdown = sourceMarkdown(SOURCE);
const snapshotInventory = inventoryFiles(SNAPSHOT, SNAPSHOT);
const sourceInventory = inventoryFiles(SOURCE, SOURCE).filter((file) => shouldCopy(path.join(SOURCE, file.file)));
const projectInventory = snapshotInventory.length ? snapshotInventory : sourceInventory.filter((file) => !file.file.startsWith(path.join('.agents', 'skills')));
const imagesSource = exists(path.join(SOURCE, 'Images')) ? inventoryFiles(path.join(SOURCE, 'Images'), SOURCE) : [];

// ---------- Skill chapter ----------
let skillMd = `# Complete Skills Index

Generated: ${generatedAt}

- Source: \`${SOURCE}\`
- Source registry: \`skills-lock.json\`
- Complete mirror: \`skills/\`
- Registered top-level skills: **${skillInfo.length}**
- \`SKILL.md\` files including nested/shipped copies: **${allSkillMarkdown.length}**
- Total files in skill mirror: **${allSkillFiles.length}**
- Project-local skills plus harness-provided skills used in sessions may exceed this installed registry; this chapter indexes every skill installed in \`.agents/skills\`.

## How to use

1. Read a skill’s \`SKILL.md\`.
2. Load its references only when its instructions say to.
3. Preserve project \`AGENTS.md\`, workspace design rules, and higher-priority instructions.
4. Refresh this chapter after installing, removing, or updating skills.

## Skill registry

| Skill | Description | Source | Files | References | Scripts | Installed path |
| --- | --- | --- | ---: | ---: | ---: | --- |
`;
for (const skill of skillInfo) {
  skillMd += `| **${escapeMd(skill.name)}** (\`${skill.id}\`) | ${escapeMd(skill.description)} | ${escapeMd(skill.source)} | ${skill.fileCount} | ${skill.referenceCount} | ${skill.scriptCount} | \`${skill.installedPath}/SKILL.md\` |\n`;
}
skillMd += `\n## Full registry metadata\n\n\`\`\`json\n${JSON.stringify(skillInfo, null, 2)}\n\`\`\`\n`;
fs.writeFileSync(path.join(DOCS_DIR, 'SKILL-INDEX.md'), skillMd);

// ---------- Content chapter ----------
let contentMd = `# Complete Content Index

Generated: ${generatedAt}

Every rendered public HTML page, plus all case-study pages, with metadata, section IDs, classes, links, images, scripts, styles, and visible source text. Dynamically injected shared navbar/footer content lives in \`js/common-ui.js\`; it is included in the project snapshot and should be inspected separately.

- Page count: **${pageInfo.length}**
- Project Markdown count outside skills: **${projectMarkdown.length}**
- Image asset count under Images: **${imagesSource.filter((file) => /\.(png|jpe?g|webp|gif|svg|avif|ico)$/i.test(file.file)).length}**
`;
for (const page of pageInfo) {
  contentMd += `\n## ${page.title}\n\n- Source: \`${page.path}\`\n- Description: ${page.description || '(none)'}\n- Canonical: ${page.canonical || '(none)'}\n- Sections: ${page.sections.length ? page.sections.map((id) => `\`${id}\``).join(', ') : '(none)'}\n- Section/content IDs: ${page.ids.length}\n- Links: ${page.links.length} total; ${page.internalLinks.length} internal; ${page.externalLinks.length} external\n- Images: ${page.images.length}\n- Styles: ${page.styles.length}\n- Scripts: ${page.scripts.length}\n\n`;
  if (page.images.length) contentMd += `### Images\n\n${page.images.map((src) => `- \`${src}\``).join('\n')}\n\n`;
  if (page.internalLinks.length) contentMd += `### Internal links\n\n${unique(page.internalLinks).map((href) => `- \`${href}\``).join('\n')}\n\n`;
  if (page.externalLinks.length) contentMd += `### External links\n\n${unique(page.externalLinks).map((href) => `- ${href}`).join('\n')}\n\n`;
}
fs.writeFileSync(path.join(DOCS_DIR, 'CONTENT-INDEX.md'), contentMd);

// ---------- Asset + Markdown inventories ----------
let assetsMd = `# Asset Index

Generated: ${generatedAt}

All files under \`Images/\`, with byte size. Empty sources injected by runtime are not files. Referenced images are also listed per page in \`CONTENT-INDEX.md\`.

| File | Bytes | Type |
| --- | ---: | --- |
`;
for (const file of imagesSource) assetsMd += `| \`${escapeMd(file.file)}\` | ${file.bytes} | ${file.extension} |\n`;
fs.writeFileSync(path.join(DOCS_DIR, 'ASSETS-INDEX.md'), assetsMd);

let inventoryMd = `# Full Project Inventory

Generated: ${generatedAt}

- Source project: \`${SOURCE}\`
- Source files included after exclusions: **${sourceInventory.length}**
${snapshotInventory.length ? `- Snapshot files: **${snapshotInventory.length}**\n` : ''}- Total source bytes (scanned included files): **${sourceInventory.reduce((sum, file) => sum + file.bytes, 0)}**
- Registered skills: **${skillInfo.length}**
- Page count: **${pageInfo.length}**

## Included project files

| File | Bytes | Extension |
| --- | ---: | --- |
`;
for (const file of projectInventory) inventoryMd += `| \`${escapeMd(file.file)}\` | ${file.bytes} | ${file.extension} |\n`;
inventoryMd += `\n## Project Markdown outside skills\n\n${projectMarkdown.map((file) => `- \`${file}\``).join('\n')}\n`;
fs.writeFileSync(path.join(DOCS_DIR, 'PROJECT-INVENTORY.md'), inventoryMd);

// ---------- Full book ----------
const rootAgents = readText(path.join(SOURCE, 'AGENTS.md'));
const workspaceRules = readText(path.join(SOURCE, '.agents', 'rules', 'design-rule.md'));
const llms = readText(path.join(SOURCE, 'llms.txt'));
const robots = readText(path.join(SOURCE, 'robots.txt'));
const sitemap = readText(path.join(SOURCE, 'sitemap.xml'));
const project21st = readJson(path.join(SOURCE, '.21st', 'design.json'), {});
const skillsLockRaw = readText(BOOK_LOCK_PATH);

let book = `# Manavportfolio.in — Full Book

> Complete portable project record generated ${generatedAt}.  
> Actual production domain: **https://manavportfolio.in/**  
> Person: **Manav Tyagi — UI/UX Designer**  
> Source project: \`${SOURCE}\`  
> Book folder: \`${BOOK_ROOT}\`

## Table of contents

1. [Project overview](#project-overview)
2. [Technology + architecture](#technology--architecture)
3. [Identity + contact + locations](#identity--contact--locations)
4. [Design system](#design-system)
5. [Skills](#skills)
6. [Project rules](#project-rules)
7. [Page inventory](#page-inventory)
8. [Complete page contents](#complete-page-contents)
9. [Markdown + documentation inventory](#markdown--documentation-inventory)
10. [SEO + AI discovery + robots + sitemap](#seo--ai-discovery--robots--sitemap)
11. [Assets + components + wiring](#assets--components--wiring)
12. [Verification + known findings](#verification--known-findings)
13. [Continuous update workflow](#continuous-update-workflow)

Companion chapters:

- \`SKILL-INDEX.md\`
- \`CONTENT-INDEX.md\`
- \`PROJECT-INVENTORY.md\`
- \`ASSETS-INDEX.md\`
- \`UPDATES.md\`
- \`UPDATE-GUIDE.md\`
- \`BOOK-STATE.json\`
${WITH_SNAPSHOT ? '- `project-snapshot/`\n' : ''}- \`skills/\`

## Project overview

Manav Tyagi is a **UI/UX Designer** (never product-designer title) creating responsive websites, mobile products, SaaS dashboards, FinTech onboarding/KYC flows, enterprise portals, tokenized Figma design systems, UX research, wireframing, prototyping, and accessible product experiences. The portfolio documents real work at Techfleek Technologies, BharatEarns / Evoluto Solutions, Ayushi Elevators, DKSS Legal, BharatEarns, and other projects as recorded in source pages. Canonical experience facts are extracted below in complete page contents; do not invent metrics or claims.

### Page routes

${pageInfo.map((page) => `- \`/${page.path === 'index.html' ? '' : page.path}\` — ${page.title}`).join('\n')}

## Technology + architecture

- Static multi-page website; no required site build, framework, or package manager.
- HTML5; CSS custom properties; vanilla JavaScript.
- Bootstrap 5.3; Bootstrap Icons; Google Fonts; project Liquid Glass; Lenis smooth scrolling; WebGL2 Lightfall; shared preloader; scroll reveal.
- CDNs and third-party scripts recorded per page in \`CONTENT-INDEX.md\`.
- Shared common CSS first; shared common JS first.
- Case-study template + FinTech/showcase templates.
- Production domain \`manavportfolio.in\`; canonical URLs per page.
- Source root \`${SOURCE}\`; generated book is separate and never required by the live website.

## Identity + contact + locations

- Name: Manav Tyagi
- Role: UI/UX Designer
- Email: contact@manavportfolio.in
- Phone listed in source: +91 73031 57792
- Main home: Vasundhara, Ghaziabad, Uttar Pradesh, India (IST)
- Second/family home: Township of Washington, New Jersey, USA (ET)
- LinkedIn: https://www.linkedin.com/in/manavtyagi0606/
- GitHub: https://github.com/Manav9495
- CV PDF: https://manavportfolio.in/manav-cv/manav-cv.pdf

## Design system

### Source ownership

- \`css/common-css/common.css\` — tokens, resets, shared typography, glass, buttons, cards, pills, navigation, footer, preloader, reduced-motion, accessibility.
- \`css/common-css/responsive-global.css\` — global responsive rules.
- \`css/all-css-files/portfolio.css\` — home/projects/certificates/contact layouts.
- \`css/all-css-files/case-study-v2.css\` — classic case-study layout + components.
- \`css/all-css-files/selected-fintech-work.css\` — re-imagined FinTech showcase.
- \`js/common-ui.js\` — navbar, drawer, breadcrumbs, hovercards, Lightfall, Lenis, deck, lightbox, scrollspy, shelf, copy, route registries, footer.
- \`js/more-projects.js\` — case-study related projects + matching.
- \`js/preloader.js\` — preloader + scroll reveal.

### Required unified section header

\`.cs-section-header\` + \`.cs-section-label\` + \`.cs-section-title\` + \`.cs-section-desc\`, or \`.cs-section-header-row\` + \`.cs-section-header-main\` + controls. Natural-case titles; eyebrow pills wrap; common classes not redeclared per page.

### Brand + recent verified state

- Accent \`#ff5757\`; primary dark canvas \`#050505\`; Liquid Glass translucent layers; hairlines; inset highlights; restrained motion; reduced-motion fallback.
- Site-wide Unslop pass: solid heading text, no \`transition: all\`, no actual emoji icons, reduced repeated decorative effects, contrast, keyboard focus, touch targets, responsive checks.
- Elegant editorial preloader: logo + name + UI/UX Designer + thin progress; fade exit; preserved preloader contracts.
- Homepage includes original Hairline \`format\` accent.
${project21st?.decisions?.length ? `\n### 21st design decisions\n\n${project21st.decisions.map((d) => `- ${typeof d === 'string' ? d : (d.choice || d.summary || JSON.stringify(d))}${d.rationale ? ` — ${d.rationale}` : ''}`).join('\n')}` : ''}

## Skills

Complete copy: \`skills/\`. Registry: \`skills-lock.json\`. Generated index: \`SKILL-INDEX.md\`.

- Registered top-level skills: ${skillInfo.length}
- Nested/shipped \`SKILL.md\` files: ${allSkillMarkdown.length}
- Requested additional design skills installed in this session when available: Astryx, Hallmark, Unslop, Hairline Create, Hairline Adopt, 21st AI, 21st UI Build, 21st UI Explore, 21st UI Reference, 21st UI Review, 21st CLI Use, 21st Registry, 21st Design Sync, 21st Video, plus project Apple Design and Gravitas.

${skillInfo.map((skill) => `### ${skill.name} (\`${skill.id}\`)\n\n${skill.description || '(no description)'}\n\n- Source: ${skill.source}\n- Copy: \`skills/${skill.id}/SKILL.md\`\n- Files: ${skill.fileCount}; references: ${skill.referenceCount}; scripts: ${skill.scriptCount}`).join('\n\n')}

## Project rules

### AGENTS.md

${rootAgents || '(not found)'}

### .agents/rules/design-rule.md

${workspaceRules || '(not found)'}

## Page inventory

| Page | Title | Sections | IDs | Links | Images | Scripts | Styles |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
${pageInfo.map((page) => `| \`${page.path}\` | ${escapeMd(page.title)} | ${page.sections.length} | ${page.ids.length} | ${page.links.length} | ${page.images.length} | ${page.scripts.length} | ${page.styles.length} |`).join('\n')}

## Complete page contents

${pageInfo.map((page) => `### ${page.title}\n\nSource: \`${page.path}\`  \nCanonical: ${page.canonical || '(none)'}  \nDescription: ${page.description || '(none)'}\n\n#### Section IDs\n\n${page.sections.map((id) => `- \`${id}\``).join('\n') || '(none)'}\n\n#### Visible source content\n\n${page.text || '(no static text)'}\n`).join('\n---\n\n')}

## Markdown + documentation inventory

${WITH_SNAPSHOT ? 'All project Markdown files are preserved in `project-snapshot/`.' : 'All project Markdown files live in the source project.'} Skill Markdown is separately mirrored in \`skills/\`. Full generated file listing is in \`PROJECT-INVENTORY.md\`.

${projectMarkdown.map((file) => `- \`${file}\``).join('\n') || '(none)'}

## SEO + AI discovery + robots + sitemap

### llms.txt

${llms || '(not found)'}

### robots.txt

${robots || '(not found)'}

### sitemap.xml

\`\`\`xml
${sitemap || '(not found)'}
\`\`\`

### Skills lock

\`\`\`json
${skillsLockRaw || '(not found)'}
\`\`\`

## Assets + components + wiring

- Asset inventory: \`ASSETS-INDEX.md\`
- Content + links + images per page: \`CONTENT-INDEX.md\`
- Full skills: \`skills/\`
${WITH_SNAPSHOT ? '- CV: `project-snapshot/manav-cv/`\n- Certificates + references + logos + case-study images: `project-snapshot/Images/`' : `- CV + certificates + references + logos + case-study images: source project \`${SOURCE}\``}

### Route-sync contract

Any new or renamed case study requires updating \`js/common-ui.js\`, \`js/more-projects.js\`, \`projects.html\`, \`index.html\`, and \`sitemap.xml\`, plus any relevant registries.

### Component class contracts

Preserve section IDs, deck/lightbox/filter classes, JS wiring, navbar/breadcrumb/hovercard registries, More Projects matchers, form/widget IDs, scroll-spy targets, and shared components. Full per-page class inventory is generated in \`CONTENT-INDEX.md\` source scan output; ${WITH_SNAPSHOT ? 'raw HTML in `project-snapshot/`' : 'the raw HTML in the source project'} is authoritative.

## Verification + known findings

- Final checks from last project verification: \`node --check\`, project SEO audit **100% / score 100**, \`git diff --check\`, axe-core **0 violations on all 10 pages**, responsive widths **1440 / 1280 / 992 / 768 / 390**, no console errors, interaction smoke tests.
- Lighthouse homepage: accessibility **100**, best practices **100**, SEO **100**.
- Raw Unslop / Hallmark scans can still report pre-existing dense copy, uppercase tracked labels, legacy inline styles, nested-card warnings, repeated cards, glows, middle dots, arbitrary spacing, or wordy case-study pages; those findings must not be silently claimed fixed.
- Original CV PDF was copied but not rewritten; source-scan of compressed PDFs requires a PDF text extractor.
- Cannot verify actual AI provenance; only AI-looking design slop can be identified.
- Cannot verify user-supplied factual claims, real testimonials, metrics, client logos, or permissions unless recorded in source; owner verification is required.
- Screenshots can be generated, but pixel-level inspection depends on rendering support.
- Unrelated pre-existing working-tree changes are preserved; no commits/pushes.

## Continuous update workflow

### Regenerate

\`\`\`bash
node scripts/update-full-book.mjs --project="/Users/manavtyagi/Documents/My CV"
\`\`\`

Or:

\`\`\`bash
cd "/Users/manavtyagi/Documents/My CV"
npm run book:update   # only if added to that project's package.json
\`\`\`

No package installation is required. The updater uses only Node.js built-ins.

### Keep current after every change

After adding/removing pages, sections, components, assets, content, docs, skills, metadata, SEO changes, or styles:

1. Save source changes.
2. Run verification in the source project.
3. Run this updater.
4. Review \`UPDATES.md\`, \`BOOK-STATE.json\`, and changed generated chapters.
5. Add owner notes to \`UPDATES.md\` if factual verification or design rationale changed.

### What is copied

- All HTML pages + case studies
- CSS + JS + shared components
- Images + project assets + CV + certificates + references
- Project Markdown + root rules + generated docs
- \`.agents/rules\`, \`.agents/skills\`, \`.21st\`, \`skills-lock.json\`, \`llms.txt\`, \`robots.txt\`, \`sitemap.xml\`
- Scripts + source data + project supporting files

### What is excluded

- \`.git\`, \`.claude\`, \`.vscode\`, caches, logs, \`.DS_Store\`, \`node_modules\`, dependency/build outputs
- Secrets: \`.env*\`, secret-named files, secret-bearing folders
- Nothing in the original project is modified.

---

## Source rules snapshot

See ${WITH_SNAPSHOT ? '`project-snapshot/AGENTS.md`, `project-snapshot/.agents/rules/`' : `the source project's \`AGENTS.md\`, \`.agents/rules/\``}, and \`skills/\`. Original project remains source of truth.
`;
fs.writeFileSync(path.join(DOCS_DIR, 'FULL-BOOK.md'), book);

// ---------- Portable update guide ----------
const updateGuide = `# Continuously Updating This Full Book

## One command

\`\`\`bash
node scripts/update-full-book.mjs --project="/Users/manavtyagi/Documents/My CV"
\`\`\`

The source project is only read. This book is rebuilt outside it.

## Environment override

\`\`\`bash
PROJECT_SOURCE="/Users/manavtyagi/Documents/My CV" node scripts/update-full-book.mjs
\`\`\`

## Generated outputs

- \`docs/FULL-BOOK.md\`
- \`docs/SKILL-INDEX.md\`
- \`docs/CONTENT-INDEX.md\`
- \`docs/PROJECT-INVENTORY.md\`
- \`docs/ASSETS-INDEX.md\`
- \`BOOK-STATE.json\`
- \`docs/UPDATES.md\`
${WITH_SNAPSHOT ? '- `project-snapshot/`\n' : ''}- \`skills/\`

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

The generated update log is append-only. Manual notes can be added. Re-running replaces only generated snapshots and generated inventory chapters; it does not delete manual \`UPDATES.md\` entries.

No build step is needed for the website. No extra packages are needed for this book.
`;
const updateGuidePath = path.join(DOCS_DIR, 'UPDATE-GUIDE.md');
if (!exists(updateGuidePath)) fs.writeFileSync(updateGuidePath, updateGuide);

// ---------- Book README ----------
const readme = `# Manav-Design-Rull-Book

Complete, continuously updateable **full book** for **Manav Tyagi — UI/UX Designer**, sourced from \`${SOURCE}\`. Actual website: https://manavportfolio.in/

Start with [FULL-BOOK.md](docs/FULL-BOOK.md).

- [Complete Skills Index](docs/SKILL-INDEX.md)
- [Complete Content Index](docs/CONTENT-INDEX.md)
- [Full Project Inventory](docs/PROJECT-INVENTORY.md)
- [Asset Index](docs/ASSETS-INDEX.md)
- [Updates](docs/UPDATES.md)
- [Update Guide](docs/UPDATE-GUIDE.md)
${WITH_SNAPSHOT ? '- [Project Snapshot](project-snapshot/)\n' : ''}- [All Skills](skills/)

Update: \`node scripts/update-full-book.mjs --project="${SOURCE}"\`.
`;
const readmePath = path.join(BOOK_ROOT, 'README.md');
if (!exists(readmePath)) fs.writeFileSync(readmePath, readme);

// ---------- State + append-only update log ----------
const sourceFingerprint = treeFingerprint(WITH_SNAPSHOT ? [SNAPSHOT, SKILLS_DEST] : [SOURCE, SKILLS_DEST]);
const git = gitStatus(SOURCE);
const state = {
  generatedAt,
  generatedDate,
  source: SOURCE,
  bookRoot: BOOK_ROOT,
  productionDomain: 'https://manavportfolio.in/',
  sourceFingerprint,
  pageCount: pageInfo.length,
  projectFileCount: projectInventory.length,
  projectMarkdownCount: projectMarkdown.length,
  skillCount: skillInfo.length,
  skillMarkdownCount: allSkillMarkdown.length,
  totalSkillFileCount: allSkillFiles.length,
  skillCleanup: {
    removedEntries: prunedSkillFiles.length,
    removedBytes: prunedSkillFiles.reduce((sum, entry) => sum + entry.bytes, 0)
  },
  assetCount: sourceInventory.length,
  sourceFingerprintChangedSincePreviousRun: previousState.sourceFingerprint ? previousState.sourceFingerprint !== sourceFingerprint : null,
  gitStatus: git
};
fs.writeFileSync(PREVIOUS_STATE_PATH, JSON.stringify(state, null, 2) + '\n');

const updatesPath = path.join(DOCS_DIR, 'UPDATES.md');
if (!exists(updatesPath)) fs.writeFileSync(updatesPath, '# Updates\n\nContinuously appended sync + verification log.\n');
const changed = state.sourceFingerprintChangedSincePreviousRun;
const updateEntry = `\n## ${generatedAt} — Full project + skills sync\n\n- Source: \`${SOURCE}\`\n- Pages: ${pageInfo.length}\n- Registered skills: ${skillInfo.length}\n- Skill \`SKILL.md\` files incl. nested copies: ${allSkillMarkdown.length}\n- Total skill files: ${allSkillFiles.length}\n- Skill files pruned: ${prunedSkillFiles.length} entries, ${prunedSkillFiles.reduce((sum, entry) => sum + entry.bytes, 0)} bytes\n${snapshotInventory.length ? `- Snapshot files: ${snapshotInventory.length}\n` : ''}- Project Markdown outside skills: ${projectMarkdown.length}\n- Source fingerprint: \`${sourceFingerprint}\`\n- Fingerprint changed since previous run: ${changed === null ? 'initial run' : changed ? 'yes' : 'no'}\n- Regenerated: docs/FULL-BOOK.md, docs/SKILL-INDEX.md, docs/CONTENT-INDEX.md, docs/PROJECT-INVENTORY.md, docs/ASSETS-INDEX.md, BOOK-STATE.json, ${WITH_SNAPSHOT ? 'project-snapshot/, ' : ''}skills/\n- Original project modified: no\n- Secrets intentionally excluded: yes\n\n### Source git status at sync\n\n\`\`\`text\n${git || '(clean)'}\n\`\`\`\n`;
fs.appendFileSync(updatesPath, updateEntry);

console.log(JSON.stringify(state, null, 2));
