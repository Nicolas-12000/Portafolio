"use client";

import { useTranslations } from "next-intl";
import { IconButton } from "@/components/ui/IconButton";
import { MoonIcon, SunIcon } from "@/components/ui/icons";
import { applyTheme, currentTheme } from "@/lib/theme";

// El ícono visible lo decide CSS (clase .dark), así no hay desajuste de hidratación.
export function ThemeToggle() {
  const t = useTranslations("theme");
  return (
    <IconButton
      aria-label={t("toggle")}
      onClick={() => applyTheme(currentTheme() === "dark" ? "light" : "dark")}
    >
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </IconButton>
  );
}
