import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity, AudioLines, Bell, BookOpen, CalendarDays, ChartNoAxesCombined, Check, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, Clock3, Compass, Download, FileText,
  FlaskConical, FolderKanban, Globe2, Home, Image, Layers3, Library, ListTodo,
  Menu, MessageSquare, PanelRight, Repeat2, Search, Settings2, Sparkles, Target,
  Video, X
} from "lucide-react";
import { NAV_GROUPS, ROUTES } from "./navigation.js";
import ProjectsWorkspace from "./ProjectsWorkspace.jsx";
import MediaLibraryWorkspace from "./MediaLibraryWorkspace.jsx";
import ContentCalendarWorkspace from "./ContentCalendarWorkspace.jsx";
import ScriptStudioWorkspace from "./ScriptStudioWorkspace.jsx";
import InboxWorkspace from "./InboxWorkspace.jsx";
import "./media-library.css";
import "./projects.css";

const ICONS = {
  home: Home, compass: Compass, target: Target, file: FileText, layers: Layers3,
  image: Image, video: Video, audio: AudioLines, repeat: Repeat2, globe: Globe2,
  message: MessageSquare, flask: FlaskConical, chart: ChartNoAxesCombined,
  library: Library, download: Download, calendar: CalendarDays
};

function currentPath() {
  return window.location.pathname === "/" ? "/dashboard" : window.location.pathname;
}

