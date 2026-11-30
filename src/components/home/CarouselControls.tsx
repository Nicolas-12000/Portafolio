"use client";

import { useEffect } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";

/** Flechas, arrastre con mouse y bucle infinito del carrusel: mejora progresiva sobre un scroll-snap nativo identificado por id. */
export function CarouselControls({
  target,
  prev,
  next,
}: {
  target: string;
  prev: string;
  next: string;
}) {
  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;

    // Bucle: una copia de las tarjetas a cada lado; al quedar sobre una copia se salta, sin animar,
    // a la misma posición en las originales. Las copias son solo visuales (ocultas al lector y al tabulador).
    const originals = [...el.children] as HTMLElement[];
    const n = originals.length;
    const clone = (li: HTMLElement) => {
      const c = li.cloneNode(true) as HTMLElement;
      c.setAttribute("aria-hidden", "true");
      c.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
      return c;
    };
    const before = originals.map(clone);
    const after = originals.map(clone);
    el.prepend(...before);
    el.append(...after);
    const step = () =>
      originals[0].offsetWidth +
      (parseFloat(getComputedStyle(el).columnGap) || 0);
    const center = () => {
      const s = step();
      const i = (((Math.round(el.scrollLeft / s) - n) % n) + n) % n;
      el.scrollLeft = (n + i) * s;
    };
    el.scrollLeft = n * step();
    let idle = 0;
    const wrap = () => {
      clearTimeout(idle);
      // Espera a que termine el desplazamiento (scroll suave, inercia o snap).
      idle = window.setTimeout(() => {
        if (dragging) return;
        const w = n * step();
        if (el.scrollLeft < w || el.scrollLeft >= 2 * w) center();
      }, 150);
    };
    el.addEventListener("scroll", wrap, { passive: true });
    addEventListener("resize", center);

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
      clearTimeout(idle);
      [...before, ...after].forEach((c) => c.remove());
      el.removeEventListener("scroll", wrap);
      removeEventListener("resize", center);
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
        onClick={() => go(-1)}
      >
        <ArrowLeftIcon />
      </IconButton>
      <IconButton
        aria-label={next}
        aria-controls={target}
        onClick={() => go(1)}
      >
        <ArrowRightIcon />
      </IconButton>
    </div>
  );
}
