import { test, expect } from "@playwright/test";
test("creates, filters, persists and exports a documented trend observation",async({page})=>{
 await page.goto("/discovery/trend-radar");
 await expect(page.locator("h1").filter({hasText:"Trend Radar"})).toBeVisible();
 await expect(page.getByText(/aucune tendance n'est récupérée en direct/i)).toBeVisible();
 await page.getByRole("button",{name:/nouvelle observation/i}).click();
 await page.getByLabel("Sujet ou signal observé").fill("Format vertical avec narration");
 await page.getByLabel("Plateforme",{exact:true}).selectOption("TikTok");
 await page.getByLabel("Date d'observation").fill("2026-11-29");
 await page.getByLabel("Titre de la source").fill("Publication de référence");
 await page.getByLabel("URL de la source").fill("https://example.org/trend");
 await page.getByLabel("Éléments observés").fill("Observation consignée pour test.");
 await page.getByRole("button",{name:/enregistrer/i}).click();
 await expect(page.getByText("Observation enregistrée localement.")).toBeVisible();
 await page.reload();
 await expect(page.getByText("Format vertical avec narration")).toBeVisible();
 await page.getByLabel("Rechercher les observations").fill("vertical");
 await expect(page.getByText("Format vertical avec narration")).toBeVisible();
 await page.getByRole("button",{name:/exporter txt/i}).click();
});
test("rejects a non-http source URL",async({page})=>{
 await page.goto("/discovery/trend-radar");
 await page.getByRole("button",{name:/nouvelle observation/i}).click();
 await page.getByLabel("Sujet ou signal observé").fill("Signal invalide");
 await page.getByLabel("URL de la source").fill("ftp://example.org/file");
 await page.getByRole("button",{name:/enregistrer/i}).click();
 await expect(page.getByRole("alert")).toContainText(/http et https/i);
});
