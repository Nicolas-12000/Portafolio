import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "@site/content/profile";
import { buttonClasses } from "@/components/ui/Button";
import { casesFor } from "@/lib/content";
import { CommandTrigger } from "./CommandTrigger";
import { Container } from "./Container";
import { HeaderBrand } from "./HeaderBrand";
import { HeaderMainNav } from "./HeaderMainNav";
import { HeaderRoot, HeaderScrollSpyProvider } from "./HeaderScrollSpy";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeToggle } from "./ThemeToggle";

export async function Header() {
  const t = await getTranslations("header");
  const locale = await getLocale();
  const palette = {
    cases: casesFor(locale).map(({ slug, title }) => ({ slug, title })),
    email: profile.email,
    cv: profile.cv[locale],
    github: profile.links.github,
    linkedin: profile.links.linkedin,
  };

  return (
    <HeaderScrollSpyProvider>
      <HeaderRoot>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-surface focus:px-4 focus:py-2"
        >
          {t("skip")}
        </a>
        <Container className="flex h-17 items-center justify-between gap-6">
          <HeaderBrand name={t("name")} />

          <div className="flex items-center gap-1 sm:gap-2">
            <HeaderMainNav
              ariaLabel={t("mainNav")}
              labels={{
                cases: t("nav.cases"),
                method: t("nav.method"),
                about: t("nav.about"),
              }}
            />
            <CommandTrigger data={palette} />
            <ThemeToggle />
            <LocaleSwitch />
            <a
              href={profile.cv[locale]}
              download
              className={buttonClasses(
                "secondary",
                "sm",
                "hidden sm:inline-flex",
              )}
            >
              {t("cv")}
            </a>
          </div>
        </Container>
      </HeaderRoot>
    </HeaderScrollSpyProvider>
  );
}
