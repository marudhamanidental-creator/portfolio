import { useEffect, useRef, type ReactNode } from "react";
import { loadGsap, prefersReducedMotion } from "./gsap";

/** Moves its child slowly against the scroll for depth. GSAP ScrollTrigger, scrubbed. */
export function Parallax({ children, amount = 12, className = "" }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let revert: (() => void) | undefined;
    let cancelled = false;
    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el.firstElementChild,
          { yPercent: -amount / 2 },
          { yPercent: amount / 2, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } },
        );
      }, el);
      revert = () => ctx.revert();
    });
    return () => { cancelled = true; revert?.(); };
  }, [amount]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="h-full w-full scale-[1.14]">{children}</div>
    </div>
  );
}
