import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.removeItem("nlmn.projects.v1"));
  await page.goto("/projects");
});

test("creates a project and keeps it after reload", async ({ page }) => {
  await page.getByRole("button", { name: "Nouveau projet" }).click();
  await page.getByLabel("Nom du projet").fill("Clip de test");
  await page.locator(".nlmn-project-form select").nth(0).selectOption("Vidéo");
  await page.locator(".nlmn-project-form select").nth(1).selectOption("production");
  await page.locator(".nlmn-project-form textarea").fill("Clip de démonstration pour valider le workflow.");
  await page.getByRole("button", { name: "Créer le projet" }).click();

  await expect(page.getByRole("heading", { name: "Clip de test" })).toBeVisible();
  await expect(page.getByText("En production")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Clip de test" })).toBeVisible();
});

test("edits project details", async ({ page }) => {
  await page.getByRole("button", { name: "Nouveau projet" }).click();
  await page.getByLabel("Nom du projet").fill("Brouillon");
  await page.getByRole("button", { name: "Créer le projet" }).click();

  await page.getByRole("button", { name: "Modifier Brouillon" }).click();
  await page.getByLabel("Nom du projet").fill("Projet modifié");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByRole("heading", { name: "Projet modifié" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Brouillon" })).toHaveCount(0);
});

test("archives and restores a project without deleting it", async ({ page }) => {
  await page.getByRole("button", { name: "Nouveau projet" }).click();
  await page.getByLabel("Nom du projet").fill("Projet à archiver");
  await page.getByRole("button", { name: "Créer le projet" }).click();

  await page.getByRole("button", { name: "Archiver Projet à archiver" }).click();
  await expect(page.getByRole("heading", { name: "Projet à archiver" })).toHaveCount(0);
  await page.getByRole("button", { name: /Archives/ }).click();
  await expect(page.getByRole("heading", { name: "Projet à archiver" })).toBeVisible();

  await page.getByRole("button", { name: "Réactiver Projet à archiver" }).click();
  await page.getByRole("button", { name: /Actifs/ }).click();
  await expect(page.getByRole("heading", { name: "Projet à archiver" })).toBeVisible();
});

test("searches projects by description", async ({ page }) => {
  await page.getByRole("button", { name: "Nouveau projet" }).click();
  await page.getByLabel("Nom du projet").fill("Production alpha");
  await page.getByLabel("Description").fill("Documentaire musical");
  await page.getByRole("button", { name: "Créer le projet" }).click();

  await page.getByRole("textbox", { name: "Rechercher un projet" }).fill("musical");
  await expect(page.getByRole("heading", { name: "Production alpha" })).toBeVisible();
  await page.getByRole("textbox", { name: "Rechercher un projet" }).fill("introuvable");
  await expect(page.getByText("Aucun résultat")).toBeVisible();
});
