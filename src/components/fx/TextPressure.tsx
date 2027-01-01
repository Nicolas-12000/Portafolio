"use client";

import { useEffect, useRef } from "react";

// Adaptación de React Bits · Text Pressure (DESIGN.md §7.3): Literata no tiene eje de
// ancho, así que la presión mueve solo `wght` (300 → 700) según la distancia al puntero.
const MIN = 300;
const MAX = 700;

export default function TextPressure({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const chars = Array.from(
      el.querySelectorAll<HTMLSpanElement>("[data-char]"),
    );
    let frame = 0;
    let x = -1e4;
    let y = -1e4;

    const paint = () => {
      frame = 0;
      for (const c of chars) {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(
          x - (r.left + r.width / 2),
          y - (r.top + r.height / 2),
        );
        const k = Math.max(0, 1 - d / (r.height * 1.5)); // 1 cerca, 0 lejos
        c.style.fontVariationSettings = `"wght" ${Math.round(MIN + (MAX - MIN) * k)}`;
      }
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    // Solo escucha mientras el pie está en pantalla.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting)
        addEventListener("pointermove", onMove, { passive: true });
      else removeEventListener("pointermove", onMove);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <span ref={root}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          data-char={ch}
          className="[font-variation-settings:'wght'_500] before:content-[attr(data-char)]"
        />
      ))}
    </span>
  );
}
