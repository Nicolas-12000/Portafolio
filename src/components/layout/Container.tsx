import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Contenedor de página: 1920 px máx. con gutter fluido (DESIGN.md §4). */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-page gutter", className)}
      {...props}
    />
  );
}
