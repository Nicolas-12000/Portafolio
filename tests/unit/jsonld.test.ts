import { describe, expect, it } from "vitest";
import { nameVariants } from "@/lib/jsonld";

describe("nameVariants", () => {
  it("cubre segundo nombre, apellidos y versión sin tildes, sin repetir", () => {
    const v = nameVariants();
    expect(v).toContain("Nicolás Alejandro García Pasmiño");
    expect(v).toContain("Nicolás García Pasmiño");
    expect(v).toContain("Nicolas Garcia Pasmino");
    expect(v).toContain("Nicolas Garcia");
    expect(new Set(v).size).toBe(v.length);
    expect(v).not.toContain("Nicolás García"); // ya es `name`
  });
});
