import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "./motion";

/** Reveals an image or panel by drawing back a clip-path mask (portrait reveal). */
export function MaskReveal({ children, className = "", delay = 0, immediate = false, direction = "up" }: { children: ReactNode; className?: string; delay?: number; immediate?: boolean; direction?: "up" | "left" }) {
  const reduce = useReducedMotion();
  const from = direction === "up" ? "inset(100% 0% 0% 0%)" : "inset(0% 100% 0% 0%)";
  const to = { clipPath: "inset(0% 0% 0% 0%)" };
  return (
    <m.div
      className={className}
      initial={reduce ? false : { clipPath: from }}
      {...(immediate ? { animate: to } : { whileInView: to, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
      transition={{ duration: 1.6, ease: EASE, delay }}
    >
      <m.div
        className="h-full w-full"
        initial={reduce ? false : { scale: 1.14 }}
        {...(immediate ? { animate: { scale: 1 } } : { whileInView: { scale: 1 }, viewport: { once: true } })}
        transition={{ duration: 2.2, ease: EASE, delay }}
      >
        {children}
      </m.div>
    </m.div>
  );
}
