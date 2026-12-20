---
name: Service Section Patterns
description: Design service and offering sections that avoid the generic three-cards-with-icons layout: unfolding rows, diagonal entrances, horizontal expansion, stacking rows, vertical expansion with parallax, hover image reveals, cursor-follow images, notepad cards, shuffle stacks, playing cards and folding rows. Use when building a "what we do" section, an agency services list, or any list of offerings that should feel crafted instead of templated.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Service Section Patterns

The default services section is three cards with an icon, a title and one line
of copy. These patterns replace it with something that has a point of view.
Seventeen references, grouped by structure.

## When to use

- A "Services" / "What we do" / "Capabilities" section needs a redesign.
- A list of offerings is long and needs progressive disclosure.
- The brand is premium and the section must carry personality.

## Row-based patterns

1. **Unfold rows** - as you scroll, each row literally unfolds to reveal the service.
   Build: each row is a grid with `grid-template-rows: 0fr` and a child with
   `overflow: hidden`; animate to `1fr` on intersection. Cheapest accordion in CSS.
2. **Diagonal entrance + scaling rows** - the section comes in diagonally, rows
   scale into place, images react to the cursor.
   Build: rotate the section wrapper a few degrees on entry, then reset; per-row
   `scale` via IntersectionObserver; image `translate` from pointer position.
3. **Horizontal expansion** - rows expand horizontally as you scroll, with
   oversized numbers.
   Build: sticky section, `width` driven by scroll progress; numbers set at
   `clamp(64px, 10vw, 160px)` with a low-opacity fill.
4. **Stacking rows** - each row slides over the previous one as you scroll.
   Build: `position: sticky` per row with increasing `top` offsets.
5. **Vertical expansion + parallax images** - rows expand vertically revealing
   project images with a parallax offset.
   Build: `grid-template-rows` or `height` driven by scroll; image inside with
   `translateY` inverse to scroll.
6. **Hover blackout + image** - hovering a row reveals a black background and an
   image that was invisible before.
   Build: row `::before` background scaleY(0 -> 1); image `opacity 0 -> 1`.
7. **Detail shift** - on hover the content shifts slightly, a button appears and
   the easing does the rest.
   Build: `translateX(6px)` on text, arrow button `scale(0 -> 1)`, all with
   `--ease-out`.
8. **Cursor image reveal** - the classic: a floating image follows the cursor
   while hovering rows.
   Build: a fixed-position `<div class="cursor-img">` with `lerp` follow in rAF;
   update the image source per row. Hide on touch.
9. **Collapsed rows reveal info** - rows start collapsed; hovering reveals more
   information about each service.
   Build: grid rows with `0fr -> 1fr` on hover (not just scroll).
10. **Hover enlarges images** - hovering a row enlarges its images and reveals
    more of them.
    Build: a small image cluster per row; `scale` + reveal siblings with stagger.
11. **Folding rows** - a simple list that unfolds as you scroll.
    Same as #1 but with a fold transform (`rotateX`) for a paper feel.

## Card-based patterns

12. **Playing cards** - each service is a playing card; drag one away and the next
    flips into place.
    Build: stacked absolutely positioned cards, pointer drag, `rotate` + `translate`,
    then re-deal. Provide buttons for keyboard users.
13. **Hover list with video** - oversized typography; hovering a service plays a
    little video preview of the work.
    Build: `<video muted loop playsinline preload="metadata">`, play on hover,
    pause on leave. Keep files small.
14. **Shuffle stack** - a stack of cards for client types; switching shuffles the
    cards and shows the projects around them.
    Build: array reorder + FLIP animation.
15. **Notepad cards** - each service has a color; cards flip up like notepad pages
    on scroll, with testimonials and projects inside.
    Build: stacked cards with a `rotateX` hinge at the top, one per scroll step.
16. **Interactive list** - minimal layout with hover interactions: text shifts to
    make room for an arrow while the image changes.
17. **Stacking cards** - colorful, slightly rotated cards; each pushes the previous
    one into the background as you scroll.
    Build: sticky cards with `scale` and `translateY` based on progress.

## Choosing

| Situation | Pattern |
|---|---|
| 3-6 services, premium agency | stacking rows, horizontal expansion |
| 10+ services, needs scanning | unfolding rows, folding rows |
| Visual work to show off | cursor image reveal, hover video |
| Playful brand | playing cards, notepad cards |
| Minimal typography-led | interactive list, detail shift |

## Quality bar

- Services remain readable and clickable without hover (mobile!)
- Don't hide the actual service names behind interactions.
- One interaction language per section.
- Test at 60fps with 10 rows; kill filters and box-shadows on animated rows.
- Reduced motion: rows are simply open.

## Sources

From @kopp (7 services sections and 10 services sections that don't feel like
AI slop).
