import {test,expect} from "@playwright/test";
test("creates, edits, persists and exports a production brief",async({page})=>{
 await page.goto("/factory/production-brief");
 await page.getByRole("button",{name:"Nouveau brief"}).click();
 await page.getByLabel("Titre du brief").fill("Lancement épisode 01");
 await page.getByLabel("Objectif de production").fill("Présenter la nouvelle série.");
 await page.getByLabel("Public cible").fill("Public débutant.");
 await page.getByLabel("Livrables attendus").fill("Vidéo principale et miniature.");
 await page.getByRole("button",{name:"Enregistrer"}).click();
 await expect(page.getByRole("status")).toContainText("Brief enregistré");
 await expect(page.getByRole("button",{name:/Lancement épisode 01/})).toBeVisible();
 await page.reload();
 await expect(page.getByRole("button",{name:/Lancement épisode 01/})).toBeVisible();
 await page.getByRole("button",{name:/Lancement épisode 01/}).click();
 await page.getByLabel("Titre du brief").fill("Lancement épisode 01 — révisé");
 await page.getByRole("button",{name:"Enregistrer"}).click();
 await expect(page.getByRole("status")).toContainText("Brief enregistré");
 await expect(page.getByRole("button",{name:"Exporter TXT"})).toBeVisible();
});
