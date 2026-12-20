---
name: Button Microinteractions
description: Design and build button hover and press states with personality: liquid arrow, bouncy label, fast-forward fill, side swap, arrow shift, pixel dissolve, arrow reveal, viewfinder, dock, rollover and liquid glass. Use when buttons feel flat, when polishing a hero CTA, or when a component library needs premium hover states that stay accessible and 60fps.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Button Microinteractions

You can tell how much a designer cares by hovering a button. These eleven
patterns are small, cheap and unforgettable - all built with transforms, a few
extra spans and the right easing.

## When to use

- The primary CTA is a plain filled rectangle with no hover state.
- You are polishing a design system's `Button` variants.
- A portfolio/agency site needs one signature interaction.

## The 11 patterns

1. **Liquid arrow** - the arrow pulls away from the button like a drop of
   liquid and turns to point forward.
   Build: SVG path with a slight `border-radius` morph, or two arrows
   (outgoing/incoming) in an overflow-hidden track with a `cubic-bezier` that
   overshoots.
2. **Bouncy** - the label tilts and the arrow jumps to the other side on a
   spring.
   Build: `transition: transform .5s cubic-bezier(.34,1.56,.64,1)`, rotate the
   label `-2deg`, move the arrow `translateX(26px)`.
3. **Fast forward** - a green arrow square stretches across the whole button
   and fills it with repeated arrows, like hitting fast forward.
   Build: a pseudo-element with a repeating chevron background, width `0 -> 100%`
   on hover, `steps()` for the chevrons.
4. **Side swap** - the round arrow shrinks away on the right and grows back on
   the left.
   Build: two arrow spans, one `scale(0)` and one `scale(1)`, swap on hover.
5. **Arrow shift** - the arrow slides out right and returns from the left,
   pushing the text over.
   Build: `overflow: hidden` track with two arrows and a text span that
   translates `4px`.
6. **Pixel dissolve** - the button fills in black through a grid of pixels,
   then dissolves back out.
   Build: a grid overlay of 5-8px squares with staggered `opacity` via
   `animation-delay` (or one canvas). Keep the grid count moderate (~200 cells).
7. **Arrow reveal** - a round arrow grows out of the side of the button, then
   tucks back in.
   Build: circle `scale(0) -> 1` with `transform-origin` at the edge.
8. **Viewfinder** - corner marks open up like a camera viewfinder, the color
   changes and the arrow slides through.
   Build: four absolutely positioned corner borders that translate outward;
   combine with a background-color transition.
9. **Dock** - the arrow circle slides into the end of the button and docks
   there.
   Build: circle positioned at the edge, `translateX` into the button's padding
   on hover; the label shifts left to make room.
10. **Rollover** - the text rolls up to a fresh copy while the button changes
    color.
    Build: two stacked labels in `overflow: hidden`, `translateY(-100%)` on
    hover; background-color transitions in parallel.
11. **Liquid glass** - a frosted glass button where one icon slides out and an
    arrow slides in.
    Build: `backdrop-filter: blur(12px) saturate(160%)` + a subtle inset
    highlight; sliding icons with `overflow: hidden`.

## Baseline CSS

```css
.btn {
  position: relative; display: inline-flex; align-items: center; gap: 10px;
  padding: 12px 20px; border-radius: 12px; overflow: hidden;
  transition: transform .18s ease, background-color .18s ease, box-shadow .18s ease;
}
.btn:hover { transform: translateY(-1px); }
.btn:active { transform: translateY(0) scale(.985); }
.btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

/* rollover label */
.btn .label { position: relative; overflow: hidden; height: 1.2em; line-height: 1.2; }
.btn .label span { display: block; transition: transform .35s cubic-bezier(.22,1,.36,1); }
.btn .label span + span { position: absolute; inset: 0; transform: translateY(100%); }
.btn:hover .label span:first-child { transform: translateY(-100%); }
.btn:hover .label span + span { transform: translateY(0); }
```

## Rules

- One effect per button. A button with a shaking, dissolving, glowing arrow is noise.
- Hover states are **enhancements**: the button must be fully usable without them.
- Keep transforms to `translate`, `scale`, `rotate`; avoid animating `width`
  unless it is a small element.
- Use `:active` feedback - a 1-2% scale press makes buttons feel real.
- Icons inside buttons are `aria-hidden`; the label carries the meaning.
- Disable hover effects on touch with `@media (hover: hover)`.
- `prefers-reduced-motion`: keep the color change, drop the movement.

## Sources

From @kopp (11 buttons that don't feel like AI slop) and
@charles.unemployed (microinteraction reference, IB: Jakub Antalik).
