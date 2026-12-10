import { Link } from "react-router-dom";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-[family-name:var(--font-label)] text-xs uppercase tracking-[0.16em] ${light ? "text-ivory/60" : "text-slate"}`}>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={light ? "text-ivory" : "text-navy"}>{c.name}</span>
              ) : (
                <>
                  <Link to={c.path} className="hover:text-gold-deep">{c.name}</Link>
                  <span aria-hidden className="text-gold">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
