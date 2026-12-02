"use client";

import { Command } from "cmdk";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { applyTheme, currentTheme } from "@/lib/theme";

export type PaletteData = {
  cases: { slug: string; title: string }[];
  email: string;
  cv: string;
  github: string;
  linkedin: string;
};

const sections = ["cases", "method", "about"] as const;

const item =
  "flex h-10 cursor-pointer items-center gap-3 border-l-2 border-transparent px-4 text-ui text-fg-2 data-[selected=true]:border-accent data-[selected=true]:bg-surface-2 data-[selected=true]:text-fg";
const group =
  "[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pt-4 [&_[cmdk-group-heading]]:pb-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-label [&_[cmdk-group-heading]]:tracking-[0.06em] [&_[cmdk-group-heading]]:text-fg-3 [&_[cmdk-group-heading]]:uppercase";

/** Paleta ⌘K · DESIGN.md §5.9. Se carga solo al abrirla. */
export default function CommandPalette({
  data,
  open,
  onOpenChange,
}: {
  data: PaletteData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useTranslations("palette");
  const nav = useTranslations("header.nav");
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const other =
    routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;

  const run = (fn: () => void) => () => {
    onOpenChange(false);
    fn();
  };
  const go = (href: string) => run(() => router.push(href));
  const openExternal = (href: string) =>
    run(() => window.open(href, "_blank", "noopener"));

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label={t("label")}
      loop
      overlayClassName="fixed inset-0 z-50 bg-bg/60 backdrop-blur-[4px]"
      contentClassName="palette fixed top-[12vh] left-1/2 z-50 w-[calc(100%-32px)] max-w-[560px] -translate-x-1/2 overflow-hidden rounded-lg border border-line-2 bg-surface shadow-modal"
    >
      <Command.Input
        placeholder={t("placeholder")}
        className="h-14 w-full border-b border-line bg-transparent px-4 text-ui text-fg outline-none! placeholder:text-fg-3"
      />
      <Command.List className="max-h-[min(420px,60vh)] overflow-y-auto pb-2">
        <Command.Empty className="px-4 py-6 text-small text-fg-3">
          {t("empty")}
        </Command.Empty>

        <Command.Group heading={t("cases")} className={group}>
          {data.cases.map((c) => (
            <Command.Item
              key={c.slug}
              className={item}
              onSelect={go(`/casos/${c.slug}`)}
            >
              {c.title}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading={t("sections")} className={group}>
          <Command.Item className={item} onSelect={go("/")}>
            {t("home")}
          </Command.Item>
          {sections.map((s) => (
            <Command.Item key={s} className={item} onSelect={go(`/#${s}`)}>
              {nav(s)}
            </Command.Item>
          ))}
          <Command.Item className={item} onSelect={go("/proyectos")}>
            {t("projects")}
          </Command.Item>
        </Command.Group>

        <Command.Group heading={t("actions")} className={group}>
          {data.email && (
            <Command.Item
              className={item}
              onSelect={run(() =>
                // Igual que CopyButton: si el portapapeles falla, abre el correo.
                navigator.clipboard
                  .writeText(data.email)
                  .catch(() => (location.href = `mailto:${data.email}`)),
              )}
            >
              {t("copyEmail")}
            </Command.Item>
          )}
          <Command.Item
            className={item}
            onSelect={run(() => window.open(data.cv, "_blank"))}
          >
            {t("downloadCv")}
          </Command.Item>
          {data.github && (
            <Command.Item className={item} onSelect={openExternal(data.github)}>
              {t("github")} ↗
            </Command.Item>
          )}
          {data.linkedin && (
            <Command.Item
              className={item}
              onSelect={openExternal(data.linkedin)}
            >
              {t("linkedin")} ↗
            </Command.Item>
          )}
        </Command.Group>

        <Command.Group heading={t("preferences")} className={group}>
          <Command.Item
            className={item}
            keywords={["theme", "tema", "dark", "light", "t"]}
            onSelect={run(() =>
              applyTheme(currentTheme() === "dark" ? "light" : "dark"),
            )}
          >
            {t("theme")}
          </Command.Item>
          <Command.Item
            className={item}
            keywords={["idioma", "language", other]}
            onSelect={run(() => router.replace(pathname, { locale: other }))}
          >
            {t("language")}
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
