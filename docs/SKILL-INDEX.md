# Complete Skills Index

Generated: 2026-12-20T21:27:50.213Z

- Source: `/Users/manavtyagi/Documents/My CV`
- Source registry: `skills-lock.json`
- Complete mirror: `skills/`
- Registered top-level skills: **79**
- `SKILL.md` files including nested/shipped copies: **79**
- Total files in skill mirror: **1365**
- Project-local skills plus harness-provided skills used in sessions may exceed this installed registry; this chapter indexes every skill installed in `.agents/skills`.

## How to use

1. Read a skill’s `SKILL.md`.
2. Load its references only when its instructions say to.
3. Preserve project `AGENTS.md`, workspace design rules, and higher-priority instructions.
4. Refresh this chapter after installing, removing, or updating skills.

## Skill registry

| Skill | Description | Source | Files | References | Scripts | Installed path |
| --- | --- | --- | ---: | ---: | ---: | --- |
| **21st-ai** (`21st-ai`) | Generate and iterate on UI with 21st AI from the terminal via the `21st` CLI (`@21st-dev/cli`): sketch a UI from a prompt, preview the variants in the browser, edit any variant in place with a natural-language change, and pull the final code into the project. Use whenever the user wants to BUILD / SKETCH new UI ("sketch a pricing page", "generate a hero with 21st", "make me a <X> section"), ITERATE on a generated draft ("edit the third variant", "add a toggle to that take"), or GRAB the code of a draft ("pull that variant's code", "сгенери UI на 21st", "поправь третий вариант", "забери код того наброска"). For finding/installing existing components use the `21st-cli-use` skill; to publish your own, `21st-registry`. | 21st-dev/magic-mcp | 1 | 0 | 0 | `skills/21st-ai/SKILL.md` |
| **21st-cli-use** (`21st-cli-use`) | Find one component, theme or template on 21st.dev and fetch its code or install it, through the 21st MCP tools (`search`, `get_component`, `get_theme`) or the `21st` CLI (`@21st-dev/cli`). Use whenever the user asks to "find a pricing section on 21st", "get that component's code", "install our team's Button", "add @user/slug", "найди компонент на 21st", "поставь наш компонент", or wants to script catalog access from the shell or CI. This is the skill for a single lookup or install; use 21st-ui-explore only when the user wants several directions compared. Auto-activate when a project has a `components.json`: search 21st before hand-writing UI. | 21st-dev/magic-mcp | 1 | 0 | 0 | `skills/21st-cli-use/SKILL.md` |
| **21st-design-sync** (`21st-design-sync`) | Look at the current project's design (its shadcn / Tailwind CSS variables and color tokens) and publish it to the 21st.dev community as a shareable theme, using `21st publish-theme`. Use when the user says "publish my theme", "share our design as a 21st theme", "sync my design to 21st", "turn my globals.css into a theme", "залей наш дизайн темой", "опубликуй тему". This is the 21st equivalent of design-sync: it reads the project's design tokens and syncs them into the public theme library. | 21st-dev/magic-mcp | 1 | 0 | 0 | `skills/21st-design-sync/SKILL.md` |
| **21st-registry** (`21st-registry`) | Publish your own work to 21st.dev and manage it from the terminal with the `21st` CLI (`@21st-dev/cli`): publish a React component to a team library, publish a CSS theme or a template listing, edit / unpublish / delete your published items, list and reopen existing component work, and read/replace your public profile page (bento board). Triggers when the user says "publish/share/upload this to 21st", "залей в наш регистр", "опубликуй компонент/тему/темплейт", "share with team", "make this reusable", "unpublish/edit/delete my component", "change its visibility", "find/open my old component or draft", "найди/открой мой старый компонент или драфт", "add this to my 21st profile/bento", "update my profile page", "обнови мой профиль на 21st", "добавь блок в бенто", "add controls/knobs to my demo", "сделай демо с контролами". For finding and installing existing items use `21st-cli-use`; for turning a project's design tokens into a theme use `21st-design-sync`. | 21st-dev/magic-mcp | 1 | 0 | 0 | `skills/21st-registry/SKILL.md` |
| **21st-ui-build** (`21st-ui-build`) | Build or substantially change production UI using the current project's design context, existing components, and grounded 21st inspiration. Use when implementing a page, section, component, responsive redesign, or visual polish in an existing web project. Trigger for requests such as "build this UI", "implement this screen", "make this page production-ready", or "use 21st to create the interface". Use 21st-ui-explore first when the visual direction is intentionally undecided, and 21st-ui-review for critique-only work. | 21st-dev/magic-mcp | 2 | 0 | 0 | `skills/21st-ui-build/SKILL.md` |
| **21st-ui-explore** (`21st-ui-explore`) | Explore and compare multiple meaningfully different UI directions grounded in the current project's design system and 21st inspiration. Use when the user wants options, variants, concepts, a redesign direction, visual experimentation, or is unsure how a new interface should look. Trigger for requests such as "show me three directions", "explore alternatives", "what could this page look like", or "generate variants". Do not use for a straightforward implementation with an already-selected direction, or to find and fetch a single component (use 21st-cli-use). | 21st-dev/magic-mcp | 2 | 0 | 0 | `skills/21st-ui-explore/SKILL.md` |
| **21st-ui-reference** (`21st-ui-reference`) | Research how real interfaces solve a UI problem on 21st before designing or changing any screen, section or component, then build from what the references agree on and cite them. Use at the start of UI work and whenever a visual or layout decision needs evidence instead of taste. Trigger for requests such as "find references", "how do others do this", "show me examples", "what does a good pricing section look like", "check 21st first", or any design task where no reference has been looked at yet. Use 21st-ui-explore to compare several directions and 21st-ui-build to implement a chosen one. | 21st-dev/magic-mcp | 2 | 0 | 0 | `skills/21st-ui-reference/SKILL.md` |
| **21st-ui-review** (`21st-ui-review`) | Review existing UI against the project's design context, accessibility expectations, responsive behavior, interaction quality, and high-confidence production rules. Use for UI audits, design QA, frontend review, accessibility review, consistency checks, or requests to find and safely fix visual defects. Trigger for requests such as "review this UI", "audit this page", "find design issues", "check responsiveness", or "fix obvious UX problems". Use 21st-ui-build when the request is primarily to create new UI. | 21st-dev/magic-mcp | 2 | 0 | 0 | `skills/21st-ui-review/SKILL.md` |
| **21st-video** (`21st-video`) | Create and edit a product, launch, demo, or social video from the current project with 21st video MCP tools. Open the editable project alongside the chat, apply small revision-aware edits, check rendered frames, offer visual variants, and export the result. Use when the user asks for a video, says "make a launch video for this repo", "edit this video", or points to a selected layer in the 21st video editor. Requires the 21st MCP server. | 21st-dev/magic-mcp | 2 | 0 | 0 | `skills/21st-video/SKILL.md` |
| **Agent Design Toolkit** (`agent-design-toolkit`) | Pick the right design tooling for an agent-driven build: Claude design plugins, component libraries, MCP design systems, 3D and animation libraries, and where to find UI references. Use when setting up a project's design stack, when choosing between a component library and hand-built UI, or when installing tools that an AI agent will use to design. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/agent-design-toolkit/SKILL.md` |
| **ai-prompt-research** (`ai-prompt-research`) | Find the questions people ask about a market, how ChatGPT answers them, and which sites get cited in the answers. Use when the user asks what people ask AI about their niche, wants prompt ideas, or wants to know where their brand is missing before choosing prompts to track. Research only; it never saves tracking or starts answer collection. | every-app/open-seo | 1 | 0 | 0 | `skills/ai-prompt-research/SKILL.md` |
| **ai-visibility-audit** (`ai-visibility-audit`) | Audit how a brand shows up in AI answers about its market and deliver a short report on the few changes most likely to get it mentioned or cited, such as a third-party page to get onto, an owned page to improve, or an access problem to fix. Use when the user asks for an AI visibility audit, a GEO or AEO audit, why AI recommends competitors instead of them, or how to show up in ChatGPT, Gemini or Google AI answers. | every-app/open-seo | 1 | 0 | 0 | `skills/ai-visibility-audit/SKILL.md` |
| **apple-design** (`apple-design`) | Reviews and improves iOS, macOS, and cross-platform UI/UX designs using Apple's Human Interface Guidelines. Evaluates accessibility, typography, color, layout, navigation, components, dark mode, Liquid Glass, and visual consistency. Supports screenshots, Figma designs, wireframes, and source code. Provides actionable design recommendations. | dickwu/apple-design-skill | 131 | 128 | 1 | `skills/apple-design/SKILL.md` |
| **astryx** (`astryx`) | Astryx, a design system and UI library, is available on this computer through the astryx command; use it when building or changing UI, choosing components, layout, styling or theming, working with a design system, or in any project that depends on @astryxdesign packages or mentions Astryx. | meta/astryx | 1 | 0 | 0 | `skills/astryx/SKILL.md` |
| **Button Microinteractions** (`button-microinteractions`) | Design and build button hover and press states with personality: liquid arrow, bouncy label, fast-forward fill, side swap, arrow shift, pixel dissolve, arrow reveal, viewfinder, dock, rollover and liquid glass. Use when buttons feel flat, when polishing a hero CTA, or when a component library needs premium hover states that stay accessible and 60fps. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/button-microinteractions/SKILL.md` |
| **competitive-landscape** (`competitive-landscape`) | Map SEO market leaders, winning content themes, keyword coverage, backlinks, and strategic gaps. | every-app/open-seo | 1 | 0 | 0 | `skills/competitive-landscape/SKILL.md` |
| **competitor-analysis** (`competitor-analysis`) | Analyze one competitor's organic footprint, ranking keywords, content themes, backlinks, and gaps. | every-app/open-seo | 1 | 0 | 0 | `skills/competitor-analysis/SKILL.md` |
| **Design Reference Workflow** (`design-reference-workflow`) | Gather references before designing, then remix specific details into something original. Covers the Details MCP workflow (connect, explore 4,000+ animations, remix, direct the AI), a curated index of reference creators and resource sites, and the rules for borrowing without copying. Use at the start of any UI or motion design task, or when a design feels uninspired and needs grounded direction. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/design-reference-workflow/SKILL.md` |
| **Folder Structure** (`folder-structure`) | Set up, copy or audit the folder structure (folder format / layout) for a new project — static website, landing page, portfolio, e-commerce storefront, web app / PWA, or dashboard / admin SPA. Use when starting a project from scratch, scaffolding folders, reorganizing a messy repo, or deciding where new pages, styles, scripts, components, data and assets belong. | manavportfolio/rull-book | 2 | 1 | 0 | `skills/folder-structure/SKILL.md` |
| **Footer Animations** (`footer-animations`) | Design and build footers that reward scrolling instead of just ending the page: frosted-glass slide-over, background reveal, stretching letters, parallax reveal, blurred logo, staircase and hover-image letters. Use when a footer feels static, when a site needs a memorable closing section, or when implementing sticky/scroll-revealed footers that stay readable, accessible and performant. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/footer-animations/SKILL.md` |
| **geo-optimizer** (`geo-optimizer`) | Audit and fix a website for AI search visibility (Generative Engine Optimization). Use when asked to check whether a site or page can be found and cited by ChatGPT Search, Perplexity, Claude or Google AI Overviews, to score it 0-100 with `geo audit`, or to fix robots.txt AI crawler rules, llms.txt, JSON-LD schema, meta tags and citability of the content before publishing. | Auriti-Labs/geo-optimizer-skill | 289 | 3 | 143 | `skills/geo-optimizer/SKILL.md` |
| **gravitas** (`gravitas`) | Use for software implementation, debugging, refactoring, review, migration, and other repository-changing engineering work where correctness must be verified. Enforces scoped reconnaissance, adaptive planning, evidence-backed verification, requirement tracking, failure recovery, and budget-aware delegation. Model-agnostic reliability runtime for coding agents -- measured, not claimed. | udaysharmadev/Gravitas | 29 | 7 | 5 | `skills/gravitas/SKILL.md` |
| **hairline-adopt** (`hairline-adopt`) | Use when someone has an SVG (an icon, a logo, an illustration) and wants it as a Hairline figure, or runs /hairline-adopt with a file. Reads the drawing, rebuilds its object as an isometric line figure on the engine of @lucasmarkes/hairline, and gives it a gesture that answers the pointer. | lucasmarkes/hairline | 1 | 0 | 0 | `skills/hairline-adopt/SKILL.md` |
| **hairline-create** (`hairline-create`) | Use when someone asks for a new Hairline figure, or runs /hairline-create with an idea. Draws one isometric line figure that answers the pointer, in the style and on the engine of @lucasmarkes/hairline, and hands it over as a single self-contained HTML file. | lucasmarkes/hairline | 13 | 0 | 7 | `skills/hairline-create/SKILL.md` |
| **hallmark** (`hallmark`) | Design skill for websites and new pages that look designed, not generated. Use when the user asks to build or design something new, or names Hallmark. Never use it on an existing design unless the user names Hallmark, as in `/hallmark redesign <path>`. | Nutlope/hallmark | 182 | 151 | 10 | `skills/hallmark/SKILL.md` |
| **Hero Section Patterns** (`hero-section-patterns`) | Design hero sections that don't read as AI-generated: editorial headline, kinetic wordmark, product in motion, interactive scene, split reveal, oversized type with media, and scroll-cued hero. Use when building a landing page hero, when a generated layout feels generic, or when choosing imagery, type scale and motion for the first screen. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/hero-section-patterns/SKILL.md` |
| **keyword-clustering** (`keyword-clustering`) | Cluster keywords by intent and map them to existing or proposed pages. | every-app/open-seo | 1 | 0 | 0 | `skills/keyword-clustering/SKILL.md` |
| **keyword-research** (`keyword-research`) | Discover keyword opportunities, evaluate metrics and SERPs, and save/tag promising terms. | every-app/open-seo | 1 | 0 | 0 | `skills/keyword-research/SKILL.md` |
| **LightTunnel backdrop** (`light-tunnel`) | Reuse React Bits' LightTunnel (swirling fibre-optic tunnel with comet pulses, cursor steering and click surge) as a site backdrop or framed intro stage. Use when a project wants the LightTunnel light effect, its props/colors, the React Bits install command `npx shadcn@latest add @react-bits/LightTunnel-JS-CSS`, or Wallora's vanilla WebGL2 port and glass-stage clip reveal. For the older red/wine Prism effect use the `prism` skill instead. | manavportfolio/rull-book | 5 | 4 | 1 | `skills/light-tunnel/SKILL.md` |
| **Lightfall backdrop** (`lightfall`) | Reuse manavportfolio.in's Lightfall WebGL2 shader backdrop (falling red light streaks with bloom, twinkle and a dark wine glow) as a full-page animated background. Use when a project wants the portfolio's exact background, its config knobs (colors, speed, density, bloom, glow, opacity), or the vanilla engine extracted from the portfolio's js/common-ui.js. | manavportfolio/rull-book | 3 | 2 | 1 | `skills/lightfall/SKILL.md` |
| **link-prospecting** (`link-prospecting`) | Find link prospects, discover contact paths, and draft outreach from SERPs and backlink signals. | every-app/open-seo | 1 | 0 | 0 | `skills/link-prospecting/SKILL.md` |
| **Loading Animations** (`loading-animations`) | Design and build loaders worth waiting for: CSS 3D card-deck fans, ring carousels, deal-and-flip sequences and loader-to-hero handoffs. Use when a page needs a branded loading state, when a spinner feels cheap, or when building a hero that unfolds out of a preloader with plain CSS 3D and React. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/loading-animations/SKILL.md` |
| **local-seo** (`local-seo`) | Audit a Google Business Profile, compare it to local competitors, and map Maps visibility around a location. | every-app/open-seo | 1 | 0 | 0 | `skills/local-seo/SKILL.md` |
| **Menu Animations** (`menu-animations`) | Build memorable full-screen menus and navigation animations: circle reveal, pill expand, morphing nav, layered drawers, push drawers, diagonal full-screen menus, page drop and push-down patterns. Use when a site's menu is a plain burger list, when implementing a full-screen overlay menu, or when the navigation itself should feel like part of the design. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/menu-animations/SKILL.md` |
| **Motion Effects** (`motion-effects`) | Name, choose and implement web motion effects: zoom-through, pop-in, liquid transition, count-up, particles, mask transition, kinetic typography, shape morph, parallax, glitch, burst, shape transition, typewriter, motion trail, flip, liquid motion, line draw, overshoot, light sweep and impact shake. Use when adding animation to a page, when a brief says "make it feel premium", or when deciding whether an effect should be CSS, canvas or WebGL. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/motion-effects/SKILL.md` |
| **openseo-seo-audit** (`openseo-seo-audit`) | Audit a website, investigate its real search opportunities, and deliver a short data-backed report on the few changes most likely to grow organic traffic that converts. | every-app/open-seo | 1 | 0 | 0 | `skills/openseo-seo-audit/SKILL.md` |
| **Page Transitions** (`page-transitions`) | Design and implement page-to-page transitions that feel deliberate: blue scribble, fade and sweep, color stack, diagonal clip reveal, bending images, clip reveal and logo cover. Use when navigating between pages should be part of the experience, when building an SPA or multi-page site with the View Transitions API, or when a client wants "premium" navigation without slowing the site down. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/page-transitions/SKILL.md` |
| **Premium Web Effects** (`premium-web-effects`) | Build the ten effects that make a site feel expensive - exploded product view, before/after hero, liquid distortion, particle portrait, dither explosion, magnetic type, spotlight reveal, gravity headline, infinite zoom and split-flap headline - plus scroll-driven shader effects. Use when a landing page needs a signature interaction, when choosing between CSS, canvas and WebGL, or when a "wow" effect must stay fast and accessible. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/premium-web-effects/SKILL.md` |
| **Prism backdrop** (`prism`) | Reuse Wallora's archived Prism WebGL2 backdrop (vanilla port of React Bits Prism) as a full-page animated background or framed intro stage. Use when a project needs the red/wine Prism light, its glass-stage clip reveal, fallback gradient, pointer tilt, or reduced-motion behavior. | manavportfolio/rull-book | 3 | 2 | 1 | `skills/prism/SKILL.md` |
| **Project Licensing** (`project-licensing`) | Choose and install the right license for a new or existing project - ManavPortfolio Proprietary, PolyForm Noncommercial, CC BY-NC or CC BY-NC-ND - with LICENSE and NOTICE files, the manavportfolio.in ownership line, client-work exceptions and third-party credits. Use when starting a project, publishing a repo, adding icons or illustrations, or deciding whether others may reuse the work. | manavportfolio/rull-book | 5 | 4 | 0 | `skills/project-licensing/SKILL.md` |
| **React Bits** (`react-bits`) | Reuse React Bits animated components, backgrounds, text animations and micro-interactions in React apps — 240 components across Animations, Backgrounds, Components, Micro and TextAnimations, installed with the shadcn CLI (@react-bits/<Name>-TS-TW) or copied from the bundled sources. Use when a project wants a React Bits effect (SplitText, BlurText, LightTunnel, Prism, Magnet, CountUp, TiltedCard), its install command, props, or source files to copy or port. | DavidHDev/react-bits | 469 | 467 | 0 | `skills/react-bits/SKILL.md` |
| **seo** (`seo`) | Comprehensive SEO analysis for any website or business type. Full site audits, single-page analysis, technical SEO (crawlability, indexability, Core Web Vitals with INP), schema markup, content quality (E-E-A-T), image optimization, sitemap analysis, and GEO for AI Overviews/ChatGPT/Perplexity. Industry detection for SaaS, e-commerce, local, publishers, agencies. Triggers on: SEO, audit, schema, Core Web Vitals, sitemap, E-E-A-T, AI Overviews, GEO, technical SEO, content quality, page speed. Use this hub only when the SEO domain is clear and the requested workflow is not; otherwise use the specific seo-* skill. | AgriciDaniel/claude-seo | 19 | 17 | 0 | `skills/seo/SKILL.md` |
| **seo-agentic** (`seo-agentic`) | Audit and fix agent readiness: the Lighthouse Agentic Browsing fraction, accessibility tree for agents, robots.txt and Content-Signal for AI agents, WAF treatment of agent traffic, llms.txt, Markdown delivery, ai-catalog.json, /.well-known discovery files, and WebMCP tools. Use when the user asks whether AI agents can use or browse the site, or about llms.txt or WebMCP. Exclude AI citability and brand signals (seo-geo) and commerce protocol depth (seo-ecommerce). | AgriciDaniel/claude-seo | 8 | 6 | 0 | `skills/seo-agentic/SKILL.md` |
| **seo-audit** (`seo-audit`) | Run a full-site SEO audit and return a scored, prioritized report. Use only for site-wide checks; use seo-page for one URL or seo-technical for a technical-only review. | AgriciDaniel/claude-seo | 3 | 1 | 0 | `skills/seo-audit/SKILL.md` |
| **seo-backlinks** (`seo-backlinks`) | Analyze a site's backlink profile, anchors, toxic signals, competitors, gaps, and disavow candidates. Use only when links or referring domains are the requested focus. | AgriciDaniel/claude-seo | 2 | 0 | 0 | `skills/seo-backlinks/SKILL.md` |
| **seo-bing** (`seo-bing`) | Bing Webmaster Tools + IndexNow extension. Microsoft Copilot citations are fed by the Bing index; this skill makes Bing visibility, link data, and IndexNow URL submission first-class. | AgriciDaniel/claude-seo | 1 | 0 | 0 | `skills/seo-bing/SKILL.md` |
| **seo-cluster** (`seo-cluster`) | Cluster keywords by SERP overlap and design hub-and-spoke content architecture with internal links. Use for planning; `/seo cluster execute` then writes the posts with claude-blog's blog-write skill when it is installed, or content briefs when it is not. | AgriciDaniel/claude-seo | 5 | 3 | 0 | `skills/seo-cluster/SKILL.md` |
| **seo-coach** (`seo-coach`) | Enter a friendly OpenSEO coach mode that explains workflows, recommends next steps, and helps users use agents, web search, scraping, and MCP data effectively. | every-app/open-seo | 1 | 0 | 0 | `skills/seo-coach/SKILL.md` |
| **seo-competitor-pages** (`seo-competitor-pages`) | Generate SEO-optimized competitor comparison and alternatives pages. Covers "X vs Y" layouts, "alternatives to X" pages, feature matrices, schema markup, and conversion optimization. Use when user says "comparison page", "vs page", "alternatives page", "competitor comparison", "X vs Y", "versus", "compare competitors", or "alternative to". | AgriciDaniel/claude-seo | 2 | 0 | 0 | `skills/seo-competitor-pages/SKILL.md` |
| **seo-content** (`seo-content`) | Evaluate page content for usefulness, E-E-A-T, readability, thinness, and AI citation readiness, plus last-mile draft cleanup (AI-typical phrasing and invisible Unicode watermark characters). Use for content-only analysis, not full-page technical checks. | AgriciDaniel/claude-seo | 2 | 0 | 0 | `skills/seo-content/SKILL.md` |
| **seo-content-brief** (`seo-content-brief`) | Generate competitive SEO content briefs with per-section word counts, competitor scoring, keyword placement guidance, and page-type templates. Supports both new page briefs and improve-existing-page briefs. Use when user says "content brief", "write a brief", "content outline", "blog brief", "service page brief", "brief for", "writing brief", "content plan", or "outline for". | AgriciDaniel/claude-seo | 5 | 3 | 0 | `skills/seo-content-brief/SKILL.md` |
| **seo-dataforseo** (`seo-dataforseo`) | Live SEO data via DataForSEO MCP server: SERP analysis, keyword research (volume, difficulty, intent, trends), backlink profiles, on-page analysis, competitor and content analysis, business listings, AI visibility (LLM mention tracking), and domain analytics. Requires DataForSEO extension installed. Use when user says "dataforseo", "live SERP", "keyword volume", "backlink data", "AI visibility check", or "real search data". | AgriciDaniel/claude-seo | 4 | 2 | 0 | `skills/seo-dataforseo/SKILL.md` |
| **seo-drift** (`seo-drift`) | SEO drift monitoring: capture baselines of SEO-critical elements, detect changes, and track regressions over time. Git for SEO: baseline, diff, and track changes to your on-page SEO. Use when user says "SEO drift", "baseline", "track changes", "did anything break", "SEO regression", "compare SEO", "before and after", "monitor SEO changes", or "deployment check". | AgriciDaniel/claude-seo | 2 | 1 | 0 | `skills/seo-drift/SKILL.md` |
| **seo-ecommerce** (`seo-ecommerce`) | Analyze ecommerce SEO across product pages, product schema, Shopping visibility, marketplace signals, and keyword gaps. Use only for stores, catalogs, or product listings. | AgriciDaniel/claude-seo | 3 | 2 | 0 | `skills/seo-ecommerce/SKILL.md` |
| **seo-flow** (`seo-flow`) | FLOW framework integration: evidence-led SEO using the Find → Leverage → Optimize → Win loop. Surfaces stage-specific AI prompts from the FLOW knowledge base (41 prompts, CC BY 4.0). Use when user says "FLOW", "FLOW framework", "seo flow", "evidence-led SEO", "find leverage optimize win", or wants stage-specific SEO prompts. | AgriciDaniel/claude-seo | 46 | 45 | 0 | `skills/seo-flow/SKILL.md` |
| **seo-geo** (`seo-geo`) | Audit and improve content for AI Overviews and answer engines, including citability, entity clarity, crawler access, brand signals, and passage structure. Use when the user asks about AI Overviews, AI Mode, ChatGPT, Perplexity or Gemini citations, GEO, or AI search visibility. | AgriciDaniel/claude-seo | 5 | 3 | 0 | `skills/seo-geo/SKILL.md` |
| **seo-google** (`seo-google`) | Google SEO APIs: Search Console (Search Analytics, URL Inspection, Sitemaps), PageSpeed Insights v5, CrUX field data with 25-week history, Indexing API v3, and GA4 organic traffic. Provides real Google field data for Core Web Vitals, indexation status, search performance, and organic traffic trends. Use when user says "search console", "GSC", "PageSpeed", "CrUX", "field data", "indexing API", "GA4 organic", "URL inspection", or "real CWV data". | AgriciDaniel/claude-seo | 17 | 12 | 0 | `skills/seo-google/SKILL.md` |
| **seo-hreflang** (`seo-hreflang`) | Hreflang and international SEO audit, validation, and generation. Detects common mistakes, validates language/region codes, and generates correct hreflang implementations. Use when user says "hreflang", "i18n SEO", "international SEO", "multi-language", "multi-region", or "language tags". | AgriciDaniel/claude-seo | 6 | 4 | 0 | `skills/seo-hreflang/SKILL.md` |
| **seo-image-gen** (`seo-image-gen`) | AI image generation for SEO assets: OG/social preview images, blog hero images, schema images, product photography, infographics. Powered by Gemini via nanobanana-mcp. Requires banana extension installed. Use when the user wants an SEO asset and says \"OG image\", \"social preview\", \"hero image\", \"blog image\", \"product photo\", \"infographic\", \"seo image\", \"image-gen\", \"favicon\", \"schema image\", or \"pinterest pin\". Not for general artwork, banners, or thumbnails unrelated to SEO. | AgriciDaniel/claude-seo | 11 | 9 | 0 | `skills/seo-image-gen/SKILL.md` |
| **seo-images** (`seo-images`) | Image optimization analysis for SEO and performance. Checks alt text, file sizes, formats, responsive images, lazy loading, CLS prevention, image SERP rankings (via DataForSEO), and image file optimization (WebP/AVIF conversion, IPTC/XMP metadata injection). Use when user says "image optimization", "alt text", "image SEO", "image size", "image audit", "optimize images", "image metadata", "image SERP", "convert to webp", or "image file optimize". | AgriciDaniel/claude-seo | 2 | 0 | 0 | `skills/seo-images/SKILL.md` |
| **seo-local** (`seo-local`) | Audit local SEO, including Google Business Profile, NAP consistency, citations, reviews, local schema, location pages, and multi-location structure. Use when the user asks about local SEO, a local business, the map pack, or a GBP profile; use seo-maps for geo-grid rank tracking. | AgriciDaniel/claude-seo | 2 | 0 | 0 | `skills/seo-local/SKILL.md` |
| **seo-maps** (`seo-maps`) | Maps intelligence for local SEO: geo-grid rank tracking, GBP profile auditing via API, review intelligence across Google/Tripadvisor/Trustpilot, cross-platform NAP verification, competitor radius mapping, and LocalBusiness schema generation. Three tiers: free (Overpass + Geoapify), DataForSEO, and DataForSEO + Google. Use when user says "maps", "geo-grid", "rank tracking", "GBP audit", "review velocity", "competitor radius", or "SoLV". | AgriciDaniel/claude-seo | 2 | 0 | 0 | `skills/seo-maps/SKILL.md` |
| **seo-page** (`seo-page`) | Analyze one supplied URL across on-page, content, technical metadata, schema, images, and performance. Use only for a single-page review. | AgriciDaniel/claude-seo | 2 | 0 | 0 | `skills/seo-page/SKILL.md` |
| **seo-plan** (`seo-plan`) | Strategic SEO planning for new or existing websites. Industry-specific templates, competitive analysis, content strategy, and implementation roadmap. Use when user says "SEO plan", "SEO strategy", "SEO planning", "content strategy", "keyword strategy", "content calendar", "site architecture", or "SEO roadmap". | AgriciDaniel/claude-seo | 8 | 0 | 0 | `skills/seo-plan/SKILL.md` |
| **seo-posthog** (`seo-posthog`) | PostHog MCP extension. PostHog analytics as a GA4 alternative or complement. Organic traffic, landing pages, device / country breakdowns, referrers, via the PostHog MCP server. Triggers on "PostHog", "posthog analytics", "GA4 alternative", "product analytics SEO". | AgriciDaniel/claude-seo | 1 | 0 | 0 | `skills/seo-posthog/SKILL.md` |
| **seo-programmatic** (`seo-programmatic`) | Programmatic SEO planning and analysis for pages generated at scale from data sources. Covers template engines, URL patterns, internal linking automation, thin content safeguards, and index bloat prevention. Use when user says "programmatic SEO", "pages at scale", "dynamic pages", "template pages", "generated pages", or "data-driven SEO". | AgriciDaniel/claude-seo | 2 | 0 | 0 | `skills/seo-programmatic/SKILL.md` |
| **seo-project-setup** (`seo-project-setup`) | Populate a project's shared OpenSEO context — site scope, goals, positioning, competitors, key pages, and preferences — plus MCP checks and Search Console intake. | every-app/open-seo | 1 | 0 | 0 | `skills/seo-project-setup/SKILL.md` |
| **seo-report** (`seo-report`) | Write and save an OpenSEO report as one self-contained HTML page. Use when a skill has finished its research, and whenever the user asks for a report, check-in, or summary, or names a report template. | every-app/open-seo | 1 | 0 | 0 | `skills/seo-report/SKILL.md` |
| **seo-schema** (`seo-schema`) | Detect, validate, or generate Schema.org JSON-LD for a supplied page or entity. Use only when structured data or rich-result markup is requested. | AgriciDaniel/claude-seo | 3 | 1 | 0 | `skills/seo-schema/SKILL.md` |
| **seo-shopify** (`seo-shopify`) | Uncapped, sitemap-complete crawl of a Shopify storefront using the merchant's Crawler Access signature from a project-local .shopify-env, feeding the standard seo-audit pipeline. Use when the user says 'Shopify audit', 'crawl the whole store', 'Crawler access', 'signature-agent', 'web-bot-auth', 'rate limited while crawling', or audits a host listed in .shopify-env. | AgriciDaniel/claude-seo | 1 | 0 | 0 | `skills/seo-shopify/SKILL.md` |
| **seo-sitemap** (`seo-sitemap`) | Analyze existing XML sitemaps or generate new ones with industry templates. Validates format, URLs, and structure. Use when user says "sitemap", "generate sitemap", "sitemap issues", or "XML sitemap". | AgriciDaniel/claude-seo | 2 | 0 | 0 | `skills/seo-sitemap/SKILL.md` |
| **seo-sxo** (`seo-sxo`) | Diagnose search-experience and intent mismatches using SERP page types, user stories, and persona scoring. Use when ranking problems appear intent- or layout-driven. | AgriciDaniel/claude-seo | 5 | 4 | 0 | `skills/seo-sxo/SKILL.md` |
| **seo-technical** (`seo-technical`) | Audit technical SEO across crawlability, indexability, security, URLs, mobile, Core Web Vitals, rendering, structured data, and IndexNow. Use when the user asks for a technical SEO audit or about crawling, indexing, rendering, or site speed. Exclude content strategy and backlinks. | AgriciDaniel/claude-seo | 3 | 1 | 0 | `skills/seo-technical/SKILL.md` |
| **Service Section Patterns** (`service-section-patterns`) | Design service and offering sections that avoid the generic three-cards-with-icons layout: unfolding rows, diagonal entrances, horizontal expansion, stacking rows, vertical expansion with parallax, hover image reveals, cursor-follow images, notepad cards, shuffle stacks, playing cards and folding rows. Use when building a "what we do" section, an agency services list, or any list of offerings that should feel crafted instead of templated. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/service-section-patterns/SKILL.md` |
| **setup-openseo** (`setup-openseo`) | Set up OpenSEO in the current AI agent. Use when a user pastes the OpenSEO installation prompt or asks to connect its plugin, MCP, and skills. | every-app/open-seo | 1 | 0 | 0 | `skills/setup-openseo/SKILL.md` |
| **Sliced Letters** (`sliced-letters`) | Build the sliced-letter wordmark used by the manavportfolio.in preloader (each glyph rebuilt from stacked horizontal slices that slide in from alternating directions and disperse on exit). Use when a project wants that exact loader, a sliced/glitch text entrance, or the reusable window.initSlicedLetters(container, text, options) primitive. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/sliced-letters/SKILL.md` |
| **Text Animations** (`text-animations`) | Build 18 text effects that make headlines move: split flap, typewriter, scramble decode, mask rise, gradient flow, word stagger, variable weight, marker highlight, count-up, rotating word, scroll reveal, outline-to-fill, RGB glitch, text on a path, squiggle underline, 3D extrude, text mask and strike-and-replace. Use when a headline needs motion, when building a hero or section title, or when deciding which text effect fits a brand. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/text-animations/SKILL.md` |
| **Theme Switching** (`theme-switching`) | Build a dark/light theme toggle that is a joy to use: token-based themes, no-flash first paint, system preference, persisted choice, and an animated circular reveal with the View Transitions API. Use when adding a theme switch, when a toggle causes a white flash, or when the theme change itself should be a designed moment. | manavportfolio/rull-book | 1 | 0 | 0 | `skills/theme-switching/SKILL.md` |
| **unslop** (`unslop`) | Turns vibecoded, AI-looking UI into a designed interface with its own character. Finds a direction from the product itself, then fixes spacing, color, icons, copy, type, layout, details, visuals and motion in that order, and can generate a real hero visual with an image tool when one is available. Use when the user asks to unslop, polish, clean up or redesign a screen so it stops looking AI-generated, or when a UI shows the usual tells like purple gradients, glows, gradient text, emoji labels, "New ✨" badges, glossy blobs, uppercase tracked labels, pulsing elements or uneven spacing. Works on React, Tailwind, HTML and CSS, for dashboards, apps and landing pages. | heydamir/unslop | 17 | 12 | 3 | `skills/unslop/SKILL.md` |

