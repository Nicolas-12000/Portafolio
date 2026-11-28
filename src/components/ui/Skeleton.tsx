import { cn } from "@/lib/cn";

/** Bloque de espera; radio y tamaño los da quien lo usa (DESIGN.md §8). */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("skeleton rounded-md", className)} />
  );
}
