import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";
import { cn } from "@/lib/cn";

/** Fila de mini interfaz · DESIGN.md §5.6. `ok` muestra el estado en verde; si no, el valor va en carmín. Se ilumina al pasar el cursor. */
function Row({
  label,
  value,
  ok,
}: {
  label: string;
  value?: string;
  ok?: boolean;
}) {
  return (
    <li className="flex min-h-9 items-center justify-between gap-4 rounded-sm border border-line bg-bg px-3 py-1.5 font-mono text-code text-fg-2 transition-colors duration-160 hover:border-accent hover:bg-accent-soft">
      <span className={cn(value && "text-fg")}>{label}</span>
      {value && (
        <span className={cn("text-right", ok ? "text-ok" : "text-accent")}>
          {ok && <span aria-hidden="true">✓ </span>}
          {value}
        </span>
      )}
    </li>
  );
}

/** Paso del flujo. En celdas angostas se apila en columna (flecha hacia abajo); desde `@xl` va en una fila que ocupa todo el ancho. */
function Step({ children, first }: { children: string; first: boolean }) {
  return (
    <li className="flex shrink-0 flex-col items-center gap-1 @xl:flex-1 @xl:flex-row @xl:items-center @xl:gap-1.5">
      {!first && (
        <span
          aria-hidden="true"
          className="rotate-90 font-mono text-code text-accent @xl:rotate-0"
        >
          →
        </span>
      )}
      <span className="rounded-sm border border-line bg-bg px-2.5 py-2 text-center font-mono text-code whitespace-nowrap text-fg transition-colors duration-160 hover:border-accent hover:bg-accent-soft @xl:flex-1">
        {children}
      </span>
    </li>
  );
}

function Cell({
  ui,
  title,
  body,
}: {
  ui: ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="flex flex-col gap-8 p-6 sm:p-10">
      <div className="@container flex items-center xl:min-h-54">{ui}</div>
      <div className="flex flex-col gap-2">
        <h3 className="text-[17px] leading-[1.4] font-semibold text-fg">
          {title}
        </h3>
        <p className="text-ui text-fg-2">{body}</p>
      </div>
    </div>
  );
}

// Filas con estado a la derecha; la de "usuario" va antes, solo como contexto.
const people = ["business", "rules", "design"] as const;
const pipeline = ["secrets", "deps", "code", "live", "prod"] as const;

export async function Method() {
  const t = await getTranslations("method");

  return (
    <section
      id="method"
      aria-labelledby="method-title"
      className="scroll-mt-20"
    >
      <Container className="flex flex-col gap-10">
        <Reveal>
          <SectionHeader
            id="method-title"
            label={t("label")}
            title={t("title")}
            lead={t("lead")}
          />
        </Reveal>
        <Reveal>
          <div className="grid divide-y divide-line rounded-lg border border-line bg-surface xl:grid-cols-2 xl:divide-x xl:divide-y-0">
            <Cell
              title={t("people.title")}
              body={t("people.body")}
              ui={
                <ul className="flex w-full flex-col gap-2">
                  <Row label={t("people.rows.user.k")} />
                  {people.map((row) => (
                    <Row
                      key={row}
                      label={t(`people.rows.${row}.k`)}
                      value={t(`people.rows.${row}.v`)}
                      ok={row !== "design"}
                    />
                  ))}
                </ul>
              }
            />
            <Cell
              title={t("sec.title")}
              body={t("sec.body")}
              ui={
                <ol className="flex w-full flex-col items-center gap-1 py-4 xl:py-0 @xl:flex-row @xl:items-center @xl:gap-1.5">
                  {pipeline.map((step, i) => (
                    <Step key={step} first={i === 0}>
                      {t(`sec.rows.${step}`)}
                    </Step>
                  ))}
                </ol>
              }
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
