import { expect, test } from "@playwright/test";

const WIDTHS = [320, 360, 375, 390, 430, 500, 600, 680, 768, 1024, 1280, 1440];
const PAGES = ["/", "/about", "/academic-journey", "/expertise", "/expertise/dental-implantology", "/profile", "/journal", "/journal/dental-implant-guide", "/gallery", "/contact", "/privacy"];

for (const width of WIDTHS) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of PAGES) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const overflow = await page.evaluate(() => {
        const w = document.documentElement.clientWidth;
        const offenders = [...document.querySelectorAll("body *")]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.right > w + 1 && getComputedStyle(el).position !== "fixed" && !el.closest("[aria-hidden=true], .overflow-x-auto, .overflow-hidden, [class*=overflow-x]");
          })
          .slice(0, 3)
          .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
        return { scroll: document.documentElement.scrollWidth - w, offenders };
      });
      expect(overflow.scroll, `${path} @${width}px: ${overflow.offenders.join(", ")}`).toBeLessThanOrEqual(0);
    }
  });
}
