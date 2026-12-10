import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ExpertiseArea } from "../../types/content";
import { IllustrationPlate } from "../illustrations/Illustration";
import { EASE } from "../animations/motion";
import { Reveal } from "../animations/Reveal";

/**
 * Desktop: an index of specialties on the left drives a sticky illustrated plate on the right.
 * Mobile/tablet: each specialty becomes its own editorial card.
 */
export function ExpertiseShowcase({ items }: { items: ExpertiseArea[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const cur = items[active];

  return (
    <>
      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8">
        <ol className="col-span-6 border-t border-line">
          {items.map((e, i) => (
            <li key={e.slug} className="border-b border-line">
              <Link
                to={`/expertise/${e.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-4 py-6"
                aria-describedby={`exp-sum-${e.slug}`}
              >
                <span className={`numeral text-lg transition-colors ${active === i ? "" : "!text-slate/60"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`font-[family-name:var(--font-display)] text-[clamp(1.75rem,2.6vw,2.5rem)] leading-tight transition-colors duration-500 ${active === i ? "text-navy" : "text-navy/45"}`}>
                  {e.title}
                </span>
                <ArrowUpRight aria-hidden className={`h-5 w-5 transition-all duration-500 ${active === i ? "translate-x-0 text-gold-deep opacity-100" : "-translate-x-2 opacity-0"}`} strokeWidth={1.25} />
                <span id={`exp-sum-${e.slug}`} className="sr-only">{e.summary}</span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="col-span-5 col-start-8">
          <div className="sticky top-[calc(var(--nav-h)+2rem)]">
            <div className="relative ratio-portrait">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={cur.slug}
                  className="absolute inset-0"
                  initial={reduce ? false : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                  animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={reduce ? undefined : { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <IllustrationPlate name={cur.illustration} figure={`Fig. ${String(active + 2).padStart(2, "0")}`} caption={cur.shortTitle} className="h-full w-full" title={`Illustration: ${cur.title}`} />
                </m.div>
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <m.div key={cur.slug} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                <p className="mt-6 t-body">{cur.summary}</p>
                <Link to={`/expertise/${cur.slug}`} className="link-draw mt-5">
                  Learn more <span className="sr-only">about {cur.title}</span> <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                </Link>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ol className="grid gap-x-6 gap-y-5 sm:gap-y-14 md:grid-cols-2 lg:hidden">
        {items.map((e, i) => (
          <Reveal as="li" key={e.slug} delay={(i % 2) * 0.08}>
            <ExpertiseCard e={e} index={i} />
          </Reveal>
        ))}
      </ol>
    </>
  );
}

export function ExpertiseCard({ e, index }: { e: ExpertiseArea; index: number }) {
  return (
    <article className="group grid grid-cols-[5.5rem_1fr] items-start gap-x-4 sm:block">
      <Link to={`/expertise/${e.slug}`} className="block" aria-label={`${e.title} — learn more`}>
        <IllustrationPlate compact name={e.illustration} figure={String(index + 1).padStart(2, "0")} caption={e.shortTitle} className="aspect-square transition-colors duration-700 group-hover:bg-sand sm:aspect-[3/2]" />
      </Link>
      <div className="min-w-0">
      <h3 className="text-[1.3rem] leading-tight sm:mt-6 sm:t-h3">
        <Link to={`/expertise/${e.slug}`} className="transition-colors hover:text-teal-deep">{e.title}</Link>
      </h3>
      <p className="mt-1.5 line-clamp-3 text-[0.9375rem] leading-relaxed text-slate sm:mt-3 sm:line-clamp-none sm:t-body">{e.summary}</p>
      <Link to={`/expertise/${e.slug}`} className="link-draw mt-4 !hidden sm:!inline-flex" tabIndex={-1} aria-hidden>
        Learn more <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
      </Link>
      </div>
    </article>
  );
}
