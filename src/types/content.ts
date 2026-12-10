/** Content model for the site. Content itself lives in src/data/. */

export type Qualification = {
  id: string;
  degree: string;
  abbreviation: string;
  specialization?: string;
  institution: string;
  startYear: number;
  endYear: number;
  description: string;
  order: number;
};

export type Contact = {
  phoneDisplay: string;
  phoneE164: string;
  whatsappE164: string;
  email: string;
  city: string;
  state: string;
  country: string;
  /** Clinic affiliation shown for reference only — no technical dependency on the clinic website. */
  affiliation: { name: string; url?: string; note?: string };
  mapsUrl?: string;
};

export type Profile = {
  name: string;
  honorific: string;
  qualifications: string;
  designation: string;
  /** Year clinical practice began; experience is derived from it so it never goes stale. */
  practiceSince: number;
  /** Set true only once the clinic has confirmed the experience figure. */
  experienceVerified: boolean;
  shortBio: string;
  biography: string[];
  philosophy: { title: string; text: string }[];
  clinicalInterests: string[];
  /** Verified achievements only. Leave empty rather than inventing any. */
  achievements: { title: string; year?: string; detail?: string }[];
  /** Verified professional activities only (teaching, CDEs, memberships). */
  activities: { title: string; detail?: string }[];
  portrait?: { src: string; alt: string };
  editorialPhoto?: { src: string; alt: string };
  contact: Contact;
  /** Social profiles shown on the Contact page, the contact band and the footer. */
  social: SocialLink[];
};

export type FAQ = { q: string; a: string };

export type ExpertiseArea = {
  slug: string;
  title: string;
  shortTitle: string;
  illustration: IllustrationKey;
  summary: string;
  intro: string;
  explanation: string[];
  treatments: { title: string; text: string }[];
  whenToSeek: string[];
  faqs: FAQ[];
  relatedCategories: ArticleCategory[];
  order: number;
};

export type IllustrationKey =
  | "implant"
  | "wisdom"
  | "trauma"
  | "pathology"
  | "tmj"
  | "orthognathic"
  | "infection"
  | "tooth";

export const ARTICLE_CATEGORIES = [
  { slug: "dental-implant-education", label: "Dental Implant Education" },
  { slug: "wisdom-tooth-awareness", label: "Wisdom Tooth Awareness" },
  { slug: "oral-maxillofacial-surgery", label: "Oral and Maxillofacial Surgery" },
  { slug: "oral-pathology", label: "Oral Pathology" },
  { slug: "jaw-health", label: "Jaw Health" },
  { slug: "oral-health", label: "Oral Health" },
  { slug: "patient-education", label: "Patient Education" },
  { slug: "treatment-guides", label: "Treatment Guides" },
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number]["slug"];

/** Article body is a small, safe block structure — never raw HTML — so CMS content cannot inject markup. */
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "note"; text: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  illustration: IllustrationKey;
  coverImage?: { src: string; alt: string };
  author: string;
  medicalReviewer?: string;
  publishedAt: string; // ISO date
  updatedAt: string; // ISO date
  featured?: boolean;
  status: "draft" | "published";
  body: ArticleBlock[];
  references: { label: string; url?: string }[];
  seo?: { title?: string; description?: string; ogImage?: string; noindex?: boolean };
};

export const GALLERY_CATEGORIES = [
  { slug: "portraits", label: "Professional Portraits" },
  { slug: "academic", label: "Academic Journey" },
  { slug: "clinical", label: "Clinical Environment" },
  { slug: "events", label: "Professional Events" },
  { slug: "education", label: "Medical Education" },
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number]["slug"];

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  title: string;
  caption: string;
  alt: string;
  /** Authentic photograph path, e.g. /images/gallery/portrait.jpg (file in public/). Absent = illustrated placeholder until a real photo is supplied. */
  src?: string;
  width: number;
  height: number;
  illustration?: IllustrationKey;
  order: number;
};

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  noindex?: boolean;
};

export type SiteContent = {
  profile: Profile;
  qualifications: Qualification[];
  expertise: ExpertiseArea[];
  articles: Article[];
  gallery: GalleryItem[];
  seo: PageSeo[];
};

export type SocialPlatform = "instagram" | "facebook" | "linkedin" | "youtube" | "x" | "google";
export type SocialLink = { platform: SocialPlatform; label: string; url: string; handle?: string };
