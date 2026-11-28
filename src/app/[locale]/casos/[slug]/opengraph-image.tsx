import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { casesFor, findCase } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    casesFor(locale).map(({ slug }) => ({ locale, slug })),
  );
}

// Fuera del DOM no hay variables CSS: se usan los valores del tema oscuro de DESIGN.md §2.2.
const INK = {
  bg: "#110B0C",
  text: "#F7EEEF",
  muted: "#9F8A90",
  accent: "#E8364F",
};

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug, ...rest } = await params;
  const locale = rest.locale as Locale;
  const item = findCase(locale, slug);
  const name = (await getTranslations({ locale, namespace: "header" }))("name");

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
      <div style={{ fontSize: 28, color: INK.muted }}>
        {item ? `${item.year} · ${item.role}` : name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontSize: 148, lineHeight: 1 }}>
          {item?.title ?? name}
          <span style={{ color: INK.accent }}>.</span>
        </div>
        {item && (
          <div style={{ fontSize: 34, color: INK.muted }}>{item.oneLiner}</div>
        )}
      </div>
      <div style={{ display: "flex", fontSize: 28 }}>
        {name}
        <span style={{ color: INK.accent }}>.</span>
      </div>
    </div>,
    size,
  );
}
