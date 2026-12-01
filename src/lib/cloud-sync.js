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
const OWNER_KEY = "nlmn.cloud-user-id.v1";
const OUTBOX_KEY = "nlmn.cloud-outbox.v1";
const CONFLICT_KEY = "nlmn.cloud-conflict-backup.v1";
const CONFLICT_HISTORY_KEY = "nlmn.cloud-conflict-resolution-history.v1";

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

function payloadPreview(value, limit = 1600) {
  const serialized = JSON.stringify(value, null, 2) ?? "null";
  return {
    text: serialized.length > limit ? serialized.slice(0, limit) + "\n… (aperçu tronqué)" : serialized,
    truncated: serialized.length > limit
  };
}

function errorText(error) {
  const text = String(error?.message || error || "Erreur inconnue");
  return text.length > 240 ? text.slice(0, 237) + "..." : text;
}

function readOutbox() {
  const raw = window.localStorage.getItem(OUTBOX_KEY);
  if (!raw) return { userId: activeUserId, documents: {} };
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.documents || typeof parsed.documents !== "object") {
      throw new Error("format invalide");
    }
    return { userId: parsed.userId || null, documents: parsed.documents };
  } catch {
    throw new Error("La file locale de synchronisation est illisible. Les données sont conservées; ne supprime pas le stockage du navigateur.");
  }
}

function writeOutbox(outbox) {
  const documents = outbox.documents || {};
  if (!Object.keys(documents).length) {
    window.localStorage.removeItem(OUTBOX_KEY);
    return;
  }
  window.localStorage.setItem(OUTBOX_KEY, JSON.stringify({
    userId: outbox.userId || activeUserId,
    updatedAt: new Date().toISOString(),
    documents
  }));
}

function saveOutboxDocument(moduleKey, payload) {
  const outbox = readOutbox();
  if (outbox.userId && outbox.userId !== activeUserId) {
    throw new Error("La file de synchronisation appartient à un autre compte. Aucune donnée n’a été remplacée.");
  }
  const previous = outbox.documents[moduleKey];
  outbox.documents[moduleKey] = {
    payload,
    expectedRevision: previous ? Number(previous.expectedRevision) : (revisions.get(moduleKey) ?? 0),
    updatedAt: Date.now(),
    writeId: globalThis.crypto?.randomUUID?.() || String(Date.now()) + "-" + Math.random().toString(36).slice(2, 9)
  };
  outbox.userId = activeUserId;
  writeOutbox(outbox);
}

function clearOutboxDocument(moduleKey) {
  const outbox = readOutbox();
  if (outbox.userId && activeUserId && outbox.userId !== activeUserId) {
    throw new Error("La file de synchronisation appartient à un autre compte.");
  }
  delete outbox.documents[moduleKey];
  writeOutbox(outbox);
}

function setOutboxExpectedRevision(moduleKey, expectedRevision) {
  const outbox = readOutbox();
  const pending = outbox.documents[moduleKey];
  if (!pending) return;
  pending.expectedRevision = Number(expectedRevision);
  writeOutbox(outbox);
}

function readConflictBackup() {
  const raw = window.localStorage.getItem(CONFLICT_KEY);
  if (!raw) return { userId: activeUserId, modules: {} };
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.modules || typeof parsed.modules !== "object") {
      throw new Error("format invalide");
    }
    return { userId: parsed.userId || null, modules: parsed.modules };
  } catch {
    throw new Error("L’archive des conflits cloud est illisible. Les données restent conservées dans le navigateur.");
  }
}

function writeConflictBackup(backup) {
  const modules = backup.modules || {};
  if (!Object.keys(modules).length) {
    window.localStorage.removeItem(CONFLICT_KEY);
    return;
  }
  window.localStorage.setItem(CONFLICT_KEY, JSON.stringify({
    userId: backup.userId || activeUserId,
    savedAt: new Date().toISOString(),
    modules
  }));
}

function saveRemoteConflict(moduleKey, remote) {
  const backup = readConflictBackup();
  if (backup.userId && backup.userId !== activeUserId) {
    throw new Error("L’archive des conflits appartient à un autre compte.");
  }
  backup.modules[moduleKey] = remote;
  backup.userId = activeUserId;
  writeConflictBackup(backup);
}

