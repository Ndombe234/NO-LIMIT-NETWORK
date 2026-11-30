import React, { useEffect, useMemo, useRef, useState } from "react";
import AppShell from "./AppShell.jsx";
import {
  getCloudConflicts,
  getCloudSyncState,
  getPendingCloudWrites,
  getPendingLocalImports,
  hydrateCloudWorkspace,
  importPendingLocalData,
  retryPendingCloudWrites,
  resetCloudWorkspace,
  resolveCloudConflict
} from "../lib/cloud-sync.js";
import { getSupabaseClient, isSupabaseConfigured } from "../lib/supabase.js";
import "./cloud-workspace-gate.css";

export default function CloudWorkspaceGate() {
  const client = useMemo(() => getSupabaseClient(), []);
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(!client);
  const [authMode, setAuthMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [retryToken, setRetryToken] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState([]);
  const [workspaceReady, setWorkspaceReady] = useState(false);
  const [syncState, setSyncState] = useState(getCloudSyncState());
  const [migrationBusy, setMigrationBusy] = useState(false);
  const [syncRetryBusy, setSyncRetryBusy] = useState(false);
  const [pendingCloudWrites, setPendingCloudWrites] = useState(getPendingCloudWrites());
  const [cloudConflicts, setCloudConflicts] = useState(getCloudConflicts());
  const [conflictBusy, setConflictBusy] = useState(null);
  const hydratedUser = useRef(null);

  useEffect(() => {
    if (!client) return undefined;
    let mounted = true;

    client.auth.getSession().then(({ data, error: sessionError }) => {
      if (!mounted) return;
      if (sessionError) setError(sessionError.message);
      setSession(data?.session || null);
      setAuthReady(true);
    });

    const { data } = client.auth.onAuthStateChange((event, nextSession) => {
      if (!mounted) return;
      if (event === "PASSWORD_RECOVERY") {
        setAuthMode("updatePassword");
        setPassword("");
        setError("");
        setMessage("Choisis un nouveau mot de passe pour terminer la récupération.");
      }
      setSession(nextSession || null);
      if (!nextSession) {
        hydratedUser.current = null;
        setPending([]);
        setWorkspaceReady(false);
        resetCloudWorkspace();
      }
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, [client]);

  useEffect(() => {
    const update = (event) => {
      setSyncState(event.detail || getCloudSyncState());
      setPendingCloudWrites(getPendingCloudWrites());
      setCloudConflicts(getCloudConflicts());
    };
    window.addEventListener("nlmn:cloud-sync-status", update);
    return () => window.removeEventListener("nlmn:cloud-sync-status", update);
  }, []);

  useEffect(() => {
    const userId = session?.user?.id;
    if (!client || !userId || authMode === "updatePassword" || hydratedUser.current === userId) return undefined;
    let cancelled = false;
    hydratedUser.current = userId;
    setWorkspaceReady(false);
    setError("");
    setMessage("");

    hydrateCloudWorkspace(userId).then((result) => {
      if (cancelled) return;
      const imports = getPendingLocalImports();
      setPending(imports);
      setWorkspaceReady(imports.length === 0);
      if (imports.length) setMessage("Des données existent encore dans ce navigateur. Elles seront importées uniquement après ta validation.");
    }).catch((syncError) => {
      if (cancelled) return;
      hydratedUser.current = null;
      setError(syncError.message || "Impossible de préparer l’espace cloud.");
    });

    return () => { cancelled = true; };
  }, [client, session?.user?.id, retryToken, authMode]);

  async function submitAuth(event) {
    event.preventDefault();
    if (!client) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (authMode === "signup") {
        const { data, error: authError } = await client.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } });
        if (authError) throw authError;
        if (data.session) {
          setSession(data.session);
          setMessage("Compte créé. Préparation de ton espace cloud…");
        } else {
          setMessage("Compte créé. Vérifie ta boîte e-mail pour confirmer l’adresse avant de te connecter.");
          setAuthMode("signin");
        }
      } else {
        const { data, error: authError } = await client.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        setSession(data.session);
      }
    } catch (authError) {
      setError(authError.message || "Authentification impossible.");
    } finally {
      setBusy(false);
    }
  }


  async function sendPasswordReset(event) {
    event.preventDefault();
    if (!client) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const { error: resetError } = await client.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: window.location.origin
      });
      if (resetError) throw resetError;
      setMessage("Si cette adresse correspond à un compte, un lien de réinitialisation vient d’être envoyé.");
    } catch (resetError) {
      setError(resetError.message || "Impossible d’envoyer le lien de réinitialisation.");
    } finally {
      setBusy(false);
    }
  }

  async function saveRecoveredPassword(event) {
    event.preventDefault();
    if (!client) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const { error: updateError } = await client.auth.updateUser({ password });
      if (updateError) throw updateError;
      const { error: signOutError } = await client.auth.signOut();
      if (signOutError) throw signOutError;
      setSession(null);
      setPassword("");
      setAuthMode("signin");
      setMessage("Mot de passe mis à jour. Connecte-toi avec ton nouveau mot de passe.");
    } catch (updateError) {
      setError(updateError.message || "Impossible de modifier le mot de passe.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    if (!client) return;
    setBusy(true);
    const { error: signOutError } = await client.auth.signOut();
    if (signOutError) setError(signOutError.message);
    setSession(null);
    setBusy(false);
  }

  async function resolveConflict(moduleKey, choice) {
    setConflictBusy(moduleKey + ":" + choice);
    setError("");
    try {
      await resolveCloudConflict(moduleKey, choice);
      setCloudConflicts(getCloudConflicts());
      setPendingCloudWrites(getPendingCloudWrites());
      setMessage(choice === "cloud"
        ? "Version Supabase restaurée pour " + moduleKey + "."
        : "Version locale conservée et enregistrée dans Supabase pour " + moduleKey + ".");
    } catch (conflictError) {
      setError(conflictError.message || "La résolution du conflit a échoué.");
    } finally {
      setConflictBusy(null);
    }
  }

  async function retrySync() {
    setSyncRetryBusy(true);
    setError("");
    try {
      const result = await retryPendingCloudWrites();
      setPendingCloudWrites(getPendingCloudWrites());
      setMessage(result.failed
        ? result.synced + " module(s) synchronisé(s); " + result.failed + " restent en attente."
        : result.synced + " module(s) synchronisé(s).");
    } catch (retryError) {
      setError(retryError.message || "Impossible de relancer la synchronisation.");
    } finally {
      setSyncRetryBusy(false);
    }
  }

  async function approveMigration() {
    setMigrationBusy(true);
    setError("");
    try {
      await importPendingLocalData();
      setPending([]);
      setWorkspaceReady(true);
      setMessage("Import terminé. Les modifications suivantes seront synchronisées dans Supabase.");
    } catch (migrationError) {
      setError(migrationError.message || "L’import n’a pas pu être terminé.");
    } finally {
      setMigrationBusy(false);
    }
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="nlmn-gate-root">
        <div className="nlmn-gate-local-notice" role="note">
          <strong>Mode local — Supabase non configuré</strong>
          <span>Les données restent sur cet appareil. Ajoute les variables Vite documentées dans .env.example pour activer l’espace cloud.</span>
        </div>
        <AppShell />
      </div>
    );
  }

  if (!authReady) {
    return <main className="nlmn-gate-screen"><section className="nlmn-gate-card"><span className="nlmn-gate-kicker">NO LIMITS MEDIA NETWORK</span><h1>Connexion à l’espace cloud</h1><p>Vérification de ta session sécurisée…</p></section></main>;
  }

  if (authMode === "updatePassword") {
    if (!session) {
      return (
        <main className="nlmn-gate-screen">
          <section className="nlmn-gate-card">
            <span className="nlmn-gate-kicker">NO LIMITS MEDIA NETWORK</span>
            <h1>Lien de récupération invalide</h1>
            <p>Le lien a expiré ou a déjà été utilisé. Demande un nouveau lien pour continuer.</p>
            {error && <p className="nlmn-gate-error" role="alert">{error}</p>}
            <button className="nlmn-gate-link" type="button" onClick={() => { setAuthMode("recovery"); setError(""); setMessage(""); }}>Demander un nouveau lien</button>
          </section>
        </main>
      );
    }

    return (
      <main className="nlmn-gate-screen">
        <section className="nlmn-gate-card">
          <span className="nlmn-gate-kicker">ESPACE CLOUD SÉCURISÉ</span>
          <h1>Choisir un nouveau mot de passe</h1>
          <p>Utilise un mot de passe unique d’au moins 8 caractères.</p>
          <form className="nlmn-gate-form" onSubmit={saveRecoveredPassword}>
            <label>Nouveau mot de passe<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
            {error && <p className="nlmn-gate-error" role="alert">{error}</p>}
            <button className="nlmn-gate-primary" disabled={busy}>{busy ? "Mise à jour…" : "Enregistrer le nouveau mot de passe"}</button>
          </form>
        </section>
      </main>
    );
  }

  if (authMode === "recovery") {
    return (
      <main className="nlmn-gate-screen">
        <section className="nlmn-gate-card">
          <span className="nlmn-gate-kicker">NO LIMITS MEDIA NETWORK</span>
          <h1>Réinitialiser le mot de passe</h1>
          <p>Indique l’adresse e-mail du compte. Si elle existe, un lien sécurisé sera envoyé.</p>
          <form className="nlmn-gate-form" onSubmit={sendPasswordReset}>
            <label>Adresse e-mail<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
            {error && <p className="nlmn-gate-error" role="alert">{error}</p>}
            {message && <p className="nlmn-gate-message" role="status">{message}</p>}
            <button className="nlmn-gate-primary" disabled={busy}>{busy ? "Envoi…" : "Envoyer le lien de réinitialisation"}</button>
          </form>
          <button className="nlmn-gate-link" type="button" onClick={() => { setAuthMode("signin"); setError(""); setMessage(""); }}>Retour à la connexion</button>
        </section>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="nlmn-gate-screen">
        <section className="nlmn-gate-card">
          <span className="nlmn-gate-kicker">NO LIMITS MEDIA NETWORK</span>
          <h1>{authMode === "signup" ? "Créer ton espace cloud" : "Connexion sécurisée"}</h1>
          <p>Connecte-toi pour accéder à tes données synchronisées et à ta bibliothèque cloud privée.</p>
          <form className="nlmn-gate-form" onSubmit={submitAuth}>
            <label>Adresse e-mail<input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
            <label>Mot de passe<input type="password" minLength={8} autoComplete={authMode === "signup" ? "new-password" : "current-password"} required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
            {error && <p className="nlmn-gate-error" role="alert">{error}</p>}
            {message && <p className="nlmn-gate-message" role="status">{message}</p>}
            <button className="nlmn-gate-primary" disabled={busy}>{busy ? "Traitement…" : authMode === "signup" ? "Créer le compte" : "Se connecter"}</button>
          </form>
          {authMode === "signin" ? (
            <button className="nlmn-gate-link" type="button" onClick={() => { setAuthMode("recovery"); setPassword(""); setError(""); setMessage(""); }}>
              Mot de passe oublié ?
            </button>
          ) : null}
          <button className="nlmn-gate-link" type="button" onClick={() => { setAuthMode(authMode === "signup" ? "signin" : "signup"); setError(""); setMessage(""); setPassword(""); }}>
            {authMode === "signup" ? "J’ai déjà un compte" : "Créer un compte"}
          </button>
          <small>Les droits d’accès aux données sont contrôlés par PostgreSQL RLS. Aucun rôle administrateur n’est attribué automatiquement.</small>
        </section>
      </main>
    );
  }

  if (!workspaceReady) {
    return (
      <main className="nlmn-gate-screen">
        <section className="nlmn-gate-card">
          <span className="nlmn-gate-kicker">ESPACE CLOUD PERSONNEL</span>
          <h1>{pending.length ? "Importer les données locales ?" : "Préparation de l’espace…"}</h1>
          {pending.length ? (
            <>
              <p>Des données sont encore présentes dans ce navigateur. Elles ne seront pas copiées vers ce compte sans validation.</p>
              <div className="nlmn-gate-import-list">
                {pending.map((item) => <div key={item.moduleKey}><span>{item.moduleKey.replaceAll("_", " ")}</span><strong>{item.count}</strong></div>)}
              </div>
              {message && <p className="nlmn-gate-message" role="status">{message}</p>}
              {error && <p className="nlmn-gate-error" role="alert">{error}</p>}
              <button className="nlmn-gate-primary" type="button" disabled={migrationBusy} onClick={approveMigration}>
                {migrationBusy ? "Import en cours…" : "Importer ces données dans mon compte"}
              </button>
              <button className="nlmn-gate-link" type="button" onClick={signOut}>Annuler et se déconnecter</button>
            </>
          ) : (
            <>
              <p>Chargement des données de ton compte Supabase…</p>
              {error && <p className="nlmn-gate-error" role="alert">{error}</p>}
              <button className="nlmn-gate-link" type="button" onClick={() => { hydratedUser.current = null; setRetryToken((value) => value + 1); }}>Réessayer</button>
              <button className="nlmn-gate-link" type="button" onClick={signOut}>Se déconnecter</button>
            </>
          )}
        </section>
      </main>
    );
  }

  return (
    <div className="nlmn-gate-root">
      <div className={"nlmn-gate-cloud-bar state-" + syncState.status}>
        <span><i />Supabase · {syncState.status === "syncing" ? "Synchronisation…" : syncState.status === "error" ? "Erreur" : syncState.status === "conflict" ? "Conflit à résoudre" : "Connecté"}</span>
        <small>{session.user.email}{pendingCloudWrites.length ? " · " + pendingCloudWrites.length + " sauvegarde(s) en attente" : ""}</small>
        <button type="button" onClick={signOut} disabled={busy}>Déconnexion</button>
      </div>
      {syncState.status === "conflict" && cloudConflicts.length > 0 ? (
        <section className="nlmn-gate-conflict-panel" aria-label="Résolution des conflits de synchronisation">
          <div>
            <strong>Choisir quelle version conserver</strong>
            <p>Les versions locale et cloud sont sauvegardées. Aucune n’est remplacée sans ton choix.</p>
          </div>
          {cloudConflicts.map((item) => (
            <article className="nlmn-gate-conflict-item" key={item.moduleKey}>
              <div>
                <strong>{item.label.replaceAll("_", " ")}</strong>
                <small>Version locale : {item.localCount} élément(s) · Version cloud : {item.remoteDeleted ? "document supprimé" : item.remoteCount + " élément(s)"} · révision distante {item.remoteRevision}</small>
              </div>
              <details className="nlmn-gate-conflict-preview">
                <summary>Comparer les aperçus des deux versions</summary>
                <div className="nlmn-gate-conflict-preview-grid">
                  <div><strong>Version locale</strong><pre>{item.localPreview}</pre></div>
                  <div><strong>Version Supabase</strong><pre>{item.remotePreview}</pre></div>
                </div>
                {item.previewTruncated ? <small>Les aperçus sont limités pour préserver la fluidité. Le choix s’applique au document complet.</small> : null}
              </details>
              <div className="nlmn-gate-conflict-actions">
                <button type="button" onClick={() => resolveConflict(item.moduleKey, "cloud")} disabled={Boolean(conflictBusy)}>
                  {conflictBusy === item.moduleKey + ":cloud" ? "Application…" : "Utiliser la version cloud"}
                </button>
                <button type="button" onClick={() => resolveConflict(item.moduleKey, "local")} disabled={Boolean(conflictBusy)}>
                  {conflictBusy === item.moduleKey + ":local" ? "Enregistrement…" : "Garder ma version locale"}
                </button>
              </div>
            </article>
          ))}
        </section>
      ) : null}
      {syncState.status === "conflict" && cloudConflicts.length === 0 ? <div className="nlmn-gate-sync-warning" role="alert"><span>{syncState.message}</span><small>Les versions locales en attente sont préservées. Recharge l’espace pour récupérer les informations de la version distante avant de choisir.</small></div> : null}
      {syncState.status === "error" ? <div className="nlmn-gate-sync-warning" role="alert"><span>{syncState.message}</span><button type="button" onClick={retrySync} disabled={syncRetryBusy}>{syncRetryBusy ? "Nouvel essai…" : "Réessayer la synchronisation"}</button></div> : null}
      {message && <div className="nlmn-gate-sync-message" role="status">{message}</div>}
      <AppShell />
    </div>
  );
}
