# Global UI/UX & Layout Engineering Rule

Apply these checks whenever building or editing web UI, CSS, or templates:

## 1. Containers & Alignment
- Every page section (including breadcrumbs, notices, alerts, pagination) MUST sit inside the main layout container (e.g. `.wrap` / `.container`). Never render content flush at `x: 0` outside the container.
- Never apply `display: grid` or `display: flex` directly on a container that has `::before` / `::after` clearfix pseudo-elements without disabling them (`content: none; display: none;`), or the pseudo-element becomes Grid/Flex item #1 and shifts columns.

## 2. Header & Navigation
- Top-level horizontal nav links MUST use `white-space: nowrap; flex: 0 0 auto;` and a consistent `min-height` (`>= 40px`) so items never wrap onto 2 lines at laptop widths (`1200px–1366px`).
- Give search inputs fluid widths (`clamp(...)`) and hide/collapse desktop `.nav` before it collides with search or action buttons.
- On pages with a sticky header (`--header-height`) and padded sections (`--section-pad-y`), compensate section `padding-top` in `scroll-margin-top` so anchor jumps (`#id`) land the section heading `24px–32px` below the header instead of leaving excessive empty space:
  `scroll-margin-top: calc(var(--header-height) + 28px - var(--section-pad-y));`

## 3. Tables & Financial Data
- NEVER put `display: flex` or `display: grid` directly on a `<td colspan="...">` — wrap the cell's inner content in a `<div>` instead.
- Right-align (`text-align: right`) all numeric, price, subtotal, total, and trailing action columns, and use `font-variant-numeric: tabular-nums` (monospace where appropriate).
- Give icon/remove columns a fixed narrow width (`38px–44px`), and use compact button padding (`min-height: 36px`) for inline table row actions.
- Override legacy `float: left/right` and percentage widths (e.g. `48%`, `68%`) when placing tables or summary panels inside CSS Grid tracks.

## 4. Notices, Icons & Forms
- Whenever a notice/alert uses an absolute `::before` icon (e.g. at `left: 16px–20px`), ensure `padding-left` is at least `44px–48px` so text never overlaps the icon.
- Style `<fieldset>` and `<legend>` explicitly (`border: 1px solid ...`, `padding`) — never leave browser-default `2px groove` borders.
- Paired inline controls (e.g. coupon input + submit button, search input + button) MUST share the same `height`.

## 5. Verification Gate (Playwright DOM Geometry)
- HTTP `200` is NOT enough. After CSS/template edits, verify actual DOM geometry across Desktop (`1440px`), Laptop (`1200px`), and Mobile (`375px`):
  - `documentElement.scrollWidth <= documentElement.clientWidth` (no horizontal overflow)
  - All horizontal nav items share the same `y` and single-line `height`
  - Notice `paddingLeft` clears any absolute `::before` icon
  - Tables span `100%` of their content track without squished columns
  - Clicking anchor nav links (`a[href^="#"]`) lands each target section heading cleanly `20px–40px` below `header.getBoundingClientRect().bottom`