export default function AppShell() {
  const [path, setPath] = useState(currentPath);
  const [collapsed, setCollapsed] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [utilityPanel, setUtilityPanel] = useState(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const onPopState = () => setPath(currentPath());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
        setSearchOpen(true);
      }
      if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
        event.preventDefault();
        searchRef.current?.focus();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setUtilityPanel(null);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const route = ROUTES.find((item) => item.path === path) || ROUTES[0];
  const isDashboard = path === "/dashboard";
  const filteredRoutes = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return ROUTES.slice(0, 7);
    return ROUTES.filter((item) =>
      (item.label + " " + item.groupLabel + " " + item.path).toLowerCase().includes(query)
    ).slice(0, 9);
  }, [search]);

  function navigate(nextPath) {
    if (!ROUTES.some((item) => item.path === nextPath)) return;
    window.history.pushState({}, "", nextPath);
    setPath(nextPath);
    setSearch("");
    setSearchOpen(false);
    setUtilityPanel(null);
    setMobileNavOpen(false);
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
              if (event.key === "Enter" && filteredRoutes[0]) navigate(filteredRoutes[0].path);
            }}
            placeholder="Rechercher un espace ou un outil…"
            aria-label="Recherche globale des espaces"
            aria-expanded={searchOpen}
          />
          <kbd>Ctrl K</kbd>
          {searchOpen && (
            <div className="nlmn-search-popover">
              <div className="nlmn-popover-caption">{search.trim() ? "Résultats" : "Accès rapide"}</div>
              {filteredRoutes.length ? filteredRoutes.map((item) => (
                <button className="nlmn-search-result" key={item.path} type="button" onClick={() => navigate(item.path)}>
                  <span><strong>{item.label}</strong><small>{item.groupLabel}</small></span>
                  <ChevronRight size={15} />
                </button>
              )) : <p className="nlmn-popover-empty">Aucun espace ne correspond à cette recherche.</p>}
            </div>
          )}
        </div>

        <div className="nlmn-topbar-actions">
          <button className={"nlmn-icon-button" + (utilityPanel === "tasks" ? " is-active" : "")} type="button" aria-label="Ouvrir les tâches" aria-expanded={utilityPanel === "tasks"} onClick={() => toggleUtility("tasks")}><ListTodo size={18} /></button>
          <button className={"nlmn-icon-button" + (utilityPanel === "notifications" ? " is-active" : "")} type="button" aria-label="Ouvrir les notifications" aria-expanded={utilityPanel === "notifications"} onClick={() => toggleUtility("notifications")}><Bell size={18} /></button>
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
              <section className="nlmn-dashboard">
                <div className="nlmn-page-heading">
                  <div>
                    <div className="nlmn-eyebrow">COMMAND CENTER</div>
                    <h1>Votre espace de création.</h1>
                    <p>Un environnement de travail unifié pour préparer, produire et organiser vos contenus.</p>
                  </div>
                  <div className="nlmn-status-pill"><span /> Interface initialisée</div>
                </div>
                <div className="nlmn-welcome-panel">
                  <div className="nlmn-welcome-icon"><Sparkles size={21} /></div>
                  <div className="nlmn-welcome-copy">
                    <h2>La fondation est en place.</h2>
                    <p>La navigation et les espaces sont préparés. Les outils de production, les données et les connexions seront activés progressivement, après leur implémentation et leurs tests.</p>
                    <span className="nlmn-honest-note"><Activity size={14} /> Aucune donnée de production ou statistique fictive n'est affichée.</span>
                  </div>
                </div>
                <div className="nlmn-section-heading">
                  <div><span className="nlmn-eyebrow">VOTRE WORKFLOW</span><h2>Espaces de travail</h2></div>
                  <span className="nlmn-section-meta">{NAV_GROUPS.length} groupes de navigation</span>
                </div>
                <div className="nlmn-workspace-grid">
                  {NAV_GROUPS.filter((group) => group.id !== "overview").slice(0, 6).map((group) => {
                    const Icon = ICONS[group.icon] || Home;
                    return (
                      <button type="button" className="nlmn-workspace-card" key={group.id} onClick={() => navigate(group.items[0].path)}>
                        <span className="nlmn-card-icon"><Icon size={18} /></span>
                        <strong>{group.label}</strong>
                        <small>{group.items.length} espaces disponibles dans la navigation</small>
                        <ChevronRight className="nlmn-card-arrow" size={16} />
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : path === "/inbox" ? (\n              <InboxWorkspace />\n            ) : path === "/projects" ? (
              <ProjectsWorkspace />
            ) : path === "/library/media-assets" ? (
              <MediaLibraryWorkspace />
            ) : path === "/publishing/calendar" ? (
              <ContentCalendarWorkspace />
            ) : path === "/scripts/editor" ? (
              <ScriptStudioWorkspace />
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
              <div className="nlmn-inspector-row"><span>Fonctionnalité</span><strong>{isDashboard ? "Fondation UI" : "À construire"}</strong></div>
              <div className="nlmn-inspector-note"><Clock3 size={15} /><span>Les modules seront activés après développement et validation.</span></div>
            </div>
          </aside>
        )}
      </div>

      {utilityPanel && (
        <div className="nlmn-utility-popover" role="dialog" aria-label="Panneau d'information">
          <div className="nlmn-utility-header">
            <strong>{utilityPanel === "tasks" ? "Tâches" : utilityPanel === "notifications" ? "Notifications" : utilityPanel === "help" ? "Aide" : "Paramètres"}</strong>
            <button className="nlmn-icon-button" type="button" aria-label="Fermer" onClick={() => setUtilityPanel(null)}><X size={16} /></button>
          </div>
          <div className="nlmn-utility-empty">
            <span>{utilityPanel === "tasks" ? <ListTodo size={20} /> : utilityPanel === "notifications" ? <Bell size={20} /> : utilityPanel === "help" ? <BookOpen size={20} /> : <Settings2 size={20} />}</span>
            <strong>{utilityPanel === "tasks" ? "Aucune tâche enregistrée" : utilityPanel === "notifications" ? "Aucune notification" : utilityPanel === "help" ? "Centre d'aide en préparation" : "Paramètres en préparation"}</strong>
            <p>{utilityPanel === "tasks" ? "La file de tâches sera connectée aux modules de production." : utilityPanel === "notifications" ? "Les alertes apparaîtront ici lorsqu'un service réel sera connecté." : "Cette section sera complétée dans un module ultérieur."}</p>
          </div>
        </div>
      )}
    </div>
  );
}
