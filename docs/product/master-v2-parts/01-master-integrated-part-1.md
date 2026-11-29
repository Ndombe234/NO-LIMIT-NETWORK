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
5. **Stack cible retenue après suppression de Firebase :**
   - Frontend : React + TypeScript + Vite.
   - Hébergement et backend HTTP : Cloudflare Workers + Static Assets.
   - Base relationnelle principale : Cloudflare D1 (SQLite).
   - Stockage des médias et exports : Cloudflare R2.
   - Traitements différés : Cloudflare Queues si le besoin et les quotas le justifient.
   - Secrets : Cloudflare Worker Secrets / variables sécurisées, jamais dans le navigateur ni dans Git.
   - Code source : GitHub.
   - Traitements multimédias lourds : Worker Windows local, restreint au poste local, avec FFmpeg/FFprobe et Faster-Whisper si installés et vérifiés.
6. Supabase NEXA est un projet distinct. Il ne devient pas la base métier de NO LIMITS MEDIA NETWORK et ne doit pas être modifié.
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
        ├── D1 : données métier et relationnelles
        ├── R2 : médias, pièces jointes et exports
        ├── Queues : tâches asynchrones si activées
        └── Worker Secrets : secrets fournisseurs
              |
              v
Windows Local Worker (facultatif, sécurisé)
  ├── FFmpeg / FFprobe
  ├── Faster-Whisper
  ├── traitements audio/vidéo locaux
  ├── fichiers dans un répertoire autorisé
  └── transfert contrôlé vers R2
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
- Authentifier les sessions.
- Appliquer les autorisations côté serveur.
- Valider et normaliser les entrées.
- Communiquer avec D1, R2, Queues et fournisseurs autorisés.
- Limiter le débit, la taille des requêtes et les coûts.
- Retourner des erreurs structurées.
- Ne pas exécuter de montage long dans une requête HTTP ordinaire.

### Cloudflare D1
Base relationnelle principale. Elle conserve les données métier structurées : utilisateurs, sessions, espaces, projets, briefs, idées, scripts, scènes, ressources, campagnes, publications manuelles, mesures, tâches, fournisseurs, paramètres et historiques.
- Schéma versionné par migrations SQL.
- Clés étrangères et index.
- Contraintes et transactions adaptées.
- Tests de migrations.
- Stratégie d'export/sauvegarde documentée.
- Pas de secrets API.
- Ne pas stocker les gros binaires média dans D1.

### Cloudflare R2
Stockage des fichiers binaires :
- Images sources et générées.
- Vidéos et proxies.
- Audio, musiques et effets.
- Sous-titres.
- Miniatures.
- Fichiers de projets et archives ZIP.
- Exports finaux.
Les objets doivent être privés par défaut. Les liens temporaires/signés doivent être utilisés lorsque c'est pertinent. Contrôler taille, type, extension, propriétaire, droits et durée de conservation.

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

## 2.3 Authentification et sécurité de zéro

L'authentification doit être conçue et implémentée côté serveur, sans Firebase :
- Inscription/connexion si nécessaire au périmètre de l'application.
- Hashage de mots de passe avec algorithme moderne et paramètres sûrs, jamais stockage en clair.
- Sessions aléatoires, cookies `HttpOnly`, `Secure` en production, `SameSite` approprié.
- Rotation et révocation de session.
- Protection CSRF selon le modèle retenu.
- Limitation des tentatives et mécanisme anti-abus.
- Réinitialisation sécurisée du mot de passe seulement après conception du flux de récupération.
- Permissions vérifiées à chaque route API.
- Tests négatifs : accès anonyme, identifiant d'un autre utilisateur, session expirée, rôle insuffisant.
- Ne pas créer de système d'authentification artisanal fragile sous prétexte de « construire de zéro » : utiliser des primitives cryptographiques éprouvées et des bibliothèques maintenues après vérification.

## 2.4 D1 — modèle de données initial à concevoir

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
- Vérifier la disponibilité des fonctions Workers, D1, R2, Queues et Builds selon compte et plan.
- Ne rien supprimer ou modifier dans les Workers existants.

### Module 0.4 — Architecture applicative
- Définir frontend, API, services, domaines métier et couches d'accès.
- Définir conventions de nommage et contrats API.
- Définir gestion des erreurs, logs, jobs et statuts.
- Définir limites de taille et sécurité.

### Module 0.5 — Architecture des données
- Définir le modèle relationnel D1.
- Définir clés, relations, index et contraintes.
- Définir migrations, seed de test, export et restauration.
- Séparer données structurées et fichiers binaires R2.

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

## PHASE 2 — BACKEND, D1, AUTHENTIFICATION ET PERSISTANCE
**But : établir les fondations métier indépendantes de Firebase.**

### Module 2.1 — Worker API
- Structure des routes.
- Middleware d'erreur.
- Validation des entrées.
- Réponses JSON cohérentes.
- Versionnement `/api/v1`.

### Module 2.2 — Base D1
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

**Critères Phase 2 :** authentification vérifiée, D1 persiste réellement, isolation réussie, migrations reproductibles, aucune dépendance Firebase.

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
- D1 et R2.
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
- Bindings D1/R2/Queues selon modules activés.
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

## 4 BIS — INTÉGRATION CANONIQUE DE L’EXTENSION VIRAL CONTENT & AUDIENCE GROWTH (M26–M38)

**Version d’intégration :** 2.0 — 30 novembre 2026  
**Statut :** extension fonctionnelle approuvée sur le plan conceptuel et intégrée à la spécification ; aucune fonctionnalité logicielle n’est déclarée développée, testée ou active par cette intégration documentaire.

### 4 BIS.1 — Règle de portée et de nomenclature

Les systèmes M26 à M38 sont des capacités transversales qui enrichissent les phases et modules déjà définis dans ce document. Ils ne créent pas 13 applications indépendantes et ne doivent pas automatiquement devenir 13 entrées de navigation. Leur identifiant M26–M38 sert à tracer les exigences, les données, les agents, les workflows, les tests et les preuves.

**Résolution de nomenclature :** l’extension source mentionne des rattachements à « 25 modules » et utilise des libellés parents abrégés tels que M03, M04, M09, M24. Ces libellés sont conservés dans l’annexe source pour traçabilité historique ; ils ne remplacent pas la nomenclature canonique détaillée du présent document (phases 0 à 15 et modules numérotés par phase). Pour toute implémentation, planification ou test, les références faisant autorité sont les modules précis de la table de correspondance ci-dessous.

### 4 BIS.2 — Correspondance M26–M38 vers les modules canoniques

| Système transversal | Modules canoniques principaux | Résultat intégré |
|---|---|---|
| M26 — Audience Intelligence Engine | 3.5 Niche & Domain Engine ; 4.2 Topic Explorer ; 4.3 Source Research ; 4.7 Competitor / Channel Watchlist ; 4.8 Regional Trends ; 4.9 Global Trends ; 4.11 Research Reports | Profils d’audience éditoriaux, questions récurrentes, segments, hypothèses sourcées et comparaison des contextes. |
| M27 — Viral Content Engine | 4.1 Trend Radar ; 4.5 Search Intelligence ; 4.6 Content Gaps ; 5.1 Opportunity Generator ; 5.2 Opportunity Scorecard ; 5.3 Hook Laboratory ; 5.4 Angle Generator ; 5.5 Angle Matrix ; 5.6 Content Multiverse ; 5.8 Concept Comparison | Détection d’opportunités et conception de concepts/hooks différenciés avec critères, sources, confiance et limites explicites. |
| M28 — Retention Engineering | 6.2 Story Architect ; 6.4 Retention Map ; 10.3 Timeline Model ; 10.6 Clip Editor ; 13.10 Retention Analysis | Structure narrative, points de tension, rythme et analyse des résultats de rétention réellement disponibles. |
| M29 — Scene Intelligence Engine | 6.2 Story Architect ; 7.1 Storyboard Studio ; 7.2 Visual Director ; 7.3 Shot List ; 10.3 Timeline Model ; 10.6 Clip Editor | Découpage en scènes/plans reliés au script, aux assets, aux timecodes et aux décisions de montage. |
| M30 — Animation & Motion Studio | 7.5 AI Image Studio ; 7.6 Image Editor ; 7.7 Image Variations ; 10.7 Titles & Effects ; 10.10 FFmpeg Pipeline ; 10.11 Render Validation ; 8.7 Audio Editor / Mixer | Animation, mouvement, effets et rendu réel, conditionnés par les outils, droits, quotas et capacités matérielles vérifiés. |
| M31 — Thumbnail & Content Packaging Studio | 7.8 Thumbnail Studio ; 7.9 Brand Kit ; 7.10 Asset Rights & Attribution ; 12.3 Format Optimizer ; 12.4 Title Lab ; 12.5 Description Builder ; 12.8 Metadata Generator ; 12.9 CTA Generator | Miniatures, titres, descriptions et métadonnées cohérents avec le contenu réel et les règles des plateformes. |
| M32 — Content Series Universe | 14.3 Content Universe ; 14.1 Campaign Factory ; 14.2 Campaign Board ; 6.7 Script Versions ; 6.8 Script Library ; 7.9 Brand Kit | Bible de série, épisodes, continuité, personnages/éléments récurrents, calendrier et versions persistantes. |
| M33 — Audience Growth Engine | 3.5 Niche & Domain Engine ; 4.7 Competitor / Channel Watchlist ; 13.9 Analytics Overview ; 13.11 Engagement Analysis ; 13.12 Topic / Hook / Format Performance ; 14.1 Campaign Factory | Stratégie de croissance reliée aux objectifs éditoriaux et aux données observées, sans promesse de résultats. |
| M34 — Creative Experimentation Engine | 13.1 Hook A/B Comparison ; 13.2 Thumbnail Comparison ; 13.3 Script Variations ; 13.4 Format Experiments ; 13.5 Experiment History ; 13.8 Manual Metrics Entry | Hypothèses, variantes, protocole de comparaison et résultats traçables ; pas de conclusion sans échantillon suffisant. |
| M35 — Content Learning Intelligence | 13.9 Analytics Overview ; 13.10 Retention Analysis ; 13.11 Engagement Analysis ; 13.12 Topic / Hook / Format Performance ; 13.13 Content Learning ; 14.4 AI Orchestrator | Capitalisation sur les résultats réels et recommandations reliées à leurs preuves, périodes et limites. |
| M36 — Localization & Cultural Adaptation | 9.2 Translation Engine ; 9.3 Subtitle Synchronization ; 9.5 Dubbing / Voice Variants ; 9.6 RTL & Script Support ; 9.7 Locale QA ; 9.8 Language Variants Manager ; 8.3 Text-to-Speech ; 8.8 Audio Rights | Adaptation linguistique et culturelle, variantes, doublage et sous-titres avec validation humaine et conservation de l’original. |
| M37 — Creative Asset Intelligence | 7.10 Asset Rights & Attribution ; 7.11 Asset Library ; 7.12 Media Continuity ; 10.2 Media Bin ; 15.1 Library ; 15.2 Export Center ; 15.8 Storage Manager | Provenance, droits, attribution, versions, usages, continuité et emplacement de stockage des assets. |
| M38 — Distribution Intelligence Engine | 12.1 Platform Directory ; 12.2 Platform Profiles ; 12.3 Format Optimizer ; 12.4–12.11 outils de packaging ; 12.13 Manual Publishing Checklist ; 13.6 Manual Publishing Tracker ; 13.7 Publication Pack ; 13.8 Manual Metrics Entry ; 15.2 Export Center | Préparation de packs adaptés par plateforme, suivi de publication manuelle et retour de métriques identifiées par source. |

### 4 BIS.3 — Règles d’intégration obligatoires

1. Les systèmes M26–M38 réutilisent les modules canoniques ; toute nouvelle sous-fonction doit être justifiée par une lacune réelle et ne pas dupliquer une fonction existante.
2. Les résultats d’audience, tendances, performances et recommandations doivent conserver source, date/période, méthode, filtres, échantillon, provenance et niveau de confiance lorsqu’ils sont disponibles.
3. Les scores de potentiel viral sont des heuristiques explicables, jamais des prédictions garanties ni des promesses de vues, revenus ou abonnés.
4. Les données manuelles, importées et API restent distinctes. Une donnée absente ne devient jamais zéro et une hypothèse ne devient jamais un fait.
5. Toute analyse de commentaires ou d’audience respecte les permissions de source, la minimisation des données et l’interdiction d’inférer des attributs sensibles.
6. Toute création, adaptation, génération, animation ou distribution respecte les droits des médias, voix, musiques, images, vidéos, marques et personnes.
7. La publication sociale demeure manuelle en V1. M38 prépare, contrôle et suit des packs ; il ne publie pas automatiquement.
8. Les rendus lourds passent par le Worker Windows local ou une architecture asynchrone validée ; ils ne bloquent pas une requête HTTP courte.
9. Les intégrations listées dans l’extension restent candidates jusqu’à vérification de leur documentation officielle, disponibilité depuis le Cameroun, inscription, quota, prix, licence, droits commerciaux et test réel.
10. Les contraintes non négociables de la section 0 et du protocole d’exécution priment sur toute formulation historique des annexes.

### 4 BIS.4 — Workflows transversaux ajoutés

- **WF-V01 — Idée vers vidéo courte :** brief → recherche datée → audience → opportunités → concept → hook → script → storyboard/scènes → assets → montage → sous-titres → QA → packaging → pack manuel → publication manuelle → saisie des résultats.
- **WF-V02 — Vidéo longue vers plusieurs contenus :** import autorisé → transcription → segmentation/timecodes → sélection humaine → variantes de scripts → recadrage/montage → sous-titres → QA → packs manuels.
- **WF-V03 — Série vidéo :** univers → bible → piliers → arcs → épisodes → continuité → production → calendrier → analyse des épisodes.
- **WF-V04 — Clip musical / visualizer :** audio autorisé → structure musicale → direction visuelle → scènes/animation → montage synchronisé → droits → rendu → packaging.
- **WF-V05 — Expérimentation créative :** hypothèse → variantes contrôlées → publication manuelle → collecte de données → comparaison prudente → décision documentée.
- **WF-V06 — Apprentissage continu :** résultats réels → validation/provenance → analyse → enseignements → recommandations → validation humaine → nouveau brief.

### 4 BIS.5 — Registre documentaire initial de l’extension

Les 17 exigences de niveau supérieur de l’extension sont conservées sous leurs identifiants stables `REQ-EXT-001` à `REQ-EXT-017`. Elles restent `À FAIRE` pour la réalisation logicielle. Leur présence dans ce document prouve uniquement leur spécification et leur traçabilité, pas leur implémentation.

| ID | Exigence | Critère de clôture | Statut documentaire / logiciel |
|---|---|---|---|
| REQ-EXT-001 | Intelligence d’audience M26 | Sources, période, méthode, limites et analyses reproductibles | Spécifiée / À FAIRE |
| REQ-EXT-002 | Moteur d’opportunités M27 | Concepts différenciés et score explicable, jamais garantie | Spécifiée / À FAIRE |
| REQ-EXT-003 | Analyse de rétention M28 | Recommandations liées à passages/timecodes | Spécifiée / À FAIRE |
| REQ-EXT-004 | Intelligence des scènes M29 | Scènes éditables liées au script et aux ressources | Spécifiée / À FAIRE |
| REQ-EXT-005 | Animation/motion M30 | Rendu réel validé sur outils, matériel et licences | Spécifiée / À FAIRE |
| REQ-EXT-006 | Packaging M31 | Miniatures et métadonnées exportables et conformes | Spécifiée / À FAIRE |
| REQ-EXT-007 | Univers de séries M32 | Bible, épisodes, continuité et versions persistants | Spécifiée / À FAIRE |
| REQ-EXT-008 | Croissance M33 | Plan relié à des objectifs et données réelles | Spécifiée / À FAIRE |
| REQ-EXT-009 | Expérimentation M34 | Hypothèses, variantes et résultats traçables | Spécifiée / À FAIRE |
| REQ-EXT-010 | Apprentissage M35 | Enseignements reliés à des données vérifiées | Spécifiée / À FAIRE |
| REQ-EXT-011 | Localisation M36 | Adaptation validée et sous-titres synchronisés | Spécifiée / À FAIRE |
| REQ-EXT-012 | Gestion intelligente des assets M37 | Provenance, droits, versions et usages conservés | Spécifiée / À FAIRE |
| REQ-EXT-013 | Distribution M38 | Packs par plateforme prêts à publier manuellement | Spécifiée / À FAIRE |
| REQ-EXT-014 | Intégration aux modules canoniques | Dépendances approuvées et absence de duplication inutile | Spécifiée / À FAIRE |
| REQ-EXT-015 | Préservation de l’architecture et de la sécurité | Pas de Firebase, pas d’auto-publication V1, pas de NEXA/Workers étrangers | Spécifiée / À FAIRE |
| REQ-EXT-016 | Intégrité des données et des droits | Provenance, licences, secrets et permissions contrôlés | Spécifiée / À FAIRE |
| REQ-EXT-017 | Boucle de mesure et d’apprentissage | Données API/manuelles distinguées et comparaisons valides | Spécifiée / À FAIRE |

### 4 BIS.6 — Maturité, ordre de construction et critères de validation

Les niveaux de maturité M26–M38 sont : `L0 Spécifié`, `L1 Conçu`, `L2 Implémenté`, `L3 Testé`, `L4 Intégré`, `L5 Opérationnel`. Aucun système ne monte de niveau automatiquement. L’ordre de construction recommandé est : fondations et données ; M26/M27 ; M28/M29 ; M31/M36 ; M37 ; M30 après audit matériel/outils ; M32/M33 ; M34/M35 ; M38. Cet ordre reste soumis aux dépendances et validations des phases du document maître.

Les critères transversaux comprennent : persistance et réouverture des projets ; sources datées ; scores explicables ; timecodes reliés ; scènes éditables ; fichiers réellement lisibles ; audio, ratio, durée et sous-titres vérifiés ; packaging fidèle au contenu ; variantes linguistiques contrôlées ; packs téléchargeables sans publication ; métriques identifiées par source ; tests d’erreur, reprise, annulation, permissions et non-régression ; absence de secrets exposés.

### 4 BIS.7 — État réel après intégration documentaire

- Document maître intégré créé en nouvelle version ; les sources originales restent inchangées.
- Extension conceptuelle M26–M38 approuvée et rattachée aux modules canoniques.
- 17 exigences de niveau supérieur enregistrées ; 0 fonctionnalité logicielle de l’extension déclarée implémentée ou testée par cette opération.
- Aucun code applicatif, schéma D1, connecteur, rendu, déploiement ou ressource Cloudflare n’est modifié par cette intégration documentaire.
- La suite doit traiter les exigences atomiques conformément au protocole, avec fichiers, critères d’acceptation, tests et preuves.

### 4 BIS.8 — Conservation de la source complémentaire

Le texte intégral de `NO_LIMITS_MEDIA_NETWORK_VIRAL_CONTENT_EXTENSION_M26-M38_v1.md` est reproduit dans l’annexe documentaire complémentaire à la fin du présent document. La présente section constitue la correspondance canonique avec la structure détaillée du document maître et prévaut sur les anciens libellés parents abrégés de la source.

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
│       ├── ADR-0002-cloudflare-d1.md
│       ├── ADR-0003-r2-media-storage.md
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
│   └── backup-d1.mjs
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
- `worker/repositories/module.repository.ts` : accès D1/R2.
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
3. Migrations D1 sur environnement de test.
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
7. Tables et migrations D1.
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
- Lot 2 : backend, D1, authentification et sécurité.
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
- Cloudflare D1 comme base principale.
- Cloudflare R2 pour les fichiers médias.
- Cloudflare Workers pour le backend.
- Supabase NEXA reste séparé et intact.
- Aucun Kilo/Codex.
- Publication manuelle au départ.
- Aucun changement des Workers Cloudflare existants sans autorisation.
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

# ANNEXES — CONTENUS SOURCES CONSERVÉS


# ANNEXE — NO_LIMITS_MEDIA_NETWORK_CAHIER_OPERATIONNEL_ACTUEL.md

# NO LIMITS MEDIA NETWORK — Cahier des exigences opérationnelles

**Version :** 1.2  
**Date :** 28 novembre 2026  
**Périmètre :** organisation et automatisation de la production de contenu dès maintenant, sur le PC Windows existant.  

> **Important — périmètre de ce document**  
> Ce cahier des charges ne décrit PAS la création du futur site web NO LIMITS MEDIA NETWORK, ni un SaaS à construire dans AI Studio. Il décrit le système de travail à mettre en place maintenant : Kilo, logiciels locaux de création/montage, bibliothèque de contenus, comptes sociaux et Postiz pour la distribution.

---

## 1. Objectif principal

Mettre en place une chaîne locale, pilotée par Kilo, qui permet de :

1. Transformer une idée ou un brief en contenu exploitable.
2. Préparer scripts, textes, visuels, audio, sous-titres et vidéos.
3. Monter et exporter des contenus de qualité avec des outils adaptés au PC.
4. Décliner un contenu selon plusieurs réseaux, plusieurs comptes et plusieurs langues.
5. Envoyer vers Postiz les contenus destinés aux comptes effectivement connectés.
6. Conserver localement, sans perte, tout contenu destiné à un réseau ou à un compte qui n'est pas encore disponible.
7. Reprendre ultérieurement les contenus en attente lorsque le compte ou l'intégration devient disponible.

La production ne doit jamais être bloquée par l'indisponibilité d'une plateforme sociale.

## 2. Périmètre immédiat — ce qui est inclus et exclu

### Inclus maintenant

- PC Windows et environnement de fichiers local.
- Kilo CLI comme orchestrateur des tâches techniques et des commandes.
- Outils de création graphique, audio et vidéo.
- Bibliothèque de projets et de fichiers sources.
- Production multilingue et multi-comptes.
- Postiz local sous Docker pour les comptes pris en charge et connectés.
- File d'attente locale pour les comptes ou réseaux indisponibles.
- Contrôles qualité, journalisation et validation avant publication.

### Hors périmètre de cette version

- Construire ou publier le site web NO LIMITS MEDIA NETWORK.
- Construire un SaaS public ou un espace client.
- Déployer l'application avec Google AI Studio ou Netlify.
- Promettre une intégration API pour un réseau qui n'est pas effectivement disponible.
- Publier automatiquement sans validation explicite.

Ces sujets pourront être étudiés séparément plus tard. Ils ne doivent pas détourner le travail de la production de contenu maintenant.

## 3. Environnement connu et état initial

Informations établies au cours de la configuration :

| Élément | État connu |
|---|---|
| Système | Windows 11 |
| Mémoire | 16 Go RAM |
| Processeur | Intel Core 5 (modèle exact à confirmer) |
| Graphique | GPU intégré, pas de carte graphique dédiée signalée |
| Kilo CLI | Installé, version 7.8.18 |
| Postiz | Installé avec Docker Compose, port local 4007 |
| Postiz | Le conteneur a déjà été vu `healthy` après correction de connexion |
| YouTube | Une chaîne est connectée/prête ; objectif total : 5 comptes Google/chaînes différents |
| Autres réseaux | À connecter et tester progressivement dans Postiz |
| FFmpeg | Non reconnu comme installé lors du dernier contrôle |
| Shotcut | Non trouvé lors du dernier contrôle Winget |
| Audacity | Non trouvé lors du dernier contrôle Winget |
| GIMP | Installation à vérifier |

