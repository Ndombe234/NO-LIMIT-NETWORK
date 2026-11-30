import { test, expect } from "@playwright/test";

test("password recovery sends a Supabase recovery email without exposing account existence", async ({ page }) => {
  let recoveryRequest = null;

  await page.route("https://nlmn-auth-test.supabase.co/**", async (route) => {
    const request = route.request();
    const url = new URL(request.url());

    if (url.pathname.endsWith("/auth/v1/recover")) {
      recoveryRequest = {
        method: request.method(),
        email: request.postDataJSON()?.email,
        redirectTo: url.searchParams.get("redirect_to")
      };
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({})
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({})
    });
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Connexion sécurisée" })).toBeVisible();
  await page.getByRole("button", { name: "Mot de passe oublié ?" }).click();
  await expect(page.getByRole("heading", { name: "Réinitialiser le mot de passe" })).toBeVisible();

  await page.getByLabel("Adresse e-mail").fill("test-owner@example.com");
  await page.getByRole("button", { name: "Envoyer le lien de réinitialisation" }).click();

  await expect(page.getByRole("status")).toContainText("Si cette adresse correspond à un compte");
  expect(recoveryRequest).toEqual({
    method: "POST",
    email: "test-owner@example.com",
    redirectTo: "http://127.0.0.1:4174"
  });
});

test("password recovery screen requires a valid email address", async ({ page }) => {
  await page.route("https://nlmn-auth-test.supabase.co/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({})
    });
  });

  await page.goto("/");
  await page.getByRole("button", { name: "Mot de passe oublié ?" }).click();
  await page.getByRole("button", { name: "Envoyer le lien de réinitialisation" }).click();
  await expect(page.getByRole("heading", { name: "Réinitialiser le mot de passe" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveCount(0);
});
