# Asset & content checklist — read before launch

The site is built entirely on the verified facts supplied:
- BDS, JKKN Dental College, 1992–1997
- MDS in Oral & Maxillofacial Surgery, Government Dental College, 1998–2000
- Consultant Oral & Maxillofacial Surgeon, Erode
- Contact details for Dr. C. Marudhamani Dental Clinic

Everything below either needs confirming or must be supplied by the doctor. Nothing has been invented to fill gaps. Empty sections stay hidden, or say they are being compiled.

## 1. Must confirm before going live (blocking)

| Item | Where it appears | Current state | Action |
| --- | --- | --- | --- |
| **Medical review of all 6 journal articles** | `/journal/*`, the article JSON-LD `reviewedBy` field | The articles were drafted from public patient-education sources (NHS, WHO, NIDCR, AAOMS, IADT). They are **pre-filled** as "Medically reviewed by Dr. C. Marudhamani" and marked published. | The doctor must read and approve each article in `src/data/articles.ts`. Until then, set `status: "draft"` or change the reviewer. **Do not launch with an unreviewed reviewer claim.** |
| **Article dates** | Journal list and articles | Placeholder dates from May to Nov 2026 | Set `publishedAt` and `updatedAt` to the real approval dates. |
| **Expertise page wording** | `/expertise/*` | Plain-language descriptions and FAQs written for patients | The doctor should confirm each area reflects their actual practice. Remove any area they do not offer. |
| **Years of experience** | Intro headline ("More Than Two Decades…"), the profile stat, the PDF | Calculated from the year of specialist qualification (2000). The profile shows a "calculated" note. | Confirm the figure, then set `experienceVerified: true` in `src/data/profile.ts`. |
| **Production domain** | Canonical URLs, sitemap, OG tags, PDF | `www.drmarudhamani.com` is a **placeholder** | Register or confirm a domain separate from the clinic's `drmarudhamanidental.com`, then set `VITE_SITE_URL` (see `docs/DEPLOYMENT.md`). |
| **Contact details** | Contact page, contact band, footer, PDF | Clinic phone +91 95979 93355 and care@drmarudhamanidental.com | Confirm these are the right numbers and address for the portfolio. |
| **Social media links** | Contact page, contact band, footer, `sameAs` in structured data | Empty — nothing has been invented | Add the doctor's real profiles to `social` in `src/data/profile.ts` (see the README). |

## 2. Photographs and media (recommended)

All of these must be authentic and authorised by the doctor. Do not use stock photos of other people as if they were the doctor or their clinic.

- [x] **Formal portrait.** Added 18 December 2026 as `public/images/dr-c-marudhamani.webp`, with a `.jpg` copy for the PDF. It is used in the hero, the About and Profile pages, and the PDF. The source is 1,107 × 1,421 px, so replace it with a higher-resolution original (≥1600 px tall) if one is available.
- [ ] **Secondary portrait or working photograph** for the About page.
- [ ] **Gallery** (8 illustrated frames currently say "authorised photograph to follow"):
  - academic photographs from JKKN Dental College and the Government Dental College
  - the clinical environment, taken without patients, or with written consent and anonymised
  - professional events, conferences, CDE sessions and teaching
- [ ] Put photos in `public/images/…` and reference them from `src/data/gallery.ts` and `profile.ts`.
- [ ] Alt text for each image that describes what is shown. `npm test` checks that it is present.
- [ ] Never upload patient photographs, X-rays or before/after images without documented consent. Anonymise them even with consent.

## 3. Optional profile content (left empty, not invented)

These sections appear only once content is added to `src/data/profile.ts`:
- [ ] Professional memberships, for example IAOMS or AOMSI, **only if current**
- [ ] Awards and recognitions, with year and awarding body
- [ ] Publications or presentations, with full citations
- [ ] Teaching or academic roles, CDE programmes and conference participation
- [ ] Hospital affiliations or consultant appointments, **only if current and verifiable**

## 4. Accounts

| Service | Needed for |
| --- | --- |
| Cloudflare account (Pages) or another static host | Hosting. Create a new project; do not reuse the clinic's. |
| Domain registrar | The portfolio's own domain |
| Google Search Console | Indexing, after launch |

## 5. Legal

- [ ] Have the **Privacy Policy** and **Terms** reviewed by a legal adviser. They were drafted with reference to India's Digital Personal Data Protection Act 2023, and they name a contact for data requests.
- [ ] Confirm the medical-information disclaimer wording.
- [ ] Confirm that the site's tone (no guarantees, no "best" claims, no fee advertising) suits current professional advertising guidance for dentists in India.

## 6. Where content lives

| Content | File |
| --- | --- |
| Profile, biography, philosophy, contact | `src/data/profile.ts` |
| Qualifications | `src/data/profile.ts` |
| 7 expertise areas with FAQs | `src/data/expertise.ts` |
| 6 articles | `src/data/articles.ts` |
| Gallery frames | `src/data/gallery.ts` |
| Page titles and descriptions | `src/data/seo.ts` |

Lines marked `CONFIRM` in these files flag items that need sign-off.
