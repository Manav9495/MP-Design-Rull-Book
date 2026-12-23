#!/usr/bin/env node
/**
 * Build the MP Design Rule Book Skill Library.
 *
 * Reads the real repository registry (skills-lock.json), every skill folder,
 * the licensing records and the book resources, then writes:
 *
 *   library/data/library.js        metadata, libraries, book resources
 *   library/data/skills/<id>.js    rendered SKILL.md + file contents (lazy)
 *
 * No dependencies. Run from the repository root:
 *   node scripts/build-skill-library.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const LIBRARY_DIR = path.join(ROOT, 'library');
const DATA_DIR = path.join(LIBRARY_DIR, 'data');
const SKILL_DATA_DIR = path.join(DATA_DIR, 'skills');
const GENERATED_AT = new Date().toISOString();
const MAX_FILE_PREVIEW = 200_000;
const MAX_RESOURCE_CONTENT = 120_000;

const OWNER = {
  name: 'Manav Tyagi',
  org: 'ManavPortfolio.in',
  domain: 'manavportfolio.in',
  site: 'https://manavportfolio.in',
  contact: 'contact@manavportfolio.in',
  repo: 'https://github.com/Manav9495/MP-Design-Rull-Book',
  repoLabel: 'Manav9495/MP-Design-Rull-Book',
};

/* ------------------------------------------------------------------------- */
/* Small utilities                                                           */
/* ------------------------------------------------------------------------- */

const readText = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));
const toPosix = (p) => p.split(path.sep).join('/');
const relFromRoot = (abs) => toPosix(path.relative(ROOT, abs));
const humanize = (s) =>
  String(s)
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
const truncate = (s, n = 180) => {
  const clean = String(s || '').replace(/\s+/g, ' ').trim();
  return clean.length > n ? clean.slice(0, n - 1).trimEnd() + '…' : clean;
};
const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function attr(s) {
  return escapeHtml(s).replace(/&#39;/g, '&#39;');
}

function encodePath(p) {
  return String(p)
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/');
}

function stripMarkdown(s) {
  return String(s || '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_~]/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function firstParagraph(markdown) {
  const lines = String(markdown || '').split(/\r?\n/);
  let buf = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      if (buf.length) break;
      continue;
    }
    if (/^#{1,6}\s/.test(line)) {
      if (buf.length) break;
      continue;
    }
    if (/^(`{3,}|~{3,})/.test(line)) {
      if (buf.length) break;
      continue;
    }
    if (/^([-*+]|\d+[.)])\s/.test(line) || /^[>|<]/.test(line) || /^!\[/.test(line)) {
      if (buf.length) break;
      continue;
    }
    buf.push(line);
  }
  return stripMarkdown(buf.join(' '));
}

function significantWords(s) {
  const stop = new Set(
    'the a an and or of for to in on with by from is are be as at this that it its use used using when where what how all any into your you our their they can will should may not no more most other than then also only own per via'.split(
      ' ',
    ),
  );
  return new Set(
    String(s || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !stop.has(w)),
  );
}

function splitTableRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  const cells = [];
  let cur = '';
  let inCode = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '`') inCode = !inCode;
    if (ch === '|' && !inCode && s[i - 1] !== '\\') {
      cells.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  cells.push(cur);
  return cells.map((c) => c.trim().replace(/\\\|/g, '|'));
}

function extractBacktickPath(s) {
  const m = String(s || '').match(/`([^`]+)`/);
  return m ? m[1] : '';
}

function extractMarkdownLink(s) {
  const m = String(s || '').match(/\[[^\]]*\]\(([^)]+)\)/);
  return m ? m[1] : '';
}

/* ------------------------------------------------------------------------- */
/* Frontmatter (YAML subset)                                                 */
/* ------------------------------------------------------------------------- */

function parseScalar(raw) {
  let v = String(raw ?? '').trim();
  if (!v) return '';
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    v = v.slice(1, -1).replace(/\\"/g, '"').replace(/\\n/g, '\n');
  }
  if (/^(true|false)$/i.test(v)) return v.toLowerCase() === 'true';
  if (/^null$/i.test(v)) return null;
  return v;
}

function parseYamlLite(src) {
  const root = {};
  const stack = [{ indent: -1, obj: root, key: null }];
  const lines = src.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    if (!raw.trim() || /^\s*#/.test(raw)) continue;
    const indent = (raw.match(/^ */) || [''])[0].length;
    const line = raw.slice(indent);

    const listMatch = line.match(/^-\s+(.*)$/);
    if (listMatch) {
      const top = stack[stack.length - 1];
      let arr;
      if (Array.isArray(top.obj)) {
        arr = top.obj;
      } else {
        const parent = stack[stack.length - 2]?.obj;
        arr = [];
        if (parent && top.key) parent[top.key] = arr;
        top.obj = arr;
      }
      arr.push(parseScalar(listMatch[1]));
      continue;
    }

    const kv = line.match(/^([^:]+):(?:\s*(.*))?$/);
    if (!kv) continue;
    const key = kv[1].trim();
    let value = kv[2] ?? '';

    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) stack.pop();
    const parent = stack[stack.length - 1].obj;

    const blockStyle = value.match(/^([>|])([-+]?)$/);
    if (value === '' || blockStyle) {
      if (blockStyle) {
        const style = blockStyle[1];
        const chomp = blockStyle[2];
        const block = [];
        let j = i + 1;
        for (; j < lines.length; j++) {
          const l = lines[j];
          if (!l.trim()) {
            block.push('');
            continue;
          }
          const ind = (l.match(/^ */) || [''])[0].length;
          if (ind <= indent) break;
          block.push(l.slice(indent + 2));
        }
        i = j - 1;
        let joined;
        if (style === '|') {
          joined = block.join('\n');
        } else {
          joined = block.join(' ').replace(/[ \t]+/g, ' ').trim();
        }
        if (chomp !== '+') joined = joined.replace(/\n+$/, '');
        parent[key] = joined;
      } else {
        const obj = {};
        parent[key] = obj;
        stack.push({ indent, obj, key });
      }
    } else {
      parent[key] = parseScalar(value);
    }
  }
  return root;
}

function parseFrontmatter(text) {
  const m = String(text).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: String(text) };
  return { data: parseYamlLite(m[1]), body: String(text).slice(m[0].length) };
}

/* ------------------------------------------------------------------------- */
/* Markdown renderer                                                         */
/* ------------------------------------------------------------------------- */

function plainInline(s) {
  return stripMarkdown(s);
}

function safeLinkHref(url) {
  const value = String(url || '').trim();
  if (/^(https?:|mailto:|tel:|#)/i.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return '#';
  return value;
}

function safeImageSrc(url) {
  const value = String(url || '').trim();
  if (/^https?:/i.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return '';
  return value;
}

function inlineMarkdown(text, opts = {}) {
  const slots = [];
  let s = String(text).replace(/(`+)([\s\S]*?)\1/g, (_m, _ticks, code) => {
    slots.push('<code>' + escapeHtml(code.trim()) + '</code>');
    return `\u0000${slots.length - 1}\u0000`;
  });

  s = escapeHtml(s);
  s = s.replace(/&lt;br\s*\/?&gt;/gi, '<br>');
  s = s.replace(/&lt;(\/?)(kbd|sub|sup)&gt;/gi, '<$1$2>');

  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+["']([^"']*)["'])?\)/g, (_m, alt, src) => {
    const resolved = opts.resolveImage
      ? opts.resolveImage(src)
      : { src, external: /^https?:/i.test(src) };
    const url = safeImageSrc(resolved?.src || src);
    if (!url) return `<span class="md-media-note">[image: ${alt}]</span>`;
    const title = resolved?.title ? ` title="${attr(resolved.title)}"` : '';
    return `<img class="md-image" src="${attr(url)}" alt="${attr(alt)}" loading="lazy" decoding="async"${title}>`;
  });

  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+["']([^"']*)["'])?\)/g, (_m, label, href) => {
    const resolved = opts.resolveLink
      ? opts.resolveLink(href)
      : { href, external: /^https?:/i.test(href) };
    const url = safeLinkHref(resolved?.href || href);
    const target = resolved?.external ? ' target="_blank" rel="noopener noreferrer"' : '';
    const title = resolved?.title ? ` title="${attr(resolved.title)}"` : '';
    return `<a href="${attr(url)}"${target}${title}>${label}</a>`;
  });

  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/(^|[^A-Za-z0-9_])_([^_\n]+)_(?![A-Za-z0-9_])/g, '$1<em>$2</em>');
  s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');

  s = s.replace(/\u0000(\d+)\u0000/g, (_m, n) => slots[Number(n)]);
  return s;
}

