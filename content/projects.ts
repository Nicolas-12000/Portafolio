// Proyectos menores para /proyectos: una línea cada uno. Si uno crece, se promueve a caso.
export type Project = {
  name: string;
  year: number;
  tags: string[];
  oneLiner: { es: string; en: string };
  links: { repo?: string; demo?: string };
};

// TODO: completar año, etiquetas, descripción y enlaces reales.
export const projects: Project[] = [
  {
    name: "Volty",
    year: 2024,
    tags: [],
    oneLiner: { es: "[ ]", en: "[ ]" },
    links: {},
  },
  {
    name: "Zignum",
    year: 2024,
    tags: [],
    oneLiner: { es: "[ ]", en: "[ ]" },
    links: {},
  },
  {
    name: "PITAYA",
    year: 2024,
    tags: [],
    oneLiner: { es: "[ ]", en: "[ ]" },
    links: {},
  },
  {
    name: "Rápidos",
    year: 2024,
    tags: [],
    oneLiner: { es: "[ ]", en: "[ ]" },
    links: {},
  },
  {
    name: "Worky AI",
    year: 2024,
    tags: [],
    oneLiner: { es: "[ ]", en: "[ ]" },
    links: {},
  },
];
