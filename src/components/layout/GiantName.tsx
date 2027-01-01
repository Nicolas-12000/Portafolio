"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const TextPressure = dynamic(() => import("@/components/fx/TextPressure"), {
  ssr: false,
});

/**
 * Nombre gigante del pie. Estático por defecto; Text Pressure se carga al entrar en pantalla
 * solo con puntero fino y sin movimiento reducido (DESIGN.md §7.3). Como es adorno, el texto
 * va en CSS (`content`) y no en el HTML.
 */
export function GiantName({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const ok = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!ok || !ref.current) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true);
        io.disconnect();
      }
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <p
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none text-center font-serif text-giant font-medium whitespace-nowrap text-ghost select-none"
    >
      {active ? (
        <TextPressure text={text} />
      ) : (
        <span data-text={text} className="before:content-[attr(data-text)]" />
      )}
      <span className="text-accent">.</span>
    </p>
  );
}
