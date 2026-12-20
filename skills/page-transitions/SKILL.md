---
name: Page Transitions
description: Design and implement page-to-page transitions that feel deliberate: blue scribble, fade and sweep, color stack, diagonal clip reveal, bending images, clip reveal and logo cover. Use when navigating between pages should be part of the experience, when building an SPA or multi-page site with the View Transitions API, or when a client wants "premium" navigation without slowing the site down.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Page Transitions

A page transition is the handshake between two pages. Done well it hides the
load and sets the tone; done badly it adds 800ms of spinning logo before
content. The rule: **the new page is ready before the animation starts, and the
animation never exceeds ~600ms**.

## When to use

- A marketing site, portfolio or docs site where navigation is part of the brand.
- An SPA where route changes are instant but feel abrupt.
- You want the loading state to be the transition instead of a spinner.

## The 7 patterns

1. **Blue scribble** - a big hand-drawn line scribbles over the screen and,
   as it scribbles out, reveals the next page underneath.
   Build: SVG path with `stroke-dasharray/dashoffset` drawn over a full-screen
   overlay, then a second path erases it while the new page is swapped in.
2. **Fade and sweep** - the old page fades out, a soft dark gradient sweeps
   across, the new page fades in.
   Build: overlay `translateX(-100% -> 100%)` with a gradient; swap the page
   while the overlay covers the viewport.
3. **Color stack** - the old page moves down, shrinks and fades while the new
   one comes in from the bottom. The choreography of both is what sells it.
4. **Diagonal clip reveal** - a diagonal clip effect with a slight blur on the
   title as the new page arrives.
   Build: overlay with `clip-path: polygon()` animated across; title animates
   `filter: blur(6px) -> 0` and `translateY(12px) -> 0`.
5. **Bending images** - the next page slides up from underneath while text and
   images enter with staggered choreography.
6. **Clip reveal** - the old page moves up, the new one opens out of a small
   box until it fills the screen.
7. **Logo cover** - a cover rises from the bottom with a small logo animation
   and reveals the new page as it moves up.

## Implementation

### Multi-page sites (best modern option)

```css
@view-transition { navigation: auto; }
::view-transition-old(root) { animation: fade-out .28s ease both; }
::view-transition-new(root) { animation: fade-in .32s ease both; }
```

Name elements that should persist across pages:

```css
.site-header { view-transition-name: header; }
```

```html
<div style="view-transition-name: hero-media">...</div>
```

Custom clip reveal:

```css
::view-transition-new(root) {
  animation: reveal .55s cubic-bezier(.22,1,.36,1) both;
}
@keyframes reveal {
  from { clip-path: inset(0 0 100% 0 round 24px); }
  to   { clip-path: inset(0 0 0 0 round 0); }
}
```

Feature-detect and fall back to a normal navigation:

```js
if (!document.startViewTransition) location.href = url;
```

### SPA (React/Vue/etc.)

Intercept the route change, start the overlay, swap the route, end the
overlay when the new page has painted (`requestAnimationFrame` twice or
`transition.finished`). If the framework supports it, wrap the router update
in `document.startViewTransition(() => navigate(url))`.

### Overlay fallback

```html
<div class="page-cover" aria-hidden="true"></div>
```

```css
.page-cover {
  position: fixed; inset: 0; z-index: 90; pointer-events: none;
  background: #0a0a0f; transform: translateY(100%);
  transition: transform .5s cubic-bezier(.22,1,.36,1);
}
.page-cover.in { transform: translateY(0); }
```

```js
cover.classList.add('in');
await new Promise(r => setTimeout(r, 480));
location.href = href; // or router.push
```

## Rules

- **Never block reading.** The transition covers loading; it does not add delay.
- Swap content while covered; the exit should be faster than the entrance.
- Keep the scroll position: restore it on back navigation.
- Skip entirely on `prefers-reduced-motion: reduce` (the View Transitions API
  does this automatically for the default cross-fade if you opt in).
- Don't animate the whole page with blur or filters - it repaints everything.
- Only one overlay at a time; cancel an in-flight transition on rapid clicks.

## Sources

From @kopp (7 page transitions that don't feel like AI slop).
