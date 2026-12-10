import { useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, m } from "framer-motion";
import { Phone, X } from "lucide-react";
import { NAV } from "../../routes/nav";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { content } from "../../data";
import { EASE } from "../animations/motion";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  const { contact } = content.profile;
  const items = [{ to: "/", label: "Home" }, ...NAV, { to: "/contact", label: "Contact" }];

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={ref}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col bg-aurora"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="container-x flex h-[var(--nav-h)] items-center justify-between">
            <span className="font-[family-name:var(--font-display)] text-xl">Dr. C. Marudhamani</span>
            <button type="button" onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center" aria-label="Close menu">
              <X strokeWidth={1.25} className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto pb-8 pt-6">
            <ol className="border-t border-line-light">
              {items.map((n, i) => (
                <m.li
                  key={n.to}
                  className="border-b border-line-light"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.25 + i * 0.05 }}
                >
                  <NavLink
                    to={n.to}
                    end={n.to === "/"}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-baseline gap-5 py-4 font-[family-name:var(--font-display)] text-[clamp(1.75rem,7vw,2.75rem)] leading-none transition-colors ${isActive ? "text-gold" : "hover:text-gold"}`
                    }
                  >
                    <span className="font-[family-name:var(--font-label)] text-xs tracking-[0.2em] text-ivory/50">{String(i + 1).padStart(2, "0")}</span>
                    {n.label}
                  </NavLink>
                </m.li>
              ))}
            </ol>
          </nav>
          <div className="container-x grid gap-3 border-t border-line-light py-6 sm:grid-cols-2">
            <a href={`tel:${contact.phoneE164}`} className="btn btn-ghost-light w-full">
              <Phone className="h-4 w-4" strokeWidth={1.5} /> Call
            </a>
            <Link to="/contact" onClick={onClose} className="btn btn-light w-full">
              Contact
            </Link>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
