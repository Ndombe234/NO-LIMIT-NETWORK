import { persistTrackedValue } from "./operations-model.js";
export const CALENDAR_STORAGE_KEY = "nlmn.content-calendar.v1";
export const CALENDAR_PLATFORMS = ["YouTube", "TikTok", "Instagram", "Facebook", "X", "Threads", "Pinterest", "LinkedIn", "Autre"];
export const CALENDAR_STATUSES = [
  { value: "idea", label: "Idée" },
  { value: "ready", label: "Prêt" },
  { value: "scheduled", label: "Planifié" },
  { value: "published", label: "Publié" }
];

function makeId() {
  return globalThis.crypto?.randomUUID?.() || "post-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
}

export function readCalendarItems(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage?.getItem(CALENDAR_STORAGE_KEY) || "[]");
    if (!Array.isArray(data)) return [];
    return data.filter((item) => item && typeof item.id === "string" &&
      typeof item.title === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.date));
  } catch { return []; }
}

export function persistCalendarItems(items, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, CALENDAR_STORAGE_KEY, items, { title: "Enregistrer le calendrier éditorial", category: "calendar" });
}

export function createCalendarItem(items, input, id = makeId()) {
  const title = String(input.title || "").trim();
  if (!title) throw new Error("Le titre du contenu est obligatoire.");
  if (title.length > 120) throw new Error("Le titre ne peut pas dépasser 120 caractères.");
  const date = String(input.date || "");
  const parts = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const validDate = parts && new Date(Date.UTC(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))).toISOString().slice(0, 10) === date;
  if (!validDate) {
    throw new Error("Choisis une date de publication valide.");
  }
  const platform = CALENDAR_PLATFORMS.includes(input.platform) ? input.platform : "Autre";
  const status = CALENDAR_STATUSES.some((item) => item.value === input.status) ? input.status : "idea";
  const time = /^([01]\d|2[0-3]):[0-5]\d$/.test(input.time || "") ? input.time : "";
  const notes = String(input.notes || "").trim().slice(0, 500);
  return [{ id, title, date, time, platform, status, notes, createdAt: Date.now(), updatedAt: Date.now() }, ...items];
}

export function updateCalendarItem(items, id, input) {
  const existing = items.find((item) => item.id === id);
  if (!existing) throw new Error("Ce contenu n'existe plus.");
  const updated = createCalendarItem([], input, id)[0];
  return items.map((item) => item.id === id ? { ...existing, ...updated, createdAt: existing.createdAt, updatedAt: Date.now() } : item);
}

export function deleteCalendarItem(items, id) {
  return items.filter((item) => item.id !== id);
}

export function filterCalendarItems(items, { status = "all", platform = "all", query = "", from = "", to = "" } = {}) {
  const normalized = query.trim().toLocaleLowerCase("fr");
  return items.filter((item) =>
    (status === "all" || item.status === status) &&
    (platform === "all" || item.platform === platform) &&
    (!from || item.date >= from) && (!to || item.date <= to) &&
    (!normalized || [item.title, item.platform, item.notes].some((value) => value.toLocaleLowerCase("fr").includes(normalized)))
  ).sort((a, b) => a.date.localeCompare(b.date) || (a.time || "").localeCompare(b.time || ""));
}
