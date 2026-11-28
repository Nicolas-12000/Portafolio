"use client";

import type { MouseEventHandler } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useHeaderTarget } from "./HeaderScrollSpy";

type Props = { name: string };

export function HeaderBrand({ name }: Props) {
  const targetRef = useHeaderTarget("hero");
  const pathname = usePathname();
  const isHome = pathname === "/";

  const goHome: MouseEventHandler<HTMLAnchorElement> = (e) => {
    if (!isHome) return;
    e.preventDefault();
    const hero = document.getElementById("hero");
    hero?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.pushState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  return (
    <Link
      ref={targetRef}
      href="/"
      onClick={goHome}
      className="font-serif text-[19px] font-medium text-fg"
    >
      {name}
      <span className="text-accent">.</span>
    </Link>
  );
}
