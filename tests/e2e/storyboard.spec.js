import {test,expect} from "@playwright/test";
test.beforeEach(async({page})=>{await page.goto("/factory/storyboard");});
test("creates a storyboard, adds ordered production shots and persists after reload",async({page})=>{
 await page.getByLabel("Nom du storyboard").fill("Clip lancement");await page.getByRole("button",{name:"Créer"}).click();
 await page.getByLabel("Nom du plan").fill("Plan d'ouverture");await page.getByLabel("Description visuelle").fill("Vue aérienne de la ville.");await page.getByLabel("Narration / dialogue").fill("Bienvenue dans le projet.");await page.getByLabel("Durée estimée (secondes)").fill("12");await page.getByRole("button",{name:"Ajouter le plan"}).click();
 await expect(page.getByRole("status")).toContainText("Plan enregistré");await expect(page.locator(".nlmn-storyboard-scene").getByText("Plan d'ouverture")).toBeVisible();await expect(page.getByText(/12 secondes estimées/)).toBeVisible();await page.reload();await expect(page.getByRole("heading",{name:"Clip lancement"})).toBeVisible();await expect(page.locator(".nlmn-storyboard-scene").getByText("Plan d'ouverture")).toBeVisible();
});
test("rejects an empty project title and supports editing and deleting a shot",async({page})=>{
 await page.getByRole("button",{name:"Créer"}).click();await expect(page.getByRole("alert")).toContainText("titre");
 await page.getByLabel("Nom du storyboard").fill("Projet test");await page.getByRole("button",{name:"Créer"}).click();await page.getByLabel("Nom du plan").fill("Plan test");await page.getByRole("button",{name:"Ajouter le plan"}).click();
 await page.getByRole("button",{name:"Modifier"}).click();await page.getByLabel("Nom du plan").fill("Plan modifié");await page.getByRole("button",{name:"Enregistrer les modifications"}).click();await expect(page.getByText("Plan modifié")).toBeVisible();
 await page.getByRole("button",{name:"Supprimer le plan Plan modifié"}).click();await expect(page.getByText("Aucun plan pour le moment.",{exact:false})).toBeVisible();await expect(page.locator(".nlmn-storyboard-scene").getByText("Plan modifié")).toHaveCount(0);
});