function clearRemoteConflict(moduleKey) {
  const backup = readConflictBackup();
  if (backup.userId && activeUserId && backup.userId !== activeUserId) {
    throw new Error("L’archive des conflits appartient à un autre compte.");
  }
  delete backup.modules[moduleKey];
  writeConflictBackup(backup);
}

function archiveConflictResolution(moduleKey, localPending, remoteSnapshot, choice) {
  const raw = window.localStorage.getItem(CONFLICT_HISTORY_KEY);
  let history = { userId: activeUserId, entries: [] };
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed?.userId && parsed.userId !== activeUserId) {
        throw new Error("L’historique des conflits appartient à un autre compte.");
      }
      history = { userId: activeUserId, entries: Array.isArray(parsed?.entries) ? parsed.entries : [] };
    } catch (error) {
      throw new Error(error.message || "Impossible de lire l’historique de résolution des conflits.");
    }
  }
  history.entries = [
    {
      moduleKey,
      choice,
      resolvedAt: new Date().toISOString(),
      localPayload: localPending?.payload ?? null,
      remotePayload: remoteSnapshot?.payload ?? null,
      remoteRevision: Number(remoteSnapshot?.revision) || 0,
      remoteDeleted: Boolean(remoteSnapshot?.deleted)
    },
    ...history.entries.filter((entry) => entry.moduleKey !== moduleKey)
  ].slice(0, 20);
  window.localStorage.setItem(CONFLICT_HISTORY_KEY, JSON.stringify(history));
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

export function getPendingCloudWrites() {
  try {
    const outbox = readOutbox();
    return Object.entries(outbox.documents).map(([moduleKey, entry]) => ({
      moduleKey,
      expectedRevision: Number(entry.expectedRevision) || 0,
      updatedAt: Number(entry.updatedAt) || 0
    }));
  } catch {
    return [];
  }
}

export function getCloudConflicts() {
  try {
    const outbox = readOutbox();
    const backup = readConflictBackup();
    if ((outbox.userId && outbox.userId !== activeUserId) ||
        (backup.userId && backup.userId !== activeUserId)) return [];

    return Object.entries(backup.modules).map(([moduleKey, remote]) => {
      const pending = outbox.documents[moduleKey];
      const localPreview = payloadPreview(pending?.payload ?? null);
      const remotePreview = remote?.deleted
        ? { text: "Document supprimé dans Supabase.", truncated: false }
        : payloadPreview(remote?.payload ?? null);
      return {
        moduleKey,
        label: moduleKey.replaceAll("_", " "),
        localCount: Array.isArray(pending?.payload)
          ? pending.payload.length
          : Object.keys(pending?.payload || {}).length,
        remoteCount: Array.isArray(remote?.payload)
          ? remote.payload.length
          : Object.keys(remote?.payload || {}).length,
        remoteRevision: Number(remote?.revision) || 0,
        remoteUpdatedAt: remote?.updatedAt || null,
        remoteDeleted: Boolean(remote?.deleted),
        localPreview: localPreview.text,
        remotePreview: remotePreview.text,
        previewTruncated: localPreview.truncated || remotePreview.truncated,
        hasLocalVersion: Boolean(pending),
        hasRemoteVersion: Boolean(remote && !remote.deleted),
        hasStorageKey: Boolean(LOCAL_KEYS[moduleKey])
      };
    }).filter((entry) => entry.hasLocalVersion);
  } catch {
    return [];
  }
}

