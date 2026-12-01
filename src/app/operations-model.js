import { scheduleCloudSync } from "../lib/cloud-sync.js";

export const OPERATIONS_STORAGE_KEY = "nlmn.operations.v1";
export const OPERATION_STATUSES = ["running", "succeeded", "failed", "blocked"];
export const MAX_OPERATION_RECORDS = 30;

function safeText(value, limit = 180) {
  return Array.from(String(value ?? ""))
    .filter((character) => {
      const code = character.charCodeAt(0);
      return code > 0x1f && code !== 0x7f;
    })
    .join("")
    .trim()
    .slice(0, limit);
}

function announce() {
  if (typeof globalThis.window !== "undefined" && typeof globalThis.CustomEvent === "function") {
    globalThis.window.dispatchEvent(new CustomEvent("nlmn:operations-updated"));
  }
}

export function readOperations(storage = globalThis.localStorage) {
  try {
    const value = JSON.parse(storage?.getItem(OPERATIONS_STORAGE_KEY) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item) =>
      item && typeof item.id === "string" &&
      typeof item.title === "string" &&
      OPERATION_STATUSES.includes(item.status) &&
      typeof item.createdAt === "number"
    ).sort((a, b) => b.createdAt - a.createdAt).slice(0, MAX_OPERATION_RECORDS);
  } catch {
    return [];
  }
}

export function persistOperations(items, storage = globalThis.localStorage) {
  if (!storage) return false;
  const bounded = items.slice(0, MAX_OPERATION_RECORDS);
  try {
    storage.setItem(OPERATIONS_STORAGE_KEY, JSON.stringify(bounded));
    if (storage === globalThis.localStorage) scheduleCloudSync(OPERATIONS_STORAGE_KEY, bounded);
    return true;
  } catch {
    return false;
  }
}

export function startOperation(input, now = Date.now(), id = globalThis.crypto?.randomUUID?.() || `op-${now}-${Math.random().toString(36).slice(2, 8)}`) {
  const title = safeText(input?.title, 100);
  if (!title) throw new Error("Le nom de l’opération est obligatoire.");
  const item = {
    id,
    title,
    category: safeText(input?.category || "workspace", 40),
    status: "running",
    message: safeText(input?.message, 220),
    createdAt: now,
    updatedAt: now
  };
  const next = [item, ...readOperations()].slice(0, MAX_OPERATION_RECORDS);
  persistOperations(next);
  announce();
  return item;
}

export function finishOperation(id, status, message = "", now = Date.now()) {
  if (!OPERATION_STATUSES.includes(status) || status === "running") {
    throw new Error("État final d’opération invalide.");
  }
  const current = readOperations();
  let updated = null;
  const next = current.map((item) => {
    if (item.id !== id) return item;
    updated = { ...item, status, message: safeText(message, 220), updatedAt: now };
    return updated;
  });
  if (!updated) return null;
  persistOperations(next);
  announce();
  return updated;
}

export function persistTrackedValue(storage, key, value, details) {
  if (!storage) return false;
  let operation = null;
  try {
    if (typeof globalThis.localStorage !== "undefined" && storage === globalThis.localStorage) {
      operation = startOperation({
        title: details?.title || "Enregistrer les données locales",
        category: details?.category || "workspace"
      });
    }
    storage.setItem(key, JSON.stringify(value));
    if (storage === globalThis.localStorage) scheduleCloudSync(key, value);
    if (operation) finishOperation(operation.id, "succeeded", "Données enregistrées dans le navigateur.");
    return true;
  } catch {
    if (operation) finishOperation(operation.id, "failed", "Échec de l'enregistrement local.");
    return false;
  }
}
