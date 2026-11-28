import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { projects } from "@site/content/projects";
import { Link } from "@/i18n/navigation";
import { casesFor } from "@/lib/content";
import { alternates } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Label } from "@/components/ui/Label";
import { Tag } from "@/components/ui/Tag";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("projects");
  const h = await getTranslations("header");
  return {
    title: `${h("name")} · ${t("title")}`,
    description: t("lead"),
    alternates: alternates(await getLocale(), "/proyectos"),
  };
}

type Row = {
  key: string;
  name: string;
  year: number;
  line: string;
  tags: string[];
  href?: string;
};

export default async function ProjectsPage() {
  const locale = await getLocale();
  const t = await getTranslations("projects");

  const caseRows: Row[] = casesFor(locale).map((c) => ({
    key: c.slug,
    name: c.title,
    year: c.year,
    line: c.oneLiner,
    tags: c.stack,
    href: `/casos/${c.slug}`,
  }));
  const otherRows = projects.map((p) => ({
    key: p.name,
    name: p.name,
    year: p.year,
    line: p.oneLiner[locale],
    tags: p.tags,
    links: p.links,
  }));

  return (
    <Container className="flex flex-col gap-20 py-16 lg:py-24">
      <SectionHeader
        id="projects-title"
        as="h1"
        label={t("label")}
        title={t("title")}
        lead={t("lead")}
      />

      <section className="flex flex-col gap-6">
        <Label>{t("cases")}</Label>
        <ul className="divide-y divide-line border-y border-line">
          {caseRows.map((r) => (
            <li key={r.key}>
              <Link
                href={r.href!}
                className="group grid gap-2 py-6 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
              >
                <span className="font-serif text-[24px] text-fg">{r.name}</span>
                <span className="text-ui text-fg-2">{r.line}</span>
                <span className="font-mono text-[12px] text-fg-3">
                  {r.year}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6">
        <Label muted>{t("others")}</Label>
        <ul className="divide-y divide-line border-y border-line">
          {otherRows.map((r) => (
            <li
              key={r.key}
              className="grid gap-2 py-6 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-8"
            >
              <span className="font-serif text-[24px] text-fg">{r.name}</span>
              <div className="flex flex-col gap-3">
                <span className="text-ui text-fg-2">{r.line}</span>
                {r.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-2">
                    {r.tags.map((tag) => (
                      <li key={tag}>
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex gap-4 text-small">
                  {r.links.repo && (
                    <a
                      href={r.links.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-fg/80 hover:text-fg"
                    >
                      {t("repo")} ↗
                    </a>
                  )}
                  {r.links.demo && (
                    <a
                      href={r.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-fg/80 hover:text-fg"
                    >
                      {t("demo")} ↗
                    </a>
                  )}
                </div>
              </div>
              <span className="font-mono text-[12px] text-fg-3">{r.year}</span>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
