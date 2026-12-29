import { describe, expect, it } from "vitest";
import { cases, type Case } from "@content";
import {
  casesFor,
  featuredCases,
  findCase,
  nextCase,
  prevCase,
} from "@/lib/content";

const make = (slug: string, order: number, extra: Partial<Case> = {}): Case =>
  ({
    slug,
    order,
    locale: "es",
    featured: true,
    tone: "neutro",
    ...extra,
  }) as Case;

const fixture = [
  make("c", 3),
  make("a", 1),
  make("b", 2, { featured: false }),
  make("d", 4),
  make("e", 5),
  make("f", 6),
  make("g", 7),
  make("h", 8),
  make("i", 9),
  make("a", 1, { locale: "en" }),
];

describe("lib/content", () => {
  it("filtra por idioma y ordena", () => {
    expect(casesFor("es", fixture).map((c) => c.slug)).toEqual([
      "a",
      "b",
      "c",
      "d",
      "e",
      "f",
      "g",
      "h",
      "i",
    ]);
  });

  it("destacados: solo featured y máximo 7", () => {
    expect(featuredCases("es", fixture).map((c) => c.slug)).toEqual([
      "a",
      "c",
      "d",
      "e",
      "f",
      "g",
      "h",
    ]);
  });

  it("encuentra por idioma y slug", () => {
    expect(findCase("en", "a", fixture)?.locale).toBe("en");
    expect(findCase("en", "c", fixture)).toBeUndefined();
  });

  it("siguiente y anterior dan la vuelta", () => {
    expect(nextCase("es", "a", fixture)?.slug).toBe("b");
    expect(nextCase("es", "i", fixture)?.slug).toBe("a");
    expect(nextCase("en", "a", fixture)).toBeUndefined();
    expect(prevCase("es", "a", fixture)?.slug).toBe("i");
    expect(prevCase("es", "b", fixture)?.slug).toBe("a");
  });
});

describe("contenido real", () => {
  it("slugs únicos por idioma", () => {
    const keys = cases.map((c) => `${c.locale}/${c.slug}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("carrusel: sin tonos repetidos en vecinos y máximo un rojo (DESIGN.md §5.5)", () => {
    for (const locale of ["es", "en"] as const) {
      const tones = featuredCases(locale).map((c) => c.tone);
      tones.forEach((t, i) =>
        expect(t, `${locale}#${i}`).not.toBe(tones[i - 1]),
      );
      expect(tones.filter((t) => t === "rojo").length).toBeLessThanOrEqual(1);
    }
  });
});

describe("traducciones de casos", () => {
  it("cada caso existe en es y en", () => {
    const slugs = (l: string) =>
      cases
        .filter((c) => c.locale === l)
        .map((c) => c.slug)
        .sort();
    expect(slugs("en")).toEqual(slugs("es"));
  });
});
