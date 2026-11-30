# BASELINE D’EXÉCUTION NLMN — EXTRAIT PROPRE PRÉSERVÉ

**Source exacte :** `NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md`  
**Portion conservée :** lignes 1 à 1 947 incluses.  
**Pourquoi cette coupure :** les annexes composites commencent à la ligne 1 948; le fichier source contient ensuite des documents historiques hétérogènes, dont des formulations contradictoires et des annexes provenant d’autres projets. Cette copie ne reprend pas ces annexes.

> Note de lecture : les numéros « Phase X / Module X.Y » de ce baseline sont des tâches/étapes de livraison héritées. Ils ne remplacent pas la taxonomie produit canonique M01–M38 définie dans le Master v3.

---

# NO LIMITS MEDIA NETWORK
# DOCUMENT MAÎTRE UNIQUE — VISION, MODULES, ARCHITECTURE, FICHIERS ET PLAN DE CONSTRUCTION A → Z

**Version de consolidation : 29 novembre 2026**  
**Statut : spécification de référence — pas une déclaration de fonctionnalités déjà construites**  
**Périmètre : application personnelle au départ, architecture extensible**  
**Priorité économique : démarrage à 0 FCFA obligatoire autant que possible ; aucune dépense, API payante ou action engageante sans validation.**

---

# 0. DÉCISIONS QUI FONT AUTORITÉ

Ce document fusionne les exigences de la vision complète, du cahier opérationnel, des spécifications V2/V3, du blueprint V4 et des catalogues API/MCP présents dans la Bibliothèque. Les décisions explicites les plus récentes de l'utilisateur priment sur les anciennes formulations.

## 0.1 Décisions actuelles non négociables

1. Le produit s'appelle **NO LIMITS MEDIA NETWORK**.
2. Il est construit comme une véritable application professionnelle de production multimédia, et non comme un site vitrine, une simple interface de chatbot, une maquette ou un tableau de bord décoratif.
3. **Firebase est interdit dans ce projet** : pas de Firebase Authentication, pas de Firestore, pas de SDK Firebase, pas de fonctions Firebase, pas de duplication de données Firebase.
4. L'application est construite de zéro dans le dépôt retenu, après audit du contenu existant. Aucun fichier existant n'est écrasé ou supprimé sans nécessité identifiée et autorisation.
5. **Stack cible retenue après suppression de Firebase et amendée le 30 novembre 2026 (ADR-0001) :**
   - Frontend : React + TypeScript + Vite.
   - Hébergement et backend HTTP : Cloudflare Workers + Static Assets.
   - Base relationnelle principale et source de vérité distante : Supabase PostgreSQL.
   - Identités et sessions : Supabase Auth; autorisations au niveau des lignes via RLS.
   - Stockage des médias et exports : Supabase Storage, buckets privés.
   - Traitements différés : Cloudflare Queues si le besoin et les quotas le justifient.
   - Secrets : Cloudflare Worker Secrets / variables sécurisées, jamais dans le navigateur ni dans Git; aucune clé service_role dans le frontend.
   - Code source : GitHub.
   - Traitements multimédias lourds : Worker Windows local, restreint au poste local, avec FFmpeg/FFprobe et Faster-Whisper si installés et vérifiés; les fichiers distants sont conservés dans Supabase Storage.
6. Le projet Supabase NO LIMIT NETWORK (lhucctcndriwonpxewqa) est le backend approuvé de NLMN. L'appellation historique « Supabase NEXA » était une erreur de dénomination clarifiée par le propriétaire. Les autres projets Supabase restent hors périmètre.
7. Cloudflare Workers existants (otakuworld, otakuworld1, otakuworldconnect) sont des ressources distinctes. Aucun changement sans autorisation explicite.
8. La publication sociale est **manuelle dans la première version**. L'application prépare des packs complets ; l'utilisateur publie lui-même. Pas d'auto-publication, pas d'OAuth social obligatoire dans le MVP.
9. ChatGPT classique est l'assistant de développement demandé. Ne pas basculer le travail vers Kilo ou Codex.
10. Les API, MCP, modèles et services ne sont pas réputés actifs parce qu'ils figurent dans un catalogue. Leur statut doit être prouvé par documentation, disponibilité, accès, quota, licence et test.
11. Aucun chiffre, résultat, tendance, statut de service ou test ne doit être inventé.
12. Les fonctions coûteuses, les abonnements, les achats, les dépenses API, les déploiements de production, la rotation de secrets et les opérations destructives nécessitent une validation explicite.
13. L'interface doit être professionnelle, lisible, rapide et sobre. Pas d'esthétique de jeu vidéo ni de cockpit science-fiction décoratif. Une profondeur visuelle/3D peut être utilisée seulement lorsqu'elle aide réellement à comprendre une information, avec mode performance et solution de repli.
14. Le premier usage est personnel. Une ouverture à d'autres utilisateurs et une commercialisation pourront être étudiées après validation de l'usage réel.

## 0.2 Statuts obligatoires de vérité

- `REQUIREMENT` : fonctionnalité exigée par le produit.
- `PLANNED` : planifiée, pas encore développée.
- `IMPLEMENTED` : code écrit, pas nécessairement validé.
- `TESTED` : test exécuté avec preuve enregistrée.
- `ACTIVE` : intégration réellement configurée et testée.
- `CONDITIONAL` : dépend d'une condition, d'un accès, d'une région, d'une validation ou d'un quota.
- `NOT_TESTED` : pas de preuve de fonctionnement.
- `UNAVAILABLE` : indisponibilité confirmée.
- `PAID` : utilisation payante ou dépassement de quota potentiellement facturé.
- `DISABLED` : volontairement désactivé.
- `FAILED` : dernier test échoué.

Un écran ou un bouton ne prouve pas qu'une fonctionnalité fonctionne. Une fonctionnalité n'est terminée qu'après test utilisateur, persistance vérifiée, erreurs gérées et preuve conservée.

---

# 1. MISSION ET CHAÎNE COMPLÈTE DE PRODUCTION

NO LIMITS MEDIA NETWORK est un atelier de recherche, d'intelligence éditoriale, de création et de production multimédia. Il doit accompagner un contenu depuis une idée encore vague jusqu'à sa publication manuelle, puis permettre d'en mesurer les résultats et d'améliorer les productions suivantes.

**Chaîne de bout en bout :**

Recherche → veille → tendances → collecte de sources → vérification → analyse des sujets et contenus publics → SEO et mots-clés → audience → idées → stratégie → hooks → scripts → storyboard → shot list → recherche de médias → génération/édition d'images → génération/animation vidéo si un moteur est réellement accessible → voix, musique et effets → transcription → traduction → sous-titres → montage → contrôle qualité → variantes par plateforme et langue → export → publication manuelle → saisie des résultats → analyse → apprentissage.

## 1.1 Domaines éditoriaux à couvrir

- Anime et manga.
- Films, séries, critiques et débriefs.
- Tops, classements, comparaisons et recommandations.
- Humour, sketches, storytelling.
- Mini-séries, web-séries, fiction épisodique.
- Tutoriels, formations et explications.
- Technologie, intelligence artificielle, logiciels et outils.
- Business, entrepreneuriat, freelancing.
- Gagner de l'argent en ligne, plateformes rémunératrices, tests de sites et d'applications.
- Musique, chansons, clips et visualizers.
- Gaming.
- Science, espace, découvertes et vulgarisation.
- Actualités, documentaires et culture générale.
- Culture, sport, lifestyle, voyage, cuisine, éducation et sujets de société.
- Nouvelles niches, sous-niches, pays et audiences ajoutables par l'utilisateur.

Les sources spécialisées doivent être choisies selon le sujet. Exemples de candidats à vérifier : Jikan/AniList pour anime, catalogues de films/séries pour l'audiovisuel, documentation officielle pour les produits et plateformes, sources scientifiques pour les sujets scientifiques.

## 1.2 Types de projets

- `SHORT_VIDEO` : Shorts, Reels, TikTok et vidéos verticales courtes.
- `LONG_VIDEO` : vidéo YouTube ou contenu horizontal.
- `MUSIC_VIDEO` : clip musical ou visualizer.
- `AUDIO` : podcast, narration, extrait audio.
- `IMAGE_CAROUSEL` : carrousel d'images.
- `STATIC_POST` : publication visuelle unique.
- `SERIES` : série de contenus et épisodes liés.
- `CAMPAIGN` : campagne éditoriale regroupant plusieurs contenus.

Un projet source peut produire plusieurs variantes sans perdre son texte, ses médias, ses sources, ses droits, ses versions ou son historique.

---

# 2. ARCHITECTURE TECHNIQUE CIBLE — SANS FIREBASE

## 2.1 Vue générale

```text
Navigateur
  └── React + TypeScript + Vite
        ├── interface et éditeurs
        ├── formulaires et validation
        ├── aperçu média
        └── appels API authentifiés
              |
              v
Cloudflare Worker (API/backend)
  ├── authentification et sessions
  ├── autorisations et validation
  ├── orchestration des modules
  ├── adaptateurs de fournisseurs
  ├── journalisation et limites d'usage
  ├── tâches courtes
  └── accès contrôlé aux services Cloudflare
        |
        ├── Supabase PostgreSQL : données métier et relationnelles
        ├── Supabase Auth + RLS : identités, sessions et isolation
        ├── Supabase Storage privé : médias, pièces jointes et exports
        ├── Queues : tâches asynchrones si activées
        └── Worker Secrets : secrets fournisseurs
              |
              v
Windows Local Worker (facultatif, sécurisé)
  ├── FFmpeg / FFprobe
  ├── Faster-Whisper
  ├── traitements audio/vidéo locaux
  ├── fichiers dans un répertoire autorisé
  └── transfert contrôlé vers Supabase Storage
```

