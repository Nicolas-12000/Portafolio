import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Button, ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";
import { Kbd } from "@/components/ui/Kbd";
import { Label } from "@/components/ui/Label";
import { Skeleton } from "@/components/ui/Skeleton";
import { Tag } from "@/components/ui/Tag";

// Catálogo del sistema de diseño. Solo en desarrollo; textos de muestra a propósito.
const colors = [
  "bg",
  "surface",
  "surface-2",
  "line",
  "line-2",
  "fg",
  "fg-2",
  "fg-3",
  "accent",
  "accent-soft",
  "deep",
  "paper",
  "calm",
  "calm-ink",
  "ok",
  "ghost",
] as const;

const swatch: Record<(typeof colors)[number], string> = {
  bg: "bg-bg",
  surface: "bg-surface",
  "surface-2": "bg-surface-2",
  line: "bg-line",
  "line-2": "bg-line-2",
  fg: "bg-fg",
  "fg-2": "bg-fg-2",
  "fg-3": "bg-fg-3",
  accent: "bg-accent",
  "accent-soft": "bg-accent-soft",
  deep: "bg-deep",
  paper: "bg-paper",
  calm: "bg-calm",
  "calm-ink": "bg-calm-ink",
  ok: "bg-ok",
  ghost: "bg-ghost",
};

export default function DevUi() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <Container className="flex flex-col gap-28 py-28">
      <SectionHeader
        id="dev-ui"
        as="h1"
        label="Sistema de diseño"
        title="Componentes"
        lead="Todo lo que define DESIGN.md, en ambos temas. Cambia el tema arriba a la derecha."
        controls={
          <div className="flex gap-2">
            <IconButton aria-label="Anterior">
              <ArrowLeftIcon />
            </IconButton>
            <IconButton aria-label="Siguiente">
              <ArrowRightIcon />
            </IconButton>
          </div>
        }
      />

      <section className="flex flex-col gap-6">
        <Label>Color</Label>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {colors.map((c) => (
            <li key={c} className="flex flex-col gap-2">
              <span
                className={`h-16 rounded-lg border border-line ${swatch[c]}`}
              />
              <code className="font-mono text-code text-fg-3">--{c}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6">
        <Label>Tipografía</Label>
        <p className="font-serif text-display">
          Software que se mantiene en pie, <em>incluso en su peor día.</em>
        </p>
        <p className="font-serif text-h3">Subtítulo h3-serif</p>
        <p className="font-serif text-lead text-fg-2">
          Texto lead a la derecha de los títulos.
        </p>
        <p className="max-w-[68ch] font-serif text-prose text-fg-2">
          Prosa larga para casos de estudio. Construí un sistema donde la IA
          sugiere y las reglas deciden, con datos auditados en cada paso.
        </p>
        <p className="text-body text-fg-2">
          Body en Instrument Sans para interfaz y bajadas.
        </p>
        <p className="text-small text-fg-3">
          Small para pies de tarjeta y navegación.
        </p>
        <p className="font-mono text-code">
          const decide = (rules) =&gt; rules.every(Boolean)
        </p>
        <p className="font-serif text-giant font-medium text-ghost">
          Nicolás<span className="text-accent">.</span>
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <Label>Botones, chips y atajos</Label>
        <div className="flex flex-wrap items-center gap-4">
          <Button arrow>Ver los casos</Button>
          <Button variant="secondary">Conóceme</Button>
          <a href="#dev-ui" className={buttonClasses("link")}>
            Lee el caso <ButtonArrow />
          </a>
          <Tag>TypeScript</Tag>
          <Tag>PostgreSQL</Tag>
          <Kbd>⌘K</Kbd>
        </div>
        <Label muted>Límite</Label>
      </section>

      <section className="flex flex-col gap-6">
        <Label>Skeleton</Label>
        <div className="flex max-w-[560px] flex-col gap-2">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-10" />
          ))}
        </div>
      </section>
    </Container>
  );
}