### Intégrations visibles dans l'interface Postiz

La liste rapportée par l'utilisateur est :

1. YouTube
2. TikTok
3. Instagram
4. Facebook
5. Twitch
6. Discord
7. Telegram
8. X
9. Threads
10. Reddit
11. Pinterest
12. Mastodon
13. Bluesky

La présence d'un bouton ou d'une intégration dans l'interface ne prouve pas à elle seule que l'API, les permissions ou la publication sont opérationnelles. Chaque réseau doit être connecté et testé séparément.

## 4. Principes non négociables

1. **Aucune perte de contenu.** Un problème de réseau social ne doit jamais supprimer ou bloquer un fichier produit.
2. **Multi-comptes réel.** Un réseau peut avoir plusieurs comptes/chaînes ; ne jamais supposer qu'un réseau équivaut à un seul compte.
3. **Multilingue réel.** Une version linguistique est une variante suivie séparément, pas seulement une traduction de texte.
4. **Pas de fausse réussite.** Ne déclarer une vidéo publiée, un compte connecté ou un export terminé qu'après vérification.
5. **Pas de publication surprise.** Toute publication automatique doit être autorisée explicitement. Par défaut, créer un brouillon ou demander validation.
6. **Préserver les originaux.** Ne jamais écraser les médias sources ; travailler sur des copies/projets et conserver les exports.
7. **Secrets protégés.** Ne jamais afficher, enregistrer dans Git ou transmettre dans le chat les clés API, mots de passe ou secrets OAuth.
8. **Pas d'action destructive sans autorisation.** Ne pas supprimer les volumes Docker, bases, comptes, fichiers sources ou chaînes de production sans accord explicite.
9. **Droits d'utilisation.** N'utiliser que des vidéos, musiques, images, voix, polices et effets créés par l'utilisateur, autorisés ou dont la licence permet l'usage prévu. Conserver la provenance/licence.
10. **Traçabilité.** Chaque action automatisée importante doit être enregistrée avec son résultat et, en cas d'échec, son message d'erreur.

## 5. Rôle de Kilo

Kilo CLI est l'orchestrateur de la chaîne. Il doit pouvoir, selon les outils réellement installés et configurés :

- lire les briefs et les fichiers de projet ;
- organiser et renommer les fichiers selon une convention définie ;
- préparer des scripts, descriptions, titres, hashtags et sous-titres ;
- lancer FFmpeg pour les opérations vidéo/audio répétitives ;
- lancer des contrôles techniques sur les fichiers exportés ;
- préparer des projets ou ressources pour Shotcut, Audacity et GIMP ;
- communiquer avec Postiz via son API lorsqu'une clé API est configurée et testée ;
- créer une file d'attente locale pour les destinations indisponibles ;
- produire un rapport final indiquant ce qui est réellement terminé et ce qui nécessite une action humaine.

### Limites à respecter

- Kilo ne doit pas prétendre piloter parfaitement l'interface graphique de Shotcut, Audacity ou GIMP sans mécanisme d'automatisation testé.
- Les actions de montage complexes peuvent nécessiter une intervention manuelle dans Shotcut.
- La génération de voix, d'images ou de vidéos dépendra des outils et services effectivement disponibles, de leurs licences, quotas et coûts. Ne jamais inventer une capacité gratuite ou illimitée.
- Kilo doit vérifier les commandes et les chemins avant de les exécuter.

## 6. Outils de production à installer et configurer

Les outils retenus pour la première chaîne sont :

| Outil | Fonction | Priorité | État au dernier contrôle |
|---|---|---:|---|
| Kilo CLI | Orchestration et automatisation | 1 | Installé, 7.8.18 |
| FFmpeg | Encodage, conversion, découpage, assemblage, audio, sous-titres | 1 | À installer |
| Shotcut | Montage vidéo multipiste et finition visuelle | 2 | À installer |
| Audacity | Nettoyage, découpe et traitement audio | 2 | À installer |
| GIMP | Miniatures, retouche et créations graphiques | 2 | À vérifier/installer |
| Outil de sous-titrage/transcription | Transcription et génération de sous-titres | 3 | À sélectionner et tester |
| Outil de génération vocale | Narration multilingue, si nécessaire | 3 | À sélectionner selon qualité, licence et coût |

### Contraintes matérielles

- Commencer avec des projets **1080p**.
- Privilégier les proxys et une résolution de prévisualisation réduite dans le logiciel de montage.
- Éviter de lancer simultanément plusieurs traitements lourds.
- La 4K et les effets très lourds ne sont pas prioritaires sur le GPU intégré.
- Mesurer temps d'export, utilisation RAM/CPU et stabilité avant d'augmenter la complexité.

## 6 bis. Chaîne complète orchestrée par Kilo — de l'idée à la distribution

Kilo doit orchestrer la chaîne de production de bout en bout. Il agit comme coordinateur : il choisit et lance les outils réellement installés, transmet les fichiers entre les étapes, vérifie les résultats, conserve les artefacts et signale les étapes qui nécessitent une intervention humaine. Il ne doit pas prétendre qu'une étape est terminée si l'outil requis n'est pas installé, si le traitement a échoué ou si le résultat n'a pas été contrôlé.

### Les neuf étapes obligatoires

1. **Recherche et préparation des sujets**
   - Recevoir l'idée, l'objectif, les plateformes, les comptes et les langues visés.
   - Rechercher les informations nécessaires lorsque le sujet l'exige ; conserver les sources, dates et éléments à vérifier.
   - Définir l'angle éditorial, l'audience, le format et la durée cible.
   - Signaler les affirmations incertaines au lieu de les présenter comme des faits établis.

2. **Rédaction des scripts**
   - Produire un script source structuré : accroche, développement, conclusion et appel à l'action adapté.
   - Créer les variantes de durée ou de format demandées.
   - Conserver une version modifiable et un identifiant stable pour le script.

3. **Génération et préparation des ressources visuelles**
   - Préparer ou générer les images, illustrations, plans, graphiques et éléments à l'écran nécessaires.
   - Réutiliser en priorité les ressources autorisées de la bibliothèque.
   - Enregistrer la provenance, les licences et les restrictions d'utilisation.
   - Vérifier la cohérence visuelle, les dimensions et la lisibilité.

4. **Production audio**
   - Préparer la narration, les voix, la musique, les effets et l'ambiance sonore.
   - Produire les variantes linguistiques prévues lorsque les outils vocaux requis sont disponibles.
   - Nettoyer et mixer les pistes avec les outils audio configurés, notamment Audacity et/ou FFmpeg.
   - Vérifier les droits d'utilisation des voix, musiques et effets.

5. **Montage automatisé avec FFmpeg et Shotcut**
   - Utiliser FFmpeg pour les opérations répétitives et automatisables : assemblage, découpage, conversion, recadrage, normalisation, incrustation et export.
   - Utiliser Shotcut pour le montage multipiste, les ajustements visuels, les transitions et la finition nécessitant une timeline graphique.
   - Kilo peut préparer les médias, les paramètres, les scripts de traitement et les projets ; il ne doit pas prétendre contrôler toutes les fonctions graphiques de Shotcut sans automatisation effectivement testée.
   - Préserver les sources et projets de montage.

6. **Création des miniatures**
   - Préparer une miniature adaptée à chaque plateforme ou destination qui en utilise une.
   - Vérifier lisibilité, dimensions, poids, cohérence avec le contenu et absence d'éléments trompeurs.
   - Conserver les fichiers sources éditables et les exports finaux.

7. **Génération des sous-titres**
   - Générer une transcription alignée sur la piste audio finale.
   - Produire les fichiers SRT/VTT et, si demandé, une version incrustée dans la vidéo.
   - Vérifier les noms propres, chiffres, ponctuation, synchronisation et langue.
   - Signaler les transcriptions automatiques qui n'ont pas été relues.

8. **Création des versions adaptées aux réseaux**
   - Décliner le contenu par plateforme, compte, langue et format requis.
   - Adapter le cadrage, la durée, les zones de sécurité, le rythme, le texte à l'écran, le titre, la description et les hashtags.
   - Ne pas se limiter à redimensionner mécaniquement une même vidéo lorsque la plateforme ou l'audience demande une adaptation éditoriale.
   - Lier chaque variante à son contenu source et à sa destination exacte.

9. **Programmation et publication via Postiz**
   - Vérifier que la plateforme et le compte cible sont réellement connectés et que le format est accepté.
   - Créer un brouillon Postiz pour les destinations compatibles et connectées.
   - Préparer la programmation uniquement après validation explicite de l'utilisateur.
   - Si une destination est absente, indisponible ou non prise en charge, conserver le paquet complet dans la bibliothèque et la file locale selon la règle « NO CONTENT LOST — NO PLATFORM BLOCKING ».
   - Vérifier les identifiants et statuts retournés par Postiz ; ne jamais déclarer une publication réussie sans confirmation.

### Dossier de sortie et preuves par étape

Chaque campagne doit conserver, selon les étapes réalisées :

- brief et fiche de recherche avec sources ;
- script source et scripts localisés ;
- ressources visuelles et références/licences ;
- pistes audio, narration et mix final ;
- projet de montage, fichiers intermédiaires et commandes/paramètres FFmpeg utilisés ;
- miniatures sources et exports ;
- transcriptions et sous-titres SRT/VTT ;
- exports finaux par langue, réseau, compte et format ;
- rapports de contrôle qualité ;
- brouillons Postiz, programmations, identifiants de publication et résultats ;
- liste des éléments en attente ou nécessitant une action humaine.

### Règle de continuité

Une erreur à une étape ou une destination indisponible ne doit pas effacer les résultats des étapes précédentes. Kilo doit reprendre au dernier état valide, réutiliser les artefacts existants et éviter de refaire inutilement les traitements coûteux. Toute reprise doit être idempotente autant que possible et laisser une trace dans le rapport de campagne.

## 7. Chaîne de production standard

Chaque contenu doit suivre les étapes suivantes :

1. **Brief / idée** : objectif, sujet, public, plateforme(s), comptes, langues et format souhaité.
2. **Recherche** : vérifier les faits et conserver les sources lorsque le contenu est informatif.
3. **Concept éditorial** : angle, promesse, durée cible et appel à l'action.
4. **Script source** : texte principal et structure narrative.
5. **Déclinaisons linguistiques** : adaptations par langue et audience.
6. **Préparation des médias** : images, séquences, musique, voix, bruitages et graphiques autorisés.
7. **Montage** : assemblage, rythme, transitions, titrage, sous-titres et mixage.
8. **Exports** : générer une variante par format et destination.
9. **Contrôle qualité** : image, son, texte, synchronisation, droits et paramètres techniques.
10. **Validation humaine** : vérifier le contenu final avant diffusion.
11. **Distribution** : envoyer à Postiz si le compte est connecté et compatible ; sinon archiver dans la file d'attente locale.
12. **Suivi** : enregistrer l'identifiant de publication, le statut et le résultat lorsqu'ils sont disponibles.

## 8. Gestion multi-comptes

### Règle de base

Un même réseau peut posséder un nombre quelconque de comptes distincts, dans la limite des capacités et conditions de chaque plateforme. Chaque compte doit être enregistré comme une destination indépendante.

### Objectif connu

- YouTube : **5 comptes/chaînes différents au total**. Une chaîne est déjà préparée ; quatre autres restent à connecter.
- Autres réseaux : permettre plusieurs comptes, pages, chaînes, serveurs ou profils lorsque la plateforme et Postiz le permettent.

### Profil obligatoire par compte

Chaque destination doit avoir au minimum :

- identifiant interne unique ;
- réseau social ;
- identifiant externe du compte/chaîne/page ;
- nom affiché ;
- statut de connexion ;
- langue principale ;
- langues secondaires éventuelles ;
- pays/région et public cible ;
- fuseau horaire ;
- identité éditoriale/ton ;
- types de contenus autorisés ;
- formats requis ;
- calendrier et fréquence souhaités ;
- statut de publication et historique.

Ne jamais mélanger les identifiants, les audiences, les langues ou les statistiques de deux comptes différents.

### Sélection des destinations

Pour chaque campagne, l'utilisateur doit pouvoir choisir :

- un compte précis ;
- plusieurs comptes d'un même réseau ;
- plusieurs comptes de plusieurs réseaux ;
- une langue différente pour chaque compte.

Aucune diffusion à tous les comptes ne doit être déclenchée implicitement.

## 9. Moteur multilingue et localisation

### Langues initiales à prévoir

- Français
- Anglais
- Espagnol
- Portugais
- Allemand
- Italien
- Arabe
- Chinois
- Japonais
- Coréen
- Hindi
- Swahili

L'architecture doit permettre d'ajouter d'autres langues sans refonte.

### La localisation doit couvrir

- script et narration ;
- voix/audio lorsque requis ;
- sous-titres et fichiers SRT ;
- titre ;
- description ;
- hashtags ;
- texte à l'écran ;
- miniature ;
- appel à l'action ;
- références culturelles et unités pertinentes.

### Règles de qualité linguistique

- Éviter la traduction littérale lorsqu'elle sonne artificielle.
- Adapter le vocabulaire, le ton, les références et les appels à l'action à l'audience.
- Conserver le lien entre la source et chaque variante traduite/adaptée.
- Signaler les langues qui n'ont pas été relues par une personne compétente.
- Ne pas inventer une voix native ou une qualité de traduction garantie.

## 10. Une idée, plusieurs contenus et destinations

Une idée source doit pouvoir produire plusieurs versions indépendantes.

Exemple : une vidéo éducative source peut être déclinée en :

- YouTube 16:9 en anglais ;
- YouTube 16:9 en français ;
- YouTube Shorts 9:16 ;
- TikTok 9:16 lorsqu'il sera disponible ;
- Instagram Reels 9:16 lorsqu'il sera disponible ;
- Facebook Reels lorsqu'il sera disponible ;
- visuel carré 1:1 pour les destinations adaptées.

Chaque variante doit contenir :

- identifiant du contenu source ;
- identifiant du compte destinataire ;
- plateforme cible ;
- langue ;
- fichier vidéo/image ;
- piste audio ;
- sous-titres ;
- titre et description ;
- hashtags ;
- format et paramètres d'export ;
- statut ;
- date souhaitée ;
- résultat et historique.

Les variantes ne doivent pas être considérées comme identiques simplement parce qu'elles proviennent de la même idée.

## 11. Formats de production de départ

Les dimensions ci-dessous sont des profils de départ ; elles doivent être ajustées selon les spécifications actuelles de chaque plateforme et le type de publication.

| Usage | Format de départ |
|---|---|
| Vidéo YouTube classique | 16:9, MP4, H.264, audio AAC |
| Vidéo verticale / Shorts / Reels | 9:16, MP4, H.264, audio AAC |
| Publication carrée | 1:1 |
| Miniature YouTube | 1280 × 720 px comme base |
| Sous-titres | SRT séparé et/ou incrustés après vérification |
| Audio | WAV pour l'édition ; AAC/MP3 selon la destination |

Contrôler au minimum : résolution, orientation, durée, cadence d'images, codec, synchronisation audio/vidéo, niveau sonore, lisibilité des sous-titres et absence de bandes ou recadrages involontaires.

## 12. Contrôle qualité avant export et publication

Une publication ne passe à l'état « prête » que si les contrôles applicables sont satisfaits :

- la vidéo s'ouvre et se lit jusqu'au bout ;
- le début et la fin ne sont pas coupés ;
- l'image est correctement cadrée ;
- le son est intelligible et synchronisé ;
- les sous-titres correspondent à la langue et à la voix ;
- les titres et descriptions sont adaptés à la destination ;
- la miniature correspond au contenu ;
- les médias et musiques ont des droits compatibles avec l'usage ;
- la durée et le format respectent les limites du réseau cible ;
- le compte destinataire est le bon ;
- aucune publication identique n'a déjà été envoyée accidentellement.

## 13. Distribution avec Postiz

### Rôle de Postiz

Postiz est le moteur de distribution et de programmation pour les comptes et plateformes réellement connectés et pris en charge.

Fonctions recherchées :

- afficher les comptes/canaux connectés ;
- créer des brouillons ;
- programmer des publications ;
- publier lorsque l'API et les autorisations le permettent ;
- suivre le statut et les erreurs ;
- éviter les doublons.

Ne jamais supposer qu'une intégration affichée dans Postiz est déjà autorisée ou fonctionnelle. Tester chaque destination.

### Publication partielle

- Si le compte est connecté et l'API accepte le format : transmettre le brouillon ou la programmation à Postiz.
- Si le réseau est visible mais le compte non connecté : conserver localement tous les fichiers et métadonnées ; ne pas prétendre que le contenu est déjà dans Postiz.
- Si l'intégration n'existe pas ou échoue : mettre en attente et fournir un paquet prêt à publier manuellement.
- Lorsqu'un compte devient disponible : proposer de transférer les éléments en attente vers Postiz, sans publier automatiquement sans autorisation.

## 14. File d'attente locale — aucun contenu perdu

La bibliothèque locale est la source de vérité pour les contenus en production et en attente. Postiz ne doit pas être l'unique emplacement de conservation.

### Statuts à gérer

- `IDEA`
- `RESEARCH_REQUIRED`
- `SCRIPT_DRAFT`
- `LOCALIZATION_IN_PROGRESS`
- `READY_FOR_EDIT`
- `EDITING`
- `RENDERING`
- `QUALITY_CHECK`
- `NEEDS_APPROVAL`
- `READY_TO_DISTRIBUTE`
- `WAITING_FOR_ACCOUNT`
- `WAITING_FOR_PLATFORM`
- `POSTIZ_DRAFT`
- `SCHEDULED`
- `PUBLISHED`
- `FAILED_RETRYABLE`
- `FAILED_MANUAL_ACTION`

### Règles de conservation

- Ne jamais supprimer un fichier après un upload réussi sans politique d'archivage validée.
- Conserver le fichier source, le projet de montage, les exports et les métadonnées.
- Enregistrer les erreurs et les tentatives ; éviter les boucles de répétition infinies.
- Une panne de réseau doit mettre le travail en attente, pas le supprimer.
- Fournir un paquet manuel par destination : média, texte, hashtags, sous-titres, miniature et consignes de publication.

## 15. Structure de dossiers locale

Racine proposée :

`C:\NO_LIMITS_MEDIA_NETWORK\content-studio\`

```text
content-studio\
├── briefs\
├── research\
├── scripts\
├── projects\
├── assets\
│   ├── images\
│   ├── video\
│   ├── audio\
│   ├── music\
│   ├── voiceovers\
│   ├── fonts\
│   └── licenses\
├── subtitles\
├── thumbnails\
├── exports\
│   ├── youtube\
│   ├── vertical\
│   ├── square\
│   └── other\
├── queue\
│   ├── waiting-for-account\
│   ├── waiting-for-platform\
│   ├── ready-for-postiz\
│   └── manual-publish\
├── published\
├── reports\
└── templates\
```

Ne pas renommer, déplacer ou supprimer les dossiers existants sans vérifier leur contenu et obtenir l'autorisation nécessaire.

### Convention de nommage proposée

`YYYY-MM-DD_ID-SUJET_LANGUE_RESEAU_COMPTE_FORMAT_VERSION.ext`

Exemple :

`2026-11-28_C014-AI_NEWS_EN_YOUTUBE_CH01_16x9_V01.mp4`

## 16. Règles de campagne et de publication

Chaque campagne doit définir :

- objectif éditorial ;
- sujet et public ;
- comptes cibles ;
- langues cibles ;
- formats attendus ;
- date/heure et fuseau horaire ;
- quantité de variantes ;
- personne qui valide ;
- état de chaque destination.

Le système doit présenter un tableau de suivi par compte et par langue. Une réussite sur un compte ne doit pas masquer un échec sur un autre.

## 17. Sécurité et état actuel de Postiz/Tailscale

Informations de travail observées pendant la configuration :

- Postiz est local via Docker sur `http://localhost:4007`.
- Tailscale Funnel fournit actuellement `https://desktop-if8jp39.tail809303.ts.net/`.
- `DISABLE_REGISTRATION` a été réglé sur `true` et vérifié.
- Les URL publiques Postiz ont été remplacées dans Compose par le domaine Tailscale.
- Le correctif `allowPrivateDomains: true` a été appliqué directement dans le fichier compilé du conteneur afin de corriger la boucle de connexion sur le domaine `.ts.net`.

### Point de maintenance important

Le correctif de cookie a été appliqué directement dans le conteneur actif et une sauvegarde `.bak` y a été créée. Il risque de disparaître si le conteneur est recréé ou si l'image est mise à jour. Il faut donc le rendre persistant de manière documentée avant une reconstruction ou une mise à jour. Ne pas écraser l'image et ne pas supprimer la sauvegarde sans stratégie de retour arrière.

### Exposition réseau

Tailscale Funnel rend le service Postiz accessible sur Internet. Même si l'objectif est l'intégration sociale, ce n'est pas un tunnel privé limité à TikTok. Garder l'authentification, les inscriptions fermées et les secrets protégés. Ne jamais considérer le tunnel comme un contrôle d'accès suffisant.

### Secrets

- Garder les clés OAuth et API dans `.env` ou dans un gestionnaire de secrets local sécurisé.
- Ne jamais afficher les valeurs des secrets dans les sorties de diagnostic.
- Ne jamais les inclure dans les fichiers de projet, rapports publics ou dépôts Git.
- Si un secret est exposé, le révoquer et en générer un nouveau.

## 18. Règles pour les actions de Kilo

Avant chaque tâche, Kilo doit :

1. Identifier le dossier et les fichiers concernés.
2. Vérifier la présence/version des outils avant installation ou mise à jour.
3. Présenter les commandes qui modifient le système lorsqu'elles sont sensibles.
4. Préserver les sources et créer une sauvegarde avant les modifications de configuration.
5. Valider la syntaxe des fichiers avant de redémarrer des services.
6. Vérifier réellement le résultat après chaque action.
7. Ne jamais affirmer qu'un test est réussi sans sortie ou preuve.
8. Ne pas modifier les comptes sociaux, les bases de données ou les volumes sans autorisation explicite.
9. Ne jamais publier sans validation de l'utilisateur, tant que l'automatisation de publication n'a pas été expressément autorisée.
10. Rendre compte des éléments terminés, en attente et bloqués.

## 19. Ordre de mise en œuvre immédiat

### Étape A — Installer et vérifier les outils

1. Installer FFmpeg et confirmer `ffmpeg -version`.
2. Installer Shotcut et confirmer son lancement.
3. Installer Audacity et confirmer son lancement.
4. Vérifier GIMP ou l'installer si nécessaire.
5. Choisir et tester un outil de transcription/sous-titrage adapté au PC et au budget.

### Étape B — Construire le poste de production

1. Créer l'arborescence `content-studio`.
2. Créer les modèles de projet vidéo et audio.
3. Préparer les profils d'export horizontaux, verticaux et carrés.
4. Préparer une méthode de sous-titrage et de contrôle qualité.
5. Tester un contenu complet de bout en bout avant d'automatiser en masse.

