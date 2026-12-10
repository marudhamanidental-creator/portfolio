import type { SiteContent } from "../types/content";
import { profile, qualifications } from "./profile";
import { expertise } from "./expertise";
import { articles } from "./articles";
import { gallery } from "./gallery";
import { pageSeo } from "./seo";

/**
 * All site content lives in this folder as plain TypeScript.
 * To update the site: edit the relevant file, then run `npm run build` (or `npm run deploy`).
 *   profile.ts   — name, biography, philosophy, contact details, social links, qualifications
 *   expertise.ts — the seven areas of expertise and their FAQs
 *   articles.ts  — journal articles (set status: "draft" to hide one)
 *   gallery.ts   — gallery images (put photos in public/images/gallery/)
 *   seo.ts       — page titles and descriptions
 */
export const content: SiteContent = {
  profile,
  qualifications: [...qualifications].sort((a, b) => a.order - b.order),
  expertise: [...expertise].sort((a, b) => a.order - b.order),
  articles: articles
    .filter((a) => a.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
  gallery: [...gallery].sort((a, b) => a.order - b.order),
  seo: pageSeo,
};

export { yearsInPractice } from "./profile";
