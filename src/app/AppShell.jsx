import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity, AudioLines, Bell, BookOpen, CalendarDays, ChartNoAxesCombined, Check, CheckCheck, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, Clock3, Compass, Download, FileText,
  FlaskConical, FolderKanban, Globe2, Home, Image, Layers3, Library, ListTodo,
  Menu, MessageSquare, PanelRight, Repeat2, Search, Settings2, Sparkles, Target, Trash2,
  Video, X
} from "lucide-react";
import { NAV_GROUPS, ROUTES } from "./navigation.js";
import ProjectsWorkspace from "./ProjectsWorkspace.jsx";
import MediaLibraryWorkspace from "./MediaLibraryWorkspace.jsx";
import ContentCalendarWorkspace from "./ContentCalendarWorkspace.jsx";
import ScriptStudioWorkspace from "./ScriptStudioWorkspace.jsx";
import InboxWorkspace from "./InboxWorkspace.jsx";
import DashboardWorkspace from "./DashboardWorkspace.jsx";
import AdminApiWorkspace from "./AdminApiWorkspace.jsx";
import StoryboardWorkspace from "./StoryboardWorkspace.jsx";
import ProductionBriefWorkspace from "./ProductionBriefWorkspace.jsx";
import CampaignFactoryWorkspace from "./CampaignFactoryWorkspace.jsx";
import ClaimsSourcesWorkspace from "./ClaimsSourcesWorkspace.jsx";
import TrendRadarWorkspace from "./TrendRadarWorkspace.jsx";
import TopicExplorerWorkspace from "./TopicExplorerWorkspace.jsx";
import { clearNotifications, markAllNotificationsRead, markNotificationRead, persistNotifications, readNotifications, unreadNotificationCount } from "./notifications-model.js";
import { isCloudWorkspaceReady, scheduleCloudSync } from "../lib/cloud-sync.js";
import { readProjects } from "./projects-model.js";
import { readTasks } from "./inbox-model.js";
import { readScripts } from "./scripts-model.js";
import { readCalendarItems } from "./calendar-model.js";
import { listMediaAssets } from "./media-library-model.js";
import { readTrends } from "./trend-radar-model.js";
import { readTopics } from "./topic-explorer-model.js";
import { readClaims } from "./claims-sources-model.js";
import { readCampaigns } from "./campaign-factory-model.js";
import { readProductionBriefs } from "./production-brief-model.js";
import { readStoryboards } from "./storyboard-model.js";
import "./media-library.css";
import "./admin-api.css";
import "./projects.css";
import "./command-palette.css";

const ICONS = {
  home: Home, compass: Compass, target: Target, file: FileText, layers: Layers3,
  image: Image, video: Video, audio: AudioLines, repeat: Repeat2, globe: Globe2,
  message: MessageSquare, flask: FlaskConical, chart: ChartNoAxesCombined,
  library: Library, download: Download, calendar: CalendarDays, settings: Settings2
};

const SETTINGS_KEY = "nlmn.workspace-settings.v1";
const normalizeSearchText = (value) => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr");

const DEFAULT_SETTINGS = { language: "fr", defaultRoute: "/dashboard", compactNavigation: false, showInspector: true, showDashboardPriorities: true, showDashboardAlerts: true, showDashboardConnections: true, showDashboardOperations: true };
function readSettings() {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(window.localStorage.getItem(SETTINGS_KEY) || "{}") }; }
  catch { return DEFAULT_SETTINGS; }
}
function currentPath() {
  if (window.location.pathname !== "/") return window.location.pathname;
  const preferred = readSettings().defaultRoute;
  const destination = ROUTES.some((item) => item.path === preferred) ? preferred : "/dashboard";
  if (destination !== "/") window.history.replaceState({}, "", destination);
  return destination;
}

