"use client";

import { themeScript } from "@/lib/theme";

/**
 * Script anti-parpadeo del tema: corre solo en la carga inicial (HTML del servidor).
 * Debe ser Client Component: un Server Component siempre vería `window` indefinido y React
 * avisaría al volver a renderizar el script en el cliente, donde se marca `text/plain`
 * (patrón de la guía de Next: preventing-flash-before-hydration).
 */
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeScript }}
    />
  );
}
