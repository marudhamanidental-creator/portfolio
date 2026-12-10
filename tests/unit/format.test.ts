import { describe, expect, it } from "vitest";
import { articleHeadings, formatDate, paginate, readingTime, searchArticles, slugify } from "../../src/utils/format";
import { articles } from "../../src/data/articles";

describe("format utils", () => {
  it("formats ISO dates in en-GB", () => {
    expect(formatDate("2026-03-05")).toBe("5 March 2026");
  });

  it("slugifies text with accents and symbols", () => {
    expect(slugify("  Café & Jaw — Surgery! ")).toBe("cafe-jaw-surgery");
  });

  it("estimates reading time of at least one minute", () => {
    expect(readingTime({ body: [{ type: "p", text: "short" }] })).toBe(1);
  });

  it("derives table-of-contents headings", () => {
    const h = articleHeadings({ body: [{ type: "h2", text: "What to expect" }, { type: "p", text: "x" }] });
    expect(h).toEqual([{ id: "what-to-expect", text: "What to expect" }]);
  });

  it("paginates and clamps the page", () => {
    const list = Array.from({ length: 13 }, (_, i) => i);
    expect(paginate(list, 2, 6)).toEqual({ items: [6, 7, 8, 9, 10, 11], pages: 3, current: 2 });
    expect(paginate(list, 99, 6).current).toBe(3);
    expect(paginate([], 1, 6)).toEqual({ items: [], pages: 1, current: 1 });
  });
});

describe("searchArticles", () => {
  it("returns everything for an empty query", () => {
    expect(searchArticles(articles, "")).toHaveLength(articles.length);
  });

  it("matches every term, case-insensitively", () => {
    const r = searchArticles(articles, "WISDOM tooth");
    expect(r.length).toBeGreaterThan(0);
    expect(r.some((a) => a.slug === "wisdom-tooth-surgery")).toBe(true);
  });

  it("filters by category", () => {
    const cat = articles[0].category;
    expect(searchArticles(articles, "", cat).every((a) => a.category === cat)).toBe(true);
  });

  it("returns nothing for nonsense", () => {
    expect(searchArticles(articles, "zzqxv")).toHaveLength(0);
  });
});
