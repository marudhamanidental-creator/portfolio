import type { Article, ArticleBlock } from "../types/content";
import { ARTICLE_CATEGORIES } from "../types/content";

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const blockText = (b: ArticleBlock) => ("items" in b ? b.items.join(" ") : b.text);

export const readingTime = (a: Pick<Article, "body">) => {
  const words = a.body.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
};

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const categoryLabel = (slug: string) => ARTICLE_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

/** Headings with stable ids for the table of contents. */
export const articleHeadings = (a: Pick<Article, "body">) =>
  a.body.filter((b): b is Extract<ArticleBlock, { type: "h2" }> => b.type === "h2").map((h) => ({ id: h.id || slugify(h.text), text: h.text }));

export const searchArticles = <T extends Pick<Article, "title" | "excerpt" | "category" | "body">>(list: T[], query: string, category?: string) => {
  const q = query.trim().toLowerCase();
  return list.filter((a) => {
    if (category && a.category !== category) return false;
    if (!q) return true;
    const hay = `${a.title} ${a.excerpt} ${categoryLabel(a.category)} ${a.body.map(blockText).join(" ")}`.toLowerCase();
    return q.split(/\s+/).every((t) => hay.includes(t));
  });
};

export const paginate = <T,>(list: T[], page: number, perPage: number) => {
  const pages = Math.max(1, Math.ceil(list.length / perPage));
  const current = Math.min(Math.max(1, page), pages);
  return { items: list.slice((current - 1) * perPage, current * perPage), pages, current };
};
