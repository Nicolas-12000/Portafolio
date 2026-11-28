"use client";

import type { ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";

/** Fuerza desmontar la página anterior en navegación del cliente (evita solapes con PPR). */
export function MainContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <div key={pathname}>{children}</div>;
}
