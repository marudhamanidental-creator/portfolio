import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Article } from "../../types/content";
import { categoryLabel, formatDate, readingTime } from "../../utils/format";
import { IllustrationPlate } from "../illustrations/Illustration";

const tone = (a: Article) => (["dental-implant-education", "oral-maxillofacial-surgery"].includes(a.category) ? "navy" : ["jaw-health", "oral-pathology"].includes(a.category) ? "teal" : "ivory") as "navy" | "teal" | "ivory";

export function ArticleCover({ a, className = "", compact = false }: { a: Article; className?: string; compact?: boolean }) {
  if (a.coverImage) return <img src={a.coverImage.src} alt={a.coverImage.alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} />;
  return <IllustrationPlate compact={compact} name={a.illustration} tone={tone(a)} caption={categoryLabel(a.category)} className={`h-full w-full ${className}`} />;
}

export function ArticleCard({ a, size = "md", headingLevel = 3 }: { a: Article; size?: "lg" | "md"; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const lg = size === "lg";
  return (
    <article className={`group h-full ${lg ? "flex flex-col" : "grid grid-cols-[5.5rem_1fr] items-start gap-x-4 min-[560px]:grid-cols-[9rem_1fr] min-[560px]:gap-x-6 md:flex md:flex-col"}`}>
      <Link to={`/journal/${a.slug}`} tabIndex={-1} aria-hidden className={`frame block ${lg ? "ratio-editorial" : "aspect-square md:aspect-[3/2]"}`}>
        <div className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-luxe)] group-hover:scale-[1.03]">
          <ArticleCover a={a} compact={!lg} />
        </div>
      </Link>
      <div className={`flex min-w-0 flex-col ${lg ? "flex-1" : "md:flex-1"}`}>
      <div className={`${lg ? "mt-5 sm:mt-6" : "md:mt-6"} flex flex-wrap items-center gap-x-4 gap-y-1 font-[family-name:var(--font-label)] text-[0.6875rem] uppercase tracking-[0.18em]`}>
        <Link to={`/journal?category=${a.category}`} className="text-teal-deep hover:text-navy">{categoryLabel(a.category)}</Link>
        <span aria-hidden className="h-px w-4 bg-gold" />
        <span className="text-slate"><time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time></span>
      </div>
      <H className={lg ? "mt-3 t-h2 sm:mt-4" : "mt-1.5 text-[1.25rem] leading-tight md:mt-4 md:t-h3"}>
        <Link to={`/journal/${a.slug}`} className="transition-colors hover:text-teal-deep">{a.title}</Link>
      </H>
      <p className={`mt-3 t-body sm:mt-4 ${lg ? "line-clamp-3 sm:line-clamp-none" : "hidden md:block"}`}>{a.excerpt}</p>
      <div className={`mt-auto flex items-center justify-between gap-4 ${lg ? "pt-4 sm:pt-6" : "pt-1.5 md:pt-6"}`}>
        <span className="text-[0.8125rem] text-slate md:t-small">By {a.author} · {readingTime(a)} min read</span>
        <Link to={`/journal/${a.slug}`} className={`link-draw shrink-0 ${lg ? "" : "!hidden md:!inline-flex"}`}>
          Read Article <span className="sr-only">: {a.title}</span> <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
        </Link>
      </div>
      </div>
    </article>
  );
}
