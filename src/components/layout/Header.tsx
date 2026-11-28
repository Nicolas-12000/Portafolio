import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "@site/content/profile";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { Kbd } from "@/components/ui/Kbd";
import { ReadingProgress } from "@/components/fx/ReadingProgress";
import { Container } from "./Container";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeToggle } from "./ThemeToggle";

const sections = ["cases", "method", "about"] as const;

export async function Header() {
  const t = await getTranslations("header");
  const locale = await getLocale();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-[10px]">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-surface focus:px-4 focus:py-2"
      >
        {t("skip")}
      </a>
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <Link href="/" className="font-serif text-[19px] font-medium text-fg">
          {t("name")}
          <span className="text-accent">.</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label={t("mainNav")} className="hidden lg:block">
            <ul className="flex items-center gap-6 pr-4">
              {sections.map((s) => (
                <li key={s}>
                  <Link
                    href={`/#${s}`}
                    className="text-small text-fg/80 transition-opacity hover:text-fg"
                  >
                    {t(`nav.${s}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* La paleta ⌘K se conecta en la fase de funcionalidades. */}
          <button
            type="button"
            className="hidden h-10 items-center gap-2 rounded-md border border-line px-3 text-small text-fg-2 transition-colors hover:bg-surface sm:inline-flex"
          >
            {t("goTo")} <Kbd>⌘K</Kbd>
          </button>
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
      <ReadingProgress />
    </header>
  );
}
