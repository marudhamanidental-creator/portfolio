import { content } from "../../data";

/**
 * Doctor portrait. Shows the authentic photograph set in src/data/profile.ts;
 * without one, a monogram plate — never a stock photo of someone else.
 */
export function Portrait({ variant = "portrait", className = "", sizes = "(min-width: 1024px) 40vw, 90vw", priority = false }: { variant?: "portrait" | "editorial"; className?: string; sizes?: string; priority?: boolean }) {
  const p = content.profile;
  const photo = variant === "editorial" ? p.editorialPhoto ?? p.portrait : p.portrait;
  if (photo) {
    return (
      <img
        src={photo.src}
        alt={photo.alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={`h-full w-full object-cover object-[50%_6%] ${className}`}
      />
    );
  }
  return (
    <div className={`@container relative flex h-full w-full items-center justify-center overflow-hidden bg-navy text-gold ${className}`} aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_30%_15%,rgba(168,184,170,0.35),transparent_60%)]" />
      <span className="absolute inset-[6%] border border-gold/30" />
      <span className="absolute inset-[8%] border border-gold/10" />
      <div className="relative text-center">
        <span className="block font-[family-name:var(--font-display)] text-[38cqw] italic leading-none">CM</span>
        <span className="mt-[4cqw] hidden font-[family-name:var(--font-label)] text-[0.625rem] uppercase tracking-[0.3em] text-ivory/60 @[10rem]:block">Dr. C. Marudhamani</span>
      </div>
    </div>
  );
}
