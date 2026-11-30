import { test, expect } from "@playwright/test";

test("dashboard aggregates real local workspace records without inventing platform analytics", async ({ page }) => {
  await page.goto("/dashboard");
  await page.evaluate(() => {
    localStorage.setItem("nlmn.workspace-settings.v1", JSON.stringify({ language: "fr", defaultRoute: "/dashboard", compactNavigation: false, showInspector: false }));
    localStorage.setItem("nlmn.projects.v1", JSON.stringify([
      { id: "p1", name: "Projet actif", type: "Vidéo", status: "production", description: "", archived: false, createdAt: 1, updatedAt: 2 },
      { id: "p2", name: "Projet archivé", type: "Musique", status: "idea", description: "", archived: true, createdAt: 1, updatedAt: 1 }
    ]));
    localStorage.setItem("nlmn.inbox.v1", JSON.stringify([
      { id: "t1", title: "À faire", status: "todo", updatedAt: 2 },
      { id: "t2", title: "Terminée", status: "done", updatedAt: 1 }
    ]));
    localStorage.setItem("nlmn.scripts.v1", JSON.stringify([
      { id: "s1", title: "Script test", status: "draft", updatedAt: 2 }
    ]));
    localStorage.setItem("nlmn.content-calendar.v1", JSON.stringify([
      { id: "c1", title: "Post prévu", date: "2026-12-01", status: "scheduled" },
      { id: "c2", title: "Post publié", date: "2026-11-28", status: "published" }
    ]));
    localStorage.setItem("nlmn.notifications.v1", JSON.stringify([
      { id: "n1", title: "Tâche créée", createdAt: 2, read: false },
      { id: "n2", title: "Ancienne alerte", createdAt: 1, read: true }
    ]));
  });
  await page.reload();
  await expect(page.getByTestId("dashboard-workspace")).toBeVisible();
  await expect(page.locator(".nlmn-dashboard-metric").nth(0)).toContainText("1");
  await expect(page.locator(".nlmn-dashboard-metric").nth(0)).toContainText("1 archivés");
  await expect(page.locator(".nlmn-dashboard-metric").nth(1)).toContainText("1");
  await expect(page.locator(".nlmn-dashboard-metric").nth(1)).toContainText("1 terminées");
  await expect(page.locator(".nlmn-dashboard-metric").nth(2)).toContainText("1");
  await expect(page.locator(".nlmn-dashboard-metric").nth(3)).toContainText("1");
  await expect(page.locator(".nlmn-dashboard-metric").nth(4)).toContainText("0");
  await expect(page.locator(".nlmn-dashboard-metric").nth(5)).toContainText("1");
  await expect(page.getByText(/Données locales de cet appareil/)).toBeVisible();
  await expect(page.getByText(/Les vues, abonnés, revenus et performances sociales ne sont pas disponibles/)).toBeVisible();
  await page.locator(".nlmn-dashboard-metric").nth(0).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("command center shows locally stored priorities, overdue state, and recent alerts", async ({ page }) => {
  await page.goto("/dashboard");
  await page.evaluate(() => {
    localStorage.setItem("nlmn.workspace-settings.v1", JSON.stringify({ language: "fr", defaultRoute: "/dashboard", compactNavigation: false, showInspector: false }));
    localStorage.setItem("nlmn.inbox.v1", JSON.stringify([
      { id: "urgent", title: "Finaliser le montage", status: "doing", priority: "high", dueDate: "2020-01-01", updatedAt: 3 },
      { id: "normal", title: "Préparer la description", status: "todo", priority: "normal", dueDate: "2099-12-31", updatedAt: 2 },
      { id: "done", title: "Tâche terminée", status: "done", priority: "high", dueDate: "2020-01-01", updatedAt: 4 }
    ]));
    localStorage.setItem("nlmn.notifications.v1", JSON.stringify([
      { id: "new-alert", title: "Tâche ajoutée", message: "Finaliser le montage", createdAt: 200, read: false },
      { id: "old-alert", title: "Ancienne notification", message: "Archive", createdAt: 100, read: true }
    ]));
  });
  await page.reload();
  await expect(page.getByRole("heading", { name: "Priorités à traiter" })).toBeVisible();
  const taskRows = page.locator(".nlmn-dashboard-task");
  await expect(taskRows).toHaveCount(2);
  await expect(taskRows.nth(0)).toContainText("Finaliser le montage");
  await expect(taskRows.nth(0)).toContainText("En retard");
  await expect(taskRows.nth(1)).toContainText("Préparer la description");
  await expect(page.getByRole("heading", { name: "Alertes récentes" })).toBeVisible();
  await expect(page.locator(".nlmn-dashboard-alert-list")).toContainText("Tâche ajoutée");
  await expect(page.locator(".nlmn-dashboard-alert-list")).toContainText("Ancienne notification");
  await taskRows.nth(0).click();
  await expect(page).toHaveURL(/\/inbox$/);
});

test("Ctrl+K opens the command palette and can navigate to a workspace", async ({ page }) => {
  await page.goto("/dashboard");
  await page.keyboard.press("Control+k");
  const palette = page.getByRole("dialog", { name: "Palette de commandes" });
  await expect(palette).toBeVisible();
  const commandSearch = page.getByRole("textbox", { name: "Rechercher une commande" });
  await commandSearch.fill("Campaign Factory");
  await expect(palette).toContainText("Campaign Factory");
  await commandSearch.press("Enter");
  await expect(page).toHaveURL(/\/factory\/campaign-factory$/);
  await expect(page.locator("h1", { hasText: "Campaign Factory" })).toBeVisible();
});

test("workspace search still filters navigation routes", async ({ page }) => {
  await page.goto("/dashboard");
  const search = page.getByRole("textbox", { name: "Recherche globale du workspace" });
  await search.fill("Campaign Factory");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Campaign Factory");
  await search.press("Enter");
  await expect(page).toHaveURL(/\/factory\/campaign-factory$/);
});

test("command center presents honest empty states when no local tasks or alerts exist", async ({ page }) => {
  await page.goto("/dashboard");
  await page.evaluate(() => {
    localStorage.setItem("nlmn.workspace-settings.v1", JSON.stringify({ language: "fr", defaultRoute: "/dashboard", compactNavigation: false, showInspector: false }));
    localStorage.setItem("nlmn.inbox.v1", JSON.stringify([]));
    localStorage.setItem("nlmn.notifications.v1", JSON.stringify([]));
  });
  await page.reload();
  await expect(page.getByText("Aucune tâche ouverte.", { exact: false })).toBeVisible();
  await expect(page.getByText("Aucune notification locale pour le moment.", { exact: false })).toBeVisible();
  await expect(page.locator(".nlmn-dashboard-task")).toHaveCount(0);
  await expect(page.locator(".nlmn-dashboard-alert-list")).toHaveCount(0);
});


test("global workspace search finds actual local projects, tasks, scripts, and publications", async ({ page }) => {
  await page.goto("/dashboard");
  await page.evaluate(() => {
    localStorage.setItem("nlmn.workspace-settings.v1", JSON.stringify({ language: "fr", defaultRoute: "/dashboard", compactNavigation: false, showInspector: false }));
    localStorage.setItem("nlmn.projects.v1", JSON.stringify([
      { id: "search-project", name: "Documentaire des océans", type: "Vidéo", status: "production", description: "Projet de recherche", archived: false, createdAt: 1, updatedAt: 2 }
    ]));
    localStorage.setItem("nlmn.inbox.v1", JSON.stringify([
      { id: "search-task", title: "Préparer les interviews", description: "Contacter les invités", status: "todo", updatedAt: 2 }
    ]));
    localStorage.setItem("nlmn.scripts.v1", JSON.stringify([
      { id: "search-script", title: "Introduction documentaire", format: "YouTube long", objective: "Présenter les océans", updatedAt: 2 }
    ]));
    localStorage.setItem("nlmn.content-calendar.v1", JSON.stringify([
      { id: "search-calendar", title: "Publication bande-annonce", date: "2026-12-05", platform: "YouTube", status: "scheduled", notes: "Teaser documentaire" }
    ]));
    localStorage.setItem("nlmn.notifications.v1", JSON.stringify([
      { id: "search-notification", title: "Alerte planning", message: "Vérifier la date de diffusion", createdAt: 3, read: false }
    ]));
    localStorage.setItem("nlmn.trend-radar.v1", JSON.stringify([
      { id: "search-trend", topic: "Formats éducatifs océans", platform: "YouTube", evidence: "Progression observée manuellement" }
    ]));
    localStorage.setItem("nlmn.topic-explorer.v1", JSON.stringify([
      { id: "search-topic", title: "Biodiversité marine", description: "Recherche sur les récifs" }
    ]));
    localStorage.setItem("nlmn.claims-sources.v1", JSON.stringify([
      { id: "search-claim", claim: "Les océans régulent le climat", sources: [{ title: "Rapport scientifique", publisher: "Institut", excerpt: "Résumé des observations" }] }
    ]));
    localStorage.setItem("nlmn.campaigns.v1", JSON.stringify([
      { id: "search-campaign", title: "Campagne bleue", objective: "Sensibiliser au littoral", content: [{ title: "Capsule sur les mangroves" }] }
    ]));
    localStorage.setItem("nlmn.production-briefs.v1", JSON.stringify([
      { id: "search-brief", title: "Brief série marine", deliverables: "Trois épisodes" }
    ]));
    localStorage.setItem("nlmn.storyboards.v1", JSON.stringify([
      { id: "search-storyboard", title: "Storyboard des récifs", scenes: [{ title: "Plongée initiale", narration: "Découverte du récif" }] }
    ]));
  });
  await page.reload();

  const search = page.getByRole("textbox", { name: "Recherche globale du workspace" });
  await search.fill("Documentaire des océans");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Documentaire des océans");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Projet · Vidéo");
  await search.press("Enter");
  await expect(page).toHaveURL(/\/projects$/);

  await search.fill("interviews");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Préparer les interviews");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Tâche");

  await search.fill("Introduction documentaire");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Script · YouTube long");

  await search.fill("bande-annonce");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Publication · YouTube");

  await search.fill("planning");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Alerte planning");

  await search.fill("éducatifs");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Formats éducatifs océans");
  await search.fill("biodiversité");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Biodiversité marine");
  await search.fill("régulent le climat");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Les océans régulent le climat");
  await search.fill("Campagne bleue");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Campaign Factory");
  await search.fill("Trois épisodes");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Brief série marine");
  await search.fill("Plongée initiale");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Storyboard des récifs");
});


