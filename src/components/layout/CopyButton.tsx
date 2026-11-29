"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/icons";

/** Copia `value`; muestra ✓ y anuncia "Copiado" 2 s. Si el portapapeles falla, abre `fallback`. */
export function CopyButton({
  value,
  fallback,
  label,
  done,
}: {
  value: string;
  fallback: string;
  label: string;
  done: string;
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
      className="hidden size-11 items-center justify-center rounded-sm text-fg-3 transition-colors duration-160 hover:bg-surface hover:text-fg lg:inline-flex"
    >
      {copied ? <CheckIcon className="text-ok" /> : <CopyIcon />}
      <span aria-live="polite" className="sr-only">
        {copied ? done : ""}
      </span>
    </button>
  );
}
