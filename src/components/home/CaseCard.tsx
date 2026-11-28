import { Link } from "@/i18n/navigation";
import type { Case } from "@/lib/content";
import { ButtonArrow } from "@/components/ui/Button";
import { CaseArt } from "@/components/art/CaseArt";
import { tones } from "@/components/art/tones";
import { cn } from "@/lib/cn";

/** Tarjeta del carrusel · DESIGN.md §5.5. Toda la tarjeta es un enlace. */
export function CaseCard({
  item,
  readLabel,
}: {
  item: Case;
  readLabel: string;
}) {
  const tone = tones[item.tone];
  return (
    <Link
      href={`/casos/${item.slug}`}
      className="group flex flex-col gap-4 rounded-lg"
    >
      <div
        className={cn(
          "relative h-[280px] overflow-hidden rounded-lg border border-line md:h-[340px]",
          tone.bg,
        )}
      >
        <CaseArt
          art={item.art}
          className={cn(
            "absolute inset-0 m-auto h-3/5 w-auto transition-transform duration-600 ease-brand group-hover:scale-[1.04]",
            tone.ink,
          )}
        />
        <span
          className={cn(
            "absolute top-5 left-5 font-mono text-[11px] opacity-80",
            tone.title,
          )}
        >
          {item.year}
        </span>
        <h3
          className={cn(
            "absolute bottom-5 left-5 font-serif text-[28px] leading-tight",
            tone.title,
          )}
        >
          {item.title}
        </h3>
      </div>
      <p className="text-ui text-fg-2">{item.oneLiner}</p>
      <span className="inline-flex items-center gap-2 text-small text-fg/80 group-hover:text-fg">
        {readLabel} <ButtonArrow />
      </span>
    </Link>
  );
}
