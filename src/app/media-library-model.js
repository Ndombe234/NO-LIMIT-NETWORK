import { getSupabaseClient } from "../lib/supabase.js";
import { isCloudWorkspaceReady } from "../lib/cloud-sync.js";

export const MEDIA_DB_NAME = "nlmn-media-library";
export const MEDIA_STORE_NAME = "assets";
export const MAX_MEDIA_BYTES = 100 * 1024 * 1024;
export const CLOUD_PREVIEW_URL_TTL_SECONDS = 60 * 60;
export const CLOUD_PREVIEW_REFRESH_INTERVAL_MS = 45 * 60 * 1000;
export const CLOUD_PREVIEW_REFRESH_RETRY_MS = 5 * 60 * 1000;
export const ALLOWED_MEDIA_TYPES = ["image/", "video/", "audio/"];
const MEDIA_BUCKET = "nlmn-media";

export function localMediaSourceId(assetId) {
  const sourceId = String(assetId ?? "").trim();
  if (!sourceId) throw new Error("Identifiant du média local manquant.");
  return sourceId;
}

export function validateMediaFile(file) {
  if (!file || typeof file.name !== "string") throw new Error("Fichier invalide.");
  if (!ALLOWED_MEDIA_TYPES.some((prefix) => file.type?.startsWith(prefix))) {
    throw new Error("Format non pris en charge. Ajoute une image, une vidéo ou un fichier audio.");
  }
  if (file.size <= 0) throw new Error("Le fichier est vide.");
  if (file.size > MAX_MEDIA_BYTES) throw new Error("Le fichier dépasse la limite de 100 Mo.");
  return true;
}

export function mediaKind(type = "") {
  if (type.startsWith("image/")) return "image";
  if (type.startsWith("video/")) return "video";
  if (type.startsWith("audio/")) return "audio";
  return "other";
}

export function formatBytes(bytes) {
  if (bytes < 1024) return bytes + " o";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " Ko";
  return (bytes / (1024 * 1024)).toFixed(1) + " Mo";
}

export function filterMedia(assets, filter = "all", query = "") {
  const normalized = query.trim().toLocaleLowerCase("fr");
  return assets.filter((asset) => {
    const kind = mediaKind(asset.type);
    const matchesKind = filter === "all" || kind === filter;
    const matchesQuery = !normalized || [asset.name, asset.type, asset.notes || ""]
      .some((value) => value.toLocaleLowerCase("fr").includes(normalized));
    return matchesKind && matchesQuery;
  }).sort((a, b) => b.createdAt - a.createdAt);
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) return reject(new Error("IndexedDB n'est pas disponible dans ce navigateur."));
    const request = indexedDB.open(MEDIA_DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) {
        db.createObjectStore(MEDIA_STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Impossible d'ouvrir la bibliothèque."));
  });
}

async function withStore(mode, action) {
  const db = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE_NAME, mode);
      const store = tx.objectStore(MEDIA_STORE_NAME);
      let result;
      try { result = action(store); } catch (error) { reject(error); return; }
      tx.oncomplete = () => resolve(result?.result ?? result);
      tx.onerror = () => reject(tx.error || new Error("Échec de l'opération de stockage."));
      tx.onabort = () => reject(tx.error || new Error("Opération de stockage annulée."));
    });
  } finally {
    db.close();
  }
}

async function listLocalMediaAssets() {
  return withStore("readonly", (store) => store.getAll());
}

async function currentCloudUser(supabase) {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  if (!data?.user) throw new Error("La session Supabase a expiré. Reconnecte-toi.");
  return data.user;
}

