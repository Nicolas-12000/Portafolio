import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

// Portada provisional: las secciones llegan en la Fase 3.
export default async function Home() {
  const t = await getTranslations("meta");
  return (
    <Container className="py-28">
      <h1 className="font-serif text-display text-fg">{t("title")}</h1>
    </Container>
  );
}
