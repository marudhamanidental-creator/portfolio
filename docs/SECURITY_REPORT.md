# Security notes

**Scope:** the static portfolio site. **Date:** 10 December 2026.

The site has no backend, database, admin area, accounts, cookies or forms. That removes the main attack surface: there is no authentication to break, and no injection, CSRF or uploads to exploit. These notes cover what remains. They do not claim the site is free of vulnerabilities.

## Controls

- **Content is code.** Text is written in `src/data/` and rendered by React, which escapes it. Article bodies are structured blocks (paragraphs, headings, lists, quotes), never raw HTML.
- **Link safety:** `tests/unit/content.test.ts` checks that every reference, image and social URL is either a same-site path or `https://`, which rejects `javascript:` and `data:` URLs. It also checks that published articles name a medical reviewer.
- **Structured data:** meta tags are attribute-escaped, and JSON-LD escapes `<` so content cannot close the script tag. Unit tests cover both.
- **Security headers** (`dist/_headers`):
  - Content-Security-Policy: `default-src 'self'`, `script-src 'self'`, `connect-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`
  - HSTS (2 years, preload)
  - `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP
- **No third-party scripts or trackers.** Fonts are self-hosted.
- **External links** open with `rel="noopener"`, and social links also carry `rel="me"`.
- **Privacy:** no personal data is collected by the site. The Privacy Policy reflects this. Visitors are asked not to send medical records by email or message.
- **Dependencies:** `npm audit` reports 0 known vulnerabilities as of this date. Re-run `npm run audit:deps` before each release.

## Accepted risk

- The CSP allows `style-src 'unsafe-inline'`, which Framer Motion's inline transforms require. Script execution is not affected.

## Before go-live

- [ ] Re-run `npm audit` and the full test suite on the release build.
- [ ] Enable two-factor authentication on the hosting and domain-registrar accounts. These accounts are now the only way to change the site.
