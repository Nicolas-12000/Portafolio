"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** Cambia al otro idioma conservando la ruta actual. */
export function LocaleSwitch() {
  const t = useTranslations("locale");
  const locale = useLocale();
  const pathname = usePathname();
  const other =
    routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;

  return (
    <Link
      href={pathname}
      locale={other}
      aria-label={t("switch")}
      hrefLang={other}
      className="inline-flex size-11 items-center justify-center font-mono text-[12px] text-fg/80 transition-colors hover:text-fg"
    >
      {t("label")}
    </Link>
  );
}
