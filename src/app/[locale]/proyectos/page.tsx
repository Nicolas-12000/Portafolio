import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { projects } from "@site/content/projects";
import { Link } from "@/i18n/navigation";
import { casesFor } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ProjectLogo } from "@/components/art/ProjectLogo";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/fx/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const [t, meta, locale] = await Promise.all([
    getTranslations("projects"),
    getTranslations("meta"),
    getLocale(),
  ]);
  return pageMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/proyectos",
    // Al definir openGraph propio se pierde la imagen heredada: se reusa la de la portada.
    image: { url: `/${locale}/opengraph-image`, alt: meta("ogAlt") },
  });
}

const STAGGER = 70;
const ROW = "grid gap-6 py-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-10";
const META = "font-mono text-[11px] tracking-[0.08em] text-fg-3 uppercase";
const ARROW =
  "transition-transform duration-160 ease-brand group-hover/l:translate-x-0.75 group-hover/l:-translate-y-0.75 group-hover/l:text-accent";

/** Logo en su cuadro + nombre, alineados al centro (mismo ritmo en todas las filas). */
function Name({
  slug,
  name,
  hover,
}: {
  slug: string;
  name: string;
  hover?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 self-start">
      <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-line">
        <ProjectLogo slug={slug} className="size-7 text-fg-2" />
      </span>
      <h2
        className={cn(
          "font-serif text-[28px] leading-tight whitespace-nowrap text-fg",
          hover && "transition-colors duration-300 group-hover:text-accent",
        )}
      >
        {name}
      </h2>
    </div>
  );
}

export default async function ProjectsPage() {
  const locale = await getLocale();
  const t = await getTranslations("projects");
  const cases = casesFor(locale);

  return (
    <Container className="flex flex-col gap-20 pt-8 pb-16 lg:pt-10 lg:pb-24">
      <Reveal>
        <SectionHeader
          id="projects-title"
          as="h1"
          label={t("label")}
          title={t("title")}
          lead={t("lead")}
        />
      </Reveal>

      <section className="flex flex-col gap-6">
        <Label>{t("cases")}</Label>
        <ul className="divide-y divide-line border-y border-line">
          {cases.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * STAGGER}>
                <Link
                  href={`/casos/${c.slug}`}
                  className={cn(
                    ROW,
                    "group -mx-4 rounded-lg px-4 transition-colors duration-300 hover:bg-accent-soft lg:grid-cols-[340px_minmax(0,1fr)_auto] lg:items-center",
                  )}
                >
                  <Name slug={c.slug} name={c.title} hover />
                  <p className="max-w-prose text-ui text-fg-2">{c.oneLiner}</p>
                  <span className={cn(META, "flex items-center gap-4")}>
                    {c.role}
                    <span className="relative">
                      <span className="transition-opacity duration-300 group-hover:opacity-0">
                        {c.year}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute right-0 -translate-x-2 text-[14px] text-accent opacity-0 transition duration-300 ease-brand group-hover:translate-x-0 group-hover:opacity-100"
                      >
                        →
                      </span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6">
        <Label muted>{t("others")}</Label>
        <ul className="divide-y divide-line border-y border-line">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * STAGGER} className={ROW}>
                <Name slug={p.slug} name={p.name} />
                <div className="flex max-w-prose flex-col gap-3">
                  <p className={META}>
                    {[
                      p.role[locale],
                      p.team && t("team", { n: p.team }),
                      p.year,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p className="text-ui text-fg">{p.oneLiner[locale]}</p>
                  <details className="group/d">
                    <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-small text-fg-3 transition-colors duration-160 hover:text-accent [&::-webkit-details-marker]:hidden">
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-brand group-open/d:rotate-90"
                      >
                        ›
                      </span>
                      {t("details")}
                    </summary>
                    <ul className="flex list-disc flex-col gap-1.5 pt-1 pb-2 pl-5 text-small text-fg-2 marker:text-fg-3">
                      {p.points[locale].map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </details>
                  <p className="font-mono text-[12px] text-fg-3">
                    {p.stack.join(" · ")}
                  </p>
                  <div className="flex gap-6 text-small">
                    {(["repo", "demo"] as const).map(
                      (k) =>
                        p.links[k] && (
                          <a
                            key={k}
                            href={p.links[k]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/l inline-flex min-h-11 items-center gap-1.5 text-fg/80 transition-colors duration-160 hover:text-fg"
                          >
                            {t(k)}
                            <span aria-hidden="true" className={ARROW}>
                              ↗
                            </span>
                          </a>
                        ),
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
