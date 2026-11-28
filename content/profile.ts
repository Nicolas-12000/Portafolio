// Datos personales: única fuente para el pie, ⌘K, /cv, JSON-LD y resume.json.
// Mantener idénticos al CV y a LinkedIn.
export const profile = {
  name: "Nicolás García",
  shortName: "Nicolás",
  // TODO: completar antes del lanzamiento.
  email: "",
  links: {
    github: "https://github.com/Nicolas-12000",
    linkedin: "",
  },
  cv: {
    es: "/cv/nicolas-garcia-es.pdf",
    en: "/cv/nicolas-garcia-en.pdf",
  },
} as const;
