import { Link } from "react-router-dom";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { content, yearsInPractice } from "../data";
import { Seo } from "../components/ui/Seo";
import { seoFor } from "../utils/seo";
import { breadcrumbSchema, personSchema, profilePageSchema } from "../utils/schema";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { Portrait } from "../components/ui/Portrait";
import { MaskReveal } from "../components/animations/MaskReveal";
import { TextReveal } from "../components/animations/TextReveal";
import { Reveal } from "../components/animations/Reveal";
import { PROFILE_PDF } from "../utils/site";

const SECTIONS = [
  { id: "biography", label: "Biography" },
  { id: "qualifications", label: "Qualifications" },
  { id: "experience", label: "Experience" },
  { id: "interests", label: "Clinical interests" },
  { id: "expertise", label: "Surgical expertise" },
  { id: "philosophy", label: "Philosophy" },
  { id: "achievements", label: "Achievements & activities" },
  { id: "contact", label: "Contact" },
];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-[calc(var(--nav-h)+2rem)] border-t border-line py-9 first:border-t-0 first:pt-0 md:py-14">
      <Reveal>
        <h2 id={`${id}-h`} className="t-h3">{title}</h2>
        <div className="mt-6">{children}</div>
      </Reveal>
    </section>
  );
}

export default function ProfessionalProfile() {
  const { profile, qualifications, expertise } = content;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Professional Profile", path: "/profile" }];
  const years = yearsInPractice(profile);
  const c = profile.contact;

  return (
    <>
      <Seo {...seoFor("/profile")} path="/profile" ogType="profile" jsonLd={[personSchema(profile, qualifications, expertise), profilePageSchema(profile, "/profile"), breadcrumbSchema(crumbs)]} />

      <header className="relative overflow-hidden bg-aurora pt-[calc(var(--nav-h)+clamp(2rem,6vw,4.5rem))] text-ivory">
        <div className="container-x">
          <Breadcrumbs items={crumbs} light />
          <div className="mt-10 grid grid-cols-1 items-end gap-12 pb-[var(--section-y-sm)] lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="eyebrow !text-gold">Professional Profile</p>
              <TextReveal as="h1" text={profile.name} immediate className="mt-5 t-display !text-ivory" />
              <p className="mt-6 font-[family-name:var(--font-display)] text-2xl italic text-gold">{profile.qualifications}</p>
              <p className="mt-2 label text-ivory/75">{profile.designation}</p>
              <div className="mt-8 flex flex-col gap-3 min-[560px]:flex-row min-[560px]:flex-wrap md:mt-10">
                <a href={PROFILE_PDF} download className="btn btn-light"><Download className="h-4 w-4" strokeWidth={1.5} aria-hidden /> Download profile (PDF)</a>
                <Link to="/contact" className="btn btn-ghost-light">Contact details</Link>
              </div>
            </div>
            <MaskReveal immediate delay={0.3} className="frame ratio-portrait w-full max-w-sm lg:col-span-4 lg:col-start-9 lg:justify-self-end">
              <Portrait priority />
            </MaskReveal>
          </div>
        </div>
      </header>

      <div className="container-x grid grid-cols-1 gap-12 py-[var(--section-y-sm)] lg:grid-cols-12">
        <nav aria-label="Profile sections" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-[calc(var(--nav-h)+2rem)] space-y-3 border-l border-line pl-6">
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="group flex items-baseline gap-3 text-sm text-slate hover:text-navy">
                  <span className="numeral text-sm">{String(i + 1).padStart(2, "0")}</span>{s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="lg:col-span-8 lg:col-start-5">
          <Block id="biography" title="Professional biography">
            {profile.biography.map((p, i) => <p key={i} className={`t-body ${i ? "mt-5" : ""}`}>{p}</p>)}
          </Block>

          <Block id="qualifications" title="Academic qualifications">
            <ol className="divide-y divide-line border-y border-line">
              {qualifications.map((q) => (
                <li key={q.id} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
                  <span className="numeral text-2xl">{q.startYear}–{q.endYear}</span>
                  <span>
                    <span className="block font-[family-name:var(--font-display)] text-2xl text-navy">{q.abbreviation} — {q.degree}</span>
                    {q.specialization && <span className="block text-teal-deep">{q.specialization}</span>}
                    <span className="mt-1 block t-small">{q.institution}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="experience" title="Professional experience">
            <div className="grid gap-8 sm:grid-cols-[9rem_1fr]">
              <p className="font-[family-name:var(--font-display)] text-5xl leading-none text-navy">{years}+<span className="mt-2 block eyebrow">Years since MDS</span></p>
              <div>
                <p className="t-body">{profile.designation} in {c.city}, {c.state}, since completing specialist training in {profile.practiceSince}. Patients are seen by consultation at {c.affiliation.name}.</p>
                {!profile.experienceVerified && <p className="mt-3 text-xs text-slate">Experience figure calculated from the year of specialist qualification.</p>}
              </div>
            </div>
          </Block>

          <Block id="interests" title="Clinical interests">
            <ul className="flex flex-wrap gap-2">
              {profile.clinicalInterests.map((i) => <li key={i} className="border border-line-strong px-4 py-2 text-sm text-navy">{i}</li>)}
            </ul>
          </Block>

          <Block id="expertise" title="Surgical expertise">
            <ul className="divide-y divide-line border-y border-line">
              {expertise.map((e) => (
                <li key={e.slug}>
                  <Link to={`/expertise/${e.slug}`} className="group flex items-baseline justify-between gap-6 py-5">
                    <span>
                      <span className="block font-[family-name:var(--font-display)] text-xl text-navy group-hover:text-teal-deep">{e.title}</span>
                      <span className="t-small">{e.summary}</span>
                    </span>
                    <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                  </Link>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="philosophy" title="Professional philosophy">
            <dl className="grid gap-6 sm:grid-cols-2">
              {profile.philosophy.map((p) => (
                <div key={p.title}><dt className="t-h4">{p.title}</dt><dd className="mt-2 t-body">{p.text}</dd></div>
              ))}
            </dl>
          </Block>

          <Block id="achievements" title="Achievements & professional activities">
            {profile.achievements.length + profile.activities.length === 0 ? (
              <p className="t-body">Verified achievements, memberships and professional activities are being compiled and will be published here once confirmed. Nothing is listed that has not been verified.</p>
            ) : (
              <ul className="space-y-4">
                {profile.achievements.map((a) => <li key={a.title} className="text-navy"><strong>{a.title}</strong>{a.year && ` · ${a.year}`}{a.detail && <span className="block t-small">{a.detail}</span>}</li>)}
                {profile.activities.map((a) => <li key={a.title} className="text-navy">{a.title}{a.detail && <span className="block t-small">{a.detail}</span>}</li>)}
              </ul>
            )}
          </Block>

          <Block id="contact" title="Contact">
            <ul className="grid gap-4 sm:grid-cols-2">
              <li className="flex gap-3"><Phone aria-hidden className="mt-1 h-4 w-4 text-gold-deep" strokeWidth={1.5} /><a href={`tel:${c.phoneE164}`} className="text-navy hover:underline">{c.phoneDisplay}</a></li>
              <li className="flex gap-3"><Mail aria-hidden className="mt-1 h-4 w-4 text-gold-deep" strokeWidth={1.5} /><a href={`mailto:${c.email}`} className="break-all text-navy hover:underline">{c.email}</a></li>
              <li className="flex gap-3 sm:col-span-2"><MapPin aria-hidden className="mt-1 h-4 w-4 text-gold-deep" strokeWidth={1.5} /><span className="text-navy">{c.affiliation.name}, {c.city}, {c.state} — {c.affiliation.note}</span></li>
            </ul>
            <a href={PROFILE_PDF} download className="btn btn-primary mt-10"><Download className="h-4 w-4" strokeWidth={1.5} aria-hidden /> Download A4 profile</a>
          </Block>
        </div>
      </div>
    </>
  );
}
