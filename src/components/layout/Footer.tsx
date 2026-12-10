import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { content } from "../../data";
import { NAV } from "../../routes/nav";
import { Reveal } from "../animations/Reveal";
import { SocialIcon } from "../contact/SocialIcon";

export function Footer() {
  const { profile, expertise, articles } = content;
  const c = profile.contact;
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-aurora" aria-labelledby="footer-title">
      <div className="container-x pt-[var(--section-y-sm)]">
        <Reveal>
          <p className="eyebrow !text-gold-light">Oral &amp; Maxillofacial Surgery · Erode</p>
          <h2 id="footer-title" className="mt-4 max-w-4xl !text-ivory t-h1 md:mt-5">
            Dr. C. Marudhamani <span className="block italic text-gold-grad-light">{profile.qualifications}</span>
          </h2>
          <p className="mt-4 label text-ivory/70">{profile.designation}</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-line-light pt-9 text-[0.9375rem] sm:gap-12 sm:pt-12 sm:text-base md:mt-16 lg:grid-cols-12">
          <nav aria-label="Footer" className="lg:col-span-3">
            <h3 className="eyebrow !text-ivory/60">Navigate</h3>
            <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {[{ to: "/", label: "Home" }, ...NAV, { to: "/contact", label: "Contact" }].map((n) => (
                <li key={n.to}><Link to={n.to} className="text-ivory/85 transition-colors hover:text-gold-light">{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <h3 className="eyebrow !text-ivory/60">Expertise</h3>
            <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {expertise.map((e) => (
                <li key={e.slug}><Link to={`/expertise/${e.slug}`} className="text-ivory/85 transition-colors hover:text-gold-light">{e.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h3 className="eyebrow !text-ivory/60">Journal</h3>
            <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
              {articles.slice(0, 3).map((a) => (
                <li key={a.slug}><Link to={`/journal/${a.slug}`} className="block leading-snug text-ivory/85 transition-colors hover:text-gold-light">{a.title}</Link></li>
              ))}
            </ul>
          </div>
          <address className="col-span-2 not-italic sm:col-span-1 lg:col-span-3">
            <h3 className="eyebrow !text-ivory/60">Contact</h3>
            <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3 text-ivory/85">
              <li><a href={`tel:${c.phoneE164}`} className="hover:text-gold-light">{c.phoneDisplay}</a></li>
              <li><a href={`mailto:${c.email}`} className="break-all hover:text-gold-light">{c.email}</a></li>
              <li>{c.city}, {c.state}</li>
              {c.affiliation.url && (
                <li>
                  <a href={c.affiliation.url} rel="noopener" target="_blank" className="inline-flex items-center gap-1 hover:text-gold-light">
                    {c.affiliation.name} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden /><span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              )}
            </ul>
            {profile.social.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-3" aria-label="Social media">
                {profile.social.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="me noopener" target="_blank" aria-label={`${s.label} (opens in a new tab)`} className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold-light transition-colors hover:bg-gold-light hover:text-midnight">
                      <SocialIcon platform={s.platform} className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </address>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line-light py-6 sm:py-8 md:mt-16 text-sm text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} Dr. C. Marudhamani. All rights reserved.</p>
          <p className="max-w-xl text-xs leading-relaxed">Information on this website is general patient education and is not a substitute for a personal clinical examination.</p>
          <ul className="flex gap-6">
            <li><Link to="/privacy" className="hover:text-gold-light">Privacy</Link></li>
            <li><Link to="/terms" className="hover:text-gold-light">Terms</Link></li>
          </ul>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none select-none whitespace-nowrap text-center font-[family-name:var(--font-display)] text-[19vw] italic leading-[0.8] text-ivory/[0.04]">Marudhamani</p>
    </footer>
  );
}
