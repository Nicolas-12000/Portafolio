"use client";

import { buttonClasses } from "@/components/ui/Button";
import type { PaletteData } from "./CommandPalette";
import { CommandTrigger } from "./CommandTrigger";
import { Container } from "./Container";
import { HeaderBrand } from "./HeaderBrand";
import { HeaderMainNav } from "./HeaderMainNav";
import { HeaderRoot, HeaderScrollSpyProvider } from "./HeaderScrollSpy";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeToggle } from "./ThemeToggle";

export type HeaderChromeProps = {
  skip: string;
  name: string;
  mainNav: string;
  nav: { cases: string; method: string; about: string };
  palette: PaletteData;
  cvHref: string;
  cvLabel: string;
};

/** Cascara del header solo en cliente; evita hijos RSC dentro del scroll-spy. */
export function HeaderChrome({
  skip,
  name,
  mainNav,
  nav,
  palette,
  cvHref,
  cvLabel,
}: HeaderChromeProps) {
  return (
    <HeaderScrollSpyProvider>
      <HeaderRoot>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-surface focus:px-4 focus:py-2"
        >
          {skip}
        </a>
        <Container className="flex h-17 items-center justify-between gap-6">
          <HeaderBrand name={name} />
          <div className="flex items-center gap-1 sm:gap-2">
            <HeaderMainNav ariaLabel={mainNav} labels={nav} />
            <CommandTrigger data={palette} />
            <ThemeToggle />
            <LocaleSwitch />
            <a
              href={cvHref}
              download
              className={buttonClasses(
                "secondary",
                "sm",
                "hidden sm:inline-flex",
              )}
            >
              {cvLabel}
            </a>
          </div>
        </Container>
      </HeaderRoot>
    </HeaderScrollSpyProvider>
  );
}