### Étape C — Configurer Kilo

1. Vérifier l'accès de Kilo au dossier de travail.
2. Vérifier les commandes FFmpeg et les autres outils.
3. Créer des scripts non destructifs pour les tâches répétitives.
4. Créer le suivi de campagnes, variantes et destinations.
5. Ajouter les intégrations Postiz une par une après test de l'API.

### Étape D — Organiser les comptes

1. Terminer la connexion des cinq chaînes YouTube différentes.
2. Tester une publication brouillon ou un test contrôlé sur un compte autorisé.
3. Connecter les autres plateformes progressivement.
4. Enregistrer chaque compte comme destination distincte avec sa langue et son profil éditorial.

### Étape E — Valider la chaîne complète

Faire un pilote : une idée, une version française, une version anglaise, une vidéo horizontale, une vidéo verticale, sous-titres, miniature, contrôle qualité, puis brouillon Postiz pour un compte effectivement connecté. Conserver une autre variante dans la file locale pour simuler un réseau indisponible.

---

## 20. Critères de réussite

Le système immédiat sera considéré opérationnel lorsque :

- Kilo peut lancer et vérifier les outils locaux configurés ;
- un contenu source peut être transformé en plusieurs exports ;
- chaque export est associé à une langue, un réseau et un compte précis ;
- au moins deux langues sont traitées dans un pilote ;
- plusieurs comptes d'un même réseau sont gérés comme des destinations distinctes ;
- les brouillons peuvent être envoyés à Postiz pour les comptes réellement connectés ;
- les destinations indisponibles sont conservées dans la file locale ;
- aucune donnée n'est perdue en cas de panne d'intégration ;
- chaque opération importante laisse une trace vérifiable ;
- aucune publication ne part sans autorisation explicite.

**Principe final : créer d'abord, localiser ensuite, contrôler, puis distribuer. La production doit continuer même lorsqu'un réseau social est absent.**


## 14 bis. Fonctionnement obligatoire — production sans blocage et publication différée

Cette section formalise le fonctionnement demandé : **l'absence, la déconnexion ou l'indisponibilité d'une intégration sociale ne doit jamais arrêter la production de contenu.** Le contenu doit être conservé et pouvoir être distribué plus tard.

### Règle directrice

**NO CONTENT LOST — NO PLATFORM BLOCKING**

La production et la distribution sont deux moteurs indépendants :

1. **Content Production Engine** : transforme les idées en contenus finis, les décline par langue, compte et plateforme, effectue le montage et le contrôle qualité, puis conserve tous les fichiers et métadonnées dans la bibliothèque locale.
2. **Distribution Engine** : vérifie l'état des destinations et transmet les contenus à Postiz uniquement lorsque le compte est effectivement connecté et que le format est pris en charge. Il ne doit jamais bloquer ou annuler le moteur de production.

### Décision automatique selon l'état de la destination

| État de la destination au moment de la distribution | Action obligatoire |
|---|---|
| Réseau et compte connectés à Postiz | Créer/enregistrer un brouillon dans Postiz. Ne programmer ou publier qu'après autorisation explicite. |
| Réseau pris en charge par Postiz, mais compte non connecté | Terminer la production et conserver le contenu dans la bibliothèque locale, associé au compte cible ; statut `WAITING_FOR_ACCOUNT`. |
| Réseau ou API temporairement indisponible | Terminer la production, conserver le contenu et ses métadonnées dans la file locale ; statut `WAITING_FOR_PLATFORM` ou `FAILED_RETRYABLE`. Réessayer selon une politique limitée, sans perdre le contenu. |
| Réseau non pris en charge par Postiz | Terminer la production et créer un paquet manuel prêt à publier ; statut `FAILED_MANUAL_ACTION` ou `MANUAL_PUBLISH_READY`. |
| Compte connecté ultérieurement | Détecter ou confirmer la disponibilité, proposer le transfert du contenu en attente vers Postiz comme brouillon, puis enregistrer l'identifiant du brouillon créé. Ne pas publier automatiquement sans autorisation. |

### Données à conserver pour chaque destination en attente

Chaque élément mis en attente doit conserver, lorsque pertinent :

- fichier vidéo final et fichier source ;
- images, visuels et miniature ;
- fichier de projet de montage et ressources associées ;
- texte de publication, titre et description ;
- hashtags et appel à l'action ;
- sous-titres incrustés et fichier SRT/VTT ;
- piste audio/voix et version linguistique ;
- plateforme et identifiant précis du compte cible ;
- format et paramètres d'export demandés ;
- date et heure de publication souhaitées, avec fuseau horaire ;
- état de connexion de la destination au moment du contrôle ;
- état de traitement, nombre de tentatives, dernière erreur et historique ;
- identifiant du brouillon Postiz ou de la publication, une fois disponible.

Les fichiers doivent rester disponibles localement même après transfert vers Postiz, sauf politique d'archivage explicitement validée. Le système doit éviter les doublons lors des tentatives et des transferts différés.

### Cycle opérationnel obligatoire

```text
IDÉE / BRIEF
    |
    v
KILO PLANIFIE ET PRODUIT
    |
    v
SCRIPT SOURCE + DÉCLINAISONS MULTILINGUES
    |
    v
CRÉATION DES MÉDIAS ET MONTAGE
    |
    v
EXPORTS PAR FORMAT / PLATEFORME / COMPTE
    |
    v
CONTRÔLE QUALITÉ + VALIDATION HUMAINE
    |
    v
CONTRÔLE DE CHAQUE DESTINATION INDÉPENDAMMENT
    |
    +-----------------------------+
    |                             |
    v                             v
COMPTE CONNECTÉ À POSTIZ      ABSENT / INDISPONIBLE /
ET FORMAT ACCEPTÉ             NON PRIS EN CHARGE
    |                             |
    v                             v
BROUILLON POSTIZ              BIBLIOTHÈQUE + FILE LOCALE
    |                             |
    |                      CONNEXION OU RÉTABLISSEMENT
    |                             |
    |                             v
    |                      PROPOSITION DE TRANSFERT
    |                             |
    +-------------+---------------+
                  |
                  v
       VALIDATION / PROGRAMMATION
                  |
                  v
              PUBLICATION
```

### Comportement attendu de Kilo

À chaque campagne, Kilo doit contrôler séparément chaque couple **plateforme + compte + langue**. L'indisponibilité d'une destination ne doit pas bloquer les autres destinations de la campagne. Il doit :

1. produire les variantes demandées même si aucune intégration n'est connectée ;
2. enregistrer les fichiers et métadonnées avant toute tentative de transfert ;
3. envoyer à Postiz uniquement les destinations réellement connectées et prises en charge ;
4. garder les autres destinations dans la file locale avec un motif explicite ;
5. détecter ou permettre de vérifier ultérieurement le retour d'une intégration ;
6. proposer le transfert vers Postiz en brouillon, sans publication automatique ;
7. éviter les doublons avec un identifiant stable de contenu/destination et un historique des transferts ;
8. produire un rapport distinguant les brouillons Postiz créés, les contenus en attente, les paquets manuels et les erreurs.

### Test d'acceptation obligatoire

Un pilote doit vérifier les quatre cas suivants :

- **Cas A :** un compte YouTube connecté reçoit un brouillon Postiz et son identifiant est enregistré ;
- **Cas B :** une deuxième destination non connectée reçoit tout de même un export complet dans la bibliothèque locale ;
- **Cas C :** une destination simulée indisponible passe en attente sans interrompre la production des autres variantes ;
- **Cas D :** après connexion de cette destination, le système peut transférer son contenu en attente dans Postiz comme brouillon, sans créer de doublon et sans publier sans validation.

Le système n'est pas considéré opérationnel tant que ces quatre cas n'ont pas été vérifiés.


---

# ANNEXE — NO_LIMITS_MEDIA_NETWORK_MASTER_BUILD_SPEC_v2.md

# NO LIMITS MEDIA NETWORK — MASTER BUILD SPECIFICATION v2

**Version:** 2.0  
**Date:** 29 November 2026  
**Project type:** Personal-first, extensible AI multimedia production platform  
**Builder:** Google AI Studio Build  
**Production hosting:** Cloudflare Workers + Static Assets  
**Application database:** Firebase / Cloud Firestore  
**Assistant-managed operations database:** Supabase / PostgreSQL through Supabase MCP  
**Code repository:** GitHub  
**Publishing in the first release:** Manual only  
**Budget principle:** Free tiers and local/open-source tools first; no paid dependency is mandatory for the MVP.

---

# PART I — PRODUCT MISSION AND NON-NEGOTIABLE PRINCIPLES

## 1. Product mission

Build **NO LIMITS MEDIA NETWORK**, a professional AI-powered research, ideation, content design, multimedia production, editing, platform adaptation, export, and performance-learning application.

The first release is for one creator's personal workflow. The architecture must allow a future multi-user commercial product without requiring a complete rewrite.

The platform must take a subject, rough idea, text, document, image, audio file, or video and help the creator move through a complete workflow:

**Research → Opportunity discovery → Concept → Hook → Script → Storyboard → Image/audio/video production → Editing → Quality control → Platform adaptation → Publication pack → Manual publication → Performance entry → Learning.**

The application is not a social network, not a simple scheduler, not a landing-page template, and not a chatbot surrounded by decorative cards. It is a real production workspace with functional tools, saved projects, persistent data, file handling, background jobs, error reporting, and verifiable outputs.

## 2. Non-negotiable requirements

1. Build real workflows. Every visible button must perform an action or be visibly marked as unavailable / planned.
2. Never fabricate trends, sources, connected accounts, analytics, render completion, publication results, or API availability.
3. Distinguish estimates from measured results. A “viral potential” score is a transparent heuristic, never a guarantee or probability of virality.
4. Save user work persistently. Do not rely on browser memory or temporary serverless filesystems for project data.
5. Save generated assets in persistent storage and preserve links to their source projects.
6. Keep provider keys and server secrets out of browser code, public bundles, GitHub, logs, and downloadable project files.
7. Manual publishing is the only publishing mode in the first release. Do not initiate automatic publication to TikTok, YouTube, Instagram, or other social networks.
8. Postiz and Tailscale are retained as future/optional integrations, not required for the first release.
9. Free/open-source/local options are preferred. Before enabling a provider, record its current pricing, quota, geographic availability, commercial-use terms, attribution rules, and last verification date.
10. Do not add an integration merely because a repository or API exists. Verify that new credentials can actually be obtained and that the service can be used from Cameroon.
11. Do not create duplicate data stores or bidirectional synchronization without a defined purpose and owner for each data type.
12. Build incrementally. Inspect the project before changing it, work in phases, run builds and tests, and report what is actually complete.
13. Preserve existing files and data. Do not delete databases, storage buckets, projects, repositories, or secrets without explicit authorization.
14. Do not claim that a TikTok or any other platform application is approved until the platform has approved it.

---

# PART II — TWO DATABASES, TWO CLEAR RESPONSIBILITIES

## 3. Important architecture decision

The project intentionally uses **two distinct databases**:

- **Firebase / Cloud Firestore:** the application runtime database, integrated by Google AI Studio Build.
- **Supabase / PostgreSQL:** the assistant-managed operations and engineering database, managed with ChatGPT through the official Supabase MCP after the user connects and authorizes it.

These databases must not become two competing copies of the same application data. Each entity has one authoritative owner.

### 3.1 Firebase — application data plane (AI Studio's responsibility)

Use Firebase Authentication and Cloud Firestore for the application users and their day-to-day work.

Firebase owns:
- User identity and authentication state.
- Creator profile and personal preferences.
- Projects and project membership (initially single-owner, future-ready).
- Content briefs and ideas.
- Research-result snapshots selected by the user.
- Trend watchlists saved by the user.
- Hook variants and selected hooks.
- Scripts and script versions.
- Storyboards and scenes.
- Content variants and platform-specific drafts.
- Media metadata and asset references (not necessarily the binary media files).
- Video-render job metadata and status.
- Publication packs.
- Manually entered publication dates and performance figures.
- User settings, interface preferences, and recent activity.

Google AI Studio Build may set up Firebase Authentication and Cloud Firestore through its Firebase integration. Use the existing project created/selected through that integration. Do not create a second Firestore database or a second Firebase project for the same app unless the owner explicitly requests it.

Recommended Firestore collection layout (adapt as needed; do not create every collection before its phase is implemented):

```text
users/{uid}
  creatorProfile/{document}
  preferences/{document}
  projects/{projectId}
  projects/{projectId}/briefs/{briefId}
  projects/{projectId}/ideas/{ideaId}
  projects/{projectId}/trends/{trendId}
  projects/{projectId}/hooks/{hookId}
  projects/{projectId}/scripts/{scriptId}
  projects/{projectId}/storyboards/{storyboardId}
  projects/{projectId}/scenes/{sceneId}
  projects/{projectId}/assets/{assetId}
  projects/{projectId}/renderJobs/{jobId}
  projects/{projectId}/contentVariants/{variantId}
  projects/{projectId}/publicationPacks/{packId}
  projects/{projectId}/performanceRecords/{recordId}
  activity/{activityId}
```

Use deterministic ownership fields such as `ownerUid`, `projectId`, `createdAt`, `updatedAt`, `status`, and schema version. Use server timestamps where appropriate. Validate all inputs. Configure Firestore Security Rules so a signed-in user can access only their own records (and explicitly shared records if collaboration is implemented later). Default-deny rules are required. Do not ship permissive test rules.

Firebase Authentication is the app's user sign-in system in the first release. Do not create a second user authentication system in Supabase for the same users unless a future, documented requirement demands it.

### 3.2 Supabase — assistant-managed control/operations plane (ChatGPT's responsibility)

Use Supabase PostgreSQL for structured technical and operational information that ChatGPT will help maintain through the official Supabase MCP after the user explicitly connects that MCP to ChatGPT.

Supabase owns:
- API and MCP provider registry.
- Provider categories, capabilities, authentication type, documentation links, quotas, geographic availability, current free-tier status, commercial-use conditions, attribution conditions, and last-checked timestamp.
- Integration verification history and test evidence.
- Architecture decisions and technical change records.
- Database migration ledger / schema documentation where appropriate.
- AI-agent definitions, tool permissions, and workflow templates.
- System-wide prompt/version registry.
- Provider usage observations and quota-check history (not secret credentials).
- Non-personal research-source catalog and source metadata.
- Technical task records and release/acceptance evidence.

Do not store API secrets, Firebase private credentials, service-role keys, OAuth client secrets, or user passwords in Supabase tables managed through MCP. Secrets belong in Cloudflare Worker Secrets or the relevant provider's secure secret manager.

ChatGPT may read or modify Supabase only after the user connects and authorizes the official Supabase MCP in the ChatGPT environment. **Do not assume that this MCP is already connected in the current session.** If it is not connected, provide the exact connection instructions and stop before claiming that a database operation was performed.

When connecting Supabase MCP:
- Scope access to the single intended Supabase project (`project_ref`).
- Start in read-only mode for inspection and schema review.
- Use a development branch/project for schema changes.
- Require explicit user approval for destructive SQL, drops, truncations, production changes, or migrations that may alter existing data.
- Never expose access tokens or database credentials in chat output.
- Use the official server: `https://mcp.supabase.com/mcp` with project scoping as supported by the current Supabase setup flow.

### 3.3 Data ownership and no-duplication rules

- Firebase is authoritative for user-facing application records listed in 3.1.
- Supabase is authoritative for technical/provider/control-plane records listed in 3.2.
- Do not dual-write the same entity to both databases.
- Do not synchronize entire Firebase collections into Supabase or vice versa.
- If a future reporting feature needs a copy, create a one-way, documented projection containing only the minimum required fields, with source ID, timestamp, and deletion/update policy.
- Every cross-system operation must have a clear owner, data contract, retry behavior, and audit trail.
- Do not use Cloudflare D1 as a third primary application database. D1 may be considered only for a clearly justified cache/index or future isolated service, never as an accidental duplicate of Firestore or Supabase.

---

# PART III — HOSTING AND INFRASTRUCTURE

## 4. Cloudflare replaces Netlify

**Do not use Netlify in this project.** Cloudflare is the production web hosting and edge-backend platform.

Target architecture:

```text
Google AI Studio Build (development / code generation)
                  |
                  v
             GitHub repo
                  |
                  v
      Cloudflare Workers Builds / CI
                  |
                  v
    Cloudflare Worker + Static Assets
          |        |        |
          |        |        +--> Cloudflare R2 (media binaries)
          |        +-----------> Cloudflare Queues / Workflows (jobs)
          +--------------------> Cloudflare Worker API
                                    |
                      +-------------+-------------+
                      |                           |
                      v                           v
              Firebase Firestore          Supabase PostgreSQL
              (app data; AI Studio)        (operations; ChatGPT MCP)
                      |
                      v
                AI provider adapters
                      |
           +----------+-----------+
           |          |           |
           v          v           v
         Gemini     Groq     Workers AI / other
           |
           v
      Local multimedia worker (optional, on Windows PC)
           |
        FFmpeg / Faster-Whisper / ImageMagick
```

Use Cloudflare Workers with Static Assets for the React/Vite web application and Worker API. Prefer the official Cloudflare Vite plugin and Wrangler. The project should include `wrangler.jsonc`, `vite.config.ts`, and a documented build/deploy workflow.

Do not use Netlify Functions, Netlify environment variables, Netlify deployment, or Netlify-specific configuration.

### 4.1 Cloudflare services

Core first-release services:
- Workers + Static Assets: web application and API endpoints.
- Worker Secrets: provider credentials and private configuration.
- R2: images, audio, video, thumbnails, and final exports.
- Queues or Workflows: long-running/asynchronous jobs and retries, only where needed.
- Turnstile: optional abuse protection for public forms.
- AI Gateway: optional provider request observability and routing.

Optional later services, after checking current free limits and actual need:
- Workers AI.
- Vectorize.
- Workers KV.
- Durable Objects.
- Browser Rendering.
- Analytics Engine.
- Cloudflare Images or Stream (do not make paid services a requirement for the zero-budget MVP).

Do not add D1 as a third primary database. Do not assume every Cloudflare product is free; record current plan limits and pricing in the Integration Hub before enabling it.

### 4.2 Local multimedia worker

Long video renders, CPU-heavy conversions, and local Whisper transcription should run in a separate local worker on the user's Windows PC where practical. Use a job protocol with status reporting, retry, cancel, and clear error messages.

The user's machine is Windows, 16 GB RAM, integrated graphics. Optimize for CPU operation and modest resolutions. Do not assume a discrete GPU. Avoid loading several large AI models simultaneously. Use chunking, job queues, low-memory settings, and explicit disk-space checks.

The local worker must not expose arbitrary local filesystem access to the public Internet. It may poll a securely authenticated job queue or use a narrowly scoped outbound connection. Do not make Tailscale Funnel a permanent public application dependency.

### 4.3 GitHub and deployment

- Use GitHub for version control and Cloudflare Workers Builds for deployment.
- Keep `.env`, private keys, tokens, Firebase service-account files, Supabase service keys, and generated private data out of Git.
- Provide `.env.example` containing names and safe placeholders only.
- Use separate development and production environments.
- Add build/test commands and a deployment README.
- Never run production migrations automatically without a migration review and backup plan.

---

# PART IV — API, MCP, AND FREE-FIRST INTEGRATIONS

## 5. Integration policy

Maintain an Integration Hub in the application and a corresponding technical/provider registry in Supabase.

Every provider record must contain:
- Provider name and category.
- API / MCP / local-tool type.
- Official documentation URL.
- Sign-up or access URL.
- Authentication method.
- Whether a new key can currently be obtained.
- Whether access is available from Cameroon (verified, uncertain, or unavailable).
- Free allowance and quota, with verification date.
- Payment-card requirement, if any.
- Commercial-use conditions.
- Attribution / licensing conditions.
- Rate limits.
- Data/privacy notes.
- Status: `AVAILABLE`, `CONDITIONAL`, `UNAVAILABLE`, or `NOT_TESTED`.
- Last checked date and evidence.
- Fallback provider.

Never label a provider `AVAILABLE` merely because its GitHub repository exists. A provider is available only after checking current registration/key issuance, geographic access, authentication, quota, and terms.

### 5.1 Initial providers to evaluate (not all automatically enabled)

**LLM / reasoning:**
- Gemini API (retain in the architecture; verify account eligibility and current free quota before activation).
- Groq API (conditional on current free-tier eligibility and limits).
- Cloudflare Workers AI (Cloudflare quota/plan limited).
- Ollama (local, subject to PC resource limits).
- llama.cpp (local, subject to model license and performance).
- Hugging Face Inference (conditional; do not assume meaningful free inference quota).

**Web research and search:**
- Tavily (limited free tier, key required).
- Exa MCP (free/limited access as currently published; verify current terms).
- Firecrawl MCP (only the operations available in current free/unauthenticated mode; verify current terms).
- GDELT (public research API; obey rate limits and source terms).
- Brave Search API (check current free offer and key requirements).
- Wikipedia / Wikimedia APIs (public access; follow rate limits and attribution).

**Images and licensed media search:**
- Openverse API.
- Wikimedia Commons API.
- Pixabay API (only if a new API key can currently be issued; otherwise mark `UNAVAILABLE` for new sign-ups).
- NASA API (for suitable public-domain/appropriately licensed material; verify item-level rights).
- Pexels (do not mark available until new-key issuance is confirmed; availability has previously been suspended).

**Audio / speech:**
- Faster-Whisper (local).
- Whisper-compatible providers only if free quota is verified.
- Piper TTS / Kokoro TTS (local; check model and voice licenses).
- LibreTranslate / Argos Translate (self-hosted; honor their licenses and language coverage).
- Audacity (desktop audio editing).

**Video / image processing:**
- FFmpeg.
- OpenCV.
- ImageMagick.
- Remotion (check license and team/business limits before any commercial distribution).
- Blender.
- ComfyUI (local; model license and PC performance must be checked).

**Social/platform research APIs (read-only research first; no automatic publishing in V1):**
- YouTube Data API and YouTube Analytics API for authorized own-channel analytics.
- Bluesky AT Protocol for permitted public data and account-authorized operations.
- Mastodon API for public and authorized data.
- Reddit API only under current developer terms and data-retention/deletion requirements.
- Twitch Helix API where authorized.
- TikTok APIs only after approval, scopes, and use-case eligibility are verified.
- Meta APIs only for supported account types and approved permissions.

**Analytics / monitoring:**
- Firebase Analytics where appropriate.
- Cloudflare analytics facilities within their current plan limits.
- Matomo / Umami self-hosted options, if the local/hosting resources allow.

### 5.2 MCP development tools (for the coding assistant, not automatically for the deployed app)

Evaluate and configure only when needed:
- Official Supabase MCP — ChatGPT's authorized access to the Supabase operations database.
- GitHub MCP — repository and issue workflows.
- Filesystem MCP — restricted to the NO LIMITS project directory.
- Playwright MCP — UI and browser testing.
- Docker MCP Toolkit / relevant Docker MCP servers — local container administration.
- Exa MCP — research.
- Firecrawl MCP — extraction/research.
- Cloudflare MCP — Cloudflare account resources, with least privilege.
- Context7 MCP — current library/framework documentation.
- Postiz MCP — future, optional; not required while publishing is manual.
- n8n MCP — future, optional; check license and hosting requirements before use.
- Video-editing MCP servers — evaluate code, license, dependencies, and actual render behavior before installation.

