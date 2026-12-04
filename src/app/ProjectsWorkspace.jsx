import React, { useEffect, useMemo, useState } from "react";
import { Archive, FolderKanban, Pencil, Plus, Search, X } from "lucide-react";
import { PROJECT_STATUSES as STATUSES, PROJECT_TYPES as TYPES, readProjects, persistProjects, createProject, updateProject, setProjectArchived, filterProjects } from "./projects-model.js";

const blankForm = { name: "", type: "Vidéo", status: "idea", description: "" };

export default function ProjectsWorkspace() {
  const [projects, setProjects] = useState(() => readProjects());
  const [filter, setFilter] = useState("active");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(blankForm);
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    persistProjects(projects);
  }, [projects]);

  const visibleProjects = useMemo(() => filterProjects(projects, filter, query), [projects, filter, query]);

    function openCreate() {
    setEditingId(null);
    setForm(blankForm);
    setFormOpen(true);
    setMessage("");
  }

  function openEdit(project) {
    setEditingId(project.id);
    setForm({ name: project.name, type: project.type, status: project.status, description: project.description || "" });
    setFormOpen(true);
    setMessage("");
  }

  function saveProject(event) {
    event.preventDefault();
    try {
      setProjects((current) => editingId
        ? updateProject(current, editingId, form)
        : createProject(current, form));
      setMessage(editingId ? "Projet mis à jour." : "Projet créé et enregistré sur cet appareil.");
      setFormOpen(false);
      setEditingId(null);
      setForm({ name: "", type: "Vidéo", status: "idea", description: "" });
    } catch (error) {
      setMessage(error.message);
    }
  }

    function toggleArchive(project) {
    setProjects((current) => setProjectArchived(current, project.id, !project.archived));
    setMessage(project.archived ? "Projet réactivé." : "Projet archivé. Il reste récupérable dans les archives.");
  }

    const activeCount = projects.filter((project) => !project.archived).length;
  const archivedCount = projects.length - activeCount;

  return (
    <section className="nlmn-projects">
      <div className="nlmn-projects-heading">
        <div>
          <div className="nlmn-eyebrow">GESTION DE PRODUCTION</div>
          <h1>Projets</h1>
          <p>Centralise les idées et les productions que tu souhaites développer.</p>
        </div>
        <button className="nlmn-primary-button" type="button" onClick={openCreate}><Plus size={16} /> Nouveau projet</button>
      </div>

      <div className="nlmn-projects-summary" aria-label="Résumé des projets">
        <div><strong>{activeCount}</strong><span>Projets actifs</span></div>
        <div><strong>{archivedCount}</strong><span>Archivés</span></div>
        <div><strong>{projects.length}</strong><span>Total enregistré</span></div>
      </div>

      <div className="nlmn-project-toolbar">
        <div className="nlmn-project-tabs" role="group" aria-label="Filtrer les projets">
          <button type="button" className={filter === "active" ? "is-selected" : ""} onClick={() => setFilter("active")}>Actifs ({activeCount})</button>
          <button type="button" className={filter === "archived" ? "is-selected" : ""} onClick={() => setFilter("archived")}>Archives ({archivedCount})</button>
          <button type="button" className={filter === "all" ? "is-selected" : ""} onClick={() => setFilter("all")}>Tous ({projects.length})</button>
        </div>
        <label className="nlmn-project-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un projet…" aria-label="Rechercher un projet" /></label>
      </div>

      {message && <p className="nlmn-project-feedback" role="status">{message}</p>}

      {formOpen && (
        <form className="nlmn-project-form" onSubmit={saveProject}>
          <div className="nlmn-project-form-heading"><strong>{editingId ? "Modifier le projet" : "Créer un projet"}</strong><button type="button" className="nlmn-icon-button" aria-label="Fermer le formulaire" onClick={() => setFormOpen(false)}><X size={16} /></button></div>
          <label>Nom du projet<input autoFocus maxLength={90} required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Ex. Série documentaire sur Douala" /></label>
          <div className="nlmn-project-form-row">
            <label>Format<select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}>{TYPES.map((type) => <option key={type}>{type}</option>)}</select></label>
            <label>État<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>{STATUSES.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}</select></label>
          </div>
          <label>Description<textarea rows="3" maxLength={500} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Objectif, angle, public ou notes utiles…" /></label>
          <div className="nlmn-project-form-actions"><button className="nlmn-secondary-button" type="button" onClick={() => setFormOpen(false)}>Annuler</button><button className="nlmn-primary-button" type="submit">{editingId ? "Enregistrer" : "Créer le projet"}</button></div>
        </form>
      )}

      {visibleProjects.length ? (
        <div className="nlmn-project-grid">
          {visibleProjects.map((project) => {
            const status = STATUSES.find((item) => item.value === project.status) || STATUSES[0];
            return (
              <article className="nlmn-project-card" key={project.id}>
                <div className="nlmn-project-card-top"><span className="nlmn-project-type">{project.type}</span><span className={`nlmn-project-status status-${project.status}`}>{status.label}</span></div>
                <h2>{project.name}</h2>
                <p>{project.description || "Aucune description pour le moment."}</p>
                <div className="nlmn-project-card-footer"><span>Modifié le {new Date(project.updatedAt).toLocaleDateString("fr-FR")}</span><div><button type="button" className="nlmn-icon-button" aria-label={`Modifier ${project.name}`} onClick={() => openEdit(project)}><Pencil size={15} /></button><button type="button" className="nlmn-icon-button" aria-label={project.archived ? `Réactiver ${project.name}` : `Archiver ${project.name}`} onClick={() => toggleArchive(project)}><Archive size={15} /></button></div></div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="nlmn-project-empty"><span><FolderKanban size={22} /></span><h2>{query ? "Aucun résultat" : filter === "archived" ? "Aucun projet archivé" : "Aucun projet pour le moment"}</h2><p>{query ? "Essaie un autre terme de recherche." : "Crée ton premier projet pour organiser tes prochaines productions."}</p>{!query && filter !== "archived" && <button type="button" className="nlmn-primary-button" onClick={openCreate}><Plus size={15} /> Créer un projet</button>}</div>
      )}
      <p className="nlmn-project-storage-note">Stockage local sur cet appareil · Aucun compte ni serveur connecté · Les données ne sont pas synchronisées entre appareils.</p>
    </section>
  );
}
