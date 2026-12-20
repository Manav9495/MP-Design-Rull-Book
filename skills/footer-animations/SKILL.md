---
name: Footer Animations
description: Design and build footers that reward scrolling instead of just ending the page: frosted-glass slide-over, background reveal, stretching letters, parallax reveal, blurred logo, staircase and hover-image letters. Use when a footer feels static, when a site needs a memorable closing section, or when implementing sticky/scroll-revealed footers that stay readable, accessible and performant.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Footer Animations

The footer is the last impression a visitor gets. Most sites end with a flat
grey block; the patterns here make the ending feel designed. They are all
variations on one idea: **the footer is revealed, not just reached**.

## When to use

- A landing page or portfolio needs a closing section that people remember.
- The footer currently duplicates the nav with no hierarchy or personality.
- You are adding a sticky/parallax reveal and need it to stay accessible.
- A client asks for "something fancy at the bottom" and you need options.

## Core mechanics

Most footer effects come from three primitives:

1. **Reveal by overlap** - the page content sits above the footer with
   `position: sticky; bottom: 0` (or the footer is fixed behind the content),
   and a bottom margin on the content equal to the footer height.
2. **Progress-driven transforms** - a scroll listener (or `IntersectionObserver`
   plus CSS) maps scroll progress to `translateY`, `scale`, `letter-spacing`
   or `clip-path`.
3. **Per-element choreography** - split the footer into words, letters,
   columns or steps and stagger their entrance.

Keep all animation on `transform`, `opacity` and `clip-path`. Never animate
`height`, `top`, `filter` or `backdrop-filter` on scroll - it drops frames.

## The patterns

### 1 - Frosted glass slide-over
The CTA block above the footer shrinks as you scroll, then the footer slides up
over it with a frosted blur behind it.
- Build: footer `position: sticky; bottom: 0`. Give the CTA
  `transform: scale(calc(1 - progress * .08))`. Footer uses
  `backdrop-filter: blur(18px)` with a translucent background - but only apply
  the blur once it is overlapping (toggle a class with `IntersectionObserver`).
- Best for: portfolio contact sections, agency CTAs.
- Caution: `backdrop-filter` is expensive; keep the blurred area small and do
  not animate its radius.

### 2 - Background reveal
A photo or gradient fades in behind the footer text, the text turns white, then
the footer rises into place.
- Build: footer has a background image with `opacity: 0` and
  `transform: translateY(30%)`; on intersection animate both to `1` / `0`.
  Text color transitions from muted to `#fff`.
- Best for: editorial sites, travel, photography, restaurants.

### 3 - Stretching letters
Each letter of a wordmark stretches downward by a different amount as you
scroll, like type being pulled into the footer.
- Build: split the word into `<span>` letters. On scroll set
  `transform: scaleY(1 + p * k)` per letter with a different `k`, and
  `transform-origin: top`. Use `will-change: transform` only while animating.
- Best for: studio wordmarks, big-type footers.
- Caution: keep the baseline locked; clamp the stretch so the layout never
  shifts (use a fixed-height wrapper with `overflow: hidden`).

### 4 - Parallax reveal
The footer slides out from under an element in the same color as that element,
so the page feels like one continuous surface.
- Build: footer `position: sticky; bottom: 0`; the section above has the same
  background color and a higher z-index. The footer content translates from
  `-100%` to `0` as the section clears.
- Best for: any site that wants a seamless "the page lifts away" ending.

### 5 - Blurred logo
A huge logo or wordmark sits half behind the footer and is blurred where the
footer covers it.
- Build: logo in a wrapper with `overflow: hidden`; the footer overlaps it with
  `backdrop-filter: blur(10px)`. Alternative without backdrop-filter: duplicate
  the logo, clip the bottom copy to the footer area and apply `filter: blur()`.
- Best for: brand-led sites; pairs well with a minimal link row.

### 6 - Staircase
Footer blocks slide in from alternating sides like steps as you scroll.
- Build: each column gets `translateX(±40px)` + `opacity: 0` and animates in
  with a 60-90ms stagger via `IntersectionObserver`.
- Best for: multi-column footers with sitemap, socials, newsletter.

### 7 - Hover image letters
Each letter of the footer wordmark turns into a photo on hover.
- Build: per-letter `<span>` with a background image, `background-clip: text`
  is not enough for different images - use an absolutely positioned `<img>`
  inside each letter with `overflow: hidden` and `opacity 0 -> 1` on hover.
- Best for: creative portfolios.
- Caution: provide a text fallback; never make the only contact info hover-only.

## 16-prompt footer collection (idea bank)

When a client wants "a footer with character", offer a shortlist of these
directions: illustrated footer scene, oversized wordmark, marquee ticker,
newsletter-first, sitemap columns with hover states, social row with magnetic
icons, clock/availability line, signature handwriting, theme-aware footer,
sticky reveal, image reveal, letter hover, blurred logo, staircase steps,
frosted glass, and a footer that doubles as a contact form.

## Quality bar

- The footer must be fully readable **before** any animation runs. Never gate
  contact details behind scroll or hover.
- Respect `prefers-reduced-motion`: render the final state immediately.
- Keep one effect per footer. Two reveals fight each other.
- Test with the keyboard: focus into the footer must scroll it into view.
- Check contrast on the final state, not just the initial one.

## Sources

Pattern lists from Instagram reels by @innfinitytips (7 footer types) and
@charles.unemployed (16 footer prompts, IB: Yasir Noori). Reworked here into
buildable mechanics.
