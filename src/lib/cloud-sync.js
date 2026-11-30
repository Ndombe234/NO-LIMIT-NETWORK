import { getSupabaseClient, isSupabaseConfigured } from "./supabase.js";

const MODULES = Object.freeze({
  "nlmn.projects.v1": "projects",
  "nlmn.inbox.v1": "inbox",
  "nlmn.scripts.v1": "scripts",
  "nlmn.content-calendar.v1": "calendar",
  "nlmn.notifications.v1": "notifications",
  "nlmn.storyboards.v1": "storyboards",
  "nlmn.production-briefs.v1": "production_briefs",
  "nlmn.campaigns.v1": "campaigns",
  "nlmn.claims-sources.v1": "claims_sources",
  "nlmn.trend-radar.v1": "trend_radar",
  "nlmn.topic-explorer.v1": "topic_explorer",
  "nlmn.workspace-settings.v1": "workspace_settings",
  "nlmn.operations.v1": "operations"
});

const LOCAL_KEYS = Object.freeze(Object.fromEntries(
  Object.entries(MODULES).map(([storageKey, moduleKey]) => [moduleKey, storageKey])
));

let activeUserId = null;
let hydrated = false;
let pendingImports = [];
const revisions = new Map();
const writeQueues = new Map();
const syncFailures = new Map();
let syncState = { status: "offline", message: "Synchronisation inactive." };

function emitSyncState(status, message, moduleKey = null) {
  if (status === "error" || status === "conflict") {
    syncFailures.set(moduleKey || "__workspace__", { status, message, moduleKey });
  } else if (status === "connected") {
    if (moduleKey) syncFailures.delete(moduleKey);
    else syncFailures.clear();
  }

  const unresolved = syncFailures.values().next().value;
  const visibleState = unresolved && !["error", "conflict"].includes(status)
    ? unresolved
    : { status, message, moduleKey };

  syncState = { ...visibleState, changedAt: Date.now() };
  if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") {
    window.dispatchEvent(new CustomEvent("nlmn:cloud-sync-status", { detail: syncState }));
  }
}

function parseLocalValue(storageKey) {
  const raw = window.localStorage.getItem(storageKey);
  if (raw === null) return null;
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("Donnée locale illisible : " + storageKey);
  }
}

function hasContent(value) {
  if (Array.isArray(value)) return value.length > 0;
  if (value && typeof value === "object") return Object.keys(value).length > 0;
  return value !== null && value !== undefined && value !== "";
}

function errorText(error) {
  const text = String(error?.message || error || "Erreur inconnue");
  return text.length > 240 ? text.slice(0, 237) + "..." : text;
}

export function isCloudWorkspaceReady() {
  return Boolean(isSupabaseConfigured && activeUserId && hydrated);
}

export function getCloudSyncState() {
  return { ...syncState };
}

export function getPendingLocalImports() {
  return pendingImports.map(({ moduleKey, storageKey, value }) => ({
    moduleKey,
    storageKey,
    count: Array.isArray(value) ? value.length : Object.keys(value || {}).length
  }));
}

export async function hydrateCloudWorkspace(userId) {
  const supabase = getSupabaseClient();
  if (!supabase || !userId) throw new Error("Configuration Supabase ou compte utilisateur manquant.");

  const previousOwner = window.localStorage.getItem("nlmn.cloud-user-id.v1");
  if (previousOwner && previousOwner !== userId) {
    const message = "Ce navigateur est déjà associé à un autre compte NLMN. Les données locales sont protégées ; utilise le compte initial ou un profil de navigateur distinct pour éviter tout mélange entre comptes.";
    emitSyncState("error", message);
    throw new Error(message);
  }

  window.localStorage.setItem("nlmn.cloud-user-id.v1", userId);
  activeUserId = userId;
  hydrated = false;
  pendingImports = [];
  revisions.clear();
  emitSyncState("loading", "Lecture de l’espace cloud…");

  const { data, error } = await supabase
    .from("workspace_documents")
    .select("module_key,payload,revision,updated_at");

  if (error) {
    emitSyncState("error", "Lecture cloud impossible : " + errorText(error));
    throw error;
  }

  const remoteDocuments = new Map((data || []).map((row) => [row.module_key, row]));
  const localBackup = {};

  for (const [storageKey, moduleKey] of Object.entries(MODULES)) {
    const remote = remoteDocuments.get(moduleKey);
    if (remote) {
      const localValue = parseLocalValue(storageKey);
      if (hasContent(localValue) && JSON.stringify(localValue) !== JSON.stringify(remote.payload)) {
        localBackup[storageKey] = localValue;
      }
      window.localStorage.setItem(storageKey, JSON.stringify(remote.payload));
      revisions.set(moduleKey, Number(remote.revision));
      continue;
    }

    const localValue = parseLocalValue(storageKey);
    if (hasContent(localValue)) {
      pendingImports.push({ storageKey, moduleKey, value: localValue });
    } else {
      revisions.set(moduleKey, 0);
    }
  }

  if (Object.keys(localBackup).length) {
    window.localStorage.setItem("nlmn.pre-cloud-local-backup.v1", JSON.stringify({
      userId,
      savedAt: new Date().toISOString(),
      modules: localBackup
    }));
  }

  if (pendingImports.length) {
    emitSyncState(
      "migration-required",
      pendingImports.length + " module(s) local(aux) attendent une validation d’import."
    );
    return { pendingImports: getPendingLocalImports(), remoteDocuments: remoteDocuments.size };
  }

  hydrated = true;
  window.localStorage.setItem("nlmn.cloud-user-id.v1", userId);
  emitSyncState("connected", "Espace cloud synchronisé.");
  return { pendingImports: [], remoteDocuments: remoteDocuments.size };
}

