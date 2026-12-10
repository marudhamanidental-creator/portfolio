import type { ArticleBlock } from "../../types/content";
import { slugify } from "../../utils/format";

/** Renders the structured article body as plain React elements — no HTML injection possible. */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="prose-editorial">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2": return <h2 key={i} id={b.id || slugify(b.text)}>{b.text}</h2>;
          case "h3": return <h3 key={i}>{b.text}</h3>;
          case "ul": return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
          case "quote": return <blockquote key={i}><p>{b.text}</p></blockquote>;
          case "note": return <aside key={i} className="border border-line bg-ivory-deep px-6 py-5 text-[0.9375rem] leading-relaxed text-navy"><strong className="eyebrow mb-2 block !text-[0.6875rem]">Note</strong>{b.text}</aside>;
          default: return <p key={i}>{b.text}</p>;
        }
      })}
    </div>
  );
}
