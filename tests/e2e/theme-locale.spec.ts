import { expect, test } from "@playwright/test";

test("cambiar de idioma conserva el tema elegido", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/es");
  await page.getByRole("button", { name: "Cambiar tema" }).click();
  const html = page.locator("html");
  await expect(html).toHaveClass(/dark/);
  await page.getByRole("link", { name: "Ver en inglés" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(html).toHaveClass(/dark/);
});
