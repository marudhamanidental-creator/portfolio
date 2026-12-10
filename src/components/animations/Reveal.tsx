import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { DUR, EASE } from "./motion";

type Props = { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "section" | "article" };

/** Fades and lifts content into place once, when it enters the viewport. */
export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const M = m[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: DUR.base, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}
