import { content } from "../data";
import { Seo } from "../components/ui/Seo";
import { seoFor } from "../utils/seo";
import { breadcrumbSchema, personSchema } from "../utils/schema";
import { PageHeader } from "../components/ui/PageHeader";
import { AcademicTimeline, toMilestones } from "../components/timeline/AcademicTimeline";
import { Reveal } from "../components/animations/Reveal";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ProfileDownload } from "../components/portfolio/ProfileDownload";

export default function AcademicJourney() {
  const { profile, qualifications, expertise } = content;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Academic Journey", path: "/academic-journey" }];
  return (
    <>
      <Seo {...seoFor("/academic-journey")} path="/academic-journey" jsonLd={[personSchema(profile, qualifications, expertise), breadcrumbSchema(crumbs)]} />
      <PageHeader
        eyebrow="Academic Journey"
        title="Education in Dentistry and Specialist Surgery."
        accent={["Specialist", "Surgery"]}
        lead="Undergraduate dental education followed by postgraduate specialist training in oral and maxillofacial surgery."
        crumbs={crumbs}
      />

      <section className="section bg-aurora" aria-labelledby="timeline-title">
        <div className="container-x">
          <h2 id="timeline-title" className="sr-only">Timeline</h2>
          <AcademicTimeline light detailed milestones={toMilestones(qualifications, profile.practiceSince, `${profile.contact.city}, ${profile.contact.state}`)} />
        </div>
      </section>

      <section className="section" aria-labelledby="qualifications">
        <div className="container-x">
          <SectionHeading eyebrow="Qualifications" title="Degrees and institutions." id="qualifications" />
          <ul className="mt-6 border-t border-line-strong md:hidden">
            {qualifications.map((q) => (
              <li key={q.id} className="border-b border-line py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-[family-name:var(--font-display)] text-2xl text-navy">{q.abbreviation}</span>
                  <span className="numeral text-lg">{q.startYear}–{q.endYear}</span>
                </div>
                <p className="t-small">{q.degree}</p>
                <p className="mt-2 text-navy">{q.specialization ?? "General dental surgery"}</p>
                <p className="mt-1 text-[0.9375rem] text-slate">{q.institution}</p>
              </li>
            ))}
          </ul>
          <div className="mt-[var(--section-y-sm)] hidden md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Academic qualifications of {profile.name}</caption>
              <thead>
                <tr className="border-b border-line-strong">
                  {["Qualification", "Specialisation", "Institution", "Years"].map((h) => (
                    <th key={h} scope="col" className="eyebrow py-4 pr-6 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {qualifications.map((q) => (
                  <tr key={q.id} className="border-b border-line align-top">
                    <th scope="row" className="py-6 pr-6 font-normal">
                      <span className="block font-[family-name:var(--font-display)] text-2xl text-navy">{q.abbreviation}</span>
                      <span className="t-small">{q.degree}</span>
                    </th>
                    <td className="py-6 pr-6 text-navy">{q.specialization ?? "General dental surgery"}</td>
                    <td className="py-6 pr-6 text-navy">{q.institution}</td>
                    <td className="py-6 numeral text-xl">{q.startYear}–{q.endYear}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-[var(--section-y-sm)] grid gap-8 md:grid-cols-2 md:gap-10">
            <Reveal>
              <h3 className="t-h3">What the MDS represents</h3>
              <p className="mt-4 t-body">The Master of Dental Surgery in Oral &amp; Maxillofacial Surgery is a postgraduate specialist degree. Training covers the diagnosis and surgical treatment of conditions affecting the teeth, jaws, face and related structures — including dento-alveolar surgery, facial trauma, pathology, infections and the jaw joints.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="t-h3">Continuing education</h3>
              <p className="mt-4 t-body">Surgical practice evolves continuously. Verified continuing education, teaching and professional activities will be listed here and in the professional profile as they are confirmed.</p>
            </Reveal>
          </div>
        </div>
      </section>
      <ProfileDownload />
    </>
  );
}
