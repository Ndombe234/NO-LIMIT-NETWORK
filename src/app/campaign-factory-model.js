import { persistTrackedValue } from "./operations-model.js";
export const CAMPAIGNS_KEY = "nlmn.campaigns.v1";
export const CAMPAIGN_STATUSES = ["planning", "active", "paused", "completed"];
export const CAMPAIGN_CONTENT_STATUSES = ["idea", "planned", "in-production", "ready", "published"];
const makeId = () => globalThis.crypto?.randomUUID?.() || "campaign-" + Date.now() + "-" + Math.random().toString(36).slice(2,8);
const text = (value, max) => String(value ?? "").trim().slice(0, max);
function normalize(input) {
  const title = text(input.title, 120);
  if (!title) throw new Error("Le nom de la campagne est obligatoire.");
  if (input.startDate && input.endDate && input.endDate < input.startDate) throw new Error("La date de fin doit être égale ou postérieure à la date de début.");
  const content = Array.isArray(input.content) ? input.content.slice(0, 100).map((item) => ({
    id: text(item.id, 100) || makeId(), title: text(item.title, 160),
    platform: text(item.platform, 60) || "Multi-plateforme",
    format: text(item.format, 80), status: CAMPAIGN_CONTENT_STATUSES.includes(item.status) ? item.status : "idea",
    dueDate: text(item.dueDate, 20), reference: text(item.reference, 240)
  })).filter((item) => item.title) : [];
  return {
    title, objective: text(input.objective, 2000), audience: text(input.audience, 1000),
    message: text(input.message, 2000), platforms: text(input.platforms, 500),
    status: CAMPAIGN_STATUSES.includes(input.status) ? input.status : "planning",
    startDate: text(input.startDate, 20), endDate: text(input.endDate, 20),
    content, notes: text(input.notes, 3000)
  };
}
export function readCampaigns(storage = globalThis.localStorage) {
  try { const value = JSON.parse(storage?.getItem(CAMPAIGNS_KEY) || "[]"); return Array.isArray(value) ? value.filter((x) => x && typeof x.id === "string" && typeof x.title === "string") : []; }
  catch { return []; }
}
export function persistCampaigns(items, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, CAMPAIGNS_KEY, items, { title: "Enregistrer les campagnes", category: "campaigns" });
}
export function createCampaign(items, input, now = Date.now(), id = makeId()) { return [{ id, ...normalize(input), createdAt: now, updatedAt: now }, ...items]; }
export function updateCampaign(items, id, input, now = Date.now()) {
  if (!items.some((item) => item.id === id)) throw new Error("Cette campagne n'existe plus.");
  const data = normalize(input);
  return items.map((item) => item.id === id ? { ...item, ...data, updatedAt: now } : item);
}
export function deleteCampaign(items, id) { return items.filter((item) => item.id !== id); }
export function campaignProgress(campaign) {
  const total = campaign.content?.length || 0;
  const completed = (campaign.content || []).filter((item) => ["ready", "published"].includes(item.status)).length;
  return { total, completed, percent: total ? Math.round(completed / total * 100) : 0 };
}