Important: MCP tools connected to ChatGPT or Kilo do not automatically become tools inside NO LIMITS MEDIA NETWORK. A deployed app needs its own backend API integration or a deliberately implemented MCP client/runtime. Do not expose a broad MCP server directly to anonymous website users.

---

# PART V — PRODUCT DESIGN AND USER EXPERIENCE

## 6. Visual identity and 3D design direction

The application must look and behave like a high-end professional creative workstation, not a conventional marketing website.

Visual direction:
- Deep graphite / obsidian background.
- Restrained cyan and violet accent lighting.
- Subtle metallic and smoked-glass surfaces.
- Layered depth and precise grid alignment.
- Strong typography and readable data density.
- Controlled motion and polished micro-interactions.
- Real 3D elements where they improve understanding, not decorative 3D everywhere.

Suggested front-end stack:
- React + TypeScript + Vite.
- Three.js + React Three Fiber for selected 3D views.
- Framer Motion for UI motion.
- A consistent component library and design-token system.
- Accessible HTML controls and keyboard navigation.

The user's PC has integrated graphics. Therefore:
- Provide a performance mode that reduces or disables real-time 3D.
- Lazy-load 3D scenes.
- Avoid unnecessary post-processing and high-poly models.
- Use static fallbacks when WebGL is unavailable.
- Respect reduced-motion preferences.
- Keep editing interfaces fast and predictable.

## 7. Application shell

Use four persistent interface regions:

1. **Top bar:** brand, global search, command palette, task status, notifications, project switcher, profile/settings.
2. **Left sidebar:** collapsible, grouped navigation with icons and labels.
3. **Main workspace:** the active module, its toolbar, content area, and contextual actions.
4. **Right inspector:** properties, AI suggestions, metadata, source/licensing information, and settings for the selected item. It must be collapsible.

Add a bottom status/task area where appropriate: provider status, local worker connection, storage usage, render jobs, and background tasks. Do not display invented “online” statuses; use real health checks.

## 8. Main navigation and all required pages

Each entry below must have a real route, page title, page description, working controls, loading state, empty state, error state, and permission-aware actions.

### COMMAND CENTER
- Dashboard
- Activity
- AI Agents
- Task Queue

### DISCOVERY INTELLIGENCE
- Trend Radar
- Search Intelligence
- Content Gaps
- Competitor Research
- Regional Trends
- Global Trends
- Trend Watchlist

### VIRAL LAB
- Viral Opportunities
- Viral Scoring
- Hook Laboratory
- Angle Generator
- Concept Comparison

### SCRIPT STUDIO
- Script Generator
- Story Architect
- Script Editor
- Retention Map
- Dialogue Builder
- Script Versions
- Script Library

### CONTENT FACTORY
- Content Multiverse
- Content Universe
- Campaign Factory

### VISUAL STUDIO
- AI Image Studio
- Image Search
- Visual Director
- Storyboard
- Image Editor
- Image Variations
- Style Library

### VIDEO STUDIO
- Video Generator
- Automatic Editor
- Timeline Editor
- Clip Finder
- Transitions
- Effects
- Subtitle Editor
- Export Settings

### AUDIO STUDIO
- Text-to-Speech
- Voiceover Studio
- Speech-to-Text
- Audio Cleanup
- Sound Design
- Music Library
- Audio Editor

### CONTENT REPURPOSING
- Long-to-Shorts
- Podcast Repurposing
- Article-to-Video
- Document-to-Content
- Quote Extractor
- Carousel Generator
- Video-to-Article

### PLATFORM INTELLIGENCE
- Platform Profiles
- Format Optimizer
- Title Generator
- Description Generator
- Hashtag Research
- Keyword Research
- Metadata Generator

### ENGAGEMENT LAB
- Question Generator
- Poll Generator
- CTA Generator
- Comment Intelligence
- Community Discussion Ideas

### CREATIVE EXPERIMENTS
- Hook A/B Comparison
- Thumbnail Comparison
- Script Variations
- Format Experiments
- Experiment History

### PERFORMANCE INTELLIGENCE
- Analytics Overview
- Retention Analysis
- Engagement Analysis
- Topic Performance
- Hook Performance
- Content Learning
- Manual Metrics Entry

### LIBRARY
- Projects
- Ideas
- Scripts
- Storyboards
- Images
- Videos
- Audio
- Publication Packs
- Licenses and Attributions

### INTEGRATION HUB
- AI Providers
- Search Providers
- Image Providers
- Video Providers
- Audio Providers
- Social APIs
- Analytics APIs
- MCP Registry
- Local Tools
- API Usage and Quotas

### SYSTEM
- Creator Profile
- General Settings
- AI Preferences
- Database Status
- Storage
- Security
- Activity Logs
- About / Version

---

# PART VI — MODULE-BY-MODULE FUNCTIONAL SPECIFICATION

## 9. Command Center / Dashboard

Display:
- Current projects.
- Ideas saved.
- Scripts completed.
- Storyboards in progress.
- Videos rendered.
- Publication packs ready.
- Manual publication records.
- Recent performance entries.
- Active provider health checks.
- Local worker status.
- Running/queued/failed jobs.

Add a 3D “Creative Production Map” showing the actual workflow stages:

`Discovery → Idea → Script → Storyboard → Assets → Edit → Quality Check → Export → Manual Publish → Performance`.

Each node must navigate to the relevant project/module. Do not use fake numeric counts; load real Firebase data or show a helpful empty state.

## 10. Trend Radar Intelligence

Inputs:
- Topic/keyword.
- Industry/category.
- Country/region.
- Language.
- Target platform.
- Time window.
- Audience.
- Research depth.

Categories:
- Technology.
- Music.
- Entertainment.
- Gaming.
- Education.
- Science.
- Business.
- Sport.
- Lifestyle.
- Fashion.
- Culture.
- News/current affairs.
- Health/wellness (informational only; use reputable sources and avoid medical claims).

Results must display:
- Topic/title.
- Source URL and source publisher.
- Publication/observation date.
- Exact query used.
- Geographic/language relevance.
- Evidence of interest (if available).
- Competition estimate with methodology.
- Content-gap hypothesis.
- Platform fit hypothesis.
- Confidence level and explanation.
- Last checked timestamp.

Actions:
- Save to watchlist.
- Compare topics.
- Open source.
- Generate idea.
- Generate campaign brief.
- Export research report.

A trend must never be described as emerging or growing without dated evidence. Clearly separate observed data from AI interpretation.

## 11. Viral Opportunity Engine

This is a core module.

Input form:
- Subject or rough idea.
- Objective (discovery, education, entertainment, discussion, awareness, portfolio, product information).
- Audience.
- Country/region.
- Language.
- Platform.
- Content type (short video, long video, image, carousel, article, podcast, audio, live concept).
- Tone (documentary, humorous, serious, emotional, curious, explanatory, experimental, etc.).
- Desired duration or length.
- Creativity level.
- Source requirements / evidence requirement.
- Available production resources.

Output several meaningfully different concepts, each with:
- Working title.
- Core idea.
- Unique angle.
- Intended audience.
- Audience problem/interest.
- Hook options.
- Narrative mechanism.
- Emotional or informational value.
- Reason to watch/share/comment (not manipulative).
- Novelty assessment.
- Search/demand evidence when available.
- Saturation/competition estimate.
- Platform fit.
- Production complexity.
- Required assets.
- Factual claims to verify.
- Source list.
- Estimated production time range.
- Transparent score breakdown.

Scoring dimensions (configurable, not a guaranteed viral probability):
- Audience relevance.
- Evidence of interest/demand.
- Novelty / differentiation.
- Hook clarity and curiosity.
- Narrative potential.
- Shareability rationale.
- Platform suitability.
- Production feasibility.

Display score methodology and confidence. Do not simply label an idea “viral”.

Actions:
- Generate alternative concepts.
- Improve concept.
- Compare selected concepts.
- Save to project.
- Build script.
- Build campaign.
- Create content multiverse.

## 12. Hook Laboratory

Generate categories:
- Curiosity.
- Mystery.
- Storytelling.
- Educational.
- Demonstration.
- Question.
- Surprise.
- Comparison.
- Discovery.
- Emotional.
- Contrarian (with factual fairness; do not fabricate claims).

Hook analysis:
- Clarity.
- Specificity.
- Curiosity.
- Credibility.
- Relevance to the final content.
- Originality.
- Audience fit.

Support side-by-side comparison, editing, versioning, and selection. Do not claim A/B test results until real audience tests have occurred.

## 13. Script Studio

Inputs:
- Idea/concept.
- Audience.
- Platform.
- Target duration.
- Language.
- Narrative style.
- Tone.
- Required facts and sources.
- Desired number of scenes.
- CTA preference.

Script structure options:
- Hook.
- Context.
- Central question/problem.
- Development.
- Evidence/example.
- Turning point/revelation.
- Payoff/conclusion.
- CTA.

Include:
- Rich text editor.
- Scene-by-scene script view.
- Voiceover/dialogue distinction.
- Estimated speaking time based on configurable speaking rate.
- Source/reference panel.
- Inline AI improvement suggestions.
- Version history and comparison.
- Autosave and manual save.
- Export as TXT, Markdown, PDF (if implemented), and production brief.

Retention Map is a narrative quality estimate, not measured audience retention. It must identify slow sections, repetition, unclear transitions, missing context, weak payoff, and unsupported claims.

## 14. Content Multiverse

One source idea can branch into independent creative treatments:
- Documentary.
- Storytelling.
- Educational explainer.
- Animation concept.
- Short vertical video.
- Long-form video.
- Carousel.
- Podcast.
- Article.
- Interview outline.
- Visual essay.

Use a graph visualization that links derivatives to the original idea. Allow the user to branch, compare, merge notes, and preserve attribution/source lineage.

## 15. AI Visual Studio / Visual Director

Provide:
- Prompt-to-image interface through configured providers.
- Image search across licensed/public collections.
- Style presets.
- Aspect-ratio selection.
- Composition, camera framing, perspective, lighting, palette, atmosphere, and subject controls.
- Multiple variants when provider quotas allow.
- Edit/variation workflows if supported by the provider.
- Asset metadata and source/licence tracking.

Do not present a search result as AI-generated. Label each asset as `Generated`, `Found`, `User uploaded`, or `Edited`.

Visual Director converts a script into a scene plan. Each scene contains:
- Scene ID and number.
- Narrative purpose.
- Description.
- Shot type.
- Camera movement suggestion.
- Composition.
- Lighting.
- Palette.
- Characters/objects.
- Background.
- Image prompt.
- Video prompt (only if a video model is configured).
- Audio/sound requirements.
- Duration estimate.
- Continuity notes.

## 16. Storyboard Studio

Views:
- Storyboard grid.
- Scene list.
- Timeline.
- Scene details inspector.

Actions:
- Add/remove/duplicate scene.
- Reorder scene.
- Replace visual.
- Edit script/voiceover.
- Adjust scene duration.
- Add transition note.
- Regenerate prompt.
- Preview sequence.

All edits must save to Firebase and keep a revision history.

## 17. Video Production Studio

Build a real editing workflow, not a static mock-up.

Editor layout:
- Media bin.
- Video preview.
- Properties inspector.
- Multi-track timeline.
- Video/audio/text/effects tracks.
- Export panel.

Features, implemented progressively:
- Import media.
- Trim and split.
- Arrange clips.
- Crop and resize.
- Set aspect ratio.
- Add images and B-roll.
- Add title/text overlays.
- Add and adjust subtitles.
- Add audio and control volume.
- Synchronize audio.
- Add supported transitions.
- Set playback speed.
- Preview a low-resolution proxy.
- Export final file.

Use FFmpeg in a separate local processing worker or another persistent rendering service. Do not run long renders in a normal Cloudflare Worker request. Represent renders as jobs with states: `queued`, `running`, `completed`, `failed`, `cancelled`. Support retries, progress updates where measurable, logs without secrets, output validation, and disk-space checks.

The user's PC is CPU-first with integrated graphics and 16 GB RAM. Default to low/medium proxy settings, moderate output resolutions, chunking, and conservative parallelism.

## 18. Audio Studio

Features:
- Speech-to-text transcription.
- Language detection.
- Timestamped segments.
- Subtitle generation.
- Text-to-speech using configured local or API providers.
- Voiceover recording/import.
- Audio cleanup and normalization.
- Noise reduction where supported.
- Music/SFX library with licence metadata.
- Timeline synchronization.

Never clone or imitate a real person's voice without authorization. Record the model/voice used and its usage terms.

## 19. Content Repurposing

Input types:
- Long video.
- Audio/podcast.
- Article/URL.
- PDF/document.
- Image.
- Presentation.

Transform into:
- Short clip candidates.
- Quote cards.
- Carousel outline.
- Educational post.
- Article.
- Script.
- Podcast notes.
- Short-form story.

Clip Finder must show exact timestamps and why each candidate segment was selected. The user must preview and approve cuts. Do not claim a segment will go viral.

## 20. Platform Format Intelligence

Create versioned platform profiles for TikTok, YouTube, Instagram, Facebook, X, Threads, Reddit, Pinterest, Twitch, Discord, Telegram, Mastodon, Bluesky, and LinkedIn.

Each profile can contain:
- Supported aspect ratios.
- Resolution recommendations/limits.
- Supported file types/codecs.
- Duration limits/recommendations.
- File-size limits.
- Title/description limits.
- Hashtag/caption guidance.
- Thumbnail requirements.
- Content policy notes.
- Last-verified date and official documentation source.

Never hard-code changing platform limits without recording the source and date. If not verified, mark the value `Needs verification`.

For each selected platform, generate a distinct publication pack:
- Video/image export profile.
- Title.
- Description/caption.
- Hashtags (only relevant, not excessive).
- Keywords.
- CTA.
- Engagement question.
- First-comment suggestion if useful.
- Thumbnail.
- Alt text where useful.
- Recommended date/time suggestion (label as suggestion, not guarantee).

## 21. Engagement Lab

Generate content-specific:
- Open questions.
- Experience questions.
- Opinion prompts.
- Comparison questions.
- Poll options.
- Quiz questions.
- Constructive discussion prompts.
- CTA variants.
- Comment-reply drafts.

Questions must match the content and invite genuine participation. Do not generate spam, deceptive engagement bait, or repetitive engagement farming.

## 22. Creative Experiments

Create experiments with:
- Hypothesis.
- Variants.
- Target platform.
- Intended audience.
- Primary metric.
- Secondary metrics.
- Start/end date.
- Sample notes.
- Outcome.
- Confidence/limitations.

Allow comparison of hooks, thumbnails, scripts, formats, and narrative structures. Pre-publication scores are predictions; post-publication results must come from actual entered or authorized metrics.

## 23. Performance Intelligence

First release uses manual entry. Record:
- Platform.
- Content ID/link.
- Publication date/time.
- Views/reach/impressions, clearly distinguished.
- Likes/reactions.
- Comments.
- Shares.
- Saves.
- Watch time / average view duration.
- Retention metrics where available.
- Profile visits/clicks/follows where available.
- Optional campaign conversion fields.

Analytics pages:
- Content overview.
- Best-performing content.
- Lowest-performing content.
- Hook comparisons.
- Topic comparisons.
- Format comparisons.
- Audience response.
- Historical trends.

Every chart must show its data range, source, and whether values are manually entered or API-obtained. Never invent missing metrics.

## 24. Content Universe

Create a visual graph of relationships between:
- Projects.
- Briefs.
- Research sources.
- Trends.
- Ideas.
- Scripts.
- Storyboards.
- Assets.
- Videos.
- Publication packs.
- Performance records.

The graph must be navigable and useful, with search/filter and a non-3D list fallback.

## 25. Campaign Factory

Create an end-to-end campaign workspace.

A campaign contains:
- Objective.
- Brief.
- Target audience.
- Region/language.
- Key message.
- Research sources.
- Concepts.
- Scripts.
- Storyboards.
- Assets.
- Platform variants.
- Publication packs.
- Manual publication log.
- Performance records.

Views:
- Kanban.
- Calendar.
- List.
- Campaign map.

Suggested workflow:
`Idea → Research → Concept → Approved → Script → Storyboard → Production → Quality Review → Ready to Export → Manually Published → Analyzed`.

User approval is required before any irreversible or external action.

## 26. Export Center / Manual publishing

The first release does not publish automatically and does not require social-account OAuth.

Each publication pack should include:
- Final video/image.
- Thumbnail.
- Title.
- Description/caption.
- Hashtags.
- Keywords.
- Question/CTA.
- Platform format settings.
- Source/licence details.
- Manual posting checklist.

Allow individual downloads and ZIP export. Record a manual publication date/link after the user publishes. Do not claim that publication occurred until the user records it or an authorized source confirms it.

---

# PART VII — AI ORCHESTRATION

## 27. NO LIMITS AI ORCHESTRATOR

Create an orchestration layer that routes work to specialized agents. Initially implement simple, inspectable workflows rather than uncontrolled autonomous chains.

Agents:
- Research Agent.
- Trend Agent.
- Opportunity Agent.
- Viral Analysis Agent.
- Hook Agent.
- Script Agent.
- Storytelling Agent.
- Visual Director Agent.
- Image Agent.
- Video Planning Agent.
- Audio Agent.
- Subtitle Agent.
- Localization Agent.
- Engagement Agent.
- Platform Adaptation Agent.
- Quality Control Agent.
- Campaign Agent.
- Performance Agent.
- Optimization Agent.

Each agent must define:
- Purpose.
- Input schema.
- Output schema.
- Allowed providers/tools.
- Tool permissions.
- Timeout and retry policy.
- Cost/quota budget.
- Error behavior.
- Human approval checkpoints.

Use structured JSON outputs with schema validation. If a model returns malformed data, retry with bounded attempts and then present a useful error. Record provider/model name and time, but do not log secrets or unnecessary personal data.

## 28. Provider routing and fallback

Create provider adapters rather than coding provider-specific logic directly into UI components.

Each task chooses a compatible provider based on:
- Task capability.
- Current availability.
- Free quota remaining (when known).
- Latency and output quality observations.
- User preference.
- Commercial-use terms.
- Data/privacy requirements.

If a provider is unavailable, show alternatives. Never silently send private content to a different provider without the user's configured privacy preference.

Gemini must remain in the planned provider catalogue. Verify current account eligibility and quota before activation. Do not remove Gemini simply because an earlier availability/age assumption was incorrect.

---

# PART VIII — SECURITY, PRIVACY, AND GOVERNANCE

## 29. Authentication and access

- Use Firebase Authentication as the single app-user authentication system for V1.
- Use Firestore Security Rules with default-deny access.
- Validate ownership on every read/write.
- Protect Cloudflare Worker endpoints with verified Firebase ID tokens or an equivalent server-verified session.
- Do not trust user IDs supplied only in request bodies.
- Use rate limiting for expensive AI operations and upload endpoints.
- Restrict file type, size, and content as appropriate.
- Use signed or short-lived R2 upload/download URLs where required.

## 30. Secrets

Store private values only in Cloudflare Worker Secrets or the provider's recommended secure store:
- Gemini API key.
- Tavily/Exa/other provider keys.
- Firebase server credentials only if truly required; prefer Firebase client config plus Firestore Rules for ordinary client operations.
- Supabase server credentials only if a future Worker endpoint genuinely needs Supabase.
- Other OAuth/API secrets if approved in a future version.

Never place service-role keys in frontend variables, GitHub, Firestore, public documents, or browser storage.

## 31. Supabase MCP safety

When ChatGPT is connected to Supabase MCP:
- Begin with read-only inspection.
- Use only the designated Supabase project.
- Never infer a project reference or database from old unrelated projects.
- Confirm the active project and environment before changes.
- No deletions, production changes, destructive SQL, or secret modifications without explicit authorization.
- Verify each operation and retain non-secret evidence.

## 32. Content, rights, and trust

- Preserve source URLs and asset attribution.
- Track licenses and restrictions.
- Do not reuse copyrighted content without permission or a valid legal basis.
- Do not imply that AI-generated material is documentary evidence.
- Clearly mark fictional/simulated material.
- Verify factual claims before export when the user requests factual content.
- Provide content moderation and safety checks appropriate to the subject and platform.

---

# PART IX — DEVELOPMENT PHASES AND ACCEPTANCE TESTS

## 33. Build in phases (mandatory)

Do not ask the builder to complete the entire platform in one unverified generation pass.

### Phase 0 — Inspect and plan
- Inspect the existing repository and package versions.
- Identify whether it is Vite/React or another framework.
- Document current files and existing work.
- Confirm Firebase project/integration state.
- Do not overwrite existing Firebase configuration.
- Produce architecture plan and route map.
- Identify incompatible dependencies before installing anything.

Acceptance: build plan and file inventory exist; no existing user data or config has been deleted.

### Phase 1 — Application shell and 3D design system
- React/TypeScript base.
- Cloudflare Workers/Vite integration.
- Main layout, sidebar, topbar, inspector, task tray.
- Design tokens, typography, icon system.
- 3D primitives for Dashboard/Trend Radar/Content Universe.
- Responsive layout and reduced-motion mode.
- All routes registered with functional page skeletons and explicit “not implemented yet” labels where applicable.

Acceptance: app builds; navigation works; no decorative button falsely claims completion; WebGL fallback works.

### Phase 2 — Firebase setup and persistence
- Confirm AI Studio has connected the intended Firebase project.
- Configure Firebase Auth and Firestore.
- Implement Firestore collections for projects, ideas, scripts, assets metadata, and publication packs only as needed.
- Add strict Security Rules and test owner isolation.
- Add data validation, timestamps, and schema versioning.

Acceptance: sign-in works; create/read/update/delete of a test project works under ownership rules; a different user cannot access it; no public test rules.

### Phase 3 — Supabase operations database
- Do not create or modify Supabase unless the user connects Supabase MCP and confirms the intended project.
- Inspect the project read-only first.
- Create the provider/integration registry schema in a development branch or approved non-production environment.
- Add migrations, indexes, and RLS where applicable.
- Do not copy Firebase user data into Supabase.

Acceptance: schema documented; MCP access scoped; no secrets stored; destructive operations absent.

### Phase 4 — Integration Hub
- Build provider catalogue UI.
- Add statuses and verification evidence.
- Add provider test actions only for configured services.
- Add quotas, pricing, license, and region fields.
- Seed only verified public metadata; mark unknown values `NOT_TESTED`.

Acceptance: user can see which integrations are truly available, conditional, unavailable, or not tested.

### Phase 5 — Trend Radar
- Search provider adapters.
- Query forms and filters.
- Source citations and date metadata.
- Save and compare findings.
- Content-gap hypotheses.

Acceptance: results show real sources and clear timestamps; empty/unavailable sources are handled honestly.

### Phase 6 — Viral Opportunity and Hook Laboratory
- Idea input.
- Concept generation.
- Scoring methodology.
- Hook variants.
- Comparisons and saving.

Acceptance: generated ideas are distinct; scores have visible methodology; no “guaranteed viral” claims.

