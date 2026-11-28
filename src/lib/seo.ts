import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { localePath } from "@/lib/locale-path";

/** URL pública del sitio; en Vercel se define NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
);

/** canonical + hreflang de una ruta sin prefijo de idioma (ej. "/casos/pilo"). */
export function alternates(locale: Locale, path = ""): Metadata["alternates"] {
  const href = (l: Locale) => localePath(l, path);
  return {
    canonical: href(locale),
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, href(l)])),
      "x-default": href(routing.defaultLocale),
    },
  };
}
