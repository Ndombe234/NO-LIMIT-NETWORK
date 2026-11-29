import { test, expect } from "@playwright/test";

test("saves workspace preferences locally and applies the default landing route", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Paramètres" }).click();
  await page.getByLabel("Langue préférée").selectOption("en");
  await page.getByLabel("Page d'ouverture").selectOption("/inbox");
  await page.getByLabel("Navigation compacte").check();
  await page.getByLabel("Afficher l'inspecteur").uncheck();

  await expect(page.locator(".nlmn-sidebar")).toHaveClass(/is-collapsed/);
  await expect(page.getByRole("button", { name: "Afficher l'inspecteur" })).toBeVisible();
  await page.goto("/");
  await expect(page).toHaveURL(/\/inbox$/);
  await expect(page.getByRole("heading", { name: "Inbox & tâches" })).toBeVisible();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("nlmn.workspace-settings.v1")));
  expect(saved).toMatchObject({ language: "en", defaultRoute: "/inbox", compactNavigation: true, showInspector: false });
});
