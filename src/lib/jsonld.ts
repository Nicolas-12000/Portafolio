import { profile } from "@site/content/profile";
import { resume } from "@site/content/resume";
import type { Locale } from "@/i18n/routing";
import type { Case } from "@/lib/content";
import { localePath } from "@/lib/locale-path";
import { FULL_NAME, SITE_URL, TITLE_NAME } from "@/lib/seo";

const abs = (path: string) => new URL(path, SITE_URL).toString();

// Un mismo @id enlaza la persona del layout con el autor de cada caso y el sitio.
const PERSON_ID = () => abs("/#person");

const profiles = () => Object.values(profile.links).filter(Boolean);

/** Temas de los que habla el sitio: la unión del stack de los casos, sin repetir. */
export function knowsAbout(cases: readonly Case[]): string[] {
  return [...new Set(cases.flatMap((c) => c.stack))];
}

/** Variantes con las que pueden buscarte: con y sin segundo nombre, con y sin segundo apellido, con y sin tildes. */
export function nameVariants(): string[] {
  const { givenName: g, additionalName: m, familyName: f } = profile;
  const [paternal] = f.split(" ");
  const withAccents = [
    `${g} ${m} ${f}`,
    `${g} ${f}`,
    `${g} ${m} ${paternal}`,
    `${g} ${paternal}`,
  ];
  const plain = withAccents.map((n) =>
    n.normalize("NFD").replace(/\p{M}/gu, ""),
  );
  return [...new Set([...withAccents, ...plain])].filter(
    (n) => n !== FULL_NAME,
  );
}

export function personJsonLd(args: {
  jobTitle: string;
  description: string;
  cases: readonly Case[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID(),
    name: FULL_NAME,
    givenName: profile.givenName,
    additionalName: profile.additionalName,
    familyName: profile.familyName,
    alternateName: nameVariants(),
    url: abs("/"),
    jobTitle: args.jobTitle,
    description: args.description,
    sameAs: profiles(),
    knowsAbout: knowsAbout(args.cases),
  };
}

export function caseJsonLd(locale: Locale, item: Case) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    alternateName: item.fullName,
    description: item.summary,
    inLanguage: locale,
    dateCreated: String(item.year),
    url: abs(localePath(locale, `/casos/${item.slug}`)),
    author: { "@type": "Person", "@id": PERSON_ID(), name: FULL_NAME },
    keywords: item.stack.join(", "),
    ...(item.links.repo && { codeRepository: item.links.repo }),
  };
}

/** Nombre del sitio en Google: solo en la portada (developers.google.com/search/docs/appearance/site-names). */
export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: FULL_NAME,
    alternateName: TITLE_NAME,
    url: abs(localePath(locale)),
    inLanguage: locale,
    publisher: { "@id": PERSON_ID() },
  };
}

/** JSON Resume (https://jsonresume.org/schema): solo lo que existe en `profile`, `resume` y los casos. */
export function resumeJson(
  locale: Locale,
  cases: readonly Case[],
  label: string,
) {
  return {
    basics: {
      name: FULL_NAME,
      label,
      ...(profile.email ? { email: profile.email } : {}),
      url: abs(localePath(locale)),
      location: resume.location,
      profiles: [
        { network: "GitHub", url: profile.links.github },
        ...(profile.links.linkedin
          ? [{ network: "LinkedIn", url: profile.links.linkedin }]
          : []),
      ],
    },
    work: resume.work.map((w) => ({
      ...w,
      name: w.name[locale],
      position: w.position[locale],
      highlights: w.highlights[locale],
    })),
    education: resume.education.map((e) => ({
      ...e,
      area: e.area[locale],
      studyType: e.studyType[locale],
      courses: e.courses?.[locale],
    })),
    skills: resume.skills.map((s) => ({
      name: s.name[locale],
      keywords: s.keywords[locale],
    })),
    languages: resume.languages.map((l) => ({
      language: l.language[locale],
      fluency: l.fluency[locale],
    })),
    projects: cases.map((c) => ({
      name: c.title,
      description: c.summary,
      keywords: c.stack,
      startDate: String(c.year),
      url: abs(localePath(locale, `/casos/${c.slug}`)),
      roles: [c.role],
    })),
  };
}
