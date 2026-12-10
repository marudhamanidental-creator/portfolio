# Deployment

The site is static: `npm run build` produces `dist/`, which any static host can serve. Cloudflare Pages is recommended because `dist/_headers` (security headers and caching) and `dist/_redirects` are generated for it.

Deploy to a **new** project on the portfolio's own domain, never over the clinic website.

## Domain

`www.drmarudhamani.com` is a **placeholder**. Set the real domain before building:

```bash
echo "VITE_SITE_URL=https://www.your-domain.com" > .env.local
```

This domain is used for canonical URLs, the sitemap, Open Graph tags, `robots.txt` and the PDF.

## Cloudflare Pages

**Option A: connect the Git repository**

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 22 |
| Environment variable | `VITE_SITE_URL=https://www.your-domain.com` |

**Option B: deploy from your machine**

```bash
npx wrangler login
npm run deploy
```

Then add the custom domain in the Pages project settings.

Pages serves `about.html` at `/about` with no trailing-slash redirect, and serves `404.html` with a real 404 status for unknown URLs.

## Other hosts (Netlify, Vercel, Nginx …)

- Serve `dist/` as static files, with clean URLs enabled (`/about` → `about.html`).
- Use `404.html` as the not-found page.
- Copy the headers from `dist/_headers` into the host's own configuration.

## After deployment

- [ ] Visit every page and check `/sitemap.xml`, `/robots.txt` and `/downloads/dr-c-marudhamani-professional-profile.pdf`.
- [ ] Test the phone, WhatsApp, email and map links on a phone.
- [ ] Add the domain to Google Search Console and submit the sitemap.
- [ ] Run PageSpeed Insights on the Home page, an expertise page and an article.

## Updating the live site

Edit `src/data/…`, then run `npm test && npm run build`, then deploy. Committing to the connected branch triggers an automatic rebuild. Pages keeps every deployment, so a bad release can be rolled back from the dashboard.
