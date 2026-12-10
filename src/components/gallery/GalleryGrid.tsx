import { useCallback, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Expand } from "lucide-react";
import type { GalleryItem } from "../../types/content";
import { GALLERY_CATEGORIES } from "../../types/content";
import { IllustrationPlate } from "../illustrations/Illustration";
import { Lightbox } from "./Lightbox";
import { EASE } from "../animations/motion";

export const galleryCategoryLabel = (slug: string) => GALLERY_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

export function GalleryMedia({ item, className = "", sizes }: { item: GalleryItem; className?: string; sizes?: string }) {
  if (item.src) {
    return <img src={item.src} alt={item.alt} width={item.width} height={item.height} sizes={sizes} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} />;
  }
  return <IllustrationPlate name={item.illustration ?? "tooth"} tone={item.order % 3 === 0 ? "navy" : item.order % 3 === 1 ? "ivory" : "teal"} className={`h-full w-full ${className}`} title={item.alt} />;
}

/** Masonry gallery with reveal on scroll, hover zoom and a keyboard-accessible lightbox. */
export function GalleryGrid({ items, columns = "sm:columns-2 lg:columns-3" }: { items: GalleryItem[]; columns?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const close = useCallback(() => setIndex(null), []);

  return (
    <>
      <ul className={`columns-2 gap-3 sm:gap-6 ${columns}`}>
        {items.map((item, i) => (
          <m.li
            key={item.id}
            className="mb-5 break-inside-avoid sm:mb-6"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.08 }}
          >
            <figure>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden text-left"
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
                aria-label={`View ${item.title} full screen`}
              >
                <span className="block h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-[1.04]">
                  <GalleryMedia item={item} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </span>
                <span className="absolute right-2 top-2 flex h-9 w-9 sm:right-4 sm:top-4 sm:h-10 sm:w-10 items-center justify-center bg-ivory/90 text-navy opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                </span>
              </button>
              <figcaption className="mt-2 flex flex-col-reverse gap-0.5 sm:mt-3 lg:flex-row lg:items-baseline lg:justify-between lg:gap-4">
                <span className="font-[family-name:var(--font-display)] text-base leading-snug text-navy sm:text-lg">{item.title}</span>
                <span className="font-[family-name:var(--font-label)] text-[0.5625rem] uppercase tracking-[0.16em] text-slate lg:shrink-0 lg:text-right sm:text-[0.625rem]">{galleryCategoryLabel(item.category)}</span>
              </figcaption>
              {!item.src && <p className="mt-1 hidden text-xs text-slate sm:block">Illustration — authorised photograph to follow.</p>}
            </figure>
          </m.li>
        ))}
      </ul>
      <Lightbox items={items} index={index} onClose={close} onIndex={setIndex} />
    </>
  );
}
