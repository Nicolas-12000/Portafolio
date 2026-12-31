import { getTranslations } from "next-intl/server";
import { casesFor } from "@/lib/content";
import { resumeJson } from "@/lib/jsonld";

export async function GET() {
  const t = await getTranslations({ locale: "es", namespace: "meta" });
  return Response.json(resumeJson("es", casesFor("es"), t("jobTitle")));
}
