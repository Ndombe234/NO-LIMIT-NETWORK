import { test, expect } from "@playwright/test";

const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p8sAAAAASUVORK5CYII=", "base64");

test.beforeEach(async ({ page }) => {
  await page.goto("/library/media-assets");
});

test("imports an image into IndexedDB and keeps it after reload", async ({ page }) => {
  await page.locator('input[aria-label="Sélectionner des fichiers médias"]').setInputFiles({
    name: "cover-test.png",
    mimeType: "image/png",
    buffer: png
  });
  await expect(page.getByRole("status")).toContainText("1 fichier");
  await expect(page.getByText("cover-test.png")).toBeVisible();
  await expect(page.locator(".nlmn-media-preview img")).toBeVisible();
  const importOperation = await page.evaluate(() => JSON.parse(localStorage.getItem("nlmn.operations.v1") || "[]")[0]);
  expect(importOperation.title).toContain("cover-test.png");
  expect(importOperation.status).toBe("succeeded");
  await page.reload();
  await expect(page.getByText("cover-test.png")).toBeVisible();
  await expect(page.locator(".nlmn-media-preview img")).toBeVisible();
});

test("filters the media library by type and filename", async ({ page }) => {
  await page.locator('input[aria-label="Sélectionner des fichiers médias"]').setInputFiles([
    { name: "cover-filter.png", mimeType: "image/png", buffer: png },
    { name: "audio-filter.mp3", mimeType: "audio/mpeg", buffer: Buffer.from("ID3") }
  ]);
  await expect(page.getByText("2 fichier(s) ajouté(s)")).toBeVisible();
  await page.getByRole("button", { name: /Images/ }).click();
  await expect(page.getByText("cover-filter.png")).toBeVisible();
  await expect(page.getByText("audio-filter.mp3")).toHaveCount(0);
  await page.getByRole("textbox", { name: "Rechercher un média" }).fill("cover-filter");
  await expect(page.getByText("cover-filter.png")).toBeVisible();
});

test("deletes a media asset only after confirmation", async ({ page }) => {
  await page.locator('input[aria-label="Sélectionner des fichiers médias"]').setInputFiles({
    name: "delete-me.png",
    mimeType: "image/png",
    buffer: png
  });
  await expect(page.getByText("delete-me.png")).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Supprimer delete-me.png" }).click();
  await expect(page.getByText("delete-me.png")).toHaveCount(0);
  const deleteOperation = await page.evaluate(() => JSON.parse(localStorage.getItem("nlmn.operations.v1") || "[]")[0]);
  expect(deleteOperation.title).toContain("delete-me.png");
  expect(deleteOperation.status).toBe("succeeded");
  await page.reload();
  await expect(page.getByText("Ta bibliothèque est vide")).toBeVisible();
});


test("global workspace search finds media assets stored in IndexedDB", async ({ page }) => {
  await page.locator('input[aria-label="Sélectionner des fichiers médias"]').setInputFiles({
    name: "campaign-thumbnail-search.png",
    mimeType: "image/png",
    buffer: png
  });
  await expect(page.getByText("campaign-thumbnail-search.png")).toBeVisible();

  const search = page.getByRole("textbox", { name: "Recherche globale du workspace" });
  await search.fill("campaign-thumbnail-search");
  await expect(page.locator(".nlmn-search-popover")).toContainText("campaign-thumbnail-search.png");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Media · image/png");
});
