"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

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
      className={cn(
        "group inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-line font-mono text-[12px] tracking-[0.06em] text-fg/80 transition-[colors,transform] duration-160 ease-brand hover:bg-surface hover:text-fg active:scale-[0.96]",
      )}
    >
      <span aria-hidden="true" className="h-4 w-7 overflow-hidden">
        <span className="flex flex-col items-center transition-transform duration-160 ease-brand group-hover:-translate-y-1/2">
          <span className="flex h-4 w-full items-center justify-center">
            {t("label")}
          </span>
          <span className="flex h-4 w-full items-center justify-center text-[11px] text-accent">
            ↔
          </span>
        </span>
      </span>
    </Link>
  );
}
