// Fuente única de la lógica de tema: el script anti-parpadeo y el interruptor la comparten.
export const THEME_KEY = "theme";
export type Theme = "light" | "dark";

/** Se ejecuta en <head> antes del primer pintado (ver docs de Next: preventing-flash-before-hydration). */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}})()`;

/** Elección guardada o, si no hay, la del sistema. */
export function preferredTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Solo pinta; no guarda (la primera visita sigue al sistema). */
export function paintTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function applyTheme(theme: Theme) {
  paintTheme(theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}

export function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}
