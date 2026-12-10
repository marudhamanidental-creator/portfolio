import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { content } from "../../data";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../animations/Reveal";
import { MaskReveal } from "../animations/MaskReveal";
import { Parallax } from "../animations/Parallax";
import { Portrait } from "../ui/Portrait";

export function IntroSection() {
  const { profile, qualifications } = content;
  const mds = qualifications.find((q) => q.abbreviation === "MDS");
  const facts = [
    { k: String(mds?.endYear ?? profile.practiceSince), v: "Specialist qualification — MDS, Oral & Maxillofacial Surgery" },
    { k: "BDS · MDS", v: `${qualifications.map((q) => q.institution).join(" · ")}` },
    { k: profile.contact.city, v: `Consultations in ${profile.contact.city}, ${profile.contact.state}` },
  ];
  return (
    <section className="section bg-paper" aria-labelledby="intro-title">
      <div className="container-x">
        <SectionHeading index="01" eyebrow="The Surgeon" title="More Than Two Decades of Dedication to Oral and Maxillofacial Care." id="intro-title" accent={["Two", "Decades"]} />
        <div className="mt-[var(--section-y-sm)] grid-editorial gap-y-8 md:gap-y-12">
          <div className="col-span-4 md:col-span-5 lg:col-span-5">
            <MaskReveal className="frame aspect-[4/3] sm:aspect-[4/5]">
              <Parallax amount={10} className="h-full">
                <Portrait variant="editorial" />
              </Parallax>
            </MaskReveal>
            <p className="mt-4 font-[family-name:var(--font-label)] text-[0.6875rem] uppercase tracking-[0.2em] text-slate">{profile.name} — {profile.qualifications}</p>
          </div>
          <div className="col-span-4 md:col-span-8 md:mt-0 lg:col-span-6 lg:col-start-7 lg:mt-24">
            <Reveal>
              <p className="font-[family-name:var(--font-display)] text-[clamp(1.3rem,2.6vw,2.125rem)] leading-snug text-navy">
                {profile.shortBio}
              </p>
            </Reveal>
            {profile.biography.slice(1, 3).map((p, i) => (
              <Reveal key={i} delay={0.1 * (i + 1)} className={i > 0 ? "hidden md:block" : undefined}>
                <p className="mt-5 t-body md:mt-6">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="mt-7 md:mt-10">
              <Link to="/about" className="link-draw">Explore Profile <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>
            </Reveal>
            <dl className="mt-9 grid gap-px border-y border-line sm:grid-cols-3 md:mt-14">
              {facts.map((f, i) => (
                <Reveal key={f.k} delay={0.1 * i} className="grid grid-cols-[7.25rem_1fr] items-baseline gap-x-4 border-b border-line py-4 last:border-b-0 sm:block sm:border-b-0 sm:py-6 sm:pr-6">
                  <dt className="font-[family-name:var(--font-display)] whitespace-nowrap text-[1.375rem] text-navy sm:text-3xl">{f.k}</dt>
                  <dd className="t-small sm:mt-2">{f.v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
