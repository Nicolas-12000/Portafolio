"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Item = { title: string; url: string };

/** Índice sticky; marca con guion carmín la sección visible (DESIGN.md §5.10). */
export function CaseToc({ items, label }: { items: Item[]; label: string }) {
  const [active, setActive] = useState(items[0]?.url);

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.url.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label}>
      <p className="mb-4 font-mono text-label text-fg-3 uppercase">{label}</p>
      <ul className="flex flex-col gap-1">
        {items.map((i) => (
          <li key={i.url}>
            <a
              href={i.url}
              aria-current={active === i.url ? "location" : undefined}
              className={cn(
                "flex min-h-9 items-center gap-3 text-small transition-colors",
                active === i.url ? "text-fg" : "text-fg-3 hover:text-fg-2",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-0.5 w-3",
                  active === i.url ? "bg-accent" : "bg-transparent",
                )}
              />
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
