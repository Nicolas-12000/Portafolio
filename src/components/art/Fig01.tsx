type Labels = {
  caption: string;
  ui: string;
  ai: string;
  rules: string;
  data: string;
  alt: string;
};

// FIG_01 · cuatro planos isométricos (DESIGN.md §6). Solo trazos de 1 px, colores por token.
// Se dibuja de abajo hacia arriba para que cada plano tape al de abajo.
const planes = [
  {
    key: "data",
    path: "M260 330L470 400L260 455L50 400Z",
    stroke: "var(--line-2)",
    dash: "4 4",
  },
  {
    key: "rules",
    path: "M260 255L470 325L260 380L50 325Z",
    stroke: "var(--accent)",
    fill: "var(--accent-soft)",
  },
  {
    key: "ai",
    path: "M260 180L470 250L260 305L50 250Z",
    stroke: "var(--line-2)",
    fill: "var(--surface)",
  },
  {
    key: "ui",
    path: "M260 105L470 175L260 230L50 175Z",
    stroke: "var(--text-3)",
    fill: "var(--surface)",
  },
] as const;

// Etiquetas con línea guía: [clave, línea, x, y, color, ancla]
const tags = [
  { key: "ui", line: "M470 175L500 160", x: 430, y: 152 },
  { key: "ai", line: "M50 250L20 232", x: 4, y: 224 },
  { key: "rules", line: "M470 325L500 305", x: 392, y: 298 },
  { key: "data", line: "M50 400L20 420", x: 4, y: 436 },
] as const;

export function Fig01({ labels }: { labels: Labels }) {
  return (
    <figure className="m-0">
      <figcaption className="mb-4 font-mono text-[11px] tracking-[0.06em] text-fg-3">
        {labels.caption}
      </figcaption>
      <svg
        viewBox="0 0 520 460"
        role="img"
        aria-label={labels.alt}
        className="block h-auto w-full max-w-[520px]"
        fill="none"
        strokeWidth="1"
      >
        {planes.map((p) => (
          <path
            key={p.key}
            d={p.path}
            stroke={p.stroke}
            fill={"fill" in p ? p.fill : "none"}
            strokeDasharray={"dash" in p ? p.dash : undefined}
          />
        ))}
        {/* Detalle de reglas (carmín) y de IA (punteado) */}
        <path
          d="M90 318L230 270M120 334L260 286M150 350L290 302"
          stroke="var(--accent)"
          strokeOpacity=".6"
        />
        <path
          d="M120 252L200 225M140 262L250 225M170 272L230 252"
          stroke="var(--text-3)"
          strokeDasharray="3 5"
        />
        <g
          fontSize="10.5"
          letterSpacing=".06em"
          className="font-mono"
          fill="var(--text-3)"
        >
          {tags.map((t) => {
            const on = t.key === "rules";
            const color = on ? "var(--accent)" : "var(--text-3)";
            return (
              <g key={t.key}>
                <path d={t.line} stroke={color} />
                <text x={t.x} y={t.y} fill={color}>
                  {labels[t.key]}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </figure>
  );
}
