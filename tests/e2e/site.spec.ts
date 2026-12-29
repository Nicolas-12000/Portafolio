import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("vuelve de un caso sin dejar la página anterior en el DOM", async ({
  page,
}) => {
  await page.goto("/#about");
  await expect(page.locator("#about-title")).toBeVisible();
  await page.getByRole("link", { name: /^2026 Cfarma/ }).click();
  await expect(page).toHaveURL(/\/casos\/cfarma$/);
  await page.getByRole("link", { name: "Nicolás García" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".case-page")).toHaveCount(0);
  await expect(page.locator("h1")).toHaveCount(1);
});

test("la raíz redirige al idioma y la portada se entiende", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  await expect(page).not.toHaveURL(/\/es(\/|$)/);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("#cases-track li").first()).toBeVisible();
});

test("cambia de tema y lo recuerda", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/dark/);
  await page.getByRole("button", { name: "Cambiar tema" }).click();
  await expect(html).toHaveClass(/dark/);
  await page.reload();
  await expect(html).toHaveClass(/dark/);
});

test("cambia de idioma conservando la ruta", async ({ page }) => {
  await page.goto("/proyectos");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/proyectos$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("⌘K abre la paleta y navega solo con teclado", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "atajo de teclado de escritorio");
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("ControlOrMeta+k");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.type("cfarma");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/casos\/cfarma$/);
  await expect(dialog).toBeHidden();
});

test("en móvil el menú abre la paleta", async ({ page, isMobile }) => {
  test.skip(!isMobile, "solo móvil");
  await page.goto("/");
  await page.getByRole("button", { name: "Menú" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("Text Pressure cambia el peso cerca del puntero", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "solo con puntero fino");
  await page.goto("/");
  const name = page.locator("footer p[aria-hidden]");
  await name.scrollIntoViewIfNeeded();
  const first = name.locator("[data-char]").first();
  await expect(first).toBeAttached();
  const box = (await first.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await expect(first).toHaveAttribute("style", /"wght" 7\d\d/);
});

for (const path of ["/", "/en", "/casos/pilo", "/casos/matias", "/proyectos"]) {
  test(`axe sin violaciones serias en ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    // Revela todo para que axe mida colores reales, no la opacidad de entrada.
    await page.evaluate(() =>
      document
        .querySelectorAll<HTMLElement>(".reveal")
        .forEach((e) => (e.dataset.shown = "")),
    );
    const { violations } = await new AxeBuilder({ page })
      .exclude("footer p[aria-hidden]") // nombre decorativo, casi invisible a propósito (DESIGN.md §5.8)
      .analyze();
    const serious = violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(
      serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`),
    ).toEqual([]);
  });
}

test("las flechas desplazan el carrusel también en pantallas anchas", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("/");
  const track = page.locator("#cases-track");
  // Espera a que el bucle centre el carrusel y deje de acomodarse (fuentes, snap).
  const settled = () =>
    track.evaluate(
      (e) =>
        new Promise<number>((r) => {
          const a = e.scrollLeft;
          setTimeout(() => r(a > 0 && a === e.scrollLeft ? a : -1), 300);
        }),
    );
  await expect.poll(settled).toBeGreaterThan(0);
  const start = await settled();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect
    .poll(() => track.evaluate((e) => e.scrollLeft))
    .toBeGreaterThan(start);
});

test("el carrusel da la vuelta hacia la izquierda", async ({ page }) => {
  await page.goto("/");
  const prev = page.getByRole("button", { name: "Anterior" });
  await expect(prev).toBeEnabled();
  await prev.click();
  // Las copias del bucle quedan fuera del árbol accesible: solo cuentan los casos reales.
  await expect(
    page.locator("#cases-track > li:not([aria-hidden])"),
  ).not.toHaveCount(0);
});

test("el correo del pie se puede copiar", async ({
  page,
  context,
  isMobile,
}) => {
  test.skip(isMobile, "permisos de portapapeles solo en escritorio");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copiar correo" }).click();
  await expect(
    page.locator("footer [aria-live]").filter({ hasText: "Copiado" }),
  ).toHaveCount(1);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "nicolas.garcia.pasmino@gmail.com",
  );
});

for (const width of [1440, 1024]) {
  test(`nada tapa los enlaces del pie a ${width} px`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "anchos de escritorio");
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    // trial: verifica que el clic llegaría al elemento sin hacerlo.
    for (const el of await page
      .locator("footer a:visible, footer button:visible")
      .all())
      await el.click({ trial: true, timeout: 2000 });
  });
}
