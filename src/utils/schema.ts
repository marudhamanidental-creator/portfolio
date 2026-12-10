import type { Article, ExpertiseArea, Profile, Qualification } from "../types/content";
import { absoluteUrl, SITE_URL } from "./site";
import { categoryLabel } from "./format";

/** Structured data — truthful only: no ratings, awards or affiliations that are not verified. */
const PERSON_ID = `${SITE_URL}/#person`;

export const personSchema = (p: Profile, q: Qualification[], expertise: ExpertiseArea[]) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: p.name,
  honorificPrefix: "Dr.",
  honorificSuffix: p.qualifications,
  jobTitle: p.designation,
  description: p.shortBio,
  url: SITE_URL,
  ...(p.portrait ? { image: absoluteUrl(p.portrait.src) } : {}),
  email: `mailto:${p.contact.email}`,
  telephone: p.contact.phoneE164,
  address: { "@type": "PostalAddress", addressLocality: p.contact.city, addressRegion: p.contact.state, addressCountry: "IN" },
  knowsAbout: expertise.map((e) => e.title),
  alumniOf: q.map((x) => ({ "@type": "CollegeOrUniversity", name: x.institution })),
  hasCredential: q.map((x) => ({
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: `${x.degree}${x.specialization ? ` — ${x.specialization}` : ""}`,
    recognizedBy: { "@type": "CollegeOrUniversity", name: x.institution },
  })),
  worksFor: { "@type": "Dentist", name: p.contact.affiliation.name, ...(p.contact.affiliation.url ? { url: p.contact.affiliation.url } : {}), address: { "@type": "PostalAddress", addressLocality: p.contact.city, addressRegion: p.contact.state, addressCountry: "IN" } },
  sameAs: p.social.map((s) => s.url),
});

export const profilePageSchema = (p: Profile, path: string) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: absoluteUrl(path),
  name: `${p.name} — ${p.designation}`,
  mainEntity: { "@id": PERSON_ID },
});

export const websiteSchema = (p: Profile) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: p.name,
  inLanguage: "en-IN",
  publisher: { "@id": PERSON_ID },
});

export const articleSchema = (a: Article) => ({
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  mainEntity: {
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt,
    articleSection: categoryLabel(a.category),
    author: { "@type": "Person", name: a.author, ...(a.author.includes("Marudhamani") ? { "@id": PERSON_ID } : {}) },
    publisher: { "@id": PERSON_ID },
    mainEntityOfPage: absoluteUrl(`/journal/${a.slug}`),
    image: absoluteUrl(a.coverImage?.src || `/og/${a.illustration}.png`),
    citation: a.references.map((r) => r.url || r.label),
  },
  ...(a.medicalReviewer ? { reviewedBy: { "@type": "Person", name: a.medicalReviewer } } : {}),
  lastReviewed: a.updatedAt,
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
