import { routing, type Locale } from "@/i18n/routing";

/**
 * Ruta pública con prefijo de idioma solo fuera del locale por defecto
 * (`localePrefix: "as-needed"` en next-intl).
 */
export function localePath(locale: Locale, path = ""): string {
  const segment = path.startsWith("/") ? path : path ? `/${path}` : "";
  if (locale === routing.defaultLocale) return segment || "/";
  return `/${locale}${segment}`;
}
