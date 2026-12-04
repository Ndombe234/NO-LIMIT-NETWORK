import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/publishing/calendar");
});

test("creates a planned post and keeps it after reload", async ({ page }) => {
  await page.getByRole("button", { name: "Planifier un contenu" }).first().click();
  await page.getByLabel("Titre du contenu").fill("Lancement vidéo test");
  await page.getByLabel("Date de publication").fill("2026-12-12");
  await page.getByLabel("Heure de publication").fill("17:45");
  await page.locator(".nlmn-calendar-form").getByLabel("Plateforme").selectOption("YouTube");
  await page.locator(".nlmn-calendar-form").getByLabel("État").selectOption("scheduled");
  await page.getByRole("button", { name: "Ajouter au calendrier" }).click();
  await expect(page.getByRole("status")).toContainText("ajoutée au calendrier");
  await expect(page.getByText("Lancement vidéo test")).toBeVisible();
  await expect(page.locator(".nlmn-calendar-item-meta").getByText("YouTube")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Lancement vidéo test")).toBeVisible();
});

test("edits a planned post", async ({ page }) => {
  await page.getByRole("button", { name: "Planifier un contenu" }).first().click();
  await page.getByLabel("Titre du contenu").fill("Post à modifier");
  await page.getByLabel("Date de publication").fill("2026-12-13");
  await page.getByRole("button", { name: "Ajouter au calendrier" }).click();
  await page.getByRole("button", { name: "Modifier Post à modifier" }).click();
  await page.getByLabel("Titre du contenu").fill("Post modifié");
  await page.locator(".nlmn-calendar-form").getByLabel("État").selectOption("published");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByText("Post modifié")).toBeVisible();
  await expect(page.locator(".nlmn-calendar-item .nlmn-calendar-status").getByText("Publié")).toBeVisible();
});

test("filters and deletes a calendar item after confirmation", async ({ page }) => {
  await page.getByRole("button", { name: "Planifier un contenu" }).first().click();
  await page.getByLabel("Titre du contenu").fill("Publication à supprimer");
  await page.getByLabel("Date de publication").fill("2026-12-14");
  await page.locator(".nlmn-calendar-form").getByLabel("Plateforme").selectOption("Instagram");
  await page.getByRole("button", { name: "Ajouter au calendrier" }).click();
  await page.getByLabel("Filtrer par plateforme").selectOption("Instagram");
  await expect(page.getByText("Publication à supprimer")).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Supprimer Publication à supprimer" }).click();
  await expect(page.getByText("Publication à supprimer")).toHaveCount(0);
});
