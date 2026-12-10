import { useState } from "react";
import { content } from "../data";
import { GALLERY_CATEGORIES } from "../types/content";
import { Seo } from "../components/ui/Seo";
import { seoFor } from "../utils/seo";
import { breadcrumbSchema } from "../utils/schema";
import { PageHeader } from "../components/ui/PageHeader";
import { GalleryGrid } from "../components/gallery/GalleryGrid";

export default function Gallery() {
  const { gallery } = content;
  const [cat, setCat] = useState("");
  const items = cat ? gallery.filter((g) => g.category === cat) : gallery;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }];
  const filters = [{ slug: "", label: "All" }, ...GALLERY_CATEGORIES.filter((c) => gallery.some((g) => g.category === c.slug))];
  return (
    <>
      <Seo {...seoFor("/gallery")} path="/gallery" jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHeader eyebrow="Gallery" title="Portraits, Places and Professional Moments."
        accent={["Professional", "Moments"]} lead="Authentic, authorised photographs from a professional life in oral and maxillofacial surgery." crumbs={crumbs} />
      <section className="section-sm" aria-label="Photographs">
        <div className="container-x">
          <div role="group" aria-label="Filter by category" className="-mx-[var(--gutter)] mb-12 overflow-x-auto px-[var(--gutter)]">
            <div className="flex min-w-max gap-2 border-b border-line pb-4">
              {filters.map((f) => (
                <button key={f.slug} type="button" aria-pressed={cat === f.slug} onClick={() => setCat(f.slug)} className={`min-h-11 px-4 label transition-colors ${cat === f.slug ? "bg-navy text-ivory" : "text-navy hover:bg-navy/5"}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">{items.length} images shown</p>
          <GalleryGrid key={cat} items={items} />
        </div>
      </section>
    </>
  );
}
