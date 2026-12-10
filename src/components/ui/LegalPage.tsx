import type { ReactNode } from "react";
import { Seo } from "./Seo";
import { PageHeader } from "./PageHeader";
import { breadcrumbSchema } from "../../utils/schema";
import { seoFor } from "../../utils/seo";

export function LegalPage({ path, title, updated, children }: { path: string; title: string; updated: string; children: ReactNode }) {
  const crumbs = [{ name: "Home", path: "/" }, { name: title, path }];
  return (
    <>
      <Seo {...seoFor(path)} path={path} jsonLd={[breadcrumbSchema(crumbs)]} />
      <PageHeader eyebrow="Legal" title={title} lead={`Last updated ${updated}.`} crumbs={crumbs} />
      <section className="section-sm">
        <div className="container-x">
          <div className="prose-editorial mx-auto max-w-[var(--container-prose)]">{children}</div>
        </div>
      </section>
    </>
  );
}
