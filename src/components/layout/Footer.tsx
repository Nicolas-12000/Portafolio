import { getTranslations } from "next-intl/server";
import { profile } from "@site/content/profile";
import { Logo } from "@/components/brand/Logo";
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
        <div className="flex flex-col gap-4">
          <Logo title={profile.name} className="h-7 w-auto self-end text-fg" />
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
      <Container className="mt-12">
        <GiantName text={profile.shortName} />
      </Container>
    </footer>
  );
}
