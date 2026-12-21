#!/usr/bin/env node
/**
 * Sync the canonical skills in this rull book into every portfolio project.
 *
 * The rull book (Manav-Design-Rull-Book) is the single source of truth for
 * skills. Projects keep copies under skills/ (and .agents/skills/ when present),
 * but those copies are managed: edit a skill here, then run this script.
 *
 * Usage:
 *   node scripts/sync-skills.mjs                    # check every project (no writes)
 *   node scripts/sync-skills.mjs --apply            # copy book skills into projects
 *   node scripts/sync-skills.mjs --apply Wallora    # only named projects
 *   node scripts/sync-skills.mjs --import           # copy project-only skills into the book
 *   node scripts/sync-skills.mjs --force            # also overwrite protected skills
 *
 * Options:
 *   --projects=<dir>   Projects root (default: sibling of this book)
 *   --check            Report drift and exit 1 when found (default mode)
 *   --apply            Write book -> project
 *   --import           Write project-only skills -> book
 *   --force            Include protected skills in writes
 *
 * License: PolyForm Noncommercial 1.0.0 - see LICENSES.md.
 * Required Notice: Copyright © 2026 Manav Tyagi (https://manavportfolio.in)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const BOOK_ROOT = path.dirname(SCRIPT_DIR);
const BOOK_NAME = path.basename(BOOK_ROOT);
const BOOK_SKILLS = path.join(BOOK_ROOT, 'skills');

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const positional = args.filter((arg) => !arg.startsWith('--'));

const PROJECTS_ROOT = path.resolve(
  option('projects') || path.join(path.dirname(BOOK_ROOT))
);
const MODE = flag('import') ? 'import' : flag('apply') ? 'apply' : 'check';
const FORCE = flag('force');

// Skills that differ on purpose and must not be overwritten without --force.
const PROTECTED = [{ project: 'WorkNest', skill: 'apple-design' }];
const SKILL_LOCATIONS = ['skills', '.agents/skills', '.opencode/skills'];

function readdirDirs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function filesUnder(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...filesUnder(full, base));
    else if (entry.isFile()) out.push(path.relative(base, full));
  }
  return out.sort();
}

function treeHash(dir) {
  const hash = crypto.createHash('sha256');
  for (const rel of filesUnder(dir)) {
    hash.update(rel);
    hash.update('\0');
    hash.update(fs.readFileSync(path.join(dir, rel)));
    hash.update('\0');
  }
  return hash.digest('hex');
}

function sameTree(a, b) {
  const aFiles = filesUnder(a);
  const bFiles = filesUnder(b);
  if (aFiles.length !== bFiles.length || aFiles.some((file, i) => file !== bFiles[i])) return false;
  return aFiles.every((file) =>
    fs.readFileSync(path.join(a, file)).equals(fs.readFileSync(path.join(b, file)))
  );
}

function isProtected(project, skill) {
  return PROTECTED.some((entry) => entry.project === project && entry.skill === skill);
}

const canonical = new Set(readdirDirs(BOOK_SKILLS).filter((id) => fs.existsSync(path.join(BOOK_SKILLS, id, 'SKILL.md'))));
const projects = fs
  .readdirSync(PROJECTS_ROOT, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== BOOK_NAME && !entry.name.startsWith('.'))
  .map((entry) => entry.name)
  .filter((name) => positional.length === 0 || positional.includes(name))
  .sort();

const summary = { projects: 0, sync: [], drift: [], missingInBook: [], protected: [], imported: [] };

for (const project of projects) {
  const projectDir = path.join(PROJECTS_ROOT, project);
  const copies = SKILL_LOCATIONS
    .map((location) => ({ location, dir: path.join(projectDir, location) }))
    .filter(({ dir }) => fs.existsSync(dir));
  if (copies.length === 0) continue;
  summary.projects += 1;

  for (const { location, dir } of copies) {
    for (const skill of readdirDirs(dir)) {
      const copy = path.join(dir, skill);
      if (!fs.existsSync(path.join(copy, 'SKILL.md'))) continue;
      const label = `${project}/${location}/${skill}`;
      if (!canonical.has(skill)) {
        summary.missingInBook.push(label);
        if (MODE === 'import') {
          const dest = path.join(BOOK_SKILLS, skill);
          fs.rmSync(dest, { recursive: true, force: true });
          fs.cpSync(copy, dest, { recursive: true });
          canonical.add(skill);
          summary.imported.push(label);
        }
        continue;
      }
      const source = path.join(BOOK_SKILLS, skill);
      if (sameTree(source, copy)) {
        summary.sync.push(label);
        continue;
      }
      if (isProtected(project, skill) && !FORCE) {
        summary.protected.push(label);
        continue;
      }
      summary.drift.push(label);
      if (MODE === 'apply') {
        fs.rmSync(copy, { recursive: true, force: true });
        fs.cpSync(source, copy, { recursive: true });
      }
    }
  }
}

console.log(`Rull book: ${BOOK_ROOT}`);
console.log(`Projects root: ${PROJECTS_ROOT}`);
console.log(`Mode: ${MODE}${FORCE ? ' (force)' : ''} · ${summary.projects} project(s) with skills\n`);

if (MODE === 'import') {
  console.log(`Imported into the book: ${summary.imported.length}`);
  for (const item of summary.imported) console.log(`  + ${item}`);
  console.log('Register imported skills in skills-lock.json (sourceType "local") if they stay.');
} else if (MODE === 'apply') {
  console.log(`Updated from the book: ${summary.drift.length}`);
  for (const item of summary.drift) console.log(`  ~ ${item}`);
} else {
  console.log(`In sync: ${summary.sync.length}`);
  if (summary.drift.length) {
    console.log(`Drifted (run with --apply): ${summary.drift.length}`);
    for (const item of summary.drift) console.log(`  ! ${item}`);
  }
}
if (summary.protected.length) {
  console.log(`Protected, left untouched: ${summary.protected.length}`);
  for (const item of summary.protected) console.log(`  = ${item}`);
}
if (summary.missingInBook.length) {
  console.log(`Project-only skills not in the book: ${summary.missingInBook.length}`);
  for (const item of summary.missingInBook) console.log(`  ? ${item}`);
}

process.exit(MODE === 'check' && (summary.drift.length || summary.missingInBook.length) ? 1 : 0);
