import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_PATH, LOGO_VIEWBOX } from "@/components/brand/Logo";

export const OG_SIZE = { width: 1200, height: 630 };

// Fuera del DOM no hay variables CSS: valores del tema oscuro de globals.css.
const INK = {
  bg: "#110B0C",
  text: "#F7EEEF",
  text2: "#C4B1B5",
  text3: "#9F8A90",
  line: "#34242A",
  accent: "#E8364F",
};

// next/og no lee woff2: Literata en TTF (OFL, Google Fonts). Se lee al cargar el módulo, como en
// la guía de Next: leerla dentro de la petición vuelve dinámica la imagen y deja de generarse en el build.
const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Literata-Regular.ttf")),
  readFile(join(process.cwd(), "assets/fonts/Literata-Italic.ttf")),
  readFile(join(process.cwd(), "assets/fonts/JetBrainsMono-Regular.ttf")),
  readFile(join(process.cwd(), "assets/fonts/InstrumentSans-Regular.ttf")),
]);

/**
 * Vista previa al compartir (WhatsApp, LinkedIn, Slack). Arriba logo y etiqueta mono; al centro
 * el titular en Literata; abajo el nombre (lo más visible después del titular) y el rol.
 */
export async function ogCard({
  title,
  titleEm,
  size = 68,
  lead,
  label,
  name,
  role,
}: {
  title: string;
  titleEm?: string;
  /** Tamaño del titular en px. */
  size?: number;
  /** Línea secundaria bajo el titular (casos). */
  lead?: string;
  /** Etiqueta mono de arriba a la derecha. */
  label: string;
  name: string;
  role: string;
}) {
  const [regular, italic, mono, sans] = await fonts;
  // Satori no tiene texto en línea con varios estilos: se arma palabra por palabra para que el
  // punto final (en acento, como en el sitio) quede pegado a la última palabra al partir líneas.
  const line = (text: string, dot: boolean, italic = false) => {
    const words = text.replace(/\.$/, "").split(" ");
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          columnGap: Math.round(size * 0.24),
          fontStyle: italic ? "italic" : "normal",
        }}
      >
        {words.map((w, i) =>
          dot && i === words.length - 1 ? (
            <div key={i} style={{ display: "flex" }}>
              {w}
              <span style={{ color: INK.accent }}>.</span>
            </div>
          ) : (
            <span key={i}>{w}</span>
          ),
        )}
      </div>
    );
  };

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "72px 72px 64px",
        background: INK.bg,
        color: INK.text,
        fontFamily: "Literata",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <svg viewBox={LOGO_VIEWBOX} width={84} height={50}>
          <path fill={INK.text} d={LOGO_PATH} />
          <circle cx="1204.7" cy="-62" r="62" fill={INK.accent} />
        </svg>
        <div
          style={{
            fontFamily: "JetBrains Mono",
            fontSize: 20,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: INK.text3,
          }}
        >
          {label.split(" · ").join("  ·  ")}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flexGrow: 1,
          fontSize: size,
          lineHeight: 1.12,
          letterSpacing: "-0.01em",
        }}
      >
        {line(title, !titleEm)}
        {titleEm && line(titleEm, true, true)}
        {lead && (
          <div
            style={{
              marginTop: 24,
              fontSize: 32,
              lineHeight: 1.3,
              fontStyle: "italic",
              letterSpacing: 0,
              color: INK.text2,
            }}
          >
            {lead}
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          paddingTop: 32,
          borderTop: `1px solid ${INK.line}`,
        }}
      >
        <div style={{ fontSize: 40 }}>{name}</div>
        <div
          style={{
            fontFamily: "Instrument Sans",
            fontSize: 24,
            color: INK.text3,
          }}
        >
          {role}
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Literata", data: regular, style: "normal", weight: 400 },
        { name: "Literata", data: italic, style: "italic", weight: 400 },
        { name: "JetBrains Mono", data: mono, style: "normal", weight: 400 },
        { name: "Instrument Sans", data: sans, style: "normal", weight: 400 },
      ],
    },
  );
}
