# QA report

**Build:** production build (`npm run build`), served with `vite preview`. **Date:** 10 December 2026.

## Results

| Check | Result |
| --- | --- |
| TypeScript (`npm run typecheck`) | ✅ 0 errors |
| Unit tests (`npm test`) | ✅ 22 / 22 passed |
| End-to-end tests (`npm run test:e2e`), desktop at 1440 px and Pixel 7 | ✅ 80 passed, 3 skipped by design (device-specific) |
| Responsive overflow: 11 pages × 9 widths (320, 360, 375, 390, 430, 768, 1024, 1280, 1440) | ✅ No horizontal overflow |
| Prerender | ✅ 23 routes plus 404, sitemap, robots, `_headers`, `_redirects`, PDF |
| Dependency audit | ✅ 0 vulnerabilities |
| Visual review: Home, About and Contact at 1440 px; Contact at 320 and 390 px | ✅ |

## Unit tests (`tests/unit`)

- **`content.test.ts`:**
  - slugs are unique and URL-safe
  - article categories, dates and excerpts are valid
  - published articles name a reviewer
  - reference, image and social URLs are safe
  - gallery items have alt text
  - contact details are well-formed
  - every page has SEO metadata
- **`format.test.ts`:** dates, slugify, reading time, table-of-contents headings, pagination, journal search.
- **`seo.test.ts`:** head tags, attribute escaping, JSON-LD script escaping, noindex, Person schema.
- **`components.test.tsx`:**
  - Navbar links
  - mobile menu opens, then closes on Escape
  - the Contact page shows `tel:`, `mailto:` and WhatsApp links and contains no form

## End-to-end tests (`tests/e2e`)

- **Every public route:**
  - returns HTTP 200
  - has exactly one `<h1>`
  - has a canonical URL, description, OG image and JSON-LD
  - logs **no console or hydration errors**
- **Pages and files:**
  - the 404 page and an unknown expertise slug both render the noindex 404
  - the PDF download is a valid PDF
  - the sitemap and robots files are correct
- **Navigation:**
  - desktop links and the mobile menu both work
  - the mobile menu traps focus and closes on Escape
  - the skip link moves focus to `<main>`
- **Features:**
  - journal search and its empty state
  - an article's table of contents, references and reviewer note
  - the gallery lightbox, including arrow keys and Escape
  - the 3D hero layer controls
- **Contact page:** phone, email and WhatsApp links are visible and there is no form.
- **Removed admin:** the admin area no longer exists.

## Changes in this revision

- Removed the admin CMS, the Cloudflare Worker API, the D1 and R2 setup, and their scripts and dependencies. Content is now edited in `src/data/`.
- Replaced the contact form with direct contact cards for call, WhatsApp, email, the practice location on Google Maps, and the clinic website, plus a consultation-hours card.
- Social media links come from `profile.social`, which is empty until real handles are added. Once added, they appear on the Contact page, in the contact band and in the footer.
- **New palette:**
  - warmer ivory and champagne
  - midnight navy, and gradient "aurora" dark sections with teal and gold glows
  - a sage-mist alternate background
  - burnished-gold gradient accent words in headlines
  - gold buttons and elevated cards
- Updated the Open Graph images and the PDF to the new palette.
- Fixed mid-word wrapping of the email address. It now breaks after the `@`.

## Not verified here

- Lighthouse scores on the production host, and testing on real iOS and Android devices.
- Screen-reader passes with VoiceOver and NVDA.