### Phase 7 — Script Studio and Content Multiverse
- Script editor and versions.
- Story architecture.
- Retention quality estimate.
- Branching content concepts.

Acceptance: save/reopen/edit/version/compare works with persistent Firebase data.

### Phase 8 — Visual Studio and Storyboard
- Image provider adapters.
- Openverse/Wikimedia search where accessible.
- License attribution capture.
- Scene/storyboard CRUD.

Acceptance: images are labelled by origin; attribution persists; scene reordering works.

### Phase 9 — Audio and local worker
- Local worker protocol.
- Faster-Whisper installation/health check.
- FFmpeg health check.
- Audio transcription and subtitle generation.
- Job status and error handling.

Acceptance: a small test audio file transcribes; a test job reports correct status; worker access is not publicly exposed.

### Phase 10 — Video editing and rendering
- Media import.
- Timeline state model.
- Preview proxies.
- FFmpeg render pipeline.
- Export profiles.
- Retry/cancel/logging.

Acceptance: one short sample project exports a real playable video; file integrity and audio sync verified.

### Phase 11 — Repurposing and platform adaptation
- Long-to-short candidate segments.
- Captions/descriptions/hashtags.
- Per-platform profiles with source/date.
- Manual publishing packs.

Acceptance: downloads work; each pack contains its actual files and metadata; no auto-publishing.

### Phase 12 — Engagement, experiments, performance
- Questions, polls, CTA generator.
- Experiment records.
- Manual metrics entry.
- Performance comparisons.

Acceptance: analytics distinguish entered metrics from fetched metrics; no fake data.

### Phase 13 — Campaign Factory, Content Universe, AI orchestration
- Campaign workflows.
- Graph of related creative items.
- Agent orchestration with structured contracts.
- Human approval controls.

Acceptance: an example campaign can move from brief through script, assets, export pack and manual performance entry.

### Phase 14 — Cloudflare deployment and security review
- Configure Cloudflare Workers + Static Assets.
- Configure Worker secrets.
- Configure R2 and queues only if used.
- Deploy via Cloudflare Workers Builds/GitHub.
- Test production auth, Firestore rules, upload/download security, Worker rate limits, and error logs.

Acceptance: production URL works; authenticated data is private; no secrets in client bundle; build and tests pass.

## 34. Definition of done for every module

A module is not complete until:
- Its route and navigation work.
- Inputs validate.
- Loading, empty, success, and error states exist.
- Data saves and reloads correctly.
- API errors are handled.
- The user can cancel or retry long operations where appropriate.
- No sample/demo data is presented as live data.
- Core behavior has automated tests or a recorded manual test.
- Documentation says what is supported and what is not.

## 35. Required final report after each phase

At the end of every phase, provide:
1. Files created/changed.
2. Dependencies added and why.
3. Routes/modules completed.
4. Database changes and migrations.
5. Security rules changed and test results.
6. Build/test result with actual command output summary.
7. Known limitations.
8. Integrations requiring credentials or approval.
9. Exact next phase.

Do not continue silently after a failed build or failed security test.

---

# PART X — FIRST PROMPT TO GIVE GOOGLE AI STUDIO BUILD

Paste the following prompt first. Do not ask AI Studio to implement every module immediately.

```text
We are building NO LIMITS MEDIA NETWORK using the attached MASTER BUILD SPECIFICATION v2. Treat that specification as the governing product and architecture document.

Important architecture decisions:
1. Cloudflare replaces Netlify completely. Use React + TypeScript + Vite with Cloudflare Workers and Static Assets, Wrangler, and the official Cloudflare Vite plugin.
2. Firebase/Cloud Firestore plus Firebase Authentication is the application runtime database and auth system. Use the Firebase integration available in Google AI Studio Build to connect the intended Firebase project. Do not create duplicate Firebase projects or duplicate Firestore databases.
3. Supabase/PostgreSQL is a separate assistant-managed operations database that ChatGPT will manage through the official Supabase MCP after the user explicitly connects it. Do not create or access Supabase from AI Studio. Do not duplicate Firebase user/project/content records into Supabase.
4. No Netlify, no Netlify Functions, no Netlify configuration.
5. Manual publishing only in the first release. Do not implement automatic social publishing or require Postiz/Tailscale for the initial product.
6. Keep all API keys on the server. Do not expose secrets in React, browser storage, or GitHub.
7. Free-tier/local/open-source options first; record current quota, payment requirement, region availability, commercial terms, and last verification for each provider.
8. Build a real professional application, not a landing page, mockup, or nonfunctional dashboard.
9. Design must be high-end spatial/3D but optimized for integrated graphics: use Three.js/React Three Fiber selectively, lazy loading, reduced-motion and WebGL fallback.

FIRST TASK ONLY: execute Phase 0 and Phase 1 of the specification.

Step A: Inspect the existing repository, package.json, framework versions, current files, Firebase integration state, and any existing user data/configuration. Do not overwrite or delete existing work.

Step B: Report the proposed Cloudflare-compatible architecture and file structure. Explicitly explain how Firebase will be used by the app and how Supabase remains separately managed by ChatGPT MCP. Confirm that the two databases have distinct ownership and no accidental dual writes.

Step C: Implement the application shell: React/TypeScript/Vite structure, Cloudflare Workers + Static Assets configuration, Wrangler configuration, top navigation, collapsible sidebar, main workspace, contextual inspector, global search shell, notifications/task queue shell, design tokens, responsive layout, reduced-motion mode, and a small optimized 3D scene for the dashboard.

Step D: Register all routes in the specification. For modules not yet implemented, show a professional, honest “Not implemented yet” state. Do not create fake working buttons or fake data.

Step E: Run the actual build and available tests. Fix errors before reporting completion.

Do not implement Trend Radar or the other product engines yet. Do not connect social APIs. Do not create Supabase tables. Do not deploy to production until the user reviews the build report.

At the end, report the file structure, changes, dependencies, routes, build result, Firebase status, Cloudflare configuration, known limitations, and next phase.
```

---

# PART XI — CURRENT DECISIONS SUMMARY

| Decision | Current rule |
|---|---|
| Product | NO LIMITS MEDIA NETWORK |
| First user | Owner / personal creator workflow |
| Builder | Google AI Studio Build |
| Hosting | Cloudflare Workers + Static Assets |
| Code management | GitHub |
| App database | Firebase / Firestore (AI Studio integration) |
| Assistant operations database | Supabase / PostgreSQL (ChatGPT via Supabase MCP, after connection) |
| Third primary database | Not allowed by default (no D1 as a competing primary DB) |
| Media binary storage | Cloudflare R2 candidate; verify free quota before activation |
| AI | Gemini retained; other free/local providers as verified alternatives |
| Image search | Openverse / Wikimedia first; others only after key/license verification |
| Transcription | Faster-Whisper local candidate |
| Video processing | FFmpeg local worker |
| Social publishing | Manual only in V1 |
| Postiz | Optional future publishing integration; not required for V1 |
| Tailscale | Temporary/local connectivity tool, not production hosting |
| Netlify | Removed from architecture |
| Commercial launch | Only after real features, security, rights, and tests are complete |

**End of Master Build Specification v2.**


---

# ANNEXE — NO_LIMITS_MEDIA_NETWORK_MASTER_PRODUCT_SPEC_v3.md

# NO LIMITS MEDIA NETWORK
# MASTER PRODUCT & INTERFACE SPECIFICATION — VERSION 3.0

**Version:** 3.0  
**Date:** 29 novembre 2026  
**Nature du produit :** logiciel professionnel d'intelligence créative et de production multimédia assistée par IA  
**Premier utilisateur :** le propriétaire du projet, en usage personnel  
**Publication :** manuelle uniquement dans la première version  
**Constructeur :** Google AI Studio Build  
**Hébergement web :** Cloudflare Workers + Static Assets  
**Code source :** GitHub  
**Base applicative AI Studio :** Firebase Authentication + Cloud Firestore  
**Base technique gérée avec ChatGPT :** Supabase PostgreSQL via Supabase MCP, après autorisation explicite  
**Stockage des fichiers :** Cloudflare R2, sous réserve de quotas et de configuration  
**Traitement multimédia lourd :** worker local Windows au départ, séparé du site web  
**Priorité budgétaire :** gratuit, open source et local d'abord ; aucune dépendance payante obligatoire pour le MVP.

---

# 0. INSTRUCTION DE LECTURE ET CORRECTION DE DIRECTION

Cette version remplace les directions visuelles trop abstraites de la version précédente.

## 0.1 Ce que le produit n'est PAS

NO LIMITS MEDIA NETWORK ne doit pas ressembler :
- à un jeu vidéo ;
- à un tableau de bord de vaisseau spatial ;
- à un univers virtuel avec des planètes flottantes ;
- à un écran rempli de néons, de particules et de boules 3D ;
- à une landing page marketing avec quelques boutons ;
- à une maquette composée de cartes décoratives sans fonctions ;
- à un chatbot placé au centre d'une page ;
- à une suite de pages génériques qui affichent toutes les mêmes blocs.

## 0.2 Ce que le produit DOIT être

Il doit ressembler à un véritable logiciel professionnel de création et de production numérique, avec le niveau de finition et de rigueur d'une suite créative de bureau :
- un environnement de travail structuré ;
- des menus et sous-menus cohérents ;
- des outils spécialisés par tâche ;
- des éditeurs adaptés au contenu ;
- des tableaux, filtres, formulaires, inspecteurs et timelines ;
- des panneaux de propriétés ;
- des bibliothèques de médias ;
- des historiques de versions ;
- des files de tâches et états de traitement ;
- des paramètres réels ;
- des exports téléchargeables ;
- des messages d'erreur exploitables ;
- des sauvegardes persistantes.

La référence visuelle est celle d'une **suite professionnelle de création et de production**, pas d'un jeu.

## 0.3 Sens exact de « qualité 3D »

La qualité recherchée correspond à une interface web avec une profondeur visuelle soignée : surfaces superposées, éclairage discret, ombres fines, relief subtil, transitions fluides, visualisations volumétriques utiles et prévisualisations immersives.

La 3D ne doit jamais remplacer l'ergonomie habituelle d'un logiciel. Les tâches de travail restent présentées dans des panneaux, listes, tables, éditeurs et timelines faciles à comprendre.

**Règle absolue : 90 % de l'interface est une interface professionnelle 2D très soignée ; la 3D est utilisée avec retenue sur quelques vues où elle apporte une réelle valeur.**

---

# PARTIE I — VISION DU PRODUIT

## 1. Mission

Construire un logiciel qui accompagne un créateur depuis une idée initiale jusqu'à un contenu multimédia terminé, adapté aux différentes plateformes, prêt à être publié manuellement et analysé après publication.

Le parcours principal est :

**Découvrir → Rechercher → Identifier une opportunité → Concevoir une idée → Écrire un script → Préparer les scènes → Trouver ou générer les médias → Monter → Vérifier la qualité → Adapter aux plateformes → Exporter un dossier de publication → Publier manuellement → Saisir les résultats → Apprendre.**

La valeur centrale du produit est la coordination de toutes ces étapes dans un même espace et la réutilisation des apprentissages d'un contenu vers les suivants.

## 2. Premier cas d'usage

La première version est construite pour un seul créateur qui veut :
1. découvrir des idées de contenu ;
2. rechercher des sujets et sources fiables ;
3. évaluer le potentiel créatif d'une idée ;
4. générer et améliorer des scripts ;
5. créer des storyboards ;
6. rechercher ou générer des visuels ;
7. monter des vidéos ;
8. fabriquer plusieurs variantes d'un contenu ;
9. adapter chaque version à une plateforme ;
10. obtenir titres, descriptions, hashtags, mots-clés, CTA et questions ;
11. télécharger tous les fichiers ;
12. publier manuellement ;
13. saisir les statistiques réelles ;
14. utiliser les résultats pour améliorer les productions suivantes.

Ne pas construire immédiatement une plateforme multi-clients complexe. Les données doivent néanmoins être organisées avec un identifiant utilisateur afin qu'une évolution future reste possible.

## 3. Principes non négociables

- Pas de bouton décoratif : chaque commande doit fonctionner ou être clairement marquée « indisponible / à développer ».
- Pas de données fictives présentées comme réelles.
- Pas de tendances, citations, statistiques, licences ou résultats inventés.
- Toute recherche externe conserve les URL, la source, les dates et les limites d'accès.
- Toute génération indique le modèle ou le fournisseur utilisé.
- Tout média possède une origine et un statut de licence.
- Toute tâche longue possède un état persistant.
- Toute création importante est sauvegardée et versionnée.
- L'utilisateur peut modifier le résultat de l'IA avant de le valider.
- Les publications sont MANUELLES dans le MVP ; ne pas lancer d'API de publication sociale.
- Aucun abonnement payant ne doit être requis pour le parcours de base du MVP.
- Toute intégration doit être vérifiée, avec disponibilité depuis le Cameroun, quota, prix, licence et conditions commerciales documentés.
- Ne jamais prétendre qu'un contenu sera viral. Le produit évalue des signaux et des hypothèses, pas une garantie de vues.

---

# PARTIE II — DIRECTION VISUELLE ET UX PROFESSIONNELLE

## 4. Direction artistique exacte

### 4.1 Références de qualité

L'interface doit évoquer une combinaison cohérente de :
- logiciel professionnel de montage vidéo ;
- suite de création graphique ;
- outil de gestion de projet ;
- studio de production multimédia ;
- plateforme d'analyse de données.

Le résultat doit paraître sérieux, précis, premium, dense mais lisible.

### 4.2 Interdictions visuelles

Ne pas utiliser :
- objets 3D flottants sans fonction ;
- avatars animés dans le dashboard ;
- planètes, galaxies, portails, vaisseaux ou tunnels spatiaux ;
- arrière-plans animés derrière les éditeurs ;
- gros halos lumineux autour de tous les boutons ;
- cartes géantes avec beaucoup d'espace vide ;
- typographie futuriste difficile à lire ;
- animations qui ralentissent les tâches ;
- effets de parallaxe permanents ;
- mini-jeux ou mécaniques de gamification ;
- métriques fictives uniquement pour remplir les écrans.

### 4.3 Palette et thèmes

Thème sombre par défaut :
- fond principal : graphite très sombre `#111318` ;
- surface principale : `#191D24` ;
- surface secondaire : `#202631` ;
- séparateurs : `#303846` ;
- texte principal : `#F1F4F8` ;
- texte secondaire : `#A7B0BE` ;
- accent principal : cyan sobre `#48C7D9` ;
- accent secondaire : violet modéré `#9274E8` ;
- succès : vert `#36B37E` ;
- avertissement : ambre `#E5A642` ;
- erreur : rouge `#E05D63`.

Le cyan et le violet servent à hiérarchiser des actions ou des visualisations, pas à éclairer tous les éléments.

Prévoir un thème clair professionnel dans une phase ultérieure, mais les tokens doivent le permettre dès le début.

### 4.4 Typographie

- Police UI : Inter, Geist ou équivalent lisible.
- Titres : poids 600/650, sans effet décoratif.
- Texte : 14–16 px selon densité.
- Métadonnées : 12–13 px, contraste suffisant.
- Chiffres de tableaux : chiffres tabulaires lorsque possible.
- Limiter les capitales intégrales aux petits libellés et états.

### 4.5 Espacement et grille

- Base d'espacement : multiples de 4 px.
- Rayon des contrôles : 6–10 px ; éviter les formes pilule partout.
- Bordures : fines et discrètes.
- Ombres : courtes et réalistes.
- Alignements stricts sur une grille.
- Éviter les cartes surdimensionnées.
- Utiliser des tableaux denses quand la tâche consiste à comparer beaucoup d'éléments.

## 5. Gabarit exact de l'application de bureau