function isTableSeparator(line) {
  return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(String(line || ''));
}

function isBlockStart(line, next) {
  return (
    /^\s*#{1,6}\s+/.test(line) ||
    /^\s*(`{3,}|~{3,})/.test(line) ||
    /^\s*>/.test(line) ||
    /^\s*([-*+]|\d+[.)])\s+/.test(line) ||
    /^\s*([-*_])(\s*\1){2,}\s*$/.test(line) ||
    (/^\s*\|/.test(line) && next && isTableSeparator(next)) ||
    (line.includes('|') && next && isTableSeparator(next)) ||
    /^ {4}\S/.test(line)
  );
}

function renderCodeBlock(code, lang) {
  const language = String(lang || '')
    .toLowerCase()
    .replace(/[^a-z0-9+#._-]/g, '');
  return `<div class="code-block" data-lang="${attr(language || 'text')}"><div class="code-block-head"><span class="code-lang">${escapeHtml(language || 'text')}</span><button type="button" class="copy-btn" data-copy>Copy</button></div><pre><code class="language-${attr(language || 'text')}">${escapeHtml(code)}</code></pre></div>`;
}

function renderTable(lines, opts) {
  const rows = lines.map(splitTableRow);
  const header = rows[0] || [];
  const aligns = (rows[1] || []).map((c) => {
    const v = c.trim();
    if (/^:-+:$/.test(v)) return 'center';
    if (/^-+:$/.test(v)) return 'right';
    return 'left';
  });
  const body = rows.slice(2);
  const cell = (tag, text, i) =>
    `<${tag} style="text-align:${aligns[i] || 'left'}">${inlineMarkdown(text, opts)}</${tag}>`;
  return `<div class="md-table"><table><thead><tr>${header
    .map((c, i) => cell('th', c, i))
    .join('')}</tr></thead><tbody>${body
    .map((r) => `<tr>${header.map((_, i) => cell('td', r[i] ?? '', i)).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
}

function renderListNodes(nodes, opts) {
  if (!nodes.length) return '';
  let html = '';
  let i = 0;
  while (i < nodes.length) {
    const ordered = nodes[i].ordered;
    const group = [];
    while (i < nodes.length && nodes[i].ordered === ordered) group.push(nodes[i++]);
    html += `<${ordered ? 'ol' : 'ul'}>`;
    for (const node of group) {
      let contentLines = node.lines.slice();
      let task = '';
      if (contentLines[0] && /^\[[ xX]\]\s+/.test(contentLines[0])) {
        const checked = /^\[[xX]\]/.test(contentLines[0]);
        contentLines[0] = contentLines[0].replace(/^\[[ xX]\]\s+/, '');
        task = `<input type="checkbox" disabled${checked ? ' checked' : ''}> `;
      }
      let inner = renderBlocks(contentLines, opts);
      if (/^<p>[\s\S]*<\/p>$/.test(inner) && !inner.includes('</p>\n<p>')) {
        inner = inner.replace(/^<p>/, '').replace(/<\/p>$/, '');
      }
      html += `<li>${task}${inner}${renderListNodes(node.children, opts)}</li>`;
    }
    html += `</${ordered ? 'ol' : 'ul'}>`;
  }
  return html;
}

function renderList(lines, opts) {
  const items = [];
  let cur = null;
  for (const raw of lines) {
    const m = raw.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
    if (m) {
      cur = {
        indent: m[1].length,
        ordered: /^\d/.test(m[2]),
        lines: [m[3]],
        children: [],
      };
      items.push(cur);
    } else if (cur) {
      if (!raw.trim()) {
        cur.lines.push('');
      } else {
        const ind = (raw.match(/^ */) || [''])[0].length;
        const strip = Math.min(ind, cur.indent + 4);
        cur.lines.push(raw.slice(strip));
      }
    }
  }
  const root = { children: [] };
  const stack = [{ indent: -1, node: root }];
  for (const item of items) {
    while (stack.length > 1 && stack[stack.length - 1].indent >= item.indent) stack.pop();
    const node = { ...item, children: [] };
    stack[stack.length - 1].node.children.push(node);
    stack.push({ indent: item.indent, node });
  }
  return renderListNodes(root.children, opts);
}

function renderBlocks(lines, opts = {}) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    const fence = line.match(/^\s*(`{3,}|~{3,})\s*([\w.+#-]*)\s*$/);
    if (fence) {
      const marker = fence[1][0];
      const len = fence[1].length;
      const lang = fence[2] || '';
      const buf = [];
      i++;
      const close = new RegExp('^\\s*' + (marker === '`' ? '`' : '~') + '{' + len + ',}\\s*$');
      while (i < lines.length && !close.test(lines[i])) {
        buf.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      out.push(renderCodeBlock(buf.join('\n'), lang));
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (heading) {
      const depth = heading[1].length;
      const text = heading[2];
      const label = plainInline(text);
      let id = slugify(label);
      if (opts.headingIds) {
        let n = 2;
        const base = id;
        while (opts.headingIds[id]) id = `${base}-${n++}`;
        opts.headingIds[id] = true;
      }
      if (opts.headings) opts.headings.push({ depth, text: label, id });
      out.push(`<h${depth} id="${attr(id)}">${inlineMarkdown(text, opts)}</h${depth}>`);
      i++;
      continue;
    }

    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) {
      out.push('<hr>');
      i++;
      continue;
    }

    if (/^\s*>/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      out.push(`<blockquote>${renderBlocks(buf, opts)}</blockquote>`);
      continue;
    }

    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const tableLines = [line, lines[i + 1]];
      i += 2;
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        tableLines.push(lines[i]);
        i++;
      }
      out.push(renderTable(tableLines, opts));
      continue;
    }

    if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
      const buf = [];
      while (i < lines.length) {
        const l = lines[i];
        if (!l.trim()) {
          const next = lines[i + 1];
          if (next && (/^\s*([-*+]|\d+[.)])\s+/.test(next) || /^\s{2,}\S/.test(next))) {
            buf.push('');
            i++;
            continue;
          }
          break;
        }
        if (/^\s*([-*+]|\d+[.)])\s+/.test(l) || /^\s{2,}\S/.test(l)) {
          buf.push(l);
          i++;
          continue;
        }
        if (buf.length) {
          buf.push('  ' + l);
          i++;
          continue;
        }
        break;
      }
      out.push(renderList(buf, opts));
      continue;
    }

    if (/^ {4}\S/.test(line)) {
      const buf = [];
      while (i < lines.length && (/^ {4}/.test(lines[i]) || !lines[i].trim())) {
        buf.push(lines[i].trim() ? lines[i].slice(4) : '');
        i++;
      }
      out.push(renderCodeBlock(buf.join('\n'), ''));
      continue;
    }

    const para = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i], lines[i + 1])) {
      para.push(lines[i]);
      i++;
    }
    let html = '';
    para.forEach((l, k) => {
      const hard = /  $/.test(l) || /\\$/.test(l);
      const text = l.replace(/\\$/, '').replace(/\s+$/, '');
      html += (k ? ' ' : '') + inlineMarkdown(text, opts);
      if (hard && k < para.length - 1) html += '<br>';
    });
    out.push(`<p>${html}</p>`);
  }
  return out.join('\n');
}

