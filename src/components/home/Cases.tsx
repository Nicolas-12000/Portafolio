import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { featuredCases } from "@/lib/content";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ButtonArrow } from "@/components/ui/Button";
import { Reveal } from "@/components/fx/Reveal";
import { CarouselControls } from "./CarouselControls";
import { CaseCard } from "./CaseCard";

const TRACK = "cases-track";

export async function Cases() {
  const t = await getTranslations("cases");
  const items = featuredCases(await getLocale());

  return (
    <section id="cases" aria-labelledby="cases-title" className="scroll-mt-20">
      <Container className="flex flex-col gap-10">
        <Reveal>
          <SectionHeader
            id="cases-title"
            label={t("label")}
            title={t("title")}
            lead={t("lead")}
          />
        </Reveal>
        <div className="flex flex-col gap-6">
          <div className="flex justify-end">
            <CarouselControls
              target={TRACK}
              prev={t("prev")}
              next={t("next")}
            />
          </div>
          <ul
            id={TRACK}
            aria-label={t("list")}
            className="grid cursor-grab snap-x snap-mandatory scrollbar-none! auto-cols-[calc((100%+24px)/var(--n)-24px)] grid-flow-col gap-6 overflow-x-auto select-none [--n:1.15] md:[--n:2.2] lg:[--n:3.2] xl:[--n:3.5] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item) => (
              <li key={item.slug} className="snap-start">
                <CaseCard item={item} />
              </li>
            ))}
          </ul>
          <Link
            href="/proyectos"
            className="group inline-flex min-h-12 items-center gap-3 self-start font-serif text-lead text-fg"
          >
            <span className="underline decoration-line-2 underline-offset-8 transition-colors duration-160 group-hover:decoration-accent">
              {t("all")}
            </span>
            <ButtonArrow />
          </Link>
        </div>
      </Container>
    </section>
  );
}
