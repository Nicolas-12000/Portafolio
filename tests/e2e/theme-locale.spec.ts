import { expect, test } from "@playwright/test";

test("sin elección guardada sigue el estándar del sitio y el sistema", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.removeItem("theme"));
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);

  await page.addInitScript(() => localStorage.removeItem("theme"));
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/dark/);
});

test("cambiar de idioma conserva el tema elegido", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Cambiar tema" }).click();
  const html = page.locator("html");
  await expect(html).toHaveClass(/dark/);
  await page.getByRole("link", { name: "Ver en inglés" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(html).toHaveClass(/dark/);
});
