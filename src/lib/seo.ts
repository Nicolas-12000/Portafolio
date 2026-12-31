import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { profile } from "@site/content/profile";
import { localePath } from "@/lib/locale-path";

const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** URL pública del sitio: NEXT_PUBLIC_SITE_URL si existe; si no, el dominio de producción que Vercel define solo (sin protocolo). */
export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelProd ? `https://${vercelProd}` : "http://localhost:3000"),
);

// Un sitemap o canonical con localhost saca el sitio de Google: mejor que falle el despliegue.
if (
  process.env.VERCEL_ENV === "production" &&
  SITE_URL.hostname === "localhost"
) {
  throw new Error(
    "SITE_URL apunta a localhost en producción: define NEXT_PUBLIC_SITE_URL en Vercel.",
  );
}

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

// Open Graph pide idioma_PAÍS (ogp.me/#optional).
const OG_LOCALE: Record<Locale, string> = { es: "es_CO", en: "en_US" };

/** Metadatos de una página. Next reemplaza `openGraph` y `twitter` enteros en cada segmento, así que van completos aquí. */
export function pageMetadata(args: {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  /** Ruta de su opengraph-image y qué se ve en ella: el `alt` del archivo no puede cambiar por idioma o caso. */
  image?: { url: string; alt: string };
}): Metadata {
  const { locale, title, description, path = "", type = "website" } = args;
  // Ni siquiera `images: undefined`: la clave presente anula el opengraph-image del archivo.
  const images = args.image && {
    images: [{ ...args.image, width: 1200, height: 630 }],
  };
  return {
    title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type,
      siteName: FULL_NAME,
      title,
      description,
      url: localePath(locale, path),
      locale: OG_LOCALE[locale],
      ...images,
    },
    twitter: { card: "summary_large_image", title, description, ...images },
  };
}

/** Nombre completo: lo que distingue a "Nicolás García" en una búsqueda por nombre. */
export const FULL_NAME = `${profile.givenName} ${profile.additionalName} ${profile.familyName}`;

/** Nombre sin el segundo nombre: cabe en los títulos y conserva los dos apellidos. */
export const TITLE_NAME = `${profile.givenName} ${profile.familyName}`;