function mdToHtml(markdown, opts = {}) {
  const options = { ...opts, headingIds: opts.headingIds || {} };
  const html = renderBlocks(String(markdown || '').replace(/\r\n?/g, '\n').split('\n'), options);
  return { html, headings: options.headings || [] };
}

function extractExamples(markdown, limit = 40) {
  const lines = String(markdown || '').split(/\r?\n/);
  const out = [];
  let heading = '';
  for (let i = 0; i < lines.length && out.length < limit; i++) {
    const h = lines[i].match(/^(#{1,6})\s+(.*)$/);
    if (h) heading = stripMarkdown(h[2]);
    const fence = lines[i].match(/^\s*(`{3,}|~{3,})\s*([\w.+#-]*)\s*$/);
    if (!fence) continue;
    const marker = fence[1][0];
    const len = fence[1].length;
    const lang = fence[2] || 'text';
    const buf = [];
    i++;
    const close = new RegExp('^\\s*' + (marker === '`' ? '`' : '~') + '{' + len + ',}\\s*$');
    while (i < lines.length && !close.test(lines[i])) {
      buf.push(lines[i]);
      i++;
    }
    const code = buf.join('\n');
    if (code.trim()) out.push({ lang, code, heading });
  }
  return out;
}

/* ------------------------------------------------------------------------- */
/* File inventory                                                            */
/* ------------------------------------------------------------------------- */

const IMAGE_EXT = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif', 'ico', 'bmp']);
const FONT_EXT = new Set(['woff', 'woff2', 'ttf', 'otf', 'eot']);
const BINARY_EXT = new Set([
  ...IMAGE_EXT,
  ...FONT_EXT,
  'mo',
  'pdf',
  'zip',
  'mp4',
  'webm',
  'mp3',
  'wav',
  'mov',
]);
const TEXT_EXT = new Set([
  'md', 'markdown', 'txt', 'text', 'js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'css', 'json', 'jsonc',
  'yaml', 'yml', 'html', 'htm', 'py', 'sh', 'bash', 'zsh', 'toml', 'xml', 'svg', 'webmanifest',
  'typed', 'vue', 'web', 'gitignore', 'lock', 'csv', 'tsv', 'ini', 'cfg', 'conf', 'env', 'sql',
  'graphql', 'gql', 'rs', 'go', 'java', 'rb', 'php', 'pl', 'lua', 'r', 'swift', 'kt', 'c', 'h',
  'cpp', 'hpp', 'cs', 'dockerfile', 'makefile', 'license', 'notice', 'flow', 'mermaid',
]);

function detectText(abs) {
  try {
    const fd = fs.openSync(abs, 'r');
    const buf = Buffer.alloc(8192);
    const n = fs.readSync(fd, buf, 0, 8192, 0);
    fs.closeSync(fd);
    if (!n) return true;
    for (let i = 0; i < n; i++) if (buf[i] === 0) return false;
    return true;
  } catch {
    return false;
  }
}

function isTextFile(abs, ext) {
  if (BINARY_EXT.has(ext)) return false;
  if (TEXT_EXT.has(ext)) return true;
  const base = path.basename(abs).toLowerCase();
  if (['license', 'licence', 'notice', 'dockerfile', 'gemfile', 'makefile', 'codeowners', 'readme'].includes(base)) return true;
  return detectText(abs);
}

const LANG_BY_EXT = {
  js: 'JavaScript', mjs: 'JavaScript', cjs: 'JavaScript', jsx: 'JSX', ts: 'TypeScript', tsx: 'TSX',
  css: 'CSS', html: 'HTML', htm: 'HTML', md: 'Markdown', markdown: 'Markdown', json: 'JSON',
  jsonc: 'JSON', yaml: 'YAML', yml: 'YAML', py: 'Python', sh: 'Shell', bash: 'Shell', zsh: 'Shell',
  txt: 'Text', text: 'Text', svg: 'SVG', xml: 'XML', toml: 'TOML', webmanifest: 'Web Manifest',
  typed: 'Typed', vue: 'Vue', web: 'Web', sql: 'SQL', graphql: 'GraphQL', gql: 'GraphQL',
  rs: 'Rust', go: 'Go', java: 'Java', rb: 'Ruby', php: 'PHP', pl: 'Perl', lua: 'Lua', r: 'R',
  swift: 'Swift', kt: 'Kotlin', c: 'C', h: 'C', cpp: 'C++', hpp: 'C++', cs: 'C#', csv: 'CSV',
  tsv: 'TSV', ini: 'INI', cfg: 'Config', conf: 'Config', env: 'Env', flow: 'Flow',
  mermaid: 'Mermaid', dockerfile: 'Dockerfile', makefile: 'Makefile', lock: 'Lockfile',
};

function languageFor(ext, name) {
  if (ext) return LANG_BY_EXT[ext] || ext.toUpperCase();
  const base = path.basename(name).toLowerCase();
  if (base === 'license' || base === 'license.txt') return 'License';
  if (base === 'notice') return 'Notice';
  if (base === 'dockerfile') return 'Dockerfile';
  if (base === 'gemfile') return 'Ruby';
  if (base === 'codeowners') return 'CODEOWNERS';
  if (base === 'makefile') return 'Makefile';
  return 'Text';
}

function fileKind(rel, ext) {
  const top = rel.split('/')[0];
  if (top === 'references') return 'reference';
  if (top === 'scripts') return 'script';
  if (top === 'agents') return 'agent';
  if (top === 'assets') return 'asset';
  if (top === 'examples') return 'example';
  if (top === 'templates') return 'template';
  if (IMAGE_EXT.has(ext) || FONT_EXT.has(ext)) return 'media';
  if (rel === 'SKILL.md') return 'skill';
  if (ext === 'md') return 'doc';
  if (['js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'py', 'sh', 'bash', 'zsh', 'rb', 'go', 'rs'].includes(ext)) return 'code';
  if (['json', 'jsonc', 'yaml', 'yml', 'toml', 'ini', 'cfg', 'conf'].includes(ext)) return 'config';
  if (['html', 'htm', 'css', 'vue'].includes(ext)) return 'web';
  return 'other';
}

function walkFiles(dirAbs) {
  const out = [];
  if (!fs.existsSync(dirAbs)) return out;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === '.DS_Store') continue;
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(abs);
      else if (entry.isFile()) out.push(abs);
    }
  };
  walk(dirAbs);
  return out.sort((a, b) => a.localeCompare(b));
}

function makeFileEntry(abs, baseAbs) {
  const rel = toPosix(path.relative(baseAbs, abs));
  const ext = (path.extname(rel).slice(1) || '').toLowerCase();
  const text = isTextFile(abs, ext);
  return {
    path: rel,
    size: fs.statSync(abs).size,
    ext,
    text,
    kind: fileKind(rel, ext),
    lang: languageFor(ext, rel),
  };
}

/* ------------------------------------------------------------------------- */
/* Repository registries                                                     */
/* ------------------------------------------------------------------------- */

const lock = JSON.parse(readText('skills-lock.json'));
const lockSkills = lock.skills || {};
const skillIds = Object.keys(lockSkills).sort();

const sourceGroups = new Map();
for (const id of skillIds) {
  const source = lockSkills[id].source || 'unknown';
  if (!sourceGroups.has(source)) sourceGroups.set(source, []);
  sourceGroups.get(source).push(id);
}

const noticesMd = exists('THIRD-PARTY-NOTICES.md') ? readText('THIRD-PARTY-NOTICES.md') : '';
const thirdPartyMd = exists('THIRD-PARTY-LICENSES.md') ? readText('THIRD-PARTY-LICENSES.md') : '';
const licensesMd = exists('LICENSES.md') ? readText('LICENSES.md') : '';
const projectsMd = exists('docs/PROJECTS-REGISTRY.md') ? readText('docs/PROJECTS-REGISTRY.md') : '';

function parseProjectRegistry(md) {
  const rows = [];
  let inTable = false;
  for (const line of String(md).split(/\r?\n/)) {
    if (/^\|\s*Project\s*\|/i.test(line)) { inTable = true; continue; }
    if (!inTable) continue;
    if (!/^\|/.test(line)) { inTable = false; continue; }
    if (/^\|\s*:?-{2,}/.test(line)) continue;
    const cells = splitTableRow(line);
    if (cells.length < 3) continue;
    const nameCell = cells[0];
    if (/this book/i.test(nameCell)) continue;
    const name = stripMarkdown(nameCell).replace(/\s*\([^)]*\)\s*$/, '').trim();
    if (!name) continue;
    const skillsRaw = stripMarkdown(cells[2] || '');
    rows.push({
      id: slugify(name),
      name,
      description: stripMarkdown(cells[1] || ''),
      skills: Number((skillsRaw.match(/\d+/) || [0])[0]) || 0,
      skillsRaw: skillsRaw || '0',
      locations: stripMarkdown(cells[3] || ''),
      commit: stripMarkdown(cells[4] || ''),
    });
  }
  return rows;
}

const projectRegistry = parseProjectRegistry(projectsMd);

function parseNotices(md) {
  const sections = [];
  let cur = null;
  for (const line of md.split(/\r?\n/)) {
    const h = line.match(/^##\s+(.+)$/);
    if (h) {
      cur = { title: h[1].trim(), fields: {}, skills: [] };
      sections.push(cur);
      continue;
    }
    if (!cur) continue;
    const f = line.match(/^-\s+\*\*(.+?):\*\*\s*(.*)$/);
    if (!f) continue;
    const key = f[1].trim();
    const value = f[2].trim();
    if (/^skills/i.test(key)) {
      cur.fields.skills = value;
      const ids = [...value.matchAll(/skills\/([a-z0-9-]+)\//g)].map((m) => m[1]);
      cur.skills.push(...ids);
    } else if (/^source$/i.test(key)) {
      cur.fields.source = extractMarkdownLink(value) || value.replace(/<[^>]+>/g, '').trim();
    } else if (/^license text$/i.test(key)) {
      cur.fields.licenseText = extractBacktickPath(value) || extractMarkdownLink(value);
    } else if (/^license$/i.test(key)) {
      cur.fields.license = stripMarkdown(value);
    } else if (/^creator/i.test(key)) {
      cur.fields.creator = stripMarkdown(value);
    } else if (/^copyright/i.test(key)) {
      cur.fields.copyright = stripMarkdown(value);
    } else if (/^required attribution/i.test(key)) {
      cur.fields.attribution = stripMarkdown(value);
    } else if (/^also bundled/i.test(key)) {
      cur.fields.bundledAt = stripMarkdown(value);
    } else if (/^exception/i.test(key)) {
      cur.fields.exception = stripMarkdown(value);
    }
  }
  return sections;
}

const noticeSections = parseNotices(noticesMd);
const noticesByUrl = new Map();
for (const section of noticeSections) {
  if (section.fields.source) noticesByUrl.set(section.fields.source.replace(/\/+$/, '').toLowerCase(), section);
}
const noticesByTextPath = new Map();
for (const section of noticeSections) {
  if (section.fields.licenseText) noticesByTextPath.set(section.fields.licenseText, section);
}
const originalsSection = noticeSections.find((s) => /original work/i.test(s.title));
const originalSkillIds = new Set(originalsSection ? originalsSection.skills : []);

function parseThirdPartyRegistry(md) {
  const dirs = new Map();
  const derived = new Map();
  const reviews = new Map();
  let section = '';
  for (const line of md.split(/\r?\n/)) {
    const h = line.match(/^##\s+(.+)$/);
    if (h) {
      section = h[1].trim();
      continue;
    }
    if (!/^\|/.test(line)) continue;
    const cells = splitTableRow(line);
    if (/manual ownership/i.test(section)) {
      if (!cells[0] || /^resource$/i.test(cells[0]) || /^---/.test(cells[0])) continue;
      const ids = new Set();
      for (const m of cells[0].matchAll(/skills\/([a-z0-9-]+)/g)) ids.add(m[1]);
      const paren = cells[0].match(/\(([^)]+)\)/);
      if (paren) {
        for (const part of paren[1].split(',')) {
          const id = part.trim().replace(/`/g, '');
          if (lockSkills[id]) ids.add(id);
        }
      }
      for (const id of ids) {
        if (!reviews.has(id)) reviews.set(id, []);
        reviews.get(id).push(stripMarkdown(cells[1] || 'Ownership needs confirmation.'));
      }
      continue;
    }
    const m = cells[0] && cells[0].match(/`skills\/([a-z0-9-]+)\//);
    if (!m) continue;
    const id = m[1];
    const isDerived = /derived/i.test(section);
    const record = {
      upstream: stripMarkdown(cells[1] || ''),
      license: stripMarkdown(cells[2] || ''),
      reference: isDerived ? '' : stripMarkdown(cells[3] || ''),
      textPath: extractBacktickPath(isDerived ? cells[3] || cells[4] || '' : cells[4] || ''),
    };
    if (isDerived) derived.set(id, record);
    else dirs.set(id, record);
  }
  return { dirs, derived, reviews };
}

const thirdPartyRegistry = parseThirdPartyRegistry(thirdPartyMd);

function libraryIdForSource(source) {
  if (source === 'manavportfolio/rull-book') return 'mp-design-rule-book';
  return slugify(source.replace('/', ' '));
}

function displayNameForSource(source) {
  if (source === 'manavportfolio/rull-book') return 'MP Design Rule Book';
  const url = 'https://github.com/' + source;
  const section = noticesByUrl.get(url.toLowerCase());
  if (section) return section.title;
  return humanize(source.split('/').pop());
}

function sourceUrlFor(source) {
  if (source === 'manavportfolio/rull-book') return OWNER.repo;
  if (!source || source === 'unknown') return null;
  if (/^https?:/.test(source)) return source;
  return 'https://github.com/' + source;
}

function shortLicense(name) {
  const raw = String(name || 'Unspecified');
  if (/all rights reserved|©/i.test(raw)) return 'ManavPortfolio Proprietary';
  return raw
    .replace(/\s+License Condition.*$/i, '')
    .replace(/\s+License$/i, '')
    .replace(/\s+1\.0\.0$/i, '')
    .trim();
}

function licenseTextFor(name) {
  const n = String(name || '').toLowerCase();
  if (n.includes('proprietary') || n.includes('all rights reserved')) return 'LICENSES/MANAVPORTFOLIO-PROPRIETARY.md';
  if (n.includes('cc by-nc-nd')) return 'LICENSES/CC-BY-NC-ND-4.0.txt';
  if (n.includes('cc by-nc')) return 'LICENSES/CC-BY-NC-4.0.txt';
  if (n.includes('polyform')) return 'LICENSES/POLYFORM-NONCOMMERCIAL-1.0.0.txt';
  return '';
}

/* ------------------------------------------------------------------------- */
/* Skill inventories + base metadata                                         */
/* ------------------------------------------------------------------------- */

const skillRecords = new Map();

for (const id of skillIds) {
  const entry = lockSkills[id];
  const dirAbs = path.join(ROOT, 'skills', id);
  const files = walkFiles(dirAbs).map((abs) => makeFileEntry(abs, dirAbs));
  const skillMdAbs = path.join(dirAbs, 'SKILL.md');
  const rawSkillMd = fs.existsSync(skillMdAbs) ? fs.readFileSync(skillMdAbs, 'utf8') : '';
  const { data: fm, body } = parseFrontmatter(rawSkillMd);
  const firstH1 = body.match(/^\s*#\s+(.+)$/m);
  const docTitle = firstH1 ? stripMarkdown(firstH1[1]) : '';
  const title = stripMarkdown(fm.name || docTitle || id);
  const description = truncate(stripMarkdown(fm.description || firstParagraph(body)), 700);

  const source = entry.source || 'unknown';
  const sourceUrl = sourceUrlFor(source);
  const libraryId = libraryIdForSource(source);
  const libraryName = displayNameForSource(source);
  const notice = sourceUrl ? noticesByUrl.get(sourceUrl.replace(/\/+$/, '').toLowerCase()) : null;
  const thirdParty = thirdPartyRegistry.dirs.get(id) || null;
  const derived = thirdPartyRegistry.derived.get(id) || null;
  const upstreamRecord = thirdParty || derived;
  const upstreamNotice = notice || (upstreamRecord?.textPath ? noticesByTextPath.get(upstreamRecord.textPath) : null);
  const isMP = source === 'manavportfolio/rull-book';
  const isThirdParty = Boolean(thirdParty || derived) || !isMP;
  const reviewReasons = thirdPartyRegistry.reviews.get(id) || [];

  const declared = typeof fm.license === 'string' ? fm.license.trim() : '';
  let licenseKind = isMP ? 'first-party' : 'third-party';
  if (derived) licenseKind = 'derived';

  let governing = declared;
  let holder = '';
  let sourceLabel = libraryName;
  let textPath = '';
  let attribution = '';
  let upstream = null;

  if (isThirdParty) {
    governing = upstreamRecord?.license || upstreamNotice?.fields.license || declared || 'Upstream license';
    holder = derived
      ? 'David Haz (upstream React Bits) · Manav Tyagi (port)'
      : upstreamNotice?.fields.copyright ||
        upstreamNotice?.fields.creator ||
        upstreamRecord?.upstream ||
        'Upstream copyright holder';
    textPath = upstreamRecord?.textPath || upstreamNotice?.fields.licenseText || licenseTextFor(governing);
    attribution =
      upstreamNotice?.fields.attribution || 'Retain the upstream copyright and permission notice.';
    upstream = {
      project: upstreamRecord?.upstream || upstreamNotice?.title || libraryName,
      creator: upstreamNotice?.fields.creator || upstreamRecord?.upstream || '',
      source: derived ? 'https://github.com/DavidHDev/react-bits' : sourceUrl,
      license: governing,
      copyright: upstreamNotice?.fields.copyright || '',
      textPath,
      attribution,
      reference: upstreamRecord?.reference || '',
    };
  } else {
    governing = declared || 'CC BY-NC 4.0';
    if (/all rights reserved|©/i.test(governing)) governing = 'ManavPortfolio Proprietary License';
    holder = 'Manav Tyagi · ManavPortfolio.in';
    textPath = licenseTextFor(declared || governing);
    attribution = 'Manav Tyagi - Manav-Design-Rull-Book - https://manavportfolio.in';
    if (!declared) {
      // Repository default for original AI agent skills and prompts.
      governing = 'CC BY-NC 4.0';
    }
  }

  const mpText = 'LICENSES/MANAVPORTFOLIO-PROPRIETARY.md';
  const mpNote = derived
    ? 'The Manav-written documentation and port around this skill belong to Manav Portfolio; the derived code keeps the React Bits upstream terms.'
    : isThirdParty
      ? 'Manav Portfolio terms cover the book structure and curation around this skill. They do not relicense the third-party skill.'
      : '';

  skillRecords.set(id, {
    id,
    name: id,
    title,
    docTitle,
    description,
    summary: truncate(description, 190),
    libraryId,
    libraryName,
    source: {
      repo: source,
      url: sourceUrl,
      type: entry.sourceType || 'unknown',
      commit: entry.commit || null,
      path: entry.skillPath || `skills/${id}/SKILL.md`,
      installMode: entry.installMode || 'copy',
    },
    author: derived
      ? 'Manav Tyagi (port) · David Haz (upstream)'
      : isThirdParty
        ? upstreamNotice?.fields.creator || upstreamRecord?.upstream || 'Upstream contributor'
        : fm.author || 'Manav Tyagi',
    maintainer: derived
      ? 'ManavPortfolio.in'
      : fm.maintainer || (isThirdParty ? upstream?.creator || '' : 'ManavPortfolio.in'),
    meta: {
      version: fm.metadata?.version || fm.version || null,
      category: fm.metadata?.category || null,
      website: fm.website || null,
      contact: fm.contact || null,
      argumentHint: fm['argument-hint'] || null,
      userInvocable: fm['user-invocable'] === true,
    },
    license: {
      kind: licenseKind,
      name: governing,
      short: shortLicense(governing),
      holder,
      source: sourceUrl,
      sourceLabel,
      declared: declared || null,
      defaulted: !declared && !isThirdParty,
      attribution,
      textPath,
      textResourceId: textPath ? `license:${textPath}` : '',
      upstream,
      mp: isThirdParty
        ? { name: 'ManavPortfolio Proprietary License', textPath: mpText, textResourceId: `license:${mpText}`, note: mpNote }
        : null,
      reviewRequired: reviewReasons.length > 0,
      reviewReason: reviewReasons.join(' '),
    },
    files,
    counts: {
      files: files.length,
      references: files.filter((f) => f.path.startsWith('references/')).length,
      scripts: files.filter((f) => /\.(js|mjs|cjs|ts|py|sh)$/i.test(f.path)).length,
      agents: files.filter((f) => f.path.startsWith('agents/')).length,
      assets: files.filter((f) => f.path.startsWith('assets/')).length,
      media: files.filter((f) => IMAGE_EXT.has(f.ext) || FONT_EXT.has(f.ext)).length,
      markdown: files.filter((f) => f.ext === 'md').length,
      text: files.filter((f) => f.text).length,
    },
    bytes: files.reduce((n, f) => n + f.size, 0),
    textBytes: files.filter((f) => f.text).reduce((n, f) => n + f.size, 0),
    docTitle: docTitle,
    rawSkillMd,
    body,
    frontmatter: fm,
    reviewReasons,
  });
}

/* ------------------------------------------------------------------------- */
/* Book resources                                                            */
/* ------------------------------------------------------------------------- */

const resourceDefs = [];

function pushResource(def) {
  resourceDefs.push(def);
}

function fileHeadings(text, limit = 60) {
  const out = [];
  for (const line of String(text || '').split(/\r?\n/)) {
    const m = line.match(/^(#{1,4})\s+(.+)$/);
    if (m) out.push({ depth: m[1].length, text: stripMarkdown(m[2]) });
    if (out.length >= limit) break;
  }
  return out;
}

const ROOT_DOCS = [
  'README.md',
  'AGENTS.md',
  'BOOK-STATE.json',
  'skills-lock.json',
  'index.html',
];
const DOC_FILES = [
  ...ROOT_DOCS,
  ...walkFiles(path.join(ROOT, 'docs')).map(relFromRoot),
];

const ROOT_FILE_NOTES = {
  'README.md': 'Repository overview, structure and update workflow.',
  'AGENTS.md': 'Mandatory repository rules, including license and IP compliance.',
  'BOOK-STATE.json': 'Machine-readable snapshot of the last book generation.',
  'skills-lock.json': 'Skill provenance lock: source, commit, path and install mode.',
  'index.html': 'Three-column Skill Library entry page.',
};

for (const rel of DOC_FILES) {
  if (!exists(rel)) continue;
  const abs = path.join(ROOT, rel);
  const stat = fs.statSync(abs);
  if (!stat.isFile()) continue;
  const ext = (path.extname(rel).slice(1) || '').toLowerCase();
  const textFile = isTextFile(abs, ext);
  const raw = textFile ? fs.readFileSync(abs, 'utf8') : '';
  const firstHeading = raw.match(/^#\s+(.+)$/m);
  const title = firstHeading ? stripMarkdown(firstHeading[1]) : path.basename(rel);
  const description = ROOT_FILE_NOTES[rel] || firstParagraph(raw) || `${humanize(ext || 'file')} resource · ${rel}`;
  const include = textFile && stat.size <= MAX_RESOURCE_CONTENT;
  pushResource({
    id: `doc:${rel}`,
    group: 'documentation',
    subgroup: rel.startsWith('docs/') ? 'Book chapters' : 'Repository',
    title,
    path: rel,
    size: stat.size,
    ext,
    kind: ext === 'md' ? 'markdown' : ext === 'json' ? 'json' : ext === 'html' ? 'html' : 'text',
    description: truncate(description, 220),
    content: include ? raw : null,
    contentNote: include
      ? null
      : `Large generated file (${Math.round(stat.size / 1024)} KB) · open it in the repository.`,
    headings: textFile ? fileHeadings(raw) : [],
    linkPath: `./${rel}`,
    baseDir: path.dirname(rel) === '.' ? '' : path.dirname(rel),
  });
}

// Templates: each starter folder is a resource with its tree, README and text files.
for (const name of fs.readdirSync(path.join(ROOT, 'templates'))) {
  const dirAbs = path.join(ROOT, 'templates', name);
  if (!fs.statSync(dirAbs).isDirectory()) continue;
  const filesAbs = walkFiles(dirAbs).filter((f) => path.basename(f) !== '.gitkeep');
  const files = filesAbs.map((abs) => makeFileEntry(abs, dirAbs));
  const readmeAbs = filesAbs.find((f) => /README\.md$/i.test(f));
  const readme = readmeAbs ? fs.readFileSync(readmeAbs, 'utf8') : '';
  const heading = readme.match(/^#\s+(.+)$/m);
  const title = heading ? stripMarkdown(heading[1]) : humanize(name);
  const description = firstParagraph(readme) || `Starter folder format for ${humanize(name)} projects.`;
  const contents = {};
  for (const f of files) {
    if (!f.text) continue;
    const abs = path.join(dirAbs, f.path);
    const raw = fs.readFileSync(abs, 'utf8');
    if (raw.length <= 60_000) contents[f.path] = { content: raw, language: f.lang };
  }
  pushResource({
    id: `template:${name}`,
    group: 'templates',
    subgroup: 'Folder formats',
    title,
    path: `templates/${name}`,
    size: files.reduce((n, f) => n + f.size, 0),
    ext: '',
    kind: 'template',
    description: truncate(description, 220),
    content: readme || null,
    contentNote: readme ? null : 'No README in this template.',
    headings: fileHeadings(readme),
    files,
    fileContents: contents,
    linkPath: `./templates/${name}`,
    baseDir: `templates/${name}`,
  });
}

// Licensing resources: primary license texts, notices and every stored third-party text.
const LICENSE_PATHS = [
  'LICENSE',
  'LICENSES.md',
  'NOTICE',
  'THIRD-PARTY-LICENSES.md',
  'THIRD-PARTY-NOTICES.md',
  'CODEOWNERS',
  ...walkFiles(path.join(ROOT, 'LICENSES')).map(relFromRoot),
];
for (const rel of [...new Set(LICENSE_PATHS)]) {
  if (!exists(rel)) continue;
  const abs = path.join(ROOT, rel);
  const stat = fs.statSync(abs);
  if (!stat.isFile()) continue;
  const ext = (path.extname(rel).slice(1) || '').toLowerCase();
  const textFile = isTextFile(abs, ext);
  const raw = textFile ? fs.readFileSync(abs, 'utf8') : '';
  const thirdParty = rel.startsWith('LICENSES/third-party/');
  const firstHeading = raw.match(/^#\s+(.+)$/m);
  const title = firstHeading ? stripMarkdown(firstHeading[1]) : path.basename(rel);
  const description =
    firstParagraph(raw) ||
    (thirdParty ? 'Stored upstream license text.' : 'Manav Portfolio licensing record.');
  pushResource({
    id: `license:${rel}`,
    group: 'licensing',
    subgroup: thirdParty ? 'Third-party license texts' : 'Manav Portfolio licenses & notices',
    title,
    path: rel,
    size: stat.size,
    ext,
    kind: ext === 'md' ? 'markdown' : 'license',
    description: truncate(description, 220),
    content: textFile ? raw : null,
    contentNote: textFile ? null : 'Binary license file.',
    headings: textFile ? fileHeadings(raw) : [],
    linkPath: `./${rel}`,
    baseDir: path.dirname(rel) === '.' ? '' : path.dirname(rel),
    licensePath: rel,
  });
}

// Scripts.
for (const abs of walkFiles(path.join(ROOT, 'scripts'))) {
  const rel = relFromRoot(abs);
  const stat = fs.statSync(abs);
  const ext = (path.extname(rel).slice(1) || '').toLowerCase();
  const raw = fs.readFileSync(abs, 'utf8');
  pushResource({
    id: `script:${rel}`,
    group: 'scripts',
    subgroup: 'Repository tooling',
    title: path.basename(rel),
    path: rel,
    size: stat.size,
    ext,
    kind: 'script',
    description: firstParagraph(raw) || `Repository script · ${rel}`,
    content: raw,
    contentNote: null,
    headings: [],
    linkPath: `./${rel}`,
    baseDir: 'scripts',
  });
}

// Assets: directory-level resources, honest about empty folders.
for (const name of fs.readdirSync(path.join(ROOT, 'assets'))) {
  const dirAbs = path.join(ROOT, 'assets', name);
  if (!fs.statSync(dirAbs).isDirectory()) continue;
  const filesAbs = walkFiles(dirAbs).filter((f) => path.basename(f) !== '.gitkeep');
  const files = filesAbs.map((abs) => makeFileEntry(abs, dirAbs));
  const real = files;
  pushResource({
    id: `asset:${name}`,
    group: 'assets',
    subgroup: 'Skill artwork',
    title: humanize(name),
    path: `assets/${name}`,
    size: files.reduce((n, f) => n + f.size, 0),
    ext: '',
    kind: 'asset-directory',
    description: real.length
      ? `${real.length} artwork file${real.length === 1 ? '' : 's'} available.`
      : 'No artwork files are present in this folder yet.',
    content: null,
    contentNote: real.length ? null : 'Empty folder (only .gitkeep).',
    headings: [],
    files,
    fileContents: {},
    linkPath: `./assets/${name}`,
    baseDir: `assets/${name}`,
    empty: real.length === 0,
  });
}

const resourceByPath = new Map();
for (const r of resourceDefs) if (r.path && !resourceByPath.has(r.path)) resourceByPath.set(r.path, r.id);

function repoResolver(baseDir = '') {
  return (href) => {
    const raw = String(href || '');
    if (/^(https?:|mailto:|tel:|data:)/i.test(raw)) return { href: raw, external: /^https?:/i.test(raw) };
    if (raw.startsWith('#')) return { href: raw, external: false };
    const [filePart, hash] = raw.split('#');
    let clean = filePart;
    try {
      clean = decodeURIComponent(filePart);
    } catch {
      /* keep raw */
    }
    if (!clean) return { href: raw, external: false };
    const target = toPosix(path.normalize(path.join(baseDir, clean))).replace(/^\.\//, '');
    if (target.startsWith('..')) return { href: raw, external: false };
    if (resourceByPath.has(target)) {
      return { href: `#/resource/${encodeURIComponent(resourceByPath.get(target))}`, external: false };
    }
    if (exists(target)) {
      const suffix = hash ? `#${hash}` : '';
      return { href: `./${encodePath(target)}${suffix}`, external: false };
    }
    return { href: raw, external: false };
  };
}

