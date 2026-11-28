import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "@site/content/profile";
import { casesFor } from "@/lib/content";
import { HeaderChrome } from "./HeaderChrome";

export async function Header() {
  const t = await getTranslations("header");
  const locale = await getLocale();

  return (
    <HeaderChrome
      skip={t("skip")}
      name={t("name")}
      mainNav={t("mainNav")}
      nav={{
        cases: t("nav.cases"),
        method: t("nav.method"),
        about: t("nav.about"),
      }}
      palette={{
        cases: casesFor(locale).map(({ slug, title }) => ({ slug, title })),
        email: profile.email,
        cv: profile.cv[locale],
        github: profile.links.github,
        linkedin: profile.links.linkedin,
      }}
      cvHref={profile.cv[locale]}
      cvLabel={t("cv")}
    />
  );
}
