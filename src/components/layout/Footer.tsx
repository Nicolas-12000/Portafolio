import { Suspense } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "@site/content/profile";
import { Logo } from "@/components/brand/Logo";
import { HomeSectionLink } from "@/components/home/HomeSectionLink";
import { casesFor } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/ui/icons";
import { Container } from "./Container";
import { CopyButton } from "./CopyButton";
import { FooterLead } from "./FooterLead";
import { GiantName } from "./GiantName";

const circle =
  "group relative inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-line text-fg-2 transition-colors duration-160 hover:border-accent hover:text-fg";
// Etiqueta flotante: solo en escritorio (en táctil no hay hover).
const tip =
  "pointer-events-none absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 rounded-sm border border-line bg-surface px-2.5 py-1 font-mono text-label whitespace-nowrap text-fg-2 opacity-0 transition-opacity duration-160 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block";

export async function Footer() {
  const t = await getTranslations("footer");
  const { email, links } = profile;
  const caseTitles = Object.fromEntries(
    casesFor((await getLocale()) as Locale).map((c) => [c.slug, c.title]),
  );
  const social = [
    { key: "linkedin", href: links.linkedin, Icon: LinkedinIcon },
    { key: "github", href: links.github, Icon: GithubIcon },
  ] as const;

  const toTop = "transition-opacity duration-160 hover:opacity-70";
  const brand = <Logo title={profile.name} className="h-10 w-auto text-fg" />;

  const socialLinks = social.map(({ key, href, Icon }) => (
    <a
      key={key}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(key)}
      className={circle}
    >
      <Icon size={24} />
      <span aria-hidden="true" className={tip}>
        {t(key)} ↗
      </span>
    </a>
  ));

  return (
    <footer
      id="contact"
      className="mt-16 overflow-hidden border-t border-line pt-18 lg:mt-28"
    >
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <Suspense
          fallback={
            <p className="max-w-[32ch] font-serif text-closing text-fg">
              {t("question")} {t("cta")}
              <span className="text-accent">.</span>
            </p>
          }
        >
          <FooterLead caseTitles={caseTitles} />
        </Suspense>
        {/* Móvil y tablet: correo como botón y redes como íconos al lado. */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={`mailto:${email}`}
            className={buttonClasses("secondary", "md", "flex-1")}
          >
            {t("write")}
            <ButtonArrow />
          </a>
          {socialLinks}
        </div>
        {/* Escritorio: íconos en fila y el logo como firma al final. */}
        <div className="hidden items-center gap-3.5 lg:flex">
          <CopyButton
            value={email}
            fallback={`mailto:${email}`}
            label={t("copyEmail")}
            done={t("copied")}
            icon={<MailIcon size={24} />}
            className={circle}
          >
            <span aria-hidden="true" className={tip}>
              {email}
            </span>
          </CopyButton>
          {socialLinks}
          <span aria-hidden="true" className="mx-2.5 h-10 w-px bg-line" />
          {/* HomeSectionLink lee la ruta: va en Suspense; sin JS queda un enlace normal al inicio. */}
          <Suspense
            fallback={
              <Link href="/" aria-label={t("toTop")} className={toTop}>
                {brand}
              </Link>
            }
          >
            <HomeSectionLink
              section="hero"
              aria-label={t("toTop")}
              className={toTop}
            >
              {brand}
            </HomeSectionLink>
          </Suspense>
        </div>
      </Container>
      {/* Marca recortada por el overflow del pie: el desplazamiento deja ver solo la mitad superior. */}
      <Container aria-hidden="true" className="lg:hidden">
        <Logo className="h-auto w-full max-w-sm translate-y-3/7 text-surface" />
      </Container>
      <Container className="mt-12 hidden lg:block">
        <GiantName text={profile.shortName} />
      </Container>
    </footer>
  );
}
