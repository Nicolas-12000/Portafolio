import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { casesFor } from "@/lib/content";
import { resumeJson } from "@/lib/jsonld";

export async function GET() {
  const locale = routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "hero" });
  return Response.json(resumeJson(locale, casesFor(locale), t("label")));
}
