import { cases as allCases, type Case } from "@content";
import type { Locale } from "@/i18n/routing";

export type { Case };

export const MAX_FEATURED = 7;

const byOrder = (a: Case, b: Case) => a.order - b.order;

/** Casos de un idioma, en orden de carrusel. */
export function casesFor(
  locale: Locale,
  source: readonly Case[] = allCases,
): Case[] {
  return source.filter((c) => c.locale === locale).sort(byOrder);
}

/** Casos de la portada: `featured`, por `order`, máximo MAX_FEATURED. */
export function featuredCases(
  locale: Locale,
  source: readonly Case[] = allCases,
): Case[] {
  return casesFor(locale, source)
    .filter((c) => c.featured)
    .slice(0, MAX_FEATURED);
}

export function findCase(
  locale: Locale,
  slug: string,
  source: readonly Case[] = allCases,
): Case | undefined {
  return source.find((c) => c.locale === locale && c.slug === slug);
}

/** Caso a `step` posiciones en el orden del carrusel, circular (1 = siguiente, -1 = anterior). */
function caseAt(
  locale: Locale,
  slug: string,
  step: number,
  source: readonly Case[],
): Case | undefined {
  const list = casesFor(locale, source);
  if (list.length < 2) return undefined;
  const i = list.findIndex((c) => c.slug === slug);
  return i === -1 ? undefined : list[(i + step + list.length) % list.length];
}

export const nextCase = (
  locale: Locale,
  slug: string,
  source: readonly Case[] = allCases,
) => caseAt(locale, slug, 1, source);

export const prevCase = (
  locale: Locale,
  slug: string,
  source: readonly Case[] = allCases,
) => caseAt(locale, slug, -1, source);