function stripLeadingTitle(markdown, title) {
  const m = String(markdown || '').match(/^\s*#\s+(.+)(?:\r?\n|$)/);
  if (m && stripMarkdown(m[1]).toLowerCase() === String(title || '').toLowerCase()) {
    return String(markdown).slice(m[0].length);
  }
  return markdown;
}

// Render resource markdown now that the resource index exists.
for (const r of resourceDefs) {
  if (r.content && r.kind === 'markdown') {
    const headings = [];
    const rendered = mdToHtml(stripLeadingTitle(r.content, r.title), {
      resolveLink: repoResolver(r.baseDir || ''),
      resolveImage: (src) => {
        if (/^https?:/i.test(src)) return { src, external: true };
        const target = toPosix(path.normalize(path.join(r.baseDir || '', src)));
        return { src: exists(target) ? `./${encodePath(target)}` : src, external: false };
      },
      headings,
    });
    r.html = rendered.html;
    if (!r.headings.length) r.headings = headings.map((h) => ({ depth: h.depth, text: h.text }));
  } else if (r.content && r.kind === 'template' && r.content.trim()) {
    const rendered = mdToHtml(stripLeadingTitle(r.content, r.title), { resolveLink: repoResolver(r.baseDir || '') });
    r.html = rendered.html;
  }
}

/* ------------------------------------------------------------------------- */
/* Render each skill: doc HTML + lazy file chunk                              */
/* ------------------------------------------------------------------------- */

fs.rmSync(SKILL_DATA_DIR, { recursive: true, force: true });
fs.mkdirSync(SKILL_DATA_DIR, { recursive: true });

function skillFileResolver(skill) {
  const fileSet = new Set(skill.files.map((f) => f.path));
  const dirAbs = path.join(ROOT, 'skills', skill.id);
  return (href) => {
    const raw = String(href || '');
    if (/^(https?:|mailto:|tel:|data:)/i.test(raw)) return { href: raw, external: /^https?:/i.test(raw) };
    if (raw.startsWith('#')) return { href: raw, external: false };
    const [filePart, hash] = raw.split('#');
    let clean = filePart;
    try {
      clean = decodeURIComponent(filePart);
    } catch {
      /* keep */
    }
    if (!clean) return { href: raw, external: false };
    const targetRel = toPosix(path.normalize(path.join('skills', skill.id, clean)));
    // another skill?
    const other = targetRel.match(/^skills\/([^/]+)\/(.*)$/);
    if (other && skillRecords.has(other[1]) && other[1] !== skill.id) {
      const otherId = other[1];
      const rest = other[2];
      if (rest === 'SKILL.md' || rest === '') return { href: `#/skill/${encodeURIComponent(otherId)}`, external: false };
      return { href: `#/file/${encodeURIComponent(otherId)}/${encodePath(rest)}`, external: false };
    }
    const localRel = clean.replace(/^\.\//, '');
    if (fileSet.has(localRel)) {
      return { href: `#/file/${encodeURIComponent(skill.id)}/${encodePath(localRel)}`, external: false };
    }
    if (resourceByPath.has(targetRel)) {
      return { href: `#/resource/${encodeURIComponent(resourceByPath.get(targetRel))}`, external: false };
    }
    if (exists(targetRel)) {
      return { href: `./${encodePath(targetRel)}${hash ? `#${hash}` : ''}`, external: false };
    }
    if (fs.existsSync(path.join(dirAbs, localRel))) {
      return { href: `./skills/${encodeURIComponent(skill.id)}/${encodePath(localRel)}`, external: false };
    }
    return { href: raw, external: false };
  };
}

const skillChunks = new Map();

for (const skill of skillRecords.values()) {
  const dirAbs = path.join(ROOT, 'skills', skill.id);
  const resolver = skillFileResolver(skill);
  const headings = [];
  let body = skill.body;
  if (skill.docTitle) {
    body = body.replace(/^\s*#\s+.*(?:\r?\n|$)/, '');
  }
  const rendered = mdToHtml(body, {
    resolveLink: resolver,
    resolveImage: (src) => {
      if (/^https?:/i.test(src)) return { src, external: true };
      const target = toPosix(path.normalize(path.join('skills', skill.id, src)));
      return { src: exists(target) ? `./${encodePath(target)}` : src, external: false };
    },
    headings,
  });
  skill.headings = headings.map((h) => ({ depth: h.depth, text: h.text, id: h.id }));
  const examples = extractExamples(body);
  skill.exampleCount = examples.length;

  const fileContents = {};
  for (const f of skill.files) {
    const abs = path.join(dirAbs, f.path);
    if (!f.text) continue;
    const raw = fs.readFileSync(abs);
    const clipped = raw.subarray(0, MAX_FILE_PREVIEW).toString('utf8');
    fileContents[f.path] = {
      content: clipped,
      language: f.lang,
      bytes: raw.length,
      truncated: raw.length > MAX_FILE_PREVIEW,
    };
  }

  const chunk = {
    id: skill.id,
    docHtml: rendered.html,
    examples,
    files: fileContents,
  };
  skillChunks.set(skill.id, chunk);
  const payload = JSON.stringify(chunk)
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
  fs.writeFileSync(
    path.join(SKILL_DATA_DIR, `${skill.id}.js`),
    `/* ${String(`${skill.title} (${skill.id}) · Source: ${skill.source.repo} · License: ${skill.license.name} · Copyright: ${skill.license.holder} · Attribution: ${skill.license.attribution}`).replace(/\*\//g, '* /')} */\n` +
      `window.MP_SKILLS = window.MP_SKILLS || {};\nwindow.MP_SKILLS[${JSON.stringify(skill.id)}] = ${payload};\n`,
  );
}

/* ------------------------------------------------------------------------- */
/* Related skills, tags, dependencies                                        */
/* ------------------------------------------------------------------------- */

const skillList = [...skillRecords.values()];

for (const skill of skillList) {
  const words = significantWords(`${skill.title} ${skill.description}`);
  const prefix = skill.id.split('-')[0];
  const scored = [];
  for (const other of skillList) {
    if (other.id === skill.id) continue;
    let score = 0;
    if (other.libraryId === skill.libraryId) score += 6;
    if (skill.license.textPath && other.license.textPath === skill.license.textPath) score += 4;
    if (other.id.split('-')[0] === prefix) score += 2;
    if (skill.meta.category && other.meta.category === skill.meta.category) score += 2;
    const otherWords = significantWords(`${other.title} ${other.description}`);
    let shared = 0;
    for (const w of words) if (otherWords.has(w)) shared++;
    score += Math.min(shared, 3);
    if (score > 0) scored.push({ id: other.id, score, shared });
  }
  scored.sort((a, b) => b.score - a.score || b.shared - a.shared || a.id.localeCompare(b.id));
  skill.related = scored.slice(0, 6).map((s) => s.id);
  skill.tags = [
    skill.libraryName,
    skill.license.short,
    skill.license.kind === 'third-party' ? 'External' : skill.license.kind === 'derived' ? 'Derived' : 'First-party',
    skill.counts.references ? 'References' : '',
    skill.counts.scripts ? 'Scripts' : '',
    skill.counts.agents ? 'Agents' : '',
    skill.counts.assets || skill.counts.media ? 'Assets' : '',
    skill.license.reviewRequired ? 'License review' : '',
    skill.meta.category ? humanize(skill.meta.category) : '',
  ].filter(Boolean);
}

/* ------------------------------------------------------------------------- */
/* Libraries                                                                 */
/* ------------------------------------------------------------------------- */

const libraries = [];
for (const [source, ids] of sourceGroups) {
  const skills = ids.map((id) => skillRecords.get(id)).filter(Boolean);
  if (!skills.length) continue;
  const libraryId = libraryIdForSource(source);
  const name = displayNameForSource(source);
  const url = sourceUrlFor(source);
  const notice = url ? noticesByUrl.get(url.replace(/\/+$/, '').toLowerCase()) : null;
  const isMP = source === 'manavportfolio/rull-book';
  const licenseNames = [...new Set(skills.map((s) => s.license.name).filter(Boolean))];
  const creators = [...new Set(skills.map((s) => s.author).filter(Boolean))];
  const fileCount = skills.reduce((n, s) => n + s.counts.files, 0);
  const refCount = skills.reduce((n, s) => n + s.counts.references, 0);
  const scriptCount = skills.reduce((n, s) => n + s.counts.scripts, 0);
  const reviewCount = skills.filter((s) => s.license.reviewRequired).length;
  const description = isMP
    ? `The canonical first-party registry maintained in this book: ${skills.length} skills, ${fileCount} files. Skills are edited here first and synced into every project with scripts/sync-skills.mjs.`
    : `${name} is an upstream skill library mirrored in this book: ${skills.length} skill${skills.length === 1 ? '' : 's'}, ${fileCount} files. Upstream license and attribution are preserved per skill.`;
  libraries.push({
    id: libraryId,
    name,
    source,
    sourceUrl: url,
    kind: isMP ? 'first-party' : 'external',
    creator: isMP ? 'Manav Tyagi · ManavPortfolio.in' : notice?.fields.creator || creators[0] || 'Upstream contributor',
    licenseNames,
    licenseShort: [...new Set(licenseNames.map(shortLicense))],
    licenseTextPaths: [...new Set(skills.map((s) => s.license.textPath).filter(Boolean))],
    description,
    skillIds: skills.map((s) => s.id).sort(),
    counts: {
      skills: skills.length,
      files: fileCount,
      references: refCount,
      scripts: scriptCount,
      reviewRequired: reviewCount,
    },
    textPath: notice?.fields.licenseText || '',
    attribution: notice?.fields.attribution || '',
  });
}
libraries.sort((a, b) => {
  if (a.kind !== b.kind) return a.kind === 'first-party' ? -1 : 1;
  return a.name.localeCompare(b.name);
});

const libraryById = new Map(libraries.map((l) => [l.id, l]));
for (const skill of skillList) skill.library = libraryById.get(skill.libraryId) || null;

/* ------------------------------------------------------------------------- */
/* Final metadata                                                            */
/* ------------------------------------------------------------------------- */

const allFiles = skillList.flatMap((s) => s.files);
const countByKind = (kind) => allFiles.filter((f) => f.kind === kind).length;
const meta = {
  generatedAt: GENERATED_AT,
  generatedDate: GENERATED_AT.slice(0, 10),
  title: 'MP Design Rule Book · Skill Library',
  subtitle: 'A searchable, hierarchical index of every skill, library, license and resource in the registry.',
  owner: OWNER,
  counts: {
    skills: skillList.length,
    libraries: libraries.length,
    externalLibraries: libraries.filter((l) => l.kind === 'external').length,
    firstPartySkills: skillList.filter((s) => s.libraryId === 'mp-design-rule-book').length,
    thirdPartySkills: skillList.filter((s) => s.libraryId !== 'mp-design-rule-book').length,
    derivedSkills: skillList.filter((s) => s.license.kind === 'derived').length,
    files: allFiles.length,
    references: countByKind('reference'),
    scripts: skillList.reduce((n, s) => n + s.counts.scripts, 0),
    agents: countByKind('agent'),
    media: allFiles.filter((f) => IMAGE_EXT.has(f.ext) || FONT_EXT.has(f.ext)).length,
    markdown: allFiles.filter((f) => f.ext === 'md').length,
    reviewRequired: skillList.filter((s) => s.license.reviewRequired).length,
    resources: resourceDefs.length,
    projects: projectRegistry.length,
    upstreamLicenses: new Set(skillList.filter((s) => s.license.kind !== 'first-party').map((s) => s.license.short)).size,
  },
  sources: [...sourceGroups.entries()].map(([source, ids]) => ({
    source,
    count: ids.length,
    libraryId: libraryIdForSource(source),
  })),
};

const resourceGroups = {};
for (const r of resourceDefs) {
  if (!resourceGroups[r.group]) resourceGroups[r.group] = { id: r.group, count: 0, items: [] };
  resourceGroups[r.group].count++;
  resourceGroups[r.group].items.push(r.id);
}

const publicSkill = (s) => ({
  id: s.id,
  name: s.name,
  title: s.title,
  docTitle: s.docTitle,
  description: s.description,
  summary: s.summary,
  libraryId: s.libraryId,
  libraryName: s.libraryName,
  source: s.source,
  author: s.author,
  maintainer: s.maintainer,
  meta: s.meta,
  license: s.license,
  counts: s.counts,
  bytes: s.bytes,
  textBytes: s.textBytes,
  files: s.files,
  headings: s.headings || [],
  exampleCount: s.exampleCount || 0,
  related: s.related || [],
  tags: s.tags || [],
});

const libraryData = {
  meta,
  skills: skillList.map(publicSkill),
  libraries,
  resources: resourceDefs,
  resourceGroups,
  projects: projectRegistry,
  licenseRegistry: {
    primary: resourceDefs
      .filter((r) => r.group === 'licensing' && r.subgroup === 'Manav Portfolio licenses & notices')
      .map((r) => ({ id: r.id, title: r.title, path: r.path, description: r.description })),
    thirdParty: resourceDefs
      .filter((r) => r.group === 'licensing' && r.subgroup === 'Third-party license texts')
      .map((r) => ({ id: r.id, title: r.title, path: r.path, description: r.description })),
  },
  noticeSections: noticeSections
    .filter((s) => s.fields.source || s.fields.license)
    .map((s) => ({
      title: s.title,
      source: s.fields.source || '',
      creator: s.fields.creator || '',
      license: s.fields.license || '',
      copyright: s.fields.copyright || '',
      attribution: s.fields.attribution || '',
      textPath: s.fields.licenseText || '',
      skillIds: s.skills.filter((id) => lockSkills[id]),
      exception: s.fields.exception || '',
    })),
};

const payload = JSON.stringify(libraryData)
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');
fs.writeFileSync(
  path.join(DATA_DIR, 'library.js'),
  `/* MP Design Rule Book · Skill Library data · Generated ${GENERATED_AT} · Mixed licenses: see LICENSES.md, THIRD-PARTY-NOTICES.md and THIRD-PARTY-LICENSES.md. Third-party material keeps its upstream terms. */\nwindow.MP_LIBRARY = ${payload};\n`,
);

const bytes = fs.statSync(path.join(DATA_DIR, 'library.js')).size;
console.log(`Built library data: ${skillList.length} skills, ${libraries.length} libraries, ${resourceDefs.length} resources.`);
console.log(`  library/data/library.js  ${(bytes / 1024).toFixed(1)} KB`);
console.log(`  library/data/skills/*.js ${skillChunks.size} lazy chunks`);
