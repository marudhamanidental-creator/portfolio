import type { IllustrationKey } from "../../types/content";

/**
 * Fine-line anatomical illustrations drawn for this site.
 * Stroke-only, `currentColor`, scale cleanly and weigh almost nothing.
 */
const MOLAR =
  "M60 70C58 50 70 40 82 46C90 38 110 38 118 46C130 40 142 50 140 70C139 88 134 98 128 106C126 130 124 155 119 170C116 178 108 177 107 168C106 150 104 132 100 124C96 132 94 150 93 168C92 177 84 178 81 170C76 155 74 130 72 106C66 98 61 88 60 70Z";
const PULP =
  "M86 74C86 64 93 62 100 66C107 62 114 64 114 74C114 88 111 98 109 106C109 128 111 150 112 164M91 106C89 128 89 150 88 164M86 74C86 88 89 98 91 106";

const Molar = ({ t = "" }: { t?: string }) => (
  <g transform={t}>
    <path d={MOLAR} />
    <path d={PULP} strokeWidth="0.9" opacity="0.7" />
    <path d="M66 94C82 102 118 102 134 94" strokeDasharray="2 3" strokeWidth="0.8" opacity="0.6" />
  </g>
);

const Marker = ({ x, y, lx, ly }: { x: number; y: number; lx: number; ly: number }) => (
  <g strokeWidth="0.7" opacity="0.75">
    <circle cx={x} cy={y} r="1.8" fill="currentColor" stroke="none" />
    <path d={`M${x} ${y}L${lx} ${ly}L${lx + (lx > x ? 14 : -14)} ${ly}`} />
  </g>
);

const art: Record<IllustrationKey, React.ReactNode> = {
  tooth: (
    <>
      <Molar />
      <Marker x={128} y={62} lx={160} ly={44} />
      <Marker x={100} y={84} lx={160} ly={96} />
      <Marker x={82} y={150} lx={46} ly={160} />
    </>
  ),
  implant: (
    <>
      {/* crown */}
      <path d="M70 58C68 42 80 34 90 40C96 34 104 34 110 40C120 34 132 42 130 58C129 70 124 78 118 82H82C76 78 71 70 70 58Z" />
      {/* abutment */}
      <path d="M88 82V94H112V82" />
      {/* fixture with threads */}
      <path d="M90 94L93 162Q100 170 107 162L110 94" />
      {[102, 112, 122, 132, 142, 152].map((y, i) => (
        <path key={y} d={`M${89 + i * 0.5} ${y}L${111 - i * 0.5} ${y + 5}`} strokeWidth="0.9" />
      ))}
      {/* gum and bone */}
      <path d="M30 96C50 88 70 94 88 92M112 92C130 94 150 88 170 96" />
      <path d="M30 108C55 104 75 108 89 106M111 106C125 108 145 104 170 108" strokeDasharray="1 3" />
      {[40, 52, 64, 136, 148, 160].map((x) => (
        <path key={x} d={`M${x} 120l6 -6M${x} 140l6 -6M${x - 4} 160l6 -6`} strokeWidth="0.6" opacity="0.5" />
      ))}
      <Marker x={130} y={52} lx={160} ly={40} />
      <Marker x={107} y={140} lx={150} ly={168} />
    </>
  ),
  wisdom: (
    <>
      <Molar t="translate(-34 10) scale(0.82)" />
      <g transform="rotate(-38 140 122)">
        <Molar t="translate(58 46) scale(0.72)" />
      </g>
      <path d="M26 112C60 104 96 110 120 100C140 92 160 96 178 104" />
      <path d="M26 176C80 170 130 172 178 166" strokeDasharray="2 4" opacity="0.6" />
      <path d="M40 168C90 160 140 158 176 150" strokeWidth="1.4" opacity="0.55" />
      <Marker x={150} y={104} lx={170} ly={70} />
    </>
  ),
  trauma: (
    <>
      {/* mandible outline */}
      <path d="M32 70C30 100 36 132 58 150C78 166 122 166 142 150C164 132 170 100 168 70" />
      <path d="M44 72C44 98 50 124 66 138C82 150 118 150 134 138C150 124 156 98 156 72" opacity="0.6" />
      <path d="M32 70L22 40M168 70L178 40" />
      <path d="M22 40C24 34 30 32 34 36M178 40C176 34 170 32 166 36" />
      {/* fracture */}
      <path d="M120 150L114 142L122 136L116 128L124 120" strokeWidth="1.6" />
      {/* plate & screws */}
      <rect x="98" y="132" width="44" height="8" rx="4" transform="rotate(-14 120 136)" />
      {[106, 120, 134].map((x) => (
        <circle key={x} cx={x} cy={136 + (120 - x) * 0.25} r="2.2" />
      ))}
      <Marker x={124} y={120} lx={160} ly={108} />
    </>
  ),
  pathology: (
    <>
      <circle cx="92" cy="96" r="52" />
      <circle cx="92" cy="96" r="46" strokeWidth="0.6" opacity="0.6" />
      <path d="M130 134L166 170" strokeWidth="5" strokeLinecap="round" />
      {[
        [76, 80, 12], [104, 74, 9], [96, 104, 14], [70, 112, 8], [118, 102, 7], [84, 128, 6],
      ].map(([x, y, r]) => (
        <g key={`${x}${y}`}>
          <circle cx={x} cy={y} r={r} strokeWidth="0.9" />
          <circle cx={x + 1} cy={y - 1} r={r / 3.2} fill="currentColor" stroke="none" opacity="0.55" />
        </g>
      ))}
      <Marker x={96} y={104} lx={150} ly={60} />
    </>
  ),
  tmj: (
    <>
      {/* skull base & fossa */}
      <path d="M24 70C54 62 70 66 84 78C94 86 110 86 122 76C138 62 160 60 178 66" />
      <path d="M24 58C60 46 110 44 178 52" opacity="0.5" />
      {/* disc */}
      <path d="M84 84C92 92 110 92 120 82" strokeWidth="2.2" opacity="0.8" />
      {/* condyle and ramus */}
      <path d="M86 96C88 88 112 86 116 96C118 104 112 112 110 120L114 176M90 120C88 110 84 104 86 96M90 120L84 176" />
      {/* articular eminence */}
      <path d="M122 76C132 84 140 86 150 80" opacity="0.6" />
      <path d="M130 120A32 32 0 0 1 150 150" strokeDasharray="2 3" />
      <path d="M146 148l4 3l1 -5" />
      <Marker x={102} y={89} lx={150} ly={100} />
    </>
  ),
  orthognathic: (
    <>
      {/* facial profile */}
      <path d="M88 24C110 26 126 40 128 60C130 70 136 76 138 82C140 88 134 90 132 92C134 98 132 102 130 104C132 108 130 112 126 114C128 122 124 126 118 128C112 130 106 132 106 140C106 150 110 160 104 170" />
      <path d="M118 128C122 140 120 150 112 156" strokeDasharray="2 3" opacity="0.6" />
      {/* maxilla & mandible planes */}
      <path d="M58 104H128M58 128H120" strokeDasharray="4 3" opacity="0.55" />
      <path d="M150 112V146M144 140l6 8l6 -8" />
      <path d="M150 116l-6 -8M150 116l6 -8" opacity="0" />
      <circle cx="100" cy="64" r="3" opacity="0.6" />
      <Marker x={118} y={128} lx={160} ly={170} />
    </>
  ),
  infection: (
    <>
      <path d="M72 40C70 28 80 22 88 26C94 20 106 20 112 26C120 22 130 28 128 40C127 52 122 60 116 64C114 88 112 116 108 132C106 140 98 140 96 132C92 116 88 88 84 64C78 60 73 52 72 40Z" />
      <path d="M92 50C94 70 98 100 100 128" strokeWidth="0.9" opacity="0.6" />
      <circle cx="102" cy="146" r="12" />
      <circle cx="102" cy="146" r="20" strokeDasharray="2 4" opacity="0.6" />
      <circle cx="102" cy="146" r="30" strokeDasharray="1 5" opacity="0.4" />
      <path d="M106 36C112 34 116 38 114 44" strokeWidth="1.2" />
      <Marker x={102} y={146} lx={150} ly={176} />
    </>
  ),
};

