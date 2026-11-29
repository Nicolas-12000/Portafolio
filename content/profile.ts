// Datos personales: única fuente para el pie, ⌘K, /cv, JSON-LD y resume.json.
// Mantener idénticos al CV y a LinkedIn.
export const profile = {
  name: "Nicolás García",
  shortName: "Nicolás",
  // Solo para datos estructurados (SEO); lo visible usa `name`.
  givenName: "Nicolás",
  additionalName: "Alejandro",
  familyName: "García Pasmiño",
  email: "nicolas.garcia.pasmino@gmail.com",
  links: {
    github: "https://github.com/Nicolas-12000",
    linkedin: "https://www.linkedin.com/in/nicolas-garcia-pasmino",
  },
  cv: {
    es: "/cv/nicolas-garcia-es.pdf",
    en: "/cv/nicolas-garcia-en.pdf",
  },
} as const;
