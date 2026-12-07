# AI Slop Tells Checklist (Audit Registry)

Use this checklist to catch generated clichés before shipping. Synthesized from `awwwards-anti-slop`, `tasteskill v2` (`design-taste-frontend`), and field audits.

## Visual & Aesthetic Tells
- [ ] **No generic violet/indigo hero gradients or glowing "Get Started" buttons** — use deliberate, subject-driven flat surfaces and solid ink.
- [ ] **No glassmorphism soup** (multiple `backdrop-filter` translucent cards stacked on blurred blobs) — use opaque surfaces stepped by tone.
- [ ] **No soft drop shadow under every resting card** — separate cards with subtle tone steps or `1px` hairlines (`--border`).
- [ ] **No 3-identical-icon-cards row** — vary section composition so adjacent sections never repeat the same layout family.
- [ ] **No emoji as UI icons or bullets** — use crisp inline SVGs or clean typography.
- [ ] **No cream-and-terracotta "editorial" cliché** — derive warmth from the subject's real material, not a default template swap.
- [ ] **No fake dashboard hero** made of grey bars and empty donut charts — show a real working interface or honest imagery.
- [ ] **No decorative pulsing "Available / Live" dots** unless backed by actual live state (e.g., WebSocket/Firebase sync).

## Typography & Structural Tells
- [ ] **No eyebrow/kicker stack above every heading** — fold context into the heading or cut it.
- [ ] **No pill badge above the hero headline** ("New", "Beta", "Introducing") — put it in the supporting sentence.
- [ ] **Headlines stay <= 2 lines** at desktop and mobile widths (~5 words / ~32 chars median for hero titles).
- [ ] **No index numbering ornament** (`01 / 02 / 03`, `(001)`) unless it's genuinely an ordered list or setlist track number.
- [ ] **No monospace micro-label / crosshair / crop-mark cosplay** scattered around the viewport.
- [ ] **No invented social proof** — zero fake client logos, fake quotes, star rows, or made-up `"10,000+ teams"` numbers.
- [ ] **Max 5 distinct font sizes** with a decisive jump (`>= 3x`) from body text (`>= 16px`) to display headline.
- [ ] **Max `72ch`–`75ch` measure** on running paragraphs and charts.

## Copy & Motion Tells
- [ ] **Kill AI buzzwords:** *unlock, supercharge, seamless, elevate, effortless, cutting-edge, all-in-one, not just X, it's Y*.
- [ ] **Real domain copy only:** zero `Lorem Ipsum` or `[placeholder]` stubs.
- [ ] **One signature motion, not identical fade-up on every block** — GPU-only (`transform`, `opacity`, `clip-path`), high-inertia easing (`cubic-bezier(0.16, 1, 0.3, 1)`), zero scroll-jacking, and full `prefers-reduced-motion` support.
- [ ] **Media integrity:** zero deprecated `source.unsplash.com` URLs; every `<img>` or `<svg>` serves a real purpose.
