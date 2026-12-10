import { expect, test } from "@playwright/test";

const ROUTES = [
  "/", "/about", "/academic-journey", "/expertise", "/profile", "/journal", "/gallery", "/contact", "/privacy", "/terms",
  "/expertise/dental-implantology", "/expertise/wisdom-tooth-surgery", "/expertise/maxillofacial-trauma", "/expertise/oral-pathology",
  "/expertise/tmj-management", "/expertise/corrective-jaw-surgery", "/expertise/orofacial-infections",
  "/journal/dental-implant-guide", "/journal/wisdom-tooth-surgery", "/journal/oral-health-awareness",
  "/journal/understanding-tmj-disorders", "/journal/mouth-ulcers-when-to-worry", "/journal/facial-injury-first-aid",
];

for (const path of ROUTES) {
  test(`renders ${path} with one h1, SEO tags and no console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path === "/" ? "/$" : path}$`));
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    expect(await page.locator('script[type="application/ld+json"]').count()).toBeGreaterThan(0);
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
}

test("prerendered HTML contains real content before JavaScript runs", async ({ request }) => {
  const html = await (await request.get("/about")).text();
  expect(html).toContain("JKKN Dental College");
  expect(html).toContain("Government Dental College");
});

test("unknown pages show the custom 404 with a way home", async ({ page }) => {
  await page.goto("/this-page-does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("link", { name: /home/i }).first()).toBeVisible();
});

test("unknown expertise slug falls through to 404", async ({ page }) => {
  await page.goto("/expertise/not-a-real-area");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("profile PDF downloads as a valid PDF", async ({ request }) => {
  const res = await request.get("/downloads/dr-c-marudhamani-professional-profile.pdf");
  expect(res.status()).toBe(200);
  expect((await res.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("sitemap and robots are published", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>/g)?.length).toBe(23);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Sitemap:/);
});
