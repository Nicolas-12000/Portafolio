"use client";

import { useEffect, useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";

/** Flechas del carrusel: mejora progresiva sobre un scroll-snap nativo identificado por id. */
export function CarouselControls({
  target,
  prev,
  next,
}: {
  target: string;
  prev: string;
  next: string;
}) {
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft <= 1,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [target]);

  const go = (dir: 1 | -1) => {
    const el = document.getElementById(target);
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * (card.offsetWidth + gap),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div className="flex gap-2">
      <IconButton
        aria-label={prev}
        aria-controls={target}
        disabled={edge.start}
        onClick={() => go(-1)}
      >
        <ArrowLeftIcon />
      </IconButton>
      <IconButton
        aria-label={next}
        aria-controls={target}
        disabled={edge.end}
        onClick={() => go(1)}
      >
        <ArrowRightIcon />
      </IconButton>
    </div>
  );
}
