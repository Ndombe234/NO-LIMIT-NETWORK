import { test, expect } from "@playwright/test";
test.beforeEach(async ({page})=>{await page.goto("/inbox");});
test("creates task, persists after reload, completes and filters it",async({page})=>{
 await page.getByRole("button",{name:"Nouvelle tâche"}).click();
 await page.getByLabel("Titre").fill("Préparer la publication");
 await page.getByLabel("Description").fill("Finaliser le pack vidéo.");
 await page.getByLabel("Priorité").selectOption("high");
 await page.getByRole("button",{name:"Créer la tâche"}).click();
 await expect(page.getByRole("button",{name:"Préparer la publication",exact:true})).toBeVisible();
 await page.reload();
 await expect(page.getByRole("button",{name:"Préparer la publication",exact:true})).toBeVisible();
 await page.getByRole("button",{name:"Terminer Préparer la publication"}).click();
 await page.getByRole("button",{name:/Terminées/}).click();
 await expect(page.getByRole("button",{name:"Préparer la publication",exact:true})).toBeVisible();
});
test("rejects empty task title through required field",async({page})=>{
 await page.getByRole("button",{name:"Nouvelle tâche"}).click();
 await expect(page.getByRole("button",{name:"Créer la tâche"})).toBeVisible();
 await expect(page.getByLabel("Titre")).toHaveAttribute("required","");
});
test("searches and deletes tasks",async({page})=>{
 await page.getByRole("button",{name:"Nouvelle tâche"}).click();
 await page.getByLabel("Titre").fill("Tâche à supprimer");
 await page.getByRole("button",{name:"Créer la tâche"}).click();
 await page.getByLabel("Rechercher une tâche").fill("supprimer");
 await expect(page.getByRole("button",{name:"Tâche à supprimer",exact:true})).toBeVisible();
 await page.getByRole("button",{name:"Supprimer Tâche à supprimer"}).click();
 await expect(page.getByRole("status")).toContainText("Tâche supprimée.");
 await page.getByLabel("Rechercher une tâche").fill("");
 await expect(page.getByText("Aucune tâche à traiter")).toBeVisible();
});