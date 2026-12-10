import { describe, expect, it } from "vitest";
import { content } from "../../src/data";
import { articles } from "../../src/data/articles";
import { ARTICLE_CATEGORIES, GALLERY_CATEGORIES } from "../../src/types/content";

/** Guards for hand-edited content in src/data — run `npm test` after editing it. */
const SAFE_URL = /^(\/(?!\/)[\w\-./%]*|https:\/\/[^\s"'<>]+)$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

describe("site content", () => {
  it("has unique, URL-safe slugs", () => {
    for (const list of [content.expertise.map((e) => e.slug), articles.map((a) => a.slug)]) {
      expect(new Set(list).size).toBe(list.length);
      for (const s of list) expect(s).toMatch(SLUG);
    }
  });

  it("articles are complete and use known categories", () => {
    for (const a of articles) {
      expect(ARTICLE_CATEGORIES.some((c) => c.slug === a.category), a.slug).toBe(true);
      expect(a.publishedAt).toMatch(DATE);
      expect(a.updatedAt).toMatch(DATE);
      expect(a.excerpt.length, a.slug).toBeGreaterThanOrEqual(20);
      if (a.status === "published") {
        expect(a.medicalReviewer, `${a.slug} needs a medical reviewer`).toBeTruthy();
        expect(a.body.length).toBeGreaterThan(1);
      }
      for (const r of a.references) if (r.url) expect(r.url).toMatch(SAFE_URL);
    }
  });

  it("gallery items use known categories, alt text and safe image paths", () => {
    for (const g of content.gallery) {
      expect(GALLERY_CATEGORIES.some((c) => c.slug === g.category), g.id).toBe(true);
      expect(g.alt.length, g.id).toBeGreaterThan(5);
      if (g.src) expect(g.src).toMatch(SAFE_URL);
    }
  });

  it("contact details and social links are well-formed", () => {
    const { contact, social } = content.profile;
    expect(contact.phoneE164).toMatch(/^\+91\d{10}$/);
    expect(contact.whatsappE164).toMatch(/^91\d{10}$/);
    expect(contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/);
    for (const s of social) expect(s.url).toMatch(/^https:\/\//);
  });

  it("every page has SEO metadata", () => {
    for (const s of content.seo) {
      expect(s.title.length).toBeGreaterThan(2);
      expect(s.description.length).toBeGreaterThanOrEqual(50);
    }
  });
});
