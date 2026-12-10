# Deployment

The site is static: `npm run build` produces `dist/`, which any static host can serve. Cloudflare Pages is recommended because `dist/_headers` (security headers and caching) and `dist/_redirects` are generated for it.

Deploy to a **new** project on the portfolio's own domain, never over the clinic website.

## Domain

`www.drmarudhamani.com` is a **placeholder**. Set the real domain before building:

```bash
echo "VITE_SITE_URL=https://www.your-domain.com" > .env.local
```

This domain is used for canonical URLs, the sitemap, Open Graph tags, `robots.txt` and the PDF.

## Cloudflare (Workers static assets) — current setup

`wrangler.jsonc` in the project root tells Wrangler to upload the prerendered `dist/` folder as static assets. There is no Worker script.

**Keep this file committed.** Without it, `wrangler deploy` runs its automatic setup. That setup adds `@cloudflare/vite-plugin` and rebuilds the project, which breaks the server-side prerender build. You'll see `Cannot find module …/dist-ssr/entry-server.js`.

**Connected Git repository (Workers Builds):**

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | the folder containing `package.json` and `wrangler.jsonc` |
| Environment variable (build) | `VITE_SITE_URL=https://www.your-domain.com` |

**From your machine:**

```bash
npx wrangler login
npm run deploy
```

Then add the custom domain under the Worker's *Settings → Domains & Routes*.

What `wrangler.jsonc` configures:

- `html_handling: auto-trailing-slash` serves `/about` from `about.html`, and redirects `/about/` to `/about`.
- `not_found_handling: 404-page` serves `404.html` with a real 404 status for unknown URLs.
- `dist/_headers` (security headers, caching) and `dist/_redirects` are applied automatically.

To check the deploy locally: run `npm run build`, then `npx wrangler dev`, then open http://localhost:8787.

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