export async function resolveCloudConflict(moduleKey, choice) {
  if (!isCloudWorkspaceReady()) {
    throw new Error("Connecte-toi à ton espace cloud avant de résoudre un conflit.");
  }
  if (!["cloud", "local"].includes(choice) || !LOCAL_KEYS[moduleKey]) {
    throw new Error("Choix ou module de conflit invalide.");
  }

  const outbox = readOutbox();
  const backup = readConflictBackup();
  const pending = outbox.documents[moduleKey];
  const remote = backup.modules[moduleKey];
  if (!pending || !remote) {
    throw new Error("Les deux versions du conflit ne sont plus disponibles. Recharge l’espace et vérifie les archives locales.");
  }

  archiveConflictResolution(moduleKey, pending, remote, choice);

  if (choice === "cloud") {
    if (remote.deleted) {
      window.localStorage.removeItem(LOCAL_KEYS[moduleKey]);
    } else {
      window.localStorage.setItem(LOCAL_KEYS[moduleKey], JSON.stringify(remote.payload));
    }
    clearOutboxDocument(moduleKey);
    clearRemoteConflict(moduleKey);
    revisions.set(moduleKey, Number(remote.revision) || 0);
    emitSyncState("connected", "Version cloud retenue pour " + moduleKey + ".", moduleKey);
    return { choice, moduleKey, synced: true };
  }

  // Keep the user's local version, but rebase it on the latest remote revision.
  if (remote.deleted) {
    setOutboxExpectedRevision(moduleKey, 0);
  } else {
    setOutboxExpectedRevision(moduleKey, Number(remote.revision) || 0);
  }
  window.localStorage.setItem(LOCAL_KEYS[moduleKey], JSON.stringify(pending.payload));
  revisions.set(moduleKey, Number(remote.revision) || 0);
  clearRemoteConflict(moduleKey);
  emitSyncState("syncing", "Version locale choisie; envoi avec la dernière révision cloud…", moduleKey);
  const synced = await enqueueCloudWrite(moduleKey);
  if (!synced) {
    throw new Error("La version locale est conservée dans la file d’attente, mais Supabase n’a pas encore confirmé l’enregistrement.");
  }
  return { choice, moduleKey, synced: true };
}

async function writeDocument(moduleKey) {
  const supabase = getSupabaseClient();
  if (!supabase || !activeUserId || !hydrated) return false;

  const outbox = readOutbox();
  const pending = outbox.documents[moduleKey];
  if (!pending) return true;
  if (outbox.userId && outbox.userId !== activeUserId) {
    emitSyncState("error", "La file de synchronisation appartient à un autre compte.", moduleKey);
    return false;
  }

  const submittedWriteId = pending.writeId;
  const { data, error } = await supabase.rpc("save_nlnm_workspace_document", {
    p_module_key: moduleKey,
    p_payload: pending.payload,
    p_expected_revision: Number(pending.expectedRevision) || 0
  });

  if (error) {
    const conflict = error.code === "40001" || /NLMN_SYNC_CONFLICT|revision/i.test(error.message || "");
    if (conflict) {
      const { data: remote, error: readError } = await supabase
        .from("workspace_documents")
        .select("module_key,payload,revision,updated_at")
        .eq("module_key", moduleKey)
        .maybeSingle();
      if (!readError) {
        try {
          saveRemoteConflict(moduleKey, remote
            ? { revision: Number(remote.revision), updatedAt: remote.updated_at, payload: remote.payload, deleted: false }
            : { revision: 0, updatedAt: null, payload: null, deleted: true });
        } catch (backupError) {
          emitSyncState("error", "Conflit détecté, mais l’archive distante n’a pas pu être enregistrée : " + errorText(backupError), moduleKey);
          return false;
        }
      }
    }
    emitSyncState(
      conflict ? "conflict" : "error",
      conflict
        ? "Conflit pour " + moduleKey + ". Les deux versions sont conservées; choisis explicitement laquelle garder."
        : "Synchronisation impossible pour " + moduleKey + " : " + errorText(error),
      moduleKey
    );
    return false;
  }

  const saved = Array.isArray(data) ? data[0] : data;
  if (!saved) {
    emitSyncState("error", "Aucune confirmation distante pour " + moduleKey + ".", moduleKey);
    return false;
  }

  const savedRevision = Number(saved.revision);
  revisions.set(moduleKey, savedRevision);

  const latestOutbox = readOutbox();
  const latestPending = latestOutbox.documents[moduleKey];
  if (latestPending?.writeId === submittedWriteId) {
    delete latestOutbox.documents[moduleKey];
  } else if (latestPending) {
    // A newer local edit arrived while this request was in flight.
    latestPending.expectedRevision = savedRevision;
  }
  writeOutbox(latestOutbox);

  emitSyncState("connected", "Dernière sauvegarde cloud confirmée : " + moduleKey + ".", moduleKey);
  return true;
}

