import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { websiteJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/home/Hero";
import { Cases } from "@/components/home/Cases";
import { Method } from "@/components/home/Method";
import { AboutMe } from "@/components/home/AboutMe";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations("meta"), getLocale()]);
  const page = pageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    image: { url: `/${locale}/opengraph-image`, alt: t("ogAlt") },
  });
  return {
    ...page,
    alternates: {
      ...page.alternates,
      types: {
        "text/plain": "/llms.txt",
        "application/json":
          locale === "es" ? "/resume.json" : "/resume.en.json",
      },
    },
  };
}

export default async function Home() {
  const locale = await getLocale();
  return (
    <div className="flex flex-col gap-[72px] lg:gap-[112px]">
      <JsonLd data={websiteJsonLd(locale)} />
      <Hero />
      <Cases />
      <Method />
      <AboutMe />
    </div>
  );
}
