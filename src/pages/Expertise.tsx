import { content } from "../data";
import { Seo } from "../components/ui/Seo";
import { seoFor } from "../utils/seo";
import { breadcrumbSchema } from "../utils/schema";
import { PageHeader } from "../components/ui/PageHeader";
import { ExpertiseCard } from "../components/expertise/ExpertiseShowcase";
import { Reveal } from "../components/animations/Reveal";
import { ContactCTA } from "../components/contact/ContactCTA";

export default function Expertise() {
  const { expertise } = content;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Expertise", path: "/expertise" }];
  return (
    <>
      <Seo {...seoFor("/expertise")} path="/expertise" jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHeader
        eyebrow="Areas of Expertise"
        title="Surgical Care of the Mouth, Teeth and Jaws."
        accent={["Surgical", "Care"]}
        lead="Seven areas of oral and maxillofacial surgery, explained for patients. Every treatment decision follows a personal examination."
        crumbs={crumbs}
      />
      <section className="section" aria-label="Areas of expertise">
        <div className="container-x">
          <ol className="grid gap-x-8 gap-y-5 sm:gap-y-20 md:grid-cols-2 lg:grid-cols-3">
            {expertise.map((e, i) => (
              <Reveal as="li" key={e.slug} delay={(i % 3) * 0.08} className={i % 3 === 1 ? "lg:mt-24" : ""}>
                <ExpertiseCard e={e} index={i} />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
