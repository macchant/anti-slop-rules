# 5-Pillar Master One-Shot Prompt & 4-File Blueprint

Distilled from `awwwards-anti-slop` for stateless AI coding sessions where you want complete, modular, production-ready output in one turn.

## 4-File Zero-Server Architecture
```text
<project-slug>/
├── index.html      # Semantic markup only — no inline styles or scripts
├── tokens.css      # All :root CSS custom properties (design tokens)
├── core.css        # Layout, typography, motion — @layer structured
└── app-config.js   # Content dictionary + config, decoupled from DOM
```

## Starter `tokens.css`
```css
:root {
  /* Color — 90 / 8 / 2 ratio */
  --color-canvas:  #F5F3EE;
  --color-ink:     #0F0F0E;
  --color-accent:  #C8A96E;

  /* Typography */
  --font-display:  'Instrument Serif', Georgia, serif;
  --font-body:     'Plus Jakarta Sans', system-ui, sans-serif;
  --font-mono:     'JetBrains Mono', monospace;

  /* Tracking */
  --tracking-display: -0.03em;
  --tracking-body:     0.01em;

  /* Borders — hairline only */
  --border: 1px solid rgba(15, 15, 14, 0.12);

  /* Motion — GPU-only */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-reveal: 900ms;
}
```

## Copy-Paste One-Shot Prompt Template
```text
You are a principal front-end engineer specializing in gallery-grade editorial web experiences.

PROJECT: [Brand Name] — [One-line positioning statement]
GOAL: [Primary conversion action]
LANGUAGE: [UI copy language]

ARCHITECTURE: 4 files — index.html, tokens.css, core.css, app-config.js
- index.html: semantic markup only, zero inline styles or scripts
- tokens.css: ALL design tokens as :root CSS custom properties
- core.css: layout + typography + motion using CSS @layer
- app-config.js: content dictionary + animation config, decoupled from DOM

DESIGN SYSTEM:
- Color ratio: 90% canvas [hex] / 8% ink [hex] / 2% accent [hex]
- Display font: [Instrument Serif | Cormorant Garamond | Space Grotesk | Nunito]
- Body font: [Plus Jakarta Sans | Inter]
- Mono font: JetBrains Mono (metrics, tabular data)
- Display tracking: -0.03em
- Borders: 1px hairline only — no heavy blurred shadows
- Whitespace: 40–50% negative space on every viewport

MOTION:
- One signature interaction: [describe subject-driven choreography]
- GPU-only properties: transform, opacity, clip-path
- Easing: cubic-bezier(0.16, 1, 0.3, 1)
- NO scroll hijacking — native scroll only
- prefers-reduced-motion: disable all transitions

PRE-OUTPUT SELF-AUDIT:
1. Confirm zero truncated code blocks ("// ... rest of code")
2. Confirm 375px mobile layout integrity (zero horizontal overflow)
3. Confirm >= 44px tap targets on all interactive elements
4. Confirm WCAG AA contrast ratios (>= 4.5:1)
5. Confirm prefers-reduced-motion compliance
6. Confirm zero deprecated source.unsplash.com URLs
```
