import type { ComponentProps, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Label } from "@/components/ui/Label";

// Componentes permitidos en un caso (PLAN §6.2). Agregar uno aquí lo habilita en todo MDX.

/** Diagrama con etiqueta FIG_0n y descripción textual completa debajo. */
function Figure({
  label,
  alt,
  children,
}: {
  label: string;
  alt: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-12 rounded-lg border border-line p-6">
      <p className="mb-6 font-mono text-[11px] tracking-[0.06em] text-fg-3">
        {label}
      </p>
      <div role="img" aria-label={alt}>
        {children}
      </div>
      <figcaption className="mt-6 text-small text-fg-2">{alt}</figcaption>
    </figure>
  );
}

function Callout({
  tone = "decision",
  children,
}: {
  tone?: "decision" | "limit";
  children: ReactNode;
}) {
  const t = useTranslations("case");
  return (
    <aside className="my-10 flex flex-col gap-4 rounded-lg bg-surface p-6 [&>p]:m-0">
      <Label muted={tone === "limit"}>{t(tone)}</Label>
      {children}
    </aside>
  );
}

/** Capturas ya optimizadas en `public/cases/` (WebP). Varias van en fila; en móvil se deslizan. */
function Screens({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="my-12 rounded-lg border border-line p-4 sm:p-6">
      <figcaption className="mb-6 font-mono text-[11px] tracking-[0.06em] text-fg-3">
        {label}
      </figcaption>
      <div
        role="group"
        aria-label={label}
        tabIndex={0}
        className="flex snap-x gap-4 overflow-x-auto"
      >
        {children}
      </div>
    </figure>
  );
}

// `<img>` y no `next/image`: el archivo ya viene optimizado y el componente sumaba JS a todos los casos.
function Screen({
  alt,
  ...props
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="h-auto w-3/5 shrink-0 snap-start rounded-md border border-line only:w-full sm:w-0 sm:flex-1"
    />
  );
}

/** Solo con números verificables (DESIGN.md §10). */
function Stat({ value, label }: { value: string; label: string }) {
  return (
    <p className="my-10 flex flex-col gap-1">
      <span className="font-serif text-h3 text-fg">{value}</span>
      <span className="text-small text-fg-3">{label}</span>
    </p>
  );
}

function Compare({ before, after }: { before: string; after: string }) {
  const t = useTranslations("case");
  return (
    <div className="my-10 grid gap-3 sm:grid-cols-2">
      {[
        [t("before"), before],
        [t("after"), after],
      ].map(([k, v], i) => (
        <div key={k} className="rounded-lg border border-line p-5">
          <Label muted={i === 0}>{k}</Label>
          <p className="mt-3 text-ui text-fg-2">{v}</p>
        </div>
      ))}
    </div>
  );
}

const h2 = (p: ComponentProps<"h2">) => (
  <h2 className="mt-16 mb-6 scroll-mt-24 font-serif text-h3 text-fg" {...p} />
);
const h3 = (p: ComponentProps<"h3">) => (
  <h3
    className="mt-10 mb-4 scroll-mt-24 text-[17px] font-semibold text-fg"
    {...p}
  />
);
const p = (props: ComponentProps<"p">) => <p className="my-6" {...props} />;
const ul = (props: ComponentProps<"ul">) => (
  <ul className="my-6 list-disc pl-6 marker:text-fg-3" {...props} />
);
const ol = (props: ComponentProps<"ol">) => (
  <ol className="my-6 list-decimal pl-6" {...props} />
);
const a = (props: ComponentProps<"a">) => (
  <a
    className="text-fg underline decoration-line-2 underline-offset-4 hover:decoration-accent"
    {...props}
  />
);
const code = (props: ComponentProps<"code">) => (
  <code
    className="rounded-xs bg-surface-2 px-1.5 py-0.5 font-mono text-[0.8em]"
    {...props}
  />
);
const pre = (props: ComponentProps<"pre">) => (
  <pre
    className="my-8 overflow-x-auto rounded-lg border border-line bg-surface p-5 font-mono text-code [&>code]:bg-transparent [&>code]:p-0"
    {...props}
  />
);

export const mdxComponents = {
  Figure,
  Screens,
  Screen,
  Callout,
  Stat,
  Compare,
  h2,
  h3,
  p,
  ul,
  ol,
  a,
  code,
  pre,
};