async function listCloudMediaAssets(supabase) {
  const { data, error } = await supabase
    .from("workspace_media_assets")
    .select("id,object_path,file_name,mime_type,byte_size,notes,created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;

  return Promise.all((data || []).map(async (asset) => {
    const { data: signed, error: signedError } = await supabase.storage
      .from(MEDIA_BUCKET)
      .createSignedUrl(asset.object_path, CLOUD_PREVIEW_URL_TTL_SECONDS);
    if (signedError) throw signedError;
    return {
      id: asset.id,
      name: asset.file_name,
      type: asset.mime_type,
      size: Number(asset.byte_size),
      notes: asset.notes || "",
      createdAt: Date.parse(asset.created_at) || Date.now(),
      previewUrl: signed.signedUrl,
      objectPath: asset.object_path,
      storageKind: "supabase"
    };
  }));
}

export async function listMediaAssets() {
  const supabase = getSupabaseClient();
  if (supabase && isCloudWorkspaceReady()) {
    const cloudAssets = await listCloudMediaAssets(supabase);
    let localAssets = [];
    try {
      localAssets = (await listLocalMediaAssets()).map((asset) => ({ ...asset, storageKind: "indexeddb" }));
    } catch {
      // Cloud files remain usable even when the browser's legacy media database is unavailable.
    }
    return [...cloudAssets, ...localAssets].sort((a, b) => b.createdAt - a.createdAt);
  }
  return listLocalMediaAssets();
}

async function toCloudMediaAsset(supabase, asset) {
  const { data: signed, error: signedError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .createSignedUrl(asset.object_path, CLOUD_PREVIEW_URL_TTL_SECONDS);
  if (signedError) throw signedError;

  return {
    id: asset.id,
    name: asset.file_name,
    type: asset.mime_type,
    size: Number(asset.byte_size),
    notes: asset.notes || "",
    createdAt: Date.parse(asset.created_at) || Date.now(),
    previewUrl: signed.signedUrl,
    objectPath: asset.object_path,
    localSourceId: asset.local_source_id || undefined,
    storageKind: "supabase"
  };
}

async function findMigratedCloudAsset(supabase, localSourceId) {
  if (!localSourceId) return null;
  const { data, error } = await supabase
    .from("workspace_media_assets")
    .select("id,object_path,file_name,mime_type,byte_size,notes,created_at,local_source_id")
    .eq("local_source_id", localSourceId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveMediaAsset(file, notes = "", options = {}) {
  validateMediaFile(file);
  const supabase = getSupabaseClient();

  if (supabase && isCloudWorkspaceReady()) {
    const user = await currentCloudUser(supabase);
    const localSourceId = options?.localSourceId == null
      ? null
      : localMediaSourceId(options.localSourceId);

    // An already-uploaded IndexedDB asset is reused on retry instead of duplicated.
    const existingAsset = await findMigratedCloudAsset(supabase, localSourceId);
    if (existingAsset) return toCloudMediaAsset(supabase, existingAsset);

    const id = globalThis.crypto?.randomUUID?.() || "asset-" + Date.now() + "-" + Math.random().toString(16).slice(2);
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 140) || "media";
    const objectPath = user.id + "/" + id + "/" + safeName;

    const { error: uploadError } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(objectPath, file, { contentType: file.type, upsert: false, cacheControl: "3600" });
    if (uploadError) throw uploadError;

    const { error: metadataError } = await supabase.from("workspace_media_assets").insert({
      id,
      owner_id: user.id,
      object_path: objectPath,
      file_name: file.name,
      mime_type: file.type,
      byte_size: file.size,
      notes: String(notes).slice(0, 300),
      local_source_id: localSourceId
    });

    if (metadataError) {
      // A concurrent/retried migration may have won the unique owner/source key.
      const racedAsset = await findMigratedCloudAsset(supabase, localSourceId).catch(() => null);
      await supabase.storage.from(MEDIA_BUCKET).remove([objectPath]);
      if (racedAsset) return toCloudMediaAsset(supabase, racedAsset);
      throw metadataError;
    }

    const { data: signed, error: signedError } = await supabase.storage
      .from(MEDIA_BUCKET)
      .createSignedUrl(objectPath, CLOUD_PREVIEW_URL_TTL_SECONDS);
    if (signedError) {
      await supabase.from("workspace_media_assets").delete().eq("id", id);
      await supabase.storage.from(MEDIA_BUCKET).remove([objectPath]);
      throw signedError;
    }

    return {
      id,
      name: file.name,
      type: file.type,
      size: file.size,
      notes: String(notes).slice(0, 300),
      createdAt: Date.now(),
      previewUrl: signed.signedUrl,
      objectPath,
      localSourceId: localSourceId || undefined,
      storageKind: "supabase"
    };
  }

  const asset = {
    id: globalThis.crypto?.randomUUID?.() || "asset-" + Date.now() + "-" + Math.random().toString(16).slice(2),
    name: file.name,
    type: file.type,
    size: file.size,
    createdAt: Date.now(),
    notes: String(notes).slice(0, 300),
    blob: file,
    storageKind: "indexeddb"
  };
  await withStore("readwrite", (store) => store.add(asset));
  return { ...asset, blob: undefined };
}

export async function deleteMediaAsset(id) {
  const supabase = getSupabaseClient();
  if (supabase && isCloudWorkspaceReady()) {
    const { data: asset, error: readError } = await supabase
      .from("workspace_media_assets")
      .select("object_path")
      .eq("id", id)
      .maybeSingle();
    if (readError) throw readError;

    if (asset) {
      const { error: storageError } = await supabase.storage.from(MEDIA_BUCKET).remove([asset.object_path]);
      if (storageError) throw storageError;
      const { error: metadataError } = await supabase
        .from("workspace_media_assets")
        .delete()
        .eq("id", id);
      if (metadataError) throw metadataError;
      return true;
    }
  }

  return withStore("readwrite", (store) => store.delete(id));
}

export async function readMediaBlob(id) {
  const supabase = getSupabaseClient();
  if (supabase && isCloudWorkspaceReady()) {
    const { data: asset, error: readError } = await supabase
      .from("workspace_media_assets")
      .select("object_path,file_name,mime_type")
      .eq("id", id)
      .maybeSingle();
    if (readError) throw readError;
    if (asset) {
      const { data, error } = await supabase.storage.from(MEDIA_BUCKET).download(asset.object_path);
      if (error) throw error;
      return { id, name: asset.file_name, type: asset.mime_type, blob: data, storageKind: "supabase" };
    }
  }
  return withStore("readonly", (store) => store.get(id));
}


export async function migrateLocalMediaAssets(onProgress = () => {}) {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudWorkspaceReady()) {
    throw new Error("Connecte-toi à Supabase avant de migrer les médias locaux.");
  }

  const localAssets = await listLocalMediaAssets();
  const report = {
    total: localAssets.length,
    uploaded: 0,
    removedFromLocal: 0,
    retainedLocally: 0,
    failed: []
  };

  for (let index = 0; index < localAssets.length; index += 1) {
    const summary = localAssets[index];
    onProgress({
      current: index + 1,
      total: localAssets.length,
      name: summary.name,
      status: "uploading"
    });

    try {
      const stored = await withStore("readonly", (store) => store.get(summary.id));
      if (!stored?.blob) {
        throw new Error("Le fichier d’origine est introuvable dans IndexedDB.");
      }

      const mimeType = stored.type || stored.blob.type || "";
      const file = new File([stored.blob], stored.name, {
        type: mimeType,
        lastModified: Number(stored.createdAt) || Date.now()
      });
      const cloudAsset = await saveMediaAsset(file, stored.notes || "", { localSourceId: localMediaSourceId(stored.id) });
      if (cloudAsset.storageKind !== "supabase") {
        throw new Error("Supabase n’a pas confirmé le stockage distant.");
      }

      report.uploaded += 1;
      try {
        await withStore("readwrite", (store) => store.delete(stored.id));
        report.removedFromLocal += 1;
        onProgress({
          current: index + 1,
          total: localAssets.length,
          name: summary.name,
          status: "migrated"
        });
      } catch {
        report.retainedLocally += 1;
        report.failed.push({
          id: summary.id,
          name: summary.name,
          message: "Copie cloud créée, mais la copie locale n’a pas pu être retirée."
        });
        onProgress({
          current: index + 1,
          total: localAssets.length,
          name: summary.name,
          status: "uploaded-local-copy-retained"
        });
      }
    } catch (error) {
      report.retainedLocally += 1;
      report.failed.push({
        id: summary.id,
        name: summary.name,
        message: error.message || "Échec de la migration."
      });
      onProgress({
        current: index + 1,
        total: localAssets.length,
        name: summary.name,
        status: "failed",
        error: error.message || "Échec de la migration."
      });
    }
  }

  return report;
}
