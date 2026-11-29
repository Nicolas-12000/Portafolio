import { getTranslations } from "next-intl/server";
import { profile } from "@site/content/profile";
import { Logo } from "@/components/brand/Logo";
import { ButtonArrow, buttonClasses } from "@/components/ui/Button";
import { Container } from "./Container";
import { CopyButton } from "./CopyButton";
import { GiantName } from "./GiantName";

export async function Footer() {
  const t = await getTranslations("footer");
  const { email, links } = profile;

  // Se muestra la dirección tal cual (sin protocolo): es lo que la gente copia y reconoce.
  const items = [
    email && {
      key: "email" as const,
      href: `mailto:${email}`,
      value: email,
      text: email,
    },
    ...(["linkedin", "github"] as const).map(
      (key) =>
        links[key] && {
          key,
          href: links[key],
          value: links[key],
          text: links[key].replace(/^https?:\/\/(www\.)?/, ""),
        },
    ),
  ].filter((i) => !!i);

  return (
    <footer
      id="contact"
      className="mt-16 overflow-hidden border-t border-line pt-18 lg:mt-28"
    >
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-155 font-serif text-closing text-fg">
          {t("question")}{" "}
          <span className="whitespace-nowrap">
            {t("cta")}
            <span className="text-accent">.</span>
          </span>
        </p>
        {/* Móvil y tablet: correo como botón y redes como filas. */}
        <div className="flex flex-col gap-6 lg:hidden">
          {email && (
            <a
              href={`mailto:${email}`}
              className={buttonClasses("primary", "md", "w-full")}
            >
              {t("write")}
              <ButtonArrow />
            </a>
          )}
          <ul
            aria-label={t("links")}
            className="border-t border-line text-small"
          >
            {items
              .filter((i) => i.key !== "email")
              .map((i) => (
                <li key={i.key} className="border-b border-line">
                  <a
                    href={i.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-13 items-center justify-between gap-3 text-fg/80 transition-colors duration-160 hover:text-fg"
                  >
                    <span className="min-w-0 wrap-anywhere">{i.text}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
        <div className="hidden flex-col gap-4 lg:flex">
          <Logo
            title={profile.name}
            className="h-7 w-auto self-center text-fg lg:self-end"
          />
          <ul
            aria-label={t("links")}
            className="flex w-fit flex-col self-end text-small lg:self-auto"
          >
            {items.map((i) => (
              <li
                key={i.key}
                className="flex items-center justify-end gap-3 lg:justify-between"
              >
                <a
                  href={i.href}
                  {...(i.key !== "email" && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="group inline-flex min-h-11 items-center gap-1.5 text-fg/80 transition-colors duration-160 hover:text-fg"
                >
                  {i.text}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-160 ease-brand group-hover:translate-x-0.75 group-hover:-translate-y-0.75 group-hover:text-accent"
                  >
                    ↗
                  </span>
                </a>
                <CopyButton
                  value={i.value}
                  fallback={i.href}
                  label={t(`copy.${i.key}`)}
                  done={t("copied")}
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
      {/* Marca recortada por el overflow del pie: el desplazamiento deja ver solo la mitad superior. */}
      <Container aria-hidden="true" className="lg:hidden">
        <Logo className="h-auto w-full max-w-sm translate-y-3/7 text-surface" />
      </Container>
      <Container className="mt-12 hidden lg:block">
        <GiantName text={profile.shortName} />
      </Container>
    </footer>
  );
}
