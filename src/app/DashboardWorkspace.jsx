import React, { useCallback, useEffect, useState } from "react";
import { Activity, AlertTriangle, ArrowUpRight, Bell, CalendarDays, CheckCircle2, Clapperboard, Clock3, FileText, FolderKanban, Image, ListTodo, RefreshCw } from "lucide-react";
import { readProjects } from "./projects-model.js";
import { readTasks } from "./inbox-model.js";
import { readScripts } from "./scripts-model.js";
import { readCalendarItems } from "./calendar-model.js";
import { readNotifications, unreadNotificationCount } from "./notifications-model.js";
import { listMediaAssets, mediaKind } from "./media-library-model.js";
import { readOperations } from "./operations-model.js";
import "./dashboard.css";

const EMPTY = { projects: 0, archivedProjects: 0, tasks: 0, doneTasks: 0, scripts: 0, draftScripts: 0, plannedPosts: 0, publishedPosts: 0, media: 0, images: 0, videos: 0, audio: 0, unread: 0 };
const localDate = () => {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
};
const priorityRank = { high: 0, normal: 1, low: 2 };
const dateLabel = (value) => {
  if (!value) return "Sans échéance";
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(new Date(year, month - 1, day));
};

export default function DashboardWorkspace({ onNavigate, settings = {} }) {
  const visibility = {
    showDashboardPriorities: true,
    showDashboardAlerts: true,
    showDashboardConnections: true,
    showDashboardOperations: true,
    ...settings
  };
  const [summary, setSummary] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [mediaError, setMediaError] = useState(false);
  const [priorityTasks, setPriorityTasks] = useState([]);
  const [recentNotifications, setRecentNotifications] = useState([]);
  const [operations, setOperations] = useState([]);

  const refresh = useCallback(async () => {
    setLoading(true);
    const projects = readProjects();
    const tasks = readTasks();
    const scripts = readScripts();
    const calendar = readCalendarItems();
    const notifications = readNotifications();
    const operationHistory = readOperations();
    let media = [];
    let failed = false;
    try { media = await listMediaAssets(); } catch { failed = true; }
    const today = localDate();
    const openTasks = tasks.filter((item) => item.status !== "done");
    setSummary({
      projects: projects.filter((item) => !item.archived).length,
      archivedProjects: projects.filter((item) => item.archived).length,
      tasks: openTasks.length,
      doneTasks: tasks.filter((item) => item.status === "done").length,
      scripts: scripts.length,
      draftScripts: scripts.filter((item) => item.status === "draft").length,
      plannedPosts: calendar.filter((item) => item.status === "scheduled").length,
      publishedPosts: calendar.filter((item) => item.status === "published").length,
      media: media.length,
      images: media.filter((item) => mediaKind(item.type) === "image").length,
      videos: media.filter((item) => mediaKind(item.type) === "video").length,
      audio: media.filter((item) => mediaKind(item.type) === "audio").length,
      unread: unreadNotificationCount(notifications)
    });
    setPriorityTasks(openTasks
      .slice()
      .sort((a, b) => (priorityRank[a.priority] ?? 1) - (priorityRank[b.priority] ?? 1) ||
        (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31") ||
        (b.updatedAt || 0) - (a.updatedAt || 0))
      .slice(0, 5)
      .map((task) => ({ ...task, overdue: Boolean(task.dueDate && task.dueDate < today) })));
    setRecentNotifications(notifications.slice().sort((a, b) => b.createdAt - a.createdAt).slice(0, 4));
    setOperations(operationHistory);
    setMediaError(failed);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    window.addEventListener("nlmn:notifications-updated", onStorage);
    window.addEventListener("nlmn:operations-updated", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("nlmn:notifications-updated", onStorage);
      window.removeEventListener("nlmn:operations-updated", onStorage);
    };
  }, [refresh]);

  const cards = [
    { key: "projects", label: "Projets actifs", value: summary.projects, detail: summary.archivedProjects + " archivés", icon: FolderKanban, path: "/projects" },
    { key: "tasks", label: "Tâches ouvertes", value: summary.tasks, detail: summary.doneTasks + " terminées", icon: ListTodo, path: "/inbox" },
    { key: "scripts", label: "Scripts", value: summary.scripts, detail: summary.draftScripts + " brouillons", icon: FileText, path: "/scripts/editor" },
    { key: "calendar", label: "Publications au calendrier", value: summary.plannedPosts, detail: summary.publishedPosts + " publiées", icon: CalendarDays, path: "/publishing/calendar" },
    { key: "media", label: "Fichiers média", value: summary.media, detail: summary.images + " images · " + summary.videos + " vidéos · " + summary.audio + " audio", icon: Image, path: "/library/media-assets" },
    { key: "notifications", label: "Notifications non lues", value: summary.unread, detail: "Alertes locales", icon: Bell, path: null }
  ];

  return (
    <section className="nlmn-dashboard" data-testid="dashboard-workspace">
      <div className="nlmn-page-heading">
        <div>
          <div className="nlmn-eyebrow">COMMAND CENTER</div>
          <h1>Votre espace de création.</h1>
          <p>Suivez vos projets, votre production et votre calendrier depuis un seul endroit.</p>
        </div>
        <button className="nlmn-dashboard-refresh" type="button" onClick={refresh} disabled={loading}><RefreshCw size={14} /> Actualiser</button>
      </div>
      <div className="nlmn-dashboard-source"><Activity size={14} /> Données locales de cet appareil · aucune statistique de plateforme ni donnée distante connectée.</div>
      <div className="nlmn-dashboard-metrics" aria-live="polite">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button className="nlmn-dashboard-metric" key={card.key} type="button" onClick={() => card.path && onNavigate(card.path)} disabled={!card.path}>
              <span className="nlmn-dashboard-metric-icon"><Icon size={17} /></span>
              <span className="nlmn-dashboard-metric-label">{card.label}</span>
              <strong>{loading ? "—" : card.value}</strong>
              <small>{card.detail}</small>
            </button>
          );
        })}
      </div>
      {(visibility.showDashboardPriorities || visibility.showDashboardAlerts) && <div className="nlmn-dashboard-operations">
        {visibility.showDashboardPriorities && <section className="nlmn-dashboard-panel" aria-labelledby="dashboard-priority-title">
          <div className="nlmn-section-heading">
            <div><span className="nlmn-eyebrow">PILOTAGE</span><h2 id="dashboard-priority-title">Priorités à traiter</h2></div>
            <button type="button" className="nlmn-dashboard-text-action" onClick={() => onNavigate("/inbox")}>Ouvrir l'Inbox <ArrowUpRight size={14} /></button>
          </div>
          {loading ? <p className="nlmn-dashboard-empty">Lecture des tâches locales…</p> : priorityTasks.length ? (
            <ul className="nlmn-dashboard-task-list">
              {priorityTasks.map((task) => (
                <li key={task.id}>
                  <button type="button" className="nlmn-dashboard-task" onClick={() => onNavigate("/inbox")}>
                    <span className={"nlmn-dashboard-priority-dot is-" + (task.priority || "normal")} />
                    <span className="nlmn-dashboard-task-copy"><strong>{task.title}</strong><small>{task.status === "doing" ? "En cours" : "À faire"} · {task.priority === "high" ? "Priorité haute" : task.priority === "low" ? "Priorité basse" : "Priorité normale"}</small></span>
                    <span className={"nlmn-dashboard-due" + (task.overdue ? " is-overdue" : "")}>{task.overdue ? <AlertTriangle size={12} /> : <Clock3 size={12} />}{task.overdue ? "En retard" : dateLabel(task.dueDate)}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : <p className="nlmn-dashboard-empty">Aucune tâche ouverte. Les nouvelles tâches créées dans l'Inbox apparaîtront ici.</p>}
        </section>}
        {visibility.showDashboardAlerts && <section className="nlmn-dashboard-panel" aria-labelledby="dashboard-alerts-title">
          <div className="nlmn-section-heading">
            <div><span className="nlmn-eyebrow">ACTIVITÉ LOCALE</span><h2 id="dashboard-alerts-title">Alertes récentes</h2></div>
            <span className="nlmn-dashboard-count">{summary.unread} non lue(s)</span>
          </div>
          {loading ? <p className="nlmn-dashboard-empty">Lecture des notifications…</p> : recentNotifications.length ? (
            <ul className="nlmn-dashboard-alert-list">
              {recentNotifications.map((notice) => (
                <li key={notice.id} className={notice.read ? "is-read" : "is-unread"}>
                  <Bell size={14} />
                  <span><strong>{notice.title}</strong><small>{notice.message || "Notification locale"}</small></span>
                </li>
              ))}
            </ul>
          ) : <p className="nlmn-dashboard-empty">Aucune notification locale pour le moment.</p>}
          <p className="nlmn-dashboard-footnote">Aucune activité d'agent, intégration externe ou tâche distante n'est déclarée active sans connexion vérifiée.</p>
        </section>}
      </div>}
      {(visibility.showDashboardConnections || visibility.showDashboardOperations) && <div className="nlmn-dashboard-health-grid">
        {visibility.showDashboardConnections && <section className="nlmn-dashboard-panel" data-testid="dashboard-connections" aria-labelledby="dashboard-connections-title">
          <div className="nlmn-section-heading">
            <div><span className="nlmn-eyebrow">CONNECTIVITÉ</span><h2 id="dashboard-connections-title">État des connexions</h2></div>
            <span className="nlmn-dashboard-count">État observé dans cette interface</span>
          </div>
          <div className="nlmn-dashboard-connection-list">
            <div><span><strong>Fournisseurs IA et API</strong><small>Aucune connexion externe vérifiable depuis ce workspace.</small></span><b className="is-disconnected">Non connecté</b></div>
            <div><span><strong>Agents IA</strong><small>Aucune activité d'agent connectée ou vérifiée dans cette interface.</small></span><b className="is-disconnected">Inactifs ici</b></div>
            <div><span><strong>Quotas & consommation API</strong><small>Aucun appel fournisseur ou quota distant mesuré.</small></span><b className="is-disconnected">Non mesurés</b></div>
            <div><span><strong>Publication sociale</strong><small>Préparation des contenus et publication manuelle en V1.</small></span><b className="is-manual">Manuelle</b></div>
            <div><span><strong>Planification et exécution automatique</strong><small>Le calendrier conserve des dates éditoriales; aucun moteur ne lance les tâches ou publications à une heure donnée.</small></span><b className="is-disconnected">Non disponible</b></div>
            <div><span><strong>Bibliothèque média</strong><small>Stockage IndexedDB dans ce navigateur.</small></span><b className="is-local">Local</b></div>
            <div><span><strong>Traitements multimédias</strong><small>Import et suppression suivis; pas de conversion ou rendu distant.</small></span><b className="is-local">Partiels</b></div>
            <div><span><strong>Synchronisation cloud</strong><small>Aucune synchronisation distante active dans cette interface.</small></span><b className="is-disconnected">Indisponible</b></div>
          </div>
          <p className="nlmn-dashboard-footnote">Ces indicateurs décrivent les capacités visibles de la version actuelle. Ils ne remplacent pas un test réseau, un état de fournisseur ou le futur API Manager. Aucune clé secrète n'est exposée ici.</p>
        </section>}

        {visibility.showDashboardOperations && <section className="nlmn-dashboard-panel" data-testid="dashboard-operations" aria-labelledby="dashboard-operations-title">
          <div className="nlmn-section-heading">
            <div><span className="nlmn-eyebrow">OBSERVABILITÉ LOCALE</span><h2 id="dashboard-operations-title">Traitements & incidents</h2></div>
            <span className="nlmn-dashboard-count">{operations.filter((item) => item.status === "failed" || item.status === "blocked").length} incident(s) dans l’historique</span>
          </div>
          {operations.length ? (
            <ul className="nlmn-dashboard-operation-list">
              {operations.slice(0, 5).map((item) => (
                <li key={item.id}>
                  <span className={"nlmn-dashboard-operation-state is-" + item.status} aria-label={item.status} />
                  <span><strong>{item.title}</strong><small>{item.message || item.category || "Opération locale"} · {new Date(item.updatedAt || item.createdAt).toLocaleString("fr-FR")}</small></span>
                  <b className={"is-" + item.status}>{item.status === "running" ? "En cours" : item.status === "succeeded" ? "Réussi" : item.status === "blocked" ? "Bloqué" : "Échec"}</b>
                </li>
              ))}
            </ul>
          ) : <p className="nlmn-dashboard-empty">Aucun traitement récent enregistré.</p>}
          <p className="nlmn-dashboard-footnote">Suivi actuellement instrumenté : sauvegardes locales des projets, tâches, scripts, calendrier et notifications, ainsi que l’import et la suppression des médias. Les rendus et traitements multimédias avancés ne sont pas encore suivis. Historique local limité aux 30 dernières opérations.</p>
        </section>}
      </div>}
      <div className="nlmn-dashboard-lower">
        <div className="nlmn-dashboard-panel">
          <div className="nlmn-section-heading"><div><span className="nlmn-eyebrow">PRODUCTION</span><h2>Reprendre le travail</h2></div></div>
          <div className="nlmn-dashboard-quicklinks">
            <button type="button" onClick={() => onNavigate("/projects")}><FolderKanban size={16} /> Projets <span>Organiser les productions</span></button>
            <button type="button" onClick={() => onNavigate("/inbox")}><ListTodo size={16} /> Inbox <span>Traiter les tâches</span></button>
            <button type="button" onClick={() => onNavigate("/scripts/editor")}><Clapperboard size={16} /> Script Studio <span>Écrire et préparer</span></button>
            <button type="button" onClick={() => onNavigate("/publishing/calendar")}><CalendarDays size={16} /> Calendrier <span>Planifier les contenus</span></button>
          </div>
        </div>
        <div className="nlmn-dashboard-panel nlmn-dashboard-integrity">
          <div className="nlmn-section-heading"><div><span className="nlmn-eyebrow">ÉTAT DES DONNÉES</span><h2>Transparence</h2></div></div>
          <p><CheckCircle2 size={15} /> Les compteurs sont calculés depuis les modules présents dans ce navigateur.</p>
          <p><Bell size={15} /> Les notifications sont locales et liées aux tâches Inbox.</p>
          {mediaError && <p className="is-warning"><Image size={15} /> La bibliothèque média n'a pas pu être lue dans ce navigateur.</p>}
          <p className="nlmn-dashboard-footnote">Les dates du calendrier sont éditoriales et ne déclenchent aucune exécution automatique. Les vues, abonnés, revenus et performances sociales ne sont pas disponibles sans intégrations analytiques vérifiées.</p>
        </div>
      </div>
    </section>
  );
}
