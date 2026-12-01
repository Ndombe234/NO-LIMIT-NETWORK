import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle, CheckCircle2, ChevronDown, CircleHelp, Database, KeyRound,
  LoaderCircle, Plus, RefreshCw, ShieldCheck, X
} from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "../lib/supabase.js";
import "./admin-api.css";

const STATUS_LABELS = {
  PENDING_ADAPTER: "Connecteur à construire",
  PENDING_TEST: "Test en attente",
  ACTIVE: "Actif",
  DEGRADED: "Dégradé",
  RATE_LIMITED: "Limité par le fournisseur",
  DISABLED: "Désactivé",
  REVOKED: "Révoqué",
  NOT_IMPLEMENTED: "Non implémenté",
  IN_REVIEW: "En revue",
  NOT_REVIEWED: "Non vérifié",
  APPROVED: "Approuvé",
  RESTRICTED: "Restreint"
};

function toSlug(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 64);
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("fr-FR", {
    day: "2-digit", month: "short", year: "numeric"
  });
}

function statusClass(status) {
  if (status === "ACTIVE" || status === "APPROVED") return "is-positive";
  if (status === "REVOKED" || status === "RESTRICTED") return "is-danger";
  if (status === "DISABLED" || status === "NOT_IMPLEMENTED") return "is-muted";
  return "is-pending";
}

function CapabilityChecks({ capabilities, selected, onChange }) {
  const chosen = new Set(selected);
  return (
    <div className="nlmn-api-capability-grid">
      {capabilities.map((capability) => (
        <label className="nlmn-api-capability-option" key={capability.id}>
          <input
            type="checkbox"
            checked={chosen.has(capability.id)}
            onChange={(event) => {
              const next = new Set(chosen);
              if (event.target.checked) next.add(capability.id);
              else next.delete(capability.id);
              onChange([...next]);
            }}
          />
          <span className="nlmn-api-capability-id">{capability.id}</span>
          <span>{capability.name}</span>
        </label>
      ))}
    </div>
  );
}

