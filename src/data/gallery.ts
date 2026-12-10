import type { GalleryItem } from "../types/content";

/**
 * Gallery frames. Only authentic, authorised photographs may be published.
 * To add a photo: put the file in public/images/gallery/ and set `src: "/images/gallery/name.jpg"`
 * (plus its real width/height ratio). Until then each frame shows an illustration and is
 * labelled as such — no stock image stands in for the doctor.
 */
export const gallery: GalleryItem[] = [
  { id: "g-portrait-1", category: "portraits", title: "Formal portrait", caption: "Professional portrait", alt: "Illustrated placeholder for Dr. C. Marudhamani's professional portrait", width: 4, height: 5, illustration: "tooth", order: 1 },
  { id: "g-academic-1", category: "academic", title: "JKKN Dental College", caption: "Bachelor of Dental Surgery, 1992–1997", alt: "Illustrated placeholder for a photograph from JKKN Dental College", width: 3, height: 2, illustration: "wisdom", order: 2 },
  { id: "g-clinical-1", category: "clinical", title: "Surgical suite", caption: "Clinical environment", alt: "Illustrated placeholder for the clinical environment", width: 3, height: 4, illustration: "implant", order: 3 },
  { id: "g-academic-2", category: "academic", title: "Government Dental College", caption: "MDS, Oral & Maxillofacial Surgery, 1998–2000", alt: "Illustrated placeholder for a photograph from the Government Dental College", width: 4, height: 5, illustration: "orthognathic", order: 4 },
  { id: "g-education-1", category: "education", title: "Patient education", caption: "Explaining treatment options", alt: "Illustrated placeholder for a patient education session", width: 3, height: 2, illustration: "pathology", order: 5 },
  { id: "g-events-1", category: "events", title: "Professional meeting", caption: "Continuing dental education", alt: "Illustrated placeholder for a professional event", width: 1, height: 1, illustration: "tmj", order: 6 },
  { id: "g-clinical-2", category: "clinical", title: "Consultation room", caption: "Where every plan is discussed", alt: "Illustrated placeholder for the consultation room", width: 3, height: 2, illustration: "infection", order: 7 },
  { id: "g-portrait-2", category: "portraits", title: "In practice", caption: "At work in Erode", alt: "Illustrated placeholder for a portrait in practice", width: 3, height: 4, illustration: "trauma", order: 8 },
];
