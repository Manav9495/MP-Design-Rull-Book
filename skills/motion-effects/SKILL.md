---
name: Motion Effects
description: Name, choose and implement web motion effects: zoom-through, pop-in, liquid transition, count-up, particles, mask transition, kinetic typography, shape morph, parallax, glitch, burst, shape transition, typewriter, motion trail, flip, liquid motion, line draw, overshoot, light sweep and impact shake. Use when adding animation to a page, when a brief says "make it feel premium", or when deciding whether an effect should be CSS, canvas or WebGL.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Motion Effects

A shared vocabulary for motion. Use this to name an effect in a brief, pick
the cheapest implementation, and keep the motion consistent.

## When to use

- A client asks for "premium animations" and you need concrete options.
- You are choosing between CSS, canvas and WebGL for an effect.
- A page has motion but no rhythm - too many effects, no system.

## The 20 effects

| Effect | What it is | Implement with |
|---|---|---|
| Zoom through | Camera dives into something and comes out the other side | CSS `scale` + opacity on a wrapper, or WebGL |
| Pop-in | Bounces into view instead of appearing | `cubic-bezier(.34,1.56,.64,1)` |
| Liquid transition | Liquid floods in and becomes the next scene | SVG filter + mask, or WebGL |
| Count-up | Number runs up fast and lands on its value | `requestAnimationFrame` + easing |
| Particles | Tiny pieces fly out and scatter | Canvas 2D |
| Mask transition | Next scene opens inside a growing shape | `clip-path` |
| Kinetic typography | Text itself moves - letters flip/spin into a word | CSS per-letter spans |
| Shape morph | One shape melts smoothly into another | SVG `d` interpolation or `border-radius` |
| Parallax | Near layers move faster than far ones | `translate3d` on scroll |
| Glitch | Picture breaks up for a second | duplicated layers + `clip-path` slices |
| Burst | Lines and dots shoot out on appearance | SVG/canvas |
| Shape transition | Shapes sweep across and uncover the next scene | `clip-path` polygon |
| Typewriter | Text appears one letter at a time | JS + `steps()` |
| Motion trail | Moving elements leave fading copies | Canvas or stacked ghosts |
| Flip | Turns over like a card | `rotateY` + `backface-visibility` |
| Liquid motion | Shapes stretch and merge like water | SVG `feGaussianBlur` + `feColorMatrix` |
| Line draw | A line draws itself on | `stroke-dasharray` |
| Overshoot | Goes slightly past, then settles | spring easing |
| Light sweep | A band of light glides across | gradient `translateX` |
| Impact shake | Whole frame shakes on a hit | `translate` keyframes, 120-180ms |

## Choosing the implementation

- **CSS only** for anything on text, buttons, cards, reveals, sweeps, shakes,
  flips, line draws and masks. It runs on the compositor and costs almost nothing.
- **Canvas 2D** for particles, motion trails, dither and any effect with
  hundreds of independent elements.
- **WebGL / Three.js** only for real 3D, image distortion, liquid and shader-based
  scroll effects. Always lazy-load it and provide a static fallback.
- **SVG filters** for liquid/morph effects on small areas - they are expensive on
  large surfaces.

## Timing system

Use a small set of tokens instead of ad-hoc values:

```css
:root {
  --dur-fast: 160ms;
  --dur-base: 280ms;
  --dur-slow: 520ms;
  --ease-out: cubic-bezier(.22, 1, .36, 1);
  --ease-in: cubic-bezier(.4, 0, 1, 1);
  --ease-spring: cubic-bezier(.34, 1.56, .64, 1);
  --stagger: 60ms;
}
```

Rules: micro-interactions 120-200ms, reveals 400-600ms, page transitions
400-600ms. Exits are faster than entrances. Stagger 40-80ms between siblings.

## Performance rules

- Animate `transform` and `opacity`; measure before touching `filter`,
  `backdrop-filter`, `box-shadow` or layout properties.
- `will-change` only while animating - add on hover/intersection, remove after.
- Pause offscreen work with `IntersectionObserver`; cancel rAF loops when hidden.
- Cap `devicePixelRatio` at 2 for canvas/WebGL effects.
- One "hero" effect per viewport. Everything else is supporting motion.

## Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
```

For effects that carry meaning (count-up numbers, progress), render the final
state when reduced motion is requested. Never flash more than 3 times per
second (seizure risk).

## Sources

Vocabulary from @charles.unemployed (20 named motion effects), with additional
premium-animation and scroll-shader reference reels from @kevin.snippet and
@charles.unemployed.
