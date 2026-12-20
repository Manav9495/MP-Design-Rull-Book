---
name: Design Reference Workflow
description: Gather references before designing, then remix specific details into something original. Covers the Details MCP workflow (connect, explore 4,000+ animations, remix, direct the AI), a curated index of reference creators and resource sites, and the rules for borrowing without copying. Use at the start of any UI or motion design task, or when a design feels uninspired and needs grounded direction.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Design Reference Workflow

Good designers don't reinvent the wheel - they collect details they love from
different references, combine them, and create something new. This skill is
that process, made repeatable.

## When to use

- At the start of a UI, landing page or motion design task.
- A design feels generic and you can't say why.
- You need to explain a visual direction to a client or an agent.

## The loop

1. **Collect** - save 5-10 references of the *specific thing* (a footer, a
   button hover, a section transition), not whole sites.
2. **Name the detail** - "frosted footer slide-over", "arrow dock button",
   "rows that unfold on scroll". A named detail can be briefed; a vibe can't.
3. **Extract the mechanism** - what actually creates it? Overlap + sticky?
   Clip-path? A spring easing? Stagger?
4. **Remix** - combine 2-3 mechanisms from different references into one
   original composition that fits the project's tokens.
5. **Direct** - hand the agent: the named detail, the mechanism, the project
   constraints, and what *not* to do.
6. **Verify** - build it, then check it in the browser at the target widths.

## Details MCP workflow

Details (details.so) exposes a library of animations and sections from great
websites to an AI agent over MCP:

1. **Connect** it to the AI tool - a few seconds at `details.so/mcp`.
2. **Explore** - search 4,000+ animations and sections by keyword
   ("footer reveal", "magnetic cursor", "stacking cards").
3. **Remix** - when you find a detail you love, hit Remix, paste it into the
   conversation and say what you want changed.
4. **Direct** - ask for 10 variations of a scroll animation, combine multiple
   references into something new, or pull one detail into your own site.

The point is not to copy. It is to give the AI creative direction it could
never invent on its own.

## Prompt template

```text
Reference: <named detail> (from <site/creator>).
Mechanism: <overlap + sticky | clip-path reveal | spring easing | ...>.
Keep from the project: <tokens, fonts, spacing, existing components>.
Build: <where it goes, what content it shows>.
Constraints: <60fps, reduced motion, mobile fallback, no filters on scroll>.
Do not: <no purple gradients, no extra effects, no layout shift>.
```

## Reference index

Creators worth following for interaction details:

- **@kopp** - buttons, page transitions, services sections, menus.
- **@charles.unemployed** - motion vocabulary, footers, microinteractions.
- **@innfinitytips** - footers, prompt-driven animations.
- **@ductuyendesign** - full-screen menu animations.
- **@ianbradley.ai** - navigations.
- **@jonahwest.ai** - hero sections.
- **@bendoescareer** - text animations.
- **@avi_vashishta29** - CSS 3D loaders.
- **@codemure.official** - theme switching.
- **@theecommguy** - premium web effects.
- **@arshan.adili**, **@millee.md**, **@brasen.designs** - site design inspiration.
- **@maxjohnscn**, **@nick_saraev**, **@artofthepossible.ai** - agent/design tooling.

Resource sites for UI details:

- Nero, motionsites.ai, horizonx.so, libraries.dev, bencho.dev,
  boardui.com, beui.dev, transitions.dev, uiarc.dev, kobra.systems,
  evilcharts.com

## Rules

- Borrow the **mechanism**, not the layout or the content.
- One borrowed idea per section. More and it reads as a collage.
- Always adapt to the project's tokens, type and copy.
- Keep a `references.md` in the project noting what inspired what.
- If a reference is a paid template or a designer's original, take the idea,
  not the assets.

## Sources

Workflow from @kopp (the Details MCP), resource index from
@charles.unemployed; creator index from the reels catalogued across this book.
