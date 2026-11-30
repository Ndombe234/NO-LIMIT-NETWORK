import { persistTrackedValue } from "./operations-model.js";
export const TRENDS_KEY = "nlmn.trend-radar.v1";
export const TREND_SIGNALS = ["emerging", "rising", "stable", "declining"];
const clean = (v, max) => String(v ?? "").trim().slice(0, max);
const makeId = () => globalThis.crypto?.randomUUID?.() || "trend-" + Date.now() + "-" + Math.random().toString(36).slice(2,8);
function normalize(input) {
  const topic = clean(input.topic, 180);
  if (!topic) throw new Error("Le sujet ou signal observé est obligatoire.");
  const sourceUrl = clean(input.sourceUrl, 1000);
  if (sourceUrl) {
    let parsed;
    try { parsed = new URL(sourceUrl); } catch { throw new Error("La source doit être une URL valide en http ou https."); }
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Seules les URL http et https sont acceptées.");
  }
  const observedAt = clean(input.observedAt, 20);
  if (observedAt && !/^\d{4}-\d{2}-\d{2}$/.test(observedAt)) throw new Error("La date d'observation doit être au format AAAA-MM-JJ.");
  return {
    topic, platform: clean(input.platform, 60), observedAt,
    signal: TREND_SIGNALS.includes(input.signal) ? input.signal : "emerging",
    sourceTitle: clean(input.sourceTitle, 180), sourceUrl,
    evidence: clean(input.evidence, 2000), notes: clean(input.notes, 2000)
  };
}
export function readTrends(storage = globalThis.localStorage) {
  try { const data = JSON.parse(storage?.getItem(TRENDS_KEY) || "[]"); return Array.isArray(data) ? data.filter(x => x && typeof x.id === "string" && typeof x.topic === "string") : []; }
  catch { return []; }
}
export function persistTrends(items, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, TRENDS_KEY, items, { title: "Enregistrer les observations Trend Radar", category: "trend-radar" });
}
export function createTrend(items, input, now = Date.now(), id = makeId()) {
  return [{ id, ...normalize(input), createdAt: now, updatedAt: now }, ...items];
}
export function updateTrend(items, id, input, now = Date.now()) {
  if (!items.some(x => x.id === id)) throw new Error("Cette observation n'existe plus.");
  const data = normalize(input);
  return items.map(x => x.id === id ? { ...x, ...data, updatedAt: now } : x);
}
export function deleteTrend(items, id) { return items.filter(x => x.id !== id); }
export function filterTrends(items, query = "", platform = "all", signal = "all") {
  const q = query.trim().toLowerCase();
  return items.filter(x => (platform === "all" || x.platform === platform) && (signal === "all" || x.signal === signal) &&
    (!q || [x.topic,x.platform,x.sourceTitle,x.evidence,x.notes].join(" ").toLowerCase().includes(q)))
    .sort((a,b) => (b.observedAt || "").localeCompare(a.observedAt || "") || b.updatedAt-a.updatedAt);
}
export function exportTrends(items) {
  const lines = ["TREND RADAR — OBSERVATIONS DOCUMENTÉES", "Registre manuel: aucune tendance n'est détectée ou classée automatiquement.", ""];
  for (const x of filterTrends(items)) lines.push(x.topic, "Plateforme: "+(x.platform||"Non précisée"), "Observé le: "+(x.observedAt||"Non précisé"), "Signal déclaré: "+x.signal, "Source: "+(x.sourceTitle||"Non renseignée")+(x.sourceUrl?" — "+x.sourceUrl:""), "Éléments observés: "+(x.evidence||"Non renseignés"), "Notes: "+(x.notes||"Aucune"), "");
  return lines.join("\n");
}
