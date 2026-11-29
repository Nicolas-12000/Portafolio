import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Instrument_Sans, JetBrains_Mono, Literata } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { casesFor } from "@/lib/content";
import { personJsonLd } from "@/lib/jsonld";
import { SITE_URL, alternates } from "@/lib/seo";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MainContent } from "@/components/layout/MainContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { ThemeScript } from "@/components/layout/ThemeScript";
import { ThemeSync } from "@/components/layout/ThemeSync";
import "../globals.css";

const literata = Literata({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-literata",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getTranslations("meta"), getLocale()]);
  return {
    metadataBase: SITE_URL,
    title: t("title"),
    description: t("description"),
    alternates: alternates(locale),
    openGraph: {
      type: "website",
      siteName: t("title"),
      title: t("title"),
      description: t("description"),
      locale,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF4F2" },
    { media: "(prefers-color-scheme: dark)", color: "#110B0C" },
  ],
};

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await getLocale();
  const [meta, hero] = await Promise.all([
    getTranslations("meta"),
    getTranslations("hero"),
  ]);

  return (
    <html
      lang={locale}
      className={`${literata.variable} ${instrument.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh bg-bg font-sans text-body text-fg">
        <JsonLd
          data={personJsonLd({
            jobTitle: hero("label"),
            description: meta("description"),
            cases: casesFor(locale),
          })}
        />
        <NextIntlClientProvider>
          <ThemeSync />
          <Suspense>
            <Header />
          </Suspense>
          <main id="contenido">
            <Suspense>
              <MainContent>{children}</MainContent>
            </Suspense>
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