Référence pour un écran 1440 × 900 :

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ TOP BAR — 60 px                                                             │
│ Logo | Project breadcrumb | Global search | Job status | Help | Profile     │
├──────────────┬───────────────────────────────────────────────┬──────────────┤
│ LEFT NAV     │ PAGE HEADER                                  │              │
│ 248 px       │ Breadcrumb                                   │              │
│              │ Title + description                          │ INSPECTOR    │
│ grouped      │ Primary action                               │ 300–320 px   │
│ navigation   ├───────────────────────────────────────────────┤ collapsible  │
│              │ TOOLBAR / FILTERS                             │              │
│              ├───────────────────────────────────────────────┤              │
│              │ MAIN WORK AREA                                │ Properties   │
│              │ table / editor / timeline / gallery           │ Context      │
│              │                                               │ AI hints     │
│              │                                               │ Metadata     │
├──────────────┴───────────────────────────────────────────────┴──────────────┤
│ BOTTOM STATUS STRIP — 26 px (optional, context-aware)                      │
└─────────────────────────────────────────────────────────────────────────────┘
```

Dimensions et comportements :
- Top bar : 60–64 px, fixe.
- Sidebar : 248 px ouverte, 68 px réduite.
- Inspector : 320 px, rétractable.
- Main workspace : largeur fluide, avec une largeur minimale lisible.
- Page header : 72–96 px selon le module.
- Toolbar : 44–56 px.
- Contenu : scroll indépendant du menu principal.
- Les modales importantes sont centrées et de taille contrôlée.
- Les panneaux latéraux s'ouvrent sans déplacer brutalement toute la page.

Pour les écrans 1280 px, l'inspector peut se fermer par défaut. En dessous de 900 px, l'application passe en navigation compacte. Sur mobile, les éditeurs complexes doivent proposer une vue simplifiée ; ne pas prétendre que le montage multipiste est pleinement confortable sur téléphone.

## 6. Top bar — éléments précis

De gauche à droite :
1. logo typographique « NO LIMITS » et petit libellé « MEDIA NETWORK » ;
2. fil d'Ariane du module et du projet ;
3. champ global « Search projects, scripts, media… » ;
4. icône de recherche / raccourci `Ctrl+K` ;
5. indicateur de tâches en cours ;
6. centre de notifications ;
7. aide/documentation ;
8. menu du profil et des paramètres.

La barre ne doit pas afficher de compteur ou de statut inventé. Chaque indicateur doit venir d'une vraie donnée.

## 7. Sidebar — hiérarchie et comportement

La sidebar est organisée en groupes repliables. Chaque entrée possède une icône cohérente, un libellé et un état actif évident.

Ordre :
1. Overview
2. Discovery
3. Viral Lab
4. Script Studio
5. Content Factory
6. Visual Studio
7. Video Studio
8. Audio Studio
9. Repurposing
10. Platform Intelligence
11. Engagement Lab
12. Experiments
13. Performance
14. Library
15. Export Center
16. Integrations
17. Settings

Ne pas afficher 50 liens simultanément. Les groupes s'ouvrent et se ferment. Le dernier état de la sidebar est mémorisé.

## 8. Comportement standard de toutes les pages

Chaque page doit avoir les éléments suivants lorsqu'ils sont pertinents :
- fil d'Ariane ;
- titre explicite ;
- phrase courte décrivant le travail possible ;
- action principale visible ;
- actions secondaires dans un menu ;
- filtres et recherche ;
- zone de travail adaptée à la tâche ;
- panneau de propriétés rétractable ;
- état de chargement ;
- état vide avec explication et bouton d'action ;
- état d'erreur avec cause lisible et action de reprise ;
- état de succès ;
- autosave / sauvegarde explicite selon le contenu ;
- historique lorsque le résultat est versionné.

Une page ne doit jamais afficher un spinner sans fin. Toute tâche longue doit présenter progression, état, dernière mise à jour, bouton Annuler si possible et détails de l'erreur.

---

# PARTIE III — NAVIGATION ET CARTOGRAPHIE DES ÉCRANS

## 9. Navigation principale détaillée

### 9.1 WORKSPACE
- Dashboard
- My Projects
- Recent Work
- Activity
- Task Queue

### 9.2 DISCOVERY INTELLIGENCE
- Trend Radar
- Search Intelligence
- Content Gap Finder
- Topic Research
- Competitor Content Review
- Regional Trends
- Global Trends
- Saved Searches
- Trend Watchlist

### 9.3 VIRAL LAB
- Viral Opportunity Generator
- Viral Opportunity Library
- Hook Laboratory
- Angle Generator
- Audience Fit Analysis
- Concept Comparison
- Viral Score Methodology

### 9.4 SCRIPT STUDIO
- New Script
- Script Generator
- Story Architect
- Script Editor
- Retention Map
- Dialogue Builder
- Script Versions
- Script Library

### 9.5 CONTENT FACTORY
- Content Multiverse
- Content Series
- Content Universe
- Campaign Factory
- Campaign Calendar

### 9.6 VISUAL STUDIO
- Image Search
- Image Generation
- Visual Director
- Storyboard
- Image Editor
- Image Variations
- Style Presets
- Asset Review

### 9.7 VIDEO STUDIO
- Video Projects
- Clip Finder
- Auto Edit
- Timeline Editor
- Subtitle Editor
- Audio Sync
- Effects and Transitions
- Export Settings

### 9.8 AUDIO STUDIO
- Transcription
- Voiceover
- Text-to-Speech
- Audio Cleanup
- Sound Effects
- Audio Library
- Audio Editor

### 9.9 REPURPOSING
- Long Video to Shorts
- Podcast to Clips
- Article to Video
- PDF to Content
- Interview Repurposing
- Quote Extractor
- Carousel Generator
- Video to Article

### 9.10 PLATFORM INTELLIGENCE
- Platform Directory
- Format Profiles
- Title Generator
- Description Generator
- Hashtag Research
- Keyword Research
- CTA Generator
- Publication Checklist

### 9.11 ENGAGEMENT LAB
- Question Generator
- Poll Generator
- Discussion Ideas
- Comment Theme Analysis
- Community Prompts

### 9.12 EXPERIMENTS
- Hook Comparison
- Thumbnail Comparison
- Script Variants
- Format Experiments
- Experiment Reports

### 9.13 PERFORMANCE
- Performance Overview
- Manual Metrics Entry
- Content Comparison
- Hook Performance
- Topic Performance
- Retention Review
- Lessons Learned

### 9.14 LIBRARY
- All Projects
- Ideas
- Scripts
- Images
- Video Files
- Audio Files
- Storyboards
- Publication Packs
- Licenses and Sources

### 9.15 EXPORT CENTER
- Ready to Export
- Export History
- Download Packages
- Manual Publication Records

### 9.16 INTEGRATION HUB
- AI Providers
- Research Providers
- Image Providers
- Video Providers
- Audio Providers
- Translation Providers
- Local Tools
- MCP Registry
- Usage and Quotas
- Integration Tests

### 9.17 SETTINGS
- Creator Profile
- General Preferences
- Language and Region
- AI Preferences
- Storage
- Local Worker
- Firebase Status
- Security
- Activity Logs
- About and Version

---

# PART IV — DÉTAILS DES ÉCRANS ET DES INTERACTIONS

# 10. Dashboard — conception complète

## Objectif

Donner un aperçu fiable du travail du créateur et proposer les prochaines actions utiles. Le dashboard n'est pas une scène 3D décorative.

## Structure de l'écran

### A. Header
- Titre : « Workspace overview » ou équivalent français.
- Sous-titre : « Retrouvez vos projets, productions et prochaines tâches. »
- Bouton principal : `New Project`.
- Bouton secondaire : `Quick Create`.

### B. Bande de résumé
Afficher quatre à six indicateurs réels :
- projets actifs ;
- idées sauvegardées ;
- scripts en cours ;
- rendus terminés ;
- dossiers prêts à exporter ;
- tâches nécessitant une action.

Chaque indicateur ouvre la vue filtrée correspondante. Si aucune donnée n'existe, afficher `0` et non une valeur d'exemple.

### C. Zone « Continue working »
Liste des projets récents :
- miniature réelle ou placeholder neutre ;
- nom du projet ;
- dernier module utilisé ;
- dernière modification ;
- statut ;
- action `Open`.

### D. Zone « Suggested next actions »
Recommandations basées sur les vrais éléments sauvegardés : script sans storyboard, storyboard sans médias, rendu échoué, pack non exporté. Ne pas inventer une recommandation si aucune donnée ne la justifie.

### E. Zone « Recent activity »
Historique chronologique des actions du propriétaire.

### F. Zone « System health »
- Firebase : connecté / erreur / non configuré ;
- Cloudflare API : connecté / erreur / non configuré ;
- R2 : disponible / indisponible ;
- Local Worker : en ligne / hors ligne ;
- AI providers : nombre configuré et testé.

Les statuts doivent venir de vrais tests.

### G. Visualisation 3D facultative
Une petite visualisation du flux de production peut apparaître dans un panneau latéral ou une zone limitée. Elle montre les étapes sous forme d'un diagramme de flux professionnel. Aucun univers flottant, aucune planète, aucun avatar.

---

# 11. New Project — création de projet

## Écran

Un formulaire en deux colonnes :
- colonne principale : identité et objectif du projet ;
- panneau droit : modèle de projet et checklist.

Champs :
- Project name (obligatoire) ;
- Description ;
- Project type : YouTube channel / music release / educational series / brand / campaign / documentary / podcast / personal content / other ;
- Primary audience ;
- Main language ;
- Target countries ;
- Preferred platforms ;
- Default aspect ratio ;
- Brand tone ;
- Reference links ;
- Notes.

Boutons : `Create Project`, `Save as Draft`, `Cancel`.

Après création : ouvrir la page du projet avec les onglets Overview, Ideas, Scripts, Storyboards, Assets, Videos, Publication Packs, Performance.

---

# 12. Trend Radar — écran de recherche réel

## 12.1 Disposition

- Header de page avec titre, description et bouton `New Search`.
- Colonne de filtres gauche de 250 px.
- Zone centrale de résultats en liste/tableau.
- Inspector droit de 300 px, ouvert lorsqu'un résultat est sélectionné.

## 12.2 Formulaire de recherche

Champs visibles :
- mots-clés ou sujet ;
- catégorie ;
- pays / région ;
- langue ;
- plateforme ;
- période ;
- audience ;
- profondeur de recherche ;
- sources autorisées.

Actions : `Search`, `Clear`, `Save Search`.

## 12.3 Résultats

Chaque ligne comporte :
- sujet ;
- source ;
- date de publication ;
- date de collecte ;
- zone géographique ;
- signal observé ;
- indicateur de confiance ;
- état : emerging / growing / established / uncertain.

Le clic sur une ligne ouvre l'Inspector : résumé, éléments de preuve, URL source, date, explication IA, hypothèse de contenu, limites et action `Create Idea`.

## 12.4 Règles de vérité

Ne pas prétendre observer les tendances TikTok en temps réel si aucune API autorisée ne fournit cette donnée. GDELT indique la couverture des médias, pas les vues TikTok. Un résultat de moteur de recherche n'est pas automatiquement une tendance. Toute interprétation est marquée comme hypothèse.

---

# 13. Viral Opportunity Generator — formulaire et résultats

## 13.1 Écran d'accueil

Titre : `Viral Opportunity Generator`.
Sous-titre : « Transformez un sujet, un problème ou une simple intuition en concepts de contenu documentés et adaptés à votre audience. »

Au centre : grand champ de saisie multi-ligne, avec exemple de placeholder. À gauche du champ : choix entre texte, URL, document, vidéo, audio ou image. Sous le champ : configuration avancée repliable.

## 13.2 Champs obligatoires

- Sujet ou idée initiale.
- Objectif : découverte / éducation / divertissement / discussion / sensibilisation / portfolio / présentation d'un produit.
- Public cible.
- Langue.
- Plateforme visée ou « multi-platform ».

## 13.3 Champs avancés

- Pays ou zone géographique.
- Âge du public : uniquement catégories générales et paramètres appropriés, jamais de ciblage sensible.
- Domaine / niche.
- Type de contenu.
- Durée cible.
- Ton éditorial.
- Ressources disponibles.
- Contraintes de production.
- Niveau de recherche factuelle.
- Références ou liens.
- Nombre de concepts à générer.

## 13.4 Résultat d'un concept

Une fiche de concept ne doit pas être une petite carte vide. Elle doit comporter :
1. nom du concept ;
2. promesse éditoriale ;
3. angle original ;
4. audience visée ;
5. besoin / curiosité auquel le sujet répond ;
6. format recommandé ;
7. trois propositions de hook ;
8. mécanisme narratif ;
9. bénéfice pour le spectateur ;
10. idée visuelle ;
11. raison possible de partager ;
12. sources utilisées ;
13. éléments factuels à vérifier ;
14. complexité de production ;
15. score détaillé et niveau de confiance.

Actions : `Open Full Analysis`, `Compare`, `Improve`, `Generate Script`, `Create Content Series`, `Save to Project`, `Discard`.

## 13.5 Analyse du potentiel

Les facteurs possibles : pertinence audience, preuve de demande, nouveauté, clarté du hook, potentiel narratif, valeur utile/émotionnelle, adéquation plateforme, faisabilité. Montrer les points forts, les faiblesses et les incertitudes. Le score est une aide de priorisation, pas une probabilité de viralité.

---

# 14. Hook Laboratory — disposition complète

Disposition :
- panneau gauche : brief et paramètres ;
- zone centrale : variantes de hooks ;
- panneau droit : analyse du hook sélectionné.

Filtres : curiosité, mystère, récit, question, démonstration, surprise, éducatif, émotion, comparaison, découverte, opinion argumentée.

Chaque hook contient :
- formulation ;
- type ;
- intention ;
- audience ;
- promesse ;
- risque d'exagération ;
- cohérence avec le script ;
- note de clarté ;
- possibilité d'édition.

Les variantes sont comparables dans un tableau. Boutons : `Regenerate`, `Rewrite`, `Shorten`, `Make More Specific`, `Check Accuracy`, `Select`, `Send to Script`.

---

# 15. Script Studio — véritable éditeur d'écriture

## 15.1 Disposition

- barre supérieure : nom du script, sauvegarde, versions, export ;
- panneau gauche : plan et scènes ;
- éditeur central : texte riche et contenu du script ;
- panneau droit : AI Assistant, sources, paramètres de narration ;
- barre inférieure : nombre de mots, durée parlée estimée, langue, statut.

## 15.2 Champs du script

- titre ;
- idée liée ;
- audience ;
- plateforme ;
- langue ;
- durée cible ;
- ton ;
- style ;
- narration / dialogue ;
- sources ;
- CTA ;
- contraintes.

## 15.3 Structure proposée

- Hook ;
- mise en contexte ;
- question centrale ;
- développement ;
- preuves ou exemples ;
- changement de perspective ;
- révélation ou conclusion ;
- CTA facultatif.

L'utilisateur peut ajouter, retirer ou déplacer des sections. Ne pas forcer tous les scripts à suivre la même structure.

## 15.4 Commandes d'édition

- Réécrire la sélection ;
- raccourcir ;
- développer ;
- clarifier ;
- changer le ton ;
- renforcer la narration ;
- vérifier les affirmations ;
- ajouter des exemples ;
- convertir en dialogue ;
- convertir en voix off ;
- découper en scènes ;
- comparer avec une version précédente.

L'IA ne remplace jamais silencieusement le texte : montrer une proposition et permettre Accepter / Refuser / Insérer à la suite.

---

# 16. Storyboard Studio — plan de production

Chaque scène est une ligne et une vignette dans une grille ou une liste.

Colonnes : numéro, vignette, durée cible, objectif narratif, voix off, visuel, transition, statut.

À la sélection, l'Inspector contient :
- description de scène ;
- narration ;
- texte à l'écran ;
- type de plan ;
- mouvement de caméra ;
- sujet principal ;
- décor ;
- éclairage ;
- style visuel ;
- prompt image ;
- prompt vidéo si un modèle compatible est disponible ;
- besoins audio ;
- continuité avec la scène précédente et suivante.

Actions : ajouter, dupliquer, déplacer, supprimer, générer une image, chercher une image, remplacer le média, éditer, prévisualiser, sauvegarder.

Fournir un mode storyboard horizontal, un mode liste et un aperçu de séquence. Le drag-and-drop doit avoir une alternative clavier.

---

# 17. Visual Studio — recherche et génération d'images

## 17.1 Onglets

- Search Assets ;
- Generate Image ;
- Visual Director ;
- Edit / Variation ;
- Style Presets ;
- My Assets.

## 17.2 Search Assets

Formulaire : sujet, type de média, orientation, couleurs, licence, usage commercial, attribution requise, fournisseur. Résultats en grille avec aperçu, auteur, source, licence, URL originale, date de consultation. Bouton `Import to Project`.

## 17.3 Generate Image

Formulaire : prompt, sujet, style, composition, ratio, résolution supportée, nombre de variantes, modèle fournisseur. Montrer les limites de crédits avant génération. Si aucun fournisseur fonctionnel n'est configuré, afficher un statut « provider not configured » et proposer la recherche d'images ou l'import manuel.

## 17.4 Image Editor

Prévoir recadrage, rotation, redimensionnement, ajustements simples, ajout de texte si implémenté, export et conservation de l'original. Les fonctions non disponibles doivent être marquées clairement.

---

# 18. Video Studio — interface professionnelle de montage

## 18.1 Référence d'interface

L'éditeur doit être inspiré de la logique des logiciels de montage : panneaux fonctionnels, prévisualisation, media bin, timeline multi-pistes et inspector. Ne pas faire de scène 3D ludique.

## 18.2 Layout

```text
┌────────────────────────────────────────────────────────────────────┐
│ Project name | Undo | Redo | Save | Preview | Export                │
├────────────────┬───────────────────────────┬───────────────────────┤
│ MEDIA BIN      │ VIDEO PREVIEW              │ INSPECTOR             │
│                │                           │                       │
│ Import         │      Player                │ Selected clip         │
│ Images         │                           │ Transform             │
│ Videos         │                           │ Position              │
│ Audio          │                           │ Scale                 │
│ Titles         │                           │ Speed                 │
│ Generated      │                           │ Volume                │
├────────────────┴───────────────────────────┴───────────────────────┤
│ TIMELINE TOOLBAR: zoom, snap, split, undo, track controls           │
├────────────────────────────────────────────────────────────────────┤
│ V1  ─────── Clip A ───── Clip B ─────────────                     │
│ V2        ─── Overlay / B-roll ───────────────                     │
│ T1  ───────────── Title / Subtitles ──────────                     │
│ A1  ─── Voiceover ───────────────────────────                      │
│ A2       ───── Music ────────────────────────                       │
│ FX  ───────────── Effects / markers ─────────                      │
└────────────────────────────────────────────────────────────────────┘
```

## 18.3 Fonctions par piste

- V1 : vidéo principale ;
- V2+ : B-roll, images et superpositions ;
- T1+ : titres et sous-titres ;
- A1+ : narration et voix ;
- A2+ : musique et effets ;
- FX : effets et marqueurs si le moteur les prend en charge.

## 18.4 Outils

- Import ;
- sélection ;
- trim ;
- split ;
- ripple delete ;
- déplacement ;
- duplication ;
- crop ;
- scale ;
- rotation ;
- vitesse ;
- volume ;
- fondu ;
- texte ;
- sous-titres ;
- transitions prises en charge ;
- preview ;
- export.

## 18.5 Contrôles de l'éditeur

- lecture/pause ;
- image précédente/suivante ;
- timecode ;
- zoom timeline ;
- snap ;
- verrouillage piste ;
- mute/solo piste audio ;
- undo/redo ;
- raccourcis clavier documentés.

## 18.6 Export

Profils configurables : 9:16, 16:9, 1:1, résolution disponible, FPS, codec supporté, qualité, débit. Afficher estimation de taille si calculable. Lancer le rendu comme une tâche distincte. Ne jamais indiquer 100 % avant vérification du fichier final.

Le rendu lourd doit être exécuté par le worker local Windows ou un service de rendu séparé, pas par une requête courte Cloudflare Worker.

---

# 19. Audio Studio

Onglets : Transcription, Voiceover, Text-to-Speech, Audio Cleanup, Sound Effects, Music Library, Audio Editor.

Chaque écran doit préciser : fichier source, langue détectée, modèle, segments, timing, texte modifiable, aperçu audio, export, licence de la ressource.

Transcription : afficher segments avec timecodes et édition du texte.  
Voiceover : texte, voix, langue, vitesse, ton si le modèle le permet, coût/quotas avant exécution.  
Audio cleanup : réduction de bruit uniquement si le moteur le permet, comparaison avant/après.  
Music library : licence, source, restrictions commerciales, attribution et date de vérification.

---

# 20. Content Repurposing

Page d'entrée avec upload ou import d'un lien autorisé. Afficher le fichier et demander quel résultat est souhaité.

Types de sortie :
- clips courts ;
- citations ;
- carrousels ;
- article ;
- résumé ;
- script pédagogique ;
- questions/réponses ;
- extraits podcast ;
- publications texte.

Le module Clip Finder doit montrer les segments candidats avec timecodes, raison de la sélection, durée, sujet et aperçu. L'utilisateur confirme les extraits avant export.

Ne pas télécharger ou réutiliser des contenus protégés de tiers sans autorisation. Prévoir une confirmation des droits sur le fichier importé.

---

# 21. Platform Intelligence — profils de format

Un profil par plateforme : TikTok, YouTube, Instagram, Facebook, X, Threads, Reddit, Pinterest, Twitch, Discord, Telegram, Mastodon, Bluesky, LinkedIn.

Chaque profil contient :
- types de contenus pris en charge ;
- ratios et dimensions ;
- durées minimales/maximales lorsqu'elles existent ;
- limites de texte ;
- formats de fichier ;
- spécifications miniatures ;
- champs de description ;
- paramètres de publication manuelle ;
- source officielle ;
- date de dernière vérification ;
- notes et incertitudes.

Ne pas coder de fausses limites. Les règles changent ; fournir un profil modifiable et une date de vérification.

## 21.1 Format Optimizer

Entrées : fichier, script ou publication source ; plateforme cible ; objectif ; durée ; langue.

Sorties :
- suggestion de ratio ;
- recadrage ;
- version de script ;
- titre ;
- description ;
- tags/hashtags ;
- CTA ;
- question ;
- miniature recommandée ;
- checklist technique.

L'utilisateur peut comparer les versions avant export.

---

# 22. Metadata & Engagement Studio

## 22.1 Title Generator

Génère plusieurs titres par angle ; affiche longueur, clarté, pertinence, mots-clés et risque de promesse excessive.

## 22.2 Description Generator

Génère des descriptions selon la plateforme, avec résumé, contexte, CTA, liens fournis par l'utilisateur et mentions nécessaires.

## 22.3 Hashtag Research

Ne pas inventer des volumes de recherche. Si aucune donnée de volume n'est disponible, classer les suggestions par pertinence sémantique et préciser que ce n'est pas une mesure de popularité.

## 22.4 Question Generator

Types : opinion, expérience, comparaison, découverte, retour d'expérience, question communautaire, quiz. Chaque question doit être reliée à la substance réelle du contenu. Éviter l'engagement artificiel et les questions hors sujet.

## 22.5 CTA Generator

Génère des appels à l'action adaptés : regarder une suite, sauvegarder, partager si utile, répondre, découvrir une ressource, consulter un lien. Éviter les demandes trompeuses.

---

# 23. Creative Experiments

Chaque expérimentation doit avoir :
- hypothèse ;
- objectif ;
- variante A ;
- variante B ;
- variable modifiée ;
- public / plateforme ;
- date ;
- méthode de comparaison ;
- métriques disponibles ;
- résultat ;
- conclusion ;
- limites de l'interprétation.

Les tests A/B réels nécessitent une méthode de publication et des données suffisantes. En mode manuel, l'application ne fait que préparer et analyser les variantes ; elle ne prétend pas randomiser l'audience.

---

# 24. Performance Intelligence — saisie manuelle

Puisque la publication est manuelle, fournir un formulaire de saisie après publication :
- projet ;
- contenu ;
- plateforme ;
- URL de la publication ;
- date/heure ;
- vues ;
- likes ;
- commentaires ;
- partages ;
- sauvegardes ;
- durée moyenne ;
- rétention si disponible ;
- abonnements attribuables si la plateforme fournit la donnée ;
- portée/impressions ;
- notes de contexte.

Les métriques doivent conserver leur provenance : saisie manuelle, export CSV, API officielle ou import autorisé.

Rapports : meilleurs contenus, sujets, hooks, formats, durée, performance comparée par plateforme. Mentionner les échantillons faibles et éviter d'extrapoler à partir d'un seul post.

---

# 25. Publication Pack — livrable final d'un contenu

Chaque contenu prêt à être publié doit pouvoir générer un dossier contenant :
1. vidéo finale ;
2. images/carrousel ;
3. miniature ;
4. titre ;
5. description ;
6. hashtags ;
7. mots-clés ;
8. question d'engagement ;
9. CTA ;
10. commentaire épinglable suggéré si pertinent ;
11. plateforme ;
12. ratio et résolution ;
13. durée ;
14. sous-titres ou fichier SRT ;
15. sources et licences ;
16. checklist avant publication ;
17. date recommandée si des données le justifient ;
18. notes personnelles.

Boutons : `Download Video`, `Download Thumbnail`, `Copy Title`, `Copy Description`, `Copy Hashtags`, `Copy All Text`, `Download SRT`, `Download ZIP`, `Mark as Manually Published`.

L'état `Manually Published` exige que l'utilisateur confirme la publication et puisse ajouter l'URL de la publication.

---

# 26. Campaign Factory

Un brief de campagne doit contenir :
- nom ;
- objectif ;
- sujet ;
- audience ;
- langue ;
- région ;
- plateformes cibles ;
- dates ;
- livrables attendus ;
- budget éventuel ;
- ressources disponibles ;
- critères de réussite.

Workflow Kanban :
`Brief → Research → Concepts → Scripts → Storyboard → Production → Review → Ready to Export → Manually Published → Performance Review`.

Chaque carte contient un propriétaire, une date, un statut, des dépendances et des pièces jointes. Pour un utilisateur individuel, le propriétaire est le compte connecté.

Vue calendrier : calendrier mensuel/hebdomadaire montrant les publications prévues, pas publiées automatiquement.

---

# 27. Content Universe — relation entre les contenus

Cette page représente les liens entre une idée mère et ses dérivés : scripts, épisodes, vidéos, images, clips, articles et dossiers de publication.

La visualisation principale doit être un graphe 2D lisible avec zoom, déplacement, recherche et filtres. Une vue 3D n'est autorisée qu'en option et doit rester discrète, rapide et accompagnée d'une vue liste.

Le graphe ne doit jamais devenir un jeu ou un décor. Les nœuds affichent nom, type, statut et date. Un clic ouvre le dossier correspondant.

---

# PARTIE V — ARCHITECTURE TECHNIQUE ET DONNÉES

# 28. Stack technique cible

## Frontend
- React ;
- TypeScript ;
- Vite ;
- design system de composants réutilisables ;
- React Router ou équivalent ;
- gestion d'état explicite ;
- formulaires validés ;
- Three.js / React Three Fiber seulement pour les visualisations choisies ;
- Framer Motion ou équivalent pour des animations UI discrètes.

## Backend et hébergement
- Cloudflare Workers ;
- Cloudflare Static Assets pour le frontend ;
- Cloudflare Wrangler ;
- secrets côté serveur ;
- endpoints API structurés et versionnés.

## Stockage
- Cloudflare R2 pour les fichiers binaires, si les quotas et conditions conviennent ;
- métadonnées de fichiers dans Firebase ;
- URL signées ou mécanisme sécurisé pour les uploads/downloads ;
- pas de stockage persistant dans le filesystem éphémère d'un Worker.

## Traitement local
- worker Windows indépendant ;
- FFmpeg ;
- Faster-Whisper ;
- ImageMagick/OpenCV si utile ;
- file d'attente et protocole de tâches sécurisé.

---

# 29. Deux bases de données : responsabilités strictes

Cette décision est imposée par le propriétaire du projet.

## 29.1 Firebase — base de l'application, construite par AI Studio

Firebase Authentication gère la connexion utilisateur. Cloud Firestore conserve les données opérationnelles du produit :
- profil créateur ;
- projets ;
- briefs ;
- idées ;
- recherches sauvegardées ;
- hooks ;
- scripts et versions ;
- storyboards et scènes ;
- médias (métadonnées et références) ;
- jobs de rendu ;
- variantes de contenu ;
- dossiers de publication ;
- saisies de performances ;
- préférences ;
- historique d'activité de l'application.

Sécurité Firestore : règles deny-by-default, accès limité à l'utilisateur authentifié propriétaire des données. Ne jamais déployer des règles ouvertes en production.

## 29.2 Supabase — registre technique géré avec ChatGPT via MCP

Supabase PostgreSQL est réservé à la base de connaissances technique et d'intégration que le propriétaire souhaite gérer avec ChatGPT via Supabase MCP, une fois le connecteur autorisé :
- catalogue des API ;
- catalogue des MCP ;
- statut de disponibilité et preuve de test ;
- documentation et liens officiels ;
- quotas, tarifs, région ;
- restrictions d'usage commercial ;
- attribution/licences ;
- date de dernière vérification ;
- registre des décisions d'architecture ;
- versions des prompts système ;
- définition des agents et de leurs permissions ;
- workflows techniques ;
- journaux d'intégration et preuves de validation.

Ne pas stocker les secrets API, clés privées, mots de passe, Firebase Admin credentials ou OAuth secrets dans les tables Supabase.

ChatGPT ne doit pas prétendre que Supabase est connecté ou modifié tant que le propriétaire n'a pas autorisé le MCP approprié et que l'opération n'a pas réellement réussi.

## 29.3 Règle de non-duplication

- Firebase est source de vérité pour les données personnelles et les contenus de l'application.
- Supabase est source de vérité pour le registre technique, les fournisseurs et les décisions d'architecture.
- Ne pas écrire les mêmes données métiers dans les deux bases.
- Ne pas créer une synchronisation bidirectionnelle.
- Toute projection nécessaire doit être documentée, unidirectionnelle et minimale.
- Ne pas ajouter Cloudflare D1 comme troisième base principale.

---

# 30. Cloudflare — remplacement de Netlify

Netlify n'est pas utilisé dans l'architecture cible.

Cloudflare assure :
- hébergement de l'application React via Workers Static Assets ;
- backend via Workers ;
- secrets côté serveur ;
- stockage média via R2 ;
- Queues / Workflows pour tâches asynchrones quand utile ;
- Turnstile pour protections adaptées ;
- observabilité et logs.

Workers AI, Vectorize, KV, Durable Objects et Browser Rendering sont des options à tester, pas des dépendances obligatoires. Tout service payant ou limité doit être identifié avant activation.

Ne pas utiliser D1 comme troisième base principale ; Firebase et Supabase ont déjà leurs responsabilités.

---

# 31. API ET MCP — intégration progressive

## 31.1 Familles d'API à prévoir

1. LLM et raisonnement : Gemini, Groq, Cloudflare Workers AI, modèles locaux via Ollama.
2. Recherche web : Tavily, Exa, Firecrawl, Brave Search, GDELT.
3. Recherche vidéo : YouTube Data API et sources permises.
4. Social listening : API publiques ou autorisées de Reddit, Bluesky, Mastodon, YouTube et autres réseaux.
5. Recherche de médias : Openverse, Wikimedia Commons, Pixabay si accès aux clés possible.
6. Génération d'images : providers configurables, modèles locaux si matériels compatibles.
7. Génération vidéo : providers optionnels, jamais requis dans le MVP gratuit.
8. Audio/STT : Faster-Whisper local, Groq si quota gratuit disponible.
9. TTS : Piper, Kokoro ou autres modèles locaux compatibles.
10. Traduction : LibreTranslate auto-hébergé, Argos Translate et modèles LLM.
11. OCR/documents : Tesseract, PaddleOCR, extraction PDF.
12. Traitement vidéo : FFmpeg, OpenCV, MoviePy ou Remotion selon licence et besoin.
13. Stockage : Cloudflare R2.
14. Analytics : saisie manuelle au départ, API officielles plus tard.
15. Notification : Telegram Bot API / email si compte et quotas disponibles.
16. Automatisation : Cloudflare Workflows/Queues ou moteur local.
17. Base vectorielle : Vectorize ou pgvector/Qdrant seulement après test et justification.
18. Sécurité : Turnstile et validation serveur.

Chaque fournisseur doit être classé : `AVAILABLE`, `CONDITIONAL`, `UNAVAILABLE`, `NOT TESTED`. Ajouter pays de disponibilité, âge/éligibilité, clé requise, carte requise, quotas, coûts, conditions commerciales, licence, attribution et date de vérification. Ne jamais supposer que « open source » signifie « gratuit pour tout usage commercial ».

## 31.2 MCP de développement

Les MCP sont des outils d'agent, pas des API automatiquement intégrées au site publié. À étudier et connecter séparément selon les autorisations disponibles :
- Supabase MCP : ChatGPT, base technique uniquement ;
- GitHub MCP : code, dépôts et issues ;
- Filesystem MCP : dossier projet uniquement ;
- Playwright MCP : tests UI ;
- Docker MCP : conteneurs locaux ;
- Cloudflare MCP : ressources Cloudflare autorisées ;
- Context7 MCP : documentation à jour ;
- Exa MCP : recherche ;
- Firecrawl MCP : recherche/extraction selon quota ;
- Postiz MCP : facultatif, publication future ;
- n8n MCP : option future après examen de licence ;
- MCP multimédia : optionnel après audit du dépôt, de la licence et des commandes.

Ne jamais donner à un MCP un accès plus large que nécessaire. Un MCP connecté à ChatGPT ou Kilo n'est pas automatiquement disponible dans NO LIMITS MEDIA NETWORK.

---

# 32. Local Multimedia Worker — contrat de fonctionnement

Le site crée une tâche de rendu persistante. Le worker Windows prend la tâche, télécharge les fichiers autorisés, exécute les opérations FFmpeg/locales puis renvoie l'état et les fichiers produits.

États :
- queued ;
- assigned ;
- running ;
- uploading ;
- completed ;
- failed ;
- cancelled.

Chaque tâche comporte : jobId, projectId, input assets, operation, parameters, output profile, createdAt, startedAt, finishedAt, errorCode, errorMessage, progressWhenMeasurable, outputAssetIds.

Sécurité :
- authentification par jeton éphémère ;
- périmètre de fichiers limité au dossier de travail ;
- validation des fichiers ;
- limite de taille configurable ;
- aucun shell arbitraire depuis le site ;
- liste blanche d'opérations ;
- journal sans secrets ;
- vérification de l'espace disque ;
- capacité d'annulation.

Le site ne doit jamais exposer directement l'ordinateur au public via une route arbitraire.

---

# PARTIE VI — COMPOSANTS COMMUNS ET QUALITÉ

# 33. Design system et inventaire de composants

Créer ces composants partagés avant de multiplier les pages :

### Navigation
- AppShell ;
- TopBar ;
- Sidebar ;
- SidebarGroup ;
- Breadcrumbs ;
- ProjectSwitcher ;
- GlobalSearch ;
- CommandPalette ;
- NotificationPanel ;
- TaskStatusMenu ;
- UserMenu.

### Page layout
- PageHeader ;
- PageToolbar ;
- FilterBar ;
- SplitPane ;
- InspectorPanel ;
- TabBar ;
- SectionHeader ;
- StickyActionBar.

### Data display
- DataTable ;
- ResultList ;
- MediaGrid ;
- MediaCard ;
- StatusBadge ;
- SourceCitation ;
- LicenseBadge ;
- ScoreBreakdown ;
- ProgressBar ;
- EmptyState ;
- ErrorState ;
- SkeletonLoader ;
- Pagination ;
- FilterChips.

### Forms
- TextInput ;
- TextArea ;
- Select ;
- MultiSelect ;
- Combobox ;
- DatePicker ;
- DurationInput ;
- FileDropzone ;
- PlatformSelector ;
- LanguageSelector ;
- CountrySelector ;
- FormSection ;
- ValidationMessage.

### Editing
- RichTextEditor ;
- VersionHistory ;
- DiffViewer ;
- SceneList ;
- Timeline ;
- MediaPlayer ;
- Waveform ;
- ImageCanvas ;
- InspectorControls.

### Feedback
- Toast ;
- ConfirmDialog ;
- UnsavedChangesDialog ;
- JobDrawer ;
- ProviderHealthIndicator ;
- UsageMeter.

Chaque composant doit avoir des états hover, focus, disabled, loading et error appropriés. Les éléments interactifs doivent être accessibles au clavier.

---

# 34. Règles de contenu de démonstration

Pendant le développement :
- utiliser un petit jeu de données de démonstration clairement marqué `SAMPLE` ;
- ne jamais mélanger les données sample avec les données utilisateur ;
- ajouter un bouton pour vider les données sample ;
- ne jamais afficher les valeurs sample comme statistiques réelles ;
- les données de démonstration ne doivent jamais être utilisées dans un rapport de performance réel.

En production personnelle, le dashboard doit démarrer vide et guider le propriétaire vers la première création.

---

# 35. États et interactions obligatoires

Pour chaque fonction :
1. état initial ;
2. validation des entrées ;
3. confirmation si action risquée ;
4. chargement ;
5. progression si tâche asynchrone ;
6. résultat ;
7. erreur lisible ;
8. nouvelle tentative ;
9. conservation des entrées en cas d'erreur ;
10. sauvegarde ou annulation explicite.

Autosave uniquement avec indication « Saving… », « Saved » ou « Save failed ». Les données non sauvegardées ne doivent jamais disparaître sans avertissement.

---

# 36. Sécurité, confidentialité et droits médias

- API keys et secrets uniquement côté serveur.
- Aucun secret dans les bundles frontend ou le dépôt Git.
- Firestore Security Rules restrictives.
- Authentification obligatoire pour les espaces personnels.
- Vérification d'autorisation sur chaque endpoint.
- Upload limité aux types et tailles autorisés.
- Analyse des métadonnées de fichiers et nom de fichiers sécurisé.
- URLs de téléchargement temporaires lorsque nécessaire.
- Protection contre les appels API coûteux et abusifs.
- Consentement et droits vérifiés pour les voix, visages, musiques et contenus tiers.
- Attribution conservée pour les médias qui l'exigent.
- Politique de suppression des fichiers temporaires et des rendus ratés.
- Journaliser les opérations sensibles sans enregistrer les secrets.

---

# PARTIE VII — PHASAGE ET CRITÈRES D'ACCEPTATION

# 37. Plan de construction par phases

Ne pas demander au builder d'implémenter 25 moteurs en une seule opération. Chaque phase doit être construite, testée et acceptée avant la suivante.

## Phase 0 — Audit et fondation

- inspecter le projet courant ;
- confirmer le framework et les versions ;
- produire l'arborescence ;
- configurer React/TypeScript/Vite ;
- configurer Cloudflare Workers + Static Assets ;
- documenter Firebase et Supabase ;
- préparer les variables d'environnement sans secret ;
- créer le routeur ;
- définir les tokens visuels.

Acceptation : build initial réussi, aucun secret dans Git, routes de base accessibles.

## Phase 1 — Interface professionnelle complète

- AppShell ;
- top bar ;
- sidebar groupée ;
- workspace ;
- inspector ;
- recherche globale ;
- toasts et modales ;
- thème sombre ;
- mode réduit pour GPU ;
- toutes les routes et pages structurées ;
- navigation testée.

Acceptation : chaque menu mène à une page spécifique, les layouts sont cohérents, aucun style de jeu vidéo, aucune page vitrine à la place de l'app.

## Phase 2 — Firebase, authentification et données

- Firebase Auth ;
- Firestore ;
- modèles initiaux ;
- règles de sécurité ;
- CRUD projets ;
- autosave ;
- activité.

Acceptation : connexion, création/édition/suppression contrôlée d'un projet, persistance après reconnexion, règles testées.

## Phase 3 — Trend Radar

- formulaires ;
- adaptateurs recherche ;
- résultat sourcé ;
- sauvegarde et watchlist ;
- erreurs/quotas.

Acceptation : une recherche réelle produit des sources vérifiables ou affiche clairement indisponibilité.

## Phase 4 — Viral Opportunity + Hook Lab

- brief ;
- génération de concepts ;
- analyses ;
- scoring ;
- comparateur ;
- sauvegarde.

Acceptation : concepts distincts, score explicable, aucune promesse de viralité.

## Phase 5 — Script Studio

- éditeur ;
- structure ;
- suggestions ;
- sources ;
- versions ;
- exports texte.

Acceptation : édition, sauvegarde et reprise après fermeture.

## Phase 6 — Content Multiverse et Campaign Factory

- création des variantes ;
- liens de filiation ;
- campagnes ;
- Kanban ;
- calendrier.

Acceptation : relation source/derivés persistée et navigation fonctionnelle.

## Phase 7 — Visual Studio / Storyboard

- recherche images ;
- licences ;
- import ;
- prompts ;
- scènes ;
- storyboard modifiable.

Acceptation : source/license visibles, scènes persistantes, pas de faux générateur.

## Phase 8 — Local Worker / Audio

- worker Windows ;
- Faster-Whisper ;
- SRT ;
- TTS local si modèle et licence vérifiés ;
- suivi des jobs.

Acceptation : un audio réel est transcrit et les résultats sont récupérables.

## Phase 9 — Video Studio

- timeline ;
- media bin ;
- preview ;
- montage ;
- jobs FFmpeg ;
- export réel.

Acceptation : vidéo source importée, découpage, assemblage, export, ouverture du fichier final.

## Phase 10 — Repurposing et Platform Intelligence

- découpage long-to-short ;
- titres et descriptions ;
- profils plateformes ;
- checklist ;
- packs.

Acceptation : package complet téléchargeable et cohérent avec le profil choisi.

## Phase 11 — Engagement et expérimentation

- questions ;
- CTA ;
- sondages ;
- variantes ;
- tests comparatifs.

Acceptation : chaque suggestion reliée au contenu ; aucune métrique A/B inventée.

## Phase 12 — Performance Learning

- saisie manuelle ;
- comparaisons ;
- rapports ;
- apprentissages.

Acceptation : rapports basés uniquement sur données réelles saisies/importées.

## Phase 13 — Integration Hub et Supabase MCP

- catalogue fournisseur ;
- statuts vérifiés ;
- quotas et licences ;
- connexion Supabase MCP par ChatGPT après autorisation ;
- registre d'architecture.

Acceptation : chaque connecteur a un état exact, secrets exclus des tables.

## Phase 14 — QA, sécurité et déploiement

- tests unitaires ;
- tests d'intégration ;
- tests UI Playwright ;
- tests sécurité ;
- tests de fichiers ;
- tests de sauvegarde ;
- build Cloudflare ;
- vérification des logs ;
- documentation.

Acceptation : rapport QA, erreurs connues listées, aucune fonction principale présentée comme terminée si elle ne l'est pas.

---

# 38. Tests fonctionnels obligatoires

Scénarios de test minimum :
1. créer un projet ;
2. fermer le navigateur et rouvrir le projet ;
3. effectuer une recherche et ouvrir une source ;
4. sauvegarder une tendance ;
5. générer plusieurs concepts ;
6. modifier et sauvegarder un hook ;
7. créer un script et deux versions ;
8. découper le script en scènes ;
9. associer un média à une scène ;
10. importer un fichier audio ;
11. transcrire l'audio ;
12. importer une vidéo ;
13. produire un rendu local ;
14. créer un profil de plateforme ;
15. générer un Publication Pack ;
16. télécharger le ZIP ;
17. saisir manuellement un résultat de publication ;
18. vérifier qu'un rapport ne confond pas sample et données réelles ;
19. vérifier que les secrets n'apparaissent pas dans le navigateur ;
20. vérifier les règles Firebase avec un utilisateur non autorisé.

---

# PARTIE VIII — PROMPT DE CONSTRUCTION POUR GOOGLE AI STUDIO BUILD

# 39. Prompt maître — à utiliser comme instruction de projet

Le texte suivant est le cahier des charges d'exécution. Il ne faut pas demander au builder de tout livrer en un seul prompt. Le prompt lui impose d'abord l'audit et la première phase.

---

## MASTER BUILD PROMPT (ENGLISH FOR IMPLEMENTATION)

**PROJECT: NO LIMITS MEDIA NETWORK**  
**PRODUCT: PROFESSIONAL AI CREATIVE & MULTIMEDIA PRODUCTION WORKSPACE**

Build a real, professional, full-stack application. This is a production software workspace, not a marketing landing page, not a game UI, not a sci-fi cockpit, not a mock dashboard, and not a collection of decorative cards.

### Product purpose
The application helps one creator discover content opportunities, research topics, design concepts, write scripts, prepare storyboards, find or generate visual assets, produce/edit multimedia, adapt content to platforms, export publication-ready packages, publish manually, record results, and learn from actual performance.

### Visual and UX requirements — critical
The previous visual direction was misunderstood as a game-like 3D interface. Do NOT create a game aesthetic.

Build a professional creative SaaS resembling a refined desktop production suite. Use a restrained dark graphite theme, clear typography, grid-based layout, precise spacing, dense but readable data views, practical tables, real forms, inspectors, media bins, timelines, file lists, filters, and modal workflows.

Use approximately 90% conventional professional 2D interface and at most 10% restrained depth/3D visualization where it adds real utility. 3D must never interfere with editing, reading, navigation, or data comparison.

Do NOT use floating planets, spaceships, fantasy environments, avatars, glowing spheres, full-screen particle effects, oversized neon cards, gamification, or decorative 3D objects.

### Desktop shell
At 1440x900, implement:
- fixed top bar: 60–64 px;
- collapsible sidebar: 248 px expanded / 68 px compact;
- central workspace;
- collapsible contextual inspector: 300–320 px;
- optional bottom task/status strip.

Top bar contains brand, breadcrumbs, global search, task status, notifications, help and profile.
Sidebar contains grouped navigation as specified in the full v3 specification.

Every page must have its own layout and appropriate controls. Never reuse one generic card grid for every module.

### Design system
Use React, TypeScript and Vite. Use accessible semantic controls and reusable components. Default theme tokens:
- background #111318;
- primary surface #191D24;
- secondary surface #202631;
- divider #303846;
- primary text #F1F4F8;
- secondary text #A7B0BE;
- cyan accent #48C7D9;
- violet accent #9274E8.

Keep accent lighting subtle. Provide keyboard access, reduced motion, responsive layout, WebGL fallback and low-performance mode.

### Infrastructure — do not change
- Cloudflare Workers + Static Assets for web hosting and backend.
- GitHub for source control.
- Firebase Authentication + Firestore for application data; AI Studio owns this integration.
- Supabase PostgreSQL for the technical/provider registry managed by ChatGPT through Supabase MCP after explicit connection and authorization.
- Cloudflare R2 for media binaries if configured.
- Local Windows worker for CPU-heavy FFmpeg and Faster-Whisper processing.
- Do not use Netlify.
- Do not add Cloudflare D1 as a third main database.
- Do not duplicate the same business records across Firebase and Supabase.

### First release behavior
Publishing is manual only. Do not add social publishing APIs yet. Build a complete publication pack with downloadable files, title, description, hashtags, keywords, CTA, engagement question, thumbnail, subtitle file, platform profile and license information.

### Routes and modules
Implement the detailed information architecture from the full specification:
Dashboard; Projects; Trend Radar; Search Intelligence; Content Gaps; Viral Opportunity Generator; Hook Laboratory; Script Studio; Content Multiverse; Visual Studio; Storyboard; Video Studio; Audio Studio; Repurposing; Platform Intelligence; Engagement Lab; Creative Experiments; Performance; Content Universe; Campaign Factory; Media Library; Export Center; Integration Hub; Settings.

### Functional requirements
For every module implement its actual forms, controls, loading states, empty states, errors, saving, history and outputs. Do not use fake metrics or placeholder success messages. If a provider is not configured, display an explicit configuration status rather than pretending generation works.

Persist application data in Firebase. Use strict Firestore security rules. Use Supabase only for the integration/provider/technical registry described in the v3 specification. Never store secrets in either database. Secrets belong in Cloudflare Worker Secrets.

### AI and provider integration
Build a provider-adapter layer. Providers may include Gemini, Groq, Cloudflare Workers AI, Ollama, Tavily, Exa, Firecrawl, GDELT, Openverse, Wikimedia, Whisper/Faster-Whisper, Piper/Kokoro and others only after current availability, pricing, geographic access, quotas and commercial terms are checked.

Provider status values: AVAILABLE, CONDITIONAL, UNAVAILABLE, NOT TESTED. Record last verification. Never assume free access is unlimited.

### Media processing
Do not run long video renders inside normal Worker requests. Create a job protocol for a local Windows worker running FFmpeg/Faster-Whisper. Use queued/running/completed/failed/cancelled states. Restrict local worker permissions; do not expose arbitrary shell execution or the local filesystem.

### Development process — strict
Start with Phase 0 and Phase 1 only.
1. Inspect the existing repository and framework before editing.
2. Report the existing files and proposed structure.
3. Implement the real app shell and design system.
4. Implement the actual routes and distinct page layouts.
5. Build and run tests.
6. Fix all build errors.
7. Show screenshots or a preview if available.
8. Report exactly what works, what is incomplete and what is not connected.

Do not continue automatically to every module. Wait for the owner to review Phase 1 before implementing Phase 2.

### Phase 1 acceptance criteria
- No game-like aesthetic.
- Professional desktop application layout.
- Functional grouped navigation.
- Each route has an appropriate unique page structure.
- Responsive behavior.
- Keyboard and accessibility basics.
- Low-performance mode.
- Real empty/loading/error states.
- No fake metrics.
- Cloudflare build configuration is valid.
- Firebase and Supabase responsibilities are documented and not mixed.
- Build passes.

If any requirement cannot be implemented in the current environment, state the exact limitation and do not fake the result.

---

# PART IX — PREMIÈRE COMMANDE À ENVOYER AU BUILDER

# 40. Instruction immédiate — Phase 0 et Phase 1 uniquement

Après avoir ajouté ce document au contexte du projet Google AI Studio Build, envoyer uniquement cette commande d'exécution :

> Read the complete NO LIMITS MEDIA NETWORK Master Product & Interface Specification v3.0. Do not start implementing all modules. First inspect the existing project and report the framework, files, dependencies, current build status and any existing functionality that must be preserved. Then implement Phase 0 and Phase 1 only: the Cloudflare-compatible project foundation, the professional desktop application shell, exact grouped navigation, unique route layouts, design tokens, forms/tables/inspectors/status components, responsive behavior and low-performance mode. Follow the explicit anti-game visual rules. Use only restrained 3D where it serves a defined information purpose. Build and test the project. Do not continue to Firebase, AI provider integrations or content engines until the owner reviews the first phase. Report changed files, installed dependencies, routes, test results, screenshots/preview and remaining limitations.

---

# 41. Critères de refus d'une livraison

La phase doit être considérée comme REFUSÉE si :
- le résultat ressemble à un jeu ;
- la page principale est une landing page au lieu d'un workspace ;
- les menus ne fonctionnent pas ;
- toutes les pages ont la même grille de cartes ;
- les boutons sont décoratifs ;
- les données sont inventées ;
- les erreurs ne sont pas gérées ;
- les données ne sont pas sauvegardées ;
- les secrets se trouvent dans le frontend ;
- Firebase et Supabase reçoivent des copies non justifiées des mêmes données ;
- le projet ne compile pas ;
- aucune preuve du fonctionnement n'est fournie.

**La qualité visuelle doit servir l'usage. La qualité fonctionnelle doit primer sur les effets visuels. Le résultat final doit être reconnu comme un véritable logiciel professionnel de création et de production multimédia.**

---

# 42. Résumé de l'architecture verrouillée

| Élément | Décision |
|---|---|
| Produit | NO LIMITS MEDIA NETWORK |
| Positionnement | Intelligence créative et production multimédia |
| Premier utilisateur | Usage personnel |
| Interface | React + TypeScript + Vite |
| 3D | Sobre, limitée, utile ; jamais style jeu |
| Build | Google AI Studio Build |
| Code | GitHub |
| Hébergement | Cloudflare Workers + Static Assets |
| Backend web | Cloudflare Workers |
| Base application | Firebase Auth + Firestore, AI Studio |
| Base technique | Supabase PostgreSQL, ChatGPT via MCP autorisé |
| Stockage médias | Cloudflare R2, selon configuration et quotas |
| Traitement lourd | Worker Windows local au départ |
| Montage | FFmpeg |
| Transcription | Faster-Whisper |
| Publication | Manuelle au départ |
| Postiz | Option future, pas moteur obligatoire du MVP |
| Tailscale | Temporaire pour les tests locaux, pas dépendance de production |
| Budget | Free-first, open-source/local prioritaire |
| Développement | Une phase à la fois, validation après chaque phase |

**FIN DU MASTER PRODUCT & INTERFACE SPECIFICATION V3.0**


---

# ANNEXE — NO_LIMITS_MEDIA_NETWORK_V4_COMPLETE_FUNCTIONAL_BLUEPRINT.md

# NO LIMITS MEDIA NETWORK
# MASTER FUNCTIONAL & TECHNICAL BLUEPRINT — VERSION 4.0

**Date de vérification documentaire :** 29 novembre 2026  
**Nature :** spécification fonctionnelle, UX, architecture, données, intégrations, sécurité et critères d'acceptation  
**Premier usage visé :** espace de production personnel, un seul propriétaire au départ  
**Publication :** MANUELLE dans la première version  
**Priorité budgétaire :** 0 FCFA de dépense obligatoire ; solutions gratuites/locales d'abord  
**Constructeur envisagé dans le brief historique :** Google AI Studio Build — statut d'éligibilité à vérifier avant utilisation, voir le registre d'intégrations.  
**Hébergement cible :** Cloudflare Workers + Static Assets  
**Code source :** GitHub  
**Base de l'application :** Firebase Authentication + Cloud Firestore  
**Registre technique distinct :** Supabase PostgreSQL via MCP, uniquement après autorisation réelle et périmètre strict  
**Médias :** Cloudflare R2 (dans ses limites gratuites)  
**Traitement audio/vidéo lourd :** worker local Windows, séparé de l'application web.

---

# 0. PORTÉE, VÉRITÉ ET RÈGLES DE CONSTRUCTION

## 0.1 Ce que ce document garantit — et ne garantit pas

Ce document définit le comportement attendu du logiciel, les écrans, les champs, les actions, les données, les appels internes, les intégrations candidates, les règles de sécurité, les parcours complets et les tests. Il ne signifie pas que le logiciel est déjà développé, que les comptes fournisseurs sont créés, que les clés API sont disponibles, que les quotas sont accordés, ni que les services ont été connectés.

Une intégration ne devient **ACTIVE** que lorsque quatre preuves existent :
1. documentation officielle actuelle relue ;
2. compte, région et conditions d'accès vérifiés ;
3. clé ou OAuth autorisé configuré côté serveur ;
4. test réel réussi avec résultat, date, quota et coût enregistrés.

Aucun écran ne doit simuler une intégration active. Un fournisseur sans clé, sans approbation ou sans test doit apparaître `NON CONFIGURÉ`, `EN ATTENTE`, `RESTREINT` ou `INDISPONIBLE`, jamais « connecté ».

## 0.2 Non-objectifs du MVP

Le MVP n'est pas :
- un réseau social ou un clone de TikTok ;
- un service de publication automatique ;
- un générateur vidéo text-to-video illimité et gratuit ;
- un studio de montage professionnel équivalent à DaVinci Resolve ;
- un outil qui garantit les vues, les abonnés ou la viralité ;
- un moteur de scraping massif des réseaux sociaux ;
- un outil qui contourne les limites d'API, les validations des plateformes ou les droits d'auteur ;
- une plateforme multi-entreprises avec facturation, abonnements et équipes dans la première version.

## 0.3 Règles absolues

- Toute commande visible doit marcher ou porter un état explicite « indisponible / bientôt / configuration requise ».
- Aucun faux chiffre, faux trend, faux compte connecté, faux résultat d'analyse ou faux statut de publication.
- Les suggestions d'IA restent éditables et ne sont jamais publiées sans action manuelle.
- Chaque information externe doit garder sa provenance : URL, fournisseur, date de collecte, date de publication si connue, type de source et degré de confiance.
- Chaque image, vidéo, morceau audio ou effet sonore externe doit conserver sa licence et ses conditions de réutilisation.
- Les longues opérations doivent être asynchrones, persistées, annulables quand c'est possible et récupérables après fermeture de l'onglet.
- Aucun secret API dans le navigateur, le dépôt Git, Firestore, Supabase, les journaux ou les exports.
- Aucune dépense ne doit être déclenchée automatiquement. Les fournisseurs payants sont bloqués par défaut.
- Les APIs de publication sociale ne sont pas activées dans le MVP. L'utilisateur publie lui-même.
- Ne pas brancher Google AI Studio / Gemini API tant que les conditions officielles d'éligibilité du compte et de l'application ne sont pas satisfaites. Ne jamais contourner une restriction d'âge, de région ou de compte.
- Le produit doit pouvoir fonctionner en mode dégradé lorsque les APIs externes sont indisponibles.

## 0.4 Définitions d'état uniformes

| État | Sens | Action UI |
|---|---|---|
| `NOT_CONFIGURED` | aucune clé/connexion enregistrée | afficher « Configurer » et la documentation |
| `PENDING_AUTH` | OAuth ou approbation en attente | afficher l'étape précise, sans prétendre que c'est actif |
| `ACTIVE` | test réel réussi et connexion utilisable | afficher dernière vérification, quotas et actions |
| `DEGRADED` | service répond partiellement ou dépasse ses limites | proposer de réessayer/fallback et conserver l'erreur |
| `RATE_LIMITED` | quota temporairement dépassé | afficher reset/retry-after et ne pas boucler |
| `RESTRICTED` | région, âge, permission, scope ou politique empêche l'usage | désactiver l'action et expliquer la restriction |
| `UNAVAILABLE` | fournisseur indisponible ou accès suspendu | désactiver l'intégration et afficher la date du constat |
| `DISABLED` | utilisateur a coupé le fournisseur | ne pas envoyer de requête |

---

# PARTIE I — PRODUIT ET EXPÉRIENCE DE TRAVAIL

## 1. Mission et cycle de production

NO LIMITS MEDIA NETWORK est un poste de travail de recherche, planification, création et production de contenus multimédias. Il organise un pipeline continu :

**Explorer → vérifier → sélectionner une opportunité → définir l'angle → écrire → storyboarder → trouver/créer les médias → monter → contrôler la qualité → adapter aux plateformes → exporter → publier manuellement → enregistrer les résultats → apprendre.**

Le logiciel ne décide pas à la place du créateur. Il réduit les tâches répétitives, centralise les preuves, produit des premières versions et rend les décisions visibles.

## 2. Types de projets

Un projet peut être :
- `SHORT_VIDEO` : short, reel, TikTok, vidéo verticale courte ;
- `LONG_VIDEO` : vidéo YouTube ou contenu horizontal ;
- `MUSIC_VIDEO` : clip ou visualizer musical ;
- `AUDIO` : podcast, narration, extrait audio ;
- `IMAGE_CAROUSEL` : carrousel multi-images ;
- `STATIC_POST` : publication visuelle unique ;
- `SERIES` : série de contenus liés ;
- `CAMPAIGN` : campagne éditoriale composée de plusieurs contenus.

Chaque type précharge un modèle de document, un storyboard, les ratios et les livrables appropriés. L'utilisateur peut changer le type avant le montage sans perdre le texte.

## 3. Structure de navigation

### Vue d'ensemble
- Dashboard
- Projects
- Inbox / tâches récentes

### Discovery Intelligence
- Trend Radar
- Topic Explorer
- Source Research
- Competitor / Channel Watchlist (données publiques uniquement)
- Saved Searches

### Viral Lab
- Opportunity Generator
- Opportunity Scorecard
- Hook Laboratory
- Angle Matrix
- Content Multiverse

### Script Studio
- Script Library
- Script Editor
- Story Structure
- Dialogue / Voice-over
- Claims & Sources Check

### Content Factory
- Storyboard
- Shot List
- Production Brief
- Campaign Factory
- Content Universe

### Visual Studio
- Stock / Open Media Search
- Image Generation (si fournisseur réellement accessible)
- Asset Editor
- Thumbnail Studio
- Brand Kit

### Video Studio
- Project Timeline
- Clip Editor
- Captions & Subtitles
- Transitions / Titles
- Audio Mix
- Render Queue

### Audio Studio
- Import / Recording
- Transcription
- Voice-over / TTS (si activé)
- Music & SFX Library
- Audio Cleanup

### Repurposing
- Source Content Import
- Platform Variants
- Clip Finder
- Captions / Quote Cards
- Variant Comparison

### Platform Intelligence
- Platform Profiles
- Format Optimizer
- Duration & Ratio Guide
- Metadata Rules
- Manual Checklist

### Engagement Lab
- Title & Caption Lab
- Description Builder
- Hashtag / Keyword Research
- CTA & Question Generator
- Comment Response Drafts

### Experiments
- A/B Concepts
- Hook Tests
- Thumbnail Tests
- Publishing Log (manual)

### Performance
- Manual Metrics
- Connected Analytics (optional, read-only)
- Content Scorecards
- Lessons Learned

### Library
- Media Assets
- Scripts & Templates
- Audio Assets
- Brand Assets
- Rights & Licenses
- Archive

### Export Center
- Publication Packs
- Export Presets
- Render History

### Integration Hub
- Provider Registry
- API Connections
- MCP / Developer Connections (developer-only)
- Usage & Quotas
- Connection Tests

### Settings
- Profile & Workspace
- Brand Voice
- Defaults
- Storage & Privacy
- Keyboard Shortcuts
- Accessibility & Performance
- Data Export / Delete

---

# PARTIE II — RÈGLES UX TRANSVERSALES

## 4. Coquille applicative

La direction validée est celle d'une suite professionnelle de production créative, pas d'un jeu vidéo. L'interface est majoritairement 2D, avec de la profondeur visuelle discrète et quelques visualisations réellement utiles.

### 4.1 Disposition desktop

- barre supérieure : 60–64 px ;
- navigation latérale : 248 px ouverte, 68 px réduite ;
- inspecteur contextuel : 300–320 px, rétractable ;
- zone de travail centrale fluide ;
- barre de statut basse : 26 px lorsqu'elle apporte une information utile.

La barre supérieure contient : logo, fil d'Ariane, recherche globale, raccourci `Ctrl+K`, tâches actives, notifications, aide et profil.

### 4.2 Style

Palette sombre initiale : graphite `#111318`, surfaces `#191D24` et `#202631`, séparateurs `#303846`, texte `#F1F4F8` et `#A7B0BE`, cyan sobre `#48C7D9`, violet `#9274E8`, succès vert `#36B37E`, avertissement ambre `#E5A642`, erreur rouge `#E05D63`.

