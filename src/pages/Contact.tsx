import { ArrowUpRight, Clock, ShieldAlert } from "lucide-react";
import { content } from "../data";
import { Seo } from "../components/ui/Seo";
import { seoFor } from "../utils/seo";
import { absoluteUrl } from "../utils/site";
import { breadcrumbSchema } from "../utils/schema";
import { PageHeader } from "../components/ui/PageHeader";
import { Reveal } from "../components/animations/Reveal";
import { breakable, contactChannels } from "../components/contact/contactChannels";
import { SocialIcon } from "../components/contact/SocialIcon";

export default function Contact() {
  const { profile } = content;
  const c = profile.contact;
  const channels = contactChannels(profile);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }];
  const contactPage = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Dr. C. Marudhamani",
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      telephone: c.phoneE164,
      email: c.email,
      address: { "@type": "PostalAddress", addressLocality: c.city, addressRegion: c.state, addressCountry: "IN" },
      ...(profile.social.length ? { sameAs: profile.social.map((s) => s.url) } : {}),
    },
  };

  return (
    <>
      <Seo {...seoFor("/contact")} path="/contact" jsonLd={[breadcrumbSchema(crumbs), contactPage]} />
      <PageHeader
        eyebrow="Contact"
        title="Connect. Consult. Learn More."
        accent={["Consult."]}
        lead="For consultations, second opinions and professional or academic correspondence — call, message or write directly."
        crumbs={crumbs}
      />

      <section className="section-sm bg-aurora" aria-labelledby="channels-title">
        <div className="container-x">
          <h2 id="channels-title" className="sr-only">Ways to get in touch</h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {channels.map((ch, i) => (
              <Reveal as="li" key={ch.key} delay={0.06 * i} className={ch.key === "phone" ? "sm:col-span-2 lg:col-span-1" : undefined}>
                <a href={ch.href} {...(ch.external ? { target: "_blank", rel: "noopener" } : {})} className="card-glass group flex h-full items-center gap-4 p-4 sm:flex-col sm:items-stretch sm:gap-10 sm:p-8">
                  <span className="flex shrink-0 items-start justify-between">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br sm:h-14 sm:w-14 from-gold-light to-gold text-navy-deep shadow-[0_14px_30px_-16px_rgba(195,167,121,0.7)]">
                      <ch.icon className="h-6 w-6" strokeWidth={1.4} aria-hidden />
                    </span>
                    <ArrowUpRight aria-hidden className="hidden h-5 w-5 text-gold transition-transform sm:block duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block eyebrow !text-teal">{ch.label}</span>
                    <span className={`mt-1 block [overflow-wrap:break-word] sm:mt-3 font-[family-name:var(--font-display)] leading-tight text-ivory transition-colors group-hover:text-gold-light ${ch.key === "email" ? "text-[1.05rem] min-[400px]:text-[1.15rem] sm:text-[1.4rem]" : "text-[1.3rem] sm:text-[1.65rem]"}`}>{breakable(ch.value).map((part, j) => <span key={j} className="inline-block max-w-full [overflow-wrap:anywhere]">{part}</span>)}</span>
                    <span className="mt-0.5 block text-[0.8125rem] text-ivory/65 sm:mt-2 sm:text-sm">{ch.hint}</span>
                    {ch.external && <span className="sr-only">(opens in a new tab)</span>}
                  </span>
                </a>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.3}>
              <div className="flex h-full items-center gap-4 border border-gold/35 bg-gold/10 p-4 sm:flex-col sm:items-start sm:gap-10 sm:p-8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-light sm:h-14 sm:w-14">
                  <Clock className="h-6 w-6" strokeWidth={1.4} aria-hidden />
                </span>
                <span>
                  <span className="block eyebrow !text-gold-light">Consultations</span>
                  <span className="mt-1 block font-[family-name:var(--font-display)] text-[1.3rem] leading-tight text-ivory sm:mt-3 sm:text-[1.65rem]">{c.affiliation.note ?? "By appointment"}</span>
                  <span className="mt-0.5 block text-[0.8125rem] text-ivory/65 sm:mt-2 sm:text-sm">{c.affiliation.name}, {c.city}</span>
                </span>
              </div>
            </Reveal>
          </ul>
        </div>
      </section>

      {profile.social.length > 0 && (
        <section className="section-sm bg-mist" aria-labelledby="social-title">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow">Follow</p>
              <h2 id="social-title" className="mt-4 t-h2">On <span className="italic text-gold-grad">social media</span></h2>
            </Reveal>
            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {profile.social.map((s, i) => (
                <Reveal as="li" key={s.url} delay={0.06 * i}>
                  <a href={s.url} target="_blank" rel="me noopener" className="card-lux group flex items-center gap-4 p-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold text-midnight">
                      <SocialIcon platform={s.platform} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-[family-name:var(--font-display)] text-xl text-navy">{s.label}</span>
                      {s.handle && <span className="block truncate text-sm text-slate">{s.handle}</span>}
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section-sm" aria-label="Please note">
        <div className="container-x">
          <Reveal>
            <div className="flex max-w-3xl gap-4 border-l-2 border-gold pl-6">
              <ShieldAlert aria-hidden className="mt-1 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
              <p className="leading-relaxed text-slate">
                This website is a professional portfolio; it does not book appointments or handle billing. Please do not send medical records by email or message. In a dental or facial emergency — difficulty breathing or swallowing, heavy bleeding, or severe swelling — go to the nearest emergency department.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
