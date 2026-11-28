"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Kbd } from "@/components/ui/Kbd";
import { MenuIcon } from "@/components/ui/icons";
import { Skeleton } from "@/components/ui/Skeleton";
import type { PaletteData } from "./CommandPalette";

// La paleta (y cmdk) solo se descarga la primera vez que se abre.
const CommandPalette = dynamic(() => import("./CommandPalette"), {
  ssr: false,
  loading: () => (
    <div className="fixed top-[12vh] left-1/2 z-50 flex w-[calc(100%-32px)] max-w-[560px] -translate-x-1/2 flex-col gap-2 rounded-lg border border-line-2 bg-surface p-3 shadow-modal">
      {[0, 1, 2, 3].map((i) => (
        <Skeleton key={i} className="h-10" />
      ))}
    </div>
  ),
});

export function CommandTrigger({ data }: { data: PaletteData }) {
  const t = useTranslations("header");
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const show = () => {
    setLoaded(true);
    setOpen(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setLoaded(true);
        setOpen((o) => !o);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        className="hidden h-10 items-center gap-2 rounded-md border border-line px-3 text-small text-fg-2 transition-colors hover:bg-surface sm:inline-flex"
      >
        {t("goTo")} <Kbd>⌘K</Kbd>
      </button>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label={t("menu")}
        className="inline-flex size-11 items-center justify-center rounded-md border border-line text-fg sm:hidden"
      >
        <MenuIcon />
      </button>
      {loaded && (
        <CommandPalette data={data} open={open} onOpenChange={setOpen} />
      )}
    </>
  );
}
