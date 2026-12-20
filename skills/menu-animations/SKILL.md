---
name: Menu Animations
description: Build memorable full-screen menus and navigation animations: circle reveal, pill expand, morphing nav, layered drawers, push drawers, diagonal full-screen menus, page drop and push-down patterns. Use when a site's menu is a plain burger list, when implementing a full-screen overlay menu, or when the navigation itself should feel like part of the design.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Menu Animations

A menu is the one component every visitor touches. The difference between a
generic burger list and a designed menu is **choreography**: what opens, what
moves, what follows, and what the site does underneath.

## When to use

- The current mobile menu is a default drawer with no motion.
- You are building a full-screen overlay menu for a portfolio or agency site.
- A navigation transition should feel intentional rather than instant.
- You need a menu that is impressive but still keyboard- and screen-reader-safe.

## The 8 full-screen menu animations

1. **Circle reveal** - a circle expands from the menu button to fill the
   screen. Build with `clip-path: circle(var(--r) at var(--x) var(--y))`,
   animating `--r` from `0` to `150%`. Set `--x/--y` from the button's
   `getBoundingClientRect()`.
2. **Pill expand** - the menu button grows into the panel. Animate width,
   height and border-radius from the pill's rect to full screen. FLIP is the
   cleanest way: measure first and last, animate the inverse with transforms.
3. **Slide from top** - panel translates from `-100%` with a slight overshoot
   (`cubic-bezier(.22,1,.36,1)`), links stagger in.
4. **Slide from bottom** - same, anchored to the bottom; good with a docked bar.
5. **Curtain panels** - 3-5 vertical strips slide down in sequence, then links
   fade in.
6. **Diagonal sweep** - a skewed panel crosses the screen; pair with
   `clip-path: polygon()` for a hard diagonal edge.
7. **Scale + fade** - panel scales from `.96` with blur-out of the page behind;
   the simplest premium option.
8. **Morph from button** - the burger icon lines morph into the panel's corner
   shapes while the panel grows; keep the icon transition under 300ms.

## The 10 navigation patterns

From a reel of navigations that beat the burger menu:

1. **Morphing navigation** - the menu morphs open and each link swaps in new images.
2. **Top morphing navigation** - grows from the top with a small bounce.
3. **Layered drawer** - comes down in layers of color.
4. **Right side drawer** - pushes the website aside.
5. **Bottom morphing navigation** - the bottom bar grows into the menu.
6. **Elegant side drawer** - grows out of the menu button, links set in a classic serif.
7. **Diagonal full screen** - the site moves down diagonally, the menu follows.
8. **Minimal top morph** - a small pill stretches into the menu.
9. **Page drop navigation** - the whole page goes down, other pages sit above it.
10. **Push-down drawer** - the site moves down, the links are underneath.

## Build notes

- **Animate the container, stagger the links.** Panel in 400-600ms; links
  40-70ms apart, starting after the panel is 60% open.
- **Push effects move the page, not the menu.** `transform: translateY(8%)` on
  the main wrapper with `will-change: transform` during the animation only.
- **Diagonal edges** are `clip-path: polygon(...)` on the panel; animate the
  polygon points with CSS `@property` or JS for smoothness.
- **Use one easing language**: enter `cubic-bezier(.22,1,.36,1)`, exit
  `cubic-bezier(.4,0,1,1)`, and keep exits ~30% faster than entrances.

## Accessibility checklist (non-negotiable)

- Button: `<button aria-expanded="false" aria-controls="site-menu">`.
- Panel: `id="site-menu"`, close on `Escape`, restore focus to the button.
- Move focus into the menu on open; trap it while open.
- `inert` the main content while the menu is open (or `aria-hidden` + no focus).
- Lock scroll without layout jump: `overflow: hidden` plus padding equal to the
  scrollbar width.
- Links are real `<a>` elements and readable without the animation.
- `prefers-reduced-motion`: open instantly, no stagger, no page push.

## Sources

Menus from @ductuyendesign (8 full-screen menu animations) and navigations
from @ianbradley.ai (10 navigations that beat the burger menu).
