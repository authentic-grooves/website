// axe-core against the sample build, at 360 px first and then 1280 px, with the WCAG 2.0, 2.1 and 2.2 A and AA
// rule tags. docs/design.md, "What counts as working": WCAG 2.2 AA, 360 px first, no sideways scrolling.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const WCAG_22_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const pages = ['/events/', '/events/sample-winter-showcase/', '/events/sample-spring-open-rehearsal/'];
const widths = [360, 1280];

for (const width of widths) {
  for (const path of pages) {
    test(`${path} at ${width} px has no WCAG 2.2 AA violations and no sideways scrolling`, async ({ page }) => {
      // Keep the scan offline: the sample flyer points at Sanity's image CDN, where it does not exist.
      await page.route('**/*', (route) => {
        const { hostname } = new URL(route.request().url());
        return hostname === '127.0.0.1' ? route.continue() : route.abort();
      });
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);

      const results = await new AxeBuilder({ page }).withTags(WCAG_22_AA).analyze();
      const summary = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
      expect(summary).toEqual([]);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}
