import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { content } from "../data";
import { Seo } from "../components/ui/Seo";
import { seoFor } from "../utils/seo";
import { personSchema, profilePageSchema, websiteSchema } from "../utils/schema";
import { HeroSection } from "../components/hero/HeroSection";
import { IntroSection } from "../components/portfolio/IntroSection";
import { AcademicTimeline, toMilestones } from "../components/timeline/AcademicTimeline";
import { ExpertiseShowcase } from "../components/expertise/ExpertiseShowcase";
import { PhilosophySection } from "../components/portfolio/PhilosophySection";
import { ArticleCard } from "../components/journal/ArticleCard";
import { GalleryGrid } from "../components/gallery/GalleryGrid";
import { ProfileDownload } from "../components/portfolio/ProfileDownload";
import { ContactCTA } from "../components/contact/ContactCTA";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/animations/Reveal";

export default function Home() {
  const { profile, qualifications, expertise, articles, gallery } = content;
  const featured = [...articles.filter((a) => a.featured), ...articles.filter((a) => !a.featured)].slice(0, 3);
  const meta = seoFor("/");
  return (
    <>
      <Seo {...meta} path="/" ogType="profile" jsonLd={[websiteSchema(profile), personSchema(profile, qualifications, expertise), profilePageSchema(profile, "/")]} />
      <HeroSection />
      <IntroSection />

      <section className="section bg-aurora" aria-labelledby="academic-home">
        <div className="container-x">
          <SectionHeading
            index="02"
            light
            eyebrow="Academic Journey"
            title="A Foundation Built on Rigorous Surgical Training."
            accent={["Rigorous"]}
            lead="From undergraduate dentistry to specialist postgraduate training in oral and maxillofacial surgery."
            action={<Link to="/academic-journey" className="link-draw !text-ivory">The full journey <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>}
          />
          <span id="academic-home" className="sr-only">Academic journey</span>
          <div className="mt-[var(--section-y-sm)]">
            <AcademicTimeline light milestones={toMilestones(qualifications, profile.practiceSince, `${profile.contact.city}, ${profile.contact.state}`)} />
          </div>
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="expertise-home">
        <div className="container-x">
          <SectionHeading
            index="03"
            eyebrow="Professional Expertise"
            title="Seven Areas of Surgical Focus."
            accent={["Surgical"]}
            lead="Each area is explained in plain language — what it involves, when to seek advice, and what to expect."
            action={<Link to="/expertise" className="link-draw">All areas of expertise <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>}
          />
          <span id="expertise-home" className="sr-only">Areas of expertise</span>
          <div className="mt-[var(--section-y-sm)]">
            <ExpertiseShowcase items={expertise} />
          </div>
        </div>
      </section>

      <PhilosophySection />

      <section className="section bg-paper" aria-labelledby="journal-home">
        <div className="container-x">
          <SectionHeading
            index="05"
            eyebrow="Dental Journal"
            title="Clear, Careful Patient Education."
            accent={["Careful"]}
            action={<Link to="/journal" className="link-draw">Visit the Journal <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>}
          />
          <span id="journal-home" className="sr-only">Featured journal articles</span>
          <div className="mt-[var(--section-y-sm)] grid gap-x-8 gap-y-6 sm:gap-y-16 lg:grid-cols-12">
            {featured[0] && <Reveal className="lg:col-span-7"><ArticleCard a={featured[0]} size="lg" /></Reveal>}
            <div className="grid gap-5 md:grid-cols-2 md:gap-16 lg:col-span-5 lg:grid-cols-1">
              {featured.slice(1).map((a, i) => <Reveal key={a.slug} delay={0.1 * (i + 1)}><ArticleCard a={a} /></Reveal>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-champagne" aria-labelledby="gallery-home">
        <div className="container-x">
          <SectionHeading
            index="06"
            eyebrow="Gallery"
            title="Moments From a Professional Life."
            accent={["Professional"]}
            action={<Link to="/gallery" className="link-draw">Open the Gallery <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>}
          />
          <span id="gallery-home" className="sr-only">Gallery preview</span>
          <div className="mt-[var(--section-y-sm)]">
            <GalleryGrid items={gallery.slice(0, 6)} />
          </div>
        </div>
      </section>

      <ProfileDownload />
      <ContactCTA />
    </>
  );
}
