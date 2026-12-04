import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/scripts/editor");
});

test("creates a script and keeps it after reload", async ({ page }) => {
  await page.getByRole("button", { name: "Nouveau script" }).click();
  await page.getByLabel("Titre").fill("Script E2E — lancement");
  await page.locator("form .nlmn-script-meta-grid label").filter({ hasText: "Format" }).locator("select").selectOption("YouTube long");
  await page.getByLabel("Public cible").fill("Créateurs débutants");
  await page.getByLabel("Hook / accroche").fill("Voici une accroche de test.");
  await page.getByLabel("Corps du script").fill("Première séquence. Deuxième séquence.");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByRole("status")).toContainText("enregistré");
  await expect(page.getByText("Script E2E — lancement")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Script E2E — lancement")).toBeVisible();
});

test("searches, updates and deletes a script", async ({ page }) => {
  await page.getByRole("button", { name: "Nouveau script" }).click();
  await page.getByLabel("Titre").fill("Document à modifier");
  await page.getByLabel("Corps du script").fill("Contenu initial.");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await page.getByLabel("Rechercher un script").fill("Document à modifier");
  await page.getByRole("button", { name: /Document à modifier/ }).click();
  await page.getByLabel("Titre").fill("Document modifié");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  // The search term is the old title; clear it so the renamed script remains visible.
  await page.getByLabel("Rechercher un script").fill("");
  await expect(page.getByRole("button", { name: /Document modifié/ })).toBeVisible();
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Supprimer le script" }).click();
  await expect(page.getByRole("button", { name: /Document modifié/ })).toHaveCount(0);
});
