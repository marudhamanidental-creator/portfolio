import { Link } from "react-router-dom";
import { Download, ArrowRight } from "lucide-react";
import { content } from "../../data";
import { PROFILE_PDF } from "../../utils/site";
import { Reveal } from "../animations/Reveal";
import { Portrait } from "../ui/Portrait";
import { TextReveal } from "../animations/TextReveal";

/** A miniature of the A4 profile, so the download feels tangible. */
function PdfMiniature() {
  const { profile, qualifications } = content;
  return (
    <div aria-hidden className="relative mx-auto aspect-[1/1.414] w-full max-w-[22rem] bg-white p-[7%] shadow-[0_40px_80px_-30px_rgba(15,36,51,0.45)]">
      <div className="h-[14%] w-[22%] overflow-hidden bg-navy"><Portrait sizes="80px" /></div>
      <p className="mt-[8%] font-[family-name:var(--font-label)] text-[0.5rem] uppercase tracking-[0.24em] text-teal-deep">Professional Profile</p>
      <p className="mt-2 font-[family-name:var(--font-display)] text-[1.6rem] leading-none text-navy">{profile.name}</p>
      <p className="mt-1 font-[family-name:var(--font-label)] text-[0.55rem] tracking-[0.1em] text-gold-deep">{profile.qualifications} · {profile.designation}</p>
      <span className="mt-[6%] block h-px w-10 bg-gold" />
      <div className="mt-[6%] space-y-1.5">
        {[92, 100, 86, 96, 70].map((w, i) => <span key={i} className="block h-[3px] bg-navy/10" style={{ width: `${w}%` }} />)}
      </div>
      <div className="mt-[8%] grid grid-cols-2 gap-3">
        {qualifications.map((q) => (
          <div key={q.id} className="border-t border-navy/15 pt-2">
            <p className="font-[family-name:var(--font-display)] text-sm italic text-gold-deep">{q.endYear}</p>
            <p className="font-[family-name:var(--font-label)] text-[0.5rem] uppercase tracking-[0.12em] text-navy">{q.abbreviation}</p>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-[7%] bottom-[6%] flex justify-between border-t border-navy/10 pt-2 font-[family-name:var(--font-label)] text-[0.45rem] uppercase tracking-[0.18em] text-slate">
        <span>Erode · Tamil Nadu</span><span>A4</span>
      </div>
    </div>
  );
}

export function ProfileDownload() {
  return (
    <section className="section bg-champagne" aria-labelledby="pdf-title">
      <div className="container-x grid items-center gap-8 md:gap-16 lg:grid-cols-12">
        <Reveal className="mx-auto w-full max-w-[18rem] sm:max-w-sm lg:col-span-5 lg:max-w-none">
          <div className="relative py-4 md:py-6">
            <span aria-hidden className="absolute inset-y-0 left-1/2 w-[70%] -translate-x-1/2 border border-line" />
            <PdfMiniature />
          </div>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow flex items-center gap-4"><span className="numeral text-base not-italic tracking-normal">07</span><span aria-hidden className="h-px w-10 bg-gold" />Professional Profile</p>
          <TextReveal as="h2" text="The complete profile, on a single A4 page." accent={["complete", "profile,"]} className="mt-4 t-h2 md:mt-6" />
          <span id="pdf-title" className="sr-only">Download the professional profile</span>
          <Reveal delay={0.15}>
            <p className="mt-4 t-lead md:mt-6">Qualifications, academic journey, experience, areas of expertise and contact details — formatted for print and for sharing with colleagues and institutions.</p>
          </Reveal>
          <Reveal delay={0.25} className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10">
            <a href={PROFILE_PDF} download className="btn btn-primary">
              <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden /> Download PDF <span className="sr-only">(A4, approximately 10 KB)</span>
            </a>
            <Link to="/profile" className="btn btn-outline">View online <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
