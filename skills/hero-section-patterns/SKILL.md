---
name: Hero Section Patterns
description: Design hero sections that don't read as AI-generated: editorial headline, kinetic wordmark, product in motion, interactive scene, split reveal, oversized type with media, and scroll-cued hero. Use when building a landing page hero, when a generated layout feels generic, or when choosing imagery, type scale and motion for the first screen.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Hero Section Patterns

The hero decides whether the rest of the page exists. "AI slop" heroes share a
look: centered text, a purple gradient, floating glass cards, a stock blob and
three pill badges. The fix is direction, not decoration.

## When to use

- Building or redesigning the first screen of a landing page.
- A generated hero looks generic and you need to diagnose why.
- Choosing between a type-led and media-led hero.

## The 7 directions

1. **Editorial headline** - one huge statement set in the display face,
   left-aligned on a grid, with a single supporting line and one action. No
   image. Works when the copy is strong.
2. **Kinetic wordmark** - the product name itself is the visual, with a text
   effect (mask rise, variable weight, rotating word). Motion carries the hero.
3. **Product in motion** - the product UI or object is the centerpiece,
   slowly moving (parallax tilt, floating layers, scroll-driven assembly).
   Keep the UI real, not a fake dashboard of lorem ipsum.
4. **Interactive scene** - the hero reacts to the cursor (magnetic type,
   spotlight, particles). One reaction only; it must degrade to a static
   composition on touch.
5. **Split reveal** - type on one side, a real image/object on the other, with
   a staggered entrance (mask rise for text, clip reveal for media).
6. **Oversized type + media band** - a massive headline that overlaps a media
   strip below it, creating depth through overlap rather than cards.
7. **Scroll-cued hero** - the hero hints at what scrolling will do (a peeking
   section, an arrow that animates, a partially visible next element).

## Anti-slop rules

- **No purple-on-dark gradient** unless it is the brand. Use the project's
  accent and one neutral surface.
- **One accent color**, one type family (two max), one action.
- **Left-align or intentionally center** - but commit. Centered everything with
  three floating cards is the tell.
- **Real content**: actual product names, actual copy, actual screenshots.
- **Typography does the work**: a big honest scale (`clamp(40px, 7vw, 96px)`)
  with tight leading beats five decorative badges.
- **Whitespace is a feature**: at least one generous margin per side.
- **No emoji as icons**, no "✨ New" pills, no glass cards with fake stats.
- **Images have intent**: a product shot, a portrait, an object - not an abstract blob.
- **Motion is one idea**, executed well.

## Structure

```html
<header class="hero">
  <p class="eyebrow">Category · one line of context</p>
  <h1>One clear promise, <em>maybe one emphasis.</em></h1>
  <p class="lede">One or two sentences that explain what this is.</p>
  <div class="actions">
    <a class="btn btn-primary" href="#start">Primary action</a>
    <a class="btn btn-ghost" href="#more">Secondary</a>
  </div>
  <div class="hero-media">...</div>
</header>
```

```css
.hero { display: grid; gap: 20px; padding: clamp(48px, 8vw, 120px) 0 40px; }
.hero h1 { font: 600 clamp(40px, 6.5vw, 88px)/.98 var(--display); letter-spacing: -.04em; max-width: 18ch; }
.hero h1 em { font-style: normal; color: var(--accent); }
.hero .lede { max-width: 52ch; color: var(--muted); }
```

## Checklist before shipping

- [ ] It reads without JS and without animation.
- [ ] The headline fits in one or two lines at 1080px.
- [ ] There is exactly one primary CTA.
- [ ] The image (if any) is real and has `width`/`height` or an aspect ratio.
- [ ] It works at 360px wide without the media.
- [ ] Reduced motion keeps the final composition.

## Sources

Inspired by @jonahwest.ai (7 hero sections that don't feel like AI slop),
@arshan.adili (premium website animations), @millee.md (site designs) and
@brasen.designs (best websites for vibecoders). The named directions are this
skill's own systematization.