export default function AppShell() {
  const [settings, setSettings] = useState(readSettings);
  const [path, setPath] = useState(currentPath);
  const [collapsed, setCollapsed] = useState(() => readSettings().compactNavigation);
  const [inspectorOpen, setInspectorOpen] = useState(() => readSettings().showInspector);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mediaSearchResults, setMediaSearchResults] = useState([]);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [helpQuery, setHelpQuery] = useState("");
  const [notifications, setNotifications] = useState(() => readNotifications());
  const [utilityPanel, setUtilityPanel] = useState(null);
  const searchRef = useRef(null);
  const commandRef = useRef(null);

  useEffect(() => {
    const onPopState = () => setPath(currentPath());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const refresh = () => setNotifications(readNotifications());
    window.addEventListener("nlmn:notifications-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("nlmn:notifications-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  function updateNotifications(next) {
    setNotifications(next);
    persistNotifications(next);
    window.dispatchEvent(new CustomEvent("nlmn:notifications-updated"));
  }


  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
        setCommandQuery("");
        setSearchOpen(false);
        setUtilityPanel(null);
      }
      if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
        event.preventDefault();
        searchRef.current?.focus();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setCommandOpen(false);
        setUtilityPanel(null);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const query = normalizeSearchText(search.trim());
    if (!query) {
      setMediaSearchResults([]);
      return undefined;
    }
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const assets = await listMediaAssets();
        if (cancelled) return;
        const matches = assets
          .filter((asset) => `${asset.name} ${asset.type || ""} ${asset.notes || ""}`.toLocaleLowerCase("fr").includes(query))
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
          .slice(0, 5)
          .map((asset) => ({
            id: `media:${asset.id}`,
            label: asset.name,
            detail: `Media · ${asset.type || "Fichier"}`,
            path: "/library/media-assets",
            kind: "Media",
            haystack: `${asset.name} ${asset.type || ""} ${asset.notes || ""}`
          }));
        setMediaSearchResults(matches);
      } catch {
        if (!cancelled) setMediaSearchResults([]);
      }
    }, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [search]);

  const route = ROUTES.find((item) => item.path === path) || ROUTES[0];
  const isDashboard = path === "/dashboard";
  const searchResults = useMemo(() => {
    const query = normalizeSearchText(search.trim());
    const routes = ROUTES.map((item) => ({
      id: `route:${item.path}`, label: item.label, detail: item.groupLabel,
      path: item.path, kind: "Espace", haystack: `${item.label} ${item.groupLabel} ${item.path}`
    }));
    if (!query) return routes.slice(0, 7);
    const localRecords = [
      ...readProjects().map((item) => ({
        id: `project:${item.id}`, label: item.name, detail: `Projet · ${item.type || "Autre"}`, path: "/projects", kind: "Projet",
        haystack: `${item.name} ${item.type || ""} ${item.description || ""}`
      })),
      ...readTasks().map((item) => ({
        id: `task:${item.id}`, label: item.title, detail: `Tâche · ${item.status === "done" ? "Terminée" : "Inbox"}`, path: "/inbox", kind: "Tâche",
        haystack: `${item.title} ${item.description || ""}`
      })),
      ...readScripts().map((item) => ({
        id: `script:${item.id}`, label: item.title, detail: `Script · ${item.format || "Contenu"}`, path: "/scripts/editor", kind: "Script",
        haystack: `${item.title} ${item.format || ""} ${item.objective || ""} ${item.audience || ""} ${item.hook || ""} ${item.body || ""}`
      })),
      ...readCalendarItems().map((item) => ({
        id: "calendar:" + item.id, label: item.title, detail: "Publication · " + (item.platform || "Autre") + " · " + item.date, path: "/publishing/calendar", kind: "Publication",
        haystack: [item.title, item.platform, item.notes, item.date].join(" ")
      })),
      ...readNotifications().map((item) => ({
        id: "notification:" + item.id, label: item.title, detail: "Notification locale", path: "/dashboard", kind: "Alerte",
        haystack: [item.title, item.message, item.type].join(" ")
      })),
      ...readTrends().map((item) => ({
        id: "trend:" + item.id, label: item.topic, detail: "Trend Radar · observation manuelle", path: "/discovery/trend-radar", kind: "Tendance",
        haystack: [item.topic, item.platform, item.sourceTitle, item.evidence, item.notes].join(" ")
      })),
      ...readTopics().map((item) => ({
        id: "topic:" + item.id, label: item.title, detail: "Topic Explorer · note locale", path: "/discovery/topic-explorer", kind: "Sujet",
        haystack: [item.title, item.description, item.audience, item.objective, item.keywords, item.questions, item.findings, item.sourceTitle].join(" ")
      })),
      ...readClaims().map((item) => ({
        id: "claim:" + item.id, label: item.claim, detail: "Claims & Sources · revue humaine", path: "/scripts/claims-sources", kind: "Affirmation",
        haystack: [item.claim, item.context, item.scriptTitle, item.notes, ...(Array.isArray(item.sources) ? item.sources : []).flatMap((source) => source && typeof source === "object" ? [source.title, source.publisher, source.excerpt] : [])].join(" ")
      })),
      ...readCampaigns().map((item) => ({
        id: "campaign:" + item.id, label: item.title, detail: "Campaign Factory · campagne locale", path: "/factory/campaign-factory", kind: "Campagne",
        haystack: [item.title, item.objective, item.audience, item.message, item.platforms, item.notes, ...(Array.isArray(item.content) ? item.content : []).filter((content) => content && typeof content === "object").map((content) => content.title)].join(" ")
      })),
      ...readProductionBriefs().map((item) => ({
        id: "brief:" + item.id, label: item.title, detail: "Production Brief · brief local", path: "/factory/production-brief", kind: "Brief",
        haystack: [item.title, item.objective, item.audience, item.message, item.deliverables, item.resources, item.schedule, item.risks].join(" ")
      })),
      ...readStoryboards().map((item) => ({
        id: "storyboard:" + item.id, label: item.title, detail: "Storyboard · production locale", path: "/factory/storyboard", kind: "Storyboard",
        haystack: [item.title, item.platform, item.notes, ...(Array.isArray(item.scenes) ? item.scenes : []).flatMap((scene) => scene && typeof scene === "object" ? [scene.title, scene.visual, scene.narration, scene.notes] : [])].join(" ")
      }))
    ];
    return [...localRecords, ...mediaSearchResults, ...routes]
      .filter((item) => normalizeSearchText(item.haystack).includes(query))
      .sort((a, b) => Number(normalizeSearchText(b.label).includes(query)) - Number(normalizeSearchText(a.label).includes(query)))
      .slice(0, 10);
  }, [search, mediaSearchResults]);

  const commandItems = useMemo(() => {
    const actions = [
      { id: "go-dashboard", label: "Ouvrir le Command Center", detail: "Navigation", action: () => navigate("/dashboard") },
      { id: "open-settings", label: "Ouvrir les paramètres", detail: "Préférences du workspace", action: () => { setUtilityPanel("settings"); setCommandOpen(false); } },
      { id: "open-notifications", label: "Ouvrir les notifications", detail: "Alertes locales", action: () => { setUtilityPanel("notifications"); setCommandOpen(false); } },
      { id: "open-help", label: "Ouvrir le centre d'aide", detail: "Guides et informations", action: () => { setUtilityPanel("help"); setCommandOpen(false); } }
    ];
    const routes = ROUTES.map((item) => ({ id: item.path, label: item.label, detail: item.groupLabel, action: () => navigate(item.path) }));
    const all = [...actions, ...routes];
    const query = commandQuery.trim().toLowerCase();
    return query ? all.filter((item) => (item.label + " " + item.detail + " " + item.id).toLowerCase().includes(query)).slice(0, 12) : all.slice(0, 10);
  }, [commandQuery]);

  function navigate(nextPath) {
    if (!ROUTES.some((item) => item.path === nextPath)) return;
    window.history.pushState({}, "", nextPath);
    setPath(nextPath);
    setSearch("");
    setSearchOpen(false);
    setCommandOpen(false);
    setUtilityPanel(null);
    setMobileNavOpen(false);
  }

  function saveSettings(patch) {
    setSettings((current) => {
      const next = { ...current, ...patch };
      try { window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next)); scheduleCloudSync(SETTINGS_KEY, next); } catch { /* local storage may be unavailable */ }
      return next;
    });
  }

  function toggleUtility(panel) {
    setUtilityPanel((current) => current === panel ? null : panel);
    setSearchOpen(false);
  }

  const ActiveIcon = ICONS[NAV_GROUPS.find((group) => group.id === route.groupId)?.icon] || Home;

  return (
    <div className="nlmn-app">
      <header className="nlmn-topbar">
        <div className="nlmn-brand-area">
          <button className="nlmn-icon-button nlmn-mobile-menu" type="button" aria-label="Ouvrir la navigation" onClick={() => setMobileNavOpen(true)}>
            <Menu size={18} />
          </button>
          <div className="nlmn-brand-mark" aria-hidden="true"><span>N</span></div>
          <div className="nlmn-brand-copy">
            <strong>NO LIMITS</strong>
            <span>MEDIA NETWORK</span>
          </div>
          <span className="nlmn-product-divider" />
          <span className="nlmn-workspace-label">Creator Workspace</span>
        </div>

        <div className="nlmn-topbar-search">
          <Search size={16} />
          <input
            ref={searchRef}
            value={search}
            onChange={(event) => { setSearch(event.target.value); setSearchOpen(true); setUtilityPanel(null); }}
            onFocus={() => setSearchOpen(true)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && searchResults[0]) navigate(searchResults[0].path);
            }}
            placeholder="Rechercher dans votre workspace…"
            aria-label="Recherche globale du workspace"
            aria-expanded={searchOpen}
          />
          <kbd>Ctrl K</kbd>
          {searchOpen && (
            <div className="nlmn-search-popover">
              <div className="nlmn-popover-caption">{search.trim() ? "Résultats" : "Accès rapide"}</div>
              {searchResults.length ? searchResults.map((item) => (
                <button className="nlmn-search-result" key={item.id} type="button" onClick={() => navigate(item.path)}>
                  <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                  <ChevronRight size={15} />
                </button>
              )) : <p className="nlmn-popover-empty">Aucun résultat local ou espace ne correspond à cette recherche.</p>}
              {search.trim() && <div className="nlmn-popover-caption">Recherche limitée aux données locales de cet appareil et aux espaces disponibles.</div>}
            </div>
          )}
        </div>

        <div className="nlmn-topbar-actions">
          <button className={"nlmn-icon-button" + (utilityPanel === "tasks" ? " is-active" : "")} type="button" aria-label="Ouvrir les tâches" aria-expanded={utilityPanel === "tasks"} onClick={() => toggleUtility("tasks")}><ListTodo size={18} /></button>
          <button className={"nlmn-icon-button nlmn-notification-trigger" + (utilityPanel === "notifications" ? " is-active" : "")} type="button" aria-label="Ouvrir les notifications" aria-expanded={utilityPanel === "notifications"} onClick={() => toggleUtility("notifications")}><Bell size={18} />{unreadNotificationCount(notifications) > 0 && <span className="nlmn-notification-badge">{unreadNotificationCount(notifications) > 9 ? "9+" : unreadNotificationCount(notifications)}</span>}</button>
          <button className={"nlmn-icon-button" + (inspectorOpen ? " is-active" : "")} type="button" aria-label={inspectorOpen ? "Masquer l'inspecteur" : "Afficher l'inspecteur"} aria-pressed={inspectorOpen} onClick={() => setInspectorOpen((value) => !value)}><PanelRight size={18} /></button>
          <button className="nlmn-icon-button" type="button" aria-label="Aide et informations" onClick={() => toggleUtility("help")}><CircleHelp size={18} /></button>
        </div>
      </header>

      <div className="nlmn-body">
        <aside className={"nlmn-sidebar" + (collapsed ? " is-collapsed" : "") + (mobileNavOpen ? " is-mobile-open" : "")}>
          <div className="nlmn-sidebar-heading">
            {!collapsed && <span>ESPACE DE TRAVAIL</span>}
            <button className="nlmn-icon-button nlmn-collapse-button" type="button" aria-label={collapsed ? "Développer la navigation" : "Réduire la navigation"} onClick={() => setCollapsed((value) => !value)}>
              {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
            <button className="nlmn-icon-button nlmn-close-mobile" type="button" aria-label="Fermer la navigation" onClick={() => setMobileNavOpen(false)}><X size={17} /></button>
          </div>
          <nav className="nlmn-nav" aria-label="Navigation principale">
            {NAV_GROUPS.map((group) => {
              const GroupIcon = ICONS[group.icon] || Home;
              return (
                <section className="nlmn-nav-group" key={group.id}>
                  {!collapsed && <div className="nlmn-nav-group-title">{group.label}</div>}
                  {collapsed && <div className="nlmn-nav-group-icon" title={group.label}><GroupIcon size={16} /></div>}
                  {group.items.map((item) => {
                    const active = item.path === path;
                    return (
                      <button key={item.path} type="button" className={"nlmn-nav-item" + (active ? " is-active" : "")} onClick={() => navigate(item.path)} title={collapsed ? item.label : undefined} aria-current={active ? "page" : undefined}>
                        {collapsed ? <GroupIcon size={16} /> : <span className="nlmn-nav-item-dot" />}
                        {!collapsed && <span>{item.label}</span>}
                      </button>
                    );
                  })}
                </section>
              );
            })}
          </nav>
          <div className="nlmn-sidebar-footer">
            <button type="button" className="nlmn-nav-item" onClick={() => toggleUtility("settings")} title={collapsed ? "Paramètres" : undefined}>
              <Settings2 size={16} />{!collapsed && <span>Paramètres</span>}
            </button>
            {!collapsed && <span className="nlmn-sidebar-version">Foundation preview · 0.1</span>}
          </div>
        </aside>

        {mobileNavOpen && <button className="nlmn-mobile-scrim" aria-label="Fermer la navigation" onClick={() => setMobileNavOpen(false)} />}

        <main className="nlmn-main">
          <div className="nlmn-main-scroll">
            <div className="nlmn-breadcrumbs">
              <span>{route.groupLabel}</span><ChevronRight size={13} /><strong>{route.label}</strong>
            </div>
            {isDashboard ? (
              <DashboardWorkspace onNavigate={navigate} settings={settings} />
            ) : path === "/inbox" ? (
              <InboxWorkspace />
            ) : path === "/projects" ? (
              <ProjectsWorkspace />
            ) : path === "/library/media-assets" ? (
              <MediaLibraryWorkspace />
            ) : path === "/publishing/calendar" ? (
              <ContentCalendarWorkspace />
            ) : path === "/scripts/editor" ? (
              <ScriptStudioWorkspace onNavigate={navigate} />
             ) : path === "/scripts/claims-sources" ? (
              <ClaimsSourcesWorkspace />
            ) : path === "/discovery/trend-radar" ? (
              <TrendRadarWorkspace />
            ) : path === "/discovery/topic-explorer" ? (
              <TopicExplorerWorkspace />
            ) : path === "/factory/production-brief" ? (
              <ProductionBriefWorkspace />
            ) : path === "/factory/campaign-factory" ? (
              <CampaignFactoryWorkspace />
            ) : path === "/factory/storyboard" || path === "/factory/shot-list" ? (
              <StoryboardWorkspace mode={path === "/factory/shot-list" ? "shots" : "storyboard"} />
            ) : (
              <section className="nlmn-placeholder-page">
                <div className="nlmn-page-heading">
                  <div>
                    <div className="nlmn-eyebrow">{route.groupLabel.toUpperCase()}</div>
                    <h1>{route.label}</h1>
                    <p>{route.description || "Cet espace est enregistré dans la navigation du produit."}</p>
                  </div>
                  <div className="nlmn-status-pill is-muted"><span /> À construire</div>
                </div>
                <div className="nlmn-placeholder-panel">
                  <div className="nlmn-placeholder-symbol"><ActiveIcon size={24} /></div>
                  <h2>Module non implémenté</h2>
                  <p>Cet espace est déjà référencé dans l'architecture, mais sa fonctionnalité n'a pas encore été développée. Aucun résultat, bouton d'action ou indicateur fictif n'est présenté comme opérationnel.</p>
                  <div className="nlmn-placeholder-divider" />
                  <div className="nlmn-placeholder-meta"><span>État</span><strong>Non implémenté</strong></div>
                  <div className="nlmn-placeholder-meta"><span>Groupe</span><strong>{route.groupLabel}</strong></div>
                </div>
              </section>
            )}
          </div>
          <footer className="nlmn-statusbar">
            <span><span className="nlmn-status-dot" /> Interface locale · données non connectées</span>
            <span>NO LIMITS MEDIA NETWORK <i /> Phase 1</span>
          </footer>
        </main>

        {inspectorOpen && (
          <aside className="nlmn-inspector">
            <div className="nlmn-inspector-header"><span>INSPECTEUR</span><button className="nlmn-icon-button" type="button" aria-label="Fermer l'inspecteur" onClick={() => setInspectorOpen(false)}><X size={16} /></button></div>
            <div className="nlmn-inspector-content">
              <div className="nlmn-inspector-icon"><ActiveIcon size={19} /></div>
              <div className="nlmn-inspector-label">ESPACE ACTUEL</div>
              <h2>{route.label}</h2>
              <p>{route.description || "Espace de travail référencé dans la navigation principale."}</p>
              <div className="nlmn-inspector-rule" />
              <div className="nlmn-inspector-row"><span>Section</span><strong>{route.groupLabel}</strong></div>
              <div className="nlmn-inspector-row"><span>Route</span><code>{route.path}</code></div>
              <div className="nlmn-inspector-row"><span>Fonctionnalité</span><strong>{["/dashboard","/projects","/inbox","/library/media-assets","/publishing/calendar","/scripts/editor","/factory/storyboard","/factory/shot-list","/factory/production-brief","/factory/campaign-factory","/scripts/claims-sources","/discovery/trend-radar"].includes(path) ? "Implémenté · stockage local" : "À construire"}</strong></div>
              <div className="nlmn-inspector-note"><Clock3 size={15} /><span>Les modules seront activés après développement et validation.</span></div>
            </div>
          </aside>
        )}
      </div>

      {commandOpen && (
        <div className="nlmn-command-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCommandOpen(false); }}>
          <section className="nlmn-command-dialog" role="dialog" aria-modal="true" aria-label="Palette de commandes">
            <div className="nlmn-command-search"><Search size={17} /><input ref={commandRef} autoFocus value={commandQuery} onChange={(event) => setCommandQuery(event.target.value)} placeholder="Rechercher une page ou une action…" aria-label="Rechercher une commande" onKeyDown={(event) => { if (event.key === "Enter" && commandItems[0]) commandItems[0].action(); }} /><kbd>ESC</kbd></div>
            <div className="nlmn-command-caption">COMMANDES DISPONIBLES</div>
            <div className="nlmn-command-results">
              {commandItems.length ? commandItems.map((item) => (
                <button type="button" className="nlmn-command-item" key={item.id} onClick={item.action}>
                  <span><strong>{item.label}</strong><small>{item.detail}</small></span><ChevronRight size={15} />
                </button>
              )) : <p className="nlmn-command-empty">Aucune commande correspondante.</p>}
            </div>
            <footer className="nlmn-command-footer"><span>Navigation et actions locales uniquement</span><span>Ctrl K · Échap</span></footer>
          </section>
        </div>
      )}

      {utilityPanel && (
        <div className="nlmn-utility-popover" role="dialog" aria-label="Panneau d'information">
          <div className="nlmn-utility-header">
            <strong>{utilityPanel === "tasks" ? "Tâches" : utilityPanel === "notifications" ? "Notifications" : utilityPanel === "help" ? "Aide" : "Paramètres"}</strong>
            <button className="nlmn-icon-button" type="button" aria-label="Fermer" onClick={() => setUtilityPanel(null)}><X size={16} /></button>
          </div>
          {utilityPanel === "settings" ? (
            <div className="nlmn-settings-form">
              <label>Langue préférée
                <select aria-label="Langue préférée" value={settings.language} onChange={(event) => saveSettings({ language: event.target.value })}>
                  <option value="fr">Français</option><option value="en">English</option>
                </select>
              </label>
              <p className="nlmn-settings-note">Cette préférence est enregistrée. La traduction complète de l'interface reste à réaliser.</p>
              <label>Page d'ouverture
                <select aria-label="Page d'ouverture" value={settings.defaultRoute} onChange={(event) => saveSettings({ defaultRoute: event.target.value })}>
                  <option value="/dashboard">Dashboard</option><option value="/projects">Projects</option><option value="/inbox">Inbox / tâches</option><option value="/scripts/editor">Script Studio</option><option value="/scripts/claims-sources">Claims &amp; Sources Check</option><option value="/discovery/trend-radar">Trend Radar</option><option value="/discovery/topic-explorer">Topic Explorer</option><option value="/publishing/calendar">Content Calendar</option><option value="/factory/production-brief">Production Brief</option><option value="/factory/campaign-factory">Campaign Factory</option>
                </select>
              </label>
              <label className="nlmn-settings-check"><input type="checkbox" checked={settings.compactNavigation} onChange={(event) => { const value = event.target.checked; setCollapsed(value); saveSettings({ compactNavigation: value }); }} /> Navigation compacte</label>
              <label className="nlmn-settings-check"><input type="checkbox" checked={settings.showInspector} onChange={(event) => { const value = event.target.checked; setInspectorOpen(value); saveSettings({ showInspector: value }); }} /> Afficher l'inspecteur</label>
              <div className="nlmn-settings-divider" />
              <strong className="nlmn-settings-group-title">Personnaliser le Command Center</strong>
              <label className="nlmn-settings-check"><input type="checkbox" checked={settings.showDashboardPriorities !== false} onChange={(event) => saveSettings({ showDashboardPriorities: event.target.checked })} /> Afficher les priorités</label>
              <label className="nlmn-settings-check"><input type="checkbox" checked={settings.showDashboardAlerts !== false} onChange={(event) => saveSettings({ showDashboardAlerts: event.target.checked })} /> Afficher les alertes récentes</label>
              <label className="nlmn-settings-check"><input type="checkbox" checked={settings.showDashboardConnections !== false} onChange={(event) => saveSettings({ showDashboardConnections: event.target.checked })} /> Afficher l'état des connexions</label>
              <label className="nlmn-settings-check"><input type="checkbox" checked={settings.showDashboardOperations !== false} onChange={(event) => saveSettings({ showDashboardOperations: event.target.checked })} /> Afficher les traitements et incidents</label>
              <p className="nlmn-settings-note">{isCloudWorkspaceReady() ? "Préférences synchronisées avec Supabase; le navigateur conserve un cache local." : "Préférences stockées localement sur cet appareil; aucune synchronisation cloud active."}</p>
            </div>
          ) : utilityPanel === "help" ? (
            <div className="nlmn-help-center">
              <label className="nlmn-help-search">Rechercher dans l'aide
                <input aria-label="Rechercher dans l'aide" value={helpQuery} onChange={(event) => setHelpQuery(event.target.value)} placeholder="Ex. tâches, médias, paramètres…" />
              </label>
              {[
                { title: "Créer et suivre une tâche", tags: "inbox tâches priorité échéance", body: "Ouvrez Inbox / tâches récentes, choisissez Nouvelle tâche, renseignez un titre puis définissez priorité, statut et échéance. Les tâches sont conservées dans le stockage local de ce navigateur." },
                { title: "Organiser un projet", tags: "projects projet", body: "Dans Projects, créez un projet, ajoutez ses informations et retrouvez-le avec la recherche. Les données du module restent locales à cet appareil." },
                { title: "Préparer un script", tags: "script studio rédaction", body: "Dans Script Studio, choisissez un format, rédigez le contenu, ajoutez audience, objectif, accroche et conclusion, puis enregistrez votre brouillon." },
                { title: "Explorer un sujet", tags: "topic explorer sujet recherche questions mots-clés", body: "Dans Discovery Intelligence > Topic Explorer, crée une fiche pour structurer un sujet, son public, son objectif, ses mots-clés, ses questions, tes constats et une source de départ. Les données sont locales et saisies manuellement; aucune recherche web ni validation automatique n’est effectuée." },
                { title: "Documenter les tendances observées", tags: "trend radar tendances signaux source discovery", body: "Dans Discovery Intelligence > Trend Radar, consigne manuellement un signal, la plateforme, la date d’observation, la source et les éléments constatés. Ce module ne récupère pas de tendances en direct et ne calcule aucun score automatique." },
                 { title: "Vérifier les affirmations et sources", tags: "claims sources check affirmation vérifier preuve source fact-check", body: "Dans Script Studio > Claims & Sources Check, enregistre une affirmation, associe-la éventuellement à un script, puis ajoute les références consultées, leur URL, leur date et leur relation avec l’affirmation. Les statuts et extraits sont documentés manuellement. L’outil ne vérifie pas automatiquement les faits, la crédibilité des éditeurs ni les sources." },
                { title: "Organiser une campagne", tags: "campaign factory campagne contenus plateformes échéances", body: "Dans Content Factory > Campaign Factory, définissez l’objectif, le public, les plateformes, les dates et les contenus attendus. Les références de scripts, storyboards ou briefs sont textuelles: aucune liaison automatique entre modules. Les données restent locales et la publication reste manuelle." },
                { title: "Préparer un brief de production", tags: "production brief préproduction livrables ressources objectif calendrier", body: "Dans Content Factory > Production Brief, définissez le titre, la plateforme, le format, l’objectif, le public, les livrables, les ressources, le calendrier et les risques. Enregistrez le brief localement ou exportez-le en TXT. Il ne lance pas automatiquement les tâches et ne génère pas les médias." },
                { title: "Gérer les médias", tags: "bibliothèque media assets fichiers", body: "Media Library sert à référencer les fichiers dans l'espace local. Elle ne constitue pas encore un stockage cloud ni un moteur de recherche externe." },
                { title: "Comprendre les paramètres", tags: "langue navigation inspecteur accueil settings", body: "Les préférences de langue, page d'ouverture, navigation compacte et inspecteur sont stockées localement. Le choix de langue ne traduit pas encore toute l'interface." },
                { title: "Publication sur les réseaux", tags: "publication calendrier social youtube tiktok", body: "Le calendrier aide à planifier. La publication automatique et les connexions aux comptes sociaux ne sont pas activées : publiez manuellement depuis chaque plateforme." }
              ].filter((item) => (item.title + " " + item.tags + " " + item.body).toLowerCase().includes(helpQuery.trim().toLowerCase())).map((item) => (
                <article className="nlmn-help-article" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>
              ))}

            </div>
          ) : utilityPanel === "notifications" ? (
            <div className="nlmn-notifications-panel">
              <div className="nlmn-notifications-actions">
                <button type="button" onClick={() => updateNotifications(markAllNotificationsRead(notifications))} disabled={!unreadNotificationCount(notifications)}><CheckCheck size={13}/> Tout lire</button>
                <button type="button" onClick={() => updateNotifications(clearNotifications())} disabled={!notifications.length}><Trash2 size={13}/> Tout effacer</button>
              </div>
              {notifications.length ? notifications.map((item) => (
                <article className={"nlmn-notification-item" + (item.read ? " is-read" : "")} key={item.id}>
                  <span className="nlmn-notification-indicator" />
                  <div><strong>{item.title}</strong>{item.message && <p>{item.message}</p>}<time dateTime={new Date(item.createdAt).toISOString()}>{new Date(item.createdAt).toLocaleString("fr-FR")}</time></div>
                  {!item.read && <button type="button" aria-label={"Marquer comme lue : " + item.title} onClick={() => updateNotifications(markNotificationRead(notifications,item.id))}><Check size={14}/></button>}
                </article>
              )) : <div className="nlmn-utility-empty"><span><Bell size={20}/></span><strong>Aucune notification</strong><p>Les créations et les tâches terminées dans Inbox apparaîtront ici. Ces alertes sont locales à ce navigateur.</p></div>}
            </div>
          ) : (
            <div className="nlmn-utility-empty">
              <span><ListTodo size={20} /></span>
              <strong>Consultez votre Inbox</strong>
              <p>Les tâches sont gérées dans Inbox / tâches récentes. Ce raccourci ne duplique pas la liste.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
