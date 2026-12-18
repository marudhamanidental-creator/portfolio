import type { Profile, Qualification } from "../types/content";

/**
 * Verified professional information supplied for the portfolio.
 * Rule: never add awards, memberships, publications or affiliations that
 * Dr. Marudhamani has not confirmed. Empty lists are hidden on the site.
 */
export const profile: Profile = {
  name: "Dr. C. Marudhamani",
  honorific: "Dr.",
  qualifications: "BDS, MDS",
  designation: "Consultant Oral & Maxillofacial Surgeon",
  practiceSince: 2000,
  // CONFIRM before launch: "over 25 years" was supplied subject to verification.
  experienceVerified: false,
  shortBio:
    "Dr. C. Marudhamani is a Consultant Oral & Maxillofacial Surgeon in Erode, Tamil Nadu. Trained at JKKN Dental College (BDS) and the Government Dental College (MDS, Oral & Maxillofacial Surgery), Dr. Marudhamani has devoted a career to the surgical care of the mouth, teeth and jaws.",
  biography: [
    "Dr. C. Marudhamani's path into surgery began with a Bachelor of Dental Surgery at JKKN Dental College, completed in 1997. Drawn to the precision and responsibility of surgical dentistry, Dr. Marudhamani went on to specialise, completing a Master of Dental Surgery in Oral & Maxillofacial Surgery at the Government Dental College in 2000.",
    "Since then, Dr. Marudhamani's clinical work has centred on the surgical side of oral care: the removal of impacted wisdom teeth, dental implants, the management of facial and jaw injuries, oral pathology, disorders of the jaw joint and the treatment of orofacial infections.",
    "Dr. Marudhamani practises in Erode, where patients are seen by consultation. The approach is unhurried and explanatory — every patient should understand their diagnosis, the options available and what recovery will involve before any treatment begins.",
  ],
  philosophy: [
    { title: "Patient comfort", text: "Surgery can feel daunting. Careful planning, gentle technique and clear aftercare are part of the treatment, not an afterthought." },
    { title: "Evidence-based treatment", text: "Recommendations follow current clinical evidence and accepted surgical guidelines, adapted to each patient's health and circumstances." },
    { title: "Responsible decisions", text: "The right treatment is sometimes the smaller one. Surgery is advised only when it is genuinely in the patient's interest." },
    { title: "Clear communication", text: "Diagnosis, options, risks and recovery are explained in plain language, with time for questions, before consent is asked for." },
    { title: "Long-term oral health", text: "Every procedure is planned with the years ahead in mind — function, comfort and the health of the surrounding teeth and bone." },
  ],
  clinicalInterests: [
    "Dental implantology",
    "Impacted and wisdom tooth surgery",
    "Maxillofacial trauma",
    "Oral pathology and biopsy",
    "Temporomandibular joint (TMJ) disorders",
    "Corrective jaw surgery",
    "Orofacial infections",
  ],
  achievements: [],
  activities: [],
  /** Official portrait. The PDF profile uses the .jpg version of the same file name. */
  portrait: { src: "/images/dr-c-marudhamani.webp", alt: "Portrait of Dr. C. Marudhamani, Consultant Oral & Maxillofacial Surgeon" },
  editorialPhoto: undefined,
  contact: {
    phoneDisplay: "+91 95979 93355",
    phoneE164: "+919597993355",
    whatsappE164: "919597993355",
    email: "care@drmarudhamanidental.com",
    city: "Erode",
    state: "Tamil Nadu",
    country: "India",
    affiliation: {
      name: "Dr. C. Marudhamani Dental Clinic",
      url: "https://www.drmarudhamanidental.com",
      note: "Consultations by appointment",
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dr.+C.+Marudhamani+Dental+Clinic+Erode",
  },
  /**
   * Social profiles — add the doctor's real accounts here and they appear automatically
   * on the Contact page, the contact band and the footer. Supported platforms:
   * instagram, facebook, linkedin, youtube, x, google (Google Business profile). Example:
   *   { platform: "instagram", label: "Instagram", handle: "@drmarudhamani", url: "https://www.instagram.com/drmarudhamani" },
   */
  social: [],
};

export const qualifications: Qualification[] = [
  {
    id: "bds",
    degree: "Bachelor of Dental Surgery",
    abbreviation: "BDS",
    institution: "JKKN Dental College",
    startYear: 1992,
    endYear: 1997,
    description:
      "Undergraduate dental education covering the medical and dental sciences, clinical dentistry and an internship in patient care — the foundation for a career in surgical dentistry.",
    order: 1,
  },
  {
    id: "mds",
    degree: "Master of Dental Surgery",
    abbreviation: "MDS",
    specialization: "Oral & Maxillofacial Surgery",
    institution: "Government Dental College",
    startYear: 1998,
    endYear: 2000,
    description:
      "Postgraduate specialist training in the surgical diagnosis and treatment of diseases, injuries and defects of the mouth, jaws and face.",
    order: 2,
  },
];

/** Years in practice, derived from practiceSince so the figure stays accurate. */
export const yearsInPractice = (p: Pick<Profile, "practiceSince">, now = new Date()) =>
  now.getFullYear() - p.practiceSince;
