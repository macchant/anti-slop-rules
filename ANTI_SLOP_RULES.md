# Anti-Slop Rules — Design & Frontend Engineering

A practical, battle-tested rulebook for building web apps and UIs that look crafted, feel responsive on real phones, and hold up in production—distilled from building **RiffDeck** and **Prompt Architect v3.0**.

Drop `ANTI_SLOP_RULES.md` into any project as `AGENTS.md`, `GEMINI.md`, `.cursorrules`, or paste it into your system prompt.

---

## 1. Visual Restraint & Brand Cohesion
- **No generic AI tropes:** Never default to centered purple-blob hero gradients, cliché SaaS buzzwords, or identical 3-column icon cards.
- **Tame border noise:** Avoid stacking nested `1px` bordered boxes everywhere. Reserve crisp borders for primary interactive controls and let spacing/surface contrast separate secondary chrome.
- **Keep brand DNA across themes:** Light mode is not a generic gray-and-blue inversion. Preserve the brand's accent hue (adjusted for contrast) on warm paper surfaces (`#fafaf9`) rather than flat `#ffffff` / `#e5e7eb`.

## 2. Typography & Hierarchy
- **Intentional pairing:** Pair one expressive UI/display font (e.g., `Inter` or `Nunito`) with one monospace font (`JetBrains Mono`) for data, metrics, code, or chords.
- **Readable measures:** Cap long-form or chart content around `65ch–72ch` so lines don't stretch edge-to-edge on wide screens.
- **Numeric precision:** Use `font-variant-numeric: tabular-nums` on counters, timers, prices, and BPM/tempo readouts.
- **Tight display tracking:** Apply negative letter-spacing (`-0.02em` to `-0.03em`) on large headings and wordmarks.

## 3. Color, Contrast & Tokens
- **WCAG AA minimum:** Every text/muted label (`--fg-3`, `--fg-4`) must pass `>= 4.5:1` contrast against its actual surface in **both** dark and light themes.
- **Never hardcode theme colors:** Never put `color: #fff` on pills, badges, or values that switch to light backgrounds. Route everything through CSS custom properties.
- **Match glow to ink:** If an element has a `text-shadow` or `box-shadow` glow, match its hue to the text/border token (never a violet shadow on amber text).
- **Sync browser chrome:** Update `<meta name="theme-color">` dynamically when toggling dark/light themes.

## 4. Layout & Mobile Geometry
- **Zero horizontal overflow:** `document.documentElement.scrollWidth <= clientWidth` across `375px` (mobile), `1200px` (laptop), and `1440px` (desktop).
- **Thumb-zone ergonomics:** On mobile (`<= 900px`), keep primary actions within thumb reach (bottom-docked bar with `env(safe-area-inset-bottom)` and `ResizeObserver`-driven content padding).
- **No blind horizontal scrollers:** Never hide essential buttons (`Edit`, `Settings`, `Video`) off-screen in a `scrollbar-width: none` flex row. Prioritize primary actions and group secondary controls into a clean `⋯` toggle.
- **Touch-first interactions:** Never rely solely on HTML5 Drag-and-Drop (`dragstart`/`drop`) or `:hover` states—mobile browsers ignore them. Add touch handlers and `@media (hover: none)` visibility for handles.
- **Touch targets:** Keep interactive buttons at least `36px–44px` tall with visible `:focus-visible` outlines.

## 5. Production Resilience & Engineering
- **True offline-first:** When syncing with a remote DB (e.g., Firebase), always mirror reads and writes to `localStorage` immediately so the app boots and works with zero network.
- **Debounce rapid mutations:** Never fire a network write or toast on every `80ms` hold-repeat tick (e.g., BPM/volume nudges). Update UI immediately and debounce persistence (`~500ms`).
- **Frame-accurate timing:** Use `requestAnimationFrame` with frame-time deltas for auto-scroll/animations and Web Audio `ctx.currentTime` lookahead scheduling for audio—never `setInterval` for timing-critical UX.
- **Stage/kiosk polish:** Use `navigator.wakeLock` when users are reading or performing hands-free, and respect `@media (prefers-reduced-motion: reduce)`.
- **Clean media & security:** Never use deprecated `source.unsplash.com` URLs or unescaped `innerHTML` with user data (always escape with `escHtml()`).

## 6. Verification Gate
- **HTTP 200 is not done:** Before shipping, verify:
  1. Zero JS syntax/console errors.
  2. Real copy and realistic data (zero `Lorem Ipsum` or `[placeholder]` stubs).
  3. Layout and contrast checked at `375px`, `1200px`, and `1440px` in both dark and light themes.