export async function importPendingLocalData() {
  const supabase = getSupabaseClient();
  if (!supabase || !activeUserId) throw new Error("Aucun compte cloud actif.");
  if (!pendingImports.length) {
    hydrated = true;
    emitSyncState("connected", "Aucune donnée locale à importer.");
    return { imported: 0 };
  }

  emitSyncState("syncing", "Import sécurisé des données locales…");
  let imported = 0;

  for (const item of pendingImports) {
    const { data, error } = await supabase.rpc("save_nlnm_workspace_document", {
      p_module_key: item.moduleKey,
      p_payload: item.value,
      p_expected_revision: 0
    });

    if (error) {
      emitSyncState("error", "Import interrompu pour " + item.moduleKey + " : " + errorText(error), item.moduleKey);
      throw error;
    }

    const saved = Array.isArray(data) ? data[0] : data;
    if (!saved) throw new Error("Supabase n’a confirmé aucun enregistrement pour " + item.moduleKey + ".");
    revisions.set(item.moduleKey, Number(saved.revision));
    pendingImports = pendingImports.filter((pending) => pending.moduleKey !== item.moduleKey);
    imported += 1;
  }

  pendingImports = [];
  hydrated = true;
  window.localStorage.setItem("nlmn.cloud-user-id.v1", activeUserId);
  emitSyncState("connected", imported + " module(s) importé(s) dans Supabase.");
  return { imported };
}

export function resetCloudWorkspace() {
  activeUserId = null;
  hydrated = false;
  pendingImports = [];
  revisions.clear();
  writeQueues.clear();
  syncFailures.clear();
  emitSyncState("offline", "Compte cloud déconnecté.");
}

async function writeDocument(moduleKey, payload) {
  const supabase = getSupabaseClient();
  if (!supabase || !activeUserId || !hydrated) return;

  const expectedRevision = revisions.get(moduleKey) ?? 0;
  const { data, error } = await supabase.rpc("save_nlnm_workspace_document", {
    p_module_key: moduleKey,
    p_payload: payload,
    p_expected_revision: expectedRevision
  });

  if (error) {
    const conflict = error.code === "40001" || /NLMN_SYNC_CONFLICT|revision/i.test(error.message || "");
    emitSyncState(
      conflict ? "conflict" : "error",
      conflict
        ? "Conflit de synchronisation pour " + moduleKey + ". Les données locales n’ont pas été écrasées ; recharge la page pour récupérer la version cloud, l’ancienne version locale sera sauvegardée."
        : "Synchronisation impossible pour " + moduleKey + " : " + errorText(error),
      moduleKey
    );
    return;
  }

  const saved = Array.isArray(data) ? data[0] : data;
  if (!saved) {
    emitSyncState("error", "Aucune confirmation distante pour " + moduleKey + ".", moduleKey);
    return;
  }

  revisions.set(moduleKey, Number(saved.revision));
  emitSyncState("connected", "Dernière sauvegarde cloud : " + moduleKey + ".", moduleKey);
}

export function scheduleCloudSync(storageKey, value) {
  const moduleKey = MODULES[storageKey];
  if (!moduleKey || !isCloudWorkspaceReady()) return;

  emitSyncState("syncing", "Synchronisation de " + moduleKey + "…", moduleKey);
  const previous = writeQueues.get(moduleKey) || Promise.resolve();
  const next = previous
    .catch(() => undefined)
    .then(() => writeDocument(moduleKey, value))
    .catch((error) => emitSyncState("error", errorText(error), moduleKey));

  writeQueues.set(moduleKey, next);
  return next;
}

export const CLOUD_MODULE_KEYS = LOCAL_KEYS;
