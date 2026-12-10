import type { ReactNode } from "react";
import { TextReveal } from "../animations/TextReveal";
import { Reveal } from "../animations/Reveal";

export function SectionHeading({ index, eyebrow, title, lead, light = false, id, action, accent }: { index?: string; eyebrow: string; title: string; lead?: string; light?: boolean; id?: string; action?: ReactNode; accent?: string[] }) {
  return (
    <div className="grid-editorial items-end gap-y-5 md:gap-y-8">
      <div className="col-span-4 md:col-span-8 lg:col-span-7">
        <Reveal>
          <p className={`eyebrow flex items-center gap-4 ${light ? "!text-gold-light" : ""}`}>
            {index && <span className={`numeral text-base not-italic tracking-normal ${light ? "!text-gold" : ""}`}>{index}</span>}
            <span aria-hidden className="h-px w-10 bg-gradient-to-r from-gold to-gold-light" />
            {eyebrow}
          </p>
        </Reveal>
        <TextReveal as="h2" text={title} accent={accent} accentTone={light ? "gold-light" : "gold"} className={`mt-4 md:mt-6 t-h2 ${light ? "!text-ivory" : ""}`} />
        {id && <span id={id} className="sr-only" />}
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
        {lead && <Reveal delay={0.15}><p className={light ? "t-lead !text-ivory/75" : "t-lead"}>{lead}</p></Reveal>}
        {action && <Reveal delay={0.25} className="mt-4 md:mt-6">{action}</Reveal>}
      </div>
    </div>
  );
}
