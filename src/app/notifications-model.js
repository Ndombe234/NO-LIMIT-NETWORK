import { persistTrackedValue } from "./operations-model.js";
export const NOTIFICATIONS_KEY = "nlmn.notifications.v1";
const makeId = () => globalThis.crypto?.randomUUID?.() || `notice-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
export function readNotifications(storage = globalThis.localStorage) {
  try { const value = JSON.parse(storage?.getItem(NOTIFICATIONS_KEY) || "[]"); return Array.isArray(value) ? value.filter(x => x && typeof x.id === "string" && typeof x.title === "string" && typeof x.createdAt === "number") : []; }
  catch { return []; }
}
export function persistNotifications(items, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, NOTIFICATIONS_KEY, items.slice(0, 100), { title: "Enregistrer les notifications", category: "notifications" });
}
export function addNotification(items, input, now = Date.now(), id = makeId()) {
  const title = String(input.title || "").trim(); if (!title) throw new Error("Le titre de la notification est obligatoire.");
  return [{ id, title: title.slice(0,120), message: String(input.message || "").trim().slice(0,300), type: ["task-created","task-completed","task-overdue","system"].includes(input.type) ? input.type : "system", createdAt: now, read: false }, ...items].slice(0,100);
}
export function markNotificationRead(items, id) { return items.map(item => item.id === id ? { ...item, read: true } : item); }
export function markAllNotificationsRead(items) { return items.map(item => ({ ...item, read: true })); }
export function clearNotifications() { return []; }
export function unreadNotificationCount(items) { return items.filter(item => !item.read).length; }
export function emitWorkspaceNotification(input) {
  try {
    const next = addNotification(readNotifications(), input);
    if (!persistNotifications(next)) return false;
    if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("nlmn:notifications-updated"));
    return true;
  } catch { return false; }
}
