/**
 * GSAP + ScrollTrigger are loaded on demand after hydration, keeping them out of the
 * critical JavaScript. Callers receive the registered instances.
 */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let loading: Promise<typeof import("./gsap-impl")> | null = null;
export const loadGsap = () => (loading ??= import("./gsap-impl"));

/** Recalculate scroll-trigger positions if GSAP is already in use (e.g. after a route change). */
export const refreshScrollTriggers = () => {
  if (loading) void loading.then(({ ScrollTrigger }) => ScrollTrigger.refresh());
};
