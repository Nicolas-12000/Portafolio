import { getLocale } from "next-intl/server";
import { websiteJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/home/Hero";
import { Cases } from "@/components/home/Cases";
import { Method } from "@/components/home/Method";
import { AboutMe } from "@/components/home/AboutMe";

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
