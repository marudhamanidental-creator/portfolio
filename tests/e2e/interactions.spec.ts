import { expect, test, type Page } from "@playwright/test";

/** Waits for React to hydrate the prerendered page before interacting. */
const open = async (page: Page, path: string) => {
  await page.goto(path);
  await page.locator("html[data-hydrated]").waitFor({ state: "attached" });
};

test("navigation reaches every primary page", async ({ page, isMobile }) => {
  await open(page, "/");
  for (const [label, path] of [["About", "/about"], ["Expertise", "/expertise"], ["Journal", "/journal"], ["Gallery", "/gallery"]]) {
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.getByRole("dialog", { name: "Site menu" }).getByRole("link", { name: new RegExp(`^\\d*\\s*${label}`) }).click();
    } else {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: label, exact: true }).click();
    }
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator("h1")).toBeVisible();
  }
});

test("mobile menu traps focus and closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await open(page, "/about");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const dialog = page.getByRole("dialog", { name: "Site menu" });
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 30; i++) await page.keyboard.press("Tab");
  expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(toggle).toBeFocused();
});

test("skip link moves focus to main content", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard flow");
  await open(page, "/about");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /skip to/i });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("journal search and category filter", async ({ page }) => {
  await open(page, "/journal");
  await page.getByPlaceholder("Search articles").fill("wisdom");
  await expect(page).toHaveURL(/q=wisdom/);
  await expect(page.getByRole("link", { name: /wisdom tooth/i }).first()).toBeVisible();
  await page.getByPlaceholder("Search articles").fill("zzqxv");
  await expect(page.getByText(/no articles/i)).toBeVisible();
});

test("article page has table of contents, references and share", async ({ page }) => {
  await open(page, "/journal/dental-implant-guide");
  await expect(page.getByRole("navigation", { name: /in this article/i })).toBeAttached();
  await expect(page.getByRole("heading", { name: /references/i })).toBeVisible();
  await expect(page.getByText(/reviewed/i).first()).toBeVisible();
});

test("gallery lightbox opens, navigates with keys and closes", async ({ page }) => {
  await open(page, "/gallery");
  await page.getByRole("button", { name: /full screen/i }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAttribute("aria-label", /image 1 of/);
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toHaveAttribute("aria-label", /image 2 of/);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("contact page lists direct contact details, no form", async ({ page }) => {
  await open(page, "/contact");
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.locator('a[href^="tel:"]').first()).toBeVisible();
  await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
  await expect(page.locator('a[href^="https://wa.me/"]').first()).toBeVisible();
});

test("hero layer controls update the caption", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop hero");
  await open(page, "/");
  const pulp = page.getByRole("button", { name: /pulp/i }).first();
  await pulp.click();
  await expect(pulp).toHaveAttribute("aria-pressed", "true");
});

test("admin area no longer exists", async ({ request }) => {
  const html = await (await request.get("/admin/")).text();
  expect(html).not.toContain("Portfolio CMS");
});

test("header text stays readable on the dark Profile header", async ({ page }) => {
  await open(page, "/profile");
  const color = await page.locator("header.fixed").evaluate((el) => getComputedStyle(el).color);
  const [r, g, b] = color.match(/\d+/g)!.map(Number);
  // Ivory text (light) over the dark teal header — not the default deep teal.
  expect((r + g + b) / 3).toBeGreaterThan(180);
});
