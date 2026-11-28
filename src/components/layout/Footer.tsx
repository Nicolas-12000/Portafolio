import { getTranslations } from "next-intl/server";
import { profile } from "@site/content/profile";
import { Container } from "./Container";
import { CopyEmail } from "./CopyEmail";
import { GiantName } from "./GiantName";

export async function Footer() {
  const t = await getTranslations("footer");
  const { email, links } = profile;

  const external = [
    { href: links.linkedin, label: t("linkedin") },
    { href: links.github, label: t("github") },
  ].filter((l) => l.href);

  return (
    <footer
      id="contact"
      className="mt-28 overflow-hidden border-t border-line pt-18 lg:mt-32"
    >
      <Container className="flex flex-col gap-8 lg:flex-row lg:justify-between">
        <p className="max-w-[540px] font-serif text-h3 text-fg">
          {t("question")}{" "}
          <span className="whitespace-nowrap">
            {t("cta")}
            <span className="text-accent">.</span>
          </span>
        </p>
        <ul
          aria-label={t("links")}
          className="flex flex-col gap-2.5 text-small"
        >
          {email && (
            <li className="flex items-center gap-3">
              <a href={`mailto:${email}`} className="text-fg/80 hover:text-fg">
                {email} <span aria-hidden="true">↗</span>
              </a>
              <CopyEmail email={email} label={t("copy")} done={t("copied")} />
            </li>
          )}
          {external.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-fg/80 hover:text-fg"
              >
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
      <Container className="mt-12">
        <GiantName text={profile.shortName} />
      </Container>
    </footer>
  );
}
