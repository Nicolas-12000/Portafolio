import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { HomeSectionLink } from "@/components/home/HomeSectionLink";
import { Label } from "@/components/ui/Label";
import { Fig01 } from "@/components/art/Fig01";

export async function Hero() {
  const t = await getTranslations("hero");
  const f = await getTranslations("hero.fig");
  const fig = {
    caption: f("caption"),
    people: f("people"),
    business: f("business"),
    code: f("code"),
    security: f("security"),
    alt: f("alt"),
  };

  return (
    <section id="hero" className="scroll-mt-20">
      <Container className="grid items-center gap-16 pt-6 pb-8 md:pt-8 md:pb-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:pt-10 lg:pb-28">
        <div className="flex flex-col gap-8">
          <div className="rise" style={{ "--i": 0 } as React.CSSProperties}>
            <Label>{t("label")}</Label>
          </div>
          <h1
            className="rise font-serif text-display font-normal text-balance text-fg"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {t("title")} <em className="block">{t("titleEm")}</em>
          </h1>
          <p
            className="rise max-w-[52ch] text-prose text-pretty text-fg-2"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {t("lead")}
          </p>
          <div
            className="rise flex flex-wrap gap-3"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <HomeSectionLink
              section="cases"
              className={buttonClasses("primary")}
            >
              {t("primary")} <ButtonArrow />
            </HomeSectionLink>
            <HomeSectionLink
              section="about"
              className={buttonClasses("secondary")}
            >
              {t("secondary")}
            </HomeSectionLink>
          </div>
        </div>
        <div className="float mx-auto hidden w-full max-w-145 min-[1600px]:max-w-170 sm:block lg:-mt-16">
          <Fig01 labels={fig} />
        </div>
      </Container>
    </section>
  );
}
