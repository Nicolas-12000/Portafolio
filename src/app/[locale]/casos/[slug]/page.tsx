import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { casesFor, findCase, nextCase } from "@/lib/content";
import { caseJsonLd } from "@/lib/jsonld";
import { alternates } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Tag } from "@/components/ui/Tag";
import { CaseToc } from "@/components/case/CaseToc";
import { JsonLd } from "@/components/seo/JsonLd";
import { CasePageFallback } from "@/components/case/CasePageFallback";
import { MdxContent } from "@/components/case/MdxContent";
import { ProjectLogo } from "@/components/art/ProjectLogo";
import { Reveal } from "@/components/fx/Reveal";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    casesFor(locale).map(({ slug }) => ({ locale, slug })),
  );
}

async function load(params: PageProps<"/[locale]/casos/[slug]">["params"]) {
  const { slug } = await params;
  const locale = await getLocale();
  return { locale, item: findCase(locale, slug) };
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/casos/[slug]">): Promise<Metadata> {
  const { locale, item } = await load(params);
  if (!item) return {};
  const t = await getTranslations("header");
  return {
    title: `${t("name")} · ${item.title}`,
    description: item.summary,
    alternates: alternates(locale, `/casos/${item.slug}`),
  };
}

export default function CasePage({
  params,
}: PageProps<"/[locale]/casos/[slug]">) {
  return (
    <Suspense fallback={<CasePageFallback />}>
      <CasePageContent params={params} />
    </Suspense>
  );
}

type CaseRouteParams = PageProps<"/[locale]/casos/[slug]">["params"];

async function CasePageContent({ params }: { params: CaseRouteParams }) {
  const { locale, item } = await load(params);
  if (!item) notFound();
  const t = await getTranslations("case");
  const p = await getTranslations("projects");
  const next = nextCase(locale, item.slug);
  const links = [
    { href: item.links.repo, label: t("repo") },
    { href: item.links.demo, label: t("demo") },
  ].filter((l) => l.href);

  return (
    <article className="case-page pt-12 pb-10 lg:pt-20 lg:pb-12">
      <JsonLd data={caseJsonLd(locale, item)} />
      <Container className="flex flex-col gap-8">
        <nav aria-label={t("breadcrumb")}>
          <ol className="flex gap-2 text-small text-fg-3">
            <li>
              <Link
                href="/proyectos"
                className="transition-colors duration-160 hover:text-fg"
              >
                {p("title")}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-fg-2">
              {item.title}
            </li>
          </ol>
        </nav>
        <Label>
          {item.year} · {item.role}
        </Label>
        <Reveal>
          <header className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div>
              <div className="flex items-center gap-4 sm:gap-6">
                <ProjectLogo
                  slug={item.slug}
                  className="size-14 text-fg-2 sm:size-18 lg:size-22"
                />
                <h1 className="font-serif text-section text-fg">
                  {item.title}
                  <span className="text-accent">.</span>
                </h1>
              </div>
              {item.fullName && (
                <p className="mt-4 font-serif text-lead text-fg-2">
                  {item.fullName}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-6">
              <p className="font-serif text-prose text-fg-2">{item.summary}</p>
              {links.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-small">
                  {links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-1.5 text-fg/80 transition-colors duration-160 hover:text-fg"
                    >
                      {l.label}
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-160 ease-brand group-hover:translate-x-0.75 group-hover:-translate-y-0.75 group-hover:text-accent"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              )}
              {item.stack.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {item.stack.map((s) => (
                    <li key={s}>
                      <Tag>{s}</Tag>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </header>
        </Reveal>
      </Container>

      <Container className="mt-16 grid gap-12 border-t border-line pt-12 lg:mt-24 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <CaseToc items={item.toc} label={t("toc")} />
        </aside>
        <div className="max-w-[68ch] font-serif text-prose text-fg-2">
          <MdxContent code={item.body} />
        </div>
      </Container>

      <Container className="mt-16 flex flex-col justify-center gap-6 border-y border-line py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex min-h-11.5 items-center font-serif text-h3 text-fg">
          {t("contact")}{" "}
          <Link
            href="/#contact"
            className="whitespace-nowrap underline decoration-line-2 underline-offset-8 hover:decoration-accent"
          >
            {t("contactCta")}
          </Link>
        </p>
        {next && (
          <Link
            href={`/casos/${next.slug}`}
            className={buttonClasses(
              "primary",
              "md",
              "w-full shrink-0 sm:w-auto",
            )}
          >
            {t("next")}: {next.title} <ButtonArrow />
          </Link>
        )}
      </Container>
    </article>
  );
}
