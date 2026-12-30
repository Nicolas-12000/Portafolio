import rehypeSlug from "rehype-slug";
import { defineConfig, s } from "velite";

const LOCALES = ["es", "en"] as const;

// Esquema de un caso de estudio. Un frontmatter inválido rompe el build (`velite --strict`).
const cases = {
  name: "Case",
  pattern: "cases/*.mdx",
  schema: s
    .object({
      title: s.string().max(40),
      // Título para buscadores: qué es, con palabras que la gente busca.
      seoTitle: s.string().max(45),
      fullName: s.string().optional(),
      oneLiner: s.string().max(110),
      year: s.number().int().min(2000).max(2100),
      role: s.string(),
      stack: s.array(s.string()).max(8),
      tone: s.enum(["vino", "papel", "calma", "neutro", "rojo"]),
      art: s.enum([
        "bag",
        "barbell",
        "moto",
        "doc",
        "compiler",
        "pitaya",
        "andes",
      ]),
      featured: s.boolean().default(false),
      order: s.number(),
      links: s
        .object({
          repo: s.string().url().optional(),
          app: s.string().url().optional(),
        })
        .default({}),
      summary: s.string().max(280),
      file: s.path(),
      metadata: s.metadata(),
      toc: s.toc(),
      body: s.mdx(),
    })
    // El nombre del archivo define slug e idioma: <slug>.<locale>.mdx
    .transform(({ file, metadata, ...data }, { addIssue }) => {
      const [slug, locale, ...rest] = file.replace(/^cases\//, "").split(".");
      if (
        rest.length ||
        !LOCALES.includes(locale as (typeof LOCALES)[number])
      ) {
        addIssue({
          code: "custom",
          message: `Nombre inválido "${file}": usa <slug>.<es|en>.mdx`,
        });
      }
      return {
        ...data,
        slug,
        locale: locale as (typeof LOCALES)[number],
        readingTime: metadata.readingTime,
      };
    }),
};

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    clean: true,
  },
  // ids en los títulos para el índice (mismo algoritmo que s.toc()).
  mdx: { rehypePlugins: [rehypeSlug] },
  collections: { cases },
});