function enqueueCloudWrite(moduleKey) {
  const previous = writeQueues.get(moduleKey) || Promise.resolve();
  const next = previous
    .catch(() => false)
    .then(() => writeDocument(moduleKey))
    .catch((error) => {
      emitSyncState("error", errorText(error), moduleKey);
      return false;
    });

  writeQueues.set(moduleKey, next);
  return next;
}

export function assertCloudAccountOwnership(previousOwner, outboxUserId, userId) {
  if (!userId) {
    throw new Error("Un identifiant de compte cloud est requis.");
  }
  if (previousOwner && previousOwner !== userId) {
    throw new Error("Ce navigateur est déjà associé à un autre compte NLMN. Les données locales sont protégées; utilise le compte initial ou un profil de navigateur distinct pour éviter tout mélange entre comptes.");
  }
  if (outboxUserId && outboxUserId !== userId) {
    throw new Error("Une file de synchronisation d’un autre compte est présente. Les données sont préservées et l’accès est bloqué pour éviter tout mélange.");
  }
}

export async function hydrateCloudWorkspace(userId) {
  const supabase = getSupabaseClient();
  if (!supabase || !userId) throw new Error("Configuration Supabase ou compte utilisateur manquant.");

  // Validate both ownership markers before changing the browser's active owner.
  // This prevents a rejected account switch from permanently relabelling the cache.
  const previousOwner = window.localStorage.getItem(OWNER_KEY);
  const outbox = readOutbox();
  try {
    assertCloudAccountOwnership(previousOwner, outbox.userId, userId);
  } catch (ownershipError) {
    emitSyncState("error", errorText(ownershipError));
    throw ownershipError;
  }

  window.localStorage.setItem(OWNER_KEY, userId);
  activeUserId = userId;
  hydrated = false;
  pendingImports = [];
  revisions.clear();
  syncFailures.clear();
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
  const remoteConflictBackup = {};
  const actions = [];
  const retryModules = [];
  const conflictModules = [];
  let hasConflict = false;

  for (const [storageKey, moduleKey] of Object.entries(MODULES)) {
    const remote = remoteDocuments.get(moduleKey);
    const pending = outbox.documents[moduleKey];
    const localValue = parseLocalValue(storageKey);

    if (pending) {
      const currentRevision = remote ? Number(remote.revision) : 0;
      const expectedRevision = Number(pending.expectedRevision) || 0;
      if (currentRevision !== expectedRevision) {
        hasConflict = true;
        conflictModules.push(moduleKey);
        if (hasContent(localValue) && JSON.stringify(localValue) !== JSON.stringify(pending.payload)) {
          localBackup[storageKey] = localValue;
        }
        remoteConflictBackup[moduleKey] = remote
          ? { revision: currentRevision, updatedAt: remote.updated_at, payload: remote.payload, deleted: false }
          : { revision: 0, updatedAt: null, payload: null, deleted: true };
        actions.push({ storageKey, value: pending.payload });
        revisions.set(moduleKey, currentRevision);
        continue;
      }

      actions.push({ storageKey, value: pending.payload });
      revisions.set(moduleKey, currentRevision);
      retryModules.push(moduleKey);
      continue;
    }

    if (remote) {
      if (hasContent(localValue) && JSON.stringify(localValue) !== JSON.stringify(remote.payload)) {
        localBackup[storageKey] = localValue;
      }
      actions.push({ storageKey, value: remote.payload });
      revisions.set(moduleKey, Number(remote.revision));
      continue;
    }

    if (hasContent(localValue)) {
      pendingImports.push({ storageKey, moduleKey, value: localValue });
    } else {
      revisions.set(moduleKey, 0);
    }
  }

  // Preserve both sides before replacing any browser cache values.
  if (Object.keys(localBackup).length) {
    window.localStorage.setItem("nlmn.pre-cloud-local-backup.v1", JSON.stringify({
      userId,
      savedAt: new Date().toISOString(),
      modules: localBackup
    }));
  }
  if (Object.keys(remoteConflictBackup).length) {
    window.localStorage.setItem("nlmn.cloud-conflict-backup.v1", JSON.stringify({
      userId,
      savedAt: new Date().toISOString(),
      modules: remoteConflictBackup
    }));
  }
  for (const action of actions) {
    window.localStorage.setItem(action.storageKey, JSON.stringify(action.value));
  }

  if (pendingImports.length) {
    if (hasConflict) {
      for (const moduleKey of conflictModules) {
        emitSyncState(
          "conflict",
          "Conflit pour " + moduleKey + ". Les deux versions sont archivées; choisis explicitement laquelle conserver.",
          moduleKey
        );
      }
    } else {
      emitSyncState(
        "migration-required",
        pendingImports.length + " module(s) local(aux) attendent une validation d’import."
      );
    }
    return {
      pendingImports: getPendingLocalImports(),
      remoteDocuments: remoteDocuments.size,
      pendingCloudWrites: getPendingCloudWrites().length
    };
  }

  hydrated = true;
  if (hasConflict) {
    for (const moduleKey of conflictModules) {
      emitSyncState(
        "conflict",
        "Conflit pour " + moduleKey + ". Les deux versions sont archivées; choisis explicitement laquelle conserver.",
        moduleKey
      );
    }
  } else if (retryModules.length) {
    emitSyncState("syncing", "Reprise des sauvegardes cloud en attente…");
  } else {
    emitSyncState("connected", "Espace cloud synchronisé.");
  }

  for (const moduleKey of retryModules) {
    enqueueCloudWrite(moduleKey);
  }

  return {
    pendingImports: [],
    remoteDocuments: remoteDocuments.size,
    pendingCloudWrites: getPendingCloudWrites().length,
    conflicts: hasConflict
  };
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

  for (const item of [...pendingImports]) {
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
    clearOutboxDocument(item.moduleKey);
    imported += 1;
  }

  hydrated = true;
  window.localStorage.setItem(OWNER_KEY, activeUserId);
  const remainingWrites = getPendingCloudWrites();
  if (remainingWrites.length) {
    emitSyncState("syncing", imported + " module(s) importé(s); reprise des autres écritures.");
    for (const entry of remainingWrites) enqueueCloudWrite(entry.moduleKey);
  } else {
    emitSyncState("connected", imported + " module(s) importé(s) dans Supabase.");
  }
  return { imported };
}

