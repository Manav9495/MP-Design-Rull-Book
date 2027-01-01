/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ==========================================================================
   MP Design Rule Book · Skill Library
   Vanilla JS. Reads window.MP_LIBRARY + lazy window.MP_SKILLS chunks.
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.MP_LIBRARY;
  if (!DATA) {
    document.getElementById('main').innerHTML =
      '<div class="not-found"><h1>Library data is missing</h1><p>Run <code>node scripts/build-skill-library.mjs</code> from the repository root.</p></div>';
    return;
  }

  const META = DATA.meta || {};
  const COUNTS = META.counts || {};
  const OWNER = META.owner || {};
  const SKILLS = DATA.skills || [];
  const LIBRARIES = DATA.libraries || [];
  const RESOURCES = DATA.resources || [];
  const RESOURCE_GROUPS = DATA.resourceGroups || {};
  const NOTICE_SECTIONS = DATA.noticeSections || [];
  const LICENSE_REGISTRY = DATA.licenseRegistry || { primary: [], thirdParty: [] };
  const PROJECTS = DATA.projects || [];

  const SKILLS_BY_ID = new Map(SKILLS.map((s) => [s.id, s]));
  const LIBRARIES_BY_ID = new Map(LIBRARIES.map((l) => [l.id, l]));
  const RESOURCES_BY_ID = new Map(RESOURCES.map((r) => [r.id, r]));

  const IMAGE_EXT = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif', 'ico', 'bmp', 'svg']);
  const FONT_EXT = new Set(['woff', 'woff2', 'ttf', 'otf', 'eot']);

  const FILTERS = [
    { key: 'first-party', label: 'First-party', test: (s) => s.libraryId === 'mp-design-rule-book' },
    { key: 'external', label: 'External', test: (s) => s.libraryId !== 'mp-design-rule-book' },
    { key: 'derived', label: 'Derived', test: (s) => s.license.kind === 'derived' },
    { key: 'references', label: 'References', test: (s) => s.counts.references > 0 },
    { key: 'scripts', label: 'Scripts', test: (s) => s.counts.scripts > 0 },
    { key: 'agents', label: 'Agents', test: (s) => s.counts.agents > 0 },
    { key: 'media', label: 'Media', test: (s) => s.counts.media > 0 },
    { key: 'review', label: 'License review', test: (s) => s.license.reviewRequired },
  ];
  for (const f of FILTERS) f.count = SKILLS.filter(f.test).length;

  const ATLAS_GROUP_DEFS = [
    { id: '21st', name: '21st & UI', color: '#b3a1e3', icon: 'sparkle', match: (s) => s.libraryId === '21st-dev-magic-mcp' },
    { id: 'design', name: 'Design & frontend', color: '#86aed3', icon: 'layers', match: () => true },
    { id: 'seo', name: 'SEO & growth', color: '#ff5757', icon: 'link', match: (s) => ['agricidaniel-claude-seo', 'every-app-open-seo'].includes(s.libraryId) },
    { id: 'engineering', name: 'Engineering', color: '#86d3ae', icon: 'terminal', match: (s) => ['gravitas', 'folder-structure'].includes(s.id) },
    { id: 'backdrops', name: 'Backdrops', color: '#e6ae63', icon: 'image', match: (s) => ['light-tunnel', 'prism', 'lightfall'].includes(s.id) },
  ];
  const ATLAS_MATCH_ORDER = ['21st', 'seo', 'backdrops', 'engineering', 'design'];
  const atlasGroupAssignments = new Map();
  for (const s of SKILLS) {
    const match = ATLAS_MATCH_ORDER
      .map((id) => ATLAS_GROUP_DEFS.find((g) => g.id === id))
      .find((g) => g && g.match(s));
    if (match) atlasGroupAssignments.set(s.id, match.id);
  }
  const ATLAS_GROUPS = ATLAS_GROUP_DEFS.map((def) => {
    const skills = SKILLS.filter((s) => atlasGroupAssignments.get(s.id) === def.id);
    const libraries = [...new Set(skills.map((s) => s.libraryId))]
      .map((id) => LIBRARIES_BY_ID.get(id))
      .filter(Boolean);
    return { ...def, skills, libraries, count: skills.length };
  });
  const ATLAS_GROUP_BY_ID = new Map(ATLAS_GROUPS.map((g) => [g.id, g]));

  const RESOURCE_GROUP_DEFS = [
    { id: 'documentation', label: 'Documentation', icon: 'book' },
    { id: 'templates', label: 'Templates', icon: 'layout' },
    { id: 'licensing', label: 'Licensing', icon: 'shield' },
    { id: 'scripts', label: 'Scripts', icon: 'terminal' },
    { id: 'assets', label: 'Assets', icon: 'image' },
  ];

  const LICENSE_LABELS = {
    'CC-BY-NC-4.0.txt': 'CC BY-NC 4.0',
    'CC-BY-NC-ND-4.0.txt': 'CC BY-NC-ND 4.0',
    'MANAVPORTFOLIO-PROPRIETARY.md': 'ManavPortfolio Proprietary',
    'POLYFORM-NONCOMMERCIAL-1.0.0.txt': 'PolyForm Noncommercial 1.0.0',
  };
  const licenseDisplayTitle = (r) => LICENSE_LABELS[basename(r?.path || '')] || r?.title || 'License';

  /* ------------------------------------------------------------------ */
  /* State                                                              */
  /* ------------------------------------------------------------------ */

  const state = {
    route: null,
    filter: '',
    filters: new Set(),
    atlasGroup: null,
    sort: 'name',
    view: 'grid',
    fileFilter: '',
    expanded: new Set(),
    collapsed: new Set(),
    treeCache: new Map(),
    collectionCache: new Map(),
    loadingSkills: new Map(),
    paletteQuery: '',
    paletteIndex: 0,
    paletteResults: [],
    searchIndex: null,
    pendingHeading: null,
    lastRouteKey: null,
    lastSkillId: null,
    homeQuery: '',
    spotlightIndex: 0,
  };

  let renderToken = 0;
  let toastTimer = null;
  let spotlightTimer = null;

  /* ------------------------------------------------------------------ */
  /* Helpers                                                            */
  /* ------------------------------------------------------------------ */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function e(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  const attr = e;
  const fmt = (n) => new Intl.NumberFormat('en-US').format(Number(n) || 0);
  const word = (n, singular, plural) => (Number(n) === 1 ? singular : plural || `${singular}s`);
  const bytes = (n) => {
    n = Number(n) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10 * 1024 ? 1 : 0)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  };
  const encodePath = (p) => String(p).split('/').map((part) => encodeURIComponent(part)).join('/');
  const skillHref = (id) => `#/skill/${encodeURIComponent(id)}`;
  const fileHref = (skillId, filePath) => `#/file/${encodeURIComponent(skillId)}/${encodePath(filePath)}`;
  const folderHref = (skillId, folderPath) => `#/folder/${encodeURIComponent(skillId)}/${encodePath(folderPath)}`;
  const libraryHref = (id) => `#/library/${encodeURIComponent(id)}`;
  const resourceHref = (id) => `#/resource/${encodeURIComponent(id)}`;
  const basename = (p) => String(p || '').split('/').pop() || p;
  const pathHtml = (p) => String(p || '').split('/').map(e).join('<span class="path-sep">/</span><wbr>');

  function icon(name, cls = '') {
    return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  }

  function monogram(title) {
    const raw = String(title || '')
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[^A-Za-z0-9]+/g, ' ')
      .trim();
    const words = raw.split(/\s+/).filter(Boolean);
    if (!words.length) return '•';
    if (/^\d/.test(words[0])) return words[0].match(/^\d+/)[0].slice(0, 2);
    if (words[0].length <= 3 && words[0] === words[0].toUpperCase()) return words[0].slice(0, 2);
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function hashString(str) {
    let h = 0;
    for (let i = 0; i < String(str).length; i++) h = (h * 31 + String(str).charCodeAt(i)) >>> 0;
    return h;
  }
  const tone = (seed) => `tone-${hashString(seed) % 6}`;

  function skillIcon(skill, opts = {}) {
    return `<span class="skill-icon${opts.lg ? ' lg' : ''} ${tone(skill.id)}" aria-hidden="true">${e(monogram(skill.title))}</span>`;
  }
  function libraryIcon(lib, opts = {}) {
    return `<span class="skill-icon${opts.lg ? ' lg' : ''} ${tone(lib.id)}" aria-hidden="true">${e(monogram(lib.name))}</span>`;
  }

  function libraryArt(lib) {
    return `<div class="library-art" aria-hidden="true">
      <span class="art-layer art-a"></span>
      <span class="art-layer art-b"></span>
      <span class="art-layer art-c">${e(monogram(lib.name))}</span>
    </div>`;
  }
  function monogramIcon(label, seed, opts = {}) {
    return `<span class="skill-icon${opts.lg ? ' lg' : ''} ${tone(seed)}" aria-hidden="true">${e(monogram(label))}</span>`;
  }

  function accentTitle(title) {
    const words = String(title || '').trim().split(/\s+/).filter(Boolean);
    if (words.length <= 1) return `${e(title)}<span class="accent">.</span>`;
    const last = words.pop();
    return `${e(words.join(' '))} <span class="accent">${e(last)}</span>`;
  }

  function inspectorCover(skill) {
    const gc = groupOf(skill)?.color || 'var(--accent)';
    return `<div class="inspector-cover" style="--c:${gc}">
      <span class="cover-mono" aria-hidden="true">${e(monogram(skill.title))}</span>
      <div class="cover-kicker">${e(skill.libraryName)} · ${e(skill.license.short)}</div>
      <div class="cover-title">${accentTitle(skill.title)}</div>
      <div class="cover-meta">
        <span class="chip neutral">${fmt(skill.counts.files)} ${word(skill.counts.files, 'file')}</span>
        ${skill.counts.references ? `<span class="chip neutral">${fmt(skill.counts.references)} refs</span>` : ''}
        <span class="chip">${e(skill.license.short)}</span>
      </div>
      <div class="cover-actions">
        <a class="btn small" href="${skillHref(skill.id)}">${icon('book')} Docs</a>
        ${skill.source.url ? `<a class="btn small" href="${attr(skill.source.url)}" target="_blank" rel="noopener noreferrer">${icon('link')} Source</a>` : ''}
      </div>
    </div>`;
  }

  function fileIcon(kind) {
    return {
      reference: 'file',
      doc: 'file',
      skill: 'sparkle',
      script: 'terminal',
      code: 'code',
      agent: 'bot',
      asset: 'image',
      media: 'image',
      config: 'sliders',
      web: 'globe',
      template: 'layout',
      other: 'file',
    }[kind] || 'file';
  }

  function resourceIconName(r) {
    if (!r) return 'file';
    if (r.group === 'documentation') return 'book';
    if (r.group === 'templates') return 'layout';
    if (r.group === 'licensing') return 'shield';
    if (r.group === 'scripts') return 'terminal';
    if (r.group === 'assets') return 'image';
    return 'file';
  }

  function kindLabel(skill) {
    if (skill.license.kind === 'derived') return 'Derived skill';
    if (skill.libraryId === 'mp-design-rule-book') return 'First-party';
    return 'External library';
  }

  function breadcrumbs(items) {
    return `<nav class="breadcrumbs" aria-label="Breadcrumb">${items
      .map((item, i) => {
        const last = i === items.length - 1;
        if (!last && item.href) return `<a href="${attr(item.href)}">${e(item.label)}</a>`;
        return `<span class="${last ? 'current' : ''}">${e(item.label)}</span>`;
      })
      .join('<span class="sep">/</span>')}</nav>`;
  }

  function sectionTabs(items) {
    if (!items.length) return '';
    return `<nav class="tabs" aria-label="Page sections">${items
      .map((item, i) => `<button type="button" class="tab${i === 0 ? ' active' : ''}" data-scroll-target="${attr(item.target)}">${e(item.label)}</button>`)
      .join('')}</nav>`;
  }

  function inspectorTabs(items) {
    if (!items.length) return '';
    return `<nav class="inspector-tabs" aria-label="Inspector sections">${items
      .map((item, i) => `<button type="button" class="${i === 0 ? 'active' : ''}" data-inspector-jump="${attr(item.target)}">${e(item.label)}</button>`)
      .join('')}</nav>`;
  }

  function chip(label, cls = '') {
    return `<span class="chip ${cls}">${e(label)}</span>`;
  }

  function statPill(iconName, value, label) {
    return `<span class="stat-pill" aria-label="${attr(`${value} ${label}`)}">${icon(iconName)}<strong>${e(value)}</strong>${e(label)}</span>`;
  }

  function emptyState(title, message, iconName = 'info') {
    return `<div class="empty-state">${icon(iconName)}<strong>${e(title)}</strong><p>${e(message)}</p></div>`;
  }

  function codeBlock(code, lang = 'text', withHead = true) {
    const language = String(lang || 'text').toLowerCase().replace(/[^a-z0-9+#._-]/g, '') || 'text';
    return `<div class="code-block" data-lang="${attr(language)}">${
      withHead
        ? `<div class="code-block-head"><span class="code-lang">${e(language)}</span><button type="button" class="copy-btn" data-copy>${icon('copy')} Copy</button></div>`
        : ''
    }<pre><code class="language-${attr(language)}">${e(code)}</code></pre></div>`;
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  async function copyText(text) {
    const value = String(text ?? '');
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
    }
    showToast('Copied to clipboard');
  }

  function highlight(text, query) {
    const raw = String(text ?? '');
    const tokens = [...new Set(String(query || '').toLowerCase().split(/\s+/).filter(Boolean))];
    if (!tokens.length) return e(raw);
    const re = new RegExp(`(${tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig');
    return raw
      .split(re)
      .map((part, i) => (i % 2 ? `<mark>${e(part)}</mark>` : e(part)))
      .join('');
  }

  /* ------------------------------------------------------------------ */
  /* Tree data                                                          */
  /* ------------------------------------------------------------------ */

  function buildTree(entries) {
    const root = { name: '', path: '', type: 'dir', children: [], count: 0 };
    const dirs = new Map([['', root]]);
    for (const entry of entries) {
      const parts = String(entry.path).split('/').filter(Boolean);
      let parent = root;
      let acc = '';
      for (let i = 0; i < parts.length - 1; i++) {
        acc = acc ? `${acc}/${parts[i]}` : parts[i];
        let dir = dirs.get(acc);
        if (!dir) {
          dir = { name: parts[i], path: acc, type: 'dir', children: [], count: 0 };
          dirs.set(acc, dir);
          parent.children.push(dir);
        }
        parent = dir;
      }
      const name = parts[parts.length - 1] || entry.path;
      parent.children.push({
        name,
        path: entry.path,
        type: 'file',
        size: entry.size,
        kind: entry.kind,
        lang: entry.lang,
        text: entry.text,
        skillId: entry.skillId,
        relPath: entry.relPath,
      });
    }
    const finalize = (node) => {
      if (node.type === 'file') {
        node.count = 1;
        return 1;
      }
      node.children.sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name) : a.type === 'dir' ? -1 : 1));
      node.count = node.children.reduce((n, c) => n + finalize(c), 0);
      return node.count;
    };
    finalize(root);
    return root;
  }

  function getSkillTree(skillId) {
    const key = `skill:${skillId}`;
    if (state.treeCache.has(key)) return state.treeCache.get(key);
    const skill = SKILLS_BY_ID.get(skillId);
    const tree = buildTree((skill?.files || []).map((f) => ({ ...f })));
    state.treeCache.set(key, tree);
    return tree;
  }

  function getLibraryTree(lib) {
    const key = `library:${lib.id}`;
    if (state.treeCache.has(key)) return state.treeCache.get(key);
    const multi = lib.skillIds.length > 1;
    const titleCounts = new Map();
    for (const id of lib.skillIds) {
      const s = SKILLS_BY_ID.get(id);
      if (!s) continue;
      titleCounts.set(s.title, (titleCounts.get(s.title) || 0) + 1);
    }
    const entries = [];
    for (const id of lib.skillIds) {
      const s = SKILLS_BY_ID.get(id);
      if (!s) continue;
      const rawLabel = multi ? (titleCounts.get(s.title) > 1 ? `${s.title} (${s.id})` : s.title) : '';
      const label = rawLabel.replace(/\//g, '-');
      for (const f of s.files) {
        entries.push({
          ...f,
          path: multi ? `${label}/${f.path}` : f.path,
          skillId: s.id,
          relPath: f.path,
        });
      }
    }
    const tree = buildTree(entries);
    state.treeCache.set(key, tree);
    return tree;
  }

  function isExpanded(key, auto = false) {
    if (state.collapsed.has(key)) return false;
    return state.expanded.has(key) || auto;
  }

  function ancestorKeys(filePath, prefix) {
    const parts = String(filePath).split('/').filter(Boolean);
    const out = [];
    for (let i = 1; i <= parts.length; i++) out.push(`${prefix}:${parts.slice(0, i).join('/')}`);
    return out;
  }

  function getLibraryCollections(lib) {
    if (state.collectionCache.has(lib.id)) return state.collectionCache.get(lib.id);
    const root = getLibraryTree(lib);
    const total = Math.max(1, lib.counts.files);
    const candidates = [];
    const walk = (node, depth) => {
      if (node.type !== 'dir') return;
      const dirs = node.children.filter((c) => c.type === 'dir');
      if (depth >= 2 && dirs.length >= 3 && dirs.length <= 8) {
        const covered = dirs.reduce((n, c) => n + c.count, 0);
        const coverage = covered / total;
        if (covered >= 10 && coverage >= 0.4) {
          const subdirScore =
            dirs.reduce((n, c) => n + c.children.filter((x) => x.type === 'dir').length, 0) / dirs.length;
          candidates.push({
            node,
            dirs,
            covered,
            coverage,
            depth,
            score: coverage * 10 + Math.min(dirs.length, 6) * 0.4 + Math.min(subdirScore, 8) * 0.3,
          });
        }
      }
      for (const c of node.children) if (c.type === 'dir') walk(c, depth + 1);
    };
    walk(root, 0);
    candidates.sort((a, b) => b.score - a.score || a.depth - b.depth);
    const best = candidates[0];
    const collections = [];
    if (best) {
      for (const dir of best.dirs) {
        const subdirs = dir.children
          .filter((c) => c.type === 'dir')
          .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
        const popular = subdirs.slice(0, 4).map((d) => ({ name: d.name, count: d.count }));
        collections.push({
          name: dir.name,
          files: dir.count,
          components: subdirs.length,
          path: dir.path,
          popular,
          more: Math.max(0, subdirs.length - popular.length),
        });
      }
    }
    const result = {
      collections,
      rootPath: best?.node.path || '',
      isComponents: /content|component/i.test(best?.node.path || ''),
    };
    state.collectionCache.set(lib.id, result);
    return result;
  }

  function autoTreeKeys(mode, skillId) {
    const set = new Set();
    const r = state.route;
    if (!r) return set;
    if (mode === 'side') {
      if (r.name === 'library') {
        const lib = LIBRARIES_BY_ID.get(r.id);
        const first = (lib?.skillIds || []).map((id) => SKILLS_BY_ID.get(id)).find(Boolean);
        const gid = first ? atlasGroupAssignments.get(first.id) : null;
        if (gid) {
          set.add(`atlas:group:${gid}`);
          set.add(`atlas:lib:${gid}:${r.id}`);
        }
      }
      if ((r.name === 'skill' || r.name === 'file' || r.name === 'folder') && SKILLS_BY_ID.has(r.id)) {
        const s = SKILLS_BY_ID.get(r.id);
        const gid = atlasGroupAssignments.get(s.id);
        if (gid) {
          set.add(`atlas:group:${gid}`);
          set.add(`atlas:lib:${gid}:${s.libraryId}`);
        }
        set.add(`skill:${s.id}`);
      }
    }
    if ((r.name === 'file' || r.name === 'folder') && r.id === skillId) {
      const p = r.name === 'file' ? r.filePath : r.folderPath;
      const parts = p.split('/');
      const upto = r.name === 'folder' ? parts.length : parts.length - 1;
      for (let i = 1; i <= upto; i++) set.add(`${mode}:${r.id}:${parts.slice(0, i).join('/')}`);
    }
    return set;
  }

  /* ------------------------------------------------------------------ */
  /* Filtering                                                          */
  /* ------------------------------------------------------------------ */

  function matchesQuery(skill, q) {
    if (!q) return true;
    const hay = [
      skill.title, skill.id, skill.description, skill.libraryName,
      skill.license?.short, skill.author, ...(skill.tags || []),
    ].join(' ').toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every((t) => hay.includes(t));
  }

  function matchesFilters(skill) {
    for (const key of state.filters) {
      const def = FILTERS.find((f) => f.key === key);
      if (def && !def.test(skill)) return false;
    }
    return true;
  }

  function filteredSkills() {
    const q = state.filter.trim();
    const list = SKILLS.filter((s) => {
      if (state.atlasGroup && atlasGroupAssignments.get(s.id) !== state.atlasGroup) return false;
      return matchesQuery(s, q) && matchesFilters(s);
    });
    return sortSkills(list);
  }

  function sortSkills(list) {
    const collator = new Intl.Collator('en');
    return list.sort((a, b) => {
      if (state.sort === 'files') return b.counts.files - a.counts.files || collator.compare(a.title, b.title);
      if (state.sort === 'references') return b.counts.references - a.counts.references || collator.compare(a.title, b.title);
      if (state.sort === 'library') return collator.compare(a.libraryName, b.libraryName) || collator.compare(a.title, b.title);
      return collator.compare(a.title, b.title);
    });
  }

  function homeLedgerSkills() {
    const q = state.homeQuery.trim();
    return sortSkills(SKILLS.filter((s) => matchesFilters(s) && matchesQuery(s, q)));
  }

  /* ------------------------------------------------------------------ */
  /* Routing                                                            */
  /* ------------------------------------------------------------------ */  function decode(s) {
    try { return decodeURIComponent(s); } catch { return s; }
  }

  function parseRoute() {
    const raw = (location.hash || '#/').replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const parts = pathPart.split('/').filter(Boolean).map(decode);
    const query = new URLSearchParams(queryPart || '');
    if (!parts.length) return { name: 'home', query };
    const [name, id, ...rest] = parts;
    if (name === 'skill' && id) return { name: 'skill', id, tab: query.get('tab') || 'overview', query };
    if (name === 'file' && id && rest.length) return { name: 'file', id, filePath: rest.join('/'), query };
    if (name === 'folder' && id && rest.length) return { name: 'folder', id, folderPath: rest.join('/'), query };
    if (name === 'library' && id) return { name: 'library', id, query };
    if (name === 'resource' && id) return { name: 'resource', id, query };
    if (['skills', 'libraries', 'resources', 'licensing'].includes(name)) return { name, query };
    return { name: 'not-found', raw: location.hash, query };
  }

  function navigate(href) {
    if (location.hash === href) render();
    else location.hash = href;
  }

  function routeKey(route) {
    return [route.name, route.id || '', route.filePath || '', route.tab || '', route.query?.toString() || ''].join('|');
  }

  /* ------------------------------------------------------------------ */
  /* Sidebar                                                            */
  /* ------------------------------------------------------------------ */

  function activeNav(route) {
    if (route.name === 'home') return 'home';
    if (['skill', 'file', 'skills'].includes(route.name)) return 'skills';
    if (['library', 'libraries'].includes(route.name)) return 'libraries';
    if (['resource', 'resources'].includes(route.name)) return 'resources';
    if (route.name === 'licensing') return 'licensing';
    return '';
  }

  function currentSkillId() {
    const r = state.route;
    return r && ['skill', 'file'].includes(r.name) ? r.id : null;
  }

  function atlasLink({ href, label, iconName, active = false, section = null, external = false, count = null }) {
    return `<a class="side-item${active ? ' on' : ''}" href="${attr(href)}"${section ? ` data-section-link="${attr(section)}"` : ''}${external ? ' target="_blank" rel="noopener noreferrer"' : ''}${active ? ' aria-current="page"' : ''}>
      ${icon(iconName)}<span class="side-label">${e(label)}</span>${count == null ? (external ? `<span class="side-count">${icon('external')}</span>` : '') : `<span class="side-count">${fmt(count)}</span>`}
    </a>`;
  }

  function renderAtlasGroupNode(group) {
    const route = state.route || parseRoute();
    const key = `atlas:group:${group.id}`;
    const auto = autoTreeKeys('side');
    const open = isExpanded(key, auto.has(key));
    const activeSkillId = currentSkillId();
    const active = state.atlasGroup === group.id || (activeSkillId && atlasGroupAssignments.get(activeSkillId) === group.id);
    return `<div class="atlas-node">
      <div class="atlas-row">
        <button class="atlas-caret" type="button" data-tree-toggle="${attr(key)}" aria-expanded="${open}" aria-label="${open ? 'Collapse' : 'Expand'} ${attr(group.name)}">${icon('chevron')}</button>
        <a class="atlas-link${active ? ' on' : ''}" href="#/skills?atlas=${encodeURIComponent(group.id)}"${state.atlasGroup === group.id ? ' aria-current="page"' : ''}>
          <span class="group-swatch" style="--c:${group.color}"></span>
          <span class="atlas-label">${e(group.name)}</span>
          <span class="side-count">${fmt(group.count)}</span>
        </a>
      </div>
      ${open ? `<div class="atlas-children">${group.libraries.map((lib) => renderAtlasLibraryNode(group, lib, 1)).join('')}</div>` : ''}
    </div>`;
  }

  function renderAtlasLibraryNode(group, lib, depth) {
    const route = state.route || parseRoute();
    const activeSkillId = currentSkillId();
    const skills = lib.skillIds
      .map((id) => SKILLS_BY_ID.get(id))
      .filter((s) => s && atlasGroupAssignments.get(s.id) === group.id);
    if (!skills.length) return '';
    const key = `atlas:lib:${group.id}:${lib.id}`;
    const auto = autoTreeKeys('side');
    const open = isExpanded(key, auto.has(key));
    const active = route.name === 'library' && route.id === lib.id;
    return `<div class="atlas-node">
      <div class="atlas-row" style="--depth:${depth}">
        <button class="atlas-caret" type="button" data-tree-toggle="${attr(key)}" aria-expanded="${open}" aria-label="${open ? 'Collapse' : 'Expand'} ${attr(lib.name)}">${icon('chevron')}</button>
        <a class="atlas-link${active ? ' on' : ''}" href="${libraryHref(lib.id)}">
          ${icon('layers')}<span class="atlas-label">${e(lib.name)}</span><span class="side-count">${fmt(skills.length)}</span>
        </a>
      </div>
      ${open ? `<div class="atlas-children">${skills.map((s) => `<a class="atlas-file${activeSkillId === s.id ? ' on' : ''}" style="--depth:${depth + 1}" href="${skillHref(s.id)}">
        ${icon('sparkle')}<span class="atlas-label">${e(s.title)}</span><span class="side-count">${fmt(s.counts.files)}</span>
      </a>`).join('')}</div>` : ''}
    </div>`;
  }

  function renderSidebar() {
    const el = document.getElementById('sidebar');
    if (!el) return;
    const previousScroll = el.scrollTop;
    const route = state.route || parseRoute();
    const section = route.name === 'home' ? route.query.get('section') : null;
    const activeSkillId = currentSkillId();
    const activeGroupId = state.atlasGroup || (activeSkillId ? atlasGroupAssignments.get(activeSkillId) : null);
    el.innerHTML = `<div class="sidebar-inner atlas-sidebar">
      <div class="sidebar-head">
        <div>
          <span class="eyebrow">Registry</span>
          <h2>Skill Library</h2>
        </div>
        <div class="sidebar-head-actions">
          <span class="count-pill">${fmt(COUNTS.skills)}</span>
          <button class="icon-btn sidebar-close" type="button" data-action="toggle-sidebar" aria-label="Close navigation">${icon('x')}</button>
        </div>
      </div>
      <nav class="atlas-nav" id="atlas-nav" aria-label="Catalogue sections">
        ${atlasLink({ href: '#/', label: 'Overview', iconName: 'compass', active: route.name === 'home' && !section })}
        ${atlasLink({ href: '#/?section=ledger', label: 'Bench Ledger', iconName: 'sliders', active: section === 'ledger', section: 'ledger' })}
        <div class="side-label-head">Foundations</div>
        ${atlasLink({ href: '#/?section=system', label: 'System Map', iconName: 'layers', active: section === 'system', section: 'system' })}
        ${atlasLink({ href: '#/?section=groups', label: 'Skill Groups', iconName: 'grid', active: section === 'groups', section: 'groups' })}
        <div class="side-label-head">Components</div>
        ${ATLAS_GROUPS.map(renderAtlasGroupNode).join('')}
        <div class="side-label-head">Patterns</div>
        ${atlasLink({ href: '#/skills', label: 'Skill Library', iconName: 'book', active: route.name === 'skills' && !state.atlasGroup })}
        ${atlasLink({ href: '#/?section=anatomy', label: 'Skill Anatomy', iconName: 'file', active: section === 'anatomy', section: 'anatomy' })}
        ${atlasLink({ href: '#/?section=howto', label: 'How to Use', iconName: 'info', active: section === 'howto', section: 'howto' })}
        ${atlasLink({ href: '#/?section=responsive', label: 'Responsive', iconName: 'panel-right', active: section === 'responsive', section: 'responsive' })}
        ${atlasLink({ href: '#/?section=accessibility', label: 'Accessibility', iconName: 'shield', active: section === 'accessibility', section: 'accessibility' })}
      </nav>
      <a class="side-all${route.name === 'skills' ? ' on' : ''}" href="#/skills"><span>All Skills</span><span>${fmt(COUNTS.skills)}</span></a>
      <div class="atlas-side-foot">
        <span>Generated from <code>skills-lock.json</code> + each <code>SKILL.md</code>.</span>
        <span>Press <code>/</code> to search the library.</span>
        <a href="${attr(OWNER.repo)}" target="_blank" rel="noopener noreferrer">${icon('link')} Source repository</a>
        <span>© 2026 Manav Tyagi · ${e(OWNER.domain)}</span>
      </div>
    </div>`;
    el.scrollTop = previousScroll;
  }

  /* ------------------------------------------------------------------ */
  /* Generic tree rendering                                             */
  /* ------------------------------------------------------------------ */

  function renderTreeChildren(node, ctx, depth = 0) {
    return node.children.map((child) => {
      const isDir = child.type === 'dir';
      const key = `${ctx.keyPrefix}:${child.path}`;
      const auto = ctx.autoKeys ? ctx.autoKeys.has(key) : false;
      const open = isDir && isExpanded(key, auto);
      const active = ctx.selectedPath && child.path === ctx.selectedPath;
      const caret = isDir
        ? `<button class="tree-caret" type="button" data-tree-toggle="${attr(key)}" aria-expanded="${open}" aria-label="${open ? 'Collapse' : 'Expand'} ${attr(child.name)}">${icon('chevron')}</button>`
        : '<span class="tree-caret-spacer"></span>';
      const folderLink = isDir && ctx.skillId;
      const main = isDir
        ? folderLink
          ? `<a class="tree-main tree-dir${active ? ' active' : ''}" href="${folderHref(ctx.skillId, child.path)}" title="${attr(child.path)}">
              ${icon('folder')}<span class="tree-label">${e(child.name)}</span><span class="tree-count">${fmt(child.count)}</span>
            </a>`
          : `<button class="tree-main tree-dir" type="button" data-tree-toggle="${attr(key)}" aria-expanded="${open}">
              ${icon('folder')}<span class="tree-label">${e(child.name)}</span><span class="tree-count">${fmt(child.count)}</span>
            </button>`
        : `<a class="tree-main tree-file${active ? ' active' : ''}" href="${fileHref(child.skillId || ctx.skillId, child.relPath || child.path)}" title="${attr(child.path)}">
            ${icon(fileIcon(child.kind))}<span class="tree-label">${e(child.name)}</span>
          </a>`;
      const children = open
        ? `<div class="tree-children">${renderTreeChildren(child, ctx, depth + 1)}</div>`
        : '';
      return `<div class="tree-node" data-path="${attr(child.path)}"><div class="tree-row">${caret}${main}</div>${children}</div>`;
    }).join('');
  }

  /* ------------------------------------------------------------------ */
  /* Main views                                                         */
  /* ------------------------------------------------------------------ */

  function renderMain(route) {
    const main = document.getElementById('main');
    if (!main) return;
    let html = '';
    switch (route.name) {
      case 'home': html = renderHome(); break;
      case 'skills': html = renderSkillsIndex(route); break;
      case 'libraries': html = renderLibrariesIndex(); break;
      case 'resources': html = renderResourcesIndex(route); break;
      case 'licensing': html = renderLicensing(); break;
      case 'library': html = renderLibrary(route.id); break;
      case 'skill': html = renderSkill(route.id, route.tab); break;
      case 'file': html = renderFile(route.id, route.filePath); break;
      case 'folder': html = renderFolder(route.id, route.folderPath); break;
      case 'resource': html = renderResource(route.id); break;
      default: html = renderNotFound('This page does not exist', 'The address is not part of the Skill Library.');
    }
    main.innerHTML = `<div class="main-inner">${html}</div>`;
  }

  function renderNotFound(title, message) {
    return `<div class="not-found">${icon('info')}<h1>${e(title)}</h1><p>${e(message)}</p><a class="btn primary" href="#/">Back to the library ${icon('arrow-right')}</a></div>`;
  }

  function footerNote() {
    return `<div class="footer-note"><span>MP Design Rule Book · ${e(OWNER.domain)} · generated ${e(META.generatedDate || '')}</span><span>${fmt(COUNTS.skills)} skills keep their original licenses · <a href="#/licensing">License map</a></span></div>`;
  }

  /* ---------------------------- Home -------------------------------- */

  const SPOTLIGHT_IDS = ['light-tunnel', 'project-licensing', 'gravitas', 'react-bits', 'prism', 'folder-structure'];

  function spotlightSkills() {
    const picks = SPOTLIGHT_IDS.map((id) => SKILLS_BY_ID.get(id)).filter(Boolean);
    if (picks.length >= 3) return picks;
    return SKILLS.filter((s) => s.libraryId === 'mp-design-rule-book').slice(0, 6);
  }

  function spotlightStat(ic, value, label) {
    return `<span class="spotlight-stat">${icon(ic)}<b>${fmt(value)}</b><span>${e(label)}</span></span>`;
  }

  function renderSpotlight() {
    const picks = spotlightSkills();
    const color = (s) => groupOf(s)?.color || 'var(--accent)';
    return `<aside class="spotlight" aria-label="Featured skills" style="--c:${color(picks[0])}">
        <div class="spotlight-top">
          <span class="spotlight-kicker">${icon('sparkle')} Featured skill</span>
          <span class="spotlight-counter"><b data-spotlight-current>01</b> / ${String(picks.length).padStart(2, '0')}</span>
        </div>
        <div class="spotlight-stage">
          ${picks.map((s, i) => {
            const g = groupOf(s);
            return `<article class="spotlight-panel${i === 0 ? ' is-active' : ''}" id="spotlight-panel-${i}" data-spotlight-panel="${i}" role="tabpanel" aria-labelledby="spotlight-tab-${i}" style="--c:${color(s)}"${i === 0 ? '' : ' hidden'}>
              <span class="spotlight-mono" aria-hidden="true">${e(monogram(s.title))}</span>
              <span class="spotlight-index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
              <div class="spotlight-body">
                <span class="spotlight-lib"><i aria-hidden="true"></i>${e(s.libraryName)} · ${e(g ? g.name : 'Skill')}</span>
                <h2><a href="${skillHref(s.id)}">${e(s.title)}</a></h2>
                <p>${e(s.summary)}</p>
                <div class="spotlight-stats">
                  ${spotlightStat('file', s.counts.files, word(s.counts.files, 'file'))}
                  ${spotlightStat('book', s.counts.references, 'refs')}
                  ${spotlightStat('terminal', s.counts.scripts, word(s.counts.scripts, 'script'))}
                  <span class="spotlight-license">${e(s.license.short)}</span>
                </div>
                <div class="spotlight-actions">
                  <a class="btn primary small" href="${skillHref(s.id)}">Open skill ${icon('arrow-right')}</a>
                  <a class="btn small" href="${skillHref(s.id)}?tab=files">${icon('layers')} Browse files</a>
                </div>
              </div>
            </article>`;
          }).join('')}
        </div>
        <div class="spotlight-tabs" role="tablist" aria-label="Featured skills">
          ${picks.map((s, i) => `<button type="button" role="tab" id="spotlight-tab-${i}" class="spotlight-tab${i === 0 ? ' is-active' : ''}" aria-selected="${i === 0}" aria-controls="spotlight-panel-${i}" tabindex="${i === 0 ? '0' : '-1'}" data-spotlight="${i}" title="${attr(s.title)}"><span>${String(i + 1).padStart(2, '0')}</span><b>${e(s.title)}</b></button>`).join('')}
        </div>
      </aside>`;
  }

  function setSpotlight(index) {
    const root = document.querySelector('.spotlight');
    if (!root) return;
    const tabs = $$('[data-spotlight]', root);
    const panels = $$('[data-spotlight-panel]', root);
    if (!tabs.length) return;
    const i = ((index % tabs.length) + tabs.length) % tabs.length;
    state.spotlightIndex = i;
    tabs.forEach((tab, ti) => {
      const on = ti === i;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    panels.forEach((panel, pi) => {
      const on = pi === i;
      panel.classList.toggle('is-active', on);
      if (on) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    });
    const counter = root.querySelector('[data-spotlight-current]');
    if (counter) counter.textContent = String(i + 1).padStart(2, '0');
    const active = panels[i];
    if (active) root.style.setProperty('--c', active.style.getPropertyValue('--c') || 'var(--accent)');
  }

  function stopSpotlight() {
    if (spotlightTimer) {
      clearInterval(spotlightTimer);
      spotlightTimer = null;
    }
  }

  function startSpotlight() {
    stopSpotlight();
    const root = document.querySelector('.spotlight');
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const count = root.querySelectorAll('[data-spotlight]').length;
    if (count < 2) return;
    spotlightTimer = setInterval(() => {
      if (!document.body.contains(root)) { stopSpotlight(); return; }
      if (document.hidden || root.matches(':hover') || root.contains(document.activeElement)) return;
      setSpotlight((state.spotlightIndex || 0) + 1);
    }, 5600);
  }

  function animateCounters() {
    const els = $$('[data-count]');
    if (!els.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      for (const el of els) {
        if (!el.isConnected) return;
        el.textContent = fmt(Math.round((Number(el.dataset.count) || 0) * eased));
      }
      if (p < 1) requestAnimationFrame(tick);
      else for (const el of els) if (el.isConnected) el.textContent = fmt(Number(el.dataset.count) || 0);
    };
    requestAnimationFrame(tick);
  }

  function renderTicker() {
    const items = [
      `${fmt(SKILLS.length)} skills`, `${fmt(LIBRARIES.length)} libraries`, `${fmt(COUNTS.files)} files`,
      `${fmt(COUNTS.references)} references`, `${fmt(COUNTS.scripts)} scripts`, `${fmt(COUNTS.agents)} agents`,
      `${fmt(PROJECTS.length)} project copies`, ...ATLAS_GROUPS.map((g) => `${g.name} · ${g.count}`),
    ];
    const seq = items.map((item) => `<span class="ticker-item">${e(item)}</span>`).join('');
    return `<div class="ticker" aria-hidden="true"><div class="ticker-track"><div class="ticker-group">${seq}</div><div class="ticker-group">${seq}</div></div></div>`;
  }

  function homeSection({ id, title, sub = '', action = '', body, className = '' }) {
    return `<section class="home-section ${className}" id="${id}">
      <div class="home-section-head">
        <div class="home-section-title"><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>
        ${action}
      </div>
      ${body}
    </section>`;
  }

  function renderGroupsSection() {
    return homeSection({
      id: 'atlas-groups',
      title: 'Explore the library',
      sub: 'Five working groups derived from each skill&rsquo;s source library and role.',
      action: `<span class="home-section-tag">${fmt(SKILLS.length)} skills</span>`,
      body: `<div class="atlas-group-grid">${ATLAS_GROUPS.map((g) => `<a class="atlas-group-card" href="#/skills?atlas=${encodeURIComponent(g.id)}" style="--c:${g.color}">
        <div class="atlas-group-head">
          <span class="atlas-group-glyph">${icon(g.icon)}</span>
          <div class="atlas-group-title"><h3>${e(g.name)}</h3><p>${g.libraries.slice(0, 3).map((l) => e(l.name)).join(' · ')}${g.libraries.length > 3 ? ` · +${g.libraries.length - 3}` : ''}</p></div>
          <div class="atlas-group-count"><b>${fmt(g.count)}</b><span>skills</span></div>
        </div>
        <div class="group-meter"><span style="width:${((g.count / Math.max(1, SKILLS.length)) * 100).toFixed(1)}%"></span></div>
        <div class="atlas-group-skills">${g.skills.slice(0, 4).map((s) => `<span>${e(s.title)}</span>`).join('')}${g.skills.length > 4 ? `<span class="more">+${fmt(g.skills.length - 4)}</span>` : ''}</div>
      </a>`).join('')}<a class="atlas-group-card is-all" href="#/skills" style="--c:var(--ink-3)">
        <div class="atlas-group-head">
          <span class="atlas-group-glyph">${icon('book')}</span>
          <div class="atlas-group-title"><h3>All skills</h3><p>The complete registry, ungrouped</p></div>
          <div class="atlas-group-count"><b>${fmt(SKILLS.length)}</b><span>skills</span></div>
        </div>
        <div class="group-meter"><span style="width:100%"></span></div>
        <div class="atlas-group-skills"><span>Grid or list</span><span>Sort by size</span><span>Search by tag</span><span class="more">${icon('arrow-right')}</span></div>
      </a></div>`,
    });
  }

  function renderSystemSection() {
    return homeSection({
      id: 'atlas-system',
      title: 'The system at a glance',
      sub: 'The book holds the originals. One sync command fans them out to every project - never the other way round.',
      action: `<span class="home-section-tag">${icon('refresh')} Canonical &rarr; copies</span>`,
      body: `<div class="system-grid">
        <div class="system-book">
          <div class="system-label">Canonical registry</div>
          <div class="book-card">
            <div class="book-card-top"><span class="book-mark">M</span><span>THE BOOK</span></div>
            <strong>skills/</strong>
            <p>${fmt(SKILLS.length)} canonical skills</p>
            <p class="mono">${fmt(COUNTS.files)} files · skills-lock.json</p>
            <div class="book-dots">${ATLAS_GROUPS.map((g) => `<i style="background:${g.color}"></i>`).join('')}</div>
          </div>
          <p class="system-caption">One source of truth</p>
        </div>
        <div class="system-sync">
          <span class="sync-line"></span>
          <div class="sync-orb">${icon('refresh')}</div>
          <code>sync-skills.mjs --apply</code>
          <span>one command</span>
        </div>
        <div class="system-copies">
          <div class="system-label">Project copies · ${fmt(PROJECTS.length)}</div>
          <div class="copy-grid">
            ${PROJECTS.map((p) => `<a class="copy-card" href="${resourceHref('doc:docs/PROJECTS-REGISTRY.md')}" title="${attr(p.description)}"><span class="copy-name">${icon('folder')}<span>${e(p.name)}</span></span><b>${e(p.skillsRaw)}</b></a>`).join('')}
            <span class="copy-card ghost">${icon('package')} next project</span>
          </div>
          <p class="system-note">Copies are never edited by hand - changes happen in the book.</p>
        </div>
      </div>
      <div class="map-foot"><span><b>skills/</b> canonical originals in the book</span><span><b>sync-skills.mjs</b> one command, one direction</span><span><b>${fmt(PROJECTS.length)} projects</b> read-only copies</span></div>`,
    });
  }

  function renderAnatomySection() {
    const withRefs = SKILLS.filter((s) => s.counts.references).length;
    const withScripts = SKILLS.filter((s) => s.counts.scripts).length;
    const withAgents = SKILLS.filter((s) => s.counts.agents).length;
    const withMedia = SKILLS.filter((s) => s.counts.media).length;
    return homeSection({
      id: 'atlas-anatomy',
      title: 'Skill anatomy',
      sub: 'A skill is a folder, not a single file.',
      body: `<pre class="atlas-tree-code">skills/&lt;id&gt;/
├── SKILL.md          entry point
├── references/       ${fmt(withRefs)} skills
├── scripts/          ${fmt(withScripts)} skills
├── agents/           ${fmt(withAgents)} skills
├── assets/           ${fmt(withMedia)} skills
└── LICENSE           when the source requires it</pre>
      <p class="panel-note">SKILL.md is the entry point. References, scripts, agents, assets and examples are optional and are loaded only when the skill asks for them.</p>
      <a class="block-link" href="#/skills">Browse every skill ${icon('arrow-right')}</a>`,
    });
  }

  function renderHowToSection() {
    return homeSection({
      id: 'atlas-howto',
      title: 'How to use',
      sub: 'Read, load, then sync.',
      body: `<ol class="step-list">
        <li><b>Pick a skill</b><span>Search by name, library, license or file path.</span></li>
        <li><b>Read SKILL.md</b><span>The entry point explains when to use it and what to load.</span></li>
        <li><b>Load references on demand</b><span>Open only the files the instructions call for.</span></li>
        <li><b>Preserve project rules</b><span>AGENTS.md and the workspace design rules stay higher priority.</span></li>
        <li><b>Sync copies</b><span><code>node scripts/sync-skills.mjs --apply</code> pushes the book&rsquo;s originals into every project.</span></li>
      </ol>`,
    });
  }

  function renderResponsiveSection() {
    return homeSection({
      id: 'atlas-responsive',
      title: 'Responsive',
      sub: 'Desktop-first, then drawers.',
      body: `<div class="breakpoint-list">
        <span><b>≥1241</b> three columns</span>
        <span><b>≤1240</b> inspector drawer</span>
        <span><b>≤900</b> sidebar drawer</span>
      </div>
      <p class="panel-note">The reading column stays fluid; navigation and the inspector become overlays instead of squeezing the content.</p>`,
    });
  }

  function renderAccessibilitySection() {
    return homeSection({
      id: 'atlas-accessibility',
      title: 'Accessibility',
      sub: 'Keyboard-first and reduced-motion aware.',
      body: `<div class="a11y-grid">
        <div>${icon('search')}<b>⌘K / /</b><span>Open search from anywhere.</span></div>
        <div>${icon('arrow-right')}<b>↑ ↓ ↵</b><span>Move through results and open.</span></div>
        <div>${icon('x')}<b>Esc</b><span>Close drawers and dialogs.</span></div>
        <div>${icon('shield')}<b>Reduced motion</b><span>Animations collapse when requested.</span></div>
      </div>`,
    });
  }

  function renderHomeLedgerResults() {
    const list = homeLedgerSkills();
    if (!list.length) return emptyState('No skills match', 'Try a different search or clear a filter chip.', 'filter');
    const rows = list.map((s, i) => {
      const g = groupOf(s);
      return `<a class="ledger-row" href="${skillHref(s.id)}" style="--c:${g?.color || 'var(--accent)'}">
        <span class="ledger-index">${String(i + 1).padStart(3, '0')}</span>
        ${skillIcon(s)}
        <span class="ledger-skill"><strong>${e(s.title)}</strong><span>${e(s.libraryName)}</span></span>
        <span class="ledger-group"><i></i>${e(g ? g.name : '—')}</span>
        <span class="ledger-count">${fmt(s.counts.files)}</span>
        <span class="ledger-count">${fmt(s.counts.references)}</span>
        <span class="ledger-count">${fmt(s.counts.scripts)}</span>
        <span class="ledger-license">${e(s.license.short)}</span>
        <span class="ledger-arrow">${icon('arrow-right')}</span>
      </a>`;
    }).join('');
    return `<div class="ledger-scroll">
      <div class="ledger-head" aria-hidden="true">
        <span>No.</span><span></span><span>Skill</span><span>Group</span><span>Files</span><span>Refs</span><span>Scripts</span><span>License</span><span></span>
      </div>
      <div class="ledger-rows">${rows}</div>
    </div>`;
  }

  function refreshHomeLedger(focusSelector) {
    const results = document.getElementById('home-ledger-results');
    if (!results) return;
    results.innerHTML = renderHomeLedgerResults();
    const list = homeLedgerSkills();
    const status = document.getElementById('home-ledger-status');
    if (status) status.textContent = `Showing ${fmt(list.length)} of ${fmt(SKILLS.length)} skills`;
    const total = document.getElementById('home-ledger-total');
    if (total) total.textContent = `${fmt(list.length)} rows`;
    $$('.ledger-chips .filter-chip[data-filter]').forEach((b) => {
      const on = state.filters.has(b.dataset.filter);
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const all = document.querySelector('[data-ledger-reset]');
    if (all) {
      all.classList.toggle('active', !state.filters.size);
      all.setAttribute('aria-pressed', String(!state.filters.size));
    }
    if (focusSelector) requestAnimationFrame(() => document.querySelector(focusSelector)?.focus({ preventScroll: true }));
  }

  function renderHomeLedger() {
    const list = homeLedgerSkills();
    return `<section class="home-section ledger-section" id="atlas-ledger">
      <div class="home-section-head">
        <div class="home-section-title"><h2>Bench ledger</h2><p>Every skill on one ruled line. Filter by what it carries, then open it on the bench.</p></div>
        <span class="home-section-tag"><span class="live-dot" aria-hidden="true"></span><span id="home-ledger-total">${fmt(list.length)} rows</span></span>
      </div>
      <div class="ledger-shell">
        <div class="ledger-toolbar">
          <label class="ledger-search">
            ${icon('search')}
            <input id="home-ledger-filter" type="search" value="${attr(state.homeQuery)}" placeholder="Filter ledger by name, library or tag…" aria-label="Filter the skill ledger">
          </label>
          <label class="ledger-sort">
            <span>Sort</span>
            <select class="select" id="home-ledger-sort" data-sort aria-label="Sort skills">
              <option value="name"${state.sort === 'name' ? ' selected' : ''}>A–Z</option>
              <option value="files"${state.sort === 'files' ? ' selected' : ''}>Most files</option>
              <option value="references"${state.sort === 'references' ? ' selected' : ''}>Most references</option>
              <option value="library"${state.sort === 'library' ? ' selected' : ''}>By library</option>
            </select>
          </label>
        </div>
        <div class="ledger-chips" role="group" aria-label="Filter skills">
          <button type="button" class="filter-chip chip-all${state.filters.size ? '' : ' active'}" data-ledger-reset aria-pressed="${!state.filters.size}">All <span class="chip-count">${fmt(SKILLS.length)}</span></button>
          ${FILTERS.map((f) => `<button type="button" class="filter-chip${state.filters.has(f.key) ? ' active' : ''}" data-filter="${f.key}" aria-pressed="${state.filters.has(f.key)}" title="${fmt(f.count)} skills">${e(f.label)} <span class="chip-count">${fmt(f.count)}</span></button>`).join('')}
        </div>
        <div id="home-ledger-results">${renderHomeLedgerResults()}</div>
        <div class="ledger-foot">
          <span id="home-ledger-status">Showing ${fmt(list.length)} of ${fmt(SKILLS.length)} skills</span>
          <a class="block-link" href="#/skills">Open full ledger ${icon('arrow-right')}</a>
        </div>
      </div>
    </section>`;
  }

  function renderHome() {
    const featured = SKILLS.filter((s) => s.libraryId === 'mp-design-rule-book').slice(0, 6);
    const libs = [...LIBRARIES]
      .sort((a, b) => (a.kind === b.kind ? b.counts.skills - a.counts.skills : a.kind === 'first-party' ? -1 : 1))
      .slice(0, 6);
    return `<div class="home">
      <section class="home-hero">
        <div class="home-hero-copy">
          <p class="atlas-eyebrow"><span class="pulse"></span>MP Design Rule Book / Skill Registry<span class="ed">Ed. 02 — 2026</span></p>
          <h1 class="hero-title">
            <span class="hero-line"><span>Every skill,</span></span>
            <span class="hero-line"><span>on the <em>bench</em><i class="hero-caret" aria-hidden="true"></i></span></span>
          </h1>
          <p class="lede">Every reusable skill in the Manav Design Rule Book - what it does, how it works, and a ready-to-paste example. The book keeps the originals; projects consume the copies.</p>
          <div class="mast-actions">
            <a class="btn primary" href="#/skills">Browse all ${fmt(SKILLS.length)} skills ${icon('arrow-right')}</a>
            <a class="btn" href="#/?section=howto" data-section-link="howto">How to use ${icon('arrow-right')}</a>
            <span class="kbd-hint"><kbd>/</kbd> or <kbd>⌘K</kbd> to search</span>
          </div>
          <dl class="hero-stats">
            <div><dt>Skills</dt><dd><span data-count="${SKILLS.length}">${fmt(SKILLS.length)}</span></dd></div>
            <div><dt>Files</dt><dd><span data-count="${COUNTS.files}">${fmt(COUNTS.files)}</span></dd></div>
            <div><dt>Libraries</dt><dd><span data-count="${LIBRARIES.length}">${fmt(LIBRARIES.length)}</span></dd></div>
            <div><dt>Project copies</dt><dd><span data-count="${PROJECTS.length}">${fmt(PROJECTS.length)}</span></dd></div>
          </dl>
        </div>
        ${renderSpotlight()}
      </section>

      ${renderTicker()}

      ${renderHomeLedger()}

      ${renderGroupsSection()}

      ${homeSection({
        id: 'atlas-featured',
        title: 'First-party skills',
        sub: 'Written and kept in this book as the canonical originals.',
        action: `<a class="block-link" href="#/skills">All ${fmt(SKILLS.length)} skills ${icon('arrow-right')}</a>`,
        body: `<div class="skill-grid">${featured.map(renderSkillCard).join('')}</div>`,
      })}

      ${homeSection({
        id: 'atlas-libraries',
        title: 'Libraries',
        sub: `${fmt(LIBRARIES.length)} source libraries; every upstream keeps its own license.`,
        action: `<a class="block-link" href="#/libraries">All libraries ${icon('arrow-right')}</a>`,
        body: `<div class="library-grid">${libs.map(renderLibraryCard).join('')}</div>`,
      })}

      ${renderSystemSection()}

      <div class="home-split">
        ${renderAnatomySection()}
        ${renderHowToSection()}
      </div>
      <div class="home-split">
        ${renderResponsiveSection()}
        ${renderAccessibilitySection()}
      </div>

      ${footerNote()}
    </div>`;
  }

  function groupOf(skill) {
    const gid = atlasGroupAssignments.get(skill.id);
    return gid ? ATLAS_GROUP_BY_ID.get(gid) : null;
  }

  function renderSkillPreview(skill) {
    const group = groupOf(skill);
    const color = group?.color || 'var(--accent)';
    return `<span class="skill-preview" style="--c:${color}" aria-hidden="true">
      <span class="skill-preview-mono">${e(monogram(skill.title))}</span>
      <span class="skill-preview-foot"><span>${e(group ? group.name : skill.libraryName)}</span><span>${fmt(skill.counts.files)} ${word(skill.counts.files, 'file')}</span></span>
    </span>`;
  }

  function renderSkillCard(skill) {
    const refs = skill.counts.references ? `<span>${fmt(skill.counts.references)} ${word(skill.counts.references, 'ref')}</span><span class="dot"></span>` : '';
    const scripts = skill.counts.scripts ? `<span>${fmt(skill.counts.scripts)} ${word(skill.counts.scripts, 'script')}</span><span class="dot"></span>` : '';
    const gc = groupOf(skill)?.color || 'var(--accent)';
    return `<a class="skill-card" href="${skillHref(skill.id)}" style="--c:${gc}">
      ${renderSkillPreview(skill)}
      <span class="skill-card-body">
        <span class="skill-card-head"><span class="skill-card-lib">${e(skill.libraryName)}</span></span>
        <h3>${e(skill.title)}</h3>
        <p class="clamp-2">${e(skill.summary)}</p>
        <span class="skill-card-meta"><span>${fmt(skill.counts.files)} ${word(skill.counts.files, 'file')}</span><span class="dot"></span>${refs}${scripts}<span class="license-badge">${e(skill.license.short)}</span></span>
      </span>
    </a>`;
  }

  function renderLibraryCard(lib) {
    const badge = lib.kind === 'first-party' ? '<span class="badge">First-party</span>' : '<span class="badge neutral">External library</span>';
    return `<a class="library-card" href="${libraryHref(lib.id)}">
      <div class="library-card-top">${libraryIcon(lib, { lg: true })}${badge}</div>
      <h3>${e(lib.name)}</h3>
      <p class="clamp-2">${e(lib.description)}</p>
      <div class="card-foot">
        <span>${fmt(lib.counts.skills)} ${word(lib.counts.skills, 'skill')}</span><span class="dot"></span>
        <span>${fmt(lib.counts.files)} ${word(lib.counts.files, 'file')}</span><span class="dot"></span>
        <span class="license">${e(lib.licenseShort.join(' · ') || 'License on file')}</span>
      </div>
    </a>`;
  }

  /* -------------------------- Skills index --------------------------- */

  function renderSkillsResults() {
    const list = filteredSkills();
    if (!list.length) return emptyState('No skills match', 'Try a different search or clear the filters.', 'filter');
    return state.view === 'grid'
      ? `<div class="skill-grid">${list.map(renderSkillCard).join('')}</div>`
      : `<div class="skill-list">${list.map(renderSkillListRow).join('')}</div>`;
  }

  function renderSkillsIndex(route) {
    const list = filteredSkills();
    const active = state.filters.size || state.filter.trim() || state.atlasGroup;
    const atlasGroup = state.atlasGroup ? ATLAS_GROUP_BY_ID.get(state.atlasGroup) : null;
    return `${breadcrumbs([{ label: 'Skill Library', href: '#/' }, { label: 'Skills' }])}
      <div class="page-head">
        <h1 class="page-title">${atlasGroup ? e(atlasGroup.name) : 'All skills'}</h1>
        <p class="lead" style="margin-top:9px;font-size:12.5px"><span id="skills-count">${fmt(list.length)}</span> of ${fmt(SKILLS.length)} skills${active ? ' match the current filters' : ' across the registry'}.</p>
      </div>
      <div class="toolbar" id="skills-toolbar">
        <div class="toolbar-group">
          <input class="input" id="skills-filter" type="search" value="${attr(state.filter)}" placeholder="Filter skills…" aria-label="Filter skills" style="width:200px">
          ${atlasGroup ? `<a class="chip" href="#/skills">${icon('layers')} ${e(atlasGroup.name)} ${icon('x')}</a>` : ''}
        </div>
        <div class="toolbar-group ledger-chips">
          <button type="button" class="filter-chip chip-all${state.filters.size ? '' : ' active'}" data-action="clear-filters" aria-pressed="${!state.filters.size}">All <span class="chip-count">${fmt(SKILLS.length)}</span></button>
          ${FILTERS.map((f) => `<button type="button" class="filter-chip${state.filters.has(f.key) ? ' active' : ''}" data-filter="${f.key}" aria-pressed="${state.filters.has(f.key)}" title="${fmt(f.count)} skills">${e(f.label)} <span class="chip-count">${fmt(f.count)}</span></button>`).join('')}
        </div>
        <div class="toolbar-spacer"></div>
        <div class="toolbar-group">
          <select class="select" data-sort aria-label="Sort skills">
            <option value="name"${state.sort === 'name' ? ' selected' : ''}>A–Z</option>
            <option value="files"${state.sort === 'files' ? ' selected' : ''}>Most files</option>
            <option value="references"${state.sort === 'references' ? ' selected' : ''}>Most references</option>
            <option value="library"${state.sort === 'library' ? ' selected' : ''}>By library</option>
          </select>
          <div class="segmented" role="group" aria-label="View">
            <button type="button" data-view="grid" class="${state.view === 'grid' ? 'active' : ''}">Grid</button>
            <button type="button" data-view="list" class="${state.view === 'list' ? 'active' : ''}">List</button>
          </div>
        </div>
      </div>
      <div id="skills-results">${renderSkillsResults()}</div>
      ${footerNote()}`;
  }

  function renderSkillListRow(skill) {
    return `<a class="skill-list-row" href="${skillHref(skill.id)}">
      ${skillIcon(skill)}
      <span class="skill-list-main"><strong>${e(skill.title)}</strong><span>${e(skill.summary)}</span></span>
      <span class="badge neutral">${e(skill.libraryName)}</span>
      <span class="badge">${e(skill.license.short)}</span>
      <span style="font-size:11px;color:var(--faint);white-space:nowrap">${fmt(skill.counts.files)} ${word(skill.counts.files, 'file')}</span>
      ${icon('arrow-right')}
    </a>`;
  }

  /* ------------------------- Libraries index ------------------------- */

  function renderLibrariesIndex() {
    const first = LIBRARIES.filter((l) => l.kind === 'first-party');
    const external = LIBRARIES.filter((l) => l.kind === 'external');
    return `${breadcrumbs([{ label: 'Skill Library', href: '#/' }, { label: 'Libraries' }])}
      <div class="page-head">
        <h1 class="page-title">Libraries</h1>
        <p class="lead" style="margin-top:9px;font-size:12.5px">${fmt(LIBRARIES.length)} source groups · ${fmt(COUNTS.skills)} skills · every upstream keeps its own license.</p>
      </div>
      <section class="block" style="margin-top:20px">
        <div class="block-head"><div><h2>First-party</h2><p>Canonical skills maintained in this book.</p></div><span class="badge">${fmt(first.reduce((n, l) => n + l.counts.skills, 0))} skills</span></div>
        <div class="library-grid">${first.map(renderLibraryCard).join('')}</div>
      </section>
      <section class="block">
        <div class="block-head"><div><h2>External libraries</h2><p>Upstream mirrors grouped by source repository.</p></div><span class="badge neutral">${fmt(external.length)} libraries</span></div>
        <div class="library-grid">${external.map(renderLibraryCard).join('')}</div>
      </section>
      ${footerNote()}`;
  }

  /* ------------------------- Resources index ------------------------- */

  function renderResourcesIndex(route) {
    const groupFilter = route.query.get('group');
    const groups = RESOURCE_GROUP_DEFS.filter((g) => !groupFilter || g.id === groupFilter);
    return `${breadcrumbs([{ label: 'Skill Library', href: '#/' }, { label: 'Resources' }])}
      <div class="page-head">
        <h1 class="page-title">Book resources</h1>
        <p class="lead" style="margin-top:9px;font-size:12.5px">The repository's documentation, starter templates, licensing record, tooling and assets.</p>
      </div>
      ${groupFilter ? `<div class="callout info">${icon('filter')}<div><strong>Showing ${e(groupFilter)}</strong><p><a href="#/resources">Show every group</a></p></div></div>` : ''}
      ${groups.map((g) => {
        const group = RESOURCE_GROUPS[g.id];
        if (!group) return '';
        return `<section class="block">
          <div class="block-head"><div><h2>${e(g.label)}</h2><p>${fmt(group.count)} resources</p></div><a class="block-link" href="#/resources?group=${encodeURIComponent(g.id)}">Open group ${icon('arrow-right')}</a></div>
          <div class="resource-grid">${group.items.map((id) => renderResourceCard(RESOURCES_BY_ID.get(id))).filter(Boolean).join('')}</div>
        </section>`;
      }).join('')}
      ${footerNote()}`;
  }

  function renderResourceCard(r) {
    if (!r) return '';
    return `<a class="resource-card" href="${resourceHref(r.id)}">
      <span class="resource-icon">${icon(resourceIconName(r))}</span>
      <div class="resource-main">
        <strong>${e(r.title)}</strong>
        <span>${e(r.path)}${r.size ? ` · ${bytes(r.size)}` : ''}</span>
        <p class="clamp-2">${e(r.description)}</p>
      </div>
    </a>`;
  }

  /* ---------------------------- Licensing ---------------------------- */

  function renderLicensing() {
    const primary = LICENSE_REGISTRY.primary.filter((r) => r.path.startsWith('LICENSES/') && !r.path.includes('third-party'));
    const upstreams = NOTICE_SECTIONS.filter((s) => s.source && s.license);
    const review = SKILLS.filter((s) => s.license.reviewRequired);
    return `${breadcrumbs([{ label: 'Skill Library', href: '#/' }, { label: 'Licensing' }])}
      <section class="hero" style="padding-top:4px">
        <span class="eyebrow">Attribution & permissions</span>
        <h1 class="page-title">Licensing</h1>
        <p class="lead" style="margin-top:10px">Mixed-license and source-available. Third-party skills keep their upstream terms; Manav Portfolio licenses cover the book structure, original curation and first-party skills.</p>
      </section>
      <div class="stat-grid">
        ${[
          ['user', fmt(COUNTS.firstPartySkills), 'First-party skills'],
          ['layers', fmt(COUNTS.thirdPartySkills), 'Third-party skills'],
          ['link', fmt(COUNTS.externalLibraries), 'Upstream libraries'],
          ['info', fmt(COUNTS.reviewRequired), 'Need review'],
        ].map(([ic, v, l]) => `<div class="stat-card"><span class="stat-icon">${icon(ic)}</span><div><div class="stat-value">${v}</div><div class="stat-label">${l}</div></div></div>`).join('')}
      </div>
      <div class="callout info" style="margin-top:18px">${icon('info')}<div><strong>Precedence</strong><p>Third-party material keeps its upstream license. Original material follows the content-specific Manav Portfolio license. Anything not covered falls under the root LICENSE. Owner markers do not narrow an applicable license.</p></div></div>
      <section class="block">
        <div class="block-head"><div><h2>Manav Portfolio licenses</h2><p>Original work is licensed by content type.</p></div><a class="block-link" href="${resourceHref('license:LICENSES.md')}">Read LICENSES.md ${icon('arrow-right')}</a></div>
        <div class="library-grid">${primary.map((r) => `<a class="library-card" href="${resourceHref(r.id)}">
          <div class="library-card-top"><span class="skill-icon lg tone-${tone(r.id)}">${icon('shield')}</span><span class="badge">Primary license</span></div>
          <h3>${e(licenseDisplayTitle(r))}</h3>
          <p class="clamp-2">${e(r.description)}</p>
          <div class="card-foot"><span class="mono">${e(r.path)}</span></div>
        </a>`).join('')}</div>
      </section>
      <section class="block">
        <div class="block-head"><div><h2>Third-party sources</h2><p>Upstream libraries, their creators and their terms.</p></div><span class="badge neutral">${fmt(upstreams.length)} sources</span></div>
        <div class="file-table"><div class="file-table-scroll">
          ${upstreams.map((s) => `<a class="file-row" href="${s.source}" target="_blank" rel="noopener noreferrer">
            ${icon('link')}<span class="file-row-main" style="font-family:var(--sans);font-size:11px">${e(s.title)}</span>
            <span class="file-row-meta"><span>${e(s.creator || 'Upstream')}</span><span>${e(s.license)}</span><span>${fmt(s.skillIds.length)} skills</span>${icon('external')}</span>
          </a>`).join('')}
        </div></div>
      </section>
      <section class="block">
        <div class="block-head"><div><h2>Needs ownership review</h2><p>Resources whose license is known but whose ownership is not fully verified.</p></div><span class="badge warn">${fmt(review.length)} skills</span></div>
        ${review.length ? `<div class="file-table"><div class="file-table-scroll">${review.map((s) => `<a class="file-row" href="${skillHref(s.id)}">
          ${skillIcon(s)}<span class="file-row-main" style="font-family:var(--sans);font-size:11px">${e(s.title)}</span>
          <span class="file-row-meta"><span>${e(s.license.short)}</span><span class="clamp-2" style="max-width:360px;text-align:right">${e(s.license.reviewReason || 'Ownership needs confirmation.')}</span>${icon('arrow-right')}</span>
        </a>`).join('')}</div></div>` : emptyState('No open review flags', 'Every registered resource has a verified ownership record.', 'shield')}
      </section>
      <div class="license-band">
        <span class="license-band-icon">${icon('shield')}</span>
        <div><h3>Commercial licensing</h3><p>Commercial use is not covered by the noncommercial licenses. Contact ${e(OWNER.contact)} for a commercial license.</p></div>
        <a class="btn small" href="mailto:${attr(OWNER.contact)}">Contact</a>
      </div>
      ${footerNote()}`;
  }

  /* --------------------------- Library detail ------------------------ */

  function renderCollectionCard(lib, collection) {
    return `<a class="collection-card${collection.popular.length ? '' : ' no-popular'}" href="${libraryHref(lib.id)}" data-collection-path="${attr(collection.path)}" data-collection-library="${attr(lib.id)}">
      <span class="collection-art" aria-hidden="true"><span>${e(monogram(collection.name))}</span></span>
      <div class="collection-main">
        <h3>${e(collection.name)}</h3>
        <p>${fmt(collection.files)} ${word(collection.files, 'file')}${collection.components ? ` · ${fmt(collection.components)} ${word(collection.components, 'component')}` : ''}</p>
      </div>
      ${collection.popular.length ? `<div class="collection-popular">
        <span class="collection-popular-label">${collection.components ? 'Components' : 'Includes'}</span>
        ${collection.popular.map((p) => `<span class="popular-item"><span>${e(p.name)}</span></span>`).join('')}
        ${collection.more ? `<span class="popular-more">+${fmt(collection.more)} more</span>` : ''}
      </div>` : ''}
      <div class="collection-foot">
        <span class="collection-count">${icon('layers')} ${fmt(collection.components || collection.files)} ${collection.components ? word(collection.components, 'component') : word(collection.files, 'file')}</span>
        <span style="font-size:11px;color:var(--faint);margin-left:auto">Open in tree ${icon('arrow-right')}</span>
      </div>
    </a>`;
  }

  function renderCollectionsSection(lib, info = getLibraryCollections(lib)) {
    const { collections, isComponents } = info;
    if (!collections.length) return '';
    return `<section class="block scroll-target" id="library-collections">
      <div class="block-head">
        <div><h2>${isComponents ? 'Component categories' : 'Resource collections'}</h2><p>Explore ${e(lib.name)} organized into ${fmt(collections.length)} categories.</p></div>
        <span class="badge neutral">${fmt(collections.length)} categories</span>
      </div>
      <div class="collection-grid">${collections.map((c) => renderCollectionCard(lib, c)).join('')}</div>
    </section>`;
  }

  function renderLibrary(id) {
    const lib = LIBRARIES_BY_ID.get(id);
    if (!lib) return renderNotFound('Library not found', 'No library in the registry has this id.');
    const skills = lib.skillIds.map((sid) => SKILLS_BY_ID.get(sid)).filter(Boolean);
    const licenses = [...new Set(skills.map((s) => s.license.textPath).filter(Boolean))];
    const collectionInfo = getLibraryCollections(lib);
    return `${breadcrumbs([{ label: 'Skill Library', href: '#/' }, { label: 'Libraries', href: '#/libraries' }, { label: lib.name }])}
      <div class="skill-hero scroll-target" id="library-overview">
        ${libraryArt(lib)}
        <div class="skill-hero-main">
          <h1>${e(lib.name)}</h1>
          <div class="chips" style="margin-top:7px">
            <span class="badge${lib.kind === 'first-party' ? '' : ' neutral'}">${lib.kind === 'first-party' ? 'First-party library' : 'External library'}</span>
            ${lib.licenseShort.map((l) => chip(l)).join('')}
          </div>
          <p class="lead">${e(lib.description)}</p>
        </div>
        <div class="skill-hero-actions">
          ${lib.sourceUrl ? `<a class="btn small" href="${attr(lib.sourceUrl)}" target="_blank" rel="noopener noreferrer">${icon('link')} Source</a>` : ''}
          <button class="btn small" type="button" data-copy-value="${attr(lib.source)}">${icon('copy')} Copy source</button>
        </div>
      </div>
      <div class="stat-grid library-stat-grid">
        ${[
          ['sparkle', fmt(lib.counts.skills), word(lib.counts.skills, 'Skill')],
          ['file', fmt(lib.counts.files), 'Files'],
          ['book', fmt(lib.counts.references), 'References'],
          ['terminal', fmt(lib.counts.scripts), 'Scripts'],
          ['info', fmt(lib.counts.reviewRequired), 'Need review'],
        ].map(([ic, value, label]) => `<div class="stat-card"><span class="stat-icon">${icon(ic)}</span><div><div class="stat-value">${value}</div><div class="stat-label">${label}</div></div></div>`).join('')}
      </div>
      ${sectionTabs([
        { target: 'library-overview', label: 'Overview' },
        ...(collectionInfo.collections.length ? [{ target: 'library-collections', label: `Categories (${collectionInfo.collections.length})` }] : []),
        { target: 'library-skills', label: `Skills (${skills.length})` },
        { target: 'library-resources', label: `Resources (${fmt(lib.counts.files)})` },
        { target: 'library-license', label: 'License' },
      ])}
      ${renderCollectionsSection(lib, collectionInfo)}
      <section class="block scroll-target" id="library-skills">
        <div class="block-head"><div><h2>Skills in this library</h2><p>${fmt(skills.length)} registered skill${skills.length === 1 ? '' : 's'}.</p></div><span class="badge neutral">${e(lib.creator)}</span></div>
        <div class="skill-grid">${skills.map(renderSkillCard).join('')}</div>
      </section>
      <section class="block scroll-target" id="library-resources">
        <div class="block-head"><div><h2>Resource hierarchy</h2><p>Every bundled file, expandable from library to individual resource.</p></div><span class="badge neutral">${fmt(lib.counts.files)} ${word(lib.counts.files, 'file')}</span></div>
        <div class="panel">
          <div class="panel-head"><h3>${icon('layers')} Deep resource map</h3><span>${e(lib.name)}</span></div>
          <div class="panel-body"><div class="tree" id="library-resource-tree">${renderTreeChildren(getLibraryTree(lib), { mode: 'library', keyPrefix: `libtree:${lib.id}`, selectedPath: null }, 0)}</div></div>
        </div>
      </section>
      <section class="block scroll-target" id="library-license">
        <div class="block-head"><div><h2>License & attribution</h2><p>Kept separate from Manav Portfolio terms.</p></div><a class="block-link" href="#/licensing">Full map ${icon('arrow-right')}</a></div>
        <div class="license-card">
          <div class="license-head">
            <span class="license-icon">${icon('shield')}</span>
            <div><h2>${e(lib.licenseNames.join(' · ') || 'See individual skills')}</h2><p>${e(lib.creator)} · ${e(lib.source)}</p></div>
          </div>
          ${lib.attribution ? `<p style="font-size:11px;color:var(--muted);margin:9px 0 0">${e(lib.attribution)}</p>` : ''}
          <div class="chips" style="margin-top:9px">${licenses.map((p) => `<a class="chip" href="${resourceHref(`license:${p}`)}">${icon('license')} ${e(basename(p))}</a>`).join('')}</div>
        </div>
      </section>
      ${footerNote()}`;
  }

  /* ---------------------------- Skill detail ------------------------- */

  function renderSkill(id, tab) {
    const skill = SKILLS_BY_ID.get(id);
    if (!skill) return renderNotFound('Skill not found', 'No skill in the registry has this id.');
    const chunk = window.MP_SKILLS?.[id];
    const activeTab = ['overview', 'files', 'usage', 'license', 'source'].includes(tab) ? tab : 'overview';
    const gc = groupOf(skill)?.color || 'var(--accent)';
    return `${breadcrumbs([{ label: 'Skill Library', href: '#/' }, { label: 'Skills', href: '#/skills' }, { label: skill.libraryName, href: libraryHref(skill.libraryId) }, { label: skill.title }])}
      <div class="skill-hero" style="--c:${gc}">
        ${skillIcon(skill, { lg: true })}
        <div class="skill-hero-main">
          <h1>${e(skill.title)} ${skill.title.toLowerCase() === skill.id.toLowerCase() ? '' : `<span class="skill-id">${e(skill.id)}</span>`}</h1>
          ${skill.docTitle && skill.docTitle.toLowerCase() !== skill.title.toLowerCase() ? `<p class="doc-title">${e(skill.docTitle)}</p>` : ''}
          <p class="lead">${e(skill.description)}</p>
          <div class="chips">
            <span class="badge${skill.license.kind === 'first-party' ? '' : ' neutral'}">${e(kindLabel(skill))}</span>
            ${[...new Set(skill.tags.filter((t) => !['External', 'First-party', 'Derived', 'License review'].includes(t)))].slice(0, 5).map((t) => chip(t)).join('')}
            ${skill.license.reviewRequired ? chip('License review', 'warn') : ''}
          </div>
        </div>
        <div class="skill-hero-actions">
          ${skill.source.url ? `<a class="btn small" href="${attr(skill.source.url)}" target="_blank" rel="noopener noreferrer">${icon('link')} Source</a>` : ''}
          <button class="btn small inspector-open-btn" type="button" data-action="toggle-inspector">${icon('panel-right')} Details</button>
          <button class="btn small" type="button" data-copy-value="${attr(`skills/${skill.id}`)}">${icon('copy')} Copy path</button>
        </div>
      </div>
      <div class="stat-strip">
        ${statPill('file', fmt(skill.counts.files), word(skill.counts.files, 'file'))}
        ${statPill('book', fmt(skill.counts.references), word(skill.counts.references, 'reference'))}
        ${statPill('terminal', fmt(skill.counts.scripts), word(skill.counts.scripts, 'script'))}
        ${statPill('bot', fmt(skill.counts.agents), word(skill.counts.agents, 'agent'))}
        ${statPill('image', fmt(skill.counts.media), word(skill.counts.media, 'media item', 'media items'))}
        ${statPill('package', bytes(skill.bytes), 'on disk')}
      </div>
      <nav class="tabs" aria-label="Skill sections">
        ${[['overview', 'Overview'], ['files', 'Files'], ['usage', 'Usage'], ['license', 'License'], ['source', 'Source']].map(([key, label]) => `<a class="tab${activeTab === key ? ' active' : ''}" href="${skillHref(skill.id)}?tab=${key}">${e(label)}</a>`).join('')}
      </nav>
      <div class="tab-panel" role="tabpanel">
        ${renderSkillTab(skill, activeTab, chunk)}
      </div>
      ${footerNote()}`;
  }

  function renderSkillTab(skill, tab, chunk) {
    if (tab === 'files') return renderSkillFiles(skill);
    if (tab === 'usage') return renderSkillUsage(skill, chunk);
    if (tab === 'license') return renderSkillLicense(skill);
    if (tab === 'source') return renderSkillSource(skill);
    return renderSkillOverview(skill, chunk);
  }

  function renderSkillOverview(skill, chunk) {
    return `${renderHierarchyPanel(skill)}
      <div class="prose" style="margin-top:18px">${chunk?.docHtml || '<p>Documentation is loading.</p>'}</div>
      ${renderResourceSummary(skill)}
      ${renderRelatedSection(skill)}`;
  }

  function topLevelSummary(files) {
    const map = new Map();
    for (const f of files) {
      const top = f.path.includes('/') ? f.path.split('/')[0] : 'Root files';
      map.set(top, (map.get(top) || 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }

  function renderHierarchyPanel(skill) {
    const dirs = topLevelSummary(skill.files);
    return `<div class="panel">
      <div class="panel-head"><h3>${icon('layers')} Skill hierarchy</h3><span>${e(skill.libraryName)} / ${e(skill.title)}</span></div>
      <div class="panel-body">
        <div class="breadcrumbs" style="margin:0 0 9px">
          <a href="${libraryHref(skill.libraryId)}">${e(skill.libraryName)}</a><span class="sep">/</span>
          <span class="current">${e(skill.title)}</span><span class="sep">/</span>
          <span>${fmt(skill.counts.files)} ${word(skill.counts.files, 'file')}</span>
        </div>
        <div class="chips">${dirs.map(([name, count]) => name === 'Root files'
          ? `<span class="chip neutral">Root files <span style="opacity:.6">${fmt(count)}</span></span>`
          : `<button type="button" class="chip" data-file-filter="${attr(name)}">${e(name)} <span style="opacity:.6">${fmt(count)}</span></button>`).join('') || chip('No bundled files', 'neutral')}</div>
      </div>
    </div>`;
  }

  function renderResourceSummary(skill) {
    const cards = [
      ['book', skill.counts.references, 'References'],
      ['terminal', skill.counts.scripts, 'Scripts'],
      ['bot', skill.counts.agents, 'Agents'],
      ['image', skill.counts.media, 'Media'],
    ];
    return `<section class="block">
      <div class="block-head"><div><h2>Available resources</h2><p>Bundled references, scripts, agents and media.</p></div><a class="block-link" href="${skillHref(skill.id)}?tab=files">File browser ${icon('arrow-right')}</a></div>
      <div class="summary-grid">${cards.map(([ic, n, label]) => `<a class="summary-card" href="${skillHref(skill.id)}?tab=files"><span class="icon">${icon(ic)}</span><strong>${fmt(n)}</strong><span>${label}</span></a>`).join('')}</div>
    </section>`;
  }

  function renderRelatedSection(skill) {
    const related = (skill.related || []).map((id) => SKILLS_BY_ID.get(id)).filter(Boolean);
    if (!related.length) return '';
    return `<section class="block">
      <div class="block-head"><div><h2>Related skills</h2><p>Connected by library, license or shared subject.</p></div></div>
      <div class="related-grid">${related.map((s) => `<a class="related-card" href="${skillHref(s.id)}">
        ${skillIcon(s)}
        <span class="related-card-main"><strong>${e(s.title)}</strong><span>${e(s.libraryName)} · ${e(s.license.short)}</span></span>
      </a>`).join('')}</div>
    </section>`;
  }

  function variantRow(skill) {
    const counts = new Map();
    for (const f of skill.files) {
      if (!f.ext) continue;
      counts.set(f.ext, (counts.get(f.ext) || 0) + 1);
    }
    const variants = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10);
    return `<div class="variant-row">
      <span class="variant-label">Implementation variants</span>
      <button type="button" class="variant-pill${state.fileFilter ? '' : ' active'}" data-file-filter="">All files</button>
      ${variants.map(([ext, n]) => `<button type="button" class="variant-pill${state.fileFilter === `.${ext}` ? ' active' : ''}" data-file-filter=".${attr(ext)}">${e(ext ? ext.toUpperCase() : 'NO EXT')} <span>${fmt(n)}</span></button>`).join('')}
    </div>`;
  }

  function renderSkillFiles(skill) {
    return `${renderResourceSummary(skill)}
      <div class="panel">
        <div class="panel-head"><h3>${icon('layers')} Resource hierarchy</h3><span>${fmt(skill.counts.files)} ${word(skill.counts.files, 'file')}</span></div>
        <div class="panel-body">
          <div class="tree" id="center-file-tree">${renderTreeChildren(getSkillTree(skill.id), { mode: 'center', keyPrefix: `center:${skill.id}`, skillId: skill.id, selectedPath: null }, 0)}</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-head"><h3>${icon('file')} File browser</h3><span>${fmt(skill.counts.files)} ${word(skill.counts.files, 'file')}</span></div>
        <div class="panel-body">
          ${variantRow(skill)}
          <div class="file-toolbar">
            <input class="input" id="file-filter" type="text" placeholder="Filter files by path…" value="${attr(state.fileFilter)}" aria-label="Filter files">
            <span id="file-filter-count">${fmt(filteredFileRows(skill).total)} matching</span>
          </div>
          <div class="file-table"><div class="file-table-scroll" id="skill-file-table">${renderFileRows(skill)}</div></div>
        </div>
      </div>`;
  }

  function filteredFileRows(skill) {
    const q = state.fileFilter.trim().toLowerCase();
    const files = q ? skill.files.filter((f) => f.path.toLowerCase().includes(q)) : skill.files;
    return { files, total: files.length };
  }

  function renderFileRows(skill) {
    const { files, total } = filteredFileRows(skill);
    const limit = 500;
    const rows = files.slice(0, limit).map((f) => `<a class="file-row" href="${fileHref(skill.id, f.path)}">
      ${icon(fileIcon(f.kind))}
      <span class="file-row-main">${e(f.path)}</span>
      <span class="file-row-meta"><span>${e(f.lang)}</span><span>${bytes(f.size)}</span></span>
    </a>`).join('');
    return rows
      ? rows + (total > limit ? `<div class="pagination-note" style="padding:10px;font-size:11px;color:var(--faint)">Showing the first ${limit} of ${fmt(total)} files. Narrow the filter to see the rest.</div>` : '')
      : emptyState('No matching files', 'Try a shorter path fragment.', 'search');
  }

  function renderSkillUsage(skill, chunk) {
    const examples = chunk?.examples || [];
    const installCmd = 'node scripts/sync-skills.mjs --apply';
    return `<div class="panel">
      <div class="panel-head"><h3>${icon('terminal')} Installation & usage</h3><span>${e(skill.source.installMode)}</span></div>
      <div class="panel-body">
        <dl class="facts">
          <div class="fact"><dt>Canonical copy</dt><dd><code>skills/${e(skill.id)}</code></dd></div>
          <div class="fact"><dt>Entry point</dt><dd><code>skills/${e(skill.id)}/SKILL.md</code></dd></div>
          <div class="fact"><dt>Registry source</dt><dd>${skill.source.url ? `<a href="${attr(skill.source.url)}" target="_blank" rel="noopener noreferrer">${e(skill.source.repo)}</a>` : e(skill.source.repo)}</dd></div>
          <div class="fact"><dt>Install mode</dt><dd>${e(skill.source.installMode)}</dd></div>
          ${skill.meta.argumentHint ? `<div class="fact"><dt>Argument hint</dt><dd><code>${e(skill.meta.argumentHint)}</code></dd></div>` : ''}
          ${skill.meta.userInvocable ? `<div class="fact"><dt>User invocable</dt><dd>Yes</dd></div>` : ''}
        </dl>
        <div class="callout info" style="margin-bottom:0">${icon('info')}<div><strong>Sync into every project</strong><p>This book is the canonical registry. Run <code>${e(installCmd)}</code> from the repository root, or copy <code>skills/${e(skill.id)}</code> into a project's <code>skills/</code> or <code>.agents/skills/</code> folder.</p><button class="btn small" type="button" data-copy-value="${attr(installCmd)}" style="margin-top:7px">${icon('copy')} Copy command</button></div></div>
      </div>
    </div>
    <section class="block">
      <div class="block-head"><div><h2>Code examples</h2><p>Extracted from this skill's SKILL.md.</p></div><span class="badge neutral">${fmt(examples.length)}</span></div>
      ${examples.length ? examples.map((ex, i) => `<div class="example-card">
        <div class="example-head"><span class="example-index">${String(i + 1).padStart(2, '0')}</span><div class="example-head-main"><strong>${e(ex.heading || 'Example')}</strong><span>${e(ex.lang)}</span></div><button class="copy-btn" type="button" data-copy>${icon('copy')} Copy</button></div>
        ${codeBlock(ex.code, ex.lang, false)}
      </div>`).join('') : emptyState('No code examples', 'This skill does not use fenced code blocks in its SKILL.md. Its scripts and references are in the file browser.', 'code')}
    </section>`;
  }

  function renderSkillLicense(skill) {
    const lic = skill.license;
    const kindText = lic.kind === 'third-party' ? 'Upstream license · governs this skill' : lic.kind === 'derived' ? 'Upstream license · governs the derived code' : 'Manav Portfolio license';
    return `<div class="license-card">
      <div class="license-head">
        <span class="license-icon">${icon('shield')}</span>
        <div><span class="eyebrow">${e(kindText)}</span><h2>${e(lic.name)}</h2><p>${e(lic.holder)}</p></div>
        <span class="badge" style="margin-left:auto">${e(lic.short)}</span>
      </div>
      <dl class="facts">
        <div class="fact"><dt>Copyright holder</dt><dd>${e(lic.holder)}</dd></div>
        <div class="fact"><dt>Declared in SKILL.md</dt><dd>${lic.declared ? e(lic.declared) : '<span style="color:var(--faint)">Not declared</span>'}</dd></div>
        <div class="fact"><dt>Registry license</dt><dd>${e(lic.name)}</dd></div>
        <div class="fact"><dt>Source</dt><dd>${lic.source ? `<a href="${attr(lic.source)}" target="_blank" rel="noopener noreferrer">${e(lic.source.replace(/^https?:\/\//, ''))}</a>` : e(lic.sourceLabel)}</dd></div>
        <div class="fact" style="grid-column:1/-1"><dt>Attribution</dt><dd>${e(lic.attribution)}</dd></div>
      </dl>
      <div class="chips" style="margin-top:10px">
        ${lic.textResourceId ? `<a class="btn small" href="${resourceHref(lic.textResourceId)}">${icon('license')} Read full license text</a>` : ''}
        ${lic.upstream?.source ? `<a class="btn small" href="${attr(lic.upstream.source)}" target="_blank" rel="noopener noreferrer">${icon('link')} Upstream source</a>` : ''}
      </div>
      ${lic.reviewRequired ? `<div class="callout warn">${icon('info')}<div><strong>Ownership review required</strong><p>${e(lic.reviewReason || 'The ownership of this resource needs manual confirmation before reuse.')}</p></div></div>` : ''}
    </div>
    ${lic.mp ? `<div class="license-card mp">
      <div class="license-head">
        <span class="license-icon">${icon('license')}</span>
        <div><span class="eyebrow">Repository terms · separate from the license above</span><h2>${e(lic.mp.name)}</h2><p>Manav Portfolio · does not relicense third-party material</p></div>
      </div>
      <p style="font-size:11px;line-height:1.6;color:var(--muted);margin:9px 0 0">${e(lic.mp.note)}</p>
      <a class="btn small" style="margin-top:9px" href="${resourceHref(lic.mp.textResourceId)}">${icon('license')} Read Manav Portfolio terms</a>
    </div>` : ''}
    ${lic.kind === 'first-party' ? `<div class="callout info">${icon('info')}<div><strong>Repository license family</strong><p>Original AI agent skills, prompts and design guidelines default to CC BY-NC 4.0; rendering code and software utilities use PolyForm Noncommercial 1.0.0; structure, curation and branding use the ManavPortfolio Proprietary License. <a href="#/licensing">See the full map</a>.</p></div></div>` : ''}`;
  }

  function renderSkillSource(skill) {
    const deps = dependencyInfo(skill);
    return `<div class="panel">
      <div class="panel-head"><h3>${icon('link')} Source repository</h3><span>${e(skill.source.type)}</span></div>
      <div class="panel-body">
        <dl class="facts">
          <div class="fact"><dt>Upstream project</dt><dd>${e(skill.license.upstream?.project || skill.libraryName)}</dd></div>
          <div class="fact"><dt>Repository</dt><dd>${skill.source.url ? `<a href="${attr(skill.source.url)}" target="_blank" rel="noopener noreferrer">${e(skill.source.repo)} ${icon('external')}</a>` : e(skill.source.repo)}</dd></div>
          <div class="fact"><dt>Commit</dt><dd class="mono">${skill.source.commit ? e(skill.source.commit.slice(0, 12)) : 'Not recorded'}</dd></div>
          <div class="fact"><dt>Registry source type</dt><dd>${e(skill.source.type)}</dd></div>
          <div class="fact"><dt>Original skill path</dt><dd class="mono">${e(skill.source.path)}</dd></div>
          <div class="fact"><dt>Installed path</dt><dd class="mono">skills/${e(skill.id)}</dd></div>
          <div class="fact"><dt>Install mode</dt><dd>${e(skill.source.installMode)}</dd></div>
          <div class="fact"><dt>Library</dt><dd><a href="${libraryHref(skill.libraryId)}">${e(skill.libraryName)}</a></dd></div>
        </dl>
      </div>
    </div>
    <div class="panel">
      <div class="panel-head"><h3>${icon('user')} Author & maintainer</h3><span>Attribution</span></div>
      <div class="panel-body"><dl class="facts">
        <div class="fact"><dt>Author</dt><dd>${e(skill.author)}</dd></div>
        <div class="fact"><dt>Maintainer</dt><dd>${e(skill.maintainer || 'Not recorded')}</dd></div>
        ${skill.meta.website ? `<div class="fact"><dt>Website</dt><dd><a href="${attr(skill.meta.website)}" target="_blank" rel="noopener noreferrer">${e(skill.meta.website)}</a></dd></div>` : ''}
        ${skill.meta.contact ? `<div class="fact"><dt>Contact</dt><dd>${e(skill.meta.contact)}</dd></div>` : ''}
        ${skill.meta.version ? `<div class="fact"><dt>Version</dt><dd>${e(skill.meta.version)}</dd></div>` : ''}
        ${skill.meta.category ? `<div class="fact"><dt>Category</dt><dd>${e(skill.meta.category)}</dd></div>` : ''}
      </dl></div>
    </div>
    <div class="panel">
      <div class="panel-head"><h3>${icon('package')} Dependencies</h3><span>Derived from bundled files</span></div>
      <div class="panel-body">
        <div class="chips">${deps.langs.length ? deps.langs.map(([lang, n]) => chip(`${lang} · ${n}`, 'neutral')).join('') : chip('No runtime code files', 'neutral')}</div>
        ${deps.manifests.length ? `<p style="font-size:11px;color:var(--muted);margin:9px 0 0">Manifests found: ${deps.manifests.map((m) => `<code>${e(m)}</code>`).join(', ')}</p>` : '<p style="font-size:11px;color:var(--muted);margin:9px 0 0">No package manifest is bundled with this skill.</p>'}
        <div class="callout info" style="margin-bottom:0">${icon('info')}<div><strong>Provenance first</strong><p>The lock entry in <code>skills-lock.json</code> records the source repository, commit and install mode. Re-check upstream terms before redistributing.</p></div></div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-head"><h3>${icon('layers')} Related resources</h3><span>${fmt(skill.files.length)} files</span></div>
      <div class="panel-body"><div class="chips">
        <a class="chip" href="${skillHref(skill.id)}?tab=files">${icon('file')} File browser</a>
        <a class="chip" href="${skillHref(skill.id)}?tab=license">${icon('shield')} License</a>
        ${(skill.related || []).slice(0, 4).map((rid) => { const rs = SKILLS_BY_ID.get(rid); return rs ? `<a class="chip" href="${skillHref(rs.id)}">${icon('sparkle')} ${e(rs.title)}</a>` : ''; }).join('')}
      </div></div>
    </div>`;
  }

  function dependencyInfo(skill) {
    const langs = new Map();
    const manifests = new Set();
    const runtimeLangs = new Set(['JavaScript', 'Python', 'Shell', 'TypeScript', 'JSX', 'TSX', 'Ruby', 'Go', 'Rust', 'HTML', 'CSS', 'SQL', 'PHP']);
    for (const f of skill.files) {
      if (!f.text) continue;
      if (runtimeLangs.has(f.lang)) langs.set(f.lang, (langs.get(f.lang) || 0) + 1);
      const base = basename(f.path).toLowerCase();
      if (/^(package\.json|requirements\.txt|pyproject\.toml|gemfile|dockerfile|composer\.json|cargo\.toml|go\.mod)$/.test(base)) manifests.add(base);
    }
    return {
      langs: [...langs.entries()].sort((a, b) => b[1] - a[1]),
      manifests: [...manifests].sort(),
    };
  }

  /* ----------------------------- File view --------------------------- */

  function renderFile(id, filePath) {
    const skill = SKILLS_BY_ID.get(id);
    if (!skill) return renderNotFound('Skill not found', 'No skill in the registry has this id.');
    const file = skill.files.find((f) => f.path === filePath);
    if (!file) return renderNotFound('File not found', 'This path is not part of the selected skill.');
    const chunk = window.MP_SKILLS?.[id];
    const fileData = chunk?.files?.[filePath];
    const image = IMAGE_EXT.has(file.ext);
    const rawHref = `/skills/${encodePath(skill.id)}/${encodePath(filePath)}`;
    let body = '';
    if (image) {
      body = `<div class="file-image-wrap"><img class="file-image" src="${attr(rawHref)}" alt="${attr(basename(filePath))}" loading="lazy"></div>`;
    }
    if (fileData?.content != null) {
      body += codeBlock(fileData.content, fileData.language || file.lang, true);
    } else if (!image) {
      body = `<div class="binary-preview">${icon('file')}<strong>${e(basename(filePath))}</strong><p>No text preview is available for this file. Open the raw file to inspect it.</p><a class="btn small" href="${attr(rawHref)}" target="_blank" rel="noopener">${icon('external')} Open raw file</a></div>`;
    }
    if (fileData?.truncated) {
      body += `<div class="callout warn">${icon('info')}<div><strong>Preview truncated</strong><p>Showing the first 200 KB of ${bytes(fileData.bytes)}. Open the raw file for the complete content.</p></div></div>`;
    }
    return `${breadcrumbs([{ label: 'Skill Library', href: '#/' }, { label: 'Skills', href: '#/skills' }, { label: skill.title, href: skillHref(skill.id) }, { label: basename(filePath) }])}
      <div class="file-viewer">
        <div class="file-viewer-head">
          <span class="resource-icon">${icon(fileIcon(file.kind))}</span>
          <div class="file-viewer-title">
            <h2>${e(basename(filePath))}</h2>
            <p>${pathHtml(`skills/${skill.id}/${filePath}`)}</p>
          </div>
          <div class="file-viewer-actions">
            <button class="btn small inspector-open-btn" type="button" data-action="toggle-inspector">${icon('panel-right')} Details</button>
            <button class="btn small" type="button" data-copy-value="${attr(filePath)}">${icon('copy')} Copy path</button>
            <a class="btn small" href="${attr(rawHref)}" target="_blank" rel="noopener">${icon('arrow-up-right')} Raw</a>
            <a class="btn small" href="${skillHref(skill.id)}">${icon('arrow-right')} Skill</a>
          </div>
        </div>
        <div class="chips" style="padding:9px 12px 0">
          ${chip(file.lang, 'neutral')}${chip(bytes(file.size), 'neutral')}${chip(file.text ? 'Text' : 'Binary', 'neutral')}${chip(file.kind, 'neutral')}
          ${skill.license.short ? chip(skill.license.short) : ''}
          ${fileData?.truncated ? chip('Truncated preview', 'warn') : ''}
        </div>
        ${body}
      </div>
      ${footerNote()}`;
  }

  /* ---------------------------- Folder view ------------------------- */

  function findTreeNode(root, folderPath) {
    let node = root;
    for (const part of String(folderPath || '').split('/').filter(Boolean)) {
      node = node?.children?.find((c) => c.type === 'dir' && c.name === part);
      if (!node) return null;
    }
    return node;
  }

  function folderDescendants(skill, folderPath) {
    const prefix = folderPath ? `${folderPath}/` : '';
    return skill.files.filter((f) => f.path.startsWith(prefix));
  }

  function folderBreadcrumbs(skill, folderPath) {
    const parts = String(folderPath || '').split('/').filter(Boolean);
    let acc = '';
    const items = [
      { label: 'Skill Library', href: '#/' },
      { label: 'Skills', href: '#/skills' },
      { label: skill.title, href: skillHref(skill.id) },
    ];
    parts.forEach((part, i) => {
      acc = acc ? `${acc}/${part}` : part;
      items.push({ label: part, href: i === parts.length - 1 ? null : folderHref(skill.id, acc) });
    });
    return breadcrumbs(items);
  }

  function renderFolder(skillId, folderPath) {
    const skill = SKILLS_BY_ID.get(skillId);
    if (!skill) return renderNotFound('Skill not found', 'No skill in the registry has this id.');
    const node = findTreeNode(getSkillTree(skillId), folderPath);
    if (!node || node.type !== 'dir') return renderNotFound('Folder not found', 'This folder is not part of the selected skill.');
    const descendants = folderDescendants(skill, folderPath);
    const size = descendants.reduce((n, f) => n + f.size, 0);
    const dirs = node.children.filter((c) => c.type === 'dir');
    const directFiles = node.children.filter((c) => c.type === 'file');
    const extCounts = new Map();
    for (const f of descendants) if (f.ext) extCounts.set(f.ext, (extCounts.get(f.ext) || 0) + 1);
    const textCount = descendants.filter((f) => f.text).length;
    const mediaCount = descendants.filter((f) => IMAGE_EXT.has(f.ext) || FONT_EXT.has(f.ext)).length;
    return `${folderBreadcrumbs(skill, folderPath)}
      <div class="skill-hero">
        <span class="skill-icon lg ${tone(folderPath)}">${icon('folder')}</span>
        <div class="skill-hero-main">
          <h1>${e(node.name)}</h1>
          <p class="doc-title">${pathHtml(folderPath)}</p>
          <p class="lead">A sub-skill folder inside ${e(skill.title)}: ${fmt(descendants.length)} files across ${fmt(dirs.length)} direct subfolders.</p>
          <div class="chips">
            <span class="badge">Sub-skill</span>
            ${chip(skill.libraryName)}${chip(skill.license.short)}
            ${skill.license.reviewRequired ? chip('License review', 'warn') : ''}
          </div>
        </div>
        <div class="skill-hero-actions">
          <a class="btn small" href="${skillHref(skill.id)}">${icon('arrow-right')} Skill</a>
          <button class="btn small" type="button" data-copy-value="${attr(folderPath)}">${icon('copy')} Copy path</button>
        </div>
      </div>
      <div class="stat-strip">
        ${statPill('file', fmt(descendants.length), word(descendants.length, 'file'))}
        ${statPill('folder', fmt(dirs.length), word(dirs.length, 'subfolder'))}
        ${statPill('package', bytes(size), 'on disk')}
        ${statPill('book', fmt(textCount), 'text files')}
        ${statPill('image', fmt(mediaCount), word(mediaCount, 'media item', 'media items'))}
      </div>
      <section class="block">
        <div class="block-head"><div><h2>Sub-skills</h2><p>Direct folders inside this node.</p></div><span class="badge neutral">${fmt(dirs.length)}</span></div>
        ${dirs.length
          ? `<div class="library-grid">${dirs.map((d) => `<a class="library-card" href="${folderHref(skill.id, d.path)}">
              <div class="library-card-top"><span class="skill-icon lg ${tone(d.path)}">${icon('folder')}</span><span class="badge neutral">${fmt(d.count)} files</span></div>
              <h3>${e(d.name)}</h3>
              <p>${fmt(d.children.filter((c) => c.type === 'dir').length)} subfolders · ${fmt(d.children.filter((c) => c.type === 'file').length)} direct files</p>
              <div class="card-foot"><span class="mono">${e(d.path)}</span></div>
            </a>`).join('')}</div>`
          : emptyState('No sub-skills', 'This folder contains files only.', 'folder')}
      </section>
      <section class="block">
        <div class="block-head"><div><h2>Files</h2><p>Direct files in this folder.</p></div><span class="badge neutral">${fmt(directFiles.length)}</span></div>
        ${directFiles.length
          ? `<div class="file-table"><div class="file-table-scroll">${directFiles.map((f) => `<a class="file-row" href="${fileHref(skill.id, f.path)}">
              ${icon(fileIcon(f.kind))}<span class="file-row-main">${e(f.name)}</span><span class="file-row-meta"><span>${e(f.lang)}</span><span>${bytes(f.size)}</span></span>
            </a>`).join('')}</div></div>`
          : emptyState('No direct files', 'Open a sub-skill to see its files.', 'file')}
      </section>
      <section class="block">
        <div class="block-head"><div><h2>Resource mix</h2><p>Every descendant file type.</p></div></div>
        <div class="chips">${[...extCounts.entries()].sort((a, b) => b[1] - a[1]).map(([ext, n]) => chip(`${ext} · ${n}`, 'neutral')).join('') || chip('No files', 'neutral')}</div>
      </section>
      ${footerNote()}`;
  }

  function renderFolderInspector(skill, folderPath) {
    if (!skill) return '';
    const node = findTreeNode(getSkillTree(skill.id), folderPath);
    if (!node || node.type !== 'dir') return '';
    const descendants = folderDescendants(skill, folderPath);
    const dirs = node.children.filter((c) => c.type === 'dir');
    const size = descendants.reduce((n, f) => n + f.size, 0);
    const parent = folderPath.includes('/') ? folderPath.split('/').slice(0, -1).join('/') : '';
    return `<div class="inspector-card">
        <div class="inspector-summary-head"><span class="skill-icon ${tone(folderPath)}">${icon('folder')}</span><div><h3>${e(node.name)}</h3><p>sub-skill folder</p></div></div>
        <p class="inspector-desc mono">${pathHtml(folderPath)}</p>
        <div class="chips">${chip(`${fmt(descendants.length)} files`, 'neutral')}${chip(`${fmt(dirs.length)} subfolders`, 'neutral')}${chip(skill.license.short)}</div>
        <div class="inspector-actions">
          <button class="btn small" type="button" data-copy-value="${attr(folderPath)}">${icon('copy')} Path</button>
          <a class="btn small" href="${skillHref(skill.id)}">${icon('arrow-right')} Skill</a>
          ${parent ? `<a class="btn small" href="${folderHref(skill.id, parent)}">${icon('arrow-up-right')} Up</a>` : ''}
        </div>
      </div>
      <div class="inspector-card"><div class="fact-list">
        ${factRow('Skill', `<a href="${skillHref(skill.id)}">${e(skill.title)}</a>`)}
        ${factRow('Library', `<a href="${libraryHref(skill.libraryId)}">${e(skill.libraryName)}</a>`)}
        ${factRow('Files', fmt(descendants.length))}
        ${factRow('Subfolders', fmt(dirs.length))}
        ${factRow('Size', bytes(size))}
        ${factRow('License', e(skill.license.short))}
      </div></div>
      <div class="inspector-section" id="inspector-files">
        <div class="inspector-section-head"><h3>${icon('folder')} Resource tree</h3><span>${fmt(skill.counts.files)}</span></div>
        ${renderInspectorTree(skill)}
      </div>`;
  }

  /* --------------------------- Resource view ------------------------- */

  function renderResource(id) {
    const r = RESOURCES_BY_ID.get(id);
    if (!r) return renderNotFound('Resource not found', 'No book resource has this id.');
    const isDir = r.kind === 'template' || r.kind === 'asset-directory';
    return `${breadcrumbs([{ label: 'Skill Library', href: '#/' }, { label: 'Resources', href: '#/resources' }, { label: humanizeGroup(r.group), href: `#/resources?group=${encodeURIComponent(r.group)}` }, { label: r.title }])}
      <div class="resource-hero">
        <span class="resource-hero-icon">${icon(resourceIconName(r))}</span>
        <div class="skill-hero-main">
          <h1>${e(r.title)}</h1>
          <div class="resource-meta">${chip(r.group, 'neutral')}${chip(r.kind, 'neutral')}${r.size ? chip(bytes(r.size), 'neutral') : ''}</div>
          <p class="lead">${e(r.description)}</p>
          <p style="margin:6px 0 0;font:10.5px var(--mono);color:var(--faint);overflow-wrap:break-word">${pathHtml(r.path)}</p>
        </div>
        <div class="resource-actions">
          <a class="btn small" href="/${encodePath(r.path)}" target="_blank" rel="noopener">${icon('arrow-up-right')} ${isDir ? 'Open folder' : 'Raw file'}</a>
          <button class="btn small" type="button" data-copy-value="${attr(r.path)}">${icon('copy')} Copy path</button>
        </div>
      </div>
      <div class="resource-content">${renderResourceContent(r)}</div>
      ${footerNote()}`;
  }

  function humanizeGroup(group) {
    return RESOURCE_GROUP_DEFS.find((g) => g.id === group)?.label || group;
  }

  function renderResourceContent(r) {
    if (r.empty) {
      return emptyState('Nothing here yet', 'This folder exists in the repository but contains no artwork files.', 'image');
    }
    if (r.kind === 'template') {
      return `${r.html ? `<div class="prose">${r.html}</div>` : ''}
        ${renderTemplateFiles(r)}`;
    }
    if (r.kind === 'asset-directory') {
      const images = (r.files || []).filter((f) => IMAGE_EXT.has(f.ext));
      return images.length
        ? `<div class="asset-grid">${images.map((f) => `<a class="asset-card" href="/${encodePath(((r.baseDir || "") + "/" + f.path).replace(/^\/+/, ""))}" target="_blank" rel="noopener"><img src="/${encodePath(((r.baseDir || "") + "/" + f.path).replace(/^\/+/, ""))}" alt="" loading="lazy"><span>${e(f.path)}</span></a>`).join('')}</div>`
        : emptyState('No artwork files', 'assets/skill-art is present but empty.', 'image');
    }
    if (r.kind === 'license') {
      return r.content
        ? `<pre class="license-text">${e(r.content)}</pre>`
        : `<div class="callout">${icon('info')}<div><strong>License text not embedded</strong><p>${e(r.contentNote || 'Open the raw file to read it.')}</p></div></div>`;
    }
    if (r.content && r.html) return `<div class="prose">${r.html}</div>`;
    if (r.content) {
      const lang = r.ext === 'json' ? 'json' : r.ext === 'html' ? 'html' : r.ext === 'mjs' ? 'javascript' : r.ext === 'py' ? 'python' : r.ext || 'text';
      return codeBlock(r.content, lang, true);
    }
    return `<div class="callout">${icon('info')}<div><strong>Content not embedded</strong><p>${e(r.contentNote || 'This file is available in the repository but not embedded in the library data.')}</p><a href="/${encodePath(r.path)}" target="_blank" rel="noopener">Open the raw file ${icon('external')}</a></div></div>
      ${r.headings?.length ? `<div class="panel"><div class="panel-head"><h3>${icon('book')} Outline</h3><span>${r.headings.length} headings</span></div><div class="panel-body">${r.headings.map((h) => `<div style="font-size:11px;margin:2px 0;padding-left:${Math.max(0, h.depth - 1) * 10}px;color:var(--muted)">${e(h.text)}</div>`).join('')}</div></div>` : ''}`;
  }

  function renderTemplateFiles(r) {
    const files = (r.files || []).filter((f) => basename(f.path) !== '.gitkeep');
    if (!files.length) return emptyState('No starter files', 'This template is only a folder skeleton.', 'folder');
    const rows = files.map((f) => {
      const fc = r.fileContents?.[f.path];
      if (!fc) {
        return `<div class="file-row">${icon(fileIcon(f.kind))}<span class="file-row-main">${e(f.path)}</span><span class="file-row-meta"><span>${e(f.lang)}</span><span>${bytes(f.size)}</span></span></div>`;
      }
      return `<details class="file-disclosure"><summary>${icon(fileIcon(f.kind))}<span>${e(f.path)}</span><span class="file-meta">${e(f.lang)} · ${bytes(f.size)}</span></summary>${codeBlock(fc.content, fc.language, false)}</details>`;
    }).join('');
    return `<div class="panel">
      <div class="panel-head"><h3>${icon('folder')} Starter files</h3><span>${fmt(files.length)} files</span></div>
      <div class="panel-body">${rows}</div>
    </div>`;
  }

  /* ------------------------------------------------------------------ */
  /* Inspector                                                          */
  /* ------------------------------------------------------------------ */

  function inspectorShell(content) {
    return `<div class="inspector-inner">
      <div class="inspector-head"><h2>Inspector</h2><button class="icon-btn inspector-toggle" type="button" data-action="toggle-inspector" aria-label="Close details panel">${icon('x')}</button></div>
      ${content}
    </div>`;
  }

  function renderInspector(route) {
    const el = document.getElementById('inspector');
    if (!el) return;
    let content = '';
    switch (route.name) {
      case 'library': {
        const lib = LIBRARIES_BY_ID.get(route.id);
        const firstSkill = (lib?.skillIds || []).map((id) => SKILLS_BY_ID.get(id)).find(Boolean);
        content = firstSkill ? renderSkillInspector(firstSkill) : renderLibraryInspector(lib);
        break;
      }
      case 'skill': content = renderSkillInspector(SKILLS_BY_ID.get(route.id)); break;
      case 'file': content = renderFileInspector(SKILLS_BY_ID.get(route.id), route.filePath); break;
      case 'folder': content = renderFolderInspector(SKILLS_BY_ID.get(route.id), route.folderPath); break;
      default: content = '';
    }
    el.innerHTML = inspectorShell(content);
  }

  function factRow(label, value) {
    if (value == null || value === '') return '';
    return `<div class="fact-row"><span class="fact-k">${e(label)}</span><span class="fact-v">${value}</span></div>`;
  }

  function renderLibraryInspector(lib) {
    if (!lib) return '';
    const skills = lib.skillIds.map((id) => SKILLS_BY_ID.get(id)).filter(Boolean);
    return `<div class="inspector-card">
        <div class="inspector-summary-head">${libraryIcon(lib)}<div><h3>${e(lib.name)}</h3><p>${e(lib.source)}</p></div></div>
        <p class="inspector-desc">${e(lib.description)}</p>
        <div class="chips"><span class="chip">${fmt(lib.counts.skills)} ${word(lib.counts.skills, 'skill')}</span><span class="chip">${fmt(lib.counts.files)} ${word(lib.counts.files, 'file')}</span>${lib.licenseShort.map((l) => `<span class="chip">${e(l)}</span>`).join('')}</div>
        <div class="inspector-actions">${lib.sourceUrl ? `<a class="btn small" href="${attr(lib.sourceUrl)}" target="_blank" rel="noopener noreferrer">${icon('link')} Source</a>` : ''}</div>
      </div>
      <div class="inspector-card">
        <div class="fact-list">
          ${factRow('Creator', e(lib.creator))}
          ${factRow('Source', lib.sourceUrl ? `<a href="${attr(lib.sourceUrl)}" target="_blank" rel="noopener noreferrer">${e(lib.source)}</a>` : e(lib.source))}
          ${factRow('Skills', fmt(lib.counts.skills))}
          ${factRow('Files', fmt(lib.counts.files))}
          ${factRow('References', fmt(lib.counts.references))}
          ${factRow('Scripts', fmt(lib.counts.scripts))}
          ${factRow('Review', fmt(lib.counts.reviewRequired))}
        </div>
      </div>
      <div class="inspector-section">
        <div class="inspector-section-head"><h3>${icon('sparkle')} Skills</h3><span>${fmt(skills.length)}</span></div>
        <div class="related-list">${skills.slice(0, 10).map((s) => `<a class="related-item" href="${skillHref(s.id)}"><span class="skill-icon ${tone(s.id)}">${e(monogram(s.title))}</span><span class="related-item-main"><strong>${e(s.title)}</strong><span>${e(s.license.short)} · ${fmt(s.counts.files)} ${word(s.counts.files, 'file')}</span></span></a>`).join('')}${skills.length > 10 ? `<span style="font-size:11px;color:var(--faint);padding:5px">+ ${fmt(skills.length - 10)} more</span>` : ''}</div>
      </div>`;
  }

  function renderSkillInspector(skill) {
    if (!skill) return '';
    const chunk = window.MP_SKILLS?.[skill.id];
    const firstExample = chunk?.examples?.[0];
    const related = (skill.related || []).map((id) => SKILLS_BY_ID.get(id)).filter(Boolean);
    const deps = dependencyInfo(skill);
    const tabs = [
      { target: 'inspector-facts', label: 'Overview' },
      ...(skill.headings?.length ? [{ target: 'inspector-docs', label: 'Docs' }] : []),
      { target: 'inspector-files', label: 'Files' },
      ...(firstExample ? [{ target: 'inspector-code', label: 'Code' }] : []),
      ...(related.length ? [{ target: 'inspector-related', label: 'Related' }] : []),
    ];
    const examples = chunk?.examples || [];
    const installExample = examples.find((ex) => /(^|\n)\s*(npm|npx|pnpm|yarn)\b/.test(ex.code));
    const usageExample = examples.find((ex) => ex !== installExample && ex.code.trim());
    const extCounts = new Map();
    for (const f of skill.files) if (f.ext) extCounts.set(f.ext, (extCounts.get(f.ext) || 0) + 1);
    const variants = [...extCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
    return `<div class="inspector-card">
        <div class="inspector-summary-head">${skillIcon(skill)}<div><h3>${e(skill.title)}</h3><p>${e(skill.id)}</p></div></div>
        <p class="inspector-desc clamp-4">${e(skill.description)}</p>
        <div class="chips"><span class="chip">${e(kindLabel(skill))}</span><span class="chip">${e(skill.license.short)}</span>${skill.license.reviewRequired ? '<span class="chip warn">Review</span>' : ''}</div>
        <div class="inspector-actions">
          ${skill.source.url ? `<a class="btn small" href="${attr(skill.source.url)}" target="_blank" rel="noopener noreferrer">${icon('link')} Source</a>` : ''}
          <button class="btn small" type="button" data-copy-value="${attr(`skills/${skill.id}`)}">${icon('copy')} Path</button>
        </div>
        ${inspectorCover(skill)}
      </div>
      ${inspectorTabs(tabs)}
      <div class="inspector-card" id="inspector-implementation">
        ${variants.length ? `<div class="inspector-variants"><span class="variant-label">Implementation variants</span>${variants.map(([ext, n]) => `<span class="variant-pill">${e(ext.toUpperCase())}<span>${fmt(n)}</span></span>`).join('')}</div>` : ''}
        ${installExample ? `<div class="inspector-install"><div class="inspector-install-head"><span>${icon('terminal')} Installation</span><button type="button" data-copy-value="${attr(installExample.code)}">Copy</button></div><code>${e(installExample.code.split('\n').filter(Boolean).slice(0, 3).join('\n'))}</code></div>` : ''}
        ${usageExample ? `<div class="inspector-install"><div class="inspector-install-head"><span>${icon('code')} Quick usage</span><button type="button" data-copy-value="${attr(usageExample.code)}">Copy</button></div><pre class="mini-code">${e(usageExample.code.slice(0, 900))}${usageExample.code.length > 900 ? '\n…' : ''}</pre></div>` : ''}
      </div>
      <div class="inspector-card" id="inspector-facts">
        <div class="fact-list">
          ${factRow('Library', `<a href="${libraryHref(skill.libraryId)}">${e(skill.libraryName)}</a>`)}
          ${factRow('Author', e(skill.author))}
          ${factRow('Maintainer', e(skill.maintainer || 'Not recorded'))}
          ${factRow('License', e(skill.license.name))}
          ${factRow('Holder', e(skill.license.holder))}
          ${factRow('Source', skill.source.url ? `<a href="${attr(skill.source.url)}" target="_blank" rel="noopener noreferrer">${e(skill.source.repo)}</a>` : e(skill.source.repo))}
          ${factRow('Commit', `<span class="mono">${e((skill.source.commit || 'Not recorded').slice(0, 12))}</span>`)}
          ${factRow('Installed', `<span class="mono">skills/${e(skill.id)}</span>`)}
          ${factRow('Files', fmt(skill.counts.files))}
          ${factRow('Size', bytes(skill.bytes))}
          ${factRow('Review', skill.license.reviewRequired ? '<span style="color:var(--amber)">Required</span>' : 'Clear')}
        </div>
      </div>
      ${skill.headings?.length ? `<div class="inspector-section" id="inspector-docs">
        <div class="inspector-section-head"><h3>${icon('book')} Documentation</h3><span>${skill.headings.length}</span></div>
        <div class="inspector-card"><div class="toc">${skill.headings.filter((h) => h.depth >= 2 && h.depth <= 4).slice(0, 30).map((h) => `<button class="toc-item depth-${h.depth}" type="button" data-goto-heading="${attr(h.id)}" data-goto-skill="${attr(skill.id)}">${e(h.text)}</button>`).join('')}</div></div>
      </div>` : ''}
      <div class="inspector-section" id="inspector-files">
        <div class="inspector-section-head"><h3>${icon('folder')} Resource tree</h3><span>${fmt(skill.counts.files)}</span></div>
        ${renderInspectorTree(skill)}
      </div>
      ${firstExample ? `<div class="inspector-section" id="inspector-code">
        <div class="inspector-section-head"><h3>${icon('code')} Code example</h3><a href="${skillHref(skill.id)}?tab=usage" style="font-size:9px">All ${fmt(skill.exampleCount)}</a></div>
        <div class="inspector-card">
          <div style="font-size:11px;color:var(--faint);margin-bottom:5px">${e(firstExample.heading || 'Example')} · ${e(firstExample.lang)}</div>
          <pre class="mini-code">${e(firstExample.code.slice(0, 700))}${firstExample.code.length > 700 ? '\n…' : ''}</pre>
        </div>
      </div>` : ''}
      <details class="inspector-details" open>
        <summary>${icon('package')} Dependencies <span class="detail-count">${deps.langs.length}</span>${icon('chevron')}</summary>
        <div class="inspector-details-body"><div class="inspector-card"><div class="chips">${deps.langs.length ? deps.langs.slice(0, 6).map(([lang, n]) => `<span class="chip neutral">${e(lang)} · ${n}</span>`).join('') : '<span class="chip neutral">No runtime files</span>'}</div>${deps.manifests.length ? `<div style="font-size:11px;color:var(--faint);margin-top:6px">Manifests: ${deps.manifests.map((m) => `<code>${e(m)}</code>`).join(', ')}</div>` : ''}</div></div>
      </details>
      ${related.length ? `<details class="inspector-details" id="inspector-related" open>
        <summary>${icon('sparkle')} Related <span class="detail-count">${fmt(related.length)}</span>${icon('chevron')}</summary>
        <div class="inspector-details-body"><div class="related-list">${related.map((s) => `<a class="related-item" href="${skillHref(s.id)}"><span class="skill-icon ${tone(s.id)}">${e(monogram(s.title))}</span><span class="related-item-main"><strong>${e(s.title)}</strong><span>${e(s.libraryName)}</span></span></a>`).join('')}</div></div>
      </details>` : ''}`;
  }

  function renderInspectorTree(skill) {
    const route = state.route;
    const selected = route && (route.name === 'file' || route.name === 'folder') && route.id === skill.id
      ? route.name === 'file' ? route.filePath : route.folderPath
      : null;
    const auto = autoTreeKeys('insp', skill.id);
    return `<div class="tree" id="inspector-tree">${renderTreeChildren(getSkillTree(skill.id), { mode: 'insp', keyPrefix: `insp:${skill.id}`, skillId: skill.id, selectedPath: selected, autoKeys: auto }, 0)}</div>`;
  }

  function renderFileInspector(skill, filePath) {
    if (!skill) return '';
    const file = skill.files.find((f) => f.path === filePath);
    if (!file) return '';
    const chunk = window.MP_SKILLS?.[skill.id];
    const fileData = chunk?.files?.[filePath];
    const rawHref = `/skills/${encodePath(skill.id)}/${encodePath(filePath)}`;
    return `<div class="inspector-card">
        <div class="inspector-summary-head"><span class="skill-icon ${tone(filePath)}">${icon(fileIcon(file.kind))}</span><div><h3>${e(basename(filePath))}</h3><p>${e(file.lang)}</p></div></div>
        <p class="inspector-desc mono">${pathHtml(filePath)}</p>
        <div class="chips">${chip(bytes(file.size), 'neutral')}${chip(file.text ? 'Text' : 'Binary', 'neutral')}${fileData?.truncated ? chip('Truncated', 'warn') : ''}</div>
        <div class="inspector-actions">
          <a class="btn small" href="${attr(rawHref)}" target="_blank" rel="noopener">${icon('external')} Raw</a>
          <button class="btn small" type="button" data-copy-value="${attr(filePath)}">${icon('copy')} Path</button>
          <a class="btn small" href="${skillHref(skill.id)}">${icon('arrow-right')} Skill</a>
        </div>
      </div>
      <div class="inspector-card"><div class="fact-list">
        ${factRow('Skill', `<a href="${skillHref(skill.id)}">${e(skill.title)}</a>`)}
        ${factRow('Library', `<a href="${libraryHref(skill.libraryId)}">${e(skill.libraryName)}</a>`)}
        ${factRow('Kind', e(file.kind))}
        ${factRow('Language', e(file.lang))}
        ${factRow('Size', bytes(file.size))}
        ${factRow('License', e(skill.license.short))}
      </div></div>
      <div class="inspector-section">
        <div class="inspector-section-head"><h3>${icon('folder')} Resource tree</h3><span>${fmt(skill.counts.files)}</span></div>
        ${renderInspectorTree(skill)}
      </div>`;
  }

  /* ------------------------------------------------------------------ */
  /* Command palette                                                    */
  /* ------------------------------------------------------------------ */

  function buildSearchIndex() {
    if (state.searchIndex) return state.searchIndex;
    const items = [];
    for (const s of SKILLS) {
      items.push({
        type: 'skill', id: s.id, title: s.title, subtitle: `${s.libraryName} · ${s.license.short}`,
        haystack: [s.title, s.id, s.description, s.libraryName, s.license.short, s.author, ...(s.tags || [])].join(' '),
        href: skillHref(s.id),
      });
    }
    for (const l of LIBRARIES) {
      items.push({
        type: 'library', id: l.id, title: l.name, subtitle: `${fmt(l.counts.skills)} skills · ${l.licenseShort.join(' · ')}`,
        haystack: [l.name, l.source, l.description, ...l.licenseShort].join(' '), href: libraryHref(l.id),
      });
    }
    for (const r of RESOURCES) {
      items.push({
        type: 'resource', id: r.id, title: r.title, subtitle: `${humanizeGroup(r.group)} · ${r.path}`,
        haystack: [r.title, r.path, r.description, r.group, r.kind].join(' '), href: resourceHref(r.id),
      });
    }
    for (const s of SKILLS) {
      for (const f of s.files) {
        items.push({
          type: 'file', id: `${s.id}/${f.path}`, title: basename(f.path), subtitle: `${s.title} · ${f.path}`,
          haystack: [f.path, s.title, s.id, f.lang, f.kind].join(' '),
          href: fileHref(s.id, f.path), kind: f.kind, skillId: s.id, relPath: f.path,
        });
      }
      const walkFolders = (node) => {
        for (const c of node.children) {
          if (c.type !== 'dir') continue;
          items.push({
            type: 'folder', id: `${s.id}/${c.path}`, title: c.name, subtitle: `${s.title} · ${c.path}`,
            haystack: [c.path, s.title, s.id, 'folder', 'sub-skill'].join(' '),
            href: folderHref(s.id, c.path), skillId: s.id, relPath: c.path,
          });
          walkFolders(c);
        }
      };
      walkFolders(getSkillTree(s.id));
    }
    state.searchIndex = items;
    return items;
  }

  function searchGroups(query) {
    const q = String(query || '').trim();
    const index = buildSearchIndex();
    if (!q) {
      return [
        { label: 'Jump to a skill', items: SKILLS.filter((s) => s.libraryId === 'mp-design-rule-book').sort((a, b) => a.title.localeCompare(b.title)).slice(0, 5) },
        { label: 'Libraries', items: LIBRARIES.slice(0, 5).map((l) => index.find((i) => i.type === 'library' && i.id === l.id)).filter(Boolean) },
        { label: 'Book resources', items: RESOURCES.slice(0, 5).map((r) => index.find((i) => i.type === 'resource' && i.id === r.id)).filter(Boolean) },
      ];
    }
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    const scored = [];
    for (const item of index) {
      const hay = item.haystack.toLowerCase();
      let ok = true;
      let score = 0;
      for (const t of tokens) {
        const at = hay.indexOf(t);
        if (at === -1) { ok = false; break; }
        score += 1;
      }
      if (!ok) continue;
      const title = item.title.toLowerCase();
      if (title === q.toLowerCase()) score += 20;
      else if (title.startsWith(q.toLowerCase())) score += 12;
      else if (title.includes(q.toLowerCase())) score += 6;
      if (item.id.toLowerCase().includes(q.toLowerCase())) score += 4;
      score += { skill: 5, folder: 4, library: 4, resource: 3, file: 2 }[item.type] || 0;
      scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
    const limits = { skill: 8, folder: 6, file: 8, library: 5, resource: 5 };
    const labels = { skill: 'Skills', folder: 'Sub-skills', file: 'Files', library: 'Libraries', resource: 'Resources' };
    return ['skill', 'folder', 'file', 'library', 'resource']
      .map((type) => ({ label: labels[type], items: scored.filter((x) => x.item.type === type).slice(0, limits[type]).map((x) => x.item) }))
      .filter((g) => g.items.length);
  }

  function paletteIcon(item) {
    if (item.type === 'skill') {
      const s = SKILLS_BY_ID.get(item.id);
      return s ? skillIcon(s) : monogramIcon(item.title, item.id);
    }
    if (item.type === 'library') {
      const l = LIBRARIES_BY_ID.get(item.id);
      return l ? libraryIcon(l) : monogramIcon(item.title, item.id);
    }
    if (item.type === 'folder') return `<span class="skill-icon ${tone(item.id)}">${icon('folder')}</span>`;
    if (item.type === 'file') return `<span class="skill-icon ${tone(item.id)}">${icon(fileIcon(item.kind))}</span>`;
    const r = RESOURCES_BY_ID.get(item.id);
    return `<span class="skill-icon ${tone(item.id)}">${icon(resourceIconName(r))}</span>`;
  }

  function renderPalette() {
    const results = document.getElementById('palette-results');
    if (!results) return;
    const groups = searchGroups(state.paletteQuery);
    const flat = groups.flatMap((g) => g.items);
    if (state.paletteIndex >= flat.length) state.paletteIndex = Math.max(0, flat.length - 1);
    state.paletteResults = flat;
    let idx = 0;
    const html = groups.map((g) => `<div class="palette-group" role="group" aria-label="${attr(g.label)}">
      <div class="palette-group-label">${e(g.label)}</div>
      ${g.items.map((item) => {
        const i = idx++;
        return `<button class="palette-option${i === state.paletteIndex ? ' is-selected' : ''}" id="palette-option-${i}" type="button" data-palette-index="${i}" role="option" aria-selected="${i === state.paletteIndex}">
          ${paletteIcon(item)}
          <span class="palette-option-main"><span class="palette-option-title">${highlight(item.title, state.paletteQuery)}</span><span class="palette-option-sub">${highlight(item.subtitle, state.paletteQuery)}</span></span>
          <span class="palette-type">${e(item.type === 'folder' ? 'sub-skill' : item.type)}</span>
        </button>`;
      }).join('')}
    </div>`).join('');
    results.innerHTML = html || `<div class="palette-empty">No matches for “${e(state.paletteQuery)}”. Try a skill name, a file path or a license.</div>`;
    const input = document.getElementById('palette-input');
    if (input) {
      const selected = results.querySelector('.palette-option.is-selected');
      if (selected) input.setAttribute('aria-activedescendant', selected.id);
      else input.removeAttribute('aria-activedescendant');
    }
  }

  function openSearch() {
    const dialog = document.getElementById('search-dialog');
    if (!dialog) return;
    state.paletteQuery = '';
    state.paletteIndex = 0;
    const input = document.getElementById('palette-input');
    if (input) input.value = '';
    renderPalette();
    if (!dialog.open) dialog.showModal();
    setTimeout(() => input?.focus(), 0);
  }

  function movePalette(delta) {
    const n = state.paletteResults.length;
    if (!n) return;
    state.paletteIndex = (state.paletteIndex + delta + n) % n;
    renderPalette();
    requestAnimationFrame(() => document.querySelector('.palette-option.is-selected')?.scrollIntoView({ block: 'nearest' }));
  }

  function openPaletteSelection() {
    const item = state.paletteResults[state.paletteIndex];
    if (!item) return;
    document.getElementById('search-dialog')?.close();
    navigate(item.href);
  }

  /* ------------------------------------------------------------------ */
  /* Drawers / events                                                   */
  /* ------------------------------------------------------------------ */

  function updateScrim() {
    const scrim = document.querySelector('.shell-scrim');
    if (!scrim) return;
    const open = document.body.classList.contains('sidebar-open') || document.body.classList.contains('inspector-open');
    scrim.hidden = !open;
    document.querySelector('.menu-btn')?.setAttribute('aria-expanded', String(document.body.classList.contains('sidebar-open')));
    document.querySelector('.inspector-toggle')?.setAttribute('aria-expanded', String(document.body.classList.contains('inspector-open')));
  }

  function closeDrawers() {
    document.body.classList.remove('sidebar-open', 'inspector-open');
    updateScrim();
  }

  function toggleDrawer(which) {
    document.body.classList.toggle(which);
    updateScrim();
  }

  function toggleTree(key, wasExpanded) {
    if (wasExpanded) {
      state.collapsed.add(key);
      state.expanded.delete(key);
    } else {
      state.expanded.add(key);
      state.collapsed.delete(key);
    }
  }

  function refreshTreeAround(button) {
    if (button.closest('#sidebar')) {
      const el = document.getElementById('sidebar');
      const top = el?.scrollTop || 0;
      renderSidebar();
      if (el) el.scrollTop = top;
      return;
    }
    if (button.closest('#inspector-tree')) {
      const route = state.route;
      const skill = route && ['skill', 'file'].includes(route.name) ? SKILLS_BY_ID.get(route.id) : null;
      const el = document.getElementById('inspector-tree');
      if (el && skill) {
        const top = el.scrollTop;
        el.innerHTML = renderTreeChildren(getSkillTree(skill.id), {
          mode: 'insp', keyPrefix: `insp:${skill.id}`, skillId: skill.id,
          selectedPath: route.name === 'file' ? route.filePath : route.name === 'folder' ? route.folderPath : null,
          autoKeys: autoTreeKeys('insp', skill.id),
        }, 0);
        el.scrollTop = top;
      }
      return;
    }
    if (button.closest('#center-file-tree')) {
      const route = state.route;
      const skill = route?.name === 'skill' ? SKILLS_BY_ID.get(route.id) : null;
      const el = document.getElementById('center-file-tree');
      if (el && skill) {
        const top = el.scrollTop;
        el.innerHTML = renderTreeChildren(getSkillTree(skill.id), {
          mode: 'center', keyPrefix: `center:${skill.id}`, skillId: skill.id, selectedPath: null,
        }, 0);
        el.scrollTop = top;
      }
      return;
    }
    if (button.closest('#library-resource-tree')) {
      const route = state.route;
      const lib = route?.name === 'library' ? LIBRARIES_BY_ID.get(route.id) : null;
      const el = document.getElementById('library-resource-tree');
      if (el && lib) {
        const top = el.scrollTop;
        el.innerHTML = renderTreeChildren(getLibraryTree(lib), { mode: 'library', keyPrefix: `libtree:${lib.id}`, selectedPath: null }, 0);
        el.scrollTop = top;
      }
    }
  }

  function scrollToHeading(id) {
    const target = document.getElementById(id);
    if (target) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function bindEvents() {
    window.addEventListener('hashchange', render);
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1240) document.body.classList.remove('inspector-open');
      if (window.innerWidth > 900) document.body.classList.remove('sidebar-open');
      updateScrim();
    });

    const paletteInput = document.getElementById('palette-input');
    paletteInput?.addEventListener('input', (event) => {
      state.paletteQuery = event.target.value;
      state.paletteIndex = 0;
      renderPalette();
    });
    paletteInput?.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') { event.preventDefault(); movePalette(1); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); movePalette(-1); }
      else if (event.key === 'Enter') { event.preventDefault(); openPaletteSelection(); }
      else if (event.key === 'Escape') { document.getElementById('search-dialog')?.close(); }
      else if (event.key === 'Home') { event.preventDefault(); state.paletteIndex = 0; renderPalette(); }
      else if (event.key === 'End') { event.preventDefault(); state.paletteIndex = Math.max(0, state.paletteResults.length - 1); renderPalette(); }
    });
    document.getElementById('search-dialog')?.addEventListener('click', (event) => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    });

    document.addEventListener('input', (event) => {
      const t = event.target;
      if (t.id === 'home-ledger-filter') {
        state.homeQuery = t.value;
        refreshHomeLedger();
      } else if (t.id === 'skills-filter') {
        state.filter = t.value;
        const results = document.getElementById('skills-results');
        if (results) results.innerHTML = renderSkillsResults();
        const count = document.getElementById('skills-count');
        if (count) count.textContent = fmt(filteredSkills().length);
      } else if (t.id === 'file-filter') {
        state.fileFilter = t.value;
        const skill = state.route?.name === 'skill' ? SKILLS_BY_ID.get(state.route.id) : null;
        const table = document.getElementById('skill-file-table');
        const count = document.getElementById('file-filter-count');
        if (skill && table) {
          table.innerHTML = renderFileRows(skill);
          if (count) count.textContent = `${fmt(filteredFileRows(skill).total)} matching`;
        }
        $$('.variant-pill[data-file-filter]').forEach((b) => b.classList.toggle('active', b.dataset.fileFilter === state.fileFilter));
      }
    });

    document.addEventListener('change', (event) => {
      const t = event.target;
      if (t.matches('[data-sort]')) {
        state.sort = t.value;
        if (state.route?.name === 'skills') renderMain(state.route);
        else if (state.route?.name === 'home') refreshHomeLedger();
      }
    });

    document.addEventListener('click', (event) => {
      const t = event.target;

      const actionEl = t.closest('[data-action]');
      if (actionEl) {
        const action = actionEl.dataset.action;
        if (action === 'toggle-sidebar') { event.preventDefault(); toggleDrawer('sidebar-open'); return; }
        if (action === 'toggle-inspector') { event.preventDefault(); toggleDrawer('inspector-open'); return; }
        if (action === 'close-drawers') { event.preventDefault(); closeDrawers(); return; }
        if (action === 'open-search') { event.preventDefault(); openSearch(); return; }
        if (action === 'retry-skill') {
          const skillId = actionEl.dataset.skill;
          if (skillId) state.loadingSkills.delete(skillId);
          render();
          return;
        }
        if (action === 'clear-filters') {
          state.filters.clear();
          state.filter = '';
          renderSidebar();
          if (state.route?.name === 'skills') renderMain(state.route);
          else if (state.route?.name === 'home') refreshHomeLedger();
          renderInspector(state.route);
          return;
        }
      }

      const sectionLink = t.closest('[data-section-link]');
      if (sectionLink) {
        const section = sectionLink.dataset.sectionLink;
        if (state.route?.name === 'home') {
          event.preventDefault();
          const target = document.getElementById(`atlas-${section}`);
          if (target) {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
          }
          history.replaceState(null, '', `#/?section=${section}`);
          document.querySelectorAll('[data-section-link]').forEach((a) => {
            const on = a.dataset.sectionLink === section;
            a.classList.toggle('on', on);
            if (on) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current');
          });
          document.querySelector('.atlas-nav .side-item[href="#/"]')?.classList.remove('on');
        }
        return;
      }

      const scrollTab = t.closest('[data-scroll-target]');
      if (scrollTab) {
        event.preventDefault();
        const target = document.getElementById(scrollTab.dataset.scrollTarget);
        if (target) {
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
          [...scrollTab.parentElement.querySelectorAll('.tab')].forEach((x) => x.classList.toggle('active', x === scrollTab));
        }
        return;
      }

      const inspectorJump = t.closest('[data-inspector-jump]');
      if (inspectorJump) {
        event.preventDefault();
        const target = document.getElementById(inspectorJump.dataset.inspectorJump);
        if (target) {
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
          [...inspectorJump.parentElement.querySelectorAll('button')].forEach((x) => x.classList.toggle('active', x === inspectorJump));
        }
        return;
      }

      const ledgerReset = t.closest('[data-ledger-reset]');
      if (ledgerReset) {
        state.filters.clear();
        renderSidebar();
        refreshHomeLedger('[data-ledger-reset]');
        return;
      }

      const spotlightEl = t.closest('[data-spotlight]');
      if (spotlightEl) {
        setSpotlight(Number(spotlightEl.dataset.spotlight) || 0);
        startSpotlight();
        return;
      }

      const filterEl = t.closest('[data-filter]');
      if (filterEl) {
        const key = filterEl.dataset.filter;
        const region = filterEl.closest('#sidebar') ? '#sidebar' : filterEl.closest('#inspector') ? '#inspector' : '#main';
        if (state.filters.has(key)) state.filters.delete(key); else state.filters.add(key);
        const scroll = document.getElementById('side-scroll')?.scrollTop;
        renderSidebar();
        const side = document.getElementById('side-scroll');
        if (side) side.scrollTop = scroll || 0;
        if (state.route?.name === 'home') {
          refreshHomeLedger(`#main [data-filter="${key}"]`);
          renderInspector(state.route);
          return;
        }
        if (state.route?.name === 'skills') renderMain(state.route);
        renderInspector(state.route);
        requestAnimationFrame(() => {
          const next = document.querySelector(`${region} [data-filter="${key}"]`);
          next?.focus({ preventScroll: true });
        });
        return;
      }

      const viewEl = t.closest('[data-view]');
      if (viewEl) {
        state.view = viewEl.dataset.view;
        if (state.route?.name === 'skills') renderMain(state.route);
        return;
      }

      const copyEl = t.closest('[data-copy-value], [data-copy]');
      if (copyEl) {
        let value = copyEl.dataset.copyValue;
        if (!value) {
          const scope = copyEl.closest('.code-block, .example-card, .file-viewer, .license-card, .panel') || copyEl.parentElement;
          value = scope?.querySelector('code, pre')?.textContent || '';
        }
        copyText(value);
        if (copyEl.classList.contains('copy-btn')) {
          copyEl.classList.add('copied');
          setTimeout(() => copyEl.classList.remove('copied'), 1200);
        }
        return;
      }

      const treeEl = t.closest('[data-tree-toggle]');
      if (treeEl) {
        event.preventDefault();
        const toggleKey = treeEl.dataset.treeToggle;
        const isCaret = treeEl.classList.contains('tree-caret');
        toggleTree(toggleKey, treeEl.getAttribute('aria-expanded') === 'true');
        refreshTreeAround(treeEl);
        requestAnimationFrame(() => {
          const next = [...document.querySelectorAll('[data-tree-toggle]')].find(
            (x) => x.dataset.treeToggle === toggleKey && (isCaret ? x.classList.contains('tree-caret') : x.classList.contains('tree-main')),
          );
          next?.focus({ preventScroll: true });
        });
        return;
      }

      const goHeading = t.closest('[data-goto-heading]');
      if (goHeading) {
        event.preventDefault();
        const headingId = goHeading.dataset.gotoHeading;
        const skillId = goHeading.dataset.gotoSkill;
        if (state.route?.name === 'skill' && state.route.id === skillId && state.route.tab === 'overview') {
          scrollToHeading(headingId);
        } else {
          state.pendingHeading = headingId;
          navigate(`${skillHref(skillId)}?tab=overview`);
        }
        return;
      }

      const paletteEl = t.closest('[data-palette-index]');
      if (paletteEl) {
        state.paletteIndex = Number(paletteEl.dataset.paletteIndex);
        openPaletteSelection();
        return;
      }

      const collectionEl = t.closest('[data-collection-path]');
      if (collectionEl) {
        event.preventDefault();
        const libId = collectionEl.dataset.collectionLibrary;
        const collectionPath = collectionEl.dataset.collectionPath;
        const lib = LIBRARIES_BY_ID.get(libId);
        if (!lib || !collectionPath) return;
        const prefix = `libtree:${libId}`;
        for (const key of ancestorKeys(collectionPath, prefix)) {
          state.expanded.add(key);
          state.collapsed.delete(key);
        }
        const tree = document.getElementById('library-resource-tree');
        if (tree) {
          tree.innerHTML = renderTreeChildren(getLibraryTree(lib), { mode: 'library', keyPrefix: prefix, selectedPath: null }, 0);
          requestAnimationFrame(() => {
            const node = [...tree.querySelectorAll('.tree-node')].find((n) => n.dataset.path === collectionPath);
            if (!node) return;
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            node.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
            node.classList.add('tree-flash');
            setTimeout(() => node.classList.remove('tree-flash'), 1200);
          });
        }
        return;
      }

      const groupEl = t.closest('[data-resource-group]');
      if (groupEl) {
        // Links already point at the filtered resources route.
        return;
      }

      const fileFilterEl = t.closest('[data-file-filter]');
      if (fileFilterEl) {
        state.fileFilter = fileFilterEl.dataset.fileFilter;
        const input = document.getElementById('file-filter');
        if (input) input.value = state.fileFilter;
        const skill = state.route?.name === 'skill' ? SKILLS_BY_ID.get(state.route.id) : null;
        const table = document.getElementById('skill-file-table');
        if (skill && table) {
          table.innerHTML = renderFileRows(skill);
          const count = document.getElementById('file-filter-count');
          if (count) count.textContent = `${fmt(filteredFileRows(skill).total)} matching`;
        }
        $$('.variant-pill[data-file-filter]').forEach((b) => b.classList.toggle('active', b.dataset.fileFilter === state.fileFilter));
        return;
      }
    });

    document.addEventListener('keydown', (event) => {
      const spotTab = event.target.closest?.('[data-spotlight]');
      if (spotTab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        const tabs = $$('[data-spotlight]');
        const idx = tabs.indexOf(spotTab);
        let next = idx;
        if (event.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (event.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        setSpotlight(next);
        startSpotlight();
        tabs[next]?.focus();
        return;
      }
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openSearch();
        return;
      }
      if (event.key === '/' && !typing && !document.getElementById('search-dialog')?.open) {
        event.preventDefault();
        openSearch();
        return;
      }
      if (event.key === 'Escape') closeDrawers();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Header / render                                                    */
  /* ------------------------------------------------------------------ */

  function updateHeader(route) {
    const nav = activeNav(route);
    for (const link of $$('.topnav a')) {
      const on = link.dataset.nav === nav;
      link.classList.toggle('active', on);
      if (on) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    let title = 'MP Design Rule Book · Skill Library';
    if (route.name === 'skill') title = `${SKILLS_BY_ID.get(route.id)?.title || 'Skill'} · MP Skill Library`;
    else if (route.name === 'file') title = `${basename(route.filePath)} · MP Skill Library`;
    else if (route.name === 'folder') title = `${basename(route.folderPath)} · MP Skill Library`;
    else if (route.name === 'library') title = `${LIBRARIES_BY_ID.get(route.id)?.name || 'Library'} · MP Skill Library`;
    else if (route.name === 'resource') title = `${RESOURCES_BY_ID.get(route.id)?.title || 'Resource'} · MP Skill Library`;
    else if (route.name === 'licensing') title = 'Licensing · MP Skill Library';
    else if (route.name === 'skills') title = 'All skills · MP Skill Library';
    else if (route.name === 'libraries') title = 'Libraries · MP Skill Library';
    else if (route.name === 'resources') title = 'Book resources · MP Skill Library';
    document.title = title;
  }

  async function ensureSkill(id) {
    if (window.MP_SKILLS?.[id]) return window.MP_SKILLS[id];
    if (state.loadingSkills.has(id)) return state.loadingSkills.get(id);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `/library/data/skills/${encodeURIComponent(id)}.js`;
      script.async = true;
      script.onload = () => {
        const chunk = window.MP_SKILLS?.[id];
        if (chunk) resolve(chunk);
        else reject(new Error(`The documentation chunk for “${id}” loaded without data.`));
      };
      script.onerror = () => reject(new Error(`Could not load the documentation chunk for “${id}”.`));
      document.head.appendChild(script);
    });
    state.loadingSkills.set(id, promise);
    try {
      return await promise;
    } catch (err) {
      state.loadingSkills.delete(id);
      throw err;
    }
  }

  function loadingHtml() {
    return `<div class="loading-card"><div class="skeleton skeleton-line"></div><div class="skeleton skeleton-line"></div><div class="skeleton skeleton-line"></div><div class="skeleton skeleton-line"></div></div>`;
  }

  async function render() {
    const token = ++renderToken;
    stopSpotlight();
    const route = parseRoute();
    state.route = route;
    document.body.classList.toggle('has-inspector', ['skill', 'file', 'folder', 'library'].includes(route.name));
    state.atlasGroup = route.name === 'skills' && ATLAS_GROUP_BY_ID.has(route.query.get('atlas')) ? route.query.get('atlas') : null;
    if ((route.name === 'skill' || route.name === 'file') && route.id !== state.lastSkillId) {
      state.fileFilter = '';
      state.lastSkillId = route.id;
    }
    if (route.name === 'file') {
      for (const key of [...state.collapsed]) {
        if (key.startsWith(`insp:${route.id}:`) || key.startsWith(`side:${route.id}:`)) state.collapsed.delete(key);
      }
    }
    closeDrawers();
    updateHeader(route);
    renderSidebar();

    if (route.name === 'skill' || route.name === 'file') {
      if (!SKILLS_BY_ID.has(route.id)) {
        renderMain({ name: 'not-found' });
        renderInspector(route);
        return;
      }
      document.getElementById('main').innerHTML = `<div class="main-inner">${loadingHtml()}</div>`;
      document.getElementById('inspector').innerHTML = inspectorShell(`<div class="loading-card"><div class="skeleton skeleton-line"></div><div class="skeleton skeleton-line"></div><div class="skeleton skeleton-line"></div></div>`);
      try {
        await ensureSkill(route.id);
      } catch (err) {
        if (token !== renderToken) return;
        document.getElementById('main').innerHTML = `<div class="main-inner"><div class="not-found">${icon('info')}<h1>Could not load this skill</h1><p>${e(err.message)}</p><button class="btn primary" type="button" data-action="retry-skill" data-skill="${attr(route.id)}">${icon('refresh')} Retry</button> <a class="btn" href="#/skills">Back to skills</a></div></div>`;
        document.getElementById('inspector').innerHTML = inspectorShell('');
        return;
      }
      if (token !== renderToken) return;
    }

    const key = routeKey(route);
    const same = state.lastRouteKey === key;
    state.lastRouteKey = key;
    renderMain(route);
    renderInspector(route);
    if (route.name === 'home') {
      state.spotlightIndex = 0;
      startSpotlight();
      requestAnimationFrame(() => animateCounters());
    }
    const section = route.name === 'home' ? route.query.get('section') : null;
    if (!same && !state.pendingHeading && !section) window.scrollTo({ top: 0, behavior: 'auto' });
    if (state.pendingHeading) {
      const target = state.pendingHeading;
      state.pendingHeading = null;
      requestAnimationFrame(() => scrollToHeading(target));
    }
    if (section) {
      requestAnimationFrame(() => {
        const el = document.getElementById(`atlas-${section}`);
        if (el) {
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        }
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                               */
  /* ------------------------------------------------------------------ */

  bindEvents();
  if (!location.hash) history.replaceState(null, '', '#/');
  render();
})();
