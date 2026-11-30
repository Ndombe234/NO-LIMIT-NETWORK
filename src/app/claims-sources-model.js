import { persistTrackedValue } from "./operations-model.js";
export const CLAIMS_KEY = "nlmn.claims-sources.v1";
export const CLAIM_STATUSES = ["unreviewed", "needs-source", "supported", "contradicted"];
export const SOURCE_RELATIONS = ["supports", "contradicts", "context"];
const makeId = () => globalThis.crypto?.randomUUID?.() || "claim-" + Date.now() + "-" + Math.random().toString(36).slice(2,8);
const clean = (value, max) => String(value ?? "").trim().slice(0, max);
function normalizeSource(source) {
  const title = clean(source.title, 180);
  if (!title) throw new Error("Le titre de la source est obligatoire.");
  const url = clean(source.url, 1000);
  if (url) {
    let parsed;
    try { parsed = new URL(url); } catch { throw new Error("L'adresse de la source doit être une URL valide en http ou https."); }
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Seules les adresses http et https sont acceptées.");
  }
  return {
    id: clean(source.id, 100) || makeId(), title, url,
    publisher: clean(source.publisher, 120), publishedAt: clean(source.publishedAt, 20),
    accessedAt: clean(source.accessedAt, 20), excerpt: clean(source.excerpt, 2000),
    relation: SOURCE_RELATIONS.includes(source.relation) ? source.relation : "context"
  };
}
function normalizeClaim(input) {
  const claim = clean(input.claim, 2000);
  if (!claim) throw new Error("La formulation de l'affirmation est obligatoire.");
  return {
    claim, context: clean(input.context, 2000),
    status: CLAIM_STATUSES.includes(input.status) ? input.status : "unreviewed",
    scriptId: clean(input.scriptId, 100), scriptTitle: clean(input.scriptTitle, 120),
    notes: clean(input.notes, 2000),
    sources: Array.isArray(input.sources) ? input.sources.slice(0, 30).map(normalizeSource) : []
  };
}
export function readClaims(storage = globalThis.localStorage) {
  try { const data = JSON.parse(storage?.getItem(CLAIMS_KEY) || "[]"); return Array.isArray(data) ? data.filter(x => x && typeof x.id === "string" && typeof x.claim === "string" && Array.isArray(x.sources)) : []; }
  catch { return []; }
}
export function persistClaims(items, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, CLAIMS_KEY, items, { title: "Enregistrer la revue Claims & Sources", category: "claims-sources" });
}
export function createClaim(items, input, now = Date.now(), id = makeId()) {
  return [{ id, ...normalizeClaim(input), createdAt: now, updatedAt: now }, ...items];
}
export function updateClaim(items, id, input, now = Date.now()) {
  if (!items.some(x => x.id === id)) throw new Error("Cette affirmation n'existe plus.");
  const data = normalizeClaim(input);
  return items.map(x => x.id === id ? { ...x, ...data, updatedAt: now } : x);
}
export function addClaimSource(items, claimId, source, now = Date.now()) {
  const current = items.find(x => x.id === claimId);
  if (!current) throw new Error("Cette affirmation n'existe plus.");
  if (current.sources.length >= 30) throw new Error("Une affirmation ne peut pas dépasser 30 sources.");
  const nextSource = normalizeSource(source);
  return items.map(x => x.id === claimId ? { ...x, sources: [...x.sources, nextSource], updatedAt: now } : x);
}
export function removeClaimSource(items, claimId, sourceId, now = Date.now()) {
  return items.map(x => x.id === claimId ? { ...x, sources: x.sources.filter(s => s.id !== sourceId), updatedAt: now } : x);
}
export function deleteClaim(items, id) { return items.filter(x => x.id !== id); }
export function claimEvidenceSummary(claim) {
  const sources = claim?.sources || [];
  return {
    total: sources.length,
    supports: sources.filter(s => s.relation === "supports").length,
    contradicts: sources.filter(s => s.relation === "contradicts").length,
    context: sources.filter(s => s.relation === "context").length,
    status: CLAIM_STATUSES.includes(claim?.status) ? claim.status : "unreviewed"
  };
}
export function exportClaimsReport(items) {
  const lines = ["CLAIMS & SOURCES REVIEW", "Export local — les statuts représentent une revue humaine, pas une vérification automatique.", ""];
  for (const claim of items) {
    const summary = claimEvidenceSummary(claim);
    lines.push("AFFIRMATION", claim.claim, "Statut: " + summary.status, "Script: " + (claim.scriptTitle || "Non associé"), "Sources: " + summary.total + " (favorables: " + summary.supports + ", contradictoires: " + summary.contradicts + ", contexte: " + summary.context + ")");
    if (claim.context) lines.push("Contexte: " + claim.context);
    if (claim.notes) lines.push("Notes: " + claim.notes);
    for (const source of claim.sources) lines.push("- [" + source.relation + "] " + source.title + (source.publisher ? " — " + source.publisher : "") + (source.url ? " — " + source.url : "") + (source.publishedAt ? " — publié: " + source.publishedAt : "") + (source.accessedAt ? " — consulté: " + source.accessedAt : "") + (source.excerpt ? "\n  Extrait: " + source.excerpt : ""));
    lines.push("");
  }
  return lines.join("\n");
}
