import { test, expect } from "@playwright/test";

test("creates, filters, persists and exports a research topic", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Topic Explorer" }).click();
  await expect(page.locator("h1", { hasText: "Topic Explorer" })).toBeVisible();
  await page.getByRole("button", { name: "Nouveau sujet" }).click();
  await page.getByLabel("Sujet", { exact: true }).fill("Formats éducatifs");
  await page.getByLabel("Description et contexte").fill("Explorer les formats de vulgarisation.");
  await page.getByLabel("Questions à examiner").fill("Quels formats sont utiles ?");
  await page.getByLabel("Titre de la source").fill("Rapport de référence");
  await page.getByLabel("URL de la source").fill("https://example.org/report");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByText("Sujet enregistré localement.")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: /Formats éducatifs/ })).toBeVisible();
  await page.getByLabel("Rechercher les sujets").fill("vulgarisation");
  await expect(page.getByRole("button", { name: /Formats éducatifs/ })).toBeVisible();
  await page.getByRole("button", { name: "Exporter TXT" }).click();
});

test("rejects a non-http source URL", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Topic Explorer" }).click();
  await page.getByRole("button", { name: "Nouveau sujet" }).click();
  await page.getByLabel("Sujet", { exact: true }).fill("Sujet de test");
  await page.getByLabel("URL de la source").fill("ftp://example.org/file");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByRole("alert")).toContainText("http et https");
});