Le cyan et le violet sont réservés aux actions actives, aux états et aux visualisations. Les éditeurs doivent rester lisibles. Les cartes ne remplacent pas les tableaux, les timelines, les listes ou les formulaires lorsque ceux-ci sont plus adaptés.

### 4.3 Responsive et performance

- à 1440 px : sidebar et inspector disponibles ;
- à 1280 px : inspector fermé par défaut ;
- sous 900 px : navigation compacte ;
- sur mobile : consultation, validation de scripts et gestion de tâches seulement ; le montage multipiste n'est pas présenté comme pleinement utilisable sur téléphone.
- option `Performance mode` : désactive les animations, les effets 3D, les aperçus simultanés et réduit la résolution des miniatures.

### 4.4 États communs

Chaque liste/tableau doit prévoir : chargement, vide, aucun résultat, erreur réseau, erreur API, quota atteint, recherche sans résultat et données périmées. Chaque formulaire doit prévoir : validation par champ, sauvegarde en cours, sauvegardé, conflit de version, abandon et confirmation de suppression.

## 5. Contrat commun des actions

Une action de création/modification suit le cycle :
1. valider localement les champs ;
2. créer un `operationId` ;
3. envoyer la requête au backend avec `workspaceId`, `projectId` éventuel et version attendue ;
4. vérifier autorisation utilisateur côté serveur ;
5. écrire la donnée dans Firestore ;
6. journaliser l'activité non sensible ;
7. retourner la ressource et sa nouvelle version ;
8. mettre à jour l'interface sans rechargement global.

