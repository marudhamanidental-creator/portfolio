import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SmoothScroll, getLenis } from "../animations/SmoothScroll";
import { refreshScrollTriggers } from "../animations/gsap";

export function SiteLayout() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0);
    // Move focus to the new page for keyboard and screen-reader users.
    main.current?.focus({ preventScroll: true });
    requestAnimationFrame(refreshScrollTriggers);
  }, [pathname]);

  return (
    <>
      <a href="#main" className="sr-only-focusable fixed left-4 top-4 z-[70] bg-navy px-4 py-3 text-ivory">Skip to content</a>
      <SmoothScroll />
      <Navbar />
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
