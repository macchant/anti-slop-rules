/**
 * Zero-dependency browser DOM geometry audit snippet.
 * Run inside Playwright `page.evaluate(...)` or paste in DevTools Console
 * across 375px (mobile), 1200px (laptop), and 1440px (desktop).
 */
export function auditDomGeometry() {
  const doc = document.documentElement;
  const issues = [];

  // 1. Horizontal overflow check
  if (doc.scrollWidth > doc.clientWidth) {
    issues.push({
      rule: 'no-horizontal-overflow',
      detail: `scrollWidth (${doc.scrollWidth}px) > clientWidth (${doc.clientWidth}px)`
    });
  }

  // 2. Nav items wrapping onto multiple lines
  const navLinks = [...document.querySelectorAll('header nav a, header nav button')].filter(
    (el) => el.offsetParent !== null
  );
  if (navLinks.length > 1) {
    const tops = new Set(navLinks.map((el) => Math.round(el.getBoundingClientRect().top)));
    if (tops.size > 1) {
      issues.push({
        rule: 'single-line-nav',
        detail: `Nav items span ${tops.size} vertical rows`
      });
    }
  }

  // 3. Touch target minimum check on mobile widths
  if (window.innerWidth <= 900) {
    const smallTargets = [...document.querySelectorAll('button, a, [role="button"]')]
      .filter((el) => el.offsetParent !== null)
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.height < 36 || r.width < 32);
      })
      .map((el) => el.id || el.textContent.trim().slice(0, 24) || el.tagName);

    if (smallTargets.length) {
      issues.push({
        rule: 'mobile-tap-targets',
        detail: `Undersized controls (<36px tall or <32px wide): ${smallTargets.slice(0, 8).join(', ')}`
      });
    }
  }

  // 4. Placeholder / Lorem Ipsum check
  const bodyText = document.body.innerText || '';
  if (/lorem ipsum/i.test(bodyText)) {
    issues.push({ rule: 'no-lorem-ipsum', detail: 'Found "Lorem Ipsum" in rendered text' });
  }

  // 5. Broken images check
  const brokenImgs = [...document.querySelectorAll('img')]
    .filter((img) => img.complete && img.naturalWidth === 0)
    .map((img) => img.getAttribute('src'));
  if (brokenImgs.length) {
    issues.push({ rule: 'no-broken-images', detail: `Broken imgs: ${brokenImgs.join(', ')}` });
  }

  return {
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    pass: issues.length === 0,
    issues
  };
}
