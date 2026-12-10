# SEO checklist

## Implemented

- [x] **Prerendered HTML** for all 23 public routes plus 404. Content, headings and meta tags are present without JavaScript (`scripts/prerender.mjs`), and the client hydrates the same markup.
- [x] **Clean URLs without trailing slashes.** Files are emitted as `about.html`, `expertise/tmj-management.html` and so on, which Cloudflare Pages serves at `/about` with no redirect.
- [x] **Unique `<title>` and meta description** for every page, set in `src/data/seo.ts` and per article.
- [x] **Canonical URL** on every page, absolute and pointing at the portfolio's own domain (never the clinic site).
- [x] **One `<h1>` per page**, checked by Playwright on all routes.
- [x] **Open Graph and Twitter cards**, with a custom 1200×630 image per expertise area and a default image.
- [x] **Structured data (JSON-LD):**
  - `Person` with `hasCredential` and `alumniOf` (verified BDS and MDS only), `knowsAbout`, and `worksFor` the clinic as a link
  - `ProfilePage`, `WebSite`
  - `MedicalWebPage` for articles, with `reviewedBy`, `lastReviewed`, author and dates
  - `BreadcrumbList` on inner pages
  - `FAQPage` on expertise detail pages
- [x] **`sitemap.xml`** with 23 URLs, real `lastmod` dates for articles, and priorities.
- [x] **`robots.txt`** that allows all pages and links the sitemap.
- [x] **`noindex`** on the 404 page and on filtered or paginated journal views (`?q=`, `?category=`, `?page=`).
- [x] **Semantic HTML:**
  - landmarks (`header`, `nav`, `main`, `footer`)
  - breadcrumbs
  - article `<time>` elements
  - a table of contents with anchor IDs
- [x] **Internal linking** between expertise pages and related articles, and from articles to related articles. The footer links every section.
- [x] **Performance:**
  - main JS is 136 KB gzip
  - routes are code-split
  - the 3D hero is lazy-loaded after idle and has an SVG fallback
  - fonts are self-hosted with `font-display: swap`
  - assets are immutable and cached for one year
- [x] **Mobile-friendly:** no horizontal overflow at 320–1440 px (automated test).
- [x] **`lang="en-IN"`**, web manifest, favicons, apple-touch-icon.
- [x] **E-E-A-T signals:** verified qualifications and institutions, a named medical reviewer on every article, a last-updated date, a references section and a medical disclaimer.

## To do at launch

- [ ] Confirm the production domain and set `VITE_SITE_URL`, then rebuild so canonical URLs, the sitemap and OG URLs use it.
- [ ] Verify the domain in **Google Search Console** and **Bing Webmaster Tools**, and submit `/sitemap.xml`.
- [ ] Validate pages with the Google **Rich Results Test** (Article, Breadcrumb, FAQ) and the Schema.org validator.
- [ ] Run **PageSpeed Insights** on the live Home page, one expertise page and one article. Record LCP, CLS and INP.
- [ ] Add the portfolio URL to the doctor's professional profiles. On the clinic website, a "Meet the surgeon" link to the portfolio and a link back avoid duplicate-content confusion between the two sites.
- [ ] Replace illustrated gallery frames with authorised photographs, with descriptive alt text (see the asset checklist).
- [ ] Publish new journal articles regularly. Each one needs a reviewer, an excerpt of 120–160 characters, and a custom SEO title if the headline is longer than 60 characters.

## Content rules (checked by `npm test`)

- No invented awards, memberships, publications or affiliations. The Profile page shows achievements only if they have been added and verified.
- Articles cannot be published without a medical reviewer (a unit test fails otherwise).
- Pages avoid guarantees and "best/No. 1" claims, in keeping with professional advertising guidance for dentists in India.
