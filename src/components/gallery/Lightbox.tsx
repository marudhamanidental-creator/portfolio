import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { GalleryItem } from "../../types/content";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { GalleryMedia, galleryCategoryLabel } from "./GalleryGrid";
import { EASE } from "../animations/motion";

export function Lightbox({ items, index, onClose, onIndex }: { items: GalleryItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const open = index !== null;
  useFocusTrap(ref, open, onClose);

  useEffect(() => {
    if (!open) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onIndex(((index ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex(((index ?? 0) - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", on);
    return () => document.removeEventListener("keydown", on);
  }, [open, index, items.length, onIndex]);

  const item = open ? items[index] : null;
  const fullscreen = () => {
    const el = ref.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.().catch(() => undefined);
  };

  return (
    <AnimatePresence>
      {item && (
        <m.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} — image ${index! + 1} of ${items.length}`}
          className="fixed inset-0 z-[80] flex flex-col bg-navy-deep/97 text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          data-lenis-prevent
        >
          <div className="container-x flex h-[var(--nav-h)] items-center justify-between gap-4">
            <p className="font-[family-name:var(--font-label)] text-xs uppercase tracking-[0.2em] text-ivory/60" aria-live="polite">
              {String(index! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <div className="flex gap-1">
              <button type="button" onClick={fullscreen} className="flex h-11 w-11 items-center justify-center hover:text-gold" aria-label="Toggle full screen">
                <Maximize2 className="h-5 w-5" strokeWidth={1.25} />
              </button>
              <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center hover:text-gold" aria-label="Close viewer">
                <X className="h-6 w-6" strokeWidth={1.25} />
              </button>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-14 sm:px-20">
            <AnimatePresence mode="wait">
              <m.figure
                key={item.id}
                className="flex max-h-full w-full max-w-5xl flex-col items-center"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <div className="max-h-[70vh] w-auto max-w-full" style={{ aspectRatio: `${item.width} / ${item.height}`, height: "min(70vh, 100%)" }}>
                  <GalleryMedia item={item} sizes="100vw" />
                </div>
                <figcaption className="mt-5 text-center">
                  <p className="font-[family-name:var(--font-display)] text-2xl">{item.title}</p>
                  <p className="mt-1 text-sm text-ivory/65">{item.caption} · {galleryCategoryLabel(item.category)}</p>
                </figcaption>
              </m.figure>
            </AnimatePresence>
            <button type="button" onClick={() => onIndex((index! - 1 + items.length) % items.length)} className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-line-light hover:border-gold sm:left-6" aria-label="Previous image">
              <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
            </button>
            <button type="button" onClick={() => onIndex((index! + 1) % items.length)} className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-line-light hover:border-gold sm:right-6" aria-label="Next image">
              <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>
          <div className="h-8" />
        </m.div>
      )}
    </AnimatePresence>
  );
}
