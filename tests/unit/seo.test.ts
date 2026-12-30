import { describe, expect, it } from "vitest";
import type { Case } from "@/lib/content";
import { caseJsonLd, knowsAbout, resumeJson } from "@/lib/jsonld";
import { llmsText } from "@/lib/llms";
import { pageMetadata } from "@/lib/seo";
import { sitemapEntries } from "@/lib/sitemap";

const make = (slug: string, stack: string[], locale: "es" | "en" = "es") =>
  ({
    slug,
    locale,
    title: slug.toUpperCase(),
    summary: "resumen",
    oneLiner: "una línea",
    role: "Backend",
    year: 2024,
    stack,
    links: {},
  }) as unknown as Case;

const cases = [make("a", ["Go", "SQL"]), make("b", ["SQL"])];

describe("SEO", () => {
  it("knowsAbout une el stack sin repetir", () => {
    expect(knowsAbout(cases)).toEqual(["Go", "SQL"]);
  });

  it("el sitemap tiene cada ruta en cada idioma con hreflang", () => {
    const urls = sitemapEntries(cases).map((e) => new URL(e.url).pathname);
    expect(urls).toEqual([
      "/",
      "/en",
      "/proyectos",
      "/en/proyectos",
      "/casos/a",
      "/en/casos/a",
      "/casos/b",
      "/en/casos/b",
    ]);
    expect(Object.keys(sitemapEntries(cases)[0].alternates.languages)).toEqual([
      "es",
      "en",
      "x-default",
    ]);
  });

  it("pageMetadata no pone `images` si no se pide (anularía el opengraph-image del archivo)", () => {
    const own = pageMetadata({
      locale: "en",
      title: "t",
      description: "d",
      path: "/casos/a",
    });
    expect(own.openGraph).not.toHaveProperty("images");
    expect(own.twitter).not.toHaveProperty("images");
    expect(own.openGraph).toMatchObject({ url: "/en/casos/a", title: "t" });
    const reused = pageMetadata({
      locale: "es",
      title: "t",
      description: "d",
      image: { url: "/es/opengraph-image", alt: "qué se ve" },
    });
    expect(reused.openGraph).toMatchObject({ images: [{ alt: "qué se ve" }] });
  });

  it("caseJsonLd omite el repo si no existe", () => {
    expect(caseJsonLd("es", cases[0])).not.toHaveProperty("codeRepository");
  });

  it("resumeJson y llmsText listan los casos con URL absoluta", () => {
    expect(resumeJson("es", cases, "Backend").projects).toHaveLength(2);
    const txt = llmsText({
      summary: "s",
      sections: [{ locale: "es", heading: "Casos", cases }],
    });
    expect(txt).toMatch(/^# .+\n\n> s\n\n## Casos\n- \[A\]\(https?:\/\//);
  });
});
