---
name: Agent Design Toolkit
description: Pick the right design tooling for an agent-driven build: Claude design plugins, component libraries, MCP design systems, 3D and animation libraries, and where to find UI references. Use when setting up a project's design stack, when choosing between a component library and hand-built UI, or when installing tools that an AI agent will use to design.
author: Manav Tyagi
maintainer: ManavPortfolio.in
license: CC BY-NC 4.0
website: https://manavportfolio.in
contact: contact@manavportfolio.in
---

# Agent Design Toolkit

A curated map of the tooling that makes agent-built UI actually good, with
what each tool is for and when to reach for it. Prefer what the project
already has - every new library is a liability.

## When to use

- Starting a new frontend project and choosing a design stack.
- An agent keeps producing generic UI and needs better components or context.
- Deciding whether to install a library or hand-build a component.
- Curating a "design context" folder for an AI coding agent.

## Claude design plugins / skills

| Tool | What it does |
|---|---|
| Extract Design System | Pulls exact colors, fonts, spacing from any site as tokens + CSS variables. Works as a skill, CLI or MCP server. |
| UI UX Pro Max | Large UI/UX knowledge base: 194 color palettes, 74 font pairings, 141 UX guidelines, 22 tech stacks. Works with Claude Code, Cursor, Codex and ~20 tools. |
| Web Design Guidelines (Vercel) | Checks a site against 100+ web design rules. |
| Astryx | Meta's design system: 150+ accessible components, dark mode, theming. |
| Taste Skill | Design taste from premium references - picks palette, font pairing and hero layout for a business type, then checks the built page in headless Chrome. |

Use them in this order: **Extract Design System** (get the tokens) →
**UI UX Pro Max / Taste** (choose direction) → **Astryx / project components**
(build) → **Web Design Guidelines** (audit).

## Component libraries

- **BoardUI** - 103 React components (charts, tables, dashboards) exposed to
  Claude Code and Cursor over MCP.
- **shadcn/ui + Radix** - the default for accessible, owned components.
- **21st.dev** - marketplace of sections and components; install with the
  `21st-cli-use` skill.
- **Astryx** - use via the `astryx` skill when the project depends on it.
- **Aceternity / Magic UI** - motion-heavy marketing components; take the idea,
  not the dependency.

Rule: if the project has a `components.json`, search 21st before hand-writing
UI; if it uses Astryx, use Astryx components before inventing new ones.

## 3D and motion

- **Three.js / React Three Fiber + drei** - real 3D scenes and shader work.
- **GSAP (+ ScrollTrigger)** - timeline choreography, scroll-driven sequences.
- **Motion (Framer Motion)** - React micro-interactions and layout animations.
- **Lenis** - smooth scrolling that plays well with scroll triggers.
- **Lottie** - designed vector animations.

Only add one of these when a CSS solution genuinely can't do the job, and
lazy-load it.

## GitHub repos worth having in an agent setup

Superpowers, UI UX Pro Max, Claude Mem, Marketing Skills, Context7, Awesome
Claude Code Agents, Claude SEO, Code Templates, Task Master - all free.
Context7 (live library docs) and Task Master (task breakdown) are the two with
the highest payoff for design work.

## Vetting checklist

Before installing any community plugin, skill or MCP server:

- [ ] Read its source or at least its permission surface.
- [ ] Check it doesn't exfiltrate files, tokens or environment variables.
- [ ] Confirm the license allows your use.
- [ ] Pin the version/commit; don't auto-update tools that touch the repo.
- [ ] Prefer official MCP servers and maintained repos with recent commits.
- [ ] Run it first on a scratch branch/project.

## Sources

From @nick_saraev (5 free Claude design plugins), @maxjohnscn (10 GitHub repos
that make Claude better), @artofthepossible.ai and @kevin.snippet (UI
libraries), @griffinwooldridge1 (BoardUI) and @charles.unemployed (UI resource
sites).
