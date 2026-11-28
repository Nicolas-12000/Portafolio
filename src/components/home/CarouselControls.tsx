"use client";

import { useEffect, useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";

/** Flechas y arrastre con mouse del carrusel: mejora progresiva sobre un scroll-snap nativo identificado por id. */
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

    // Arrastre con mouse (en táctil el navegador ya desplaza solo).
    let startX = 0;
    let startLeft = 0;
    let dragging = false;
    let moved = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) < 5) return;
      if (!moved) {
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.style.scrollSnapType = "none";
        el.style.cursor = "grabbing";
      }
      el.scrollLeft = startLeft - dx;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      if (!moved) return;
      el.style.cursor = "";
      // Termina en la tarjeta más cercana y devuelve el snap al CSS.
      const card = el.firstElementChild as HTMLElement | null;
      const step =
        (card?.offsetWidth ?? 0) +
        (parseFloat(getComputedStyle(el).columnGap) || 0);
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Avanza en el sentido del arrastre; el último tramo puede ser menor que una tarjeta.
      const snap = el.scrollLeft > startLeft ? Math.ceil : Math.floor;
      if (step)
        el.scrollTo({
          left: Math.min(
            snap(el.scrollLeft / step) * step,
            el.scrollWidth - el.clientWidth,
          ),
          behavior: reduce ? "auto" : "smooth",
        });
      setTimeout(() => (el.style.scrollSnapType = ""), reduce ? 0 : 400);
    };
    // Un arrastre no debe abrir la tarjeta sobre la que se soltó.
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const noNativeDrag = (e: DragEvent) => e.preventDefault();
    // Enlaces e imágenes se arrastran de forma nativa y cortan el gesto en Chrome.
    el.querySelectorAll<HTMLElement>("a, img").forEach(
      (n) => (n.draggable = false),
    );
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true);
    el.addEventListener("dragstart", noNativeDrag);

    return () => {
      el.removeEventListener("scroll", update);
      removeEventListener("resize", update);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("click", click, true);
      el.removeEventListener("dragstart", noNativeDrag);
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
