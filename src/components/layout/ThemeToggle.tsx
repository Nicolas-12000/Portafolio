"use client";

import { useTranslations } from "next-intl";
import { IconButton } from "@/components/ui/IconButton";
import { MoonIcon, SunIcon } from "@/components/ui/icons";
import { applyTheme, currentTheme } from "@/lib/theme";

const iconSwap =
  "absolute inset-0 m-auto transition-[opacity,transform] duration-160 ease-brand motion-reduce:transition-none";

// El ícono activo lo decide CSS (.dark), sin estado de React, para evitar desajuste de hidratación.
export function ThemeToggle() {
  const t = useTranslations("theme");
  return (
    <IconButton
      aria-label={t("toggle")}
      className="group transition-[colors,transform] duration-160 ease-brand active:scale-[0.96]"
      onClick={() => applyTheme(currentTheme() === "dark" ? "light" : "dark")}
    >
      <span
        aria-hidden="true"
        className="relative inline-flex size-4 transition-transform duration-160 ease-brand group-hover:scale-[1.08]"
      >
        <SunIcon
          className={`${iconSwap} scale-[0.85] rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100`}
        />
        <MoonIcon
          className={`${iconSwap} scale-100 rotate-0 opacity-100 dark:scale-[0.85] dark:-rotate-90 dark:opacity-0`}
        />
      </span>
    </IconButton>
  );
}
