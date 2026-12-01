import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AudioLines, FileImage, FileVideo, FolderOpen, Search, Trash2, Upload, X } from "lucide-react";
import { CLOUD_PREVIEW_REFRESH_INTERVAL_MS, CLOUD_PREVIEW_REFRESH_RETRY_MS, deleteMediaAsset, filterMedia, formatBytes, listMediaAssets, mediaKind, migrateLocalMediaAssets, saveMediaAsset } from "./media-library-model.js";
import { isCloudWorkspaceReady } from "../lib/cloud-sync.js";
import { finishOperation, startOperation } from "./operations-model.js";
import "./media-library.css";

export default function MediaLibraryWorkspace() {
  const [assets, setAssets] = useState([]);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [urls, setUrls] = useState({});
  const [migrationBusy, setMigrationBusy] = useState(false);
  const [migrationProgress, setMigrationProgress] = useState(null);
  const inputRef = useRef(null);
  const lastRefreshAtRef = useRef(0);
  const lastRefreshAttemptAtRef = useRef(0);
  const refreshFailedRef = useRef(false);
  const refreshInFlightRef = useRef(null);

  const refresh = useCallback(async () => {
    if (refreshInFlightRef.current) return refreshInFlightRef.current;

    lastRefreshAttemptAtRef.current = Date.now();
    const request = (async () => {
      try {
        const stored = await listMediaAssets();
        setAssets(stored);
        setError("");
        lastRefreshAtRef.current = Date.now();
        refreshFailedRef.current = false;
      } catch (err) {
        refreshFailedRef.current = true;
        setError(err.message || "Impossible de lire la bibliothèque.");
      }
    })();

    refreshInFlightRef.current = request;
    try {
      await request;
    } finally {
      if (refreshInFlightRef.current === request) refreshInFlightRef.current = null;
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  useEffect(() => {
    const refreshExpiredPreviews = () => {
      if (document.visibilityState === "hidden" || !isCloudWorkspaceReady()) return;
      const now = Date.now();
      const refreshDue = now - lastRefreshAtRef.current >= CLOUD_PREVIEW_REFRESH_INTERVAL_MS;
      const retryDue = now - lastRefreshAttemptAtRef.current >= CLOUD_PREVIEW_REFRESH_RETRY_MS;
      if (!refreshDue || (refreshFailedRef.current && !retryDue)) return;
      void refresh();
    };

    const timer = window.setInterval(refreshExpiredPreviews, 60 * 1000);
    window.addEventListener("focus", refreshExpiredPreviews);
    document.addEventListener("visibilitychange", refreshExpiredPreviews);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshExpiredPreviews);
      document.removeEventListener("visibilitychange", refreshExpiredPreviews);
    };
  }, [refresh]);

  useEffect(() => {
    const next = {};
    for (const asset of assets) {
      if (asset.blob) next[asset.id] = URL.createObjectURL(asset.blob);
    }
    setUrls(next);
    return () => Object.values(next).forEach((url) => URL.revokeObjectURL(url));
  }, [assets]);

  const visible = useMemo(() => filterMedia(assets, filter, query), [assets, filter, query]);
  const localAssetsCount = assets.filter((asset) => asset.storageKind !== "supabase").length;
  const cloudReady = isCloudWorkspaceReady();
  const counts = useMemo(() => ({
    all: assets.length,
    image: assets.filter((item) => mediaKind(item.type) === "image").length,
    video: assets.filter((item) => mediaKind(item.type) === "video").length,
    audio: assets.filter((item) => mediaKind(item.type) === "audio").length
  }), [assets]);

  async function importFiles(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setBusy(true);
    setError("");
    setMessage("");
    let added = 0;
    let cloudAdded = 0;
    const failures = [];
    for (const file of files) {
      let operation = null;
      try {
        operation = startOperation({ title: "Importer · " + file.name, category: "media" });
        const savedAsset = await saveMediaAsset(file, notes);
        added += 1;
        if (savedAsset.storageKind === "supabase") cloudAdded += 1;
        if (operation) finishOperation(operation.id, "succeeded", savedAsset.storageKind === "supabase" ? "Fichier envoyé dans le stockage privé Supabase." : "Fichier ajouté à IndexedDB local.");
      } catch (err) {
        const message = err.message || "Échec de l'import.";
        const blocked = /format non pris en charge|fichier est vide|dépasse la limite/i.test(message);
        if (operation) finishOperation(operation.id, blocked ? "blocked" : "failed", message);
        failures.push(file.name + ": " + message);
      }
    }
    await refresh();
    setBusy(false);
    setNotes("");
    event.target.value = "";
    if (added) setMessage(added + " fichier(s) ajouté(s). " + cloudAdded + " dans le cloud privé Supabase ; " + (added - cloudAdded) + " en stockage local.");
    if (failures.length) setError(failures.join(" · "));
  }

  async function migrateLocalAssets() {
    if (!cloudReady || !localAssetsCount || migrationBusy) return;
    const approved = window.confirm(
      "Envoyer " + localAssetsCount + " média(s) de ce navigateur vers le stockage privé Supabase ? " +
      "La copie locale ne sera retirée qu’après confirmation de l’enregistrement cloud."
    );
    if (!approved) return;

    const operation = startOperation({
      title: "Migrer les médias locaux vers Supabase",
      category: "media"
    });
    setMigrationBusy(true);
    setMigrationProgress({ current: 0, total: localAssetsCount, name: "", status: "starting" });
    setError("");
    setMessage("");

    try {
      const report = await migrateLocalMediaAssets(setMigrationProgress);
      await refresh();
      if (report.failed.length) {
        finishOperation(operation.id, "failed", report.uploaded + " fichier(s) envoyé(s); " + report.failed.length + " problème(s), copies locales conservées.");
        setError(report.failed.map((item) => item.name + " : " + item.message).join(" · "));
      } else {
        finishOperation(operation.id, "succeeded", report.uploaded + " fichier(s) transféré(s) et vérifié(s) dans Supabase.");
      }
      setMessage(
        report.uploaded + " média(s) envoyé(s) dans Supabase; " +
        report.removedFromLocal + " copie(s) locale(s) retirée(s) après confirmation."
      );
    } catch (migrationError) {
      finishOperation(operation.id, "failed", migrationError.message || "La migration média a échoué.");
      setError(migrationError.message || "Impossible de migrer les médias locaux.");
    } finally {
      setMigrationBusy(false);
      setMigrationProgress(null);
    }
  }

  async function removeAsset(asset) {
    if (!window.confirm("Supprimer « " + asset.name + " » de cette bibliothèque ?")) return;
    let operation = null;
    try {
      operation = startOperation({ title: "Supprimer · " + asset.name, category: "media" });
      await deleteMediaAsset(asset.id);
      if (operation) finishOperation(operation.id, "succeeded", "Fichier retiré du stockage correspondant.");
      await refresh();
      setMessage(asset.storageKind === "supabase" ? "Fichier supprimé du stockage cloud privé." : "Fichier supprimé de la bibliothèque locale.");
      setError("");
    } catch (err) {
      const message = err.message || "La suppression a échoué.";
      if (operation) finishOperation(operation.id, "failed", message);
      setError(message);
    }
  }

  function preview(asset) {
    const src = urls[asset.id] || asset.previewUrl;
    if (!src) return <div className="nlmn-media-file-icon"><FolderOpen size={23} /></div>;
    if (mediaKind(asset.type) === "image") return <img src={src} alt={asset.name} loading="lazy" />;
    if (mediaKind(asset.type) === "video") return <video src={src} controls preload="metadata" aria-label={"Aperçu " + asset.name} />;
    if (mediaKind(asset.type) === "audio") return <div className="nlmn-media-audio-preview"><AudioLines size={28} /><audio src={src} controls preload="metadata" aria-label={"Lecture " + asset.name} /></div>;
    return null;
  }

  return (
    <section className="nlmn-media-library">
      <div className="nlmn-media-heading">
        <div><div className="nlmn-eyebrow">BIBLIOTHÈQUE DE PRODUCTION</div><h1>Media Assets</h1><p>Centralise les images, vidéos et fichiers audio utilisés dans tes productions.</p></div>
        <button className="nlmn-primary-button" type="button" onClick={() => inputRef.current?.click()} disabled={busy}><Upload size={16} /> {busy ? "Import en cours…" : "Importer des médias"}</button>
        <input ref={inputRef} className="nlmn-media-hidden-input" type="file" accept="image/*,video/*,audio/*" multiple onChange={importFiles} aria-label="Sélectionner des fichiers médias" />
      </div>

      <div className="nlmn-media-import-panel">
        <div className="nlmn-media-import-icon"><Upload size={19} /></div>
        <div className="nlmn-media-import-copy"><strong>Ajoute tes fichiers à la bibliothèque</strong><span>Images, vidéos et audio · 100 Mo maximum par fichier</span></div>
        <label className="nlmn-media-notes">Note commune (facultatif)<input value={notes} maxLength={300} onChange={(event) => setNotes(event.target.value)} placeholder="Ex. Campagne de novembre" /></label>
        <button className="nlmn-secondary-button" type="button" onClick={() => inputRef.current?.click()} disabled={busy}>Choisir les fichiers</button>
      </div>

      <div className="nlmn-media-counts">
        <div><strong>{counts.all}</strong><span>Fichiers</span></div>
        <div><strong>{counts.image}</strong><span>Images</span></div>
        <div><strong>{counts.video}</strong><span>Vidéos</span></div>
        <div><strong>{counts.audio}</strong><span>Audio</span></div>
      </div>

      {message && <p className="nlmn-media-message" role="status">{message}</p>}
      {error && <p className="nlmn-media-error" role="alert">{error}</p>}

      {cloudReady && localAssetsCount > 0 && (
        <div className="nlmn-media-migration-panel">
          <div>
            <strong>{localAssetsCount} média(s) encore stocké(s) sur cet appareil</strong>
            <span>Transfère-les vers le bucket privé Supabase. Chaque copie locale est conservée tant que l’envoi distant n’a pas été confirmé.</span>
            {migrationProgress && <small>{migrationProgress.current}/{migrationProgress.total} · {migrationProgress.name} · {migrationProgress.status === "failed" ? "Échec" : migrationProgress.status === "migrated" ? "Migré" : "Transfert en cours"}</small>}
          </div>
          <button className="nlmn-secondary-button" type="button" onClick={migrateLocalAssets} disabled={migrationBusy}>
            {migrationBusy ? "Migration en cours…" : "Migrer les médias locaux vers Supabase"}
          </button>
        </div>
      )}

      <div className="nlmn-media-toolbar">
        <div className="nlmn-media-tabs" role="group" aria-label="Filtrer les médias">
          {["all", "image", "video", "audio"].map((kind) => <button key={kind} type="button" className={filter === kind ? "is-selected" : ""} onClick={() => setFilter(kind)}>{kind === "all" ? "Tous" : kind === "image" ? "Images" : kind === "video" ? "Vidéos" : "Audio"} ({counts[kind]})</button>)}
        </div>
        <label className="nlmn-media-search"><Search size={15} /><input aria-label="Rechercher un média" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un fichier…" /></label>
      </div>

      {visible.length ? <div className="nlmn-media-grid">
        {visible.map((asset) => <article className="nlmn-media-card" key={asset.id}>
          <div className={"nlmn-media-preview kind-" + mediaKind(asset.type)}>{preview(asset)}</div>
          <div className="nlmn-media-card-info"><div className="nlmn-media-name" title={asset.name}>{asset.name}</div><div className="nlmn-media-meta"><span>{mediaKind(asset.type).toUpperCase()}</span><span>{asset.storageKind === "supabase" ? "CLOUD PRIVÉ" : "LOCAL"}</span><span>{formatBytes(asset.size)}</span></div>{asset.notes && <p>{asset.notes}</p>}<div className="nlmn-media-card-actions"><span>{new Date(asset.createdAt).toLocaleDateString("fr-FR")}</span><button className="nlmn-icon-button" type="button" aria-label={"Supprimer " + asset.name} onClick={() => removeAsset(asset)}><Trash2 size={15} /></button></div></div>
        </article>)}
      </div> : <div className="nlmn-media-empty"><span><FileImage size={23} /></span><h2>{query ? "Aucun média trouvé" : assets.length ? "Aucun fichier dans cette catégorie" : "Ta bibliothèque est vide"}</h2><p>{query ? "Essaie un autre nom de fichier ou une autre note." : "Importe tes premiers fichiers pour les retrouver et les prévisualiser ici."}</p>{!query && !assets.length && <button className="nlmn-primary-button" type="button" onClick={() => inputRef.current?.click()}><Upload size={15} /> Importer un média</button>}</div>}

      <p className="nlmn-media-storage-note">Médias nouveaux stockés dans le bucket privé Supabase. Les anciens fichiers IndexedDB restent sur cet appareil jusqu’à leur migration dédiée. Les URL d’aperçu cloud sont temporaires et protégées.</p>
    </section>
  );
}
