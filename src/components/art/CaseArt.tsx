import type { Case } from "@/lib/content";

type Art = Case["art"];

// Arte generado por caso · DESIGN.md §5.5. Trazo = currentColor (ink del tono); marca = --mark (la define el tono).
const M = "var(--mark)";
// La hoja de PILO es blanca en todos los tonos, así que su marca es siempre el carmín.
const A = "var(--accent)";

const arts: Record<Art, React.ReactNode> = {
  bag: (
    <>
      {[36, 126].map((x) => (
        <g key={x} strokeOpacity=".4">
          <path d={`M${x + 19} 26v8`} />
          <rect x={x} y="34" width="38" height="46" rx="6" />
          <path
            d={`M${x} 58h38v16a6 6 0 0 1-6 6h-26a6 6 0 0 1-6-6z`}
            fill="currentColor"
            fillOpacity=".12"
            stroke="none"
          />
        </g>
      ))}
      <path d="M100 12v8" />
      <rect x="74" y="20" width="52" height="64" rx="8" fill="var(--deep)" />
      <path
        d="M74 48q13-5 26 0t26 0v28a8 8 0 0 1-8 8H82a8 8 0 0 1-8-8z"
        fill="currentColor"
        fillOpacity=".3"
      />
      <rect
        x="84"
        y="54"
        width="32"
        height="20"
        rx="2"
        fill={M}
        stroke="none"
      />
      <path d="M89 60h14M89 64h20M89 68h10" stroke="var(--deep)" />
      <path d="M97 84v6h6v-6" />
      <rect x="95" y="90" width="10" height="13" rx="3" />
      <path d="M100 94v3" stroke={M} strokeWidth="2" />
      <path d="M100 103v4q0 6 8 6h52" />
    </>
  ),
  barbell: (
    <>
      {/* La barra va por tramos: las pesas son translúcidas y se vería a través. */}
      <path
        d="M28 64h9M43 64h3M55 64h3M69 64h62M142 64h3M154 64h3M163 64h9"
        strokeWidth="2.4"
        strokeLinecap="butt"
      />
      <g fill="currentColor" fillOpacity=".16">
        <rect x="58" y="34" width="11" height="60" rx="3" />
        <rect x="131" y="34" width="11" height="60" rx="3" />
        <rect x="46" y="44" width="9" height="40" rx="3" />
        <rect x="145" y="44" width="9" height="40" rx="3" />
      </g>
      <g fill={M} stroke="none">
        <rect x="37" y="52" width="6" height="24" rx="2" />
        <rect x="157" y="52" width="6" height="24" rx="2" />
      </g>
      <rect x="83" y="30" width="34" height="15" rx="7.5" stroke={M} />
      <text
        x="100"
        y="40"
        textAnchor="middle"
        fill={M}
        stroke="none"
        fontSize="6.5"
        letterSpacing=".04em"
        className="font-mono"
      >
        +5 kg
      </text>
      <path d="M100 45v9m-3-3 3 3 3-3" stroke={M} />
      {[82, 100, 118].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="86" r="6" strokeDasharray={i === 2 ? "2 2" : ""} />
          {i < 2 && <path d={`M${x - 2.6} 86l2 2 3.4-4`} />}
        </g>
      ))}
    </>
  ),
  moto: (
    <>
      <circle cx="64" cy="70" r="17" />
      <circle cx="64" cy="70" r="4" />
      <circle cx="138" cy="70" r="17" />
      <circle cx="138" cy="70" r="4" />
      <path d="M64 70l28-4M138 70l-17-38M121 32l-10-3M121 32h6M92 48l-6 18M118 46l-8 20" />
      <path
        d="M92 46q2-11 14-10l15 4-5 10H93z"
        fill="currentColor"
        fillOpacity=".18"
      />
      <path
        d="M56 42q18 1 36 4l1 4-24 1z"
        fill="currentColor"
        fillOpacity=".18"
      />
      <rect x="88" y="57" width="24" height="16" rx="3" />
      <path d="M92 61h16M92 65h16M92 69h16" strokeOpacity=".6" />
      <path d="M100 73q-4 5-14 5H72" />
      <circle cx="129" cy="38" r="4.5" />
      <path d="M73 104h10M99 104h10M125 104h10" strokeOpacity=".7" />
      {[57, 83, 109].map((x) => (
        <rect key={x} x={x} y="96" width="16" height="16" rx="3" />
      ))}
      <rect
        x="135"
        y="96"
        width="16"
        height="16"
        rx="3"
        stroke={M}
        fill={M}
        fillOpacity=".14"
      />
      <path d="M139 104l3 3 5-6" stroke={M} strokeWidth="1.6" />
    </>
  ),
  doc: (
    <>
      <rect
        x="70"
        y="18"
        width="60"
        height="84"
        rx="2"
        transform="rotate(-9 100 60)"
        fill="white"
        fillOpacity=".14"
      />
      <g transform="rotate(3 100 60)">
        <rect
          x="70"
          y="18"
          width="60"
          height="84"
          rx="2"
          fill="white"
          stroke="none"
        />
        <g stroke={A} strokeOpacity=".4">
          <rect x="77" y="26" width="15" height="18" rx="1.5" />
          <circle cx="84.5" cy="33" r="3" />
          <path d="M79.5 42q5-7 10 0" />
          <path
            d="M98 29h24M98 35h16M98 41h20M77 66h46M77 72h34"
            strokeWidth="1.6"
          />
        </g>
        <path
          d="M80 50h-3v9h3M120 50h3v9h-3M83 54.5h26"
          stroke={A}
          strokeWidth="1.4"
        />
      </g>
      <g transform="rotate(-10 116 88)">
        <rect
          x="96"
          y="80"
          width="42"
          height="16"
          rx="1.5"
          fill="white"
          stroke={A}
        />
        <text
          x="117"
          y="90.7"
          textAnchor="middle"
          fill={A}
          stroke="none"
          fontSize="7.5"
          letterSpacing=".08em"
          className="font-mono"
        >
          DECIDE
        </text>
      </g>
    </>
  ),
  compiler: (
    <>
      <rect x="24" y="38" width="46" height="52" rx="4" />
      <path d="M24 47h46" strokeOpacity=".6" />
      <path d="M40 54q-4 0-4 4v3q0 3-3 3 3 0 3 3v3q0 4 4 4M54 54q4 0 4 4v3q0 3 3 3-3 0-3 3v3q0 4-4 4" />
      <path d="M44 61h6M44 67h6" strokeOpacity=".6" />
      <path d="M72 64h8" />
      <path
        d="M100 40l18 6v16c0 12-8 19-18 24-10-5-18-12-18-24V46z"
        stroke={M}
        fill={M}
        fillOpacity=".14"
      />
      <path d="M92 63l6 6 11-13" stroke={M} strokeWidth="2" />
      {[26, 46, 66, 86].map((y) => (
        <g key={y}>
          <path
            d={`M120 64C132 64 130 ${y + 8} 144 ${y + 8}`}
            strokeOpacity=".6"
          />
          <rect
            x="144"
            y={y}
            width="32"
            height="16"
            rx="3"
            fill="currentColor"
            fillOpacity=".1"
          />
          <path d={`M150 ${y + 6}h14M150 ${y + 10}h20`} strokeOpacity=".7" />
        </g>
      ))}
    </>
  ),
  pitaya: (
    <>
      <g fill="currentColor" fillOpacity=".16">
        <path d="M100 34c-8-8-8-18 0-26 8 8 8 18 0 26z" />
        <path d="M88 36c-10-4-16-12-17-22 11 2 18 10 19 21zM112 36c10-4 16-12 17-22-11 2-18 10-19 21z" />
        <path d="M70 62c-12 0-20-7-24-18 12-1 22 4 28 12zM130 62c12 0 20-7 24-18-12-1-22 4-28 12z" />
        <path d="M68 82c-10 1-18-4-23-13 10-2 18 1 23 6zM132 82c10 1 18-4 23-13-10-2-18 1-23 6z" />
      </g>
      <path
        d="M100 32c20 0 34 17 34 38s-14 38-34 38-34-17-34-38 14-38 34-38z"
        fill="var(--accent)"
      />
      <g fill="currentColor" fillOpacity=".4" stroke="none">
        <rect x="80" y="78" width="8" height="12" rx="1.5" />
        <rect x="91" y="70" width="8" height="20" rx="1.5" />
        <rect x="102" y="62" width="8" height="28" rx="1.5" />
      </g>
      <rect
        x="113"
        y="52"
        width="8"
        height="38"
        rx="1.5"
        fill={M}
        stroke="none"
      />
      <path d="M78 94h45" />
      <g fill="currentColor" stroke="none">
        {[
          [84, 58],
          [94, 48],
          [96, 60],
          [106, 44],
          [86, 68],
          [108, 54],
        ].map(([cx, cy]) => (
          <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="1.3" />
        ))}
      </g>
    </>
  ),
  andes: (
    <>
      <path
        d="M20 106L62 48l20 26 28-40 26 36 12-14 34 50z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path
        d="M53 60l6 4 4-4 4 4 4-4M99 50l6 4 5-5 5 5 5-4"
        strokeOpacity=".7"
      />
      <path d="M110 24C84 24 58 52 52 80M110 32v48" stroke={M} />
      <path d="M118 22c24 0 42 22 46 58" strokeDasharray="3 4" />
      {[
        [52, 90],
        [110, 90],
        [164, 90],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="9" fill="var(--surface)" />
          <path d={`M${x} ${y - 4}v8M${x - 4} ${y}h8`} strokeWidth="1.8" />
        </g>
      ))}
      <circle cx="110" cy="22" r="10" fill="var(--surface)" />
      <circle cx="110" cy="22" r="10" stroke={M} fill={M} fillOpacity=".14" />
      <path d="M110 17v10M105 22h10" stroke={M} strokeWidth="1.8" />
    </>
  ),
};

export function CaseArt({ art, className }: { art: Art; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {arts[art]}
    </svg>
  );
}
