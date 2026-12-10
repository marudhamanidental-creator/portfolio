import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { content } from "../../data";
import { TextReveal } from "../animations/TextReveal";
import { Reveal } from "../animations/Reveal";
import { breakable, contactChannels } from "./contactChannels";
import { SocialIcon } from "./SocialIcon";

/** Closing band on the home page: direct phone, WhatsApp, email and location, plus social profiles. */
export function ContactCTA() {
  const { profile } = content;
  const channels = contactChannels(profile).slice(0, 4);
  return (
    <section className="section relative overflow-hidden bg-aurora" aria-labelledby="cta-title">
      <div aria-hidden className="absolute -right-40 top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full border border-gold/15" />
      <div aria-hidden className="absolute -right-20 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full border border-gold/10" />
      <div className="container-x relative">
        <p className="eyebrow !text-gold-light">Get in Touch</p>
        <TextReveal as="h2" text="Connect. Consult. Learn More." accent={["Consult."]} accentTone="gold-light" className="mt-4 max-w-4xl t-h1 !text-ivory md:mt-6" />
        <span id="cta-title" className="sr-only">Contact</span>
        <Reveal delay={0.2}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/75 md:mt-6 md:text-lg">For consultations, second opinions and academic or professional correspondence, call, message or write directly.</p>
        </Reveal>

        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:mt-14 lg:grid-cols-4">
          {channels.map((ch, i) => (
            <Reveal as="li" key={ch.key} delay={0.08 * i}>
              <a href={ch.href} {...(ch.external ? { target: "_blank", rel: "noopener" } : {})} className="card-glass group flex h-full items-center gap-4 p-4 sm:flex-col sm:items-start sm:gap-8 sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold text-midnight">
                  <ch.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block eyebrow !text-ivory/55">{ch.label}</span>
                  <span className={`mt-1 block [overflow-wrap:break-word] sm:mt-2 font-[family-name:var(--font-display)] leading-snug text-ivory transition-colors group-hover:text-gold-light ${ch.key === "email" ? "text-lg" : "text-xl"}`}>{breakable(ch.value).map((part, j) => <span key={j} className="inline-block max-w-full [overflow-wrap:anywhere]">{part}</span>)}</span>
                  <span className="mt-1 hidden items-center gap-1 text-sm text-ivory/55 sm:mt-2 sm:inline-flex">{ch.hint}{ch.external && <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />}</span>
                  {ch.external && <span className="sr-only">(opens in a new tab)</span>}
                </span>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.3} className="mt-8 flex flex-col gap-5 border-t border-line-light pt-6 sm:pt-8 md:mt-12 sm:flex-row sm:items-center sm:justify-between">
          {profile.social.length > 0 ? (
            <ul className="flex flex-wrap items-center gap-3" aria-label="Social media">
              {profile.social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="me noopener" aria-label={`${s.label} (opens in a new tab)`} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold-light transition-colors hover:border-gold-light hover:bg-gold-light hover:text-midnight">
                    <SocialIcon platform={s.platform} className="h-[1.1rem] w-[1.1rem]" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ivory/55">{profile.contact.affiliation.note ?? "Consultations by appointment"} · {profile.contact.city}, {profile.contact.state}</p>
          )}
          <Link to="/contact" className="link-draw !text-ivory">All contact details <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>
        </Reveal>
      </div>
    </section>
  );
}
