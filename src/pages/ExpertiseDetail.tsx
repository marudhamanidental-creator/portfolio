import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { content } from "../data";
import { Seo } from "../components/ui/Seo";
import { breadcrumbSchema, faqSchema } from "../utils/schema";
import { absoluteUrl } from "../utils/site";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { IllustrationPlate } from "../components/illustrations/Illustration";
import { TextReveal } from "../components/animations/TextReveal";
import { Reveal } from "../components/animations/Reveal";
import { MaskReveal } from "../components/animations/MaskReveal";
import { Accordion } from "../components/ui/Accordion";
import { ArticleCard } from "../components/journal/ArticleCard";
import { ContactCTA } from "../components/contact/ContactCTA";
import NotFound from "./NotFound";

export default function ExpertiseDetail() {
  const { slug } = useParams();
  const { expertise, articles } = content;
  const idx = expertise.findIndex((e) => e.slug === slug);
  if (idx < 0) return <NotFound />;
  const e = expertise[idx];
  const next = expertise[(idx + 1) % expertise.length];
  const related = articles.filter((a) => e.relatedCategories.includes(a.category)).slice(0, 3);
  const path = `/expertise/${e.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Expertise", path: "/expertise" }, { name: e.title, path }];

  return (
    <>
      <Seo
        title={`${e.title} — Oral & Maxillofacial Surgery in Erode`}
        description={e.summary}
        path={path}
        ogImage={`/og/${e.illustration}.png`}
        jsonLd={[breadcrumbSchema(crumbs), faqSchema(e.faqs), {
          "@context": "https://schema.org", "@type": "MedicalWebPage", name: e.title, about: { "@type": "MedicalSpecialty", name: "Oral and maxillofacial surgery" }, description: e.summary, url: absoluteUrl(path),
        }]}
      />
      <header className="grain bg-header border-b border-line pt-[calc(var(--nav-h)+clamp(2.5rem,6vw,5rem))] pb-[var(--section-y-sm)]">
        <div className="container-x">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow"><span className="numeral mr-3 text-base not-italic tracking-normal">{String(idx + 1).padStart(2, "0")}</span>Area of Expertise</p>
              <TextReveal as="h1" text={e.title} immediate className="mt-5 t-h1" />
              <Reveal delay={0.3}><p className="mt-8 max-w-2xl t-lead">{e.intro}</p></Reveal>
              <Reveal delay={0.4} className="mt-10"><Link to="/contact" className="btn btn-primary">Get in touch <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link></Reveal>
            </div>
            <MaskReveal immediate delay={0.2} className="lg:col-span-5">
              <IllustrationPlate name={e.illustration} tone="navy" figure={`Fig. ${String(idx + 2).padStart(2, "0")}`} caption={e.shortTitle} className="aspect-[4/3] sm:aspect-square" title={`Medical illustration: ${e.title}`} />
            </MaskReveal>
          </div>
        </div>
      </header>

      <section className="section" aria-labelledby="understanding">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Patient explanation</p>
            <h2 id="understanding" className="mt-5 t-h2">Understanding {e.shortTitle.toLowerCase() === "tmj" ? "TMJ disorders" : e.title.toLowerCase()}</h2>
          </div>
          <div className="space-y-6 lg:col-span-7 lg:col-start-6">
            {e.explanation.map((p, i) => <Reveal key={i} delay={i * 0.06}><p className={i === 0 ? "font-[family-name:var(--font-display)] text-2xl leading-snug text-navy" : "t-body"}>{p}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="treatments">
        <div className="container-x">
          <p className="eyebrow">Treatment information</p>
          <h2 id="treatments" className="mt-5 t-h2">What care may involve</h2>
          <ol className="mt-14 grid gap-px border-t border-line-strong md:grid-cols-2 lg:grid-cols-4">
            {e.treatments.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.06} className="border-b border-line py-5 md:py-8 md:pr-8">
                <h3 className="flex items-baseline gap-3 t-h4 md:block"><span className="numeral text-lg md:block md:text-xl">{String(i + 1).padStart(2, "0")}</span><span className="md:mt-4 md:block">{t.title}</span></h3>
                <p className="mt-2 t-body md:mt-3">{t.text}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-[var(--section-y-sm)] grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="t-h3">When to seek advice</h3>
              <p className="mt-3 t-small">General guidance only — not a diagnosis.</p>
            </div>
            <ul className="space-y-4 lg:col-span-7">
              {e.whenToSeek.map((w) => (
                <li key={w} className="flex gap-4 text-navy"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />{w}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faqs">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 id="faqs" className="mt-5 t-h2">Frequently asked</h2>
          </div>
          <div className="lg:col-span-8"><Accordion items={e.faqs} /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section border-t border-line" aria-labelledby="related">
          <div className="container-x">
            <h2 id="related" className="t-h2">Related reading</h2>
            <div className="mt-8 grid gap-x-8 gap-y-5 sm:gap-y-14 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => <Reveal key={a.slug}><ArticleCard a={a} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      <nav aria-label="More expertise" className="border-t border-line">
        <div className="container-x flex flex-col justify-between gap-6 py-10 sm:flex-row sm:items-center">
          <Link to="/expertise" className="link-draw"><ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden /> All areas</Link>
          <Link to={`/expertise/${next.slug}`} className="group text-right">
            <span className="eyebrow block">Next</span>
            <span className="mt-1 block font-[family-name:var(--font-display)] text-3xl text-navy transition-colors group-hover:text-teal-deep">{next.title} →</span>
          </Link>
        </div>
      </nav>
      <ContactCTA />
    </>
  );
}
