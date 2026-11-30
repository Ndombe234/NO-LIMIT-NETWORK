import { persistTrackedValue } from "./operations-model.js";
export const PROJECT_STORAGE_KEY = "nlmn.projects.v1";

export const PROJECT_TYPES = ["Vidéo", "Short / Reel", "Musique", "Podcast", "Campagne", "Autre"];
export const PROJECT_STATUSES = [
  { value: "idea", label: "Idée" },
  { value: "planned", label: "Planifié" },
  { value: "production", label: "En production" },
  { value: "ready", label: "Prêt à publier" }
];

function createId() {
  return globalThis.crypto?.randomUUID?.() || `project-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function readProjects(storage = globalThis.localStorage) {
  try {
    const value = JSON.parse(storage?.getItem(PROJECT_STORAGE_KEY) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item) =>
      item && typeof item.id === "string" && typeof item.name === "string" &&
      typeof item.updatedAt === "number"
    );
  } catch {
    return [];
  }
}

export function persistProjects(projects, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, PROJECT_STORAGE_KEY, projects, { title: "Enregistrer les projets", category: "projects" });
}

export function createProject(projects, input, now = Date.now(), id = createId()) {
  const name = String(input.name || "").trim();
  if (!name) throw new Error("Le nom du projet est obligatoire.");
  if (name.length > 90) throw new Error("Le nom du projet ne peut pas dépasser 90 caractères.");
  const type = PROJECT_TYPES.includes(input.type) ? input.type : "Autre";
  const status = PROJECT_STATUSES.some((item) => item.value === input.status) ? input.status : "idea";
  const description = String(input.description || "").trim().slice(0, 500);
  return [{ id, name, type, status, description, archived: false, createdAt: now, updatedAt: now }, ...projects];
}

export function updateProject(projects, id, input, now = Date.now()) {
  const name = String(input.name || "").trim();
  if (!name) throw new Error("Le nom du projet est obligatoire.");
  if (name.length > 90) throw new Error("Le nom du projet ne peut pas dépasser 90 caractères.");
  return projects.map((project) => project.id !== id ? project : {
    ...project,
    name,
    type: PROJECT_TYPES.includes(input.type) ? input.type : project.type,
    status: PROJECT_STATUSES.some((item) => item.value === input.status) ? input.status : project.status,
    description: String(input.description || "").trim().slice(0, 500),
    updatedAt: now
  });
}

export function setProjectArchived(projects, id, archived, now = Date.now()) {
  return projects.map((project) => project.id === id ? { ...project, archived: Boolean(archived), updatedAt: now } : project);
}

export function filterProjects(projects, filter = "active", query = "") {
  const normalized = query.trim().toLocaleLowerCase();
  return projects.filter((project) => {
    if (filter === "active" && project.archived) return false;
    if (filter === "archived" && !project.archived) return false;
    return !normalized || `${project.name} ${project.type} ${project.description}`.toLocaleLowerCase().includes(normalized);
  }).sort((a, b) => b.updatedAt - a.updatedAt);
}
