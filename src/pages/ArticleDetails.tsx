import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { content } from "../data";
import { Seo } from "../components/ui/Seo";
import { articleSchema, breadcrumbSchema } from "../utils/schema";
import { absoluteUrl } from "../utils/site";
import { articleHeadings, categoryLabel, formatDate, readingTime } from "../utils/format";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { TextReveal } from "../components/animations/TextReveal";
import { Reveal } from "../components/animations/Reveal";
import { MaskReveal } from "../components/animations/MaskReveal";
import { ArticleBody } from "../components/journal/ArticleBody";
import { ArticleCard, ArticleCover } from "../components/journal/ArticleCard";
import { ShareBar } from "../components/journal/ShareBar";
import NotFound from "./NotFound";

export default function ArticleDetails() {
  const { slug } = useParams();
  const { articles } = content;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  const path = `/journal/${a.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }, { name: a.title, path }];
  const toc = articleHeadings(a);
  const related = [...articles.filter((x) => x.slug !== a.slug && x.category === a.category), ...articles.filter((x) => x.slug !== a.slug && x.category !== a.category)].slice(0, 3);

  return (
    <>
      <Seo
        title={a.seo?.title || a.title}
        description={a.seo?.description || a.excerpt}
        path={path}
        ogType="article"
        ogImage={a.seo?.ogImage || a.coverImage?.src || `/og/${a.illustration}.png`}
        noindex={a.seo?.noindex}
        article={{ publishedTime: a.publishedAt, modifiedTime: a.updatedAt, section: categoryLabel(a.category), author: a.author }}
        jsonLd={[articleSchema(a), breadcrumbSchema(crumbs)]}
      />
      <article>
        <header className="grain bg-header pt-[calc(var(--nav-h)+clamp(2.5rem,6vw,5rem))]">
          <div className="container-x">
            <Breadcrumbs items={crumbs} />
            <div className="mx-auto mt-12 max-w-[var(--container-narrow)] text-center">
              <Link to={`/journal?category=${a.category}`} className="eyebrow hover:text-navy">{categoryLabel(a.category)}</Link>
              <TextReveal as="h1" text={a.title} immediate className="mt-6 t-h1" stagger={0.035} />
              <Reveal delay={0.3}><p className="mx-auto mt-8 max-w-2xl t-lead">{a.excerpt}</p></Reveal>
              <Reveal delay={0.4}>
                <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-6 border-y border-line py-6 text-left sm:grid-cols-4">
                  <div><dt className="eyebrow !text-[0.625rem]">Author</dt><dd className="mt-1 text-sm text-navy">{a.author}</dd></div>
                  <div><dt className="eyebrow !text-[0.625rem]">Published</dt><dd className="mt-1 text-sm text-navy"><time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time></dd></div>
                  <div><dt className="eyebrow !text-[0.625rem]">Updated</dt><dd className="mt-1 text-sm text-navy"><time dateTime={a.updatedAt}>{formatDate(a.updatedAt)}</time></dd></div>
                  <div><dt className="eyebrow !text-[0.625rem]">Reading time</dt><dd className="mt-1 text-sm text-navy">{readingTime(a)} min</dd></div>
                </dl>
              </Reveal>
            </div>
            <MaskReveal immediate delay={0.3} className="frame ratio-editorial mx-auto mt-12 max-w-6xl">
              <ArticleCover a={a} />
            </MaskReveal>
          </div>
        </header>

        <div className="container-x grid gap-12 py-[var(--section-y-sm)] lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              {toc.length > 0 && (
                <nav aria-labelledby="toc-title" className="border-l border-line pl-6">
                  <p id="toc-title" className="eyebrow">In this article</p>
                  <ol className="mt-4 space-y-3">
                    {toc.map((h, i) => (
                      <li key={h.id}><a href={`#${h.id}`} className="flex gap-3 text-sm leading-snug text-slate hover:text-navy"><span className="numeral">{i + 1}</span>{h.text}</a></li>
                    ))}
                  </ol>
                </nav>
              )}
              <div className="mt-10 hidden lg:block">
                <p className="eyebrow mb-4">Share</p>
                <ShareBar title={a.title} url={absoluteUrl(path)} />
              </div>
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-7 lg:col-start-5">
            {a.medicalReviewer && (
              <p className="mb-10 flex items-start gap-3 border border-line bg-white/60 px-5 py-4 text-sm text-navy">
                <ShieldCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" strokeWidth={1.5} />
                <span>Medically reviewed by <strong className="font-semibold">{a.medicalReviewer}</strong>. Last updated <time dateTime={a.updatedAt}>{formatDate(a.updatedAt)}</time>.</span>
              </p>
            )}
            <ArticleBody blocks={a.body} />

            <p className="mt-14 border-t border-line pt-6 text-sm leading-relaxed text-slate">
              This article is general patient education and does not replace a personal examination. Please consult a qualified dental surgeon about your own situation.
            </p>

            {a.references.length > 0 && (
              <section aria-labelledby="refs" className="mt-12">
                <h2 id="refs" className="t-h4">References</h2>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate">
                  {a.references.map((r) => (
                    <li key={r.label}>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-navy underline decoration-gold underline-offset-4">{r.label}</a> : r.label}</li>
                  ))}
                </ol>
              </section>
            )}

            <div className="mt-12 lg:hidden"><p className="eyebrow mb-4">Share</p><ShareBar title={a.title} url={absoluteUrl(path)} /></div>

            <div className="mt-16 bg-aurora p-8 sm:p-12">
              <p className="eyebrow !text-gold-light">Have a question about this topic?</p>
              <p className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-tight">Speak with Dr. C. Marudhamani.</p>
              <Link to="/contact" className="btn btn-gold mt-8">Contact details <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section border-t border-line" aria-labelledby="related-articles">
          <div className="container-x">
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-articles" className="t-h2">Related articles</h2>
              <Link to="/journal" className="link-draw hidden sm:inline-flex"><ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden /> All articles</Link>
            </div>
            <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <Reveal key={r.slug}><ArticleCard a={r} /></Reveal>)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
