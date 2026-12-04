import React, { useMemo, useState } from "react";
import { Download, Plus, Save, Search, Trash2, BookOpen } from "lucide-react";
import { createTopic, deleteTopic, exportTopics, filterTopics, persistTopics, readTopics, updateTopic, TOPIC_STATUSES } from "./topic-explorer-model.js";
import "./topic-explorer.css";

const labels = { idea: "Idée", researching: "En recherche", validated: "Documenté", archived: "Archivé" };
const empty = () => ({ title: "", description: "", audience: "", objective: "", keywords: "", questions: "", findings: "", sourceTitle: "", sourceUrl: "", status: "idea" });

export default function TopicExplorerWorkspace() {
  const [items, setItems] = useState(() => readTopics());
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState(empty);
  const [isNew, setIsNew] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const selected = items.find(item => item.id === selectedId);
  const visible = useMemo(() => filterTopics(items, query, status), [items, query, status]);
  function commit(next) {
    setItems(next);
    if (!persistTopics(next)) setError("Enregistrement impossible dans le stockage local.");
  }
  function fresh() { setSelectedId(null); setDraft(empty()); setIsNew(true); setMessage(""); setError(""); }
  function open(item) { setSelectedId(item.id); setDraft({ ...item }); setIsNew(false); setMessage(""); setError(""); }
  function save(event) {
    event.preventDefault();
    try {
      const next = selectedId ? updateTopic(items, selectedId, draft) : createTopic(items, draft);
      commit(next);
      if (!selectedId) setSelectedId(next[0].id);
      setIsNew(false); setMessage("Sujet enregistré localement."); setError("");
    } catch (err) { setError(err.message); }
  }
  function remove() {
    if (!selected || !window.confirm("Supprimer ce sujet ?")) return;
    commit(deleteTopic(items, selectedId)); setSelectedId(null); setDraft(empty()); setIsNew(false); setMessage("Sujet supprimé.");
  }
  function exportFile() {
    const url = URL.createObjectURL(new Blob([exportTopics(items)], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "topic-explorer-research.txt"; link.click(); URL.revokeObjectURL(url);
  }
  const field = (label, key, props = {}) => <label>{label}{props.multiline ? <textarea aria-label={label} rows={props.rows || 3} maxLength={props.max || 3000} value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} /> : <input aria-label={label} maxLength={props.max || 500} value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })} />}</label>;
  return <section className="nlmn-topics">
    <header className="nlmn-topics-heading"><div><div className="nlmn-eyebrow">DISCOVERY INTELLIGENCE · M02</div><h1>Topic Explorer</h1><p>Structure les sujets à explorer, les questions à traiter, les constats et les références consultées.</p></div><div className="nlmn-topics-actions"><button className="nlmn-secondary-button" type="button" onClick={exportFile} disabled={!items.length}><Download size={14}/> Exporter TXT</button><button className="nlmn-primary-button" type="button" onClick={fresh}><Plus size={14}/> Nouveau sujet</button></div></header>
    <div className="nlmn-topics-notice"><BookOpen size={16}/><span>Carnet de recherche manuel. Aucune recherche web, collecte automatique, synthèse IA ou vérification de source n'est effectuée. Les notes et références doivent être vérifiées par l'utilisateur.</span></div>
    <div className="nlmn-topics-toolbar"><label className="nlmn-topics-search"><Search size={15}/><input aria-label="Rechercher les sujets" value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher un sujet, mot-clé, constat…"/></label><label>État<select aria-label="Filtrer par état" value={status} onChange={e => setStatus(e.target.value)}><option value="all">Tous</option>{TOPIC_STATUSES.map(x => <option key={x} value={x}>{labels[x]}</option>)}</select></label></div>
    <div className="nlmn-topics-layout"><aside className="nlmn-topics-list"><h2>SUJETS <span>{visible.length}/{items.length}</span></h2>{visible.length ? visible.map(item => <button type="button" key={item.id} className={"nlmn-topics-row " + (item.id === selectedId ? "is-active" : "")} onClick={() => open(item)}><strong>{item.title}</strong><small>{labels[item.status]} · {new Date(item.updatedAt).toLocaleDateString("fr-FR")}</small></button>) : <p className="nlmn-topics-empty">Aucun sujet pour ces filtres.</p>}</aside>
    <main className="nlmn-topics-editor">{isNew || selected ? <form onSubmit={save}>
      <div className="nlmn-topics-editor-head"><div><span className="nlmn-eyebrow">{selected ? "SUJET SÉLECTIONNÉ" : "NOUVEAU SUJET"}</span><h2>{selected ? "Modifier le sujet" : "Définir une exploration"}</h2></div><div className="nlmn-topics-actions">{selected && <button className="nlmn-icon-button" type="button" aria-label="Supprimer le sujet" onClick={remove}><Trash2 size={15}/></button>}<button className="nlmn-primary-button" type="submit"><Save size={14}/> Enregistrer</button></div></div>
      {message && <p role="status" className="nlmn-topics-feedback">{message}</p>}{error && <p role="alert" className="nlmn-topics-error">{error}</p>}
      {field("Sujet", "title", { max: 180 })}{field("Description et contexte", "description", { multiline: true })}<div className="nlmn-topics-grid">{field("Public visé", "audience")}{field("Objectif de recherche", "objective")}</div>
      {field("Mots-clés", "keywords")}{field("Questions à examiner", "questions", { multiline: true })}{field("Constats et notes", "findings", { multiline: true, max: 5000 })}
      <div className="nlmn-topics-divider">SOURCE DE DÉPART</div>{field("Titre de la source", "sourceTitle", { max: 180 })}<label>URL de la source<input aria-label="URL de la source" type="url" value={draft.sourceUrl} onChange={e => setDraft({ ...draft, sourceUrl: e.target.value })} placeholder="https://…"/></label>
      <label>État<select aria-label="État du sujet" value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value })}>{TOPIC_STATUSES.map(x => <option key={x} value={x}>{labels[x]}</option>)}</select></label>
    </form> : <div className="nlmn-topics-empty-editor"><BookOpen size={24}/><h2>Carnet d'exploration</h2><p>Sélectionne un sujet ou crée une nouvelle fiche pour organiser une recherche.</p></div>}</main></div>
  </section>;
}
