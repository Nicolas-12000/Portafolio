"use client";

import { useState, type ReactNode } from "react";
import { CheckIcon } from "@/components/ui/icons";

/** Copia `value`; muestra ✓ en lugar de `icon` y anuncia "Copiado" 2 s. Si el portapapeles falla, abre `fallback`. */
export function CopyButton({
  value,
  fallback,
  label,
  done,
  icon,
  className,
  children,
}: {
  value: string;
  fallback: string;
  label: string;
  done: string;
  icon: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      location.href = fallback;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className={className}
    >
      {copied ? <CheckIcon size={24} className="text-ok" /> : icon}
      {children}
      <span aria-live="polite" className="sr-only">
        {copied ? done : ""}
      </span>
    </button>
  );
}
