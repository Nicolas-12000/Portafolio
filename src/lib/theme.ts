// Fuente única de la lógica de tema: el script anti-parpadeo y el interruptor la comparten.
export const THEME_KEY = "theme";
export type Theme = "light" | "dark";

/** Se ejecuta en <head> antes del primer pintado (ver docs de Next: preventing-flash-before-hydration). */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}})()`;

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}

export function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}
