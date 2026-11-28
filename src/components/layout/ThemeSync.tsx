"use client";

import { useLayoutEffect } from "react";
import { paintTheme, preferredTheme } from "@/lib/theme";

// Cambiar de idioma vuelve a renderizar <html> con la clase del servidor y borra `dark`;
// al montarse tras cada navegación, reaplica la elección antes del pintado.
export function ThemeSync() {
  useLayoutEffect(() => paintTheme(preferredTheme()), []);
  return null;
}