Une action IA doit en plus :
- vérifier les fournisseurs activés et leurs limites ;
- définir un budget maximal de requête ;
- sélectionner un fournisseur autorisé ;
- envoyer un prompt contenant uniquement les données requises ;
- exiger une réponse structurée ;
- valider le JSON ;
- enregistrer le résultat comme brouillon ;
- afficher modèle/fournisseur, horodatage, avertissements et sources si recherche externe.

## 6. Modèle de sauvegarde et versionnage

- autosave du texte après 1,5 seconde sans frappe et à la perte de focus ;
- sauvegarde immédiate lors d'une commande explicite ;
- version majeure à chaque étape validée (`script_v1`, `storyboard_v1`, etc.) ;
- historique des 30 dernières versions par document dans le MVP, sous réserve de quota ;
- restauration crée une nouvelle version, ne détruit pas l'ancienne ;
- les exports sont immuables et stockent la version de chaque ressource utilisée.

---

# PARTIE III — SPÉCIFICATION COMPLÈTE DES ÉCRANS

# 7. Dashboard

**Route :** `/app/dashboard`  
**But :** reprendre rapidement la production et savoir ce qui est réellement bloqué.

### Zones de l'écran
1. Header : `Good morning/afternoon` fondé sur l'heure locale, date, bouton `New Project`.
2. `Continue working` : projets modifiés récemment, étape active, progression issue des tâches réelles.
3. `Production queue` : jobs de transcription, recherche, export et rendu, avec statuts et boutons annuler/réessayer.
4. `Next actions` : actions justifiées par l'état des projets, pas par une recommandation inventée.
5. `Recent activity` : dernières modifications enregistrées.
6. `System health` : état Firebase, Cloudflare, R2, worker local, API activées et quotas connus.
7. `Learning snapshot` : seulement si des métriques ont été saisies ; sinon état vide avec bouton d'import manuel.

### Actions
- `New Project` ouvre le flux de création.
- `Resume` ouvre le projet sur l'étape enregistrée.
- `Retry` relance un job après validation des préconditions.
- `Open issue` affiche les détails techniques non secrets.
- `Dismiss` masque une recommandation, sans supprimer les données source.

### Données nécessaires
`projects`, `jobs`, `activity_logs`, `provider_health`, `usage_records`, `manual_metrics`.

### États vides
Au premier lancement : message d'accueil, projet de démonstration uniquement si clairement identifié comme démo, puis CTA `Create your first project`. Aucune statistique d'audience fictive.

# 8. Projects et création de projet

**Routes :** `/app/projects`, `/app/projects/new`, `/app/projects/:projectId`.

### Liste de projets
Filtres : statut, format, plateforme cible, date de modification, campagne. Colonnes : titre, format, statut, prochaine étape, date, dernier export. Vues liste et grille.

Actions par projet : ouvrir, dupliquer, archiver, renommer, changer de statut, exporter toutes les sources. La suppression exige une confirmation à deux étapes et explique les médias liés.

### Formulaire `New Project`
| Champ | Type | Requis | Validation |
|---|---|---:|---|
| `Project name` | texte | oui | 3–80 caractères |
| `Content type` | select | oui | une valeur autorisée |
| `Primary platform` | select | oui | YouTube/TikTok/Instagram/Facebook/X/Other |
| `Secondary platforms` | multi-select | non | 0–5 plateformes |
| `Language` | select | oui | langue du contenu |
| `Audience` | texte | non | description libre, pas de profil sensible inféré |
| `Goal` | select | oui | awareness, education, entertainment, community, music, product |
| `Tone` | multi-select | non | direct, documentary, humorous, inspirational, analytical, calm |
| `Target duration` | plage | non | dépend du format, valeur éditable |
| `Brand kit` | select | non | un kit existant |
| `Notes` | texte long | non | 2 000 caractères max |

Au clic `Create`, le backend crée le document, un dossier de projet logique et les sous-documents `brief`, `workflow`, `deliverables`. Un modèle initial est préchargé selon `Content type`.

# 9. Trend Radar

**Route :** `/app/discovery/trends`  
**But :** rechercher des signaux d'intérêt et explorer des sources, pas produire une pseudo-mesure absolue de viralité.

### Panneau de recherche
Champs :
- `Topic / keywords` : texte, requis ;
- `Market / region` : pays/région, par défaut Worldwide ;
- `Language` ;
- `Time range` : 24 h, 7 j, 30 j, 90 j, période personnalisée ;
- `Source types` : actualités, web, YouTube public, médias sous licence ouverte ;
- `Sort by` : pertinence, date, source ;
- `Exclude terms` ;
- `Maximum results` : 5–50 selon quota.

### Action `Search`
1. valider la requête ;
2. consulter uniquement les sources activées ;
3. appliquer limites et cache ;
4. stocker les métadonnées et URL ;
5. dédupliquer les résultats ;
6. afficher les résultats avec la date de collecte et celle de publication, si disponible.

### Résultats
Chaque ligne contient titre, source, date, extrait court, région/langue, type de source, lien, raison de pertinence et badge `recent / evergreen / unclear`. Les résultats non vérifiables sont marqués.

### Détails du signal
Le panneau d'inspection affiche : résumé, sources concordantes, sources divergentes, chronologie, mots-clés associés, limites de l'échantillon et actions `Save Topic`, `Create Opportunity`, `Open Sources`.

### Règles
- Une recherche ne prouve pas la viralité.
- Google Trends API est en alpha et nécessite une acceptation ; le site ne doit pas la considérer disponible par défaut.
- Les volumes de recherche ne sont pas inventés. Si une source ne fournit pas un volume, afficher `not provided`.
- Le scraping massif et le contournement anti-bot sont interdits.

# 10. Topic Explorer et Source Research

**Routes :** `/app/discovery/topics`, `/app/discovery/research`.

### Topic Explorer
Permet de regrouper des mots-clés et d'explorer des sous-thèmes. Champs : sujet, audience cible, territoire, angle, langue. Résultats : carte de thèmes 2D, liste de questions fréquentes trouvées dans les pages consultées, termes connexes et sources.

Action `Build Topic Brief` produit un document structuré : sujet, audience, problème, questions, angles possibles, ce qu'on sait, ce qu'on ne sait pas, sources.

### Source Research
Écran en trois colonnes : requête, résultats, dossier de preuves. Chaque source possède `url`, `title`, `publisher`, `publishedAt`, `retrievedAt`, `snippet`, `contentHash`, `sourceType`, `reliabilityNotes`, `licenseStatus` si média.

Actions : `Add to project`, `Compare sources`, `Summarize selected`, `Mark unreliable`, `Remove`. Toute synthèse sépare faits rapportés, interprétations et suggestions créatives.

# 11. Opportunity Generator et Opportunity Scorecard

**Route :** `/app/viral/opportunities/new` et `/app/viral/opportunities/:id`.

### Formulaire
- thème / niche ;
- plateforme principale ;
- objectif du contenu ;
- pays / langue / marché ;
- format (short, long, image, audio, série) ;
- audience décrite par l'utilisateur ;
- niveau d'effort disponible ;
- assets disponibles ;
- contraintes (faceless, voix off, pas de tournage, pas de visage, etc.) ;
- sources de recherche à utiliser ;
- degré de nouveauté souhaité.

### Génération
Le système demande 5 à 10 concepts selon quota. Chaque concept est un brouillon et doit avoir : titre de travail, proposition de valeur, audience, problème/question, angle, hook, promesse, déroulé, format, durée indicative, assets requis, effort estimé, risque de répétition et sources pertinentes.

### Scorecard explicable
Scores indicatifs 0–100 pour : adéquation à l'audience (si description fournie), clarté de promesse, potentiel de rétention hypothétique, faisabilité, différenciation, solidité des preuves. Chaque score contient `reasoningSummary`, `evidence`, `unknowns` et `confidence` (`low/medium/high`). Aucun score ne doit être affiché seul sans explication.

### Actions
`Save`, `Regenerate one`, `Compare`, `Convert to project`, `Create hooks`, `Reject`. La conversion crée le projet et lie la recherche d'origine.

# 12. Hook Laboratory

**Route :** `/app/viral/hooks/:opportunityId`.

### Écran
- panneau gauche : promesse, sujet, public et contrainte ;
- zone centrale : variantes de hooks ;
- panneau droit : score explicable, prévisualisation de la première phrase et contrôle des règles de plateforme.

### Paramètres
Nombre de variantes (3/5/10), ton, longueur, style de hook (question, surprise, preuve, problème, contraste, micro-histoire, démonstration), niveau d'intensité, langue.

### Sortie par variante
`hookText`, `hookType`, `visualOpening`, `spokenOpening`, `onScreenText`, `promise`, `riskNotes`, `platformFit`, `sourceIds`.

Actions : sélectionner, modifier, comparer, régénérer une variante, envoyer au Script Studio. Interdire les hooks trompeurs qui promettent une preuve ou un résultat absent du contenu.

# 13. Angle Matrix et Content Multiverse

**Route :** `/app/viral/angles/:projectId`.

Le tableau compare plusieurs angles du même sujet : angle, public, émotion dominante, preuve nécessaire, niveau de complexité, potentiel de série, assets, risques. Le Content Multiverse génère plusieurs traitements éditoriaux distincts sans simplement reformuler la même idée.

Actions : `Create variant`, `Merge variants`, `Promote to script`, `Archive`. Les variantes héritent du projet parent mais possèdent des identifiants et des versions indépendants.

# 14. Script Studio — éditeur d'écriture

**Routes :** `/app/scripts`, `/app/projects/:projectId/script`.

### Disposition
- gauche : structure / sections / scènes ;
- centre : éditeur riche ;
- droite : paramètres et assistant ;
- bas : compte de mots, durée prononcée estimée, statut de sauvegarde.

### Champs du script
Titre, type, langue, plateforme, audience, ton, durée cible, voix/narration, angle, hook sélectionné, sources liées, notes de production.

### Structure de départ
1. Hook ;
2. Setup / contexte ;
3. Développement en beats ;
4. Preuve, exemple ou démonstration ;
5. Payoff / conclusion ;
6. CTA si pertinent.

L'utilisateur peut supprimer ou réordonner chaque bloc. Le système n'impose pas cette structure aux formats qui n'en ont pas besoin.

### Commandes contextuelles
- `Improve clarity` : simplifier sans changer le sens ;
- `Make more conversational` ;
- `Shorten` : respecter un budget de durée ;
- `Expand` : ne pas inventer de faits ;
- `Create alternate take` ;
- `Add visual direction` ;
- `Add source note` ;
- `Translate` : conserver les noms, citations et unités ;
- `Check factual claims` : comparer aux sources liées ;
- `Estimate spoken duration` : utiliser le débit choisi, afficher une fourchette.

### Panneau de vérification
Chaque assertion factuelle peut être `supported`, `partially_supported`, `unsupported`, `opinion` ou `needs_update`. L'utilisateur doit pouvoir ouvrir la source. Les citations directes sont courtes et correctement attribuées.

### Sauvegarde
Autosave ; versioning ; bouton `Approve Script`. La validation crée une version verrouillée utilisée par le storyboard, mais l'utilisateur peut toujours créer une nouvelle révision.

# 15. Production Brief et Storyboard Studio

**Routes :** `/app/projects/:projectId/brief`, `/app/projects/:projectId/storyboard`.

### Production Brief
Résumé du projet : objectif, plateforme, format, script approuvé, durée, assets disponibles, éléments à créer, matériel requis, droits/licences et checklist de tournage.

### Storyboard
Vue tableau, galerie et liste de plans. Chaque scène contient :
- `sceneNumber` ;
- `scriptBlockId` ;
- `durationSeconds` estimée ;
- `shotType` ;
- `visualDescription` ;
- `cameraMovement` ;
- `onScreenText` ;
- `voiceOver` ;
- `assetIds` ;
- `transition` ;
- `productionNotes` ;
- `status` (`idea/ready/recorded/edited/approved`).

Actions : créer scène, découper/fusionner, réordonner, affecter un média, générer une image de référence si autorisé, exporter PDF/CSV de tournage, envoyer les scènes au Video Studio.

Un storyboard ne doit pas prétendre qu'une image d'aperçu est une vidéo réelle.

# 16. Visual Studio

**Route :** `/app/visual` et `/app/projects/:projectId/visuals`.

### Onglets