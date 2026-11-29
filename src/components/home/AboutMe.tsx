import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";

export async function AboutMe() {
  const t = await getTranslations("about");

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-52">
      <Container>
        <Reveal>
          <SectionHeader
            id="about-title"
            label={t("label")}
            title={t("title")}
            lead={t("lead")}
            align="start"
            controls={
              <figure className="flex flex-col gap-2 border-l-2 border-accent pl-4">
                <blockquote className="font-serif text-prose text-fg italic">
                  {t("quote.text")}
                </blockquote>
                <figcaption className="font-mono text-label text-fg-3">
                  {t("quote.author")} · {t("quote.source")}
                </figcaption>
              </figure>
            }
          />
        </Reveal>
      </Container>
    </section>
  );
}
