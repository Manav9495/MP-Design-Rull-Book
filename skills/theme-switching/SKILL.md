---
name: Theme Switching
description: Build a dark/light theme toggle that is a joy to use: token-based themes, no-flash first paint, system preference, persisted choice, and an animated circular reveal with the View Transitions API. Use when adding a theme switch, when a toggle causes a white flash, or when the theme change itself should be a designed moment.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Theme Switching

A theme toggle is a small component with three hard parts: no flash on load,
a real color system, and a transition that doesn't look like a bug.

## When to use

- Adding dark/light support to a site or app.
- The existing toggle flashes white or loses the choice on reload.
- You want the switch itself to feel designed (circular reveal, cross-fade).

## 1 · Tokens, not colors

```css
:root {
  --bg: #050505;
  --surface: rgba(255,255,255,.04);
  --text: #f4f1ec;
  --muted: #b0aa9f;
  --line: rgba(255,255,255,.10);
  --accent: #ff5757;
  color-scheme: dark;
}
:root[data-theme="light"] {
  --bg: #fbf9f6;
  --surface: rgba(10,10,10,.04);
  --text: #171512;
  --muted: #6b665e;
  --line: rgba(10,10,10,.12);
  color-scheme: light;
}
body { background: var(--bg); color: var(--text); }
```

Every component reads variables. If a color is hard-coded anywhere, the theme
is broken there.

## 2 · No flash on first paint

Put a tiny inline script in `<head>`, before any stylesheet that paints:

```html
<script>
  (function () {
    var saved = localStorage.getItem('theme');
    var system = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.documentElement.dataset.theme = saved || system;
  })();
</script>
```

```css
html { background: var(--bg); }
```

The background must be set on `html` (or be the first painted element) or you
still get a flash.

## 3 · The toggle

```html
<button class="theme-toggle" type="button" aria-label="Switch theme" aria-pressed="false">
  <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true">...</svg>
  <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true">...</svg>
</button>
```

```js
const root = document.documentElement;
const btn = document.querySelector('.theme-toggle');
btn.setAttribute('aria-pressed', root.dataset.theme === 'light');

btn.addEventListener('click', (e) => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  const apply = () => {
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
    btn.setAttribute('aria-pressed', next === 'light');
  };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply();
    return;
  }
  const r = btn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(apply);
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' }
    );
  });
});
```

```css
::view-transition-old(root),
::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
```

## Alternative: cross-fade without View Transitions

```css
body, .card, .panel { transition: background-color .3s ease, color .3s ease, border-color .3s ease; }
```

Works everywhere, but a full-page color transition can look muddy; the circular
reveal is crisper because it wipes instead of interpolating.

## Icon swap

```css
.theme-toggle svg { transition: transform .4s cubic-bezier(.22,1,.36,1), opacity .25s; }
:root[data-theme="light"] .icon-moon { transform: rotate(-90deg) scale(.4); opacity: 0; }
:root[data-theme="dark"] .icon-sun { transform: rotate(90deg) scale(.4); opacity: 0; }
```

## Rules

- Persist the choice; default to the system preference, not to dark.
- Listen for system changes only when the user hasn't chosen.
- Images and illustrations need light variants or a neutral treatment.
- Test contrast in both themes; a toggle that breaks AA is not done.
- Reduced motion: instant swap, no circular reveal.
- Avoid `data-theme` on `<body>` - `<html>` avoids a repaint flash.

## Sources

From @codemure.official (making theme switching more interesting).
