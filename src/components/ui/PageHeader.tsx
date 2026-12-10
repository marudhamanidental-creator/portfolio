import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { TextReveal } from "../animations/TextReveal";
import { Reveal } from "../animations/Reveal";

/** Shared header for every internal page: breadcrumb, eyebrow, display title, lead. */
export function PageHeader({ eyebrow, title, lead, crumbs, aside, accent }: { eyebrow: string; title: string; lead?: string; crumbs: Crumb[]; aside?: ReactNode; accent?: string[] }) {
  return (
    <header className="grain bg-header relative border-b border-line pt-[calc(var(--nav-h)+clamp(1.75rem,7vw,6rem))] pb-[clamp(2.25rem,7vw,6rem)]">
      <div className="container-x">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6 md:mt-10 grid-editorial items-end gap-y-5 md:gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <Reveal><p className="eyebrow">{eyebrow}</p></Reveal>
            <TextReveal as="h1" text={title} accent={accent} immediate className="mt-4 md:mt-5 t-h1" />
          </div>
          {(lead || aside) && (
            <div className="col-span-4 md:col-span-6 lg:col-span-4">
              {lead && <Reveal delay={0.3}><p className="t-lead">{lead}</p></Reveal>}
              {aside}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
