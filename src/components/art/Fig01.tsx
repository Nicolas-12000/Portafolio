type Labels = {
  caption: string;
  people: string;
  business: string;
  code: string;
  security: string;
  alt: string;
};

// FIG_01 · cuatro planos isométricos (DESIGN.md §6). Solo trazos de 1 px, colores por token.
// Orden de pintado = de abajo hacia arriba; cada plano tapa al anterior.
const T3 = "var(--text-3)";
const L2 = "var(--line-2)";
const ACC = "var(--accent)";
const SURF = "var(--surface)";

const tags = [
  {
    key: "code",
    line: "M470 175L538 158",
    x: 572,
    y: 140,
    anchor: "end" as const,
  },
  {
    key: "people",
    line: "M50 250L20 232",
    x: 4,
    y: 212,
    anchor: "start" as const,
  },
  {
    key: "business",
    line: "M470 325L538 308",
    x: 572,
    y: 286,
    anchor: "end" as const,
  },
  {
    key: "security",
    line: "M50 400L20 420",
    x: 4,
    y: 436,
    anchor: "start" as const,
  },
] as const;

/** Ancho extra a la derecha para etiquetas en dos líneas (es/en). */
const VB_W = 580;

export function Fig01({ labels }: { labels: Labels }) {
  return (
    <figure className="m-0">
      <figcaption className="mb-4 font-mono text-[11px] tracking-[0.06em] text-fg-3">
        {labels.caption}
      </figcaption>
      <svg
        viewBox={`0 0 ${VB_W} 460`}
        role="img"
        aria-label={labels.alt}
        className="block h-auto w-full max-w-145"
        fill="none"
        strokeWidth="1"
        overflow="visible"
      >
        {/* Seguridad · base (punteado) */}
        <path
          d="M260 330L470 400L260 455L50 400Z"
          stroke={L2}
          strokeDasharray="4 4"
        />
        {/* Capa carmín (etiqueta negocio/personas según copy) */}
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
        {/* Personas / negocio · plano intermedio */}
        <path d="M260 180L470 250L260 305L50 250Z" stroke={L2} fill={SURF} />
        <path
          d="M120 252L200 225M140 262L250 225M170 272L230 252"
          stroke={T3}
          strokeDasharray="3 5"
        />
        {/* Código · arriba */}
        <path d="M260 105L470 175L260 230L50 175Z" stroke={T3} fill={SURF} />
        <g fontSize="10.5" letterSpacing=".06em" className="font-mono">
          {tags.map((t) => {
            const color = t.key === "business" ? ACC : T3;
            const [name, hint] = labels[t.key].split(" · ");
            return (
              <g key={t.key}>
                <path d={t.line} stroke={color} />
                <text x={t.x} y={t.y} fill={color} textAnchor={t.anchor}>
                  <tspan x={t.x}>{name}</tspan>
                  <tspan x={t.x} dy="12">
                    {hint}
                  </tspan>
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </figure>
  );
}