## 2.2 Responsabilités des composants

### Frontend — React + TypeScript + Vite
- Afficher les modules et leurs routes.
- Gérer l'état d'interface, formulaires et éditeurs.
- Valider les champs avant envoi.
- Présenter progression, erreurs, quotas et statuts.
- Ne jamais contenir de secret API.
- Ne jamais être l'autorité finale pour les permissions.

### Cloudflare Workers
- Exposer les routes API.
- Valider les jetons Supabase Auth.
- Appliquer les autorisations côté serveur et préserver les politiques RLS.
- Valider et normaliser les entrées.
- Communiquer avec Supabase via l'identité de l'utilisateur et les politiques RLS, avec Queues et les fournisseurs autorisés. Les opérations privilégiées restent exclusivement côté serveur et sont limitées au besoin.
- Limiter le débit, la taille des requêtes et les coûts.
- Retourner des erreurs structurées.
- Ne pas exécuter de montage long dans une requête HTTP ordinaire.

### Supabase PostgreSQL + Auth
Plateforme de données principale et source de vérité distante. PostgreSQL conserve les documents métier et les relations; Supabase Auth gère les identités et sessions.
- Schéma versionné par migrations SQL reproductibles.
- RLS activé et testé sur chaque table exposée; chaque ligne utilisateur est liée à auth.uid() ou à une appartenance d'espace vérifiée.
- Contraintes, index et transactions adaptés.
- Tests positifs et négatifs avec au moins deux comptes indépendants.
- Sauvegarde, export et restauration documentés.
- Aucune clé privilégiée dans le navigateur.

### Supabase Storage privé
Stockage des fichiers binaires :
- Images sources et générées.
- Vidéos et proxies.
- Audio, musiques et effets.
- Sous-titres.
- Miniatures.
- Fichiers de projets et archives ZIP.
- Exports finaux.
Les objets doivent être privés par défaut. Les politiques Storage doivent vérifier le propriétaire dans le chemin et les autorisations associées. Les liens signés temporaires doivent être utilisés lorsque c'est pertinent. Contrôler taille, type, extension, propriétaire, droits et durée de conservation.

### Cloudflare Queues (si utilisées)
- Traitements longs et différés.
- États `queued`, `running`, `completed`, `failed`, `cancelled`.
- Tentatives limitées et contrôlées.
- Idempotence et déduplication.
- Dead-letter handling si configuré.
- Progression réelle, logs et annulation lorsque techniquement possible.
- Ne pas ajouter cette complexité avant qu'un besoin concret soit démontré.

### Cloudflare Worker Secrets
- Clés API et tokens fournisseurs.
- Secrets de session/signature.
- Secrets strictement côté serveur.
- Aucun secret dans GitHub, les bundles du navigateur, les logs ou les exports.

### Worker Windows local
- Traitement lourd que les limites cloud ou le coût rendent préférable en local.
- Écoute locale uniquement, jamais exposée directement à Internet.
- Appairage sécurisé et révocable.
- Répertoire autorisé explicitement.
- Pas d'exécution de commande arbitraire envoyée par le navigateur.
- Appels FFmpeg via arguments structurés, jamais par concaténation shell non contrôlée.
- Limites CPU, mémoire, durée et taille.
- Journalisation sans secrets.
- Annulation et nettoyage des fichiers temporaires.
- Vérification de santé de FFmpeg/FFprobe/Faster-Whisper avant de déclarer une fonction disponible.

### GitHub
- Source de vérité du code.
- Branches et commits clairs.
- Pas de secrets dans les commits.
- Changements petits, vérifiables et réversibles.
- CI/build/tests avant déploiement.
- Ne pas écraser le dépôt sans audit.

## 2.3 Authentification et sécurité avec Supabase

Supabase Auth est l'autorité d'identité et de session pour NLMN; aucun système de mot de passe ou de session artisanal ne doit être créé en parallèle :
- Inscription, connexion, confirmation e-mail, récupération et déconnexion via les flux Supabase Auth configurés.
- Utiliser les jetons de session Supabase et leur cycle de vie documenté; ne jamais exposer de clé `service_role` dans le navigateur.
- Appliquer RLS sur chaque table accessible via l'API; vérifier l'identité et les droits sur chaque opération.
- Les Workers Cloudflare valident les jetons et les autorisations avant toute action privilégiée; ne pas faire confiance à un identifiant de propriétaire envoyé par le client.
- Protection contre les abus, limites de débit et validation stricte des entrées.
- Les URLs de redirection Auth doivent être explicitement autorisées pour les previews et la production.
- Tests négatifs : accès anonyme, identifiant d'un autre utilisateur, session expirée, rôle insuffisant et accès Storage au dossier d'un autre utilisateur.
- Ne pas créer un second système de sessions ou un stockage local présenté comme authentification.

## 2.4 Supabase PostgreSQL — modèle de données initial à concevoir

Le schéma doit être affiné pendant la phase architecture, puis matérialisé en migrations numérotées. Entités candidates :

