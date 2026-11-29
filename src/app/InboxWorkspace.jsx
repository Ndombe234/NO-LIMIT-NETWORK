import React, { useEffect, useMemo, useState } from "react";
import { Check, ClipboardList, Plus, Search, Trash2, X } from "lucide-react";
import { createTask, deleteTask, filterTasks, persistTasks, readTasks, TASK_PRIORITIES, TASK_STATUSES, updateTask } from "./inbox-model.js";
import "./inbox.css";
import { emitWorkspaceNotification } from "./notifications-model.js";

const blank = { title: "", description: "", status: "todo", priority: "normal", dueDate: "" };
export default function InboxWorkspace() {
  const [tasks, setTasks] = useState(() => readTasks());
  const [filter, setFilter] = useState("open");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => { persistTasks(tasks); }, [tasks]);
  const visible = useMemo(() => filterTasks(tasks, filter, query), [tasks, filter, query]);
  const counts = { open: tasks.filter(t => t.status !== "done").length, done: tasks.filter(t => t.status === "done").length };
  function save(e) {
    e.preventDefault();
    try {
      setTasks(current => editing ? updateTask(current, editing, form) : createTask(current, form));
      if (!editing) emitWorkspaceNotification({ type: "task-created", title: "Nouvelle tâche créée", message: form.title });
      setMessage(editing ? "Tâche mise à jour." : "Tâche créée et enregistrée sur cet appareil.");
      setOpen(false); setEditing(null); setForm(blank);
    } catch (error) { setMessage(error.message); }
  }
  function edit(task) { setEditing(task.id); setForm({ title: task.title, description: task.description, status: task.status, priority: task.priority, dueDate: task.dueDate }); setOpen(true); setMessage(""); }
  function toggle(task) { const completed = task.status !== "done"; setTasks(current => updateTask(current, task.id, { ...task, status: completed ? "done" : "todo" })); if (completed) emitWorkspaceNotification({ type: "task-completed", title: "Tâche terminée", message: task.title }); }
  return <section className="nlmn-inbox">
    <header className="nlmn-inbox-heading"><div><div className="nlmn-eyebrow">CENTRE DE TRAVAIL</div><h1>Inbox & tâches</h1><p>Capture les actions à effectuer et suis leur avancement.</p></div><button className="nlmn-primary-button" onClick={() => { setEditing(null); setForm(blank); setOpen(true); }}><Plus size={16}/> Nouvelle tâche</button></header>
    <div className="nlmn-inbox-summary"><div><strong>{counts.open}</strong><span>À traiter</span></div><div><strong>{counts.done}</strong><span>Terminées</span></div><div><strong>{tasks.length}</strong><span>Total</span></div></div>
    <div className="nlmn-inbox-toolbar"><div className="nlmn-project-tabs" role="group" aria-label="Filtrer les tâches"><button className={filter==="open"?"is-selected":""} onClick={()=>setFilter("open")}>À traiter ({counts.open})</button><button className={filter==="done"?"is-selected":""} onClick={()=>setFilter("done")}>Terminées ({counts.done})</button><button className={filter==="all"?"is-selected":""} onClick={()=>setFilter("all")}>Toutes ({tasks.length})</button></div><label className="nlmn-project-search"><Search size={15}/><input aria-label="Rechercher une tâche" placeholder="Rechercher une tâche…" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
    {message && <p className="nlmn-project-feedback" role="status">{message}</p>}
    {open && <form className="nlmn-project-form" onSubmit={save}><div className="nlmn-project-form-heading"><strong>{editing?"Modifier la tâche":"Nouvelle tâche"}</strong><button type="button" className="nlmn-icon-button" aria-label="Fermer le formulaire" onClick={()=>setOpen(false)}><X size={16}/></button></div>
      <label>Titre<input required maxLength={120} autoFocus value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Ex. Préparer le script de la prochaine vidéo"/></label>
      <label>Description<textarea rows="3" maxLength={600} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Détails ou prochaine action…"/></label>
      <div className="nlmn-project-form-row"><label>Priorité<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>{TASK_PRIORITIES.map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select></label><label>État<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{TASK_STATUSES.map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select></label></div>
      <label>Échéance<input type="date" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})}/></label>
      <div className="nlmn-project-form-actions"><button className="nlmn-secondary-button" type="button" onClick={()=>setOpen(false)}>Annuler</button><button className="nlmn-primary-button" type="submit">{editing?"Enregistrer":"Créer la tâche"}</button></div>
    </form>}
    {visible.length ? <div className="nlmn-inbox-list">{visible.map(task=><article className={"nlmn-task-card"+(task.status==="done"?" is-done":"")} key={task.id}><button className="nlmn-task-check" aria-label={task.status==="done"?"Réouvrir "+task.title:"Terminer "+task.title} onClick={()=>toggle(task)}><Check size={15}/></button><div className="nlmn-task-main"><button className="nlmn-task-title" onClick={()=>edit(task)}>{task.title}</button>{task.description&&<p>{task.description}</p>}<div className="nlmn-task-meta"><span className={"priority-"+task.priority}>{TASK_PRIORITIES.find(x=>x.value===task.priority)?.label}</span><span>{TASK_STATUSES.find(x=>x.value===task.status)?.label}</span>{task.dueDate&&<time dateTime={task.dueDate}>Échéance : {new Date(task.dueDate+"T00:00:00").toLocaleDateString("fr-FR")}</time>}</div></div><button className="nlmn-icon-button" aria-label={"Supprimer "+task.title} onClick={()=>{setTasks(current=>deleteTask(current,task.id));setMessage("Tâche supprimée.");}}><Trash2 size={15}/></button></article>)}</div> : <div className="nlmn-project-empty"><span><ClipboardList size={22}/></span><h2>{query?"Aucun résultat":filter==="done"?"Aucune tâche terminée":"Aucune tâche à traiter"}</h2><p>{query?"Essaie un autre terme.":"Ajoute une tâche pour organiser ton travail."}</p>{!query&&filter!=="done"&&<button className="nlmn-primary-button" onClick={()=>setOpen(true)}><Plus size={15}/> Créer une tâche</button>}</div>}
    <p className="nlmn-project-storage-note">Stockage local sur cet appareil · Aucune synchronisation entre appareils · Les événements de création et de fin de tâche alimentent le centre de notifications local.</p>
  </section>;
}