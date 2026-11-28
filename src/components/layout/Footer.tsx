import { getTranslations } from "next-intl/server";
import { profile } from "@site/content/profile";
import { Container } from "./Container";
import { CopyEmail } from "./CopyEmail";
import { Label } from "@/components/ui/Label";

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
      className="mt-28 overflow-hidden border-t border-line pt-20 lg:mt-32"
    >
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-[28ch] flex-col gap-6">
          <Label>{t("label")}</Label>
          <p className="font-serif text-h3 text-fg">
            {t("question")}{" "}
            <span className="whitespace-nowrap">
              {t("cta")}
              <span className="text-accent">.</span>
            </span>
          </p>
        </div>
        <ul
          aria-label={t("links")}
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          {email && (
            <li className="flex items-center gap-3">
              <a
                href={`mailto:${email}`}
                className="text-ui text-fg/80 hover:text-fg"
              >
                {email}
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
                className="inline-flex min-h-11 items-center gap-1 text-ui text-fg/80 hover:text-fg"
              >
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
      <Container aria-hidden="true" className="mt-16 select-none">
        <p className="-mb-[0.18em] font-serif text-giant font-medium text-ghost">
          {profile.shortName}
          <span className="text-accent">.</span>
        </p>
      </Container>
    </footer>
  );
}
