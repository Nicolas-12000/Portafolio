import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "link";
type Size = "md" | "sm";

const base =
  "group box-border inline-flex items-center justify-center gap-2 font-sans font-medium leading-none whitespace-nowrap no-underline transition-colors duration-300 ease-brand";

const variants: Record<Variant, string> = {
  primary: "bg-fg text-bg font-semibold",
  secondary: "border border-line-2 text-fg hover:bg-surface",
  link: "font-normal text-fg/80 hover:text-fg",
};

const sizes: Record<Variant, Record<Size, string>> = {
  primary: {
    md: "h-[46px] px-[22px] py-0 rounded-md text-ui",
    sm: "h-10 px-4 py-0 rounded-sm text-small",
  },
  secondary: {
    md: "h-[46px] px-[22px] py-0 rounded-md text-ui",
    sm: "h-10 px-4 py-0 rounded-sm text-small",
  },
  link: { md: "min-h-11 py-0 text-ui", sm: "min-h-11 py-0 text-small" },
};

/** Clases de botón reutilizables por <button>, <a> o <Link> (DESIGN.md §5.3). */
export function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[variant][size], className);
}

/** Flecha carmín que se desplaza 3 px en hover del grupo (`back`: hacia la izquierda). */
export function ButtonArrow({ back = false }: { back?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`text-accent transition-transform duration-[160ms] ease-brand ${back ? "group-hover:-translate-x-[3px]" : "group-hover:translate-x-[3px]"}`}
    >
      {back ? "←" : "→"}
    </span>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  arrow,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {children}
      {arrow && <ButtonArrow />}
    </button>
  );
}
