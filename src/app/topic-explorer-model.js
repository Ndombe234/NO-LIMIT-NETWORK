import { persistTrackedValue } from "./operations-model.js";
export const TOPICS_KEY = "nlmn.topic-explorer.v1";
export const TOPIC_STATUSES = ["idea", "researching", "validated", "archived"];
const clean = (value, max) => String(value ?? "").trim().slice(0, max);
const makeId = () => globalThis.crypto?.randomUUID?.() || "topic-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);

function normalize(input) {
  const title = clean(input.title, 180);
  if (!title) throw new Error("Le sujet est obligatoire.");
  const sourceUrl = clean(input.sourceUrl, 1000);
  if (sourceUrl) {
    let parsed;
    try { parsed = new URL(sourceUrl); } catch { throw new Error("La source doit être une URL valide en http ou https."); }
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Seules les URL http et https sont acceptées.");
  }
  const status = TOPIC_STATUSES.includes(input.status) ? input.status : "idea";
  return {
    title,
    description: clean(input.description, 3000),
    audience: clean(input.audience, 500),
    objective: clean(input.objective, 500),
    keywords: clean(input.keywords, 1000),
    questions: clean(input.questions, 3000),
    findings: clean(input.findings, 5000),
    sourceTitle: clean(input.sourceTitle, 180),
    sourceUrl,
    status,
    updatedAt: Date.now()
  };
}

export function readTopics(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage?.getItem(TOPICS_KEY) || "[]");
    return Array.isArray(data) ? data.filter(item => item && typeof item.id === "string" && typeof item.title === "string") : [];
  } catch { return []; }
}

export function persistTopics(items, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, TOPICS_KEY, items, { title: "Enregistrer les sujets Topic Explorer", category: "topic-explorer" });
}

export function createTopic(items, input, now = Date.now(), id = makeId()) {
  return [{ id, ...normalize(input), createdAt: now, updatedAt: now }, ...items];
}

export function updateTopic(items, id, input, now = Date.now()) {
  if (!items.some(item => item.id === id)) throw new Error("Ce sujet n'existe plus.");
  const data = normalize(input);
  return items.map(item => item.id === id ? { ...item, ...data, updatedAt: now } : item);
}

export function deleteTopic(items, id) {
  return items.filter(item => item.id !== id);
}

export function filterTopics(items, query = "", status = "all") {
  const q = query.trim().toLowerCase();
  return items.filter(item =>
    (status === "all" || item.status === status) &&
    (!q || [item.title, item.description, item.audience, item.objective, item.keywords, item.questions, item.findings, item.sourceTitle].join(" ").toLowerCase().includes(q))
  ).sort((a, b) => b.updatedAt - a.updatedAt);
}

export function exportTopics(items) {
  const lines = [
    "TOPIC EXPLORER — CARNET DE RECHERCHE",
    "Notes saisies manuellement. Aucune recherche web ni validation automatique n'est effectuée.",
    ""
  ];
  for (const item of filterTopics(items)) {
    lines.push(
      item.title,
      "Statut: " + item.status,
      "Description: " + (item.description || "Non renseignée"),
      "Public: " + (item.audience || "Non renseigné"),
      "Objectif: " + (item.objective || "Non renseigné"),
      "Mots-clés: " + (item.keywords || "Aucun"),
      "Questions: " + (item.questions || "Aucune"),
      "Constats: " + (item.findings || "Aucun"),
      "Source: " + (item.sourceTitle || "Non renseignée") + (item.sourceUrl ? " — " + item.sourceUrl : ""),
      ""
    );
  }
  return lines.join("\n");
}
