---
name: Loading Animations
description: Design and build loaders worth waiting for: CSS 3D card-deck fans, ring carousels, deal-and-flip sequences and loader-to-hero handoffs. Use when a page needs a branded loading state, when a spinner feels cheap, or when building a hero that unfolds out of a preloader with plain CSS 3D and React.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Loading Animations

A loader is a promise: something good is coming. It should be short, branded,
and end with a handoff - never a spinner that disappears into a different layout.

## When to use

- A site has heavy media and needs a branded preloader.
- A hero deserves an entrance sequence (cards dealt, camera drops in).
- A route change needs feedback that isn't a spinner.

## Rules first

- Only show a loader if loading takes **more than ~300ms**.
- Keep it under **2 seconds**; if the content isn't ready, show a skeleton
  instead of holding the page hostage.
- Never block the document: render real content as soon as it is available.
- `prefers-reduced-motion`: skip the sequence and show the final hero.

## Pattern: card-deck fan

A deck flies up from below, every card flips face up into a fan, then lifts into
a turning wheel. All plain CSS 3D:

```html
<div class="deck" aria-hidden="true">
  <span class="card"></span>
  <span class="card"></span>
  <span class="card"></span>
  <span class="card"></span>
  <span class="card"></span>
</div>
```

```css
.deck {
  position: relative; width: 220px; height: 150px;
  perspective: 900px; transform-style: preserve-3d;
}
.card {
  position: absolute; inset: 0; margin: auto; width: 64px; height: 92px;
  border-radius: 8px; background: linear-gradient(160deg, #1a1a22, #0c0c10);
  border: 1px solid rgba(255,255,255,.16);
  box-shadow: 0 16px 30px -18px #000;
  animation: deal 2.4s cubic-bezier(.22,1,.36,1) infinite;
}
.card:nth-child(2) { animation-delay: .08s; }
.card:nth-child(3) { animation-delay: .16s; }
.card:nth-child(4) { animation-delay: .24s; }
.card:nth-child(5) { animation-delay: .32s; }
@keyframes deal {
  0%   { transform: translateY(110px) rotate(0deg) rotateY(0deg); opacity: 0; }
  30%  { transform: translateY(0) rotate(0deg) rotateY(0deg); opacity: 1; }
  60%  { transform: translateY(-8px) rotate(calc(var(--i, 0) * 12deg - 24deg)) rotateY(180deg); }
  100% { transform: translateY(-24px) rotate(calc(var(--i, 0) * 12deg - 24deg)) rotateY(360deg); opacity: 0; }
}
```

Set `--i` per card in the markup. The fan comes from the per-card rotation
offset; the flip from `rotateY`.

## Pattern: ring carousel

Cards dealt into a tiny tilted ring while loading, then the camera drops inside
and it opens into a 3D carousel.

```css
.ring {
  position: relative; width: 180px; height: 120px;
  transform-style: preserve-3d;
  transform: rotateX(-18deg) rotateY(0deg);
  animation: turn 6s linear infinite;
}
.ring .card {
  position: absolute; left: 50%; top: 50%;
  transform: translate(-50%, -50%) rotateY(calc(var(--i) * 72deg)) translateZ(90px);
}
@keyframes turn { to { transform: rotateX(-18deg) rotateY(360deg); } }
```

The "camera drops inside" handoff is a wrapper transform animated from
`translateZ(320px)` to `translateZ(0)` while the ring's radius expands.

## Loader-to-hero handoff

1. Loader covers the viewport with the brand mark.
2. When the hero assets are ready, animate the loader out with the same
   easing family as the hero entrance.
3. The hero's first element starts its entrance ~100ms before the loader
   finishes, so the two overlap and feel continuous.

```js
const done = Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
await Promise.race([done, new Promise((r) => setTimeout(r, 1800))]);
document.body.classList.add('ready'); // CSS runs the exit
```

## Accessibility

- `role="status" aria-live="polite"` with a visually hidden "Loading" label;
  remove it when done.
- Mark decorative cards `aria-hidden="true"`.
- Don't trap the user: the page must scroll/read once content exists.

## Sources

From @avi_vashishta29 (a card-deck fan and a 3D ring carousel loader, built
with plain CSS 3D and React - no Three.js or WebGL).
