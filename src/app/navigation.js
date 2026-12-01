export const NAV_GROUPS = [
  {
    id: "overview", label: "Vue d'ensemble", icon: "home",
    items: [
      { path: "/dashboard", label: "Dashboard", description: "Centre de commande et état réel de l'espace." },
      { path: "/projects", label: "Projects", description: "Organisation des projets et de leurs livrables." },
      { path: "/inbox", label: "Inbox / tâches récentes", description: "Capture des tâches, priorités et suivi de travail local." }
    ]
  },
  {
    id: "discovery", label: "Discovery Intelligence", icon: "compass",
    items: [
      { path: "/discovery/trend-radar", label: "Trend Radar", description: "Registre local de signaux observés, datés et associés à leurs sources." },
      { path: "/discovery/topic-explorer", label: "Topic Explorer", description: "Carnet local pour structurer les sujets, questions, constats et sources de recherche." },
      { path: "/discovery/source-research", label: "Source Research" },
      { path: "/discovery/channel-watchlist", label: "Competitor / Channel Watchlist" },
      { path: "/discovery/saved-searches", label: "Saved Searches" }
    ]
  },
  {
    id: "viral", label: "Viral Lab", icon: "target",
    items: [
      { path: "/viral/opportunity-generator", label: "Opportunity Generator" },
      { path: "/viral/opportunity-scorecard", label: "Opportunity Scorecard" },
      { path: "/viral/hook-laboratory", label: "Hook Laboratory" },
      { path: "/viral/angle-matrix", label: "Angle Matrix" },
      { path: "/viral/content-multiverse", label: "Content Multiverse" }
    ]
  },
  {
    id: "scripts", label: "Script Studio", icon: "file",
    items: [
      { path: "/scripts/library", label: "Script Library" },
      { path: "/scripts/editor", label: "Script Editor" },
      { path: "/scripts/story-structure", label: "Story Structure" },
      { path: "/scripts/dialogue-voiceover", label: "Dialogue / Voice-over" },
      { path: "/scripts/claims-sources", label: "Claims & Sources Check" }
    ]
  },
  {
    id: "factory", label: "Content Factory", icon: "layers",
    items: [
      { path: "/factory/storyboard", label: "Storyboard" },
      { path: "/factory/shot-list", label: "Shot List" },
      { path: "/factory/production-brief", label: "Production Brief", description: "Préparation structurée des objectifs, livrables, ressources et contrôles de production." },
      { path: "/factory/campaign-factory", label: "Campaign Factory", description: "Planification locale des campagnes, plateformes, échéances et contenus à produire." },
      { path: "/factory/content-universe", label: "Content Universe" }
    ]
  },
  {
    id: "visual", label: "Visual Studio", icon: "image",
    items: [
      { path: "/visual/open-media", label: "Stock / Open Media Search" },
      { path: "/visual/image-generation", label: "Image Generation" },
      { path: "/visual/asset-editor", label: "Asset Editor" },
      { path: "/visual/thumbnail-studio", label: "Thumbnail Studio" },
      { path: "/visual/brand-kit", label: "Brand Kit" }
    ]
  },
  {
    id: "video", label: "Video Studio", icon: "video",
    items: [
      { path: "/video/timeline", label: "Project Timeline" },
      { path: "/video/clip-editor", label: "Clip Editor" },
      { path: "/video/captions", label: "Captions & Subtitles" },
      { path: "/video/transitions-titles", label: "Transitions / Titles" },
      { path: "/video/audio-mix", label: "Audio Mix" },
      { path: "/video/render-queue", label: "Render Queue" }
    ]
  },
  {
    id: "audio", label: "Audio Studio", icon: "audio",
    items: [
      { path: "/audio/import-recording", label: "Import / Recording" },
      { path: "/audio/transcription", label: "Transcription" },
      { path: "/audio/voiceover-tts", label: "Voice-over / TTS" },
      { path: "/audio/music-sfx", label: "Music & SFX Library" },
      { path: "/audio/cleanup", label: "Audio Cleanup" }
    ]
  },
  {
    id: "repurposing", label: "Repurposing", icon: "repeat",
    items: [
      { path: "/repurposing/source-import", label: "Source Content Import" },
      { path: "/repurposing/platform-variants", label: "Platform Variants" },
      { path: "/repurposing/clip-finder", label: "Clip Finder" },
      { path: "/repurposing/captions-cards", label: "Captions / Quote Cards" },
      { path: "/repurposing/variant-comparison", label: "Variant Comparison" }
    ]
  },
  {
    id: "platforms", label: "Platform Intelligence", icon: "globe",
    items: [
      { path: "/platforms/profiles", label: "Platform Profiles" },
      { path: "/platforms/format-optimizer", label: "Format Optimizer" },
      { path: "/platforms/duration-ratio", label: "Duration & Ratio Guide" },
      { path: "/platforms/metadata-rules", label: "Metadata Rules" },
      { path: "/platforms/manual-checklist", label: "Manual Checklist" }
    ]
  },
  {
    id: "engagement", label: "Engagement Lab", icon: "message",
    items: [
      { path: "/engagement/title-caption", label: "Title & Caption Lab" },
      { path: "/engagement/description-builder", label: "Description Builder" },
      { path: "/engagement/hashtags-keywords", label: "Hashtag / Keyword Research" },
      { path: "/engagement/cta-questions", label: "CTA & Question Generator" },
      { path: "/engagement/comment-drafts", label: "Comment Response Drafts" }
    ]
  },
  {
    id: "experiments", label: "Experiments", icon: "flask",
    items: [
      { path: "/experiments/ab-concepts", label: "A/B Concepts" },
      { path: "/experiments/hook-tests", label: "Hook Tests" },
      { path: "/experiments/thumbnail-tests", label: "Thumbnail Tests" },
      { path: "/experiments/publishing-log", label: "Publishing Log (manual)" }
    ]
  },
  {
    id: "publishing", label: "Publishing Operations", icon: "calendar",
    items: [
      { path: "/publishing/calendar", label: "Content Calendar", description: "Planification éditoriale et suivi manuel des publications." }
    ]
  },
  {
    id: "performance", label: "Performance", icon: "chart",
    items: [
      { path: "/performance/manual-metrics", label: "Manual Metrics" },
      { path: "/performance/connected-analytics", label: "Connected Analytics" },
      { path: "/performance/scorecards", label: "Content Scorecards" },
      { path: "/performance/lessons-learned", label: "Lessons Learned" }
    ]
  },
  {
    id: "library", label: "Library", icon: "library",
    items: [
      { path: "/library/media-assets", label: "Media Assets", description: "Bibliothèque locale des images, vidéos et fichiers audio." },
      { path: "/library/scripts-templates", label: "Scripts & Templates" },
      { path: "/library/audio-assets", label: "Audio Assets" },
      { path: "/library/brand-assets", label: "Brand Assets" },
      { path: "/library/rights-licenses", label: "Rights & Licenses" },
      { path: "/library/archive", label: "Archive" }
    ]
  },
  {
    id: "administration", label: "Administration", icon: "settings",
    items: [
      { path: "/admin/api", label: "API Manager", description: "Registre sécurisé des fournisseurs, identifiants et capacités." }
    ]
  },
  {
    id: "exports", label: "Export Center", icon: "download",
    items: [
      { path: "/exports/publication-packs", label: "Publication Packs" },
      { path: "/exports/presets", label: "Export Presets" },
      { path: "/exports/render-history", label: "Render History" }
    ]
  }
];

export const ROUTES = NAV_GROUPS.flatMap((group) =>
  group.items.map((item) => ({ ...item, groupId: group.id, groupLabel: group.label }))
);
