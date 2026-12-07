---
name: awwwards-anti-slop
description: >-
  Generate Awwwards-level, luxury editorial web experiences and one-shot master prompts
  using the 5-Pillar Anti-Slop Visual and Motion Engineering Framework. Use whenever
  the user asks to design a premium or editorial website, craft a single-shot prompt
  for external AI builders (such as Argon or Sonnet), enforce anti-slop visual restraint,
  or build a 4-file zero-server web architecture with 60fps GPU motion.
---

# Awwwards Anti-Slop Architect

Engineer gallery-grade, luxury editorial web experiences and high-precision one-shot prompts by replacing vague aesthetic adjectives with **measurable structural, typographic, and motion constraints**.

## When to Use

- Designing or prompting a high-craft, luxury, editorial, or Awwwards-style website or interactive portfolio.
- Preparing a single-shot (one-turn) master prompt for stateless AI coding models where iterative back-and-forth is limited.
- Auditing or refactoring generic AI-generated web layouts to eliminate visual clichés ("AI slop") and enforce clean 4-file zero-server architecture.

---

## The 5 Pillars of Anti-Slop Luxury Web Engineering

| Pillar | Anti-Slop Problem | Architectural Mandate |
|---|---|---|
| **1. Multimodal DNA Extraction** | Relying solely on text adjectives causes models to revert to generic SaaS layouts. | When reference screenshots are provided, extract spatial whitespace ratios, typographic contrast, border weight, and editorial pacing first, then encode them into CSS tokens before writing markup. |
| **2. Whitespace & Optical Typography** | Overcrowded grids, heavy drop shadows, and default tracking feel cheap and templated. | Enforce 40–50% negative space, 1px hairline borders (`--border`) instead of blurred shadows, a strict **90 / 8 / 2 color ratio** (90% neutral canvas, 8% deep ink, 2% single refined accent), tight display tracking (`-0.03em`), and `tabular-nums` on numbers. |
| **3. Calibrated Signature Experience** | Stacking random bounce effects or scroll-jacking degrades usability and frame rate. | Engineer one subject-driven interactive choreography using **only GPU-composited properties** (`transform`, `opacity`, `clip-path`) with high-inertia easing (`cubic-bezier(0.16, 1, 0.3, 1)`). Never hijack native scrolling. |
| **4. Principal-Grade Code Separation** | Hardcoded hex colors, heavy CDN frameworks, and broken external image links ruin maintainability. | Separate code into **4 modular files** (`index.html`, `tokens.css`, `core.css`, `app-config.js`) using CSS `@layer`, 100% `:root` variables, decoupled JS content dictionaries, and procedural SVG/Canvas artwork fallbacks. |
| **5. Pre-Output Engineering Gate** | Truncated code blocks (`// ... rest of code`) and broken mobile viewports waste single-shot turns. | Require a self-audit before output verifying zero omitted lines, 360px mobile re-architecture, >= 44px tap targets, WCAG AA contrast, and `prefers-reduced-motion` support. |

---

## Workflow Steps

### Step 1 — Lock Project Constraints (One-Way Doors)
Define before generating code or prompts:
- Brand name & domain positioning
- Primary conversion goal
- UI copy language
- Target file structure

### Step 2 — Select Visual DNA Tokens

**Typography pairs:**
- Display: `Instrument Serif`, `Cormorant Garamond`, `Space Grotesk`, or `Nunito`
- Body sans: `Plus Jakarta Sans` or `Inter`
- Metadata / mono: `JetBrains Mono`

**Color system:** Apply the **90 / 8 / 2 ratio**
- 90% → neutral canvas (`--color-canvas`)
- 8% → deep ink (`--color-ink`)
- 2% → single refined accent (`--color-accent`)

### Step 3 — Assemble or Execute the Master Wrapper Prompt
Use the template in `rules/one-shot-prompt.md` when generating a prompt for external models, or execute the 4-file architecture directly when building in-session.

### Step 4 — Verify Against the 5 Engineering Gates
Confirm before output:
- [ ] Zero broken assets (procedural SVG/Canvas fallbacks for all images)
- [ ] 360px/375px responsive integrity verified (zero horizontal overflow)
- [ ] Keyboard / ARIA accessibility complete
- [ ] All content data decoupled in `app-config.js`
- [ ] 100% complete file output — no truncated blocks

---

## Anti-Slop Checklist (Audit Mode)

Use when refactoring existing AI-generated layouts:

- [ ] Remove all `box-shadow` with blur > 0 → replace with `--border` hairlines
- [ ] Remove all hardcoded hex values → migrate to `:root` token references
- [ ] Remove all `@keyframes` on `width`, `height`, `top`, `left`, `margin` → GPU properties only
- [ ] Remove all scroll-event listeners that set `scrollTop` or `window.scrollTo` → native scroll
- [ ] Remove all CDN framework imports (Bootstrap, Tailwind CDN, Material UI CDN) → custom tokens
- [ ] Replace all deprecated external placeholder URLs with procedural `<svg>`, `<canvas>`, or verified local assets
- [ ] Audit `font-weight`: display headings `<= 300` or `>= 700` only (no medium-weight headline soup)
- [ ] Audit color count: maximum 3 named colors in use at any one time
- [ ] Verify negative space: at least 40% of every section is empty canvas
- [ ] Verify `tabular-nums` applied to all numeric data points