test("Command Center shows verified local integration limits and tracked incidents", async ({ page }) => {
  await page.goto("/dashboard");
  await page.evaluate(() => {
    localStorage.setItem("nlmn.workspace-settings.v1", JSON.stringify({ language: "fr", defaultRoute: "/dashboard", compactNavigation: false, showInspector: false }));
    localStorage.setItem("nlmn.operations.v1", JSON.stringify([
      { id: "op-failed", title: "Importer · audio-corrompu.mp3", category: "media", status: "failed", message: "Échec de lecture", createdAt: 300, updatedAt: 301 },
      { id: "op-ok", title: "Importer · couverture.png", category: "media", status: "succeeded", message: "Fichier ajouté", createdAt: 200, updatedAt: 201 }
    ]));
  });
  await page.reload();

  const connections = page.getByTestId("dashboard-connections");
  await expect(connections).toContainText("Fournisseurs IA et API");
  await expect(connections).toContainText("Non connecté");
  await expect(connections).toContainText("Agents IA");
  await expect(connections).toContainText("Inactifs ici");
  await expect(connections).toContainText("Quotas & consommation API");
  await expect(connections).toContainText("Non mesurés");
  await expect(connections).toContainText("Publication sociale");
  await expect(connections).toContainText("Manuelle");
  await expect(connections).toContainText("Planification et exécution automatique");
  await expect(connections).toContainText("aucun moteur ne lance les tâches ou publications");
  await expect(page.locator(".nlmn-dashboard-integrity")).toContainText("Les dates du calendrier sont éditoriales");
  await expect(connections).toContainText("IndexedDB");

  const operations = page.getByTestId("dashboard-operations");
  await expect(operations).toContainText("1 incident(s)");
  await expect(operations).toContainText("Importer · audio-corrompu.mp3");
  await expect(operations).toContainText("Échec");
  await expect(operations).toContainText("Importer · couverture.png");
  await expect(operations).toContainText("Réussi");
  await expect(operations).toContainText("Les rendus et traitements multimédias avancés ne sont pas encore suivis");
});


