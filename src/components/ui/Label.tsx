import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Etiqueta mono con guion: carmín para secciones, apagado para límites (DESIGN.md §5.2). */
export function Label({
  children,
  muted,
  className,
}: {
  children: ReactNode;
  muted?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-label font-medium text-fg-3 uppercase",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-0.5 w-[18px]", muted ? "bg-fg-3" : "bg-accent")}
      />
      {children}
    </p>
  );
}
