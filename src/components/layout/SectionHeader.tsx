import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";

type Props = {
  id: string;
  label: string;
  title: ReactNode;
  lead: ReactNode;
  controls?: ReactNode;
  as?: "h1" | "h2";
  /** `start` alinea el bloque de la derecha con el tope del título; útil si es más alto que él. */
  align?: "center" | "start";
};

/** Patrón obligatorio de encabezado: título a la izquierda, lead a la derecha (DESIGN.md §5.2). */
export function SectionHeader({
  id,
  label,
  title,
  lead,
  controls,
  as: H = "h2",
  align = "center",
}: Props) {
  return (
    <header className="flex flex-col gap-6">
      <Label>{label}</Label>
      {/* El lead se centra contra el título (no contra etiqueta + título). */}
      <div
        className={cn(
          "grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16",
          align === "start" ? "lg:items-start" : "lg:items-center",
        )}
      >
        <H
          id={id}
          className="font-serif text-section font-normal text-balance text-fg"
        >
          {title}
          <span className="text-accent">.</span>
        </H>
        <div className="flex flex-col gap-6">
          <p className="max-w-[44ch] font-serif text-lead text-pretty text-fg-2">
            {lead}
          </p>
          {controls}
        </div>
      </div>
    </header>
  );
}
