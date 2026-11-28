import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { casesFor } from "@/lib/content";
import { llmsText } from "@/lib/llms";

export async function GET() {
  const [summary, ...sections] = await Promise.all([
    getTranslations({ locale: routing.defaultLocale, namespace: "meta" }).then(
      (t) => t("description"),
    ),
    ...routing.locales.map(async (locale) => ({
      locale,
      heading: (await getTranslations({ locale, namespace: "header" }))(
        "nav.cases",
      ),
      cases: casesFor(locale),
    })),
  ]);
  return new Response(llmsText({ summary, sections }), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
