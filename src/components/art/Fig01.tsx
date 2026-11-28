type Labels = {
  caption: string;
  ui: string;
  ai: string;
  rules: string;
  data: string;
  alt: string;
};

// FIG_01 · cuatro planos isométricos (DESIGN.md §6). Solo trazos de 1 px, colores por token.
const W = 120; // medio ancho del rombo
const H = 60; // medio alto
const CX = 160;

function plane(y: number) {
  return `M${CX} ${y - H}L${CX + W} ${y}L${CX} ${y + H}L${CX - W} ${y}Z`;
}

const layers = [
  {
    key: "ui",
    y: 80,
    stroke: "var(--line-2)",
    fill: "var(--surface)",
    dash: false,
  },
  { key: "ai", y: 170, stroke: "var(--text-3)", fill: "none", dash: true },
  {
    key: "rules",
    y: 260,
    stroke: "var(--accent)",
    fill: "var(--accent-soft)",
    dash: false,
  },
  {
    key: "data",
    y: 350,
    stroke: "var(--text-3)",
    fill: "var(--surface)",
    dash: true,
  },
] as const;

export function Fig01({ labels }: { labels: Labels }) {
  return (
    <figure className="m-0">
      <figcaption className="mb-4 font-mono text-[11px] tracking-[0.06em] text-fg-3">
        {labels.caption}
      </figcaption>
      <svg
        viewBox="0 0 440 430"
        role="img"
        aria-label={labels.alt}
        className="h-auto w-full max-w-[520px]"
        fill="none"
        strokeWidth="1"
      >
        {/* Guías verticales entre planos */}
        {[CX - W, CX, CX + W].map((x) => (
          <path
            key={x}
            d={`M${x} ${x === CX ? 80 + H : 80}V${x === CX ? 350 - H : 350}`}
            stroke="var(--line-2)"
            strokeDasharray="4 4"
          />
        ))}
        {[...layers].reverse().map((l) => (
          <g key={l.key}>
            <path
              d={plane(l.y)}
              stroke={l.stroke}
              fill={l.fill}
              strokeDasharray={l.dash ? "4 4" : undefined}
            />
            {/* Línea guía y etiqueta */}
            <path d={`M${CX + W} ${l.y}h40`} stroke="var(--line-2)" />
            <text
              x={CX + W + 46}
              y={l.y + 3.5}
              fontSize="10.5"
              letterSpacing=".06em"
              className="font-mono"
              fill={l.key === "rules" ? "var(--accent)" : "var(--text-3)"}
            >
              {labels[l.key]}
            </text>
          </g>
        ))}
        {/* Detalle de interfaz: tres líneas sobre el plano superior */}
        <path
          d={`M${CX - 50} ${80 - 5}l40 20M${CX - 30} ${80 - 15}l60 30M${CX + 10} ${80 - 15}l30 15`}
          stroke="var(--text-3)"
        />
        {/* Marca de decisión en el plano de reglas */}
        <path
          d={`M${CX - 14} 260l10 6 20-12`}
          stroke="var(--accent)"
          strokeWidth="1.6"
        />
      </svg>
    </figure>
  );
}
