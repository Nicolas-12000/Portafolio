"use client";

import { useState } from "react";

/** Copia el correo y anuncia "Copiado" 2 s en una región aria-live. */
export function CopyEmail({
  email,
  label,
  done,
}: {
  email: string;
  label: string;
  done: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-11 items-center rounded-sm border border-line-2 px-3 font-mono text-[12px] text-fg-2 transition-colors hover:bg-surface"
    >
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
