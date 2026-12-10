import { useEffect } from "react";
import type Lenis from "lenis";
import { prefersReducedMotion } from "./gsap";

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/**
 * Lenis smooth scrolling on fine-pointer devices only, loaded after hydration.
 * Disabled for reduced motion; touch and keyboard scrolling stay native.
 * Lenis drives the real window scroll, so ScrollTrigger keeps working unchanged.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    let cancelled = false;
    void import("lenis").then(({ default: L }) => {
      if (cancelled) return;
      lenis = new L({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.9, autoRaf: true });
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
