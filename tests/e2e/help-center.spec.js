import { test, expect } from "@playwright/test";

test("opens searchable help guides and filters by topic", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Aide et informations" }).click();
  await expect(page.getByRole("heading", { name: "Créer et suivre une tâche" })).toBeVisible();
  await page.getByLabel("Rechercher dans l'aide").fill("publication");
  await expect(page.getByRole("heading", { name: "Publication sur les réseaux" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Organiser un projet" })).toHaveCount(0);
  await page.getByLabel("Rechercher dans l'aide").fill("terme-inexistant");
  await expect(page.locator(".nlmn-help-article")).toHaveCount(0);
});
