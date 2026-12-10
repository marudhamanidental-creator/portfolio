# Dr. C. Marudhamani — Professional Portfolio

A standalone, editorial portfolio website for **Dr. C. Marudhamani, BDS, MDS, Consultant Oral & Maxillofacial Surgeon**. It includes a 3D tooth hero, a patient-education journal, a gallery and a downloadable A4 profile.

It is a **fully static site**: no admin panel, no database, no backend and no forms. Content is edited directly in the code, and every page is prerendered to HTML for SEO.

> **Separate project.** This repository, its deployment and its domain are independent of the Marudhamani Dental Clinic website and clinic systems. It only *links* to the clinic website. Do not deploy it over the clinic website.

## Stack

React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · React Router 7 · Framer Motion · GSAP + Lenis (lazy-loaded) · Three.js / React Three Fiber · Vitest · Playwright · Cloudflare Workers static assets (or any static host).

## Quick start

```bash
npm install
npm run dev          # http://localhost:5180
```

## Updating content

Everything the site shows lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, biography, philosophy, clinical interests, **contact details**, **social media links**, qualifications |
| `expertise.ts` | The seven areas of expertise, with treatments and FAQs |
| `articles.ts` | Journal articles. Set `status: "draft"` to hide one. Published articles need a `medicalReviewer`. |
| `gallery.ts` | Gallery items. Put photos in `public/images/gallery/` and set `src: "/images/gallery/file.jpg"`. |
| `seo.ts` | Page titles and descriptions |

**Social links:** add entries to `social` in `profile.ts`, for example:

```ts
social: [
  { platform: "instagram", label: "Instagram", handle: "@yourhandle", url: "https://www.instagram.com/yourhandle" },
  { platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" },
],
```

Supported platforms: `instagram`, `facebook`, `linkedin`, `youtube`, `x` and `google` (Google Business profile). Each link then appears automatically on the Contact page, in the home-page contact band and in the footer, and is added to the Person structured data as `sameAs`.

**Portrait:** set `portrait: { src: "/images/portrait.jpg", alt: "…" }` in `profile.ts` to replace the "CM" monogram.

After editing, run `npm test` (which checks content for missing fields and unsafe links) and then `npm run build`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Client build, then SSR build, then prerender 23 routes plus 404, sitemap, robots, `_headers`, `_redirects` and the profile PDF |
| `npm run preview` | Serve `dist/` on port 4173 |
| `npm run typecheck` | TypeScript check |
| `npm test` / `npm run test:e2e` | Unit tests / Playwright end-to-end tests (against the production build) |
| `npm run og:images` | Regenerate the Open Graph share images in `public/` |
| `npm run deploy` | Build and deploy to Cloudflare (static assets, see `wrangler.jsonc`) |

## Design

The palette and design tokens are defined in `src/styles/index.css`:

- **Colours:** Royal Ivory `#F5F1E8`, Warm White `#FFFEFA`, Deep Teal `#173B3A` (token `navy`), Champagne Gold `#C3A779`, Soft Sage `#A8B8AA` (token `teal`), Charcoal `#292D2C`. Gold and sage are too light for text on ivory, so small text uses `gold-deep` `#7A6238` and `teal-deep` `#4F6655`.
- **Section backgrounds:** `bg-aurora` (deep teal), `bg-champagne` (ivory), `bg-paper` (warm white), `bg-mist` (ivory + sage), `bg-header`
- **Accents and cards:** `text-gold-grad`, `card-lux`, `card-glass`, `btn-gold`

To set a headline's accent words, pass `accent={["Word"]}` to `SectionHeading`, `PageHeader` or `TextReveal`.

## Documentation

- [Deployment](docs/DEPLOYMENT.md)
- [Asset & content checklist](docs/ASSET_CHECKLIST.md) — **read before launch**
- [SEO checklist](docs/SEO_CHECKLIST.md)
- [Security notes](docs/SECURITY_REPORT.md)
- [QA report](docs/QA_REPORT.md)
