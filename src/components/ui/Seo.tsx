import { createContext, useContext, useEffect } from "react";
import { absoluteUrl, DEFAULT_OG_IMAGE, SITE_NAME } from "../../utils/site";

export type HeadData = {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogType: "website" | "article" | "profile";
  noindex: boolean;
  jsonLd: object[];
  article?: { publishedTime: string; modifiedTime: string; section: string; author: string };
};

/** During prerendering the server passes a collector; in the browser this is null. */
export const HeadContext = createContext<{ current: HeadData | null } | null>(null);

type SeoProps = {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogType?: HeadData["ogType"];
  noindex?: boolean;
  jsonLd?: object[];
  article?: HeadData["article"];
};

export const buildHead = (p: SeoProps): HeadData => ({
  title: p.title.includes(SITE_NAME) ? p.title : `${p.title} | ${SITE_NAME}`,
  description: p.description,
  canonical: absoluteUrl(p.path),
  ogImage: absoluteUrl(p.ogImage || DEFAULT_OG_IMAGE),
  ogType: p.ogType ?? "website",
  noindex: !!p.noindex,
  jsonLd: p.jsonLd ?? [],
  article: p.article,
});

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (o: object) => JSON.stringify(o).replace(/</g, "\\u003c");

/** Serialises head tags for the prerendered HTML. */
export function renderHeadTags(h: HeadData) {
  const meta: [string, string, string][] = [
    ["name", "description", h.description],
    ["name", "robots", h.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"],
    ["property", "og:site_name", SITE_NAME],
    ["property", "og:locale", "en_IN"],
    ["property", "og:type", h.ogType],
    ["property", "og:title", h.title],
    ["property", "og:description", h.description],
    ["property", "og:url", h.canonical],
    ["property", "og:image", h.ogImage],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", h.title],
    ["name", "twitter:description", h.description],
    ["name", "twitter:image", h.ogImage],
  ];
  if (h.article) {
    meta.push(["property", "article:published_time", h.article.publishedTime]);
    meta.push(["property", "article:modified_time", h.article.modifiedTime]);
    meta.push(["property", "article:section", h.article.section]);
    meta.push(["property", "article:author", h.article.author]);
  }
  return [
    `<title data-seo>${esc(h.title)}</title>`,
    ...meta.map(([k, n, c]) => `<meta data-seo ${k}="${n}" content="${esc(c)}">`),
    `<link data-seo rel="canonical" href="${esc(h.canonical)}">`,
    ...h.jsonLd.map((o) => `<script data-seo type="application/ld+json">${json(o)}</script>`),
  ].join("\n    ");
}

function applyHead(h: HeadData) {
  document.title = h.title;
  const head = document.head;
  head.querySelectorAll("[data-seo]:not(title)").forEach((n) => n.remove());
  const tpl = document.createElement("template");
  tpl.innerHTML = renderHeadTags(h).replace(/<title[^>]*>.*?<\/title>/, "");
  // Scripts created via innerHTML are inert, which is what we want for JSON-LD.
  head.append(tpl.content);
}

export function Seo(props: SeoProps) {
  const data = buildHead(props);
  const collector = useContext(HeadContext);
  if (collector) collector.current = data;
  const key = JSON.stringify(data);
  useEffect(() => {
    applyHead(JSON.parse(key));
  }, [key]);
  return null;
}
