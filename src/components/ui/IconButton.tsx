import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Props = ComponentProps<"button"> & { "aria-label": string };

/** Botón cuadrado de solo ícono; aria-label obligatorio (DESIGN.md §5.3). */
export function IconButton({ className, type = "button", ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-md border border-line p-0 leading-none text-fg transition-colors duration-300 ease-brand hover:bg-surface disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}