export async function retryPendingCloudWrites() {
  if (!getSupabaseClient() || !isCloudWorkspaceReady()) {
    throw new Error("Connecte-toi à Supabase avant de relancer la synchronisation.");
  }
  const pending = getPendingCloudWrites();
  if (!pending.length) {
    emitSyncState("connected", "Aucune sauvegarde cloud en attente.");
    return { attempted: 0, synced: 0, failed: 0 };
  }

  emitSyncState("syncing", "Nouvelle tentative de synchronisation…");
  const results = await Promise.all(pending.map((entry) => enqueueCloudWrite(entry.moduleKey)));
  const synced = results.filter(Boolean).length;
  const failed = results.length - synced;
  if (!failed) emitSyncState("connected", synced + " module(s) synchronisé(s).");
  return { attempted: results.length, synced, failed };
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

export function scheduleCloudSync(storageKey, value) {
  const moduleKey = MODULES[storageKey];
  if (!moduleKey || !isCloudWorkspaceReady()) return;

  try {
    saveOutboxDocument(moduleKey, value);
  } catch (error) {
    emitSyncState("error", "Impossible de mettre en file la sauvegarde " + moduleKey + " : " + errorText(error), moduleKey);
    return Promise.resolve(false);
  }

  emitSyncState("syncing", "Synchronisation de " + moduleKey + "…", moduleKey);
  return enqueueCloudWrite(moduleKey);
}

export const CLOUD_MODULE_KEYS = LOCAL_KEYS;
