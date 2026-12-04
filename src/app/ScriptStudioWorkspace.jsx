import React, { useEffect, useMemo, useState } from "react";
import { Check, Clapperboard, FileText, Plus, Search, Trash2, X } from "lucide-react";
import { SCRIPT_FORMATS, SCRIPT_STATUSES, countWords, createScript, deleteScript, persistScripts, readScripts, searchScripts, updateScript } from "./scripts-model.js";
import { createStoryboardFromScript, persistStoryboards, readStoryboards } from "./storyboard-model.js";
import "./scripts.css";

const blank = { title: "", format: "YouTube long", status: "draft", objective: "", audience: "", hook: "", body: "", ending: "", notes: "" };

export default function ScriptStudioWorkspace({ onNavigate }) {
  const [scripts, setScripts] = useState(() => readScripts());
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState(blank);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isNew, setIsNew] = useState(false);

  useEffect(() => { persistScripts(scripts); }, [scripts]);
  const visible = useMemo(() => searchScripts(scripts, query, filter), [scripts, query, filter]);
  const words = countWords([draft.hook, draft.body, draft.ending].join(" "));
  const selected = scripts.find((s) => s.id === selectedId);

  function newScript() { setSelectedId(null); setDraft(blank); setIsNew(true); setError(""); setMessage(""); }
  function openScript(script) {
    setSelectedId(script.id);
    setDraft({ title: script.title, format: script.format, status: script.status, objective: script.objective, audience: script.audience, hook: script.hook, body: script.body, ending: script.ending, notes: script.notes });
    setIsNew(false); setError(""); setMessage("");
  }
  function save(event) {
    event.preventDefault();
    try {
      if (selectedId) setScripts((all) => updateScript(all, selectedId, draft));
      else {
        const next = createScript(scripts, draft);
        setScripts(next); setSelectedId(next[0].id); setIsNew(false);
      }
      setMessage("Script enregistré sur cet appareil."); setError("");
    } catch (e) { setError(e.message || "Enregistrement impossible."); }
  }
  function createStoryboard() {
    if (!selected) return;
    try {
      const next = createStoryboardFromScript(readStoryboards(), selected);
      if (!persistStoryboards(next)) throw new Error("Impossible d’enregistrer le storyboard dans ce navigateur.");
      setMessage("Storyboard créé depuis la dernière version enregistrée du script.");
      setError("");
      onNavigate?.("/factory/storyboard");
    } catch (e) { setError(e.message || "Conversion impossible."); }
  }
  function remove() {
    if (!selected || !window.confirm("Supprimer le script « " + selected.title + " » ?")) return;
    setScripts((all) => deleteScript(all, selectedId)); setSelectedId(null); setDraft(blank); setIsNew(false); setMessage("Script supprimé."); setError("");
  }

  return <section className="nlmn-scripts">
    <header className="nlmn-scripts-heading">
      <div><div className="nlmn-eyebrow">ÉCRITURE & PRÉPRODUCTION</div><h1>Script Studio</h1><p>Structure tes scripts, prépare les voix off et conserve les versions de travail.</p></div>
      <button className="nlmn-primary-button" onClick={newScript} type="button"><Plus size={15}/> Nouveau script</button>
    </header>
    <div className="nlmn-scripts-layout">
      <aside className="nlmn-scripts-sidebar">
        <label className="nlmn-scripts-search"><Search size={14}/><input aria-label="Rechercher un script" placeholder="Rechercher…" value={query} onChange={(e)=>setQuery(e.target.value)}/></label>
        <select aria-label="Filtrer les scripts" value={filter} onChange={(e)=>setFilter(e.target.value)}><option value="all">Tous les scripts</option>{SCRIPT_STATUSES.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}</select>
        <div className="nlmn-scripts-list-head"><span>MES SCRIPTS</span><span>{visible.length}</span></div>
        {visible.length ? visible.map(s=><button type="button" key={s.id} className={"nlmn-script-row "+(s.id===selectedId?"is-active":"")} onClick={()=>openScript(s)}><FileText size={15}/><span><strong>{s.title}</strong><small>{s.format} · {SCRIPT_STATUSES.find(v=>v.value===s.status)?.label}</small></span></button>) : <p className="nlmn-scripts-empty-list">Aucun script enregistré.</p>}
      </aside>
      <main className="nlmn-script-editor">
        {isNew || selected ? <form onSubmit={save}>
          <div className="nlmn-script-editor-top"><div><span className="nlmn-eyebrow">{selected ? "ÉDITION DU SCRIPT" : "NOUVEAU DOCUMENT"}</span><h2>{selected ? "Modifier le script" : "Créer un script"}</h2></div><div className="nlmn-script-editor-actions">{selected && <button className="nlmn-icon-button" type="button" aria-label="Supprimer le script" onClick={remove}><Trash2 size={15}/></button>}<button className="nlmn-primary-button" type="submit"><Check size={14}/> Enregistrer</button>{selected && <button className="nlmn-secondary-button" type="button" onClick={createStoryboard}><Clapperboard size={14}/> Créer un storyboard</button>}</div></div>
          {message && <p className="nlmn-script-feedback" role="status">{message}</p>}{error && <p className="nlmn-script-error" role="alert">{error}</p>}
          <label className="nlmn-script-title">Titre<input required maxLength={120} value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})} placeholder="Titre de la vidéo ou du contenu"/></label>
          <div className="nlmn-script-meta-grid"><label>Format<select value={draft.format} onChange={e=>setDraft({...draft,format:e.target.value})}>{SCRIPT_FORMATS.map(v=><option key={v}>{v}</option>)}</select></label><label>État<select value={draft.status} onChange={e=>setDraft({...draft,status:e.target.value})}>{SCRIPT_STATUSES.map(v=><option key={v.value} value={v.value}>{v.label}</option>)}</select></label><label>Public cible<input maxLength={300} value={draft.audience} onChange={e=>setDraft({...draft,audience:e.target.value})} placeholder="À qui s'adresse ce contenu ?"/></label></div>
          <label>Objectif éditorial<textarea rows="2" maxLength={500} value={draft.objective} onChange={e=>setDraft({...draft,objective:e.target.value})} placeholder="Message principal et résultat attendu…"/></label>
          <label>Hook / accroche<textarea rows="3" maxLength={3000} value={draft.hook} onChange={e=>setDraft({...draft,hook:e.target.value})} placeholder="Les premières secondes doivent capter l'attention…"/></label>
          <label>Corps du script<textarea className="nlmn-script-body" rows="14" maxLength={30000} value={draft.body} onChange={e=>setDraft({...draft,body:e.target.value})} placeholder="Écris ici le déroulement complet, les séquences et les indications de narration…"/></label>
          <label>Conclusion / appel à l'action<textarea rows="3" maxLength={3000} value={draft.ending} onChange={e=>setDraft({...draft,ending:e.target.value})} placeholder="Conclusion, CTA et question à l'audience…"/></label>
          <label>Notes de production<textarea rows="2" maxLength={3000} value={draft.notes} onChange={e=>setDraft({...draft,notes:e.target.value})} placeholder="Sources à vérifier, visuels, ambiance sonore, consignes…"/></label>
          <div className="nlmn-script-footer"><span>{words} mots · {draft.body.length} caractères dans le corps</span><span>Enregistrement manuel</span></div>{selected && <p className="nlmn-scripts-note">La conversion utilise la dernière version enregistrée. Enregistre tes modifications avant de créer le storyboard.</p>}
        </form> : <div className="nlmn-script-welcome"><FileText size={28}/><h2>Ton espace d'écriture</h2><p>Crée un script ou sélectionne un document dans la liste pour commencer.</p><button className="nlmn-primary-button" type="button" onClick={newScript}><Plus size={14}/> Créer un script</button></div>}
      </main>
    </div>
    <p className="nlmn-scripts-note">Les scripts sont actuellement enregistrés dans le stockage local de ce navigateur. Aucun compte ni base de données distante n'est connecté dans ce module.</p>
  </section>;
}
