import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { content } from "../data";
import { Seo } from "../components/ui/Seo";
import { seoFor } from "../utils/seo";
import { breadcrumbSchema, personSchema } from "../utils/schema";
import { PageHeader } from "../components/ui/PageHeader";
import { Portrait } from "../components/ui/Portrait";
import { MaskReveal } from "../components/animations/MaskReveal";
import { Reveal } from "../components/animations/Reveal";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ContactCTA } from "../components/contact/ContactCTA";

export default function About() {
  const { profile, qualifications, expertise } = content;
  const crumbs = [{ name: "Home", path: "/" }, { name: "About", path: "/about" }];
  return (
    <>
      <Seo {...seoFor("/about")} path="/about" ogType="profile" jsonLd={[personSchema(profile, qualifications, expertise), breadcrumbSchema(crumbs)]} />
      <PageHeader eyebrow="About the Doctor" title="A Surgeon's Path, Shaped by Care and Precision."
        accent={["Care", "Precision"]} lead={profile.shortBio} crumbs={crumbs} />

      <section className="section" aria-labelledby="story">
        <div className="container-x grid-editorial gap-y-9 md:gap-y-14">
          <div className="col-span-4 md:col-span-4 lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <MaskReveal className="frame aspect-[4/3] sm:aspect-[4/5]"><Portrait sizes="(min-width:1024px) 40vw, 90vw" /></MaskReveal>
              <dl className="mt-8 divide-y divide-line border-y border-line">
                {[
                  ["Name", profile.name],
                  ["Qualifications", profile.qualifications],
                  ["Designation", profile.designation],
                  ["Practice", `${profile.contact.city}, ${profile.contact.state}`],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 py-4 text-sm">
                    <dt className="eyebrow !text-[0.6875rem]">{k}</dt>
                    <dd className="text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-7">
            <h2 id="story" className="t-h2">The professional story</h2>
            {profile.biography.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={`mt-6 ${i === 0 ? "font-[family-name:var(--font-display)] text-2xl leading-snug text-navy" : "t-body"}`}>{p}</p>
              </Reveal>
            ))}
            <Reveal className="mt-14">
              <h3 className="t-h3">Clinical interests</h3>
              <ul className="mt-6 grid gap-px border-t border-line sm:grid-cols-2">
                {profile.clinicalInterests.map((c) => (
                  <li key={c} className="flex items-baseline gap-3 border-b border-line py-3 text-navy md:py-4">
                    <span aria-hidden className="h-px w-4 translate-y-[-0.3em] bg-gold" />{c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="mt-14 flex flex-wrap gap-6">
              <Link to="/academic-journey" className="link-draw">Academic journey <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>
              <Link to="/profile" className="link-draw">Full professional profile <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="approach">
        <div className="container-x">
          <SectionHeading eyebrow="Approach" title="How every consultation is conducted." id="approach" />
          <ol className="mt-[var(--section-y-sm)] grid gap-x-10 gap-y-8 md:grid-cols-2 md:gap-y-12 lg:grid-cols-3">
            {profile.philosophy.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 3) * 0.08} className="border-t border-line-strong pt-6">
                <span className="numeral text-xl">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 t-h4">{p.title}</h3>
                <p className="mt-3 t-body">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
