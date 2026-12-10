import { m, useReducedMotion } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { EASE } from "../animations/motion";

export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  // Marks the page as interactive (used by end-to-end tests to wait for hydration).
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);
  return (
    <m.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </m.div>
  );
}
