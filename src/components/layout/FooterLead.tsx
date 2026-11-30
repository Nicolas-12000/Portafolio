"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

/** Frase de cierre del pie; en un caso cambia a "¿Tienes un problema parecido?" con "Hablemos" enlazado al contacto de la portada. */
export function FooterLead() {
  const inCase = usePathname().startsWith("/casos/");
  const t = useTranslations("footer");

  return (
    <p className="max-w-[32ch] font-serif text-closing text-fg">
      {t(inCase ? "caseQuestion" : "question")}{" "}
      {inCase ? (
        <Link
          href="/#contact"
          className="whitespace-nowrap underline decoration-line-2 underline-offset-8 transition-colors duration-160 hover:decoration-accent"
        >
          {t("cta")}
        </Link>
      ) : (
        <span className="whitespace-nowrap">
          {t("cta")}
          <span className="text-accent">.</span>
        </span>
      )}
    </p>
  );
}
