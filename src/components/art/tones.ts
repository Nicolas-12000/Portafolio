import type { Case } from "@/lib/content";

type Tone = Case["tone"];

// Tonos de tarjeta · DESIGN.md §5.5. `ink` es el trazo del arte, `title` el texto encima. `--mark` es el elemento destacado: carmín, o blanco si el fondo ya tiene color.
export const tones: Record<Tone, { bg: string; ink: string; title: string }> = {
  vino: {
    bg: "bg-deep",
    ink: "text-white/60 [--mark:white]",
    title: "text-white",
  },
  papel: {
    bg: "bg-paper",
    ink: "text-[#6A4F54] [--mark:var(--accent)]",
    title: "text-[#2A1418]",
  },
  calma: {
    bg: "bg-calm",
    ink: "text-calm-ink [--mark:white]",
    title: "text-white",
  },
  neutro: {
    bg: "bg-surface",
    ink: "text-fg-3 [--mark:var(--accent)]",
    title: "text-fg",
  },
  rojo: {
    bg: "bg-accent",
    ink: "text-white [--mark:white]",
    title: "text-white",
  },
};
