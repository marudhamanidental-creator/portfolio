import { useEffect, useRef } from "react";
import type { Qualification } from "../../types/content";
import { loadGsap, prefersReducedMotion } from "../animations/gsap";
import { Reveal } from "../animations/Reveal";

type Milestone = { id: string; years: string; title: string; subtitle?: string; place: string; text: string; kind: "degree" | "practice" };

export function toMilestones(q: Qualification[], practiceSince: number, city: string): Milestone[] {
  return [
    ...q.map((x) => ({
      id: x.id,
      years: `${x.startYear} — ${x.endYear}`,
      title: `${x.abbreviation} · ${x.degree}`,
      subtitle: x.specialization,
      place: x.institution,
      text: x.description,
      kind: "degree" as const,
    })),
    {
      id: "practice",
      years: `${practiceSince} — Present`,
      title: "Consultant Oral & Maxillofacial Surgeon",
      place: city,
      text: "Clinical practice in oral and maxillofacial surgery, with patients seen by consultation.",
      kind: "practice" as const,
    },
  ];
}

/** Vertical timeline whose gold spine draws itself as the reader scrolls (GSAP ScrollTrigger). */
export function AcademicTimeline({ milestones, detailed = false, light = false }: { milestones: Milestone[]; detailed?: boolean; light?: boolean }) {
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    let revert: (() => void) | undefined;
    let cancelled = false;
    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-spine]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 60%", scrub: 0.8 } },
        );
        gsap.utils.toArray<HTMLElement>("[data-node]").forEach((n) => {
          gsap.fromTo(n, { scale: 0.4, opacity: 0.3 }, { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: n, start: "top 78%" } });
        });
      }, el);
      revert = () => ctx.revert();
    });
    return () => { cancelled = true; revert?.(); };
  }, []);

  const muted = light ? "text-ivory/65" : "text-slate";
  return (
    <ol ref={root} className="relative">
      <span aria-hidden className={`absolute bottom-0 left-[0.6875rem] top-0 w-px md:left-1/2 ${light ? "bg-line-light" : "bg-line"}`} />
      <span aria-hidden data-spine className="absolute bottom-0 left-[0.6875rem] top-0 w-px origin-top bg-gold md:left-1/2" />
      {milestones.map((m, i) => {
        const right = i % 2 === 1;
        return (
          <li key={m.id} className="relative grid gap-4 pb-16 pl-12 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0">
            <span data-node aria-hidden className={`absolute left-0 top-1 flex h-[1.4rem] w-[1.4rem] items-center justify-center border border-gold md:left-1/2 md:-translate-x-1/2 ${light ? "bg-navy-deep" : "bg-ivory-deep"}`}>
              <span className="h-1.5 w-1.5 bg-gold" />
            </span>
            <Reveal className={`${right ? "md:col-start-2" : "md:text-right"}`}>
              <p className={`numeral text-[clamp(2rem,4vw,3.25rem)] leading-none ${light ? "!text-gold" : ""}`}>{m.years}</p>
              <p className={`mt-3 eyebrow ${light ? "!text-gold-light" : ""}`}>{m.place}</p>
            </Reveal>
            <Reveal delay={0.12} className={`${right ? "md:col-start-1 md:row-start-1 md:text-right" : ""}`}>
              <h3 className={`t-h3 ${light ? "!text-ivory" : ""}`}>{m.title}</h3>
              {m.subtitle && <p className={`mt-2 font-[family-name:var(--font-display)] text-xl italic ${light ? "text-gold" : "text-teal-deep"}`}>{m.subtitle}</p>}
              {detailed && <p className={`mt-4 leading-relaxed ${muted}`}>{m.text}</p>}
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
