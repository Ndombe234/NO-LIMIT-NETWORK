import { persistTrackedValue } from "./operations-model.js";
export const SCRIPT_STORAGE_KEY = "nlmn.scripts.v1";
export const SCRIPT_FORMATS = ["YouTube long", "Short / Reel", "TikTok", "Podcast", "Publicité", "Autre"];
export const SCRIPT_STATUSES = [
  { value: "draft", label: "Brouillon" },
  { value: "review", label: "À relire" },
  { value: "approved", label: "Validé" }
];

const makeId = () => globalThis.crypto?.randomUUID?.() || "script-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);

export function readScripts(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage?.getItem(SCRIPT_STORAGE_KEY) || "[]");
    if (!Array.isArray(data)) return [];
    return data.filter((s) => s && typeof s.id === "string" && typeof s.title === "string" && typeof s.updatedAt === "number");
  } catch { return []; }
}

export function persistScripts(items, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, SCRIPT_STORAGE_KEY, items, { title: "Enregistrer les scripts", category: "scripts" });
}

export function createScript(items, input, now = Date.now(), id = makeId()) {
  const title = String(input.title || "").trim();
  if (!title) throw new Error("Le titre du script est obligatoire.");
  if (title.length > 120) throw new Error("Le titre ne peut pas dépasser 120 caractères.");
  const script = {
    id, title, format: SCRIPT_FORMATS.includes(input.format) ? input.format : "YouTube long",
    status: SCRIPT_STATUSES.some((s) => s.value === input.status) ? input.status : "draft",
    objective: String(input.objective || "").trim().slice(0, 500),
    audience: String(input.audience || "").trim().slice(0, 300),
    hook: String(input.hook || "").slice(0, 3000),
    body: String(input.body || "").slice(0, 30000),
    ending: String(input.ending || "").slice(0, 3000),
    notes: String(input.notes || "").slice(0, 3000),
    createdAt: now, updatedAt: now
  };
  return [script, ...items];
}

export function updateScript(items, id, input, now = Date.now()) {
  const current = items.find((s) => s.id === id);
  if (!current) throw new Error("Ce script n'existe plus.");
  const title = String(input.title || "").trim();
  if (!title) throw new Error("Le titre du script est obligatoire.");
  if (title.length > 120) throw new Error("Le titre ne peut pas dépasser 120 caractères.");
  return items.map((s) => s.id !== id ? s : {
    ...s, title, format: SCRIPT_FORMATS.includes(input.format) ? input.format : s.format,
    status: SCRIPT_STATUSES.some((v) => v.value === input.status) ? input.status : s.status,
    objective: String(input.objective || "").trim().slice(0, 500),
    audience: String(input.audience || "").trim().slice(0, 300),
    hook: String(input.hook || "").slice(0, 3000),
    body: String(input.body || "").slice(0, 30000),
    ending: String(input.ending || "").slice(0, 3000),
    notes: String(input.notes || "").slice(0, 3000), updatedAt: now
  });
}

export function deleteScript(items, id) { return items.filter((s) => s.id !== id); }
export function searchScripts(items, query = "", status = "all") {
  const q = query.trim().toLocaleLowerCase();
  return items.filter((s) => (status === "all" || s.status === status) &&
    (!q || [s.title, s.format, s.objective, s.audience, s.hook, s.body].join(" ").toLocaleLowerCase().includes(q)))
    .sort((a, b) => b.updatedAt - a.updatedAt);
}
export function countWords(value = "") { return String(value).trim().split(/\s+/).filter(Boolean).length; }
