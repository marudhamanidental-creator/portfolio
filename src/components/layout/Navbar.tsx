import { useCallback, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { m } from "framer-motion";
import { Menu } from "lucide-react";
import { NAV } from "../../routes/nav";
import { useScrolled } from "../../hooks/useScrolled";
import { MobileMenu } from "./MobileMenu";
import { EASE } from "../animations/motion";

/** Pages whose header is dark teal: the bar uses ivory text there until the page scrolls. */
const DARK_TOP = new Set(["/profile"]);

export function Navbar() {
  const scrolled = useScrolled(40);
  const { pathname } = useLocation();
  const overDark = DARK_TOP.has(pathname.replace(/\/+$/, "") || "/") && !scrolled;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <m.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,border-color] duration-700 ease-[var(--ease-luxe)] ${
          scrolled ? "border-b border-line bg-ivory/92 text-navy backdrop-blur-md" : "border-b border-transparent"
        } ${overDark ? "text-ivory" : "text-navy"}`}
      >
        <div className="container-x flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Link to="/" className="group flex min-w-0 items-center gap-3" aria-label="Dr. C. Marudhamani — home">
            {/* Clinic emblem (caring hands), copied from drmarudhamani.in — public/images/brand/. */}
            <img
              src={overDark ? "/images/brand/emblem-light.webp" : "/images/brand/emblem.webp"}
              alt=""
              width={125}
              height={132}
              className="h-10 w-auto shrink-0 md:h-11"
            />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate font-[family-name:var(--font-display)] text-[1.2rem] font-medium tracking-tight">Dr. C. Marudhamani</span>
              <span className={`hidden font-[family-name:var(--font-label)] text-[0.625rem] uppercase tracking-[0.2em] sm:block ${overDark ? "text-ivory/70" : "text-teal-deep"}`}>
                Oral &amp; Maxillofacial Surgeon
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-8">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} className="group relative label block py-2">
                    {({ isActive }) => (
                      <>
                        <span className={isActive ? "" : "opacity-80 transition-opacity group-hover:opacity-100"}>{n.label}</span>
                        <span
                          aria-hidden
                          className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ease-[var(--ease-luxe)] ${
                            isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                        {isActive && <span className="sr-only"> (current page)</span>}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/contact" className={`btn hidden min-h-11 px-5 md:inline-flex ${overDark ? "btn-ghost-light" : "btn-outline"}`}>
              Contact
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu strokeWidth={1.25} className="h-6 w-6" />
            </button>
          </div>
        </div>
      </m.header>
      <MobileMenu open={open} onClose={close} />
    </>
  );
}
