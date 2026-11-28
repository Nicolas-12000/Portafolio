import type { ReactNode } from "react";

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-xs border border-line-2 px-1.5 py-0.5 font-mono text-[11px] text-fg-3">
      {children}
    </kbd>
  );
}
