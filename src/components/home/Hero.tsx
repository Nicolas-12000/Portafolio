import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/Container";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Fig01 } from "@/components/art/Fig01";

export async function Hero() {
  const t = await getTranslations("hero");
  const f = await getTranslations("hero.fig");
  const fig = {
    caption: f("caption"),
    ui: f("ui"),
    ai: f("ai"),
    rules: f("rules"),
    data: f("data"),
    alt: f("alt"),
  };

  return (
    <section id="hero" className="scroll-mt-20">
      <Container className="grid items-center gap-16 pt-16 md:pt-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:pt-24">
        <div className="flex flex-col gap-8">
          <div className="rise" style={{ "--i": 0 } as React.CSSProperties}>
            <Label>{t("label")}</Label>
          </div>
          <h1
            className="rise font-serif text-display font-normal text-fg"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {t("title")} <em>{t("titleEm")}</em>
          </h1>
          <p
            className="rise max-w-[52ch] text-body text-fg-2"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {t("lead")}
          </p>
          <div
            className="rise flex flex-wrap gap-3"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <Link href="/#cases" className={buttonClasses("primary")}>
              {t("primary")} <ButtonArrow />
            </Link>
            <Link href="/#about" className={buttonClasses("secondary")}>
              {t("secondary")}
            </Link>
          </div>
        </div>
        <div className="float mx-auto hidden w-full max-w-[520px] sm:block">
          <Fig01 labels={fig} />
        </div>
      </Container>
    </section>
  );
}
