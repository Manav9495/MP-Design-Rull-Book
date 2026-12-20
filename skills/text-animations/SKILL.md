---
name: Text Animations
description: Build 18 text effects that make headlines move: split flap, typewriter, scramble decode, mask rise, gradient flow, word stagger, variable weight, marker highlight, count-up, rotating word, scroll reveal, outline-to-fill, RGB glitch, text on a path, squiggle underline, 3D extrude, text mask and strike-and-replace. Use when a headline needs motion, when building a hero or section title, or when deciding which text effect fits a brand.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Text Animations

Text is the cheapest place to add motion - and the easiest place to ruin
readability. These 18 effects are grouped by purpose so you can pick one that
matches the tone instead of stacking all of them.

## When to use

- A hero headline is static and the page lacks a focal motion.
- A section title should reveal on scroll.
- A loading or transition state needs a playful text treatment.

## Entrance effects (on load / scroll)

1. **Mask rise** - letters rise out of an invisible mask. Wrap each line in
   `overflow: hidden` and translate the inner span from `100%` to `0` with a
   stagger. The most versatile effect; use it as the default.
2. **Word stagger** - words drop in one by one. Same technique, split by word,
   `translateY(-14px) + opacity`.
3. **Scroll reveal** - words become darker as you scroll, like text being
   read into existence. Map scroll progress to per-word `opacity`.
4. **Typewriter** - terminal-style reveal. Use `steps(n)` on a width animation,
   or reveal spans with JS. Keep a blinking caret via `border-right` or a span.
5. **Outline to fill** - the text starts as a stroke and fills with a liquid
   animation. Use `-webkit-text-stroke` + a `background-clip: text` fill layer
   revealed with `clip-path`.

## Emphasis effects (looping or hover)

6. **Gradient flow** - a gradient flows through the text.
   `background: linear-gradient(...); background-clip: text; color: transparent;`
   then animate `background-position`.
7. **Variable weight** - thin to heavy on hover/scroll, if the font is variable.
   `font-variation-settings: "wght" 300 -> 800`.
8. **Marker highlight** - a highlighter swipe behind a word. A pseudo-element
   with `scaleX(0 -> 1)` and `transform-origin: left`, in a marker color.
9. **Squiggle underline** - a wavy line draws in under the word. SVG path with
   `stroke-dasharray` draw-on.
10. **Rotating word** - words roll into the next in a fixed slot. A vertical
    stack in `overflow: hidden` translated by `-100%` per step.
11. **Number count-up** - digits roll in like an odometer. Use per-digit
    columns with `translateY`, or a rAF counter for plain numbers.

## Transformative effects (state changes)

12. **Split flap** - flipping tiles show each letter, like an airport board.
    Each letter is a tile with two faces, `rotateX(-90deg)` on the outgoing,
    `0` on the incoming.
13. **Scramble decode** - letters cycle through random glyphs then settle.
    JS interval replacing characters, locking one more letter every frame.
14. **Strike and replace** - the old word is crossed out, then replaced.
    Animated `scaleX` line + swap the text.
15. **RGB glitch** - chromatic offset copies with `clip-path` slice jumps.
    Three absolutely positioned copies in red/green/blue, offset 1-2px,
    with stepped keyframes.
16. **3D extrude** - the word pulls into 3D. `text-shadow` stacked layers or
    `transform: rotateX()` with `perspective` on the parent.

## Special effects

17. **Text on a path** - text spins in a circle. SVG `<textPath>` on a circle
    path, rotate the group.
18. **Text mask** - a photo shows through the letters.
    `background-image` + `background-clip: text; color: transparent`.

## Splitting text correctly

```js
function split(el, by = 'word') {
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  const parts = by === 'word' ? text.split(/(\s+)/) : [...text];
  parts.forEach((part, i) => {
    const span = document.createElement('span');
    span.textContent = part;
    span.className = 't-part';
    span.style.setProperty('--i', i);
    span.setAttribute('aria-hidden', 'true');
    el.appendChild(span);
  });
}
```

```css
.t-part {
  display: inline-block;
  animation: rise .7s cubic-bezier(.22,1,.36,1) both;
  animation-delay: calc(var(--i) * 45ms);
}
@keyframes rise { from { transform: translateY(110%); opacity: 0; } }
```

## Rules

- Animate **one** headline per page, not every heading.
- Long paragraphs never animate; only short titles and labels.
- Keep the real text accessible: set `aria-label` on the parent and
  `aria-hidden` on the split spans (or simply don't split at all and animate a
  mask over the whole line).
- Reserve the final layout space before animating to avoid layout shift.
- Reduced motion: render the final state.

## Sources

From @bendoescareer (18 text animations).
