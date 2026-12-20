---
name: Sliced Letters
license: © Manav Tyagi. All rights reserved.
description: Build the sliced-letter wordmark used by the manavportfolio.in preloader (each glyph rebuilt from stacked horizontal slices that slide in from alternating directions and disperse on exit). Use when a project wants that exact loader, a sliced/glitch text entrance, or the reusable window.initSlicedLetters(container, text, options) primitive.
---

# Sliced Letters

A vanilla text primitive: every character is rebuilt from N horizontal slices
(`clip-path` bands of the same glyph stacked in one grid cell). The bands slide
in from alternating sides with a per-letter and per-slice stagger, blur/skew into
place with a slight overshoot, then the word assembles into a crisp wordmark. On
exit the bands disperse centre-out with a vertical shutter split.

Live in this project:

- `js/preloader.js` — `initSlicedLetters()` and `window.initSlicedLetters()`.
- `css/common-css/common.css` — `.cs-sliced-letters`, `.cs-slice-letter`,
  `.cs-slice-band`, `@keyframes cs-slice-in` / `cs-slice-out`, plus the
  `--preloader-*` palette tokens in `:root` (background gradients, orb, track,
  bar gradient, progress head, dot, sheen, complete-state glow).
- `buildPreloaderHtml()` uses it for the global preloader wordmark
  `manavportfolio.in`.

## API

```js
window.initSlicedLetters(container, 'manavportfolio.in', {
  slices: 3,       // horizontal bands per glyph (clamped 2–6)
  stagger: 11,     // ms between letters
  sliceStagger: 7  // ms between bands of the same letter
});
```

Returns the array of letter elements (or `null`). The container gets
`.cs-sliced-letters` plus `--cs-slice-stagger` / `--cs-slice-band-stagger`.
Each letter also receives `--i` (index) and `--d` (distance from the wordmark
centre, drives the centre-out exit); each band gets `--b` (slice index), `--dir`
(alternating travel side) and `--vy` (vertical convergence: top slices come from
above, bottom from below).

## Markup & accessibility

```html
<div class="cs-preloader-wordmark" role="img" aria-label="manavportfolio.in"></div>
```

Give the container `role="img"` and the plain text as `aria-label`; every
generated band is `aria-hidden="true"`. Each letter is an `inline-grid` with all
bands in the same `grid-area`, so the reconstructed glyph keeps natural spacing.

## Preloader integration

- Markup: `.cs-preloader` → `.cs-preloader-ambient` + `.cs-preloader-content`
  (role line, `.cs-preloader-wordmark`, progress bar and meta).
- Color: every preloader color resolves from `--preloader-*` root tokens
  (`--preloader-bg-*`, `--preloader-glow-*`, `--preloader-orb-*`,
  `--preloader-bar-*`, `--preloader-head*`, `--preloader-dot*`,
  `--preloader-sheen`, `--preloader-percent`, `--preloader-complete*`); do not
  hardcode colors in the preloader rules.
- Motion layers: `.cs-preloader::before` edge vignette, breathing accent orb,
  role-line tracking settle, sliced wordmark, progress fill sheen + glowing
  head (`--cs-progress` set by JS), tabular percent.
- Lifecycle: `js/preloader.js` mounts the overlay, drives `#cs-preloader-fill`,
  `#cs-preloader-percent` and the bar's `--cs-progress`, then adds
  `.is-complete` for the 100% flash. After the beat it adds `.is-leaving`:
  `.cs-preloader.is-leaving .cs-slice-band` runs the centre-out dispersion
  (`cs-slice-out`, delay from `--d`) while the overlay fades out.
- Timing: minimum display ~1000ms, hard cap ~1650ms, 140ms completed-state beat,
  overlay removed 480ms after `.is-leaving`.
- Reduced motion: `preloader.js` skips the preloader entirely, and the CSS
  disables the slice and preloader animations under
  `prefers-reduced-motion: reduce`.

## Rules

- One letter element per glyph; never split a glyph across separate grid items.
- Clip each band in JS (`inset(top% 0 bottom% 0)`) instead of calc-heavy CSS.
- Keep it an entrance/exit effect: no more than 6 slices and no permanent loop.
- Use the preloader dot token (`--preloader-dot` / `--preloader-dot-glow`) for
  `.cs-slice-letter--dot`; keep the palette in `:root`, not in component rules.
- Keep the preloader DOM structure fixed (role line, wordmark, progress bar +
  meta); test it with `.is-complete` / `.is-leaving` states and paused
  animations rather than changing the markup.
