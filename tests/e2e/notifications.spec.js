import { test, expect } from "@playwright/test";

test("task events appear in the local notification center and can be read or cleared", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => { localStorage.removeItem("nlmn.notifications.v1"); localStorage.removeItem("nlmn.inbox.v1"); });
  await page.goto("/inbox");
  await page.getByRole("button", { name: "Nouvelle tâche" }).click();
  await page.getByLabel("Titre").fill("Préparer le montage");
  await page.getByRole("button", { name: "Créer la tâche" }).click();
  await expect(page.getByRole("button", { name: "Ouvrir les notifications" })).toContainText("1");
  await page.getByRole("button", { name: "Ouvrir les notifications" }).click();
  const notificationPanel = page.getByLabel("Panneau d'information");
  await expect(notificationPanel.getByText("Nouvelle tâche créée")).toBeVisible();
  await expect(notificationPanel.getByText("Préparer le montage")).toBeVisible();
  await page.getByRole("button", { name: "Marquer comme lue : Nouvelle tâche créée" }).click();
  await expect(page.locator(".nlmn-notification-badge")).toHaveCount(0);
  await page.getByRole("button", { name: "Tout effacer" }).click();
  await expect(page.getByText("Aucune notification")).toBeVisible();
});
