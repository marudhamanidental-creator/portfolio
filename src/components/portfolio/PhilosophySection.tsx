import { content } from "../../data";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../animations/Reveal";

export function PhilosophySection() {
  const { philosophy } = content.profile;
  return (
    <section className="section bg-aurora" aria-labelledby="philosophy-title">
      <div className="container-x">
        <SectionHeading
          light
          index="04"
          eyebrow="Clinical Philosophy"
          title="Beyond Treatment. A Commitment to Better Care."
          accent={["Better", "Care"]}
          lead="Surgery is only one moment in a patient's care. What surrounds it — the explanation, the decision, the recovery — matters just as much."
        />
        <span id="philosophy-title" className="sr-only">Clinical philosophy</span>
        <ol className="mt-[var(--section-y-sm)] grid border-t border-line-light md:grid-cols-2 lg:grid-cols-5">
          {philosophy.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="grid grid-cols-[2.25rem_1fr] border-b border-line-light py-5 sm:block sm:py-8 md:pr-8 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
              <span className="numeral text-xl !text-gold-light sm:text-2xl">{["i", "ii", "iii", "iv", "v"][i]}.</span>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl leading-tight !text-ivory sm:mt-6 sm:text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70 sm:mt-4 sm:text-[0.9375rem]">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mx-auto mt-[var(--section-y-sm)] max-w-4xl text-center">
          <blockquote>
            <p className="font-[family-name:var(--font-display)] text-[clamp(1.35rem,3.2vw,2.75rem)] italic leading-snug text-ivory">
              “Every patient deserves to understand their treatment as clearly as their surgeon does.”
            </p>
            <footer className="mt-4 eyebrow sm:mt-6 !text-gold-light">The approach at every consultation</footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
