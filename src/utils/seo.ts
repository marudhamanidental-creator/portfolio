import { content } from "../data";

/** Page metadata from the CMS-editable SEO table, with a safe fallback. */
export function seoFor(path: string) {
  const s = content.seo.find((x) => x.path === path);
  return {
    title: s?.title ?? "Dr. C. Marudhamani",
    description: s?.description ?? content.profile.shortBio,
    ogImage: s?.ogImage,
    noindex: s?.noindex,
  };
}