## Full registry metadata

```json
[
  {
    "id": "21st-ai",
    "name": "21st-ai",
    "description": "Generate and iterate on UI with 21st AI from the terminal via the `21st` CLI (`@21st-dev/cli`): sketch a UI from a prompt, preview the variants in the browser, edit any variant in place with a natural-language change, and pull the final code into the project. Use whenever the user wants to BUILD / SKETCH new UI (\"sketch a pricing page\", \"generate a hero with 21st\", \"make me a <X> section\"), ITERATE on a generated draft (\"edit the third variant\", \"add a toggle to that take\"), or GRAB the code of a draft (\"pull that variant's code\", \"сгенери UI на 21st\", \"поправь третий вариант\", \"забери код того наброска\"). For finding/installing existing components use the `21st-cli-use` skill; to publish your own, `21st-registry`.",
    "license": "",
    "source": "21st-dev/magic-mcp",
    "sourceType": "github",
    "commit": "4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847",
    "originalSkillPath": "skills/21st-ai/SKILL.md",
    "installedPath": "skills/21st-ai",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "21st-cli-use",
    "name": "21st-cli-use",
    "description": "Find one component, theme or template on 21st.dev and fetch its code or install it, through the 21st MCP tools (`search`, `get_component`, `get_theme`) or the `21st` CLI (`@21st-dev/cli`). Use whenever the user asks to \"find a pricing section on 21st\", \"get that component's code\", \"install our team's Button\", \"add @user/slug\", \"найди компонент на 21st\", \"поставь наш компонент\", or wants to script catalog access from the shell or CI. This is the skill for a single lookup or install; use 21st-ui-explore only when the user wants several directions compared. Auto-activate when a project has a `components.json`: search 21st before hand-writing UI.",
    "license": "",
    "source": "21st-dev/magic-mcp",
    "sourceType": "github",
    "commit": "4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847",
    "originalSkillPath": "skills/21st-cli-use/SKILL.md",
    "installedPath": "skills/21st-cli-use",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "21st-design-sync",
    "name": "21st-design-sync",
    "description": "Look at the current project's design (its shadcn / Tailwind CSS variables and color tokens) and publish it to the 21st.dev community as a shareable theme, using `21st publish-theme`. Use when the user says \"publish my theme\", \"share our design as a 21st theme\", \"sync my design to 21st\", \"turn my globals.css into a theme\", \"залей наш дизайн темой\", \"опубликуй тему\". This is the 21st equivalent of design-sync: it reads the project's design tokens and syncs them into the public theme library.",
    "license": "",
    "source": "21st-dev/magic-mcp",
    "sourceType": "github",
    "commit": "4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847",
    "originalSkillPath": "skills/21st-design-sync/SKILL.md",
    "installedPath": "skills/21st-design-sync",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "21st-registry",
    "name": "21st-registry",
    "description": "Publish your own work to 21st.dev and manage it from the terminal with the `21st` CLI (`@21st-dev/cli`): publish a React component to a team library, publish a CSS theme or a template listing, edit / unpublish / delete your published items, list and reopen existing component work, and read/replace your public profile page (bento board). Triggers when the user says \"publish/share/upload this to 21st\", \"залей в наш регистр\", \"опубликуй компонент/тему/темплейт\", \"share with team\", \"make this reusable\", \"unpublish/edit/delete my component\", \"change its visibility\", \"find/open my old component or draft\", \"найди/открой мой старый компонент или драфт\", \"add this to my 21st profile/bento\", \"update my profile page\", \"обнови мой профиль на 21st\", \"добавь блок в бенто\", \"add controls/knobs to my demo\", \"сделай демо с контролами\". For finding and installing existing items use `21st-cli-use`; for turning a project's design tokens into a theme use `21st-design-sync`.",
    "license": "",
    "source": "21st-dev/magic-mcp",
    "sourceType": "github",
    "commit": "4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847",
    "originalSkillPath": "skills/21st-registry/SKILL.md",
    "installedPath": "skills/21st-registry",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "21st-ui-build",
    "name": "21st-ui-build",
    "description": "Build or substantially change production UI using the current project's design context, existing components, and grounded 21st inspiration. Use when implementing a page, section, component, responsive redesign, or visual polish in an existing web project. Trigger for requests such as \"build this UI\", \"implement this screen\", \"make this page production-ready\", or \"use 21st to create the interface\". Use 21st-ui-explore first when the visual direction is intentionally undecided, and 21st-ui-review for critique-only work.",
    "license": "",
    "source": "21st-dev/magic-mcp",
    "sourceType": "github",
    "commit": "4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847",
    "originalSkillPath": "skills/21st-ui-build/SKILL.md",
    "installedPath": "skills/21st-ui-build",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "21st-ui-explore",
    "name": "21st-ui-explore",
    "description": "Explore and compare multiple meaningfully different UI directions grounded in the current project's design system and 21st inspiration. Use when the user wants options, variants, concepts, a redesign direction, visual experimentation, or is unsure how a new interface should look. Trigger for requests such as \"show me three directions\", \"explore alternatives\", \"what could this page look like\", or \"generate variants\". Do not use for a straightforward implementation with an already-selected direction, or to find and fetch a single component (use 21st-cli-use).",
    "license": "",
    "source": "21st-dev/magic-mcp",
    "sourceType": "github",
    "commit": "4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847",
    "originalSkillPath": "skills/21st-ui-explore/SKILL.md",
    "installedPath": "skills/21st-ui-explore",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "21st-ui-reference",
    "name": "21st-ui-reference",
    "description": "Research how real interfaces solve a UI problem on 21st before designing or changing any screen, section or component, then build from what the references agree on and cite them. Use at the start of UI work and whenever a visual or layout decision needs evidence instead of taste. Trigger for requests such as \"find references\", \"how do others do this\", \"show me examples\", \"what does a good pricing section look like\", \"check 21st first\", or any design task where no reference has been looked at yet. Use 21st-ui-explore to compare several directions and 21st-ui-build to implement a chosen one.",
    "license": "",
    "source": "21st-dev/magic-mcp",
    "sourceType": "github",
    "commit": "4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847",
    "originalSkillPath": "skills/21st-ui-reference/SKILL.md",
    "installedPath": "skills/21st-ui-reference",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "21st-ui-review",
    "name": "21st-ui-review",
    "description": "Review existing UI against the project's design context, accessibility expectations, responsive behavior, interaction quality, and high-confidence production rules. Use for UI audits, design QA, frontend review, accessibility review, consistency checks, or requests to find and safely fix visual defects. Trigger for requests such as \"review this UI\", \"audit this page\", \"find design issues\", \"check responsiveness\", or \"fix obvious UX problems\". Use 21st-ui-build when the request is primarily to create new UI.",
    "license": "",
    "source": "21st-dev/magic-mcp",
    "sourceType": "github",
    "commit": "4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847",
    "originalSkillPath": "skills/21st-ui-review/SKILL.md",
    "installedPath": "skills/21st-ui-review",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "21st-video",
    "name": "21st-video",
    "description": "Create and edit a product, launch, demo, or social video from the current project with 21st video MCP tools. Open the editable project alongside the chat, apply small revision-aware edits, check rendered frames, offer visual variants, and export the result. Use when the user asks for a video, says \"make a launch video for this repo\", \"edit this video\", or points to a selected layer in the 21st video editor. Requires the 21st MCP server.",
    "license": "",
    "source": "21st-dev/magic-mcp",
    "sourceType": "github",
    "commit": "4c9de1cef4d47d37a5a5a02880c93e4a8c3b0847",
    "originalSkillPath": "skills/21st-video/SKILL.md",
    "installedPath": "skills/21st-video",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "agent-design-toolkit",
    "name": "Agent Design Toolkit",
    "description": "Pick the right design tooling for an agent-driven build: Claude design plugins, component libraries, MCP design systems, 3D and animation libraries, and where to find UI references. Use when setting up a project's design stack, when choosing between a component library and hand-built UI, or when installing tools that an AI agent will use to design.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/agent-design-toolkit/SKILL.md",
    "installedPath": "skills/agent-design-toolkit",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "ai-prompt-research",
    "name": "ai-prompt-research",
    "description": "Find the questions people ask about a market, how ChatGPT answers them, and which sites get cited in the answers. Use when the user asks what people ask AI about their niche, wants prompt ideas, or wants to know where their brand is missing before choosing prompts to track. Research only; it never saves tracking or starts answer collection.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/ai-prompt-research/SKILL.md",
    "installedPath": "skills/ai-prompt-research",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "ai-visibility-audit",
    "name": "ai-visibility-audit",
    "description": "Audit how a brand shows up in AI answers about its market and deliver a short report on the few changes most likely to get it mentioned or cited, such as a third-party page to get onto, an owned page to improve, or an access problem to fix. Use when the user asks for an AI visibility audit, a GEO or AEO audit, why AI recommends competitors instead of them, or how to show up in ChatGPT, Gemini or Google AI answers.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/ai-visibility-audit/SKILL.md",
    "installedPath": "skills/ai-visibility-audit",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "apple-design",
    "name": "apple-design",
    "description": "Reviews and improves iOS, macOS, and cross-platform UI/UX designs using Apple's Human Interface Guidelines. Evaluates accessibility, typography, color, layout, navigation, components, dark mode, Liquid Glass, and visual consistency. Supports screenshots, Figma designs, wireframes, and source code. Provides actionable design recommendations.",
    "license": "",
    "source": "dickwu/apple-design-skill",
    "sourceType": "github",
    "commit": "f3379aca87f2c25ce934a121aefc7c1d2e8b0cdb",
    "originalSkillPath": "SKILL.md",
    "installedPath": "skills/apple-design",
    "fileCount": 131,
    "markdownCount": 129,
    "scriptCount": 1,
    "referenceCount": 128
  },
  {
    "id": "astryx",
    "name": "astryx",
    "description": "Astryx, a design system and UI library, is available on this computer through the astryx command; use it when building or changing UI, choosing components, layout, styling or theming, working with a design system, or in any project that depends on @astryxdesign packages or mentions Astryx.",
    "license": "",
    "source": "meta/astryx",
    "sourceType": "github",
    "commit": "2fc63289211378bc0c857d5d94759852d58eff8f",
    "originalSkillPath": "plugins/astryx/skills/astryx/SKILL.md",
    "installedPath": "skills/astryx",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "button-microinteractions",
    "name": "Button Microinteractions",
    "description": "Design and build button hover and press states with personality: liquid arrow, bouncy label, fast-forward fill, side swap, arrow shift, pixel dissolve, arrow reveal, viewfinder, dock, rollover and liquid glass. Use when buttons feel flat, when polishing a hero CTA, or when a component library needs premium hover states that stay accessible and 60fps.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/button-microinteractions/SKILL.md",
    "installedPath": "skills/button-microinteractions",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "competitive-landscape",
    "name": "competitive-landscape",
    "description": "Map SEO market leaders, winning content themes, keyword coverage, backlinks, and strategic gaps.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/competitive-landscape/SKILL.md",
    "installedPath": "skills/competitive-landscape",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "competitor-analysis",
    "name": "competitor-analysis",
    "description": "Analyze one competitor's organic footprint, ranking keywords, content themes, backlinks, and gaps.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/competitor-analysis/SKILL.md",
    "installedPath": "skills/competitor-analysis",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "design-reference-workflow",
    "name": "Design Reference Workflow",
    "description": "Gather references before designing, then remix specific details into something original. Covers the Details MCP workflow (connect, explore 4,000+ animations, remix, direct the AI), a curated index of reference creators and resource sites, and the rules for borrowing without copying. Use at the start of any UI or motion design task, or when a design feels uninspired and needs grounded direction.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/design-reference-workflow/SKILL.md",
    "installedPath": "skills/design-reference-workflow",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "folder-structure",
    "name": "Folder Structure",
    "description": "Set up, copy or audit the folder structure (folder format / layout) for a new project — static website, landing page, portfolio, e-commerce storefront, web app / PWA, or dashboard / admin SPA. Use when starting a project from scratch, scaffolding folders, reorganizing a messy repo, or deciding where new pages, styles, scripts, components, data and assets belong.",
    "license": "© Manav Tyagi. All rights reserved.",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/folder-structure/SKILL.md",
    "installedPath": "skills/folder-structure",
    "fileCount": 2,
    "markdownCount": 2,
    "scriptCount": 0,
    "referenceCount": 1
  },
  {
    "id": "footer-animations",
    "name": "Footer Animations",
    "description": "Design and build footers that reward scrolling instead of just ending the page: frosted-glass slide-over, background reveal, stretching letters, parallax reveal, blurred logo, staircase and hover-image letters. Use when a footer feels static, when a site needs a memorable closing section, or when implementing sticky/scroll-revealed footers that stay readable, accessible and performant.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/footer-animations/SKILL.md",
    "installedPath": "skills/footer-animations",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "geo-optimizer",
    "name": "geo-optimizer",
    "description": "Audit and fix a website for AI search visibility (Generative Engine Optimization). Use when asked to check whether a site or page can be found and cited by ChatGPT Search, Perplexity, Claude or Google AI Overviews, to score it 0-100 with `geo audit`, or to fix robots.txt AI crawler rules, llms.txt, JSON-LD schema, meta tags and citability of the content before publishing.",
    "license": "",
    "source": "Auriti-Labs/geo-optimizer-skill",
    "sourceType": "github",
    "commit": "8c1d632874c256a4dcfc2d3f0fdf83e13d22808f",
    "originalSkillPath": "SKILL.md",
    "installedPath": "skills/geo-optimizer",
    "fileCount": 289,
    "markdownCount": 83,
    "scriptCount": 143,
    "referenceCount": 3
  },
  {
    "id": "gravitas",
    "name": "gravitas",
    "description": "Use for software implementation, debugging, refactoring, review, migration, and other repository-changing engineering work where correctness must be verified. Enforces scoped reconnaissance, adaptive planning, evidence-backed verification, requirement tracking, failure recovery, and budget-aware delegation. Model-agnostic reliability runtime for coding agents -- measured, not claimed.",
    "license": "MIT",
    "source": "udaysharmadev/Gravitas",
    "sourceType": "github",
    "commit": "8fb39476533275a7dab36b7e01b7884b6ec1acbe",
    "originalSkillPath": "skills/gravitas/SKILL.md",
    "installedPath": "skills/gravitas",
    "fileCount": 29,
    "markdownCount": 24,
    "scriptCount": 5,
    "referenceCount": 7
  },
  {
    "id": "hairline-adopt",
    "name": "hairline-adopt",
    "description": "Use when someone has an SVG (an icon, a logo, an illustration) and wants it as a Hairline figure, or runs /hairline-adopt with a file. Reads the drawing, rebuilds its object as an isometric line figure on the engine of @lucasmarkes/hairline, and gives it a gesture that answers the pointer.",
    "license": "",
    "source": "lucasmarkes/hairline",
    "sourceType": "github",
    "commit": "034f4bf9902c6adcf3cf39d82f85e6010cb4e094",
    "originalSkillPath": "skills/hairline-adopt/SKILL.md",
    "installedPath": "skills/hairline-adopt",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "hairline-create",
    "name": "hairline-create",
    "description": "Use when someone asks for a new Hairline figure, or runs /hairline-create with an idea. Draws one isometric line figure that answers the pointer, in the style and on the engine of @lucasmarkes/hairline, and hands it over as a single self-contained HTML file.",
    "license": "",
    "source": "lucasmarkes/hairline",
    "sourceType": "github",
    "commit": "034f4bf9902c6adcf3cf39d82f85e6010cb4e094",
    "originalSkillPath": "skills/hairline-create/SKILL.md",
    "installedPath": "skills/hairline-create",
    "fileCount": 13,
    "markdownCount": 5,
    "scriptCount": 7,
    "referenceCount": 0
  },
  {
    "id": "hallmark",
    "name": "hallmark",
    "description": "Design skill for websites and new pages that look designed, not generated. Use when the user asks to build or design something new, or names Hallmark. Never use it on an existing design unless the user names Hallmark, as in `/hallmark redesign <path>`.",
    "license": "",
    "source": "Nutlope/hallmark",
    "sourceType": "github",
    "commit": "04977e15f3dfd6ee4b74c887dac3eb52665d6c92",
    "originalSkillPath": "skills/hallmark/SKILL.md",
    "installedPath": "skills/hallmark",
    "fileCount": 182,
    "markdownCount": 101,
    "scriptCount": 10,
    "referenceCount": 151
  },
  {
    "id": "hero-section-patterns",
    "name": "Hero Section Patterns",
    "description": "Design hero sections that don't read as AI-generated: editorial headline, kinetic wordmark, product in motion, interactive scene, split reveal, oversized type with media, and scroll-cued hero. Use when building a landing page hero, when a generated layout feels generic, or when choosing imagery, type scale and motion for the first screen.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/hero-section-patterns/SKILL.md",
    "installedPath": "skills/hero-section-patterns",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "keyword-clustering",
    "name": "keyword-clustering",
    "description": "Cluster keywords by intent and map them to existing or proposed pages.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/keyword-clustering/SKILL.md",
    "installedPath": "skills/keyword-clustering",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "keyword-research",
    "name": "keyword-research",
    "description": "Discover keyword opportunities, evaluate metrics and SERPs, and save/tag promising terms.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/keyword-research/SKILL.md",
    "installedPath": "skills/keyword-research",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "light-tunnel",
    "name": "LightTunnel backdrop",
    "description": "Reuse React Bits' LightTunnel (swirling fibre-optic tunnel with comet pulses, cursor steering and click surge) as a site backdrop or framed intro stage. Use when a project wants the LightTunnel light effect, its props/colors, the React Bits install command `npx shadcn@latest add @react-bits/LightTunnel-JS-CSS`, or Wallora's vanilla WebGL2 port and glass-stage clip reveal. For the older red/wine Prism effect use the `prism` skill instead.",
    "license": "",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/light-tunnel/SKILL.md",
    "installedPath": "skills/light-tunnel",
    "fileCount": 5,
    "markdownCount": 1,
    "scriptCount": 1,
    "referenceCount": 4
  },
  {
    "id": "lightfall",
    "name": "Lightfall backdrop",
    "description": "Reuse manavportfolio.in's Lightfall WebGL2 shader backdrop (falling red light streaks with bloom, twinkle and a dark wine glow) as a full-page animated background. Use when a project wants the portfolio's exact background, its config knobs (colors, speed, density, bloom, glow, opacity), or the vanilla engine extracted from the portfolio's js/common-ui.js.",
    "license": "",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/lightfall/SKILL.md",
    "installedPath": "skills/lightfall",
    "fileCount": 3,
    "markdownCount": 1,
    "scriptCount": 1,
    "referenceCount": 2
  },
  {
    "id": "link-prospecting",
    "name": "link-prospecting",
    "description": "Find link prospects, discover contact paths, and draft outreach from SERPs and backlink signals.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/link-prospecting/SKILL.md",
    "installedPath": "skills/link-prospecting",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "loading-animations",
    "name": "Loading Animations",
    "description": "Design and build loaders worth waiting for: CSS 3D card-deck fans, ring carousels, deal-and-flip sequences and loader-to-hero handoffs. Use when a page needs a branded loading state, when a spinner feels cheap, or when building a hero that unfolds out of a preloader with plain CSS 3D and React.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/loading-animations/SKILL.md",
    "installedPath": "skills/loading-animations",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "local-seo",
    "name": "local-seo",
    "description": "Audit a Google Business Profile, compare it to local competitors, and map Maps visibility around a location.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/local-seo/SKILL.md",
    "installedPath": "skills/local-seo",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "menu-animations",
    "name": "Menu Animations",
    "description": "Build memorable full-screen menus and navigation animations: circle reveal, pill expand, morphing nav, layered drawers, push drawers, diagonal full-screen menus, page drop and push-down patterns. Use when a site's menu is a plain burger list, when implementing a full-screen overlay menu, or when the navigation itself should feel like part of the design.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/menu-animations/SKILL.md",
    "installedPath": "skills/menu-animations",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "motion-effects",
    "name": "Motion Effects",
    "description": "Name, choose and implement web motion effects: zoom-through, pop-in, liquid transition, count-up, particles, mask transition, kinetic typography, shape morph, parallax, glitch, burst, shape transition, typewriter, motion trail, flip, liquid motion, line draw, overshoot, light sweep and impact shake. Use when adding animation to a page, when a brief says \"make it feel premium\", or when deciding whether an effect should be CSS, canvas or WebGL.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/motion-effects/SKILL.md",
    "installedPath": "skills/motion-effects",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "openseo-seo-audit",
    "name": "openseo-seo-audit",
    "description": "Audit a website, investigate its real search opportunities, and deliver a short data-backed report on the few changes most likely to grow organic traffic that converts.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/seo-audit/SKILL.md",
    "installedPath": "skills/openseo-seo-audit",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "page-transitions",
    "name": "Page Transitions",
    "description": "Design and implement page-to-page transitions that feel deliberate: blue scribble, fade and sweep, color stack, diagonal clip reveal, bending images, clip reveal and logo cover. Use when navigating between pages should be part of the experience, when building an SPA or multi-page site with the View Transitions API, or when a client wants \"premium\" navigation without slowing the site down.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/page-transitions/SKILL.md",
    "installedPath": "skills/page-transitions",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "premium-web-effects",
    "name": "Premium Web Effects",
    "description": "Build the ten effects that make a site feel expensive - exploded product view, before/after hero, liquid distortion, particle portrait, dither explosion, magnetic type, spotlight reveal, gravity headline, infinite zoom and split-flap headline - plus scroll-driven shader effects. Use when a landing page needs a signature interaction, when choosing between CSS, canvas and WebGL, or when a \"wow\" effect must stay fast and accessible.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/premium-web-effects/SKILL.md",
    "installedPath": "skills/premium-web-effects",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "prism",
    "name": "Prism backdrop",
    "description": "Reuse Wallora's archived Prism WebGL2 backdrop (vanilla port of React Bits Prism) as a full-page animated background or framed intro stage. Use when a project needs the red/wine Prism light, its glass-stage clip reveal, fallback gradient, pointer tilt, or reduced-motion behavior.",
    "license": "",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/prism/SKILL.md",
    "installedPath": "skills/prism",
    "fileCount": 3,
    "markdownCount": 1,
    "scriptCount": 1,
    "referenceCount": 2
  },
  {
    "id": "project-licensing",
    "name": "Project Licensing",
    "description": "Choose and install the right license for a new or existing project - ManavPortfolio Proprietary, PolyForm Noncommercial, CC BY-NC or CC BY-NC-ND - with LICENSE and NOTICE files, the manavportfolio.in ownership line, client-work exceptions and third-party credits. Use when starting a project, publishing a repo, adding icons or illustrations, or deciding whether others may reuse the work.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/project-licensing/SKILL.md",
    "installedPath": "skills/project-licensing",
    "fileCount": 5,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 4
  },
  {
    "id": "react-bits",
    "name": "React Bits",
    "description": "Reuse React Bits animated components, backgrounds, text animations and micro-interactions in React apps — 240 components across Animations, Backgrounds, Components, Micro and TextAnimations, installed with the shadcn CLI (@react-bits/<Name>-TS-TW) or copied from the bundled sources. Use when a project wants a React Bits effect (SplitText, BlurText, LightTunnel, Prism, Magnet, CountUp, TiltedCard), its install command, props, or source files to copy or port.",
    "license": "MIT + Commons Clause",
    "source": "DavidHDev/react-bits",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/react-bits/SKILL.md",
    "installedPath": "skills/react-bits",
    "fileCount": 469,
    "markdownCount": 3,
    "scriptCount": 0,
    "referenceCount": 467
  },
  {
    "id": "seo",
    "name": "seo",
    "description": "Comprehensive SEO analysis for any website or business type. Full site audits, single-page analysis, technical SEO (crawlability, indexability, Core Web Vitals with INP), schema markup, content quality (E-E-A-T), image optimization, sitemap analysis, and GEO for AI Overviews/ChatGPT/Perplexity. Industry detection for SaaS, e-commerce, local, publishers, agencies. Triggers on: SEO, audit, schema, Core Web Vitals, sitemap, E-E-A-T, AI Overviews, GEO, technical SEO, content quality, page speed. Use this hub only when the SEO domain is clear and the requested workflow is not; otherwise use the specific seo-* skill.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo/SKILL.md",
    "installedPath": "skills/seo",
    "fileCount": 19,
    "markdownCount": 18,
    "scriptCount": 0,
    "referenceCount": 17
  },
  {
    "id": "seo-agentic",
    "name": "seo-agentic",
    "description": "Audit and fix agent readiness: the Lighthouse Agentic Browsing fraction, accessibility tree for agents, robots.txt and Content-Signal for AI agents, WAF treatment of agent traffic, llms.txt, Markdown delivery, ai-catalog.json, /.well-known discovery files, and WebMCP tools. Use when the user asks whether AI agents can use or browse the site, or about llms.txt or WebMCP. Exclude AI citability and brand signals (seo-geo) and commerce protocol depth (seo-ecommerce).",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-agentic/SKILL.md",
    "installedPath": "skills/seo-agentic",
    "fileCount": 8,
    "markdownCount": 7,
    "scriptCount": 0,
    "referenceCount": 6
  },
  {
    "id": "seo-audit",
    "name": "seo-audit",
    "description": "Run a full-site SEO audit and return a scored, prioritized report. Use only for site-wide checks; use seo-page for one URL or seo-technical for a technical-only review.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-audit/SKILL.md",
    "installedPath": "skills/seo-audit",
    "fileCount": 3,
    "markdownCount": 2,
    "scriptCount": 0,
    "referenceCount": 1
  },
  {
    "id": "seo-backlinks",
    "name": "seo-backlinks",
    "description": "Analyze a site's backlink profile, anchors, toxic signals, competitors, gaps, and disavow candidates. Use only when links or referring domains are the requested focus.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-backlinks/SKILL.md",
    "installedPath": "skills/seo-backlinks",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-bing",
    "name": "seo-bing",
    "description": "Bing Webmaster Tools + IndexNow extension. Microsoft Copilot citations are fed by the Bing index; this skill makes Bing visibility, link data, and IndexNow URL submission first-class.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-bing/SKILL.md",
    "installedPath": "skills/seo-bing",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-cluster",
    "name": "seo-cluster",
    "description": "Cluster keywords by SERP overlap and design hub-and-spoke content architecture with internal links. Use for planning; `/seo cluster execute` then writes the posts with claude-blog's blog-write skill when it is installed, or content briefs when it is not.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-cluster/SKILL.md",
    "installedPath": "skills/seo-cluster",
    "fileCount": 5,
    "markdownCount": 4,
    "scriptCount": 0,
    "referenceCount": 3
  },
  {
    "id": "seo-coach",
    "name": "seo-coach",
    "description": "Enter a friendly OpenSEO coach mode that explains workflows, recommends next steps, and helps users use agents, web search, scraping, and MCP data effectively.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/seo-coach/SKILL.md",
    "installedPath": "skills/seo-coach",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-competitor-pages",
    "name": "seo-competitor-pages",
    "description": "Generate SEO-optimized competitor comparison and alternatives pages. Covers \"X vs Y\" layouts, \"alternatives to X\" pages, feature matrices, schema markup, and conversion optimization. Use when user says \"comparison page\", \"vs page\", \"alternatives page\", \"competitor comparison\", \"X vs Y\", \"versus\", \"compare competitors\", or \"alternative to\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-competitor-pages/SKILL.md",
    "installedPath": "skills/seo-competitor-pages",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-content",
    "name": "seo-content",
    "description": "Evaluate page content for usefulness, E-E-A-T, readability, thinness, and AI citation readiness, plus last-mile draft cleanup (AI-typical phrasing and invisible Unicode watermark characters). Use for content-only analysis, not full-page technical checks.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-content/SKILL.md",
    "installedPath": "skills/seo-content",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-content-brief",
    "name": "seo-content-brief",
    "description": "Generate competitive SEO content briefs with per-section word counts, competitor scoring, keyword placement guidance, and page-type templates. Supports both new page briefs and improve-existing-page briefs. Use when user says \"content brief\", \"write a brief\", \"content outline\", \"blog brief\", \"service page brief\", \"brief for\", \"writing brief\", \"content plan\", or \"outline for\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-content-brief/SKILL.md",
    "installedPath": "skills/seo-content-brief",
    "fileCount": 5,
    "markdownCount": 4,
    "scriptCount": 0,
    "referenceCount": 3
  },
  {
    "id": "seo-dataforseo",
    "name": "seo-dataforseo",
    "description": "Live SEO data via DataForSEO MCP server: SERP analysis, keyword research (volume, difficulty, intent, trends), backlink profiles, on-page analysis, competitor and content analysis, business listings, AI visibility (LLM mention tracking), and domain analytics. Requires DataForSEO extension installed. Use when user says \"dataforseo\", \"live SERP\", \"keyword volume\", \"backlink data\", \"AI visibility check\", or \"real search data\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-dataforseo/SKILL.md",
    "installedPath": "skills/seo-dataforseo",
    "fileCount": 4,
    "markdownCount": 3,
    "scriptCount": 0,
    "referenceCount": 2
  },
  {
    "id": "seo-drift",
    "name": "seo-drift",
    "description": "SEO drift monitoring: capture baselines of SEO-critical elements, detect changes, and track regressions over time. Git for SEO: baseline, diff, and track changes to your on-page SEO. Use when user says \"SEO drift\", \"baseline\", \"track changes\", \"did anything break\", \"SEO regression\", \"compare SEO\", \"before and after\", \"monitor SEO changes\", or \"deployment check\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-drift/SKILL.md",
    "installedPath": "skills/seo-drift",
    "fileCount": 2,
    "markdownCount": 2,
    "scriptCount": 0,
    "referenceCount": 1
  },
  {
    "id": "seo-ecommerce",
    "name": "seo-ecommerce",
    "description": "Analyze ecommerce SEO across product pages, product schema, Shopping visibility, marketplace signals, and keyword gaps. Use only for stores, catalogs, or product listings.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-ecommerce/SKILL.md",
    "installedPath": "skills/seo-ecommerce",
    "fileCount": 3,
    "markdownCount": 3,
    "scriptCount": 0,
    "referenceCount": 2
  },
  {
    "id": "seo-flow",
    "name": "seo-flow",
    "description": "FLOW framework integration: evidence-led SEO using the Find → Leverage → Optimize → Win loop. Surfaces stage-specific AI prompts from the FLOW knowledge base (41 prompts, CC BY 4.0). Use when user says \"FLOW\", \"FLOW framework\", \"seo flow\", \"evidence-led SEO\", \"find leverage optimize win\", or wants stage-specific SEO prompts.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-flow/SKILL.md",
    "installedPath": "skills/seo-flow",
    "fileCount": 46,
    "markdownCount": 45,
    "scriptCount": 0,
    "referenceCount": 45
  },
  {
    "id": "seo-geo",
    "name": "seo-geo",
    "description": "Audit and improve content for AI Overviews and answer engines, including citability, entity clarity, crawler access, brand signals, and passage structure. Use when the user asks about AI Overviews, AI Mode, ChatGPT, Perplexity or Gemini citations, GEO, or AI search visibility.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-geo/SKILL.md",
    "installedPath": "skills/seo-geo",
    "fileCount": 5,
    "markdownCount": 4,
    "scriptCount": 0,
    "referenceCount": 3
  },
  {
    "id": "seo-google",
    "name": "seo-google",
    "description": "Google SEO APIs: Search Console (Search Analytics, URL Inspection, Sitemaps), PageSpeed Insights v5, CrUX field data with 25-week history, Indexing API v3, and GA4 organic traffic. Provides real Google field data for Core Web Vitals, indexation status, search performance, and organic traffic trends. Use when user says \"search console\", \"GSC\", \"PageSpeed\", \"CrUX\", \"field data\", \"indexing API\", \"GA4 organic\", \"URL inspection\", or \"real CWV data\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-google/SKILL.md",
    "installedPath": "skills/seo-google",
    "fileCount": 17,
    "markdownCount": 16,
    "scriptCount": 0,
    "referenceCount": 12
  },
  {
    "id": "seo-hreflang",
    "name": "seo-hreflang",
    "description": "Hreflang and international SEO audit, validation, and generation. Detects common mistakes, validates language/region codes, and generates correct hreflang implementations. Use when user says \"hreflang\", \"i18n SEO\", \"international SEO\", \"multi-language\", \"multi-region\", or \"language tags\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-hreflang/SKILL.md",
    "installedPath": "skills/seo-hreflang",
    "fileCount": 6,
    "markdownCount": 5,
    "scriptCount": 0,
    "referenceCount": 4
  },
  {
    "id": "seo-image-gen",
    "name": "seo-image-gen",
    "description": "AI image generation for SEO assets: OG/social preview images, blog hero images, schema images, product photography, infographics. Powered by Gemini via nanobanana-mcp. Requires banana extension installed. Use when the user wants an SEO asset and says \\\"OG image\\\", \\\"social preview\\\", \\\"hero image\\\", \\\"blog image\\\", \\\"product photo\\\", \\\"infographic\\\", \\\"seo image\\\", \\\"image-gen\\\", \\\"favicon\\\", \\\"schema image\\\", or \\\"pinterest pin\\\". Not for general artwork, banners, or thumbnails unrelated to SEO.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-image-gen/SKILL.md",
    "installedPath": "skills/seo-image-gen",
    "fileCount": 11,
    "markdownCount": 10,
    "scriptCount": 0,
    "referenceCount": 9
  },
  {
    "id": "seo-images",
    "name": "seo-images",
    "description": "Image optimization analysis for SEO and performance. Checks alt text, file sizes, formats, responsive images, lazy loading, CLS prevention, image SERP rankings (via DataForSEO), and image file optimization (WebP/AVIF conversion, IPTC/XMP metadata injection). Use when user says \"image optimization\", \"alt text\", \"image SEO\", \"image size\", \"image audit\", \"optimize images\", \"image metadata\", \"image SERP\", \"convert to webp\", or \"image file optimize\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-images/SKILL.md",
    "installedPath": "skills/seo-images",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-local",
    "name": "seo-local",
    "description": "Audit local SEO, including Google Business Profile, NAP consistency, citations, reviews, local schema, location pages, and multi-location structure. Use when the user asks about local SEO, a local business, the map pack, or a GBP profile; use seo-maps for geo-grid rank tracking.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-local/SKILL.md",
    "installedPath": "skills/seo-local",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-maps",
    "name": "seo-maps",
    "description": "Maps intelligence for local SEO: geo-grid rank tracking, GBP profile auditing via API, review intelligence across Google/Tripadvisor/Trustpilot, cross-platform NAP verification, competitor radius mapping, and LocalBusiness schema generation. Three tiers: free (Overpass + Geoapify), DataForSEO, and DataForSEO + Google. Use when user says \"maps\", \"geo-grid\", \"rank tracking\", \"GBP audit\", \"review velocity\", \"competitor radius\", or \"SoLV\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-maps/SKILL.md",
    "installedPath": "skills/seo-maps",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-page",
    "name": "seo-page",
    "description": "Analyze one supplied URL across on-page, content, technical metadata, schema, images, and performance. Use only for a single-page review.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-page/SKILL.md",
    "installedPath": "skills/seo-page",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-plan",
    "name": "seo-plan",
    "description": "Strategic SEO planning for new or existing websites. Industry-specific templates, competitive analysis, content strategy, and implementation roadmap. Use when user says \"SEO plan\", \"SEO strategy\", \"SEO planning\", \"content strategy\", \"keyword strategy\", \"content calendar\", \"site architecture\", or \"SEO roadmap\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-plan/SKILL.md",
    "installedPath": "skills/seo-plan",
    "fileCount": 8,
    "markdownCount": 7,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-posthog",
    "name": "seo-posthog",
    "description": "PostHog MCP extension. PostHog analytics as a GA4 alternative or complement. Organic traffic, landing pages, device / country breakdowns, referrers, via the PostHog MCP server. Triggers on \"PostHog\", \"posthog analytics\", \"GA4 alternative\", \"product analytics SEO\".",
    "license": "",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-posthog/SKILL.md",
    "installedPath": "skills/seo-posthog",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-programmatic",
    "name": "seo-programmatic",
    "description": "Programmatic SEO planning and analysis for pages generated at scale from data sources. Covers template engines, URL patterns, internal linking automation, thin content safeguards, and index bloat prevention. Use when user says \"programmatic SEO\", \"pages at scale\", \"dynamic pages\", \"template pages\", \"generated pages\", or \"data-driven SEO\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-programmatic/SKILL.md",
    "installedPath": "skills/seo-programmatic",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-project-setup",
    "name": "seo-project-setup",
    "description": "Populate a project's shared OpenSEO context — site scope, goals, positioning, competitors, key pages, and preferences — plus MCP checks and Search Console intake.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/seo-project-setup/SKILL.md",
    "installedPath": "skills/seo-project-setup",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-report",
    "name": "seo-report",
    "description": "Write and save an OpenSEO report as one self-contained HTML page. Use when a skill has finished its research, and whenever the user asks for a report, check-in, or summary, or names a report template.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/seo-report/SKILL.md",
    "installedPath": "skills/seo-report",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-schema",
    "name": "seo-schema",
    "description": "Detect, validate, or generate Schema.org JSON-LD for a supplied page or entity. Use only when structured data or rich-result markup is requested.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-schema/SKILL.md",
    "installedPath": "skills/seo-schema",
    "fileCount": 3,
    "markdownCount": 2,
    "scriptCount": 0,
    "referenceCount": 1
  },
  {
    "id": "seo-shopify",
    "name": "seo-shopify",
    "description": "Uncapped, sitemap-complete crawl of a Shopify storefront using the merchant's Crawler Access signature from a project-local .shopify-env, feeding the standard seo-audit pipeline. Use when the user says 'Shopify audit', 'crawl the whole store', 'Crawler access', 'signature-agent', 'web-bot-auth', 'rate limited while crawling', or audits a host listed in .shopify-env.",
    "license": "",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-shopify/SKILL.md",
    "installedPath": "skills/seo-shopify",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-sitemap",
    "name": "seo-sitemap",
    "description": "Analyze existing XML sitemaps or generate new ones with industry templates. Validates format, URLs, and structure. Use when user says \"sitemap\", \"generate sitemap\", \"sitemap issues\", or \"XML sitemap\".",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-sitemap/SKILL.md",
    "installedPath": "skills/seo-sitemap",
    "fileCount": 2,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "seo-sxo",
    "name": "seo-sxo",
    "description": "Diagnose search-experience and intent mismatches using SERP page types, user stories, and persona scoring. Use when ranking problems appear intent- or layout-driven.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-sxo/SKILL.md",
    "installedPath": "skills/seo-sxo",
    "fileCount": 5,
    "markdownCount": 5,
    "scriptCount": 0,
    "referenceCount": 4
  },
  {
    "id": "seo-technical",
    "name": "seo-technical",
    "description": "Audit technical SEO across crawlability, indexability, security, URLs, mobile, Core Web Vitals, rendering, structured data, and IndexNow. Use when the user asks for a technical SEO audit or about crawling, indexing, rendering, or site speed. Exclude content strategy and backlinks.",
    "license": "MIT",
    "source": "AgriciDaniel/claude-seo",
    "sourceType": "github",
    "commit": "b209a0976b2bf5b1363c537c2505a53c2680316f",
    "originalSkillPath": "skills/seo-technical/SKILL.md",
    "installedPath": "skills/seo-technical",
    "fileCount": 3,
    "markdownCount": 2,
    "scriptCount": 0,
    "referenceCount": 1
  },
  {
    "id": "service-section-patterns",
    "name": "Service Section Patterns",
    "description": "Design service and offering sections that avoid the generic three-cards-with-icons layout: unfolding rows, diagonal entrances, horizontal expansion, stacking rows, vertical expansion with parallax, hover image reveals, cursor-follow images, notepad cards, shuffle stacks, playing cards and folding rows. Use when building a \"what we do\" section, an agency services list, or any list of offerings that should feel crafted instead of templated.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/service-section-patterns/SKILL.md",
    "installedPath": "skills/service-section-patterns",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "setup-openseo",
    "name": "setup-openseo",
    "description": "Set up OpenSEO in the current AI agent. Use when a user pastes the OpenSEO installation prompt or asks to connect its plugin, MCP, and skills.",
    "license": "",
    "source": "every-app/open-seo",
    "sourceType": "github",
    "commit": "e00d5d6a1d06842a056f7cb75c858d6cc7c7c6e9",
    "originalSkillPath": ".agents/skills/setup-openseo/SKILL.md",
    "installedPath": "skills/setup-openseo",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "sliced-letters",
    "name": "Sliced Letters",
    "description": "Build the sliced-letter wordmark used by the manavportfolio.in preloader (each glyph rebuilt from stacked horizontal slices that slide in from alternating directions and disperse on exit). Use when a project wants that exact loader, a sliced/glitch text entrance, or the reusable window.initSlicedLetters(container, text, options) primitive.",
    "license": "© Manav Tyagi. All rights reserved.",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/sliced-letters/SKILL.md",
    "installedPath": "skills/sliced-letters",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "text-animations",
    "name": "Text Animations",
    "description": "Build 18 text effects that make headlines move: split flap, typewriter, scramble decode, mask rise, gradient flow, word stagger, variable weight, marker highlight, count-up, rotating word, scroll reveal, outline-to-fill, RGB glitch, text on a path, squiggle underline, 3D extrude, text mask and strike-and-replace. Use when a headline needs motion, when building a hero or section title, or when deciding which text effect fits a brand.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/text-animations/SKILL.md",
    "installedPath": "skills/text-animations",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "theme-switching",
    "name": "Theme Switching",
    "description": "Build a dark/light theme toggle that is a joy to use: token-based themes, no-flash first paint, system preference, persisted choice, and an animated circular reveal with the View Transitions API. Use when adding a theme switch, when a toggle causes a white flash, or when the theme change itself should be a designed moment.",
    "license": "CC BY-NC 4.0",
    "source": "manavportfolio/rull-book",
    "sourceType": "local",
    "commit": "",
    "originalSkillPath": "skills/theme-switching/SKILL.md",
    "installedPath": "skills/theme-switching",
    "fileCount": 1,
    "markdownCount": 1,
    "scriptCount": 0,
    "referenceCount": 0
  },
  {
    "id": "unslop",
    "name": "unslop",
    "description": "Turns vibecoded, AI-looking UI into a designed interface with its own character. Finds a direction from the product itself, then fixes spacing, color, icons, copy, type, layout, details, visuals and motion in that order, and can generate a real hero visual with an image tool when one is available. Use when the user asks to unslop, polish, clean up or redesign a screen so it stops looking AI-generated, or when a UI shows the usual tells like purple gradients, glows, gradient text, emoji labels, \"New ✨\" badges, glossy blobs, uppercase tracked labels, pulsing elements or uneven spacing. Works on React, Tailwind, HTML and CSS, for dashboards, apps and landing pages.",
    "license": "CC-BY-4.0",
    "source": "heydamir/unslop",
    "sourceType": "github",
    "commit": "3e8d27c9469ea62fd28fff3a03a9c76f47e3d174",
    "originalSkillPath": "skills/unslop/SKILL.md",
    "installedPath": "skills/unslop",
    "fileCount": 17,
    "markdownCount": 8,
    "scriptCount": 3,
    "referenceCount": 12
  }
]
```
