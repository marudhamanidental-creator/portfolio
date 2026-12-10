import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { content } from "../../data";
import { TextReveal } from "../animations/TextReveal";
import { MaskReveal } from "../animations/MaskReveal";
import { EASE } from "../animations/motion";
import { Portrait } from "../ui/Portrait";
import { HeroFallback } from "./HeroFallback";
import { TOOTH_LAYERS, type ToothLayer } from "./layers";

const ToothModel3D = lazy(() => import("./ToothModel3D"));

/** Decide on the client whether this device should run the WebGL model. */
function useCan3D() {
  const [can, setCan] = useState(false);
  useEffect(() => {
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;
    if (nav.deviceMemory !== undefined && nav.deviceMemory < 3) return;
    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) return;
    } catch {
      return;
    }
    // Wait until the browser is idle so 3D never delays first paint or text.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => setCan(true), { timeout: 1500 });
    else setTimeout(() => setCan(true), 600);
  }, []);
  return can;
}

export function HeroSection() {
  const { profile } = content;
  const reduce = !!useReducedMotion();
  const can3D = useCan3D();
  const [layer, setLayer] = useState<ToothLayer>("exterior");
  const [visible, setVisible] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const yStage = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-8%"]);

  // Pause the render loop when the hero is off screen.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const current = TOOTH_LAYERS.find((l) => l.id === layer)!;

  return (
    <section ref={section} aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ivory text-charcoal">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_75%_42%,rgba(168,184,170,0.42),transparent_70%),radial-gradient(50%_50%_at_6%_100%,rgba(195,167,121,0.20),transparent_70%),linear-gradient(180deg,#fffefa_0%,#f5f1e8_100%)]" />
      <div aria-hidden className="absolute inset-y-0 left-[var(--gutter)] -z-10 hidden w-px bg-line min-[90rem]:block" />

      <div className="container-x grid grid-cols-1 items-center gap-x-8 gap-y-8 pb-12 pt-[calc(var(--nav-h)+1.75rem)] lg:min-h-[100svh] lg:grid-cols-12 lg:gap-y-10 lg:pb-16 lg:pt-[calc(var(--nav-h)+2.5rem)]">
        <m.div style={{ y: yText }} className="relative z-10 min-w-0 lg:col-span-6 xl:col-span-6">
          <m.p
            className="eyebrow !text-gold-deep"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          >
            Consultant Oral &amp; Maxillofacial Surgeon · Erode
          </m.p>

          <h1 id="hero-title" className="sr-only">Experience. Precision. Compassion. — Dr. C. Marudhamani, BDS, MDS, Consultant Oral &amp; Maxillofacial Surgeon</h1>
          <div aria-hidden className="mt-4 md:mt-6">
            <TextReveal as="span" text="Experience." immediate delay={0.45} className="block t-display !text-navy" />
            <TextReveal as="span" text="Precision." immediate delay={0.6} accent={["Precision"]} accentTone="gold" className="block t-display" />
            <TextReveal as="span" text="Compassion." immediate delay={0.75} className="block t-display !text-navy" />
          </div>

          <div className="mt-7 flex items-center gap-4 md:mt-10 md:gap-5">
            <MaskReveal immediate delay={0.9} className="frame ratio-portrait w-16 shrink-0 sm:w-24">
              <Portrait priority sizes="96px" />
            </MaskReveal>
            <m.div initial={reduce ? false : { opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: EASE, delay: 1.1 }}>
              <p className="font-[family-name:var(--font-display)] text-2xl leading-tight text-navy text-[1.375rem] sm:text-[1.75rem]">{profile.name}</p>
              <p className="label mt-1 text-gold-deep">{profile.qualifications}</p>
              <p className="mt-1 text-sm text-slate">{profile.designation}</p>
            </m.div>
          </div>

          <m.p
            className="mt-6 max-w-xl text-base leading-relaxed text-slate md:mt-8 md:text-[1.0625rem]"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.2 }}
          >
            Dedicated to advancing oral and maxillofacial care through clinical experience, precision and a patient-centred approach.
          </m.p>

          <m.div
            className="mt-7 flex flex-col gap-3 min-[560px]:flex-row min-[560px]:flex-wrap md:mt-10"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.35 }}
          >
            <Link to="/profile" className="btn btn-primary">
              Explore Professional Profile <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </Link>
            <Link to="/contact" className="btn btn-outline">Contact Details</Link>
          </m.div>
        </m.div>

        <m.div style={{ y: yStage }} className="relative lg:col-span-6">
          <figure className="relative">
            <m.div
              ref={stage}
              className="relative mx-auto aspect-square w-full max-w-[17rem] sm:max-w-[28rem] lg:max-w-[38rem]"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.8, ease: EASE, delay: 0.5 }}
            >
              {/* Atlas-style orbit & scale marks */}
              <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 h-full w-full text-navy/15">
                <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="0.6" />
                <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 5" />
                {Array.from({ length: 72 }).map((_, i) => (
                  <line key={i} x1="200" y1="6" x2="200" y2={i % 6 === 0 ? 16 : 11} stroke="currentColor" strokeWidth="0.6" transform={`rotate(${i * 5} 200 200)`} />
                ))}
              </svg>
              {can3D ? (
                <Suspense fallback={<HeroFallback className="absolute inset-[16%] h-[68%] w-[68%] opacity-90" />}>
                  <ToothModel3D layer={layer} reduceMotion={reduce} active={visible} />
                </Suspense>
              ) : (
                <HeroFallback className="absolute inset-[16%] h-[68%] w-[68%]" />
              )}
            </m.div>

            <figcaption className="mx-auto mt-4 max-w-[38rem] md:mt-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3 font-[family-name:var(--font-label)] text-[0.6875rem] uppercase tracking-[0.2em] text-teal-deep">
                <span>Fig. 01 — Mandibular molar</span>
                <span className="hidden sm:inline">Explore the layers</span>
              </div>
              <div role="group" aria-label="Tooth anatomy layers" className="mt-3 flex flex-wrap gap-x-0.5 gap-y-2 md:mt-4 md:gap-x-1">
                {TOOTH_LAYERS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    aria-pressed={layer === l.id}
                    onClick={() => setLayer(l.id)}
                    className={`min-h-11 px-2 font-[family-name:var(--font-label)] text-[0.6875rem] uppercase tracking-[0.12em] min-[400px]:px-3 sm:px-4 sm:text-xs sm:tracking-[0.16em] transition-colors duration-500 ${
                      layer === l.id ? "bg-navy text-ivory" : "text-slate hover:text-navy"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <p aria-live="polite" className="mt-4 min-h-[3.2em] max-w-md text-[0.8125rem] md:text-sm leading-relaxed text-slate">{current.text}</p>
            </figcaption>
          </figure>
        </m.div>
      </div>

      <div aria-hidden className="absolute bottom-6 left-[var(--gutter)] hidden items-center gap-4 lg:flex">
        <span className="relative block h-14 w-px overflow-hidden bg-navy/15">
          <span className="absolute inset-0 animate-scroll-cue bg-gold" />
        </span>
        <span className="font-[family-name:var(--font-label)] text-[0.6875rem] uppercase tracking-[0.24em] text-slate">Scroll</span>
      </div>
    </section>
  );
}