1. `users`
2. `user_profiles`
3. `sessions`
4. `workspaces`
5. `workspace_members` (préparer l'évolution multi-utilisateur, même si le MVP est personnel)
6. `projects`
7. `project_languages`
8. `project_platforms`
9. `briefs`
10. `niches`
11. `audiences`
12. `research_queries`
13. `research_sources`
14. `research_items`
15. `trend_signals`
16. `saved_searches`
17. `watchlists`
18. `content_gaps`
19. `ideas`
20. `opportunity_scorecards`
21. `hooks`
22. `concept_variants`
23. `scripts`
24. `script_versions`
25. `script_scenes`
26. `storyboards`
27. `storyboard_scenes`
28. `shot_lists`
29. `production_briefs`
30. `assets`
31. `asset_versions`
32. `asset_rights`
33. `brand_kits`
34. `media_folders`
35. `audio_tracks`
36. `subtitle_files`
37. `subtitle_segments`
38. `render_projects`
39. `timeline_tracks`
40. `timeline_clips`
41. `render_jobs`
42. `repurposing_jobs`
43. `platform_profiles`
44. `publication_packs`
45. `manual_publications`
46. `performance_snapshots`
47. `experiments`
48. `experiment_variants`
49. `campaigns`
50. `campaign_items`
51. `content_relationships`
52. `provider_registry`
53. `provider_models`
54. `provider_capabilities`
55. `provider_credentials_metadata` (métadonnées uniquement, jamais les secrets)
56. `provider_usage_events`
57. `provider_health_checks`
58. `integration_jobs`
59. `local_workers`
60. `local_worker_jobs`
61. `activity_events`
62. `notifications`
63. `user_settings`
64. `system_settings`
65. `schema_migrations`

Pour chaque table : identifiant, propriétaire, dates, contraintes, index, règles de suppression/archivage, relations et stratégie de migration. Les secrets réels sont uniquement dans le gestionnaire de secrets.

---

# 3. RÈGLES TRANSVERSALES POUR TOUS LES MODULES

Chaque page et chaque action doivent respecter le contrat suivant :

1. Route et navigation réelles.
2. Titre, description et objectif explicites.
3. Formulaires avec validation côté client et côté serveur.
4. États de chargement, vide, succès, erreur, désactivé et permission refusée.
5. Sauvegarde et rechargement si la donnée doit persister.
6. Historique/versionnage lorsque le contenu est modifiable.
7. Annulation/reprise pour les opérations longues lorsque possible.
8. Messages d'erreur compréhensibles, identifiant de diagnostic et aucun secret exposé.
9. Données de démonstration clairement marquées, jamais mélangées aux données réelles.
10. Tests unitaires, API, intégration ou parcours utilisateur adaptés.
11. Documentation des limites et prérequis.
12. Accessibilité clavier, libellés, focus et contrastes.
13. Langue et localisation respectées.
14. Droits et provenance des médias conservés.
15. Aucun bouton décoratif : une action non disponible doit expliquer précisément pourquoi.

---

# 4. PLAN DE DÉVELOPPEMENT — PHASE PAR PHASE, MODULE PAR MODULE

Le découpage ci-dessous est l'ordre de construction. Chaque module sera traité séparément, avec ses fichiers, tests et critères d'acceptation. Une phase ne sera pas déclarée terminée avant preuve. On ne saute pas à la phase suivante si le build, la sécurité ou les tests bloquent.

## PHASE 0 — AUDIT, INVENTAIRE ET ARCHITECTURE
**But : comprendre l'existant et établir une base sûre avant de modifier le dépôt.**

### Module 0.1 — Audit GitHub
- Identifier le dépôt exact et sa branche principale.
- Lister fichiers, dossiers, historique et configurations.
- Identifier les éventuels travaux existants à préserver.
- Vérifier droits d'accès sans modifier les ressources.

### Module 0.2 — Audit du projet logiciel
- Détecter framework, langage, bundler et scripts.
- Lire `package.json`, lockfile, TypeScript, Vite et configurations.
- Identifier les dépendances obsolètes, manquantes ou conflictuelles.
- Vérifier build et tests actuels si un projet existe.

### Module 0.3 — Audit Cloudflare
- Vérifier compte, permissions et ressources.
- Distinguer les Workers existants des ressources du nouveau produit.
- Vérifier la disponibilité des fonctions Workers, Queues et Builds selon compte et plan; vérifier le projet Supabase NLMN, Auth, PostgreSQL, Storage, quotas et politiques RLS.
- Ne rien supprimer ou modifier dans les Workers existants.

### Module 0.4 — Architecture applicative
- Définir frontend, API, services, domaines métier et couches d'accès.
- Définir conventions de nommage et contrats API.
- Définir gestion des erreurs, logs, jobs et statuts.
- Définir limites de taille et sécurité.

### Module 0.5 — Architecture des données
- Définir le modèle relationnel Supabase PostgreSQL.
- Définir clés, relations, index et contraintes.
- Définir migrations, seed de test, export et restauration.
- Séparer données structurées PostgreSQL et fichiers binaires Supabase Storage.

### Module 0.6 — Plan de livraison et risques
- Découper les lots.
- Définir critères d'acceptation.
- Identifier dépendances, coûts éventuels et accès manquants.
- Produire le rapport d'audit avant tout changement substantiel.

**Livrables Phase 0 :** rapport d'inventaire, architecture validée, arborescence cible, registre des risques, liste des actions autorisées et bloquées.

## PHASE 1 — FONDATION FRONTEND ET APPLICATION SHELL
**But : construire le vrai cadre de travail et les routes, sans fausse logique métier.**

### Module 1.1 — Design tokens
- Couleurs, typographie, espacements, grilles, rayons, ombres.
- Thèmes sombre et clair si retenus.
- États de focus, erreurs, avertissements et succès.
- Contrastes accessibles.

### Module 1.2 — Shell de l'application
- Barre supérieure.
- Sidebar repliable.
- Zone de travail principale.
- Inspecteur contextuel repliable.
- Barre de tâches/état si utile.

### Module 1.3 — Navigation groupée
- Command Center.
- Discovery Intelligence.
- Viral Lab.
- Script Studio.
- Content Factory.
- Visual Studio.
- Video Studio.
- Audio Studio.
- Repurposing.
- Platform Intelligence.
- Engagement Lab.
- Experiments.
- Performance.
- Library.
- Export Center.
- Integration Hub.
- Settings.

### Module 1.4 — Routage
- Routes distinctes pour chaque page.
- Routes inconnues et erreurs de navigation.
- Liens directs et actualisation de page.
- Protection des routes privées lorsqu'authentification ajoutée.

### Module 1.5 — Composants communs
- Boutons, champs, sélecteurs, modales, onglets.
- Tableaux, filtres, listes et pagination.
- Cartes de données et panneaux d'inspection.
- Editeurs et zones de texte.
- Badges de statut et indicateurs de progression.

### Module 1.6 — Recherche globale et palette de commandes
- Recherche dans les ressources connues.
- Raccourcis clavier.
- Résultats par catégorie.
- Aucune donnée fictive.

### Module 1.7 — Activité et notifications
- Centre d'activité vide au départ.
- Notifications persistantes lorsqu'elles seront reliées aux événements réels.
- Marquer lu/non lu.

### Module 1.8 — Tâches et état système
- Vue des tâches.
- Statuts normalisés.
- Santé des services uniquement après contrôle réel.
- Quotas affichés uniquement à partir de données fiables.

### Module 1.9 — États UX universels
- Chargement.
- Aucune donnée.
- Erreur récupérable.
- Accès refusé.
- Fonction non configurée.
- Quota atteint.
- Indisponibilité fournisseur.

### Module 1.10 — Responsive et accessibilité
- Desktop prioritaire.
- Tablette et mobile adaptatifs.
- Navigation clavier.
- Focus visible et lecteurs d'écran.

### Module 1.11 — Mode performance
- Réduction des animations.
- Désactivation des visualisations coûteuses.
- Lazy loading.
- WebGL facultatif avec fallback statique.

### Module 1.12 — Qualité de l'interface
- Pas d'esthétique jeu vidéo.
- Pas de chiffres décoratifs.
- Pages spécifiques, pas une seule page dupliquée avec un titre différent.
- Captures d'écran et tests de navigation.

**Critères Phase 1 :** toutes les routes attendues s'ouvrent, navigation fonctionnelle, layout professionnel, responsive, états vides réels, build et tests réussis.

## PHASE 2 — BACKEND, SUPABASE, AUTHENTIFICATION ET PERSISTANCE
**But : établir les fondations métier indépendantes de Firebase.**

### Module 2.1 — Worker API
- Structure des routes.
- Middleware d'erreur.
- Validation des entrées.
- Réponses JSON cohérentes.
- Versionnement `/api/v1`.

### Module 2.2 — Base Supabase PostgreSQL
- Création de la base après confirmation du périmètre Cloudflare.
- Migrations versionnées.
- Schéma initial.
- Index, contraintes et clés étrangères.
- Tests de migration.

### Module 2.3 — Authentification
- Inscription/connexion selon périmètre.
- Hashage sûr des mots de passe si mot de passe utilisé.
- Sessions serveur et cookies sûrs.
- Déconnexion et révocation.
- Récupération de compte seulement après conception sûre.

### Module 2.4 — Autorisations
- Propriétaire du projet.
- Vérification de propriété à chaque route.
- Modèle d'espace de travail extensible.
- Tests d'accès interdit.

### Module 2.5 — Profil créateur
- Nom affiché.
- Préférences linguistiques.
- Fuseau horaire.
- Préférences de production.
- Paramètres de marque.

### Module 2.6 — Projets
- CRUD projet.
- Duplication et archivage.
- Statuts et progression.
- Formats, objectifs, langues et plateformes.

### Module 2.7 — Journal d'activité
- Événements métier.
- Horodatage.
- Auteur.
- Cible.
- Résumé non sensible.

### Module 2.8 — Paramètres et sauvegarde
- Paramètres utilisateur.
- Export de données.
- Sauvegarde/restauration documentée.
- Politique de rétention.

### Module 2.9 — Tests de sécurité et persistance
- Deux comptes de test indépendants.
- Isolation des données.
- Tests sans session.
- Tests session expirée.
- Tests IDOR et permissions.
- Création, lecture, modification, suppression/archivage et rechargement des données.

**Critères Phase 2 :** authentification Supabase vérifiée, PostgreSQL persiste réellement, isolation RLS réussie avec deux comptes, migrations reproductibles, aucune dépendance Firebase.

## PHASE 3 — WORKSPACE, PROJETS ET BRIEFS
### Module 3.1 — Dashboard réel
- Projets récents.
- Activité réelle.
- Tâches réelles.
- État des fournisseurs réellement testés.
- Aucune statistique fictive.

### Module 3.2 — Projects
- Liste, recherche, filtres.
- Création, modification, duplication, archivage.
- Statut, type, niche, langue, plateforme.
- Historique.

### Module 3.3 — New Project
- Type de contenu.
- Sujet.
- Objectif.
- Audience.
- Pays et langue.
- Plateformes visées.
- Durée.
- Ressources disponibles.
- Brief initial.

### Module 3.4 — Brief Studio
- Problème ou promesse.
- Public cible.
- Message central.
- Ton.
- Contraintes.
- Sources nécessaires.
- Livrables.

### Module 3.5 — Niche & Domain Engine
- Catégories et sous-catégories.
- Nouvelles niches personnalisées.
- Pays, marchés et audiences.
- Sources spécialisées recommandées.

### Module 3.6 — Project Pipeline
- Étapes configurables.
- Statut par étape.
- Blocages et validation.
- Historique des changements.

## PHASE 4 — DISCOVERY INTELLIGENCE, RECHERCHE ET VÉRIFICATION
### Module 4.1 — Trend Radar
- Requête, période, pays, langue, plateforme, niche.
- Résultats sourcés.
- Dates de publication et collecte distinctes.
- Indice d'intérêt uniquement si une source le fournit.

### Module 4.2 — Topic Explorer
- Exploration d'un sujet.
- Sous-thèmes.
- Questions fréquentes.
- Concepts liés.
- Pistes de recherche.

### Module 4.3 — Source Research
- URL, éditeur, date, langue.
- Extraits et métadonnées.
- Fiabilité et limites.
- Historique de collecte.

### Module 4.4 — Claims & Fact Check
- Extraire les affirmations vérifiables.
- Relier chaque affirmation à des sources.
- Identifier contradictions et informations manquantes.
- Marquer les éléments non vérifiés.

### Module 4.5 — Search Intelligence
- Mots-clés et intentions.
- Questions et sujets associés.
- Sources et méthodologie.
- Ne pas inventer volume ou difficulté SEO.

### Module 4.6 — Content Gaps
- Comparer sujets couverts et besoins non couverts.
- Hypothèses documentées.
- Sources et niveau de confiance.

### Module 4.7 — Competitor / Channel Watchlist
- Données publiques et autorisées.
- Chaînes/créateurs suivis.
- Historique d'observation.
- Aucun contournement d'accès.

### Module 4.8 — Regional Trends
- Tendances par pays/région.
- Langue et fuseau horaire.
- Source et couverture disponibles.

### Module 4.9 — Global Trends
- Comparaison entre marchés.
- Détection de différences locales.
- Limites d'échantillonnage.

### Module 4.10 — Saved Searches & Watchlists
- Requêtes enregistrées.
- Sujets suivis.
- Fréquence de vérification configurable.
- Notifications uniquement sur changements réels.

### Module 4.11 — Research Reports
- Synthèse.
- Sources.
- Incertitudes.
- Export.

### Module 4.12 — Domain Source Adapters
- Adaptateurs spécialisés par domaine.
- Jikan/AniList comme candidats pour anime.
- Catalogues médias pour cinéma/séries.
- Sources officielles et scientifiques selon sujet.
- Activation après vérification.

## PHASE 5 — VIRAL LAB ET STRATÉGIE ÉDITORIALE
### Module 5.1 — Opportunity Generator
- Sujet, objectif, audience, pays, langue, plateforme.
- Type, ton, durée et ressources.
- Plusieurs concepts distincts.

### Module 5.2 — Opportunity Scorecard
- Pertinence audience.
- Preuves d'intérêt.
- Nouveauté.
- Clarté du hook.
- Potentiel narratif.
- Adéquation plateforme.
- Faisabilité.
- Explication et confiance.

### Module 5.3 — Hook Laboratory
- Curiosité, mystère, récit, démonstration, question, surprise, comparaison, découverte, émotion, éducation.
- Analyse clarté, précision, crédibilité, pertinence et originalité.
- Comparaison et versions.

### Module 5.4 — Angle Generator
- Angles éditoriaux alternatifs.
- Point de vue, promesse et preuve.
- Différenciation.

### Module 5.5 — Angle Matrix
- Comparaison angle/audience/format/plateforme.
- Forces, limites et ressources.

### Module 5.6 — Content Multiverse
- Décliner une idée en documentaire, storytelling, tuto, animation, short, long, podcast, article, carrousel.
- Relier chaque dérivé à l'idée source.

### Module 5.7 — Strategy Planner
- Positionnement.
- Objectifs.
- Séries éditoriales.
- Calendrier.
- Cadence réaliste.
- Cohérence entre contenus.

### Module 5.8 — Concept Comparison
- Comparer plusieurs propositions.
- Critères configurables.
- Choix final humain.

Aucun score ne garantit la viralité. Les estimations doivent être expliquées et séparées des résultats réellement mesurés.

## PHASE 6 — SCRIPT STUDIO ET PRÉPRODUCTION
### Module 6.1 — Script Generator
- Brief, audience, plateforme, durée, langue, ton, style et sources.
- Génération structurée si un fournisseur est actif.
- Rédaction manuelle toujours possible.

### Module 6.2 — Story Architect
- Structure narrative.
- Introduction, contexte, problème, développement, preuve, retournement, conclusion et CTA.

### Module 6.3 — Script Editor
- Éditeur riche.
- Sections et scènes.
- Dialogue et voix off distincts.
- Estimation de durée.
- Autosave et sauvegarde.

### Module 6.4 — Retention Map
- Identifier longueurs, répétitions, transitions faibles et payoff absent.
- Estimation qualitative, jamais présentée comme rétention mesurée.

### Module 6.5 — Dialogue Builder
- Personnages.
- Répliques.
- Voix off.
- Indications de jeu.

### Module 6.6 — Claims & Sources Panel
- Affirmations.
- Sources associées.
- Statut de vérification.
- Points à corriger.

### Module 6.7 — Script Versions
- Historique.
- Comparaison.
- Restauration.
- Commentaires.

### Module 6.8 — Script Library
- Modèles.
- Recherche.
- Catégories.
- Import/export.

### Module 6.9 — Production Brief
- Livrables.
- Ressources.
- Durée.
- Équipe/personnes si nécessaire.
- Contraintes techniques.

## PHASE 7 — STORYBOARD, SHOT LIST ET VISUAL STUDIO
### Module 7.1 — Storyboard Studio
- Grille, liste, timeline et inspecteur.
- Ajouter, supprimer, dupliquer, déplacer des scènes.
- Modifier durée, texte, visuel et transition.

### Module 7.2 — Visual Director
- Transformer un script en scènes visuelles.
- Cadrage, mouvement, composition, lumière, palette, décor, objets, durée et continuité.

### Module 7.3 — Shot List
- Numéro de plan.
- Objectif narratif.
- Cadrage.
- Mouvement caméra.
- Durée.
- Son.
- Transition.
- Média nécessaire.

### Module 7.4 — Image Search
- Recherche dans des bibliothèques ouvertes/autorisées.
- Source, auteur, licence et attribution.

### Module 7.5 — AI Image Studio
- Prompt-to-image via fournisseurs réellement configurés.
- Dimensions et ratios.
- Variantes selon quotas.
- État du fournisseur clairement affiché.

### Module 7.6 — Image Editor
- Recadrage, redimensionnement, rotation, annotations et retouches supportées.
- Édition avancée selon outils disponibles.

### Module 7.7 — Image Variations
- Variantes et versions.
- Métadonnées du modèle.
- Origine et parent.

### Module 7.8 — Thumbnail Studio
- Miniatures.
- Texte, composition, contraste et déclinaisons.
- Comparaison sans prétendre connaître les performances avant publication.

### Module 7.9 — Brand Kit
- Logo, couleurs, polices, styles, templates et règles.

### Module 7.10 — Asset Rights & Attribution
- Auteur, source, licence, restrictions, date de collecte, attribution.
- Droit commercial explicitement contrôlé.
- Médias aux droits inconnus bloqués du pack commercial.

### Module 7.11 — Asset Library
- Recherche, dossiers, tags, versions et archivage.

### Module 7.12 — Media Continuity
- Cohérence des personnages, décors, palettes et objets d'une scène à l'autre.

## PHASE 8 — AUDIO STUDIO ET LOCALISATION AUDIO
### Module 8.1 — Audio Import / Recording
- Import et enregistrement.
- Formats et validation.

### Module 8.2 — Speech-to-Text
- Transcription.
- Langue.
- Segments horodatés.
- Confiance si disponible.

### Module 8.3 — Text-to-Speech
- Voix compatibles.
- Prononciation.
- Débit, ton et pauses.
- Licences de voix vérifiées.

### Module 8.4 — Voiceover Studio
- Enregistrement/import.
- Découpage.
- Synchronisation script.

### Module 8.5 — Audio Cleanup
- Réduction bruit si supportée.
- Normalisation.
- Nettoyage et contrôle.

### Module 8.6 — Music & SFX Library
- Musiques et bruitages.
- Recherche.
- Licences et crédits.

### Module 8.7 — Audio Editor / Mixer
- Pistes.
- Volume.
- Fondu.
- Synchronisation.
- Ducking lorsque supporté.

### Module 8.8 — Audio Rights
- Source.
- Auteur.
- Licence.
- Utilisation commerciale.
- Restrictions.

## PHASE 9 — SOUS-TITRES, TRADUCTION ET MULTILINGUE
### Module 9.1 — Subtitle Editor
- Segments.
- Horodatage.
- Correction.
- Découpage.

### Module 9.2 — Translation Engine
- Traduction fidèle.
- Adaptation culturelle distincte.
- Conservation du texte source.

### Module 9.3 — Subtitle Synchronization
- Synchronisation audio/vidéo.
- Contrôle du chevauchement et de la durée.

### Module 9.4 — Export Subtitle Formats
- SRT.
- VTT.
- ASS si supporté.
- Incrustation si le pipeline le permet.

### Module 9.5 — Dubbing / Voice Variants
- Voix et narration par langue.
- Statut de disponibilité par moteur.

### Module 9.6 — RTL & Script Support
- Arabe, ourdou et autres langues RTL.
- Polices, direction, segmentation et ponctuation.

### Module 9.7 — Locale QA
- Vérification des caractères.
- Prononciation.
- Synchronisation.
- Adaptation des expressions et références.

### Module 9.8 — Language Variants Manager
- Langue de l'interface.
- Recherche.
- Script.
- Narration.
- Sous-titres.
- Métadonnées.
- Publication.
- Liens entre version originale et variantes.

Langues cibles extensibles : français, anglais, espagnol, portugais, allemand, italien, arabe, chinois simplifié/traditionnel, japonais, coréen, hindi, swahili, néerlandais, turc, indonésien, vietnamien, thaï, polonais, russe, ukrainien, bengali, ourdou, haoussa, amharique, yoruba, wolof, lingala, pidgin anglais et autres langues ajoutables. Cette liste est une cible de conception, pas la garantie que chaque moteur sait toutes les traiter.

## PHASE 10 — VIDEO STUDIO, MONTAGE ET RENDU
### Module 10.1 — Media Import
- Import des fichiers.
- Validation de type/taille.
- Métadonnées et durée.

### Module 10.2 — Media Bin
- Dossiers.
- Recherche.
- Prévisualisation.
- Tags.

### Module 10.3 — Timeline Model
- Pistes vidéo, audio, texte et effets.
- Clips et timecodes.
- Ordre et synchronisation.

### Module 10.4 — Timeline Editor MVP
- Une piste vidéo et une piste audio au premier jalon.
- Trim, split, déplacement.
- Volume et fondus simples.
- Sous-titres.
- Aperçu proxy.

### Module 10.5 — Advanced Timeline
- Multipiste progressive.
- Transitions et overlays.
- Effets supportés.
- Contrôle des limites matérielles.

### Module 10.6 — Clip Editor
- Découpage.
- Recadrage.
- Ratios.
- Vitesse si supportée.

### Module 10.7 — Titles & Effects
- Titres.
- Textes.
- Effets disponibles.
- Presets versionnés.

### Module 10.8 — Preview & Proxy
- Proxies basse résolution.
- Aperçu sans rendre le master à chaque action.

### Module 10.9 — Render Queue
- Tâches persistées.
- Progression mesurée.
- Annulation/reprise.
- Logs et erreurs.

### Module 10.10 — FFmpeg Pipeline
- FFmpeg/FFprobe local.
- Arguments structurés.
- Profils d'export.
- Contrôle codecs, audio et synchronisation.

### Module 10.11 — Render Validation
- Fichier existe.
- Taille cohérente.
- Durée.
- Flux vidéo/audio.
- Lecture de test.

### Module 10.12 — Export Presets
- Ratios et dimensions.
- Conteneurs et codecs.
- Paramètres versionnés.
- Aucune limite de plateforme non vérifiée.

### Module 10.13 — Project Interchange
- Préparer si possible des projets ouvrables dans Shotcut, Kdenlive ou Blender.
- Ne pas promettre une compatibilité non testée.

### Module 10.14 — PC Resource Guard
- Limites mémoire/CPU.
- Parallélisme prudent.
- Espace disque.
- Nettoyage des temporaires.
- Mode performance.

## PHASE 11 — REPURPOSING ENGINE
### Module 11.1 — Source Import
- Vidéo, audio, URL, article, PDF, document, image et présentation selon capacités.

### Module 11.2 — Content Analysis
- Transcription.
- Chapitres.
- Thèmes.
- Citations.
- Segments.

### Module 11.3 — Clip Finder
- Candidats de segments.
- Horodatages exacts.
- Motif de sélection.
- Prévisualisation obligatoire avant validation.

### Module 11.4 — Long-to-Shorts
- Déclinaisons courtes.
- Cadrage vertical.
- Sous-titres.
- Hook adapté.

### Module 11.5 — Podcast Repurposing
- Extraits.
- Notes.
- Citations.
- Carrousels.

### Module 11.6 — Article-to-Video
- Plan narratif.
- Script.
- Storyboard.

### Module 11.7 — Document-to-Content
- Extraction.
- Résumé fidèle.
- Scripts et posts.

### Module 11.8 — Quote Extractor
- Citations exactes et contexte.
- Pas de fausses citations.

### Module 11.9 — Carousel Generator
- Structure slide par slide.
- Textes et médias.

### Module 11.10 — Video-to-Article
- Transcription.
- Plan.
- Article relu.

### Module 11.11 — Variant Comparison
- Comparaison des formats, scripts et langues.
- Lien vers source d'origine.

## PHASE 12 — PLATFORM INTELLIGENCE ET ENGAGEMENT
### Module 12.1 — Platform Directory
- YouTube, TikTok, Instagram, Facebook, Threads, X, Reddit, Pinterest, LinkedIn, Discord, Telegram, Bluesky, Mastodon, Twitch et réseaux ajoutables.

### Module 12.2 — Platform Profiles
- Ratios.
- Dimensions.
- Durées.
- Formats et codecs.
- Taille.
- Titres, descriptions et miniatures.
- Source officielle et date de vérification.

### Module 12.3 — Format Optimizer
- Recommandation de format selon plateforme et objectif.
- Avertissement si règle non vérifiée.

### Module 12.4 — Title Lab
- Titres et variantes.
- Clarté et pertinence.

### Module 12.5 — Description Builder
- Description et structure.
- Liens et sources.

### Module 12.6 — Hashtag Research
- Hashtags pertinents.
- Pas de listes artificiellement longues.

### Module 12.7 — Keyword Research
- Mots-clés et intentions.
- Source et date si métrique fournie.

### Module 12.8 — Metadata Generator
- Métadonnées propres à chaque réseau.

### Module 12.9 — CTA Generator
- Appels à l'action cohérents.

### Module 12.10 — Question Generator
- Questions contextualisées.

### Module 12.11 — Poll / Quiz Generator
- Sondages et quiz exacts.

### Module 12.12 — Comment Intelligence
- Brouillons de réponses.
- Modération assistée.
- Validation humaine.

### Module 12.13 — Manual Publishing Checklist
- Vérification du compte et format.
- Texte.
- Miniature.
- Sous-titres.
- Droits.
- Sources.
- Publication manuelle.

## PHASE 13 — EXPERIMENTS, PUBLICATION MANUELLE ET PERFORMANCE
### Module 13.1 — Hook A/B Comparison
- Hypothèse et variantes.
- Résultat uniquement après données réelles.

### Module 13.2 — Thumbnail Comparison
- Variantes.
- Journal des tests.

### Module 13.3 — Script Variations
- Versions distinctes.

### Module 13.4 — Format Experiments
- Durée, format, structure et langue.

### Module 13.5 — Experiment History
- Hypothèse, période, audience, métrique, taille d'échantillon, résultat et limites.

### Module 13.6 — Manual Publishing Tracker
- Compte.
- Plateforme.
- Date/heure.
- URL publique.
- Statut.
- Pack associé.

### Module 13.7 — Publication Pack
Chaque pack doit contenir les livrables réels : vidéo/image finale, miniature, titre, description, hashtags, mots-clés, CTA, question, sous-titres, sources, crédits, licences, profil de format et checklist.

### Module 13.8 — Manual Metrics Entry
- Vues, portée, impressions distinctes.
- Likes/réactions.
- Commentaires.
- Partages.
- Sauvegardes.
- Watch time et durée moyenne.
- Rétention si disponible.
- Visites, clics, abonnements et revenus si connus.
- Source de la mesure et période.

### Module 13.9 — Analytics Overview
- Synthèse par période et plateforme.
- Mesures manuelles distinguées des données API.

### Module 13.10 — Retention Analysis
- Métriques réellement fournies seulement.

### Module 13.11 — Engagement Analysis
- Interactions et ratios avec définitions explicites.

### Module 13.12 — Topic / Hook / Format Performance
- Comparaisons avec tailles d'échantillons et limites.

### Module 13.13 — Content Learning
- Leçons documentées.
- Recommandations reliées aux observations.
- Pas de causalité affirmée sans preuve.

## PHASE 14 — CAMPAIGN FACTORY, CONTENT UNIVERSE ET ORCHESTRATION
### Module 14.1 — Campaign Factory
- Objectif.
- Brief.
- Audience.
- Pays/langue.
- Message.
- Recherche.
- Concepts.
- Scripts.
- Storyboards.
- Assets.
- Variantes.
- Packs.
- Publications manuelles.
- Performance.

### Module 14.2 — Campaign Board
- Kanban.
- Calendrier.
- Liste.
- Carte de campagne.

### Module 14.3 — Content Universe
- Graphe de relations entre projets, sources, tendances, idées, scripts, scènes, assets, vidéos, packs et performances.
- Recherche, filtres et vue liste de secours.

### Module 14.4 — AI Orchestrator
- Décomposer une demande en tâches structurées.
- Choisir un fournisseur en fonction de la capacité réelle.
- Contrats d'entrée/sortie.
- Validation de sortie.
- Gestion des erreurs et budgets.
- Approbation humaine avant action externe.

### Module 14.5 — Agent / Workflow Builder
- Chaînes de tâches configurables.
- Dépendances.
- Conditions.
- Reprise et journal.

### Module 14.6 — Human Approval
- Points de validation.
- Historique des décisions.
- Aucune action engageante sans approbation.

## PHASE 15 — LIBRARY, INTEGRATION HUB, SÉCURITÉ ET DÉPLOIEMENT
### Module 15.1 — Library
- Projets.
- Idées.
- Scripts.
- Storyboards.
- Images.
- Vidéos.
- Audio.
- Publication packs.
- Licences et attributions.
- Archives.

### Module 15.2 — Export Center
- Exports.
- Presets.
- Historique.
- Packs ZIP.
- Vérification des fichiers.

### Module 15.3 — Integration Hub
- Fournisseurs IA.
- Recherche.
- Image.
- Vidéo.
- Audio.
- Transcription.
- Traduction.
- Analytics en lecture seule si autorisé.
- MCP Registry.
- Outils locaux.
- Usage et quotas.

### Module 15.4 — Provider Registry
Chaque entrée doit conserver :
- Nom, catégorie et capacité.
- Fournisseur et documentation officielle.
- Type : REST, SDK, MCP, CLI ou local.
- Authentification et scopes.
- Disponibilité pays/âge.
- Gratuité réelle et quotas.
- Licence et usage commercial.
- Limites de débit et taille.
- Formats.
- État.
- Dernier test.
- Dernière vérification.
- Erreurs et alternatives.

Statuts tarifaires : `FREE_LOCAL`, `FREE_NO_KEY`, `FREE_QUOTA`, `TRIAL_ONLY`, `CONDITIONAL`, `PAID`, `UNVERIFIED`, `UNAVAILABLE`.

### Module 15.5 — Provider Router
- Sélection selon tâche et qualité.
- Quotas.
- Coût.
- Région.
- Licence.
- Latence.
- Fallback uniquement si autorisé.
- Jamais de bascule payante silencieuse.

### Module 15.6 — API Usage & Quotas
- Appels.
- Quotas consommés.
- Erreurs.
- Estimation des coûts.
- Alertes de seuil.
- Aucun coût inventé.

### Module 15.7 — Security Center
- Sessions.
- Permissions.
- Secrets.
- Journaux.
- Limitation d'accès.
- État des mises à jour.

### Module 15.8 — Storage Manager
- Supabase PostgreSQL, Auth et Storage.
- Taille et usage.
- Nettoyage contrôlé.
- Rétention.
- Export/restauration.

### Module 15.9 — Local Worker Manager
- Appairage.
- Santé.
- Capacités.
- Files de jobs.
- Journaux.
- Révocation.

### Module 15.10 — Settings
- Profil.
- Langues.
- Préférences IA.
- Paramètres de marque.
- Stockage.
- Confidentialité.
- Accessibilité.
- Raccourcis.
- Export des données.

### Module 15.11 — Cloudflare Deployment
- Build reproductible.
- Variables d'environnement.
- Secrets côté Worker.
- Variables Supabase publiques côté client et secrets limités côté Worker; bindings Queues uniquement si activées.
- Déploiement test avant production.
- URL de production après validation.

### Module 15.12 — Final QA
- Tests fonctionnels.
- Tests API.
- Tests sécurité.
- Tests d'isolation.
- Tests de fichiers et uploads.
- Tests des quotas et erreurs.
- Tests navigateurs et responsive.
- Tests réels du parcours de création et export.
- Rapport des limitations connues.

---

# 5. LANGUES ET LOCALISATION — EXIGENCE TRANSVERSALE

Ne pas limiter le multilingue à la traduction de l'interface. Chaque projet doit pouvoir définir séparément :
- Langue de l'interface.
- Langue de recherche.
- Langue des sources.
- Langue du brief.
- Langue du script.
- Langue de la narration.
- Langue des sous-titres.
- Langue des textes à l'écran.
- Langue des métadonnées.
- Langue de publication.

Conserver le texte source, les traductions et les adaptations culturelles. Ne jamais écraser la version originale. Gérer les langues RTL, polices, caractères, ponctuation, segmentation, prononciation et synchronisation.

---

# 6. POLITIQUE API, MCP, FOURNISSEURS ET GRATUITÉ

## 6.1 Règle fondamentale

Les catalogues de la Bibliothèque sont des inventaires de candidats. Ils ne prouvent pas qu'une API est actuellement gratuite, ouverte au Cameroun, disponible sans carte, compatible avec l'usage commercial ou utilisable sans quota.

Chaque fournisseur doit être vérifié depuis sa documentation officielle au moment de l'activation. Distinguer :
- Gratuit local/open source.
- Gratuit sans clé.
- Offre gratuite avec quota.
- Essai temporaire.
- Conditionnel ou soumis à approbation.
- Payant.
- Non vérifié.
- Indisponible.

## 6.2 Familles de fournisseurs à évaluer

- Modèles de langage et raisonnement.
- Recherche web et actualités.
- Données de tendances et plateformes.
- SEO et mots-clés.
- Recherche et génération d'images.
- Recherche et génération vidéo.
- Audio, TTS, STT et musique.
- Traduction et localisation.
- Montage, rendu et traitement local.
- Stockage, identité et infrastructure.
- Analytique.
- MCP de recherche, développement, fichiers et outils multimédias.

Candidats présents dans les catalogues : Gemini, Groq, Cloudflare Workers AI, Ollama, Tavily, Exa, Firecrawl, GDELT, Openverse, Wikimedia, Jikan, AniList, Whisper/Faster-Whisper, Piper, Kokoro, LibreTranslate, Argos Translate, FFmpeg, OpenCV, ImageMagick, Blender, ComfyUI, YouTube Data API, Bluesky AT Protocol, Mastodon API, Reddit API et autres candidats documentés dans les annexes.

Cette liste n'est pas une déclaration de connexion active. Les conditions d'accès, quotas, licences, régions et usages commerciaux doivent être contrôlés.

## 6.3 Séparation entre MCP de développement et intégrations de l'application

Un MCP connecté à ChatGPT ne devient pas automatiquement une fonctionnalité de l'application déployée. Pour rendre un service disponible dans NO LIMITS MEDIA NETWORK, il faut développer et sécuriser son propre adaptateur backend ou un runtime explicitement conçu à cet effet. Ne jamais exposer un serveur MCP général à des visiteurs anonymes.

---

# 7. MÉDIAS, DROITS ET CONFORMITÉ

Pour chaque média, enregistrer :
- Origine : généré, trouvé, importé ou modifié.
- URL/source.
- Auteur/créateur.
- Licence exacte.
- Attribution obligatoire.
- Usage commercial autorisé ou non.
- Restrictions.
- Date de collecte.
- Fournisseur/modèle si généré.
- Parent et historique de modification.

Un média dont les droits sont inconnus doit être marqué comme tel et ne doit pas passer la validation d'un pack destiné à un usage commercial. Les règles de plateformes doivent être sourcées, datées et révisables.

---

# 8. SÉCURITÉ, CONFIDENTIALITÉ ET FIABILITÉ

- Secrets jamais dans le frontend, GitHub, logs ou exports.
- Vérification d'autorisation côté Worker pour chaque objet.
- Contrôle strict des fichiers entrants.
- Protection contre les téléchargements dangereux, SSRF et accès arbitraire aux chemins.
- Limites de taille, durée, débit et ressources.
- Pas de scraping massif ni contournement anti-bot.
- Respect des conditions API et politiques de conservation.
- Journaux sans secrets et avec rétention contrôlée.
- Sauvegarde et restauration testées.
- Validation humaine avant publication et actions externes.
- Aucun service déclaré actif sans preuve.
- Aucune action destructive sans autorisation explicite.

---

# 9. STRUCTURE DE FICHIERS CIBLE — FICHIER PAR FICHIER

Cette arborescence est la cible logique. Elle ne doit pas être créée aveuglément : la Phase 0 doit d'abord examiner le dépôt réel, adapter les chemins et préserver ce qui existe. Les fichiers sont créés progressivement au moment de leur phase.

```text
NO-LIMITS-MEDIA-NETWORK/
│
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── .gitignore
├── .editorconfig
├── .env.example
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── wrangler.toml
├── eslint.config.js
├── prettier.config.js
│
├── docs/
│   ├── MASTER_SPEC.md
│   ├── ARCHITECTURE.md
│   ├── DATA_MODEL.md
│   ├── API_CONTRACTS.md
│   ├── SECURITY.md
│   ├── PROVIDER_POLICY.md
│   ├── LOCAL_WORKER_PROTOCOL.md
│   ├── TEST_PLAN.md
│   ├── DEPLOYMENT.md
│   ├── OPERATIONS.md
│   └── decisions/
│       ├── ADR-0001-no-firebase.md
│       ├── ADR-0002-supabase-postgresql-auth.md
│       ├── ADR-0003-supabase-private-storage.md
│       ├── ADR-0004-manual-publishing.md
│       └── ADR-0005-local-media-worker.md
│
├── public/
│   ├── favicon.svg
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── vite-env.d.ts
│   │
│   ├── app/
│   │   ├── router.tsx
│   │   ├── routeRegistry.ts
│   │   ├── providers.tsx
│   │   ├── queryClient.ts
│   │   ├── appConfig.ts
│   │   └── errorBoundary.tsx
│   │
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── reset.css
│   │   ├── global.css
│   │   ├── themes.css
│   │   ├── layout.css
│   │   └── accessibility.css
│   │
│   ├── components/
│   │   ├── shell/
│   │   │   ├── AppShell.tsx
│   │   │   ├── TopBar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── SidebarGroup.tsx
│   │   │   ├── WorkspaceHeader.tsx
│   │   │   ├── ContextInspector.tsx
│   │   │   └── StatusBar.tsx
│   │   ├── navigation/
│   │   │   ├── NavigationItem.tsx
│   │   │   ├── Breadcrumbs.tsx
│   │   │   ├── GlobalSearch.tsx
│   │   │   └── CommandPalette.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Dialog.tsx
│   │   │   ├── Tabs.tsx
│   │   │   ├── Table.tsx
│   │   │   ├── DataGrid.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   ├── Dropdown.tsx
│   │   │   ├── Pagination.tsx
│   │   │   ├── Progress.tsx
│   │   │   └── Skeleton.tsx
│   │   ├── feedback/
│   │   │   ├── LoadingState.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ErrorState.tsx
│   │   │   ├── PermissionState.tsx
│   │   │   ├── ProviderState.tsx
│   │   │   └── Toast.tsx
│   │   ├── editors/
│   │   │   ├── RichTextEditor.tsx
│   │   │   ├── ScriptEditor.tsx
│   │   │   ├── SubtitleEditor.tsx
│   │   │   └── Timeline/
│   │   │       ├── Timeline.tsx
│   │   │       ├── TimelineRuler.tsx
│   │   │       ├── TimelineTrack.tsx
│   │   │       ├── TimelineClip.tsx
│   │   │       └── Playhead.tsx
│   │   └── visualization/
│   │       ├── ProductionMap.tsx
│   │       ├── ContentGraph.tsx
│   │       └── PerformanceCharts.tsx
│   │
│   ├── modules/
│   │   ├── dashboard/
│   │   │   ├── pages/DashboardPage.tsx
│   │   │   ├── components/
│   │   │   ├── dashboard.api.ts
│   │   │   ├── dashboard.schema.ts
│   │   │   └── dashboard.types.ts
│   │   ├── projects/
│   │   │   ├── pages/ProjectsPage.tsx
│   │   │   ├── pages/NewProjectPage.tsx
│   │   │   ├── components/
│   │   │   ├── projects.api.ts
│   │   │   ├── projects.schema.ts
│   │   │   └── projects.types.ts
│   │   ├── discovery/
│   │   │   ├── pages/TrendRadarPage.tsx
│   │   │   ├── pages/TopicExplorerPage.tsx
│   │   │   ├── pages/SourceResearchPage.tsx
│   │   │   ├── pages/ContentGapsPage.tsx
│   │   │   ├── pages/CompetitorResearchPage.tsx
│   │   │   ├── components/
│   │   │   ├── discovery.api.ts
│   │   │   ├── discovery.schema.ts
│   │   │   └── discovery.types.ts
│   │   ├── viral-lab/
│   │   │   ├── pages/OpportunityGeneratorPage.tsx
│   │   │   ├── pages/OpportunityScorecardPage.tsx
│   │   │   ├── pages/HookLaboratoryPage.tsx
│   │   │   ├── pages/AngleMatrixPage.tsx
│   │   │   ├── pages/ConceptComparisonPage.tsx
│   │   │   └── viralLab.api.ts
│   │   ├── scripts/
│   │   │   ├── pages/ScriptStudioPage.tsx
│   │   │   ├── pages/ScriptLibraryPage.tsx
│   │   │   ├── components/
│   │   │   ├── scripts.api.ts
│   │   │   ├── scripts.schema.ts
│   │   │   └── scripts.types.ts
│   │   ├── content-factory/
│   │   │   ├── pages/ProductionBriefPage.tsx
│   │   │   ├── pages/ContentMultiversePage.tsx
│   │   │   ├── pages/ContentUniversePage.tsx
│   │   │   ├── pages/CampaignFactoryPage.tsx
│   │   │   └── contentFactory.api.ts
│   │   ├── storyboard/
│   │   │   ├── pages/StoryboardPage.tsx
│   │   │   ├── pages/ShotListPage.tsx
│   │   │   ├── components/
│   │   │   └── storyboard.api.ts
│   │   ├── visual-studio/
│   │   │   ├── pages/VisualStudioPage.tsx
│   │   │   ├── pages/ImageSearchPage.tsx
│   │   │   ├── pages/ImageGenerationPage.tsx
│   │   │   ├── pages/ImageEditorPage.tsx
│   │   │   ├── pages/ThumbnailStudioPage.tsx
│   │   │   ├── pages/BrandKitPage.tsx
│   │   │   └── visualStudio.api.ts
│   │   ├── audio-studio/
│   │   │   ├── pages/AudioStudioPage.tsx
│   │   │   ├── pages/TranscriptionPage.tsx
│   │   │   ├── pages/VoiceoverPage.tsx
│   │   │   ├── pages/MusicLibraryPage.tsx
│   │   │   └── audioStudio.api.ts
│   │   ├── subtitles-localization/
│   │   │   ├── pages/SubtitleEditorPage.tsx
│   │   │   ├── pages/TranslationPage.tsx
│   │   │   ├── pages/LanguageVariantsPage.tsx
│   │   │   └── localization.api.ts
│   │   ├── video-studio/
│   │   │   ├── pages/VideoStudioPage.tsx
│   │   │   ├── pages/RenderQueuePage.tsx
│   │   │   ├── components/
│   │   │   ├── timeline/
│   │   │   ├── videoStudio.api.ts
│   │   │   └── render.schema.ts
│   │   ├── repurposing/
│   │   │   ├── pages/RepurposingPage.tsx
│   │   │   ├── pages/ClipFinderPage.tsx
│   │   │   ├── pages/CarouselGeneratorPage.tsx
│   │   │   └── repurposing.api.ts
│   │   ├── platform-intelligence/
│   │   │   ├── pages/PlatformProfilesPage.tsx
│   │   │   ├── pages/FormatOptimizerPage.tsx
│   │   │   ├── pages/MetadataStudioPage.tsx
│   │   │   └── platform.api.ts
│   │   ├── engagement/
│   │   │   ├── pages/EngagementLabPage.tsx
│   │   │   ├── pages/CommentIntelligencePage.tsx
│   │   │   └── engagement.api.ts
│   │   ├── experiments/
│   │   │   ├── pages/ExperimentsPage.tsx
│   │   │   └── experiments.api.ts
│   │   ├── publishing/
│   │   │   ├── pages/PublicationPacksPage.tsx
│   │   │   ├── pages/ManualPublishingPage.tsx
│   │   │   └── publishing.api.ts
│   │   ├── performance/
│   │   │   ├── pages/PerformancePage.tsx
│   │   │   ├── pages/ManualMetricsPage.tsx
│   │   │   └── performance.api.ts
│   │   ├── library/
│   │   │   ├── pages/MediaLibraryPage.tsx
│   │   │   ├── pages/RightsLibraryPage.tsx
│   │   │   └── library.api.ts
│   │   ├── integrations/
│   │   │   ├── pages/IntegrationHubPage.tsx
│   │   │   ├── pages/ProviderRegistryPage.tsx
│   │   │   ├── pages/UsagePage.tsx
│   │   │   └── integrations.api.ts
│   │   └── settings/
│   │       ├── pages/SettingsPage.tsx
│   │       ├── pages/SecurityPage.tsx
│   │       └── settings.api.ts
│   │
│   ├── services/
│   │   ├── apiClient.ts
│   │   ├── authClient.ts
│   │   ├── uploadClient.ts
│   │   ├── jobClient.ts
│   │   ├── errorMapper.ts
│   │   └── telemetry.ts
│   │
│   ├── hooks/
│   ├── context/
│   ├── types/
│   ├── utils/
│   ├── i18n/
│   │   ├── index.ts
│   │   ├── locales/
│   │   │   ├── fr.json
│   │   │   └── en.json
│   │   └── rtl.ts
│   └── tests/
│       ├── unit/
│       ├── component/
│       └── integration/
│
├── worker/
│   ├── index.ts
│   ├── router.ts
│   ├── env.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── rateLimit.ts
│   │   ├── requestId.ts
│   │   ├── errorHandler.ts
│   │   └── securityHeaders.ts
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── users.routes.ts
│   │   ├── projects.routes.ts
│   │   ├── research.routes.ts
│   │   ├── scripts.routes.ts
│   │   ├── assets.routes.ts
│   │   ├── media.routes.ts
│   │   ├── jobs.routes.ts
│   │   ├── providers.routes.ts
│   │   ├── publishing.routes.ts
│   │   └── analytics.routes.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── session.service.ts
│   │   ├── project.service.ts
│   │   ├── storage.service.ts
│   │   ├── job.service.ts
│   │   ├── providerRouter.service.ts
│   │   ├── auditLog.service.ts
│   │   └── quota.service.ts
│   ├── repositories/
│   │   ├── user.repository.ts
│   │   ├── project.repository.ts
│   │   ├── asset.repository.ts
│   │   └── job.repository.ts
│   ├── providers/
│   │   ├── contracts/
│   │   ├── ai/
│   │   ├── research/
│   │   ├── image/
│   │   ├── video/
│   │   ├── audio/
│   │   ├── translation/
│   │   └── analytics/
│   ├── validators/
│   └── tests/
│
├── database/
│   ├── migrations/
│   │   ├── 0001_initial_schema.sql
│   │   ├── 0002_auth_sessions.sql
│   │   ├── 0003_workspaces_projects.sql
│   │   ├── 0004_research_content.sql
│   │   ├── 0005_assets_rights.sql
│   │   ├── 0006_media_jobs.sql
│   │   ├── 0007_platform_publishing.sql
│   │   ├── 0008_performance_experiments.sql
│   │   └── 0009_provider_registry.sql
│   ├── seeds/
│   │   └── development_only.sql
│   └── tests/
│
├── local-worker/
│   ├── README.md
│   ├── package.json
│   ├── tsconfig.json
│   ├── src/
│   │   ├── index.ts
│   │   ├── server.ts
│   │   ├── pairing.ts
│   │   ├── permissions.ts
│   │   ├── jobRunner.ts
│   │   ├── ffmpeg.ts
│   │   ├── whisper.ts
│   │   ├── filePolicy.ts
│   │   ├── resourceGuard.ts
│   │   └── logging.ts
│   └── tests/
│
├── scripts/
│   ├── dev-check.mjs
│   ├── validate-env.mjs
│   ├── generate-types.mjs
│   └── backup-supabase.mjs
│
├── tests/
│   ├── e2e/
│   ├── api/
│   ├── security/
│   └── fixtures/
│
└── .github/
    └── workflows/
        ├── ci.yml
        └── deploy-cloudflare.yml
```

## 9.1 Convention d'implémentation d'un module

Pour chaque module `X`, créer uniquement les fichiers réellement nécessaires, en respectant un schéma proche de :
- `pages/ModulePage.tsx` : écran.
- `components/` : composants propres au module.
- `module.api.ts` : appels API frontend.
- `module.schema.ts` : validation et schémas.
- `module.types.ts` : types.
- `worker/routes/module.routes.ts` : routes backend.
- `worker/services/module.service.ts` : logique métier.
- `worker/repositories/module.repository.ts` : accès Supabase PostgreSQL/Storage, soumis à l'identité et aux politiques d'accès.
- `tests/unit/`, `tests/api/`, `tests/e2e/` : tests appropriés.
- `database/migrations/NNNN_module.sql` : changement de schéma, si nécessaire.
- `docs/modules/module.md` : comportement, limites, statut et tests.

Ne pas créer des fichiers vides uniquement pour donner l'impression que le projet est avancé. Ne pas créer toute l'arborescence d'un coup si cela empêche de valider les phases.

---

# 10. TESTS COMME UN VÉRITABLE UTILISATEUR

## 10.1 Tests de navigation
- Ouvrir chaque route.
- Utiliser sidebar, topbar, recherche et liens.
- Actualiser une route profonde.
- Tester navigation arrière/avant.
- Tester page inexistante.

## 10.2 Tests de compte et sécurité
- Créer deux comptes de test indépendants.
- Connexion/déconnexion.
- Session expirée.
- Accès sans session.
- Tentative d'accès aux projets d'un autre compte.
- Révocation de session.
- Règles d'autorisation sur chaque API.

## 10.3 Tests du flux éditorial
- Créer un projet.
- Remplir un brief.
- Sauvegarder une idée.
- Créer un hook.
- Rédiger et versionner un script.
- Créer un storyboard.
- Ajouter un asset et ses droits.
- Préparer un pack de publication.
- Recharger l'application et vérifier la persistance.

## 10.4 Tests média
- Importer un fichier test.
- Vérifier métadonnées et droits.
- Transcrire un petit audio si le moteur est configuré.
- Générer un sous-titre et le corriger.
- Créer un petit projet vidéo.
- Rendre un extrait court sur le Worker local si celui-ci est appairé.
- Vérifier lecture, durée, pistes et synchronisation.

## 10.5 Tests de publication et performance
- Créer un pack.
- Télécharger ses fichiers.
- Vérifier sources, licences et sous-titres.
- Enregistrer une publication manuelle.
- Entrer des métriques test clairement marquées.
- Vérifier que les analytics distinguent saisie manuelle et source API.

## 10.6 Outils de test
- Tests unitaires et API automatisés.
- Tests navigateur E2E avec un outil réellement disponible (par exemple Playwright/Testifly si configuré et accessible).
- Contrôle manuel dans un navigateur sur URL de préproduction.
- Captures et journaux horodatés.
- Ne déclarer « réussi » qu'après observation du résultat.

---

# 11. DÉPLOIEMENT ET EXPLOITATION

1. Développement local ou environnement de prévisualisation.
2. Lint, typecheck, tests unitaires et build.
3. Migrations Supabase sur le projet/environnement de test approuvé.
4. Tests API et navigateur.
5. Vérification des secrets et bindings.
6. Déploiement Cloudflare de préproduction.
7. Tests réalistes sur l'URL de préproduction.
8. Correction et nouvelle validation.
9. Déploiement de production seulement après autorisation.
10. Contrôle de santé, logs et procédure de retour arrière.

Aucun déploiement ne doit être annoncé comme réussi sans URL accessible et tests réels. Le déploiement de production et toute dépense nécessitent confirmation.

---

# 12. CRITÈRES DE FIN POUR CHAQUE PHASE

À la fin de chaque phase, le rapport doit contenir :

1. Phase et modules concernés.
2. Fichiers créés.
3. Fichiers modifiés.
4. Fichiers supprimés (normalement aucun sans autorisation).
5. Dépendances ajoutées et raison.
6. Routes/pages disponibles.
7. Tables et migrations Supabase.
8. Bindings Cloudflare configurés.
9. Secrets requis (noms seulement, jamais valeurs).
10. Tests exécutés et résultats réels.
11. Captures/URL de preview lorsque disponibles.
12. Limitations connues.
13. Fournisseurs configurés, non configurés ou non testés.
14. Coût éventuel et quota.
15. Phase suivante exacte.

**Définition de terminé :** parcours fonctionnel testé, persistance vérifiée, erreurs gérées, sécurité testée, aucun résultat fictif, documentation mise à jour et preuves conservées.

---

# 13. ORDRE STRICT DE CONSTRUCTION

- Lot 0 : audit et architecture.
- Lot 1 : application shell et routes.
- Lot 2 : backend, Supabase, authentification et sécurité.
- Lot 3 : projets, briefs et pipeline.
- Lot 4 : recherche et sources.
- Lot 5 : Viral Lab et stratégie.
- Lot 6 : scripts et préproduction.
- Lot 7 : storyboard et visuels.
- Lot 8 : audio.
- Lot 9 : sous-titres et localisation.
- Lot 10 : Worker local et montage vidéo MVP.
- Lot 11 : repurposing.
- Lot 12 : profils plateformes et engagement.
- Lot 13 : publication manuelle, expériences et performance.
- Lot 14 : campagnes, univers de contenu et orchestration.
- Lot 15 : bibliothèque, intégrations, sécurité finale et déploiement.

Le projet doit avancer module par module. Après chaque phase, arrêter et présenter les preuves avant d'entreprendre la suivante.

---

# 14. HISTORIQUE DES DÉCISIONS ET RÉSOLUTION DES CONTRADICTIONS

Les documents sources plus anciens mentionnent parfois Firebase, Supabase comme base de contrôle, Kilo, Postiz, publication automatique ou d'autres architectures. Ces éléments sont conservés en annexe comme historique documentaire, mais ne doivent pas annuler les décisions actuelles.

**Décisions actuelles prioritaires :**
- Aucun Firebase.
- Supabase PostgreSQL/Auth/Storage comme plateforme de données principale de NLMN.
- Cloudflare Workers + Static Assets pour l'hébergement et l'orchestration.
- Le projet Supabase NO LIMIT NETWORK est approuvé; l'ancien nom NEXA était erroné.
- Aucun autre projet Supabase ni Worker Cloudflare préexistant ne doit être modifié sans autorisation.
- Aucun Kilo/Codex.
- Publication manuelle au départ.
- Construction par modules, phases et tests.
- Pas de fausses fonctionnalités ni de fournisseurs prétendument actifs.
Si un détail d'une annexe contredit ces décisions, appliquer cette section et la section 0.

---

# 15. SOURCES DOCUMENTAIRES INCORPORÉES

Les annexes ci-dessous sont les contenus récupérés depuis la Bibliothèque ChatGPT pour cette consolidation. Elles sont incluses pour préserver le contexte détaillé et les listes de fournisseurs. Les décisions actuelles de ce document maître priment sur les formulations anciennes contradictoires.


## 15.1 Inventaire des fichiers sources consultés

- **NO_LIMITS_MEDIA_NETWORK_CAHIER_OPERATIONNEL_ACTUEL.md** — 33,764 caractères récupérés.
- **NO_LIMITS_MEDIA_NETWORK_MASTER_BUILD_SPEC_v2.md** — 51,281 caractères récupérés.
- **NO_LIMITS_MEDIA_NETWORK_MASTER_PRODUCT_SPEC_v3.md** — 60,822 caractères récupérés.
- **NO_LIMITS_MEDIA_NETWORK_V4_COMPLETE_FUNCTIONAL_BLUEPRINT.md** — 99,647 caractères récupérés.
- **NO_LIMITS_MEDIA_NETWORK_FREE_API_MCP_CATALOG.md** — 63,919 caractères récupérés.
- **NO_LIMITS_MEDIA_NETWORK_MEDIA_API_MCP_CATALOG_V1.md** — 28,840 caractères récupérés.
- **NO_LIMITS_MEDIA_NETWORK_API_MCP_REGISTER_2026-11-29.csv** — 17,472 caractères récupérés.
- **NO_LIMITS_MEDIA_NETWORK_VISION_COMPLETE_A_Z.docx** — 45,840 caractères récupérés.
- **NO_LIMITS_MEDIA_NETWORK_MASTER_INTEGRAL_A_Z.docx** — 683,211 caractères récupérés.

---


---

# AMENDEMENT D'ARCHITECTURE — 30 NOVEMBRE 2026

Cette décision postérieure complète et remplace les formulations D1/R2 et « Supabase NEXA distinct » de la portion historique conservée ci-dessus, uniquement pour la plateforme de données, l'identité et le stockage de NLMN.

- Le propriétaire a clarifié que le projet Supabase nommé **NO LIMIT NETWORK** (`lhucctcndriwonpxewqa`, région `eu-west-1`) est bien destiné à NLMN; la mention historique NEXA était une erreur de dénomination.
- Supabase PostgreSQL devient la source de vérité pour les données relationnelles et les documents persistants.
- Supabase Auth gère les identités et sessions; Supabase Storage conserve les médias dans des buckets privés.
- Cloudflare Workers + Static Assets restent la couche d'hébergement, d'API et d'orchestration serveur.
- Le navigateur reste un cache et une file d'attente hors ligne; il ne remplace pas le backend distant.
- Cloudflare D1/R2 ne doivent pas être déployés comme seconde source de vérité pour les mêmes données. Un usage futur distinct exige une ADR qui définit propriété, synchronisation, coûts, rétention et tests.
- Les anciens médias locaux ne sont migrés qu'après validation explicite; la migration doit être idempotente et ne retirer la copie locale qu'après confirmation distante.

Référence normative : [ADR-0001 — Supabase comme plateforme de données principale](ADR-0001-SUPABASE-PRIMARY-DATA-PLATFORM.md). En cas de conflit, cette ADR et l'amendement du Master v3 prévalent sur les passages historiques D1/R2 du présent extrait. Les autres règles du blueprint restent applicables.
