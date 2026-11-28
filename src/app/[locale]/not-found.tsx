import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <Container className="py-24 lg:py-32">
      <SectionHeader
        id="not-found-title"
        as="h1"
        label={t("label")}
        title={t("title")}
        lead={t("lead")}
        controls={
          <div className="flex flex-wrap gap-3">
            <Link href="/" className={buttonClasses("primary")}>
              {t("home")} <ButtonArrow />
            </Link>
            <Link href="/#cases" className={buttonClasses("secondary")}>
              {t("cases")}
            </Link>
          </div>
        }
      />
    </Container>
  );
}
