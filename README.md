# Anti-Slop Rules & Toolkit

**Opinionated UI/UX design, mobile geometry, and frontend engineering rules distilled from [RiffDeck](https://github.com/macchant/Riffdeck), [Prompt Architect v3.0](https://github.com/macchant/landingpage-generator), and Antigravity design workflows.**

![License](https://img.shields.io/badge/License-MIT-blue)

## Repository Structure

```text
anti-slop-rules/
├── ANTI_SLOP_RULES.md                # Complete master rulebook (drop-in AGENTS.md / GEMINI.md)
├── rules/
│   ├── ui-ux-geometry.md             # Containers, sticky header offsets, tables, Playwright gate
│   ├── tells-checklist.md            # Dated AI-slop tells registry (Waves 1–3, structural, copy, motion)
│   ├── juror-critique.md             # 14-pass visual screenshot rubric & scoring caps
│   └── one-shot-prompt.md            # 5-pillar prompt template + 4-file token architecture
├── skills/
│   └── awwwards-anti-slop/SKILL.md   # Installable Antigravity / Claude Code skill
├── scripts/
│   └── dom-geometry-check.mjs        # Zero-dependency DOM overflow, nav & tap-target audit
└── LICENSE
```

## How to Use

### Option 1 — Drop-in Project Rules
Copy [ANTI_SLOP_RULES.md](ANTI_SLOP_RULES.md) (or any file from [rules/](rules/)) into your project as `AGENTS.md`, `GEMINI.md`, or `.cursorrules`.

### Option 2 — Install as an Agent Skill
Copy `skills/awwwards-anti-slop/` into your global or project skills folder:
- Antigravity: `~/.gemini/config/skills/awwwards-anti-slop/`
- Claude Code / generic: `~/.claude/skills/awwwards-anti-slop/`

### Option 3 — DOM Geometry Check
Import `auditDomGeometry` from [scripts/dom-geometry-check.mjs](scripts/dom-geometry-check.mjs) inside Playwright or run it in browser DevTools across `375px`, `1200px`, and `1440px`.

## Credits & References
- **RiffDeck** & **Prompt Architect v3.0** — real-world offline PWA, dual-theme contrast, and mobile ergonomics learnings.
- **Awwwards Anti-Slop Architect** & **UI/UX Geometry Rules** — 5-pillar framework, 90/8/2 color ratio, and Playwright DOM geometry checks.
- **tasteskill v2 (`design-taste-frontend`)** — inspiration for the dated AI-slop tells registry and 14-pass juror visual critique rubric.

## License

MIT — see [LICENSE](LICENSE).

---

> Built by [@macchant](https://github.com/macchant)
