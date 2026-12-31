import { getTranslations } from "next-intl/server";
import { casesFor } from "@/lib/content";
import { resumeJson } from "@/lib/jsonld";

export async function GET() {
  const t = await getTranslations({ locale: "en", namespace: "meta" });
  return Response.json(resumeJson("en", casesFor("en"), t("jobTitle")));
}
