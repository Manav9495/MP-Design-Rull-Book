---
name: Premium Web Effects
description: Build the ten effects that make a site feel expensive - exploded product view, before/after hero, liquid distortion, particle portrait, dither explosion, magnetic type, spotlight reveal, gravity headline, infinite zoom and split-flap headline - plus scroll-driven shader effects. Use when a landing page needs a signature interaction, when choosing between CSS, canvas and WebGL, or when a "wow" effect must stay fast and accessible.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Premium Web Effects

Ten signature effects, grouped by the tech they actually need. Pick one per
page. The difference between premium and gimmick is restraint, timing and
whether the effect serves the content.

## The 10 effects

| Effect | Idea | Stack |
|---|---|---|
| Exploded view | Scroll breaks a product into labelled layers, then snaps back | CSS 3D or GSAP |
| Before / after hero | Drag a divider to wipe into a different hero | `clip-path` + pointer |
| Liquid distortion | Sections ripple and melt, then snap back to sharp | SVG filter or WebGL |
| Particle portrait | A photo becomes thousands of 3D points following the cursor | Canvas / Three.js |
| Dither explosion | Image bursts into dots and streaks of light on scroll | Canvas |
| Magnetic type | Letters push away from the cursor and spring back | CSS transforms + rAF |
| Spotlight reveal | Cursor is a flashlight showing a hidden version of the page | radial mask |
| Gravity headline | Letters fall, bounce and can be flicked around | Canvas or DOM physics |
| Infinite zoom | Every section hides the next one inside it | sticky + scale |
| Split-flap headline | Key words flip like an airport board | CSS 3D |

## How to build each

### Exploded view
Stack labelled layers in a `perspective` container, each layer at a different
`translateZ`. Map scroll progress to `translateZ * k` + `opacity` of labels.
Snap back by reversing progress after a threshold. Keep to 5-8 layers.

### Before / after hero
Two absolutely stacked versions of the hero. A draggable handle sets
`--split`, and the top layer uses `clip-path: inset(0 calc(100% - var(--split)) 0 0)`.
Support keyboard with a real `<input type="range">` visually hidden but focusable.

### Liquid distortion
Small areas: SVG `feTurbulence` + `feDisplacementMap` animated by a `<animate>`
or rAF-updated `baseFrequency`. Large areas: a WebGL plane with a noise shader.
Never apply SVG filters to a full page - they repaint everything.

### Particle portrait
Draw the image to an offscreen canvas, sample pixels on a grid, keep points
above a brightness threshold, then render them as dots (Canvas 2D is enough)
with a `lerp` toward the cursor. Cap at ~4-6k points.

### Dither explosion
Convert the image to a Bayer-dithered mask on canvas, then on scroll move each
dot outward with a per-dot velocity and fade. Precompute positions once.

### Magnetic type
```js
const letters = [...el.querySelectorAll('span')];
window.addEventListener('pointermove', (e) => {
  letters.forEach((l) => {
    const r = l.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy);
    const f = Math.max(0, 1 - d / 140);
    l.style.transform = `translate(${dx * f * 0.25}px, ${dy * f * 0.25}px)`;
  });
});
```
Reset with a transition and run the math in rAF, not directly in the listener.

### Spotlight reveal
A duplicate of the section, revealed with
`mask-image: radial-gradient(circle 140px at var(--x) var(--y), #000 60%, transparent 100%)`.
Update `--x/--y` from the pointer; disable on touch.

### Gravity headline
A tiny physics loop: each letter has `x, y, vy`; gravity adds to `vy`, floor
bounces with damping. Flick by giving letters velocity from pointer movement.
Stop the loop when everything rests.

### Infinite zoom
Sections are `position: sticky; top: 0`. Each next section scales from `.85`
to `1` while the previous scales up past `1.1` and fades. Driven by one scroll
progress value.

### Split-flap headline
Each letter is a tile with a top and bottom half; the outgoing half rotates
`rotateX(-90deg)` while the incoming rotates from `90deg` to `0`. Stagger per
letter, `steps()` timing for the mechanical feel.

## Scroll shader effects

For scroll-driven shaders (image displacement, liquid, grain):
- One full-screen `<canvas>` fixed behind the content, or a canvas per section.
- Pass `u_scroll` as a uniform updated in rAF from `scrollY / maxScroll`.
- Lazy-init with `IntersectionObserver`; pause the loop when offscreen.
- Provide a static gradient fallback and skip WebGL on `prefers-reduced-motion`
  and low-power devices.

## Performance budget

- 60fps on a mid laptop; check with the browser FPS overlay.
- rAF only; never animate in scroll handlers.
- `devicePixelRatio` capped at 2.
- Destroy/pause effects when out of view.
- Lazy-import Three.js/GSAP chunks.

## Accessibility

- Effects are decoration: `aria-hidden` on animated duplicates; real text remains.
- No effect may trap focus or block reading.
- Reduced motion: static final state, no parallax, no shake.
- Before/after, exploded view and infinite zoom need a visible, static
  alternative (a plain image or stacked sections).

## Sources

Effects from @theecommguy (10 website effects), plus @charles.unemployed
(scroll shader effects), @kevin.snippet (5 premium animations) and
@innfinitytips (one prompt, nine animations).
