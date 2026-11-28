"use client";

import { forwardRef, type ComponentProps, type MouseEventHandler } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import type { HomeSectionId } from "@/lib/home-sections";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  section: HomeSectionId;
};

/** Ancla en la home: scroll suave + hash; en otras rutas navega a `/#sección`. */
export const HomeSectionLink = forwardRef<HTMLAnchorElement, Props>(
  function HomeSectionLink({ section, onClick, ...props }, ref) {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const href = section === "hero" ? "/" : `/#${section}`;

    const handleClick: MouseEventHandler<HTMLAnchorElement> = (e) => {
      onClick?.(e);
      if (e.defaultPrevented || !isHome) return;

      e.preventDefault();
      const el = document.getElementById(section);
      if (!el) return;

      el.scrollIntoView({ behavior: "smooth", block: "start" });

      const next =
        section === "hero"
          ? `${window.location.pathname}${window.location.search}`
          : `${window.location.pathname}${window.location.search}#${section}`;
      window.history.pushState(null, "", next);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    };

    return <Link ref={ref} href={href} onClick={handleClick} {...props} />;
  },
);