export function Illustration({ name, className = "", title }: { name: IllustrationKey; className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {art[name]}
    </svg>
  );
}

/** Editorial "plate" that frames an illustration like a figure in a medical atlas. */
export function IllustrationPlate({
  name,
  figure,
  caption,
  tone = "ivory",
  className = "",
  title,
  compact = false,
}: {
  name: IllustrationKey;
  figure?: string;
  caption?: string;
  tone?: "ivory" | "navy" | "teal";
  className?: string;
  title?: string;
  /** Hide the figure labels below the sm breakpoint, for thumbnails. */
  compact?: boolean;
}) {
  const tones = {
    ivory: "bg-ivory-deep text-navy",
    navy: "bg-navy text-gold",
    teal: "bg-mist text-navy",
  } as const;
  return (
    <div className={`relative overflow-hidden ${tones[tone]} ${className}`}>
      <span aria-hidden className="absolute inset-3 border border-current opacity-15" />
      {["left-3 top-3", "right-3 top-3", "left-3 bottom-3", "right-3 bottom-3"].map((p) => (
        <span key={p} aria-hidden className={`absolute ${p} h-2 w-2 border-current opacity-50 ${p.includes("left") ? "border-l" : "border-r"} ${p.includes("top") ? "border-t" : "border-b"}`} />
      ))}
      <Illustration name={name} title={title} className="absolute inset-[14%] h-[72%] w-[72%]" />
      {(figure || caption) && (
        <div className={`absolute inset-x-6 bottom-5 items-baseline ${compact ? "hidden sm:flex" : "flex"} justify-between gap-4 font-[family-name:var(--font-label)] text-[0.6875rem] uppercase tracking-[0.18em] opacity-70`}>
          {figure && <span>{figure}</span>}
          {caption && <span className="truncate text-right">{caption}</span>}
        </div>
      )}
    </div>
  );
}
