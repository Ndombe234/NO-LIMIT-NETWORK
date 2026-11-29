import React, { useCallback, useEffect, useState } from "react";
import { Activity, Bell, CalendarDays, CheckCircle2, Clapperboard, FileText, FolderKanban, Image, ListTodo, RefreshCw } from "lucide-react";
import { readProjects } from "./projects-model.js";
import { readTasks } from "./inbox-model.js";
import { readScripts } from "./scripts-model.js";
import { readCalendarItems } from "./calendar-model.js";
import { readNotifications, unreadNotificationCount } from "./notifications-model.js";
import { listMediaAssets, mediaKind } from "./media-library-model.js";

const EMPTY = { projects: 0, archivedProjects: 0, tasks: 0, doneTasks: 0, scripts: 0, draftScripts: 0, plannedPosts: 0, publishedPosts: 0, media: 0, images: 0, videos: 0, audio: 0, unread: 0 };

export default function DashboardWorkspace({ onNavigate }) {
  const [summary, setSummary] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [mediaError, setMediaError] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    const projects = readProjects();
    const tasks = readTasks();
    const scripts = readScripts();
    const calendar = readCalendarItems();
    const notifications = readNotifications();
    let media = [];
    let failed = false;
    try { media = await listMediaAssets(); } catch { failed = true; }
    setSummary({
      projects: projects.filter((item) => !item.archived).length,
      archivedProjects: projects.filter((item) => item.archived).length,
      tasks: tasks.filter((item) => item.status !== "done").length,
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
    setMediaError(failed);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    window.addEventListener("nlmn:notifications-updated", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("nlmn:notifications-updated", onStorage);
    };
  }, [refresh]);

  const cards = [
    { key: "projects", label: "Projets actifs", value: summary.projects, detail: summary.archivedProjects + " archivés", icon: FolderKanban, path: "/projects" },
    { key: "tasks", label: "Tâches ouvertes", value: summary.tasks, detail: summary.doneTasks + " terminées", icon: ListTodo, path: "/inbox" },
    { key: "scripts", label: "Scripts", value: summary.scripts, detail: summary.draftScripts + " brouillons", icon: FileText, path: "/scripts/editor" },
    { key: "calendar", label: "Publications planifiées", value: summary.plannedPosts, detail: summary.publishedPosts + " publiées", icon: CalendarDays, path: "/publishing/calendar" },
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
          <p className="nlmn-dashboard-footnote">Les vues, abonnés, revenus et performances sociales ne sont pas disponibles sans intégrations analytiques vérifiées.</p>
        </div>
      </div>
    </section>
  );
}
