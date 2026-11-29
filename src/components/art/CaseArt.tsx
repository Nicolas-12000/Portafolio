import type { Case } from "@/lib/content";

type Art = Case["art"];

// Arte generado por caso · DESIGN.md §5.5. Trazo = currentColor (ink del tono); marca = --accent.
const A = "var(--accent)";
const AS = "var(--accent-soft)";

const arts: Record<Art, React.ReactNode> = {
  rings: (
    <>
      <circle cx="100" cy="70" r="52" strokeWidth="18" strokeOpacity=".14" />
      <circle cx="100" cy="70" r="42" strokeOpacity=".7" />
    </>
  ),
  doc: (
    <>
      <rect x="72" y="20" width="56" height="78" fill="white" stroke="none" />
      <path
        d="M80 32h34M80 40h24M80 48h30"
        stroke={A}
        strokeOpacity=".3"
        strokeWidth="1.5"
      />
      <g transform="rotate(-10 110 84)">
        <rect x="94" y="78" width="32" height="12" stroke={A} />
        <text
          x="110"
          y="86.5"
          textAnchor="middle"
          fill={A}
          stroke="none"
          fontSize="5.5"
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
      <rect x="46" y="58" width="24" height="24" strokeOpacity=".6" />
      <rect x="88" y="58" width="24" height="24" strokeOpacity=".6" />
      <rect x="130" y="58" width="24" height="24" stroke={A} fill={AS} />
      <path d="M72 70h14M114 70h14" strokeOpacity=".6" />
    </>
  ),
  waves: (
    <>
      {[0, 8, 16, 24, 32].map((d) => (
        <path
          key={d}
          d={`M-10 ${84 + d}c30 0 40-26 70-26s40 26 70 26 40-26 80-26`}
          strokeOpacity=".7"
        />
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
            {...(r === 1 && c === 2
              ? { stroke: A, fill: AS }
              : { strokeOpacity: 0.7 })}
          />
        )),
      )}
    </>
  ),
  nodes: (
    <>
      <path d="M60 92L100 44l40 48z" strokeDasharray="3 3" strokeOpacity=".7" />
      <circle cx="60" cy="92" r="9" fill="currentColor" fillOpacity=".12" />
      <circle cx="140" cy="92" r="9" fill="currentColor" fillOpacity=".12" />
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
      strokeWidth=".8"
      aria-hidden="true"
      className={className}
    >
      {arts[art]}
    </svg>
  );
}
