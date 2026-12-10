import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { content } from "../data";
import { ARTICLE_CATEGORIES } from "../types/content";
import { Seo } from "../components/ui/Seo";
import { seoFor } from "../utils/seo";
import { breadcrumbSchema } from "../utils/schema";
import { absoluteUrl } from "../utils/site";
import { categoryLabel, paginate, searchArticles } from "../utils/format";
import { PageHeader } from "../components/ui/PageHeader";
import { ArticleCard } from "../components/journal/ArticleCard";
import { Reveal } from "../components/animations/Reveal";

const PER_PAGE = 6;

export default function Journal() {
  const { articles } = content;
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const page = Number(params.get("page") ?? "1") || 1;
  const filtering = !!(q || category);

  const featured = articles.find((a) => a.featured) ?? articles[0];
  const results = useMemo(() => searchArticles(articles, q, category || undefined), [articles, q, category]);
  const list = filtering ? results : results.filter((a) => a.slug !== featured?.slug);
  const { items, pages, current } = paginate(list, page, PER_PAGE);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }];
  const usedCategories = ARTICLE_CATEGORIES.filter((c) => articles.some((a) => a.category === c.slug));

  const update = (next: Record<string, string>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    if (!("page" in next)) p.delete("page");
    setParams(p, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Seo {...seoFor("/journal")} path="/journal" noindex={filtering || current > 1} jsonLd={[breadcrumbSchema(crumbs), {
        "@context": "https://schema.org", "@type": "Blog", name: "Dental Journal", url: absoluteUrl("/journal"),
        blogPost: articles.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: absoluteUrl(`/journal/${a.slug}`), datePublished: a.publishedAt })),
      }]} />
      <PageHeader eyebrow="Dental Journal" title="Patient Education, Carefully Written."
        accent={["Carefully", "Written"]} lead="Clear, reviewed articles on oral surgery, implants, wisdom teeth, jaw health and everyday oral care." crumbs={crumbs} />

      {!filtering && featured && (
        <section className="section-sm border-b border-line" aria-label="Featured article">
          <div className="container-x">
            <p className="eyebrow mb-8">Featured</p>
            <Reveal><ArticleCard a={featured} size="lg" headingLevel={2} /></Reveal>
          </div>
        </section>
      )}

      <section className="section-sm" aria-labelledby="latest">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="latest" className="t-h2">{filtering ? "Search results" : "Latest articles"}</h2>
            <form role="search" className="relative w-full lg:max-w-sm" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="journal-search" className="sr-only">Search the journal</label>
              <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" strokeWidth={1.5} />
              <input id="journal-search" type="search" value={q} onChange={(e) => update({ q: e.target.value })} placeholder="Search articles" className="field pl-11" />
            </form>
          </div>

          <nav aria-label="Categories" className="mt-8 -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)]">
            <ul className="flex min-w-max gap-2 border-b border-line pb-4">
              <li><button type="button" aria-pressed={!category} onClick={() => update({ category: "" })} className={`min-h-11 px-4 label transition-colors ${!category ? "bg-navy text-ivory" : "text-navy hover:bg-navy/5"}`}>All</button></li>
              {usedCategories.map((c) => (
                <li key={c.slug}>
                  <button type="button" aria-pressed={category === c.slug} onClick={() => update({ category: c.slug })} className={`min-h-11 px-4 label transition-colors ${category === c.slug ? "bg-navy text-ivory" : "text-navy hover:bg-navy/5"}`}>{c.label}</button>
                </li>
              ))}
            </ul>
          </nav>

          <p className="mt-6 t-small" aria-live="polite">
            {list.length} article{list.length === 1 ? "" : "s"}{category ? ` in ${categoryLabel(category)}` : ""}{q ? ` matching “${q}”` : ""}
          </p>

          {items.length ? (
            <div className="mt-8 grid gap-x-8 gap-y-5 md:mt-10 md:gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {items.map((a, i) => <Reveal key={a.slug} delay={(i % 3) * 0.06}><ArticleCard a={a} /></Reveal>)}
            </div>
          ) : (
            <div className="mt-12 border border-line p-10 text-center">
              <p className="t-h4">No articles found.</p>
              <p className="mt-2 t-body">Try another word or category.</p>
              <button type="button" onClick={() => setParams(new URLSearchParams(), { replace: true })} className="btn btn-outline mt-6">Clear filters</button>
            </div>
          )}

          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-16 flex items-center justify-center gap-2">
              {Array.from({ length: pages }).map((_, i) => (
                <Link key={i} to={`?${new URLSearchParams({ ...(q && { q }), ...(category && { category }), page: String(i + 1) })}`} aria-current={current === i + 1 ? "page" : undefined} className={`flex h-11 w-11 items-center justify-center label ${current === i + 1 ? "bg-navy text-ivory" : "border border-line text-navy hover:border-navy"}`}>
                  {i + 1}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
