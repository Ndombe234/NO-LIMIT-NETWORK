export const MEDIA_DB_NAME = "nlmn-media-library";
export const MEDIA_STORE_NAME = "assets";
export const MAX_MEDIA_BYTES = 100 * 1024 * 1024;
export const ALLOWED_MEDIA_TYPES = ["image/", "video/", "audio/"];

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

export async function listMediaAssets() {
  return withStore("readonly", (store) => store.getAll());
}

export async function saveMediaAsset(file, notes = "") {
  validateMediaFile(file);
  const asset = {
    id: globalThis.crypto?.randomUUID?.() || "asset-" + Date.now() + "-" + Math.random().toString(16).slice(2),
    name: file.name,
    type: file.type,
    size: file.size,
    createdAt: Date.now(),
    notes: String(notes).slice(0, 300),
    blob: file
  };
  await withStore("readwrite", (store) => store.add(asset));
  return { ...asset, blob: undefined };
}

export async function deleteMediaAsset(id) {
  return withStore("readwrite", (store) => store.delete(id));
}

export async function readMediaBlob(id) {
  return withStore("readonly", (store) => store.get(id));
}