test("Command Center panel preferences are saved and restored locally", async ({ page }) => {
  await page.goto("/dashboard");
  await page.getByRole("button", { name: "Paramètres" }).click();
  const showConnections = page.getByRole("checkbox", { name: "Afficher l'état des connexions" });
  await expect(showConnections).toBeChecked();
  await showConnections.uncheck();
  await expect(page.getByTestId("dashboard-connections")).toHaveCount(0);
  await page.reload();
  await expect(page.getByTestId("dashboard-connections")).toHaveCount(0);
  await page.getByRole("button", { name: "Paramètres" }).click();
  await page.getByRole("checkbox", { name: "Afficher l'état des connexions" }).check();
  await expect(page.getByTestId("dashboard-connections")).toBeVisible();
});


test("full user journey creates local work, adds media, and verifies it in Command Center", async ({ page }) => {
  await page.goto("/dashboard");

  await page.getByRole("button", { name: "Projects", exact: true }).click();
  await page.getByRole("button", { name: "Nouveau projet" }).click();
  await page.getByLabel("Nom du projet").fill("NLMN parcours utilisateur");
  await page.getByLabel("Description").fill("Projet créé pendant le parcours de validation M01.");
  await page.getByRole("button", { name: "Créer le projet" }).click();
  await expect(page.getByRole("heading", { name: "NLMN parcours utilisateur" })).toBeVisible();

  await page.getByRole("button", { name: "Inbox / tâches récentes", exact: true }).click();
  await page.getByRole("button", { name: "Nouvelle tâche" }).click();
  await page.getByLabel("Titre").fill("Vérifier le pack de publication");
  await page.getByLabel("Description").fill("Contrôle final du parcours utilisateur.");
  await page.getByLabel("Priorité").selectOption("high");
  await page.getByRole("button", { name: "Créer la tâche" }).click();
  await expect(page.getByRole("button", { name: "Vérifier le pack de publication", exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Media Assets", exact: true }).click();
  await page.locator('input[aria-label="Sélectionner des fichiers médias"]').setInputFiles({
    name: "nlmn-parcours-validation.png",
    mimeType: "image/png",
    buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p8sAAAAASUVORK5CYII=", "base64")
  });
  await expect(page.getByText("nlmn-parcours-validation.png")).toBeVisible();

  await page.getByRole("button", { name: "Dashboard", exact: true }).click();
  await expect(page.getByTestId("dashboard-workspace")).toBeVisible();
  await expect(page.locator(".nlmn-dashboard-metric").nth(0)).toContainText("1");
  await expect(page.locator(".nlmn-dashboard-metric").nth(1)).toContainText("1");
  await expect(page.locator(".nlmn-dashboard-metric").nth(4)).toContainText("1");
  await expect(page.locator(".nlmn-dashboard-task-list")).toContainText("Vérifier le pack de publication");

  const search = page.getByRole("textbox", { name: "Recherche globale du workspace" });
  await search.fill("NLMN parcours utilisateur");
  await expect(page.locator(".nlmn-search-popover")).toContainText("NLMN parcours utilisateur");
  await search.fill("Vérifier le pack de publication");
  await expect(page.locator(".nlmn-search-popover")).toContainText("Vérifier le pack de publication");
  await search.fill("nlmn-parcours-validation");
  await expect(page.locator(".nlmn-search-popover")).toContainText("nlmn-parcours-validation.png");
});

test("Command Center reports a media storage read failure without hiding the rest of the dashboard", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "indexedDB", { configurable: true, get: () => undefined });
  });
  await page.goto("/dashboard");
  await expect(page.getByTestId("dashboard-workspace")).toBeVisible();
  await expect(page.getByText("La bibliothèque média n'a pas pu être lue dans ce navigateur.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Priorités à traiter" })).toBeVisible();
  await expect(page.getByTestId("dashboard-connections")).toContainText("Non connecté");
});
