import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { FULL_NAME } from "@/lib/seo";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = FULL_NAME;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Fuera del DOM no hay variables CSS: se usan los valores del tema oscuro de DESIGN.md §2.2.
const INK = {
  bg: "#110B0C",
  text: "#F7EEEF",
  muted: "#9F8A90",
  accent: "#E8364F",
};

/** Vista previa al compartir la portada o /proyectos (LinkedIn, WhatsApp, Slack). */
export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  const [meta, hero] = await Promise.all([
    getTranslations({ locale, namespace: "meta" }),
    getTranslations({ locale, namespace: "hero" }),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: INK.bg,
        color: INK.text,
        fontFamily: "Georgia, serif",
      }}
    >
      <div style={{ fontSize: 28, color: INK.muted }}>{hero("label")}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05 }}>
          {FULL_NAME}
          <span style={{ color: INK.accent }}>.</span>
        </div>
        <div style={{ fontSize: 40, color: INK.muted }}>{meta("jobTitle")}</div>
      </div>
      <div style={{ fontSize: 28, color: INK.muted }}>
        {`${hero("title")} ${hero("titleEm")}`}
      </div>
    </div>,
    size,
  );
}
