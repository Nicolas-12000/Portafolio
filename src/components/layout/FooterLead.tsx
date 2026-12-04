"use client";

import { useTranslations } from "next-intl";
import { profile } from "@site/content/profile";
import { usePathname } from "@/i18n/navigation";

/** Frase de cierre del pie; en un caso cambia a "¿Tienes un problema parecido?" con "Hablemos" como `mailto:` cuyo asunto nombra el caso. */
export function FooterLead({
  caseTitles,
}: {
  caseTitles: Record<string, string>;
}) {
  const path = usePathname();
  const inCase = path.startsWith("/casos/");
  const title = caseTitles[path.split("/")[2]];
  const t = useTranslations("footer");

  return (
    <p className="max-w-[32ch] font-serif text-closing text-fg">
      {t(inCase ? "caseQuestion" : "question")}{" "}
      {inCase ? (
        <a
          href={`mailto:${profile.email}${title ? `?subject=${encodeURIComponent(t("subject", { case: title }))}` : ""}`}
          className="whitespace-nowrap underline decoration-line-2 underline-offset-8 transition-colors duration-160 hover:decoration-accent"
        >
          {t("cta")}
        </a>
      ) : (
        <span className="whitespace-nowrap">
          {t("cta")}
          <span className="text-accent">.</span>
        </span>
      )}
    </p>
  );
}
