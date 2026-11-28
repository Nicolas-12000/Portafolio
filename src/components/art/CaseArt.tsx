import type { Case } from "@/lib/content";

type Art = Case["art"];

// Arte generado por caso · DESIGN.md §5.5. Trazo = currentColor (ink del tono); marca = --accent.
const A = "var(--accent)";
const AS = "var(--accent-soft)";

const arts: Record<Art, React.ReactNode> = {
  rings: (
    <>
      <circle cx="100" cy="70" r="22" />
      <circle cx="100" cy="70" r="38" strokeDasharray="4 4" />
      <circle cx="100" cy="70" r="54" opacity=".5" />
    </>
  ),
  doc: (
    <>
      <rect x="70" y="22" width="60" height="80" rx="3" />
      <path d="M82 42h36M82 54h36M82 66h24" />
      <g transform="rotate(-8 118 92)">
        <rect x="96" y="82" width="46" height="18" rx="2" stroke={A} />
        <text
          x="119"
          y="94.5"
          textAnchor="middle"
          fill={A}
          stroke="none"
          fontSize="8"
          letterSpacing=".08em"
          className="font-mono"
        >
          DECIDE
        </text>
      </g>
    </>
  ),
  chain: (
    <>
      <rect x="38" y="56" width="28" height="28" rx="2" />
      <rect x="86" y="56" width="28" height="28" rx="2" />
      <rect x="134" y="56" width="28" height="28" rx="2" stroke={A} fill={AS} />
      <path d="M66 70h20M114 70h20" />
    </>
  ),
  waves: (
    <>
      {[46, 60, 74, 88].map((y) => (
        <path key={y} d={`M30 ${y}c20-14 30-14 46 0s28 14 46 0 28-14 48 0`} />
      ))}
    </>
  ),
  grid: (
    <>
      {[0, 1, 2, 3].flatMap((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect
            key={`${r}${c}`}
            x={64 + c * 19}
            y={34 + r * 19}
            width="15"
            height="15"
            rx="1.5"
            {...(r === 1 && c === 2 ? { stroke: A, fill: AS } : {})}
          />
        )),
      )}
    </>
  ),
  nodes: (
    <>
      <path d="M60 92L100 44l40 48z" strokeDasharray="4 4" />
      <circle cx="60" cy="92" r="9" fill="currentColor" fillOpacity=".08" />
      <circle cx="140" cy="92" r="9" fill="currentColor" fillOpacity=".08" />
      <circle cx="100" cy="44" r="9" stroke={A} fill={AS} />
    </>
  ),
};

export function CaseArt({ art, className }: { art: Art; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={className}
    >
      {arts[art]}
    </svg>
  );
}