export default function AdminApiWorkspace() {
  const [accessToken, setAccessToken] = useState("");
  const accessTokenRef = useRef("");
  const [capabilities, setCapabilities] = useState([]);
  const [providers, setProviders] = useState([]);
  const [credentials, setCredentials] = useState([]);
  const [capabilityFilter, setCapabilityFilter] = useState("all");
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [serverReady, setServerReady] = useState(false);
  const [showProviderForm, setShowProviderForm] = useState(false);
  const [showCredentialForm, setShowCredentialForm] = useState(false);
  const [providerDraft, setProviderDraft] = useState({ name: "", slug: "", docsUrl: "", capabilityIds: [] });
  const [credentialDraft, setCredentialDraft] = useState({
    providerId: "", label: "", environment: "test", apiKey: "", capabilityIds: []
  });

  const selectedProvider = useMemo(
    () => providers.find((provider) => provider.id === credentialDraft.providerId),
    [providers, credentialDraft.providerId]
  );

  const getToken = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client || !isSupabaseConfigured()) return "";
    const { data, error: sessionError } = await client.auth.getSession();
    if (sessionError) throw new Error("Impossible de vérifier la session.");
    return data?.session?.access_token || "";
  }, []);

  const apiRequest = useCallback(async (path, options = {}, token = accessTokenRef.current) => {
    if (!token) throw new Error("Connecte-toi à l’espace cloud avant d’ouvrir l’administration.");
    const response = await fetch(`/api/admin/${path}`, {
      ...options,
      headers: {
        authorization: `Bearer ${token}`,
        ...(options.body ? { "content-type": "application/json" } : {}),
        ...options.headers
      },
      cache: "no-store"
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || `Requête refusée (${response.status}).`);
    return body;
  }, []);

  const loadWorkspace = useCallback(async (token, selectedCapability = "all", nextOffset = 0, append = false) => {
    setLoading(true);
    setError("");
    try {
      const suffix = selectedCapability === "all" ? "" : `&capability=${encodeURIComponent(selectedCapability)}`;
      const [capabilityData, providerData, credentialData] = await Promise.all([
        apiRequest("capabilities", {}, token),
        apiRequest("providers", {}, token),
        apiRequest(`credentials?limit=50&offset=${nextOffset}${suffix}`, {}, token)
      ]);
      setCapabilities(capabilityData.capabilities || []);
      setProviders(providerData.providers || []);
      setCredentials((current) => append ? [...current, ...(credentialData.credentials || [])] : (credentialData.credentials || []));
      setHasMore(Boolean(credentialData.hasMore));
      setOffset(nextOffset);
      setServerReady(true);
    } catch (loadError) {
      setServerReady(false);
      setError(loadError.message || "Impossible de charger l’API Manager.");
    } finally {
      setLoading(false);
    }
  }, [apiRequest]);

  useEffect(() => {
    let active = true;
    async function initialize() {
      setLoading(true);
      try {
        const token = await getToken();
        if (!active) return;
        if (!token) {
          setError("Une session cloud active est nécessaire. Les clés ne peuvent pas être gérées en mode local.");
          setLoading(false);
          return;
        }
        accessTokenRef.current = token;
        setAccessToken(token);
        await loadWorkspace(token, "all", 0, false);
      } catch (initError) {
        if (!active) return;
        setError(initError.message || "Initialisation impossible.");
        setLoading(false);
      }
    }
    initialize();
    return () => { active = false; };
  }, [getToken, loadWorkspace]);

  async function refresh() {
    const token = accessToken || await getToken();
    if (token && !accessToken) { accessTokenRef.current = token; setAccessToken(token); }
    await loadWorkspace(token, capabilityFilter, 0, false);
  }

  function updateProviderName(value) {
    setProviderDraft((current) => ({
      ...current,
      name: value,
      slug: toSlug(value)
    }));
  }

  async function createProvider(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const result = await apiRequest("providers", {
        method: "POST",
        body: JSON.stringify({
          displayName: providerDraft.name,
          slug: providerDraft.slug,
          docsUrl: providerDraft.docsUrl,
          capabilityIds: providerDraft.capabilityIds
        })
      });
      setProviderDraft({ name: "", slug: "", docsUrl: "", capabilityIds: [] });
      setShowProviderForm(false);
      setNotice("Fournisseur enregistré. Son connecteur et sa conformité restent à vérifier avant tout appel.");
      await loadWorkspace(accessToken, capabilityFilter, 0, false);
      if (result.provider?.id) {
        setCredentialDraft((current) => ({ ...current, providerId: result.provider.id }));
      }
    } catch (saveError) {
      setError(saveError.message || "Impossible d’enregistrer le fournisseur.");
    } finally {
      setSaving(false);
    }
  }

  async function createCredential(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await apiRequest("credentials", {
        method: "POST",
        body: JSON.stringify({
          providerId: credentialDraft.providerId,
          label: credentialDraft.label,
          environment: credentialDraft.environment,
          apiKey: credentialDraft.apiKey,
          capabilityIds: credentialDraft.capabilityIds
        })
      });
      setNotice("Clé chiffrée et enregistrée. Elle ne sera pas utilisée tant que le connecteur et la conformité ne seront pas approuvés.");
      setCredentialDraft((current) => ({ ...current, label: "", apiKey: "", capabilityIds: [] }));
      setShowCredentialForm(false);
      await loadWorkspace(accessToken, capabilityFilter, 0, false);
    } catch (saveError) {
      setError(saveError.message || "Impossible d’enregistrer la clé.");
    } finally {
      setCredentialDraft((current) => ({ ...current, apiKey: "" }));
      setSaving(false);
    }
  }

  async function changeCredentialStatus(credential, status) {
    const action = status === "REVOKED" ? "révoquer définitivement" : "désactiver";
    if (!window.confirm(`Confirmer : ${action} cette référence de clé ?`)) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await apiRequest(`credentials/${credential.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });
      setNotice(status === "REVOKED" ? "Référence révoquée dans NLMN. Pense également à révoquer la clé chez son fournisseur." : "Référence désactivée.");
      await loadWorkspace(accessToken, capabilityFilter, 0, false);
    } catch (actionError) {
      setError(actionError.message || "Action impossible.");
    } finally {
      setSaving(false);
    }
  }

  function applyCapabilityFilter(value) {
    setCapabilityFilter(value);
    setOffset(0);
    setCredentials([]);
    loadWorkspace(accessToken, value, 0, false);
  }

  const pendingProviders = providers.filter((provider) =>
    provider.adapter_status !== "ACTIVE" || provider.compliance_status !== "APPROVED"
  ).length;

  return (
    <section className="nlmn-api-manager" aria-labelledby="nlmn-api-title">
      <header className="nlmn-api-heading">
        <div>
          <h1 id="nlmn-api-title">API Manager</h1>
          <p>Gère les fournisseurs, les identifiants et leur affectation aux 20 capacités NLMN.</p>
        </div>
        <button type="button" className="nlmn-api-button is-secondary" onClick={refresh} disabled={loading || !accessToken}>
          <RefreshCw size={15} /> Actualiser
        </button>
      </header>

      <div className="nlmn-api-security-banner">
        <ShieldCheck size={19} />
        <div>
          <strong>Administration propriétaire — secrets chiffrés côté serveur</strong>
          <p>Une clé enregistrée n’est jamais relue ni renvoyée au navigateur. Les nouveaux fournisseurs restent bloqués jusqu’à validation du connecteur et de leurs conditions d’utilisation.</p>
        </div>
      </div>

      {error && <div className="nlmn-api-alert is-error" role="alert"><AlertTriangle size={16}/><span>{error}</span></div>}
      {notice && <div className="nlmn-api-alert is-success" role="status"><CheckCircle2 size={16}/><span>{notice}</span><button type="button" aria-label="Fermer" onClick={() => setNotice("")}><X size={14}/></button></div>}

      {!serverReady && !loading && (
        <div className="nlmn-api-setup-state">
          <Database size={24}/>
          <div>
            <h2>API Manager non encore disponible sur cet environnement</h2>
            <p>Le backend sécurisé, la migration cloud et le secret propriétaire doivent être configurés. Aucune clé ne sera enregistrée dans le navigateur en remplacement.</p>
          </div>
        </div>
      )}

      <div className="nlmn-api-summary">
        <div><span>Capacités</span><strong>{capabilities.length || 20}</strong><small>Catégories du registre</small></div>
        <div><span>Fournisseurs enregistrés</span><strong>{providers.length}</strong><small>{pendingProviders} connecteur(s) ou revue(s) en attente</small></div>
        <div><span>Clés sur cette page</span><strong>{credentials.length}</strong><small>Liste paginée, sans secret affiché</small></div>
      </div>

      <div className="nlmn-api-section-header">
        <div><h2>Fournisseurs IA et services</h2><p>Une fiche fournisseur n’active pas automatiquement son API.</p></div>
        <button className="nlmn-api-button" type="button" onClick={() => setShowProviderForm((value) => !value)} disabled={!serverReady || saving}>
          <Plus size={15}/> Ajouter un fournisseur
        </button>
      </div>

      {showProviderForm && (
        <form className="nlmn-api-form" onSubmit={createProvider}>
          <div className="nlmn-api-form-title"><strong>Nouveau fournisseur</strong><button type="button" aria-label="Fermer" onClick={() => setShowProviderForm(false)}><X size={15}/></button></div>
          <div className="nlmn-api-form-grid">
            <label>Nom du fournisseur<input required minLength="2" maxLength="80" value={providerDraft.name} onChange={(event) => updateProviderName(event.target.value)} placeholder="Ex. Nom du fournisseur"/></label>
            <label>Identifiant technique<input required pattern="[a-z0-9][a-z0-9-]{1,62}[a-z0-9]" value={providerDraft.slug} onChange={(event) => setProviderDraft((current) => ({ ...current, slug: toSlug(event.target.value) }))} placeholder="nom-du-fournisseur"/></label>
            <label className="is-wide">Documentation officielle (HTTPS)<input type="url" value={providerDraft.docsUrl} onChange={(event) => setProviderDraft((current) => ({ ...current, docsUrl: event.target.value }))} placeholder="https://..."/></label>
          </div>
          <fieldset><legend>Capacités déclarées par ce fournisseur</legend><CapabilityChecks capabilities={capabilities} selected={providerDraft.capabilityIds} onChange={(capabilityIds) => setProviderDraft((current) => ({ ...current, capabilityIds }))}/></fieldset>
          <div className="nlmn-api-form-actions"><span>État initial : connecteur absent, conformité non vérifiée.</span><button className="nlmn-api-button" disabled={saving || !providerDraft.capabilityIds.length}>{saving ? "Enregistrement…" : "Enregistrer le fournisseur"}</button></div>
        </form>
      )}

      <div className="nlmn-api-provider-list">
        {loading && !providers.length ? <div className="nlmn-api-loading"><LoaderCircle size={17}/> Chargement des fournisseurs…</div> :
          providers.length ? providers.map((provider) => (
            <article className="nlmn-api-provider-row" key={provider.id}>
              <div className="nlmn-api-provider-mark"><KeyRound size={18}/></div>
              <div className="nlmn-api-provider-copy"><strong>{provider.display_name}</strong><small>{provider.slug}{provider.docs_url ? ` · documentation disponible` : " · documentation non renseignée"}</small><div className="nlmn-api-chip-list">{(provider.capabilities || []).map((item) => <span key={item.capability_id}>{item.capability_id}</span>)}</div></div>
              <div className="nlmn-api-provider-state"><span className={`nlmn-api-status ${statusClass(provider.adapter_status)}`}>{STATUS_LABELS[provider.adapter_status] || provider.adapter_status}</span><span className={`nlmn-api-status ${statusClass(provider.compliance_status)}`}>{STATUS_LABELS[provider.compliance_status] || provider.compliance_status}</span></div>
            </article>
          )) : <div className="nlmn-api-empty">Aucun fournisseur enregistré. Ajoute une fiche pour préparer son intégration.</div>}
      </div>

      <div className="nlmn-api-section-header">
        <div><h2>Identifiants API</h2><p>Plusieurs clés peuvent être affectées à une ou plusieurs capacités, sans les dupliquer.</p></div>
        <button className="nlmn-api-button" type="button" onClick={() => setShowCredentialForm((value) => !value)} disabled={!serverReady || !providers.length || saving}>
          <Plus size={15}/> Ajouter une clé
        </button>
      </div>

      {showCredentialForm && (
        <form className="nlmn-api-form" onSubmit={createCredential}>
          <div className="nlmn-api-form-title"><strong>Nouvel identifiant fournisseur</strong><button type="button" aria-label="Fermer" onClick={() => { setShowCredentialForm(false); setCredentialDraft((current) => ({ ...current, apiKey: "" })); }}><X size={15}/></button></div>
          <div className="nlmn-api-form-grid">
            <label>Fournisseur<select required value={credentialDraft.providerId} onChange={(event) => setCredentialDraft((current) => ({ ...current, providerId: event.target.value, capabilityIds: [] }))}><option value="">Sélectionner</option>{providers.map((provider) => <option key={provider.id} value={provider.id}>{provider.display_name}</option>)}</select></label>
            <label>Nom interne de la clé<input required maxLength="80" value={credentialDraft.label} onChange={(event) => setCredentialDraft((current) => ({ ...current, label: event.target.value }))} placeholder="Ex. Clé vidéo — test 01"/></label>
            <label>Environnement<select value={credentialDraft.environment} onChange={(event) => setCredentialDraft((current) => ({ ...current, environment: event.target.value }))}><option value="development">Développement</option><option value="test">Test</option><option value="production">Production</option></select></label>
            <label className="is-wide">Clé API<input required type="password" autoComplete="new-password" spellCheck="false" value={credentialDraft.apiKey} onChange={(event) => setCredentialDraft((current) => ({ ...current, apiKey: event.target.value }))} placeholder="Saisir directement ici — elle ne sera plus affichée après l’enregistrement"/></label>
          </div>
          <fieldset><legend>Capacités auxquelles associer cette clé</legend><CapabilityChecks capabilities={capabilities.filter((capability) => (selectedProvider?.capabilities || []).some((item) => item.capability_id === capability.id))} selected={credentialDraft.capabilityIds} onChange={(capabilityIds) => setCredentialDraft((current) => ({ ...current, capabilityIds }))}/></fieldset>
          <div className="nlmn-api-secret-warning"><ShieldCheck size={16}/><span>Le navigateur envoie la clé au Worker via HTTPS. Le Worker chiffre la valeur avant stockage dans le schéma privé Supabase. La clé ne revient jamais dans la réponse.</span></div>
          <div className="nlmn-api-form-actions"><span>Statut après sauvegarde : connecteur à construire.</span><button className="nlmn-api-button" disabled={saving || !credentialDraft.providerId || !credentialDraft.capabilityIds.length || !credentialDraft.apiKey}>{saving ? "Chiffrement et enregistrement…" : "Chiffrer et enregistrer"}</button></div>
        </form>
      )}

      <div className="nlmn-api-credential-toolbar">
        <div><h3>Références enregistrées</h3><span>{credentials.length} visible(s)</span></div>
        <label>Filtrer par capacité<select value={capabilityFilter} onChange={(event) => applyCapabilityFilter(event.target.value)}><option value="all">Toutes les capacités</option>{capabilities.map((capability) => <option value={capability.id} key={capability.id}>{capability.id} · {capability.name}</option>)}</select><ChevronDown size={13}/></label>
      </div>

      <div className="nlmn-api-table-wrap">
        <table className="nlmn-api-table">
          <thead><tr><th>Référence</th><th>Fournisseur</th><th>Capacités</th><th>Environnement</th><th>État</th><th>Ajoutée le</th><th>Actions</th></tr></thead>
          <tbody>
            {credentials.map((credential) => (
              <tr key={credential.id}>
                <td><strong>{credential.label}</strong><small>Empreinte · {credential.key_fingerprint}</small></td>
                <td>{credential.provider?.display_name || "Fournisseur inconnu"}</td>
                <td><div className="nlmn-api-chip-list">{(credential.assignments || []).map((item) => <span key={item.capability_id}>{item.capability_id}</span>)}</div></td>
                <td>{credential.environment}</td>
                <td><span className={`nlmn-api-status ${statusClass(credential.status)}`}>{STATUS_LABELS[credential.status] || credential.status}</span></td>
                <td>{formatDate(credential.created_at)}</td>
                <td><div className="nlmn-api-row-actions">{!["DISABLED","REVOKED"].includes(credential.status) && <><button type="button" onClick={() => changeCredentialStatus(credential,"DISABLED")} disabled={saving}>Désactiver</button><button type="button" className="is-danger" onClick={() => changeCredentialStatus(credential,"REVOKED")} disabled={saving}>Révoquer</button></>}</div></td>
              </tr>
            ))}
            {!credentials.length && <tr><td colSpan="7" className="nlmn-api-empty-cell">{loading ? "Chargement…" : "Aucun identifiant correspondant."}</td></tr>}
          </tbody>
        </table>
      </div>
      {hasMore && <div className="nlmn-api-load-more"><button type="button" className="nlmn-api-button is-secondary" onClick={() => loadWorkspace(accessToken, capabilityFilter, offset + 50, true)} disabled={loading}>Charger la suite</button></div>}

      <footer className="nlmn-api-footnote"><CircleHelp size={15}/><span>Les valeurs de quotas, coûts, tests et performance ne sont pas simulées. Le registre peut stocker des références à grande échelle, mais les volumes de 100 000 par capacité doivent encore passer les tests de charge.</span></footer>
    </section>
  );
}
