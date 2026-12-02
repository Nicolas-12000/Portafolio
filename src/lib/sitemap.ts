import { routing } from "@/i18n/routing";
import type { Case } from "@/lib/content";
import { localePath } from "@/lib/locale-path";
import { SITE_URL } from "@/lib/seo";

/** Rutas sin prefijo de idioma que existen en todos los idiomas. */
export function sitePaths(cases: readonly Case[]): string[] {
  const slugs = [...new Set(cases.map((c) => c.slug))];
  return ["", "/proyectos", ...slugs.map((s) => `/casos/${s}`)];
}

/** Una entrada por idioma y ruta, con `hreflang` hacia sus hermanas. */
export function sitemapEntries(cases: readonly Case[]) {
  const url = (locale: (typeof routing.locales)[number], path: string) =>
    new URL(localePath(locale, path), SITE_URL).toString();
  return sitePaths(cases).flatMap((path) =>
    routing.locales.map((locale) => ({
      url: url(locale, path),
      alternates: {
        // Igual que el hreflang del HTML (`alternates` en seo.ts).
        languages: {
          ...Object.fromEntries(routing.locales.map((l) => [l, url(l, path)])),
          "x-default": url(routing.defaultLocale, path),
        },
      },
    })),
  );
}
