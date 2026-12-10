/** Canonical origin of the portfolio. Set VITE_SITE_URL at build time. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://www.drmarudhamani.com").replace(/\/$/, "");
export const SITE_NAME = "Dr. C. Marudhamani";
export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
export const DEFAULT_OG_IMAGE = "/og-image.png";
export const PROFILE_PDF = "/downloads/dr-c-marudhamani-professional-profile.pdf";
