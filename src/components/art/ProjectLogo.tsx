import { cn } from "@/lib/cn";

// Logos de proyecto · DESIGN.md §6. Trazo = currentColor; marca = --accent. Cfarma es marca genérica, no la del cliente.
const A = "var(--accent)";
const petal = "M32 22C26 16 27 10 32 4C37 10 38 16 32 22Z";

const logos: Record<string, React.ReactNode> = {
  cfarma: (
    <>
      <path pathLength={1} d="M32 4V10" />
      <rect pathLength={1} x="15" y="10" width="34" height="38" rx="7" />
      <path pathLength={1} d="M32 48V60" />
      <path pathLength={1} d="M32 21V37M24 29H40" stroke={A} />
    </>
  ),
  // Huella: los dedos arriba y una mancuerna como almohadilla.
  matias: (
    <>
      <g fill={A} fillOpacity=".25" stroke={A}>
        <ellipse pathLength={1} cx="11" cy="24" rx="4" ry="5.5" />
        <ellipse pathLength={1} cx="25" cy="13" rx="4" ry="6" />
        <ellipse pathLength={1} cx="39" cy="13" rx="4" ry="6" />
        <ellipse pathLength={1} cx="53" cy="24" rx="4" ry="5.5" />
      </g>
      <path pathLength={1} d="M24 45H40" />
      <rect pathLength={1} x="16" y="33" width="8" height="24" rx="3" />
      <rect pathLength={1} x="40" y="33" width="8" height="24" rx="3" />
      <path pathLength={1} d="M10 40V50M54 40V50" />
    </>
  ),
  nitida: (
    <>
      <rect pathLength={1} x="25" y="4" width="14" height="14" rx="3" />
      <path pathLength={1} d="M32 18V25" />
      <rect pathLength={1} x="25" y="25" width="14" height="14" rx="3" />
      <path pathLength={1} d="M32 39V46" />
      <rect
        pathLength={1}
        x="25"
        y="46"
        width="14"
        height="14"
        rx="3"
        stroke={A}
        fill={A}
        fillOpacity=".2"
      />
    </>
  ),
  pilo: (
    <>
      <path pathLength={1} d="M17 8H37L48 19V56H17Z" />
      <path pathLength={1} d="M37 8V19H48" />
      <path pathLength={1} d="M24 29H41M24 36H35" />
      <path pathLength={1} d="M24 46L30 52L41 41" stroke={A} />
    </>
  ),
  dscops: (
    <>
      <path
        pathLength={1}
        d="M32 7L52 14V31C52 43 43 51 32 57C21 51 12 43 12 31V14Z"
      />
      <path pathLength={1} d="M24 27L32 34L24 41" />
      <path pathLength={1} d="M35 42H43" stroke={A} />
    </>
  ),
  pitaya: (
    <>
      <g fill={A} stroke={A} strokeWidth="1.5">
        {[-72, -36, 0, 36, 72].map((r) => (
          <path
            pathLength={1}
            key={r}
            d={petal}
            transform={`rotate(${r} 32 36)`}
          />
        ))}
      </g>
      <ellipse
        pathLength={1}
        cx="32"
        cy="38"
        rx="14"
        ry="17"
        stroke="none"
        fill={A}
        fillOpacity=".3"
      />
      <ellipse pathLength={1} cx="32" cy="38" rx="14" ry="17" />
    </>
  ),
  "redsalud-andina": (
    <>
      <path pathLength={1} d="M5 53L24 25L33 39L40 29L59 53Z" />
      <path pathLength={1} d="M46 6V18M40 12H52" stroke={A} />
    </>
  ),
  ledger: (
    <>
      <circle pathLength={1} cx="13" cy="32" r="8" />
      <circle pathLength={1} cx="51" cy="32" r="8" />
      <path
        pathLength={1}
        d="M24 26H40M36 22L40 26L36 30M40 38H24M28 34L24 38L28 42"
        stroke={A}
      />
    </>
  ),
  ecos: (
    <>
      <path pathLength={1} d="M6 42 Q14 30 22 42 T38 42 T54 42" />
      <path
        pathLength={1}
        d="M6 54 Q14 42 22 54 T38 54 T54 54"
        strokeOpacity=".45"
      />
      <circle
        pathLength={1}
        cx="44"
        cy="18"
        r="9"
        stroke={A}
        strokeWidth="2"
        strokeOpacity=".45"
      />
      <circle pathLength={1} cx="44" cy="18" r="4" fill={A} stroke="none" />
    </>
  ),
  zignum: (
    <>
      <circle pathLength={1} cx="20" cy="32" r="11" />
      <path pathLength={1} d="M31 32H58M46 32V41M54 32V38" />
      <circle pathLength={1} cx="20" cy="32" r="3.2" fill={A} stroke="none" />
    </>
  ),
  volty: (
    <path
      pathLength={1}
      d="M37 6L15 36H29L25 58L49 26H35Z"
      fill={A}
      fillOpacity=".25"
    />
  ),
  rapidos: (
    <>
      <path pathLength={1} d="M7 22H27M3 32H25M7 42H27" />
      <path pathLength={1} d="M36 17L54 32L36 47" stroke={A} />
    </>
  ),
  arepa: (
    <>
      <path pathLength={1} d="M9 52L55 14" stroke={A} />
      <g fill="currentColor" stroke="none">
        {[
          [13, 44],
          [21, 43],
          [27, 33],
          [36, 36],
          [44, 22],
          [51, 23],
        ].map(([cx, cy]) => (
          <circle pathLength={1} key={cx} cx={cx} cy={cy} r="2.6" />
        ))}
      </g>
    </>
  ),
};

/** Decorativo: el nombre del proyecto siempre va en texto al lado. */
export function ProjectLogo({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const logo = logos[slug];
  if (!logo) return null;
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("logo-draw shrink-0", className)}
    >
      {logo}
    </svg>
  );
}
