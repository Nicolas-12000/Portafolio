import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { casesFor, findCase } from "@/lib/content";
import { FULL_NAME } from "@/lib/seo";
import { OG_SIZE, ogCard } from "@/components/seo/OgCard";

export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    casesFor(locale).map(({ slug }) => ({ locale, slug })),
  );
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug, ...rest } = await params;
  const locale = rest.locale as Locale;
  const item = findCase(locale, slug);
  const meta = await getTranslations({ locale, namespace: "meta" });
  return ogCard({
    title: item?.title ?? FULL_NAME,
    // Nombres largos (RedSalud Andina) bajan de tamaño para caber en una línea.
    size: !item ? 68 : item.title.length > 10 ? 104 : 140,
    lead: item?.oneLiner,
    name: FULL_NAME,
    label: meta("ogLabel"),
    role: meta("jobTitle"),
  });
}
