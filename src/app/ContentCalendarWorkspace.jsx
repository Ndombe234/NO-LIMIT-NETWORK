import React, { useEffect, useMemo, useState } from "react";
import { CalendarDays, Clock3, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { CALENDAR_PLATFORMS, CALENDAR_STATUSES, createCalendarItem, deleteCalendarItem, filterCalendarItems, persistCalendarItems, readCalendarItems, updateCalendarItem } from "./calendar-model.js";
import "./calendar.css";

const emptyForm = { title: "", date: "", time: "", platform: "YouTube", status: "idea", notes: "" };

export default function ContentCalendarWorkspace() {
  const [items, setItems] = useState(() => readCalendarItems());
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [status, setStatus] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [query, setQuery] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => { persistCalendarItems(items); }, [items]);

  const visible = useMemo(() => filterCalendarItems(items, { status, platform, query, from, to }), [items, status, platform, query, from, to]);
  const counts = useMemo(() => ({
    total: items.length,
    planned: items.filter((item) => item.status === "scheduled").length,
    ready: items.filter((item) => item.status === "ready").length,
    published: items.filter((item) => item.status === "published").length
  }), [items]);

  function openCreate() {
    setEditingId(null);
    setForm({ ...emptyForm, date: new Date().toLocaleDateString("en-CA") });
    setFormOpen(true);
    setError("");
  }

  function openEdit(item) {
    setEditingId(item.id);
    setForm({ title: item.title, date: item.date, time: item.time || "", platform: item.platform, status: item.status, notes: item.notes || "" });
    setFormOpen(true);
    setError("");
  }

  function save(event) {
    event.preventDefault();
    try {
      setItems((current) => editingId ? updateCalendarItem(current, editingId, form) : createCalendarItem(current, form));
      setMessage(editingId ? "Publication mise à jour." : "Publication ajoutée au calendrier.");
      setError("");
      setFormOpen(false);
      setEditingId(null);
      setForm(emptyForm);
    } catch (err) { setError(err.message || "Impossible d'enregistrer cette publication."); }
  }

  function remove(item) {
    if (!window.confirm("Supprimer « " + item.title + " » du calendrier ?")) return;
    setItems((current) => deleteCalendarItem(current, item.id));
    setMessage("Entrée supprimée du calendrier local.");
    setError("");
  }

  return (
    <section className="nlmn-calendar">
      <div className="nlmn-calendar-heading">
        <div><div className="nlmn-eyebrow">ORGANISATION ÉDITORIALE</div><h1>Content Calendar</h1><p>Planifie les contenus et garde une vue claire sur les prochaines publications.</p></div>
        <button className="nlmn-primary-button" type="button" onClick={openCreate}><Plus size={16} /> Planifier un contenu</button>
      </div>

      <div className="nlmn-calendar-stats" aria-label="Résumé du calendrier">
        <div><strong>{counts.total}</strong><span>Contenus</span></div>
        <div><strong>{counts.planned}</strong><span>Planifiés</span></div>
        <div><strong>{counts.ready}</strong><span>Prêts</span></div>
        <div><strong>{counts.published}</strong><span>Publiés</span></div>
      </div>

      {message && <p className="nlmn-calendar-feedback" role="status">{message}</p>}
      {error && <p className="nlmn-calendar-error" role="alert">{error}</p>}

      {formOpen && <form className="nlmn-calendar-form" onSubmit={save}>
        <div className="nlmn-calendar-form-head"><strong>{editingId ? "Modifier la publication" : "Nouvelle publication"}</strong><button type="button" className="nlmn-icon-button" aria-label="Fermer le formulaire" onClick={() => setFormOpen(false)}><X size={16} /></button></div>
        <label className="nlmn-calendar-full">Titre du contenu<input required maxLength={120} autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Ex. Vidéo de présentation de la chaîne" /></label>
        <div className="nlmn-calendar-form-grid">
          <label>Date de publication<input aria-label="Date de publication" type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
          <label>Heure (facultative)<input aria-label="Heure de publication" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></label>
          <label>Plateforme<select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })}>{CALENDAR_PLATFORMS.map((p) => <option key={p}>{p}</option>)}</select></label>
          <label>État<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{CALENDAR_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></label>
        </div>
        <label className="nlmn-calendar-full">Notes<textarea rows="3" maxLength={500} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Angle, lien du projet, rappel ou consignes…" /></label>
        <div className="nlmn-calendar-form-actions"><button type="button" className="nlmn-secondary-button" onClick={() => setFormOpen(false)}>Annuler</button><button type="submit" className="nlmn-primary-button">{editingId ? "Enregistrer" : "Ajouter au calendrier"}</button></div>
      </form>}

      <div className="nlmn-calendar-filters">
        <label className="nlmn-calendar-search"><Search size={15} /><input aria-label="Rechercher une publication" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un contenu…" /></label>
        <select aria-label="Filtrer par plateforme" value={platform} onChange={(e) => setPlatform(e.target.value)}><option value="all">Toutes les plateformes</option>{CALENDAR_PLATFORMS.map((p) => <option key={p}>{p}</option>)}</select>
        <select aria-label="Filtrer par état" value={status} onChange={(e) => setStatus(e.target.value)}><option value="all">Tous les états</option>{CALENDAR_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select>
        <label className="nlmn-calendar-date-filter">Du<input aria-label="Date de début du filtre" type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label className="nlmn-calendar-date-filter">Au<input aria-label="Date de fin du filtre" type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
      </div>

      {visible.length ? <div className="nlmn-calendar-list">
        {visible.map((item) => {
          const state = CALENDAR_STATUSES.find((s) => s.value === item.status);
          return <article className="nlmn-calendar-item" key={item.id}>
            <div className="nlmn-calendar-date-block"><strong>{new Date(item.date + "T12:00:00").toLocaleDateString("fr-FR", { day: "2-digit" })}</strong><span>{new Date(item.date + "T12:00:00").toLocaleDateString("fr-FR", { month: "short" })}</span><small>{new Date(item.date + "T12:00:00").getFullYear()}</small></div>
            <div className="nlmn-calendar-item-main"><div className="nlmn-calendar-item-meta"><span>{item.platform}</span><span className={"nlmn-calendar-status state-" + item.status}>{state?.label}</span></div><h2>{item.title}</h2>{item.notes && <p>{item.notes}</p>}<div className="nlmn-calendar-time"><Clock3 size={13} /> {item.time || "Heure non définie"}</div></div>
            <div className="nlmn-calendar-actions"><button type="button" className="nlmn-icon-button" aria-label={"Modifier " + item.title} onClick={() => openEdit(item)}><Pencil size={15} /></button><button type="button" className="nlmn-icon-button" aria-label={"Supprimer " + item.title} onClick={() => remove(item)}><Trash2 size={15} /></button></div>
          </article>;
        })}
      </div> : <div className="nlmn-calendar-empty"><span><CalendarDays size={24} /></span><h2>{items.length ? "Aucune publication correspondante" : "Ton calendrier est vide"}</h2><p>{items.length ? "Modifie les filtres ou la recherche." : "Ajoute une première publication pour organiser ton rythme de contenu."}</p>{!items.length && <button className="nlmn-primary-button" type="button" onClick={openCreate}><Plus size={15} /> Planifier un contenu</button>}</div>}

      <p className="nlmn-calendar-note">Planification uniquement : aucune publication automatique et aucun compte social connecté. Données conservées localement dans ce navigateur.</p>
    </section>
  );
}
