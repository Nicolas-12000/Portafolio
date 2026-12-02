import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { FULL_NAME } from "@/lib/seo";
import { OG_SIZE, ogCard } from "@/components/seo/OgCard";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = FULL_NAME;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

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
  return ogCard({
    title: hero("title"),
    titleEm: hero("titleEm"),
    name: FULL_NAME,
    label: meta("ogLabel"),
    role: meta("jobTitle"),
  });
}
