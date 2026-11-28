type Labels = {
  caption: string;
  ui: string;
  ai: string;
  rules: string;
  data: string;
  alt: string;
};

// FIG_01 · cuatro planos isométricos (DESIGN.md §6). Solo trazos de 1 px, colores por token.
// Orden de pintado = orden de capas: cada plano (con su detalle) tapa a los de abajo.
const T3 = "var(--text-3)";
const L2 = "var(--line-2)";
const ACC = "var(--accent)";
const SURF = "var(--surface)";

// Etiquetas con línea guía.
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
        {/* Datos · auditados (base, punteado) */}
        <path
          d="M260 330L470 400L260 455L50 400Z"
          stroke={L2}
          strokeDasharray="4 4"
        />
        {/* Reglas · deciden */}
        <path
          d="M260 255L470 325L260 380L50 325Z"
          stroke={ACC}
          fill="var(--accent-soft)"
        />
        <path
          d="M90 318L230 270M120 334L260 286M150 350L290 302"
          stroke={ACC}
          strokeOpacity=".6"
        />
        {/* IA · sugiere */}
        <path d="M260 180L470 250L260 305L50 250Z" stroke={L2} fill={SURF} />
        <path
          d="M120 252L200 225M140 262L250 225M170 272L230 252"
          stroke={T3}
          strokeDasharray="3 5"
        />
        {/* Interfaz (arriba) */}
        <path d="M260 105L470 175L260 230L50 175Z" stroke={T3} fill={SURF} />
        <g fontSize="10.5" letterSpacing=".06em" className="font-mono">
          {tags.map((t) => {
            const color = t.key === "rules" ? ACC : T3;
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
