import type { Case } from "@/lib/content";

type Tone = Case["tone"];

// Tonos de tarjeta · DESIGN.md §5.5. `ink` es el trazo del arte, `title` el texto encima.
export const tones: Record<Tone, { bg: string; ink: string; title: string }> = {
  vino: { bg: "bg-deep", ink: "text-white/55", title: "text-white" },
  papel: { bg: "bg-paper", ink: "text-[#6A4F54]", title: "text-[#2A1418]" },
  calma: { bg: "bg-calm", ink: "text-calm-ink", title: "text-white" },
  neutro: { bg: "bg-surface", ink: "text-fg-3", title: "text-fg" },
  rojo: { bg: "bg-accent", ink: "text-white", title: "text-white" },
};
