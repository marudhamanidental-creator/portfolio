#!/usr/bin/env node
/**
 * Static prerendering for SEO. After `vite build` (client) and `vite build --ssr` (server entry),
 * this renders every public route to real HTML with its own <title>, meta, canonical and JSON-LD,
 * then writes the sitemap, robots.txt, Cloudflare Pages headers/redirects and the A4 profile PDF.
 */
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { generateProfilePdf } from "./profile-pdf.mjs";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const ssrEntry = join(root, "dist-ssr", "entry-server.js");
const { render, renderHeadTags, content } = await import(pathToFileURL(ssrEntry).href);

const SITE_URL = (process.env.VITE_SITE_URL || "https://www.drmarudhamani.com").replace(/\/$/, "");
const template = await readFile(join(dist, "index.html"), "utf8");

const staticRoutes = ["/", "/about", "/academic-journey", "/expertise", "/profile", "/journal", "/gallery", "/contact", "/privacy", "/terms"];
const routes = [
  ...staticRoutes,
  ...content.expertise.map((e) => `/expertise/${e.slug}`),
  ...content.articles.map((a) => `/journal/${a.slug}`),
];

const fill = (head, html) =>
  template
    .replace(/<!--head-->[\s\S]*?<!--\/head-->/, head)
    .replace("<!--app-->", html);

/**
 * Flat files (about.html, expertise/tmj-management.html): Cloudflare Pages and `vite preview`
 * serve these at /about with no trailing-slash redirect, matching the canonical URLs.
 */
const out = (route) => (route === "/" ? join(dist, "index.html") : join(dist, `${route.slice(1)}.html`));

let count = 0;
for (const route of routes) {
  const { html, head } = await render(route);
  if (!head) throw new Error(`No <Seo> rendered for ${route}`);
  if (head.noindex && route !== "/404") console.warn(`  ! ${route} is noindex`);
  const file = out(route);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, fill(renderHeadTags(head), html));
  count++;
}

// 404 page — Cloudflare Pages serves /404.html with a real 404 status for unknown paths.
{
  const { html, head } = await render("/this-page-does-not-exist");
  await writeFile(join(dist, "404.html"), fill(renderHeadTags(head), html));
}

// Sitemap with real last-modified dates.
const today = new Date().toISOString().slice(0, 10);
const lastmod = (r) => {
  if (r.startsWith("/journal/")) return content.articles.find((a) => `/journal/${a.slug}` === r)?.updatedAt ?? today;
  if (r === "/journal" || r === "/") return content.articles.reduce((m, a) => (a.updatedAt > m ? a.updatedAt : m), "2026-01-01");
  return today;
};
const priority = (r) => (r === "/" ? "1.0" : r === "/profile" || r === "/expertise" ? "0.9" : r.startsWith("/privacy") || r.startsWith("/terms") ? "0.3" : "0.7");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE_URL}${r === "/" ? "/" : r}</loc><lastmod>${lastmod(r)}</lastmod><priority>${priority(r)}</priority></url>`).join("\n")}
</urlset>
`;
await writeFile(join(dist, "sitemap.xml"), sitemap);

await writeFile(
  join(dist, "robots.txt"),
  `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
);

// Cloudflare Pages: security headers and caching.
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");
await writeFile(
  join(dist, "_headers"),
  `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/og/*
  Cache-Control: public, max-age=604800

/downloads/*
  Cache-Control: public, max-age=86400
  Content-Disposition: attachment
`,
);

await writeFile(
  join(dist, "_redirects"),
  `/home / 301
/index.html / 301
/blog /journal 301
/blog/* /journal/:splat 301
/about-doctor /about 301
`,
);

// A4 professional profile PDF.
await mkdir(join(dist, "downloads"), { recursive: true });
const pdf = await generateProfilePdf(content, SITE_URL);
await writeFile(join(dist, "downloads", "dr-c-marudhamani-professional-profile.pdf"), pdf);

await rm(join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`✓ Prerendered ${count} routes + 404, sitemap (${routes.length} URLs), robots.txt, _headers, _redirects, profile PDF (${(pdf.length / 1024).toFixed(1)} KB)`);
