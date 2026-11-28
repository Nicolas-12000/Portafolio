import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";

type Fact = { k: string; v: string };

export async function AboutMe() {
  const t = await getTranslations("about");
  const facts = t.raw("facts") as Fact[];

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20">
      <Container>
        <Reveal>
          <SectionHeader
            id="about-title"
            label={t("label")}
            title={t("title")}
            lead={t("lead")}
            controls={
              <ul className="grid gap-3 sm:grid-cols-3">
                {facts.map((f, i) => (
                  <li
                    key={i}
                    className="flex flex-col gap-2 rounded-[10px] border border-line bg-surface p-5"
                  >
                    <span className="font-mono text-label text-fg-3 uppercase">
                      {f.k}
                    </span>
                    <span className="flex items-center gap-2 text-ui text-fg">
                      {i === facts.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="size-3 rounded-xs bg-accent"
                        />
                      )}
                      {f.v}
                    </span>
                  </li>
                ))}
              </ul>
            }
          />
        </Reveal>
      </Container>
    </section>
  );
}
