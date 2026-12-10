import { m, useReducedMotion } from "framer-motion";
import { DUR, EASE } from "./motion";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view (hero). */
  immediate?: boolean;
  stagger?: number;
  /** Words to render in the burnished-gold accent (punctuation ignored), e.g. ["Precision"]. */
  accent?: string[];
  /** Accent style: "gold" on light backgrounds, "gold-light" on dark ones. */
  accentTone?: "gold" | "gold-light";
};

/**
 * Editorial word-by-word reveal: each word rises from behind a mask.
 * The full sentence stays in the DOM as real text for SEO and screen readers.
 */
export function TextReveal({ text, as = "h2", className, delay = 0, immediate = false, stagger = 0.06, accent, accentTone = "gold" }: Props) {
  const reduce = useReducedMotion();
  const Tag = as;
  const words = text.split(" ");
  const animate = { y: "0%", opacity: 1 };
  const bare = (w: string) => w.replace(/[^\p{L}\p{N}'-]/gu, "").toLowerCase();
  const accented = new Set((accent ?? []).map(bare));
  const accentClass = accentTone === "gold-light" ? " italic text-gold-grad-light" : " italic text-gold-grad";
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <m.span
            className={`inline-block will-change-transform pr-[0.04em]${accented.has(bare(w)) ? accentClass : ""}`}
            initial={reduce ? false : { y: "105%", opacity: 0 }}
            {...(immediate ? { animate } : { whileInView: animate, viewport: { once: true, margin: "0px 0px -8% 0px" } })}
            transition={{ duration: DUR.slow, ease: EASE, delay: delay + i * stagger }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}
