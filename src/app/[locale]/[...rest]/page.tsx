import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { FULL_NAME } from "@/lib/seo";

// Sin esto el 404 hereda el título de la portada; noindex por si la respuesta sale con 200 (streaming).
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return { title: `${t("title")} · ${FULL_NAME}`, robots: { index: false } };
}

// Solo da 404: sin esto, la validación de navegación instantánea (dev) trata el `notFound()` como error.
export const instant = false;

// Cualquier ruta desconocida dentro de un idioma muestra el 404 traducido.
export default function CatchAll() {
  notFound();
}
