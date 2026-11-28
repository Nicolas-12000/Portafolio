import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/fx/Reveal";
import { cn } from "@/lib/cn";

/** Fila de mini interfaz · DESIGN.md §5.6. `decisive` marca la fila que decide. */
function Row({
  children,
  decisive,
  ok,
}: {
  children: ReactNode;
  decisive?: boolean;
  ok?: boolean;
}) {
  return (
    <li
      className={cn(
        "flex h-9 items-center justify-between gap-3 rounded-sm border px-3 font-mono text-code",
        decisive
          ? "border-accent bg-accent-soft text-fg"
          : "border-line bg-bg text-fg-2",
      )}
    >
      <span className="truncate">{children}</span>
      {ok && (
        <span aria-hidden="true" className="text-ok">
          ✓
        </span>
      )}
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
      <ul className="flex h-[216px] flex-col justify-center gap-2">{ui}</ul>
      <div className="flex flex-col gap-2">
        <h3 className="text-[17px] leading-[1.4] font-semibold text-fg">
          {title}
        </h3>
        <p className="text-ui text-fg-2">{body}</p>
      </div>
    </div>
  );
}

const pipeline = ["secrets", "deps", "code", "live", "prod"] as const;

export async function Method() {
  const t = await getTranslations("method");

  return (
    <section
      id="method"
      aria-labelledby="method-title"
      className="scroll-mt-20"
    >
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeader
            id="method-title"
            label={t("label")}
            title={t("title")}
            lead={t("lead")}
          />
        </Reveal>
        <Reveal>
          <div className="grid divide-y divide-line rounded-lg border border-line bg-surface lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <Cell
              title={t("ai.title")}
              body={t("ai.body")}
              ui={
                <>
                  <Row>{t("ai.rows.suggest")}</Row>
                  <Row ok>{t("ai.rows.r1")}</Row>
                  <Row ok>{t("ai.rows.r2")}</Row>
                  <Row decisive>{t("ai.rows.decide")}</Row>
                </>
              }
            />
            <Cell
              title={t("sec.title")}
              body={t("sec.body")}
              ui={pipeline.map((step, i) => (
                <Row key={step} ok decisive={i === pipeline.length - 1}>
                  <span className="text-fg-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>{" "}
                  {t(`sec.rows.${step}`)}
                </Row>
              ))}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
