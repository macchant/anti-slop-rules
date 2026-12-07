# Visual Critique & Juror Rubric (14-Pass Check)

Run this **on rendered screenshots** (Desktop `1440px`, Laptop `1200px`, Mobile `375px`–`390px`), never from code alone. Adapted from `tasteskill v2` (`design-taste-frontend`).

## The 14 Visual Passes
1. **One second, then five:** Glance away after 1s — what was the single focal point? After 5s, can a stranger state what it is, who it's for, and the primary action?
2. **Squint test:** Blur your eyes — do you see 2–3 clear visual masses with strong size hierarchy, or a flat sea of medium boxes?
3. **Cover the logo:** Swap in a competitor's name — does the hero/copy still apply? If yes, the concept is too generic.
4. **Edges:** Trace left edges down the page — stick to 2–3 intentional column alignments, not 6 accidental offsets.
5. **Space & frame:** Are gaps between sections clearly larger than gaps inside sections? Are left/right margins balanced with zero unintended dead holes?
6. **Type:** Decisive jump from body to headline (`>= 3x`)? <= 5 sizes? No orphan words on headlines? Line measure <= 75 chars?
7. **Colour:** Does a strict hierarchy hold (e.g. `90%` canvas / `8%` ink / `2%` accent)? Is the accent reserved for key actions instead of scattered everywhere?
8. **Imagery:** Are pictures purposeful, consistent in aspect ratio/grade, and free of grey placeholder boxes?
9. **Sameness:** Name each section's layout (`split`, `list`, `full-bleed`, `grid`, `statement`). Never use the same layout twice in a row.
10. **Phone (`375px`):** Is mobile its own intentional composition (thumb-reachable actions, clean line breaks), not desktop squeezed down?
11. **Fullness:** Each desktop screen should hold as a finished poster — not thin columns of tiny grey text on empty ground.
12. **Substance:** Every section delivers full real information (real prices, real specs, real interactions) — no thin placeholders.
13. **Collisions & Overflow:** Nothing overlaps a heading at any scroll position; nothing clips off-screen or hides behind a blind horizontal scrollbar.
14. **The live thing:** Is there one real, tactile interaction the user can actually try on the page?

## Scoring Rubric
`overall = 0.4 * Design + 0.3 * Usability + 0.2 * Creativity + 0.1 * Content`
- Target **>= 7.5** honestly scored (never round up).
- **Hard caps:**
  - Any horizontal overflow, clipped text, or overlapping sticky header → **Usability <= 5**.
  - Any `Lorem Ipsum` or `[placeholder]` → **Content <= 5**.
  - Generic competitor-swappable hero → **Creativity <= 6**.
