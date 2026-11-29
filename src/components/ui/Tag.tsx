import type { ReactNode } from "react";

/** Chip de tecnología (DESIGN.md §5.4). */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-sm border border-line bg-bg px-2.5 py-1 font-mono text-[12px] text-fg-2 transition-colors duration-160 hover:border-accent hover:bg-accent-soft hover:text-fg">
      {children}
    </span>
  );
}
