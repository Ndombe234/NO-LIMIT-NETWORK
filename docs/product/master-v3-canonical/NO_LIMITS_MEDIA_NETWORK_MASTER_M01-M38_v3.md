# NO LIMITS MEDIA NETWORK
# MASTER UNIQUE CANONIQUE — MODULES M01 À M38

**Version :** 3.0 — reconstruction intégrée et auditée  
**Date :** 30 novembre 2026  
**Statut :** spécification cible — aucune fonctionnalité n’est réputée développée ou active par la seule présence dans ce document.  
**Dépôt :** `Ndombe234/NO-LIMIT-NETWORK`  
**Branche de travail :** `phase-1/master-clean-m01-m38-v3`

---

## 0. Décisions qui font autorité

1. Le produit s’appelle **NO LIMITS MEDIA NETWORK (NLMN)**. Il s’agit d’une véritable plateforme de recherche, d’intelligence éditoriale, de création et de production multimédia, d’exécution contrôlée, de distribution, d’analyse et de développement commercial.
2. La taxonomie produit actuelle est **M01–M25 modules principaux + M26–M38 systèmes transversaux**. Le registre comprend 38 identifiants; les 13 systèmes transversaux enrichissent les modules parents et ne sont pas 13 applications autonomes imposées.
3. **Firebase est interdit** dans le projet actuel. Aucun SDK, Firebase Auth, Firestore ou fonction Firebase.
4. Stack cible actuelle : React + TypeScript + Vite; Cloudflare Workers + Static Assets; Supabase PostgreSQL pour les données relationnelles; Supabase Auth pour les identités et sessions; Supabase Storage pour les médias privés; Cloudflare Queues seulement si justifiées; Worker Windows local sécurisé pour les traitements lourds, avec FFmpeg/FFprobe et Faster-Whisper si installés et testés. Cloudflare D1/R2 ne sont pas des sources de vérité parallèles; un usage futur distinct exige une ADR.
5. Le projet Supabase `NO LIMIT NETWORK` (référence `lhucctcndriwonpxewqa`, région `eu-west-1`) est le backend approuvé de NLMN. Le nom historique « NEXA » était une erreur de dénomination clarifiée par le propriétaire. Les autres projets Supabase et Workers Cloudflare préexistants hors périmètre restent intacts sans autorisation explicite. Voir ADR-0001.
6. La publication sociale est **manuelle en V1**. NLMN prépare les packs et enregistre les résultats; il ne publie pas automatiquement.
7. Démarrage à **0 FCFA obligatoire autant que possible**. Aucun achat, abonnement, API payante, déploiement de production ou action externe engageante sans autorisation explicite.
8. Une API, un modèle, un MCP, un agent, un écran ou un bouton listé n’est pas présumé actif. Il faut vérifier documentation, disponibilité au Cameroun, compte, authentification, quotas, licence, droits commerciaux et test réel.
9. Aucun chiffre, tendance, quota, résultat, score de performance ou test ne doit être inventé. Séparer données observées, imports, saisies manuelles, hypothèses et interprétations.
10. Les secrets restent côté serveur dans le gestionnaire prévu; aucune clé dans le navigateur, Git, logs ou exports.
11. Les contenus et assets conservent provenance, versions et droits; un média au droit inconnu n’est pas présenté comme prêt à l’exploitation commerciale.
12. L’interface doit rester professionnelle, claire et performante; les visualisations lourdes/3D sont facultatives, avec mode performance adapté au PC de référence.
13. Une exigence n’est terminée qu’après critères d’acceptation, tests exécutés, non-régression et preuve archivée conformément au protocole obligatoire.

## 1. Comment lire les 38 identifiants

- **M01–M25 — noyau fonctionnel :** les 25 grands modules issus de la vision finale approuvée. Leurs noms et fonctions sources sont conservés.
- **M26–M38 — capacités transversales :** les treize systèmes de l’extension Viral Content & Audience Growth. Leur spécification complète est conservée; leurs dépendances ont été recalculées sur la nouvelle taxonomie M01–M25.
- **Phases et tâches d’implémentation :** les IDs comme Phase 1, Module 1.1 ou 10.4 du blueprint technique sont des identifiants de livraison, et non de nouveaux modules produit.
- Les champs techniques ajoutés comme propositions (tables, agents, routes, APIs) demeurent des candidats jusqu’à validation de conception et implémentation réelle.

## 2. Sources et hiérarchie

1. `NO_LIMITS_MEDIA_NETWORK_EXECUTION_PROTOCOL(1).md` — règles de travail obligatoires, exigences atomiques, tests et preuves.
2. `NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md`, section de référence propre — décisions courantes d’architecture et plan d’exécution; la section propre est isolée dans `BASELINE_EXECUTION_BLUEPRINT_CLEAN.md`.
3. `Texte collé(9).txt` — source validée des 25 modules principaux et des capacités transversales.
4. `NO_LIMITS_MEDIA_NETWORK_VIRAL_CONTENT_EXTENSION_M26-M38_v1.md` — spécification complète de M26–M38; ses anciennes références numériques sont remplacées par la cartographie corrigée ci-dessous.
5. Les catalogues API/MCP et le blueprint V4 servent de références fonctionnelles candidates; les anciennes annexes contradictoires ou issues d’autres projets ne sont pas des décisions actives.

---

# PARTIE I — LES 25 GRANDS MODULES FINAUX

Je propose 25 grands modules fonctionnels. Chacun pourra comporter plusieurs sous-modules spécialisés.

## M01 — COMMAND CENTER
### Le centre de pilotage général

Ce sera le point d'entrée de toute la plateforme.

Fonctions :
- Vue globale de tous les projets.
- État des productions en cours.
- Travaux terminés et en attente.
- Tâches et opérations programmées.
- Activité des agents IA.
- État des fournisseurs et intégrations.
- Quotas et consommations.
- Alertes et notifications.
- État des traitements multimédias.
- Suivi des erreurs et opérations bloquées.
- Recherche globale dans NLMN.
- Palette de commandes.
- Accès rapide aux opérations.
- Gestion des priorités.
- Vue personnalisable du workspace.

**Objectif :** contrôler l'ensemble de NLMN depuis un seul endroit, sans devoir ouvrir chaque module.

## M02 — AI CONTROL CENTER
### Le cerveau central de l'intelligence artificielle

Ce module sera l'une des infrastructures les plus importantes.

Fonctions :
- Catalogue des fournisseurs IA.
- Catalogue des modèles disponibles.
- Connexion de plusieurs fournisseurs.
- Gestion des modèles de texte.
- Modèles de raisonnement.
- Modèles de code.
- Génération d'images.
- Génération et compréhension audio.
- Génération vidéo.
- Modèles multimodaux.
- Gestion des API.
- Gestion des clés et secrets.
- Contrôle des quotas.
- Calcul des consommations.
- Historique des appels.
- Mesure de la disponibilité.
- Tests des fournisseurs.
- Comparaison des modèles.
- Routage intelligent des requêtes.
- Sélection du modèle selon la tâche.
- Système de secours lorsqu'un fournisseur échoue.
- Répartition des tâches entre plusieurs modèles.
- Mise en cache des résultats lorsque pertinent.
- Gestion des versions des modèles.
- Contrôle des licences et utilisations commerciales.

Exemple : une demande de recherche pourrait utiliser un modèle pour analyser les documents, un autre pour comparer les résultats et un troisième pour rédiger le rapport.

NLMN ne doit pas dépendre d'une seule IA.

## M03 — RESEARCH & INTELLIGENCE ENGINE
### Le véritable moteur de recherche et d'investigation

Il ne s'agira pas d'un simple carnet où l'utilisateur enregistre des liens.

Fonctions :
- Recherche Web.
- Recherche multi-moteurs.
- Recherche documentaire.
- Recherche académique.
- Recherche scientifique.
- Recherche d'actualités.
- Recherche de produits et services.
- Recherche de vidéos.
- Recherche d'images.
- Recherche de publications.
- Exploration de sites Web accessibles.
- Extraction de contenu autorisée.
- Lecture de PDF et documents.
- Analyse de pages Web.
- Comparaison de sources.
- Détection de contradictions.
- Déduplication des résultats.
- Historique des recherches.
- Archivage documentaire.
- Citations et références.
- Rapports de recherche.
- Alertes sur les nouvelles informations.
- Recherche approfondie avec plusieurs étapes.
- Constitution d'une base documentaire.

Le moteur devra pouvoir sélectionner les sources adaptées au domaine étudié.

## M04 — DISCOVERY INTELLIGENCE
### Détection des tendances, sujets et opportunités

Fonctions :
- Trend Radar automatisé.
- Détection de tendances émergentes.
- Suivi de mots-clés.
- Analyse des recherches.
- Analyse des conversations publiques accessibles.
- Surveillance des sujets populaires.
- Analyse par pays.
- Analyse par langue.
- Analyse par plateforme.
- Recherche de niches.
- Recherche de sous-niches.
- Détection de sujets sous-exploités.
- Analyse de saisonnalité.
- Comparaison des marchés.
- Détection de changements de popularité.
- Historique des tendances.
- Alertes personnalisées.
- Prévisions expérimentales clairement identifiées.
- Identification des opportunités éditoriales.

Le système devra distinguer les données réellement collectées des hypothèses et estimations.

## M05 — MARKET & AUDIENCE INTELLIGENCE
### Comprendre les marchés et les publics

Ce module va au-delà de la simple recherche de tendances.

Fonctions :
- Étude des marchés.
- Analyse des audiences.
- Segmentation des publics.
- Identification des besoins.
- Analyse des intérêts.
- Analyse des comportements publics observables.
- Recherche des problèmes auxquels les contenus répondent.
- Étude des concurrents.
- Étude des créateurs.
- Étude des chaînes.
- Analyse des positionnements.
- Identification des marchés géographiques.
- Comparaison des audiences.
- Analyse des communautés.
- Étude des opportunités commerciales.
- Profils d'audience documentés.
- Personas éditoriaux.
- Analyse des besoins non satisfaits.

**Objectif :** comprendre à qui s'adresse un contenu et pourquoi cette audience pourrait s'y intéresser.

## M06 — VIRAL & OPPORTUNITY LAB
### Laboratoire de concepts et d'opportunités

Fonctions :
- Opportunity Generator.
- Hook Laboratory.
- Angle Generator.
- Concept Generator.
- Topic Expansion.
- Content Gap Analysis.
- Content Multiverse.
- Génération de séries.
- Génération de formats.
- Comparaison de concepts.
- Évaluation de faisabilité.
- Analyse de différenciation.
- Scorecards explicables.
- Détection des faiblesses d'un concept.
- Génération de variantes.
- Recommandations de concepts selon les ressources disponibles.

Le système ne promettra jamais la viralité. Il aidera à identifier et comparer les opportunités avec une méthodologie transparente.

## M07 — STRATEGY & PLANNING
### Direction stratégique et planification

Fonctions :
- Stratégies éditoriales.
- Stratégies de croissance.
- Stratégies de marque.
- Positionnement.
- Objectifs de production.
- Calendriers éditoriaux.
- Planification multi-plateforme.
- Organisation des séries.
- Planification des campagnes.
- Gestion des priorités.
- Gestion des échéances.
- Répartition des ressources.
- Plans de lancement.
- Planification par pays et langue.
- Adaptation aux performances.
- Prévision des besoins de production.

## M08 — SCRIPT & STORY STUDIO
### Création et développement narratif

Fonctions :
- Génération de scripts.
- Éditeur professionnel.
- Story Architect.
- Storyboard.
- Shot List.
- Dialogue Builder.
- Narration.
- Voix off.
- Construction de personnages.
- Univers narratifs.
- Séries et épisodes.
- Scénarios de fiction.
- Documentaires.
- Scripts éducatifs.
- Scripts commerciaux.
- Scripts musicaux.
- Versions multiples.
- Gestion des révisions.
- Comparaison de versions.
- Contrôle de cohérence.
- Contrôle des affirmations.
- Estimation de durée.
- Analyse qualitative de la rétention.

## M09 — CONTENT FACTORY
### Usine de production de contenus

Ce module sera le centre de transformation des idées en livrables.

Fonctions :
- Création de contenus textuels.
- Articles.
- Publications sociales.
- Newsletters.
- Guides.
- Tutoriels.
- Contenus éducatifs.
- Contenus commerciaux.
- Contenus narratifs.
- Descriptions.
- Titres.
- Hooks.
- Légendes.
- Publications multilingues.
- Adaptation de contenu existant.
- Génération de variantes.
- Création de séries.
- Gestion des versions.
- Association aux campagnes.
- Contrôle qualité éditorial.

Il devra pouvoir produire des contenus cohérents à partir d'un même projet source.

## M10 — VISUAL INTELLIGENCE & IMAGE STUDIO
### Recherche, génération et création visuelle

Fonctions :
- Recherche d'images.
- Recherche de ressources visuelles.
- Génération IA d'images.
- Édition d'images.
- Retouche.
- Recadrage.
- Redimensionnement.
- Variations.
- Gestion des personnages.
- Cohérence visuelle.
- Gestion des décors.
- Direction artistique.
- Moodboards.
- Storyboard visuel.
- Miniatures.
- Affiches.
- Couvertures.
- Illustrations.
- Infographies.
- Carrousels.
- Templates.
- Brand Kits.
- Attribution des sources.
- Gestion des licences.
- Historique des générations.

## M11 — VIDEO GENERATION ENGINE
### Moteur de création vidéo

Ce module doit être distinct du montage.

Fonctions :
- Génération vidéo à partir de texte.
- Génération vidéo à partir d'images.
- Animation d'images.
- Transformation de séquences.
- Génération de scènes.
- Plans cinématographiques.
- Animation de personnages.
- Création de séquences.
- Génération de vidéos verticales.
- Génération de vidéos horizontales.
- Variantes de scènes.
- Contrôle de cohérence visuelle.
- Gestion des modèles vidéo.
- Gestion des limites de durée.
- Assemblage de séquences générées.

Les capacités dépendront des moteurs réellement disponibles, de leurs quotas et de leurs conditions d'utilisation.

## M12 — AUDIO & VOICE INTELLIGENCE
### Centre de production audio

Fonctions :
- Text-to-Speech.
- Speech-to-Text.
- Enregistrement.
- Narration.
- Génération de voix.
- Voix multilingues.
- Gestion des voix autorisées.
- Nettoyage audio.
- Réduction du bruit.
- Normalisation.
- Mixage.
- Musique.
- Bruitages.
- Effets sonores.
- Séparation de pistes lorsque possible.
- Synchronisation audio.
- Transcription horodatée.
- Gestion des sous-titres.
- Analyse de la qualité sonore.

## M13 — MEDIA PRODUCTION FACTORY
### Montage, assemblage et rendu

Fonctions :
- Timeline multipiste.
- Gestion des clips.
- Montage vidéo.
- Montage audio.
- Découpage.
- Fusion.
- Transitions.
- Titres.
- Effets.
- Sous-titres.
- Synchronisation.
- Incrustation.
- Recadrage.
- Formats verticaux et horizontaux.
- Prévisualisation.
- Proxies.
- Profils d'export.
- File de rendu.
- Annulation et reprise.
- Contrôle de qualité.
- Validation des fichiers.
- Gestion des versions de production.
- Intégration FFmpeg.
- Compatibilité avec des projets interchangeables lorsque possible.

Le montage devra tenir compte de la puissance réelle du PC et pouvoir utiliser les traitements locaux.

## M14 — LOCALIZATION & GLOBAL CONTENT
### Adaptation internationale

Fonctions :
- Traduction.
- Adaptation culturelle.
- Localisation.
- Sous-titres.
- Doublage.
- Narration multilingue.
- Adaptation des titres.
- Adaptation des descriptions.
- Adaptation des références culturelles.
- Gestion des langues RTL.
- Gestion des variantes régionales.
- Vérification de synchronisation.
- Contrôle de cohérence.
- Comparaison entre original et traduction.
- Gestion des versions linguistiques.

L'objectif est de produire un contenu source puis de le décliner vers différents marchés sans perdre sa cohérence.

## M15 — REPURPOSING ENGINE
### Transformation intelligente de contenus existants

Fonctions :
- Import de vidéos.
- Import d'audios.
- Import d'articles.
- Import de documents.
- Analyse de contenus longs.
- Transcription.
- Détection des moments importants.
- Recherche de passages intéressants.
- Création de Shorts.
- Création de Reels.
- Création de TikToks.
- Transformation en articles.
- Transformation en carrousels.
- Transformation en publications.
- Transformation en podcasts.
- Transformation en newsletters.
- Déclinaison multilingue.
- Gestion des liens avec le contenu source.

Un contenu pourra produire plusieurs livrables indépendants mais reliés.

## M16 — PLATFORM INTELLIGENCE
### Compréhension des plateformes de distribution

Fonctions :
- Profils de plateformes.
- Spécifications des formats.
- Limites techniques.
- Recommandations de métadonnées.
- Gestion des comptes et chaînes.
- Gestion des identités éditoriales.
- Règles de publication.
- Gestion des hashtags.
- Gestion des descriptions.
- Gestion des miniatures.
- Adaptation des contenus.
- Checklists par plateforme.
- Historique des changements de règles.
- Documentation des API.
- Surveillance des possibilités d'intégration.

Plateformes à prendre en charge progressivement : YouTube, TikTok, Instagram, Facebook, X, Threads, Pinterest, Reddit, Discord, Telegram, Mastodon, Bluesky et autres plateformes compatibles.

## M17 — DISTRIBUTION & PUBLISHING CENTER
### Centre de préparation et de distribution

Fonctions :
- Préparation des publications.
- Création des packs de publication.
- Organisation des comptes.
- Calendrier de distribution.
- File de publications.
- Gestion des métadonnées.
- Vérification des médias.
- Historique de publication.
- URL des publications.
- Statuts.
- Gestion des erreurs.
- Adaptation par plateforme.
- Publication manuelle dans la première version.
- Adaptateurs officiels lorsque les API et autorisations le permettent.

L'automatisation de publication ne sera activée que lorsque les autorisations, les règles et les conditions de chaque plateforme auront été vérifiées.

## M18 — COMMUNITY & ENGAGEMENT INTELLIGENCE
### Gestion des communautés et interactions

Fonctions :
- Analyse des commentaires accessibles.
- Catégorisation des retours.
- Détection des questions fréquentes.
- Identification des sujets de discussion.
- Analyse des réactions.
- Gestion des réponses préparées.
- FAQ.
- Suggestions de réponses.
- Organisation des conversations.
- Suivi des demandes.
- Analyse des retours négatifs et positifs.
- Idées de publications issues des questions du public.
- Gestion des communautés selon les intégrations disponibles.

Les actions sensibles ou les réponses publiques devront rester soumises à validation humaine.

## M19 — ANALYTICS & PERFORMANCE INTELLIGENCE
### Analyse réelle des performances

Fonctions :
- Import de statistiques.
- Connexions officielles en lecture seule lorsque possibles.
- Historique des performances.
- Vues.
- Interactions.
- Clics.
- Abonnements.
- Durée de visionnage.
- Rétention lorsqu'elle est fournie.
- Comparaison des contenus.
- Comparaison des campagnes.
- Analyse par plateforme.
- Analyse par langue.
- Analyse par format.
- Analyse par période.
- Tableaux de bord.
- Rapports.
- Détection de tendances de performance.
- Expériences et tests.
- Recommandations d'amélioration.

Les statistiques manuelles, importées et récupérées par API devront être clairement différenciées.

## M20 — GROWTH & OPTIMIZATION ENGINE
### Croissance et amélioration continue

Fonctions :
- Analyse des objectifs.
- Détection des contenus performants.
- Identification des formats à améliorer.
- Recommandations éditoriales.
- Optimisation des calendriers.
- Tests de titres.
- Tests de miniatures.
- Tests de formats.
- Comparaison de variantes.
- Analyse des résultats.
- Amélioration des prompts.
- Apprentissage à partir des résultats documentés.
- Recommandations par audience.
- Plans d'amélioration.

Ce module ne doit pas prétendre connaître les algorithmes internes des plateformes. Il doit travailler à partir de données observables.

## M21 — BUSINESS & MONETIZATION ENGINE
### Développement commercial et monétisation

C'est une dimension qui doit être davantage développée dans le plan actuel.

Fonctions :
- Identification des modèles de revenus.
- Gestion des opportunités commerciales.
- Affiliation.
- Sponsoring.
- Partenariats.
- Produits numériques.
- Services.
- Prestations de création.
- Vente de contenus sous licence.
- Gestion de catalogues de produits.
- Gestion des offres.
- Gestion des prospects.
- Suivi des partenariats.
- Préparation de propositions commerciales.
- Calcul des revenus déclarés.
- Suivi des dépenses.
- Analyse de rentabilité.
- Rapports financiers.
- Gestion des campagnes commerciales.
- Suivi des conversions lorsque les données existent.

**Important :** le module devra tenir compte des moyens de paiement et des possibilités réellement accessibles selon le pays. Il ne devra pas supposer que Stripe, PayPal ou une carte bancaire internationale sont obligatoires.

## M22 — ASSET & KNOWLEDGE MANAGEMENT
### Bibliothèque centrale et mémoire de production

Fonctions :
- Bibliothèque de médias.
- Bibliothèque documentaire.
- Base de connaissances.
- Bibliothèque de prompts.
- Bibliothèque de templates.
- Bibliothèque de scripts.
- Bibliothèque de projets.
- Recherche sémantique.
- Classement automatique.
- Métadonnées.
- Historique.
- Versionnage.
- Déduplication.
- Gestion des licences.
- Gestion des droits.
- Relations entre ressources.
- Recherche transversale.
- Archivage.
- Export et restauration.

Les ressources devront être réutilisables par tous les modules autorisés.

## M23 — WORKFLOW & AI AGENT ORCHESTRATOR
### Le système d'agents autonomes contrôlés

C'est le système qui permettra de faire travailler plusieurs capacités ensemble.

Agents spécialisés envisagés :
- Agent de recherche.
- Agent de veille.
- Agent d'analyse de marché.
- Agent de stratégie.
- Agent de conception.
- Agent de rédaction.
- Agent de vérification documentaire.
- Agent de direction artistique.
- Agent de génération média.
- Agent de montage.
- Agent de localisation.
- Agent de distribution.
- Agent d'analyse des performances.
- Agent commercial.
- Agent de contrôle qualité.

Infrastructure :
- Planification des tâches.
- Décomposition des missions.
- Affectation des agents.
- Contrats d'entrée et de sortie structurés.
- Files de tâches.
- Gestion des dépendances.
- Gestion des erreurs.
- Tentatives contrôlées.
- Reprise des opérations.
- Annulation.
- Journaux d'exécution.
- Historique des décisions.
- Validation humaine.
- Gestion des permissions.
- Contrôle des budgets.
- Contrôle des outils autorisés.

Exemple : demander à NLMN de préparer une campagne complète pourrait lancer une recherche, une analyse, une stratégie, plusieurs scripts, la production des médias, un contrôle qualité et la préparation du pack final.

L'agent ne devra pas publier, acheter, dépenser ou effectuer une action engageante sans autorisation appropriée.

## M24 — INTEGRATION & EXTENSION HUB
### Connexion aux outils et services externes

Fonctions :
- Catalogue des API.
- Catalogue des MCP.
- Gestion des connecteurs.
- Gestion des fournisseurs.
- Gestion des autorisations.
- Configuration des intégrations.
- Tests de connexion.
- Vérification des quotas.
- Contrôle des licences.
- Contrôle des régions disponibles.
- Gestion des versions d'API.
- Surveillance des changements.
- Gestion des webhooks.
- Adaptateurs.
- Connecteurs personnalisés.
- Extensions.
- Plugins internes.
- SDK et API NLMN.
- Documentation développeur.

À terme, NLMN devra pouvoir accueillir de nouvelles capacités sans reconstruire toute l'application.

## M25 — SYSTEM ADMINISTRATION, SECURITY & OPERATIONS
### Administration et fiabilité de la plateforme

Fonctions :
- Gestion des utilisateurs.
- Gestion des espaces de travail.
- Gestion des rôles.
- Gestion des permissions.
- Sécurité des données.
- Sessions.
- Journaux d'activité.
- Audit des opérations.
- Sauvegardes.
- Restauration.
- Surveillance des services.
- Surveillance des erreurs.
- Gestion des incidents.
- Limitation des requêtes.
- Protection contre les abus.
- Gestion des secrets.
- Contrôle des coûts.
- Gestion des quotas.
- Santé du système.
- Contrôle des traitements locaux.
- Paramètres généraux.
- Documentation technique.

Ce module permettra à NLMN de devenir une véritable application maintenable, et non une accumulation de fonctionnalités.

---

# PARTIE II — CONTRATS NORMALISÉS DES 25 MODULES PRINCIPAUX

Chaque module ci-dessous conserve d'abord la fiche fonctionnelle de la vision approuvée (`Texte collé(9).txt`). Les champs techniques marqués **PROPOSITION À CONFIRMER** sont des éléments de conception à valider; ils ne signifient ni qu'une table, un agent, un écran ou une intégration existent déjà.

### Contrat détaillé — M01 — COMMAND CENTER

### Fiche source — vision validée

### Le centre de pilotage général

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M01 |
| **2. Nom officiel** | COMMAND CENTER |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Consulter le portefeuille, ouvrir/reprendre un projet, filtrer les tâches, traiter les alertes, rechercher globalement et personnaliser l’espace. |
| **8. Actions IA** | Résumer l’activité réelle, classer les blocages, suggérer la prochaine action à partir de tâches et statuts vérifiés; ne jamais fabriquer de chiffres. |
| **9. Agents spécialisés associés** | Workspace Coordinator; Operations Monitor; Notification Triage (rôles candidats). |
| **10. Données nécessaires** | projects, jobs, activity_events, notifications, provider_health_checks, user_settings. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Événements backend, Supabase PostgreSQL et Supabase Storage; aucune API externe obligatoire. |
| **13. Dépendances avec les autres modules** | M02, M23, M25. |
| **14. Workflows entrants et sortants** | Événements et états réels → agrégation → tableau de bord → action de l’utilisateur → journal. |
| **15. Écrans et espaces de travail** | /app (Command Center / Dashboard).; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Les projets, jobs, alertes et erreurs affichés correspondent aux enregistrements persistés; les états vides sont exacts. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Temps d’accès aux tâches; jobs en erreur; alertes traitées; fraîcheur des données. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M02 — AI CONTROL CENTER

### Fiche source — vision validée

### Le cerveau central de l'intelligence artificielle

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M02 |
| **2. Nom officiel** | AI CONTROL CENTER |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Ajouter/configurer un fournisseur, gérer les modèles autorisés, tester, comparer, choisir des règles de routage et consulter les consommations. |
| **8. Actions IA** | Classer les tâches, proposer un modèle admissible, exécuter un fallback autorisé et expliquer les décisions de routage. |
| **9. Agents spécialisés associés** | Model Router; Provider Health; Cost & Quota Guard (rôles candidats). |
| **10. Données nécessaires** | provider_registry, provider_models, provider_capabilities, provider_usage_events, provider_health_checks, routing_rules, prompt_versions. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Adaptateurs texte/image/audio/vidéo et endpoints fournisseurs; voir catalogues API/MCP, statut à vérifier fournisseur par fournisseur. |
| **13. Dépendances avec les autres modules** | M24, M25 et tous les modules consommateurs. |
| **14. Workflows entrants et sortants** | Demande métier → politique/coût/permission → sélection fournisseur → appel → validation sortie → journal d’usage. |
| **15. Écrans et espaces de travail** | /app/ai (AI Control Center).; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Secrets privilégiés uniquement dans Cloudflare Worker Secrets ou un gestionnaire sécurisé; métadonnées dans Supabase PostgreSQL; médias dans le bucket Supabase Storage privé; scopes minimaux; aucune clé secrète ou `service_role` dans le navigateur, la base, le stockage, Git, exports ou journaux. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Chaque appel indique fournisseur/modèle, statut, coût ou quota connu, durée et erreur; aucun secret n’est exposé. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Taux de réussite; latence; coût réellement observé; appels fallback; erreurs de quota. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M03 — RESEARCH & INTELLIGENCE ENGINE

### Fiche source — vision validée

### Le véritable moteur de recherche et d'investigation

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M03 |
| **2. Nom officiel** | RESEARCH & INTELLIGENCE ENGINE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Lancer une recherche, choisir domaines/périodes/langues, comparer et sauvegarder sources, examiner contradictions et exporter un rapport. |
| **8. Actions IA** | Décomposer une question, choisir les sources, dédupliquer, synthétiser et relier chaque assertion aux éléments sourcés. |
| **9. Agents spécialisés associés** | Research Planner; Source Collector; Evidence Reviewer (rôles candidats). |
| **10. Données nécessaires** | research_queries, research_sources, research_items, claims, source_relations, research_reports, saved_searches. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Moteurs de recherche, sources publiques/documentaires et API académiques; aucune source n’est réputée active. |
| **13. Dépendances avec les autres modules** | M02, M04, M05, M06, M22, M23, M24. |
| **14. Workflows entrants et sortants** | Question → plan de recherche → sources autorisées → collecte → comparaison → rapport sourcé → archivage. |
| **15. Écrans et espaces de travail** | /app/research.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Chaque source garde URL, éditeur, dates, méthode et statut; les inconnues/contradictions sont visibles. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Sources pertinentes vérifiées; doublons détectés; assertions sourcées; temps de recherche. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M04 — DISCOVERY INTELLIGENCE

### Fiche source — vision validée

### Détection des tendances, sujets et opportunités

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M04 |
| **2. Nom officiel** | DISCOVERY INTELLIGENCE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Créer des watchlists, sélectionner pays/langues/plateformes, définir périodes et consulter des signaux historisés. |
| **8. Actions IA** | Regrouper les signaux, comparer périodes/régions et proposer des hypothèses clairement séparées des mesures observées. |
| **9. Agents spécialisés associés** | Trend Analyst; Topic Monitor; Regional Signal Analyst (rôles candidats). |
| **10. Données nécessaires** | trend_signals, trend_observations, keywords, watchlists, trend_alerts, regional_snapshots. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Flux de tendances, RSS/Atom, données publiques et API officielles autorisées; accès/region/quota à vérifier. |
| **13. Dépendances avec les autres modules** | M02, M03, M05, M06, M07, M24. |
| **14. Workflows entrants et sortants** | Mots-clés/sujets → collecte périodique autorisée → normalisation → tendance documentée → alerte/brief. |
| **15. Écrans et espaces de travail** | /app/discovery.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Tout signal indique source, dates, couverture et limites; une tendance non prouvée n’est pas déclarée réelle. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Signaux vérifiés; fraîcheur; couverture régionale; alertes pertinentes. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M05 — MARKET & AUDIENCE INTELLIGENCE

### Fiche source — vision validée

### Comprendre les marchés et les publics

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M05 |
| **2. Nom officiel** | MARKET & AUDIENCE INTELLIGENCE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Définir marchés et audiences éditoriales, comparer segments, profils de créateurs et besoins non satisfaits. |
| **8. Actions IA** | Regrouper des besoins observables, décrire des personas éditoriaux non sensibles et documenter les limites d’échantillonnage. |
| **9. Agents spécialisés associés** | Market Research; Audience Analyst; Community Insight (rôles candidats). |
| **10. Données nécessaires** | market_profiles, audience_segments, audience_hypotheses, creator_profiles, editorial_personas, community_insights. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Recherche web autorisée, jeux de données publics et analytics appartenant à l’utilisateur, sous conditions. |
| **13. Dépendances avec les autres modules** | M03, M04, M06, M07, M18, M19, M26. |
| **14. Workflows entrants et sortants** | Marché/question → données publiques ou fournies → analyse → profil éditorial → stratégie. |
| **15. Écrans et espaces de travail** | /app/audience.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Limiter l’analyse aux données publiques autorisées ou fournies; ne pas inférer de caractéristiques sensibles ni accéder à des conversations privées sans permission. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Les profils sont reliés à des sources ou hypothèses et n’infèrent pas de caractéristiques sensibles. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Profils documentés; hypothèses validées; besoins sourcés; marchés comparables. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M06 — VIRAL & OPPORTUNITY LAB

### Fiche source — vision validée

### Laboratoire de concepts et d'opportunités

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M06 |
| **2. Nom officiel** | VIRAL & OPPORTUNITY LAB |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Saisir un sujet/brief, générer des angles/hooks, comparer des concepts et sélectionner une opportunité. |
| **8. Actions IA** | Proposer des concepts distincts, scorer avec critères explicables et signaler les preuves manquantes sans garantir la viralité. |
| **9. Agents spécialisés associés** | Opportunity Strategist; Hook Editor; Concept Architect (rôles candidats). |
| **10. Données nécessaires** | ideas, opportunities, hooks, concept_variants, opportunity_scores, content_gaps. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Moteurs de texte et recherche, uniquement si prix, quotas et droits sont vérifiés; mode manuel obligatoire. |
| **13. Dépendances avec les autres modules** | M03, M04, M05, M07, M08, M09, M27. |
| **14. Workflows entrants et sortants** | Brief/recherche → opportunités → angles/hooks → scorecard → concept choisi. |
| **15. Écrans et espaces de travail** | /app/viral.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Les variantes sont réellement différenciées et chaque score comporte une justification et un niveau de confiance. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Concepts évalués; taux de sélection; scorecards justifiées; opportunités testées. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M07 — STRATEGY & PLANNING

### Fiche source — vision validée

### Direction stratégique et planification

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M07 |
| **2. Nom officiel** | STRATEGY & PLANNING |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Définir objectifs, positionnement, piliers éditoriaux, calendrier, séries, campagnes et capacité de production. |
| **8. Actions IA** | Proposer des plans réalistes, répartir les formats et identifier les dépendances/ressources manquantes. |
| **9. Agents spécialisés associés** | Editorial Strategist; Campaign Planner; Capacity Planner (rôles candidats). |
| **10. Données nécessaires** | strategies, editorial_calendars, campaigns, content_plans, production_capacity, goals. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Calendrier interne et exports; aucune dépendance payante requise. |
| **13. Dépendances avec les autres modules** | M05, M06, M08, M09, M17, M20, M21, M32, M33. |
| **14. Workflows entrants et sortants** | Objectifs/audience → positionnement → plan éditorial → projets liés → revue des résultats. |
| **15. Écrans et espaces de travail** | /app/strategy.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Chaque contenu planifié est relié à un objectif, une date indicative, une capacité et un statut réel. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Plans exécutables; respect de cadence; projets en retard; objectifs suivis. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M08 — SCRIPT & STORY STUDIO

### Fiche source — vision validée

### Création et développement narratif

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M08 |
| **2. Nom officiel** | SCRIPT & STORY STUDIO |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Créer, éditer, structurer, versionner, comparer et approuver scripts, dialogues, personnages et storylines. |
| **8. Actions IA** | Rédiger ou réviser selon brief, analyser cohérence/rythme et relier les affirmations aux sources. |
| **9. Agents spécialisés associés** | Story Architect; Script Editor; Dialogue Reviewer; Claims Reviewer (rôles candidats). |
| **10. Données nécessaires** | scripts, script_versions, story_arcs, characters, dialogues, script_scenes, claim_records. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Modèles texte/vision et outils d’édition; le fournisseur est interchangeable et facultatif. |
| **13. Dépendances avec les autres modules** | M06, M07, M09, M10, M11, M12, M13, M14, M28, M29, M32. |
| **14. Workflows entrants et sortants** | Brief/opportunité → structure → script → vérification → version approuvée → storyboard/production. |
| **15. Écrans et espaces de travail** | /app/scripts.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Le script sauvegardé se recharge, ses versions sont comparables et les affirmations non vérifiées sont signalées. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Scripts approuvés; temps de révision; claims sourcés; corrections après QA. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M09 — CONTENT FACTORY

### Fiche source — vision validée

### Usine de production de contenus

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M09 |
| **2. Nom officiel** | CONTENT FACTORY |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Produire articles, posts, newsletters, guides, tutoriels et variantes liées à un projet source. |
| **8. Actions IA** | Générer et adapter des contenus structurés, maintenir cohérence éditoriale et contrôler les faits/métadonnées. |
| **9. Agents spécialisés associés** | Content Producer; Editorial QA; Variant Generator (rôles candidats). |
| **10. Données nécessaires** | content_items, content_variants, articles, social_posts, newsletters, content_versions. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Modèles texte et outils de contenu; génération manuelle toujours possible. |
| **13. Dépendances avec les autres modules** | M06, M07, M08, M10, M12, M14, M15, M16, M17, M31, M36. |
| **14. Workflows entrants et sortants** | Brief/script/source → contenu maître → variantes → QA → pack/export. |
| **15. Écrans et espaces de travail** | /app/content.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Chaque livrable garde son parent, sa langue, ses versions et ses sources; aucune variante ne perd les droits. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Livrables produits; variantes réutilisables; défauts éditoriaux; temps de production. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M10 — VISUAL INTELLIGENCE & IMAGE STUDIO

### Fiche source — vision validée

### Recherche, génération et création visuelle

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M10 |
| **2. Nom officiel** | VISUAL INTELLIGENCE & IMAGE STUDIO |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Rechercher/importer/générer/éditer des images, gérer moodboards, brand kits, miniatures et licences. |
| **8. Actions IA** | Proposer direction artistique, prompts, variantes et contrôles de cohérence visuelle; identifier les droits manquants. |
| **9. Agents spécialisés associés** | Art Director; Image Curator; Visual QA; Rights Reviewer (rôles candidats). |
| **10. Données nécessaires** | visual_assets, image_generations, brand_kits, moodboards, thumbnails, asset_rights. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Banques d’images à licence vérifiée, outils locaux et générateurs d’images selon disponibilité et droits. |
| **13. Dépendances avec les autres modules** | M08, M09, M11, M13, M16, M22, M29, M30, M31, M37. |
| **14. Workflows entrants et sortants** | Brief/scène → recherche ou génération autorisée → édition → droits/QA → asset versionné. |
| **15. Écrans et espaces de travail** | /app/visual.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Chaque asset a provenance, version, dimensions et droits; l’aperçu n’est pas confondu avec un fichier réel. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Assets validés; droits complets; temps de création; cohérence des variantes. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M11 — VIDEO GENERATION ENGINE

### Fiche source — vision validée

### Moteur de création vidéo

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M11 |
| **2. Nom officiel** | VIDEO GENERATION ENGINE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Choisir moteur vidéo autorisé, saisir prompt/références, configurer paramètres et gérer jobs/variantes. |
| **8. Actions IA** | Préparer prompts/scènes, sélectionner un moteur admissible et contrôler les limites et retours du fournisseur. |
| **9. Agents spécialisés associés** | Video Generation Planner; Scene Prompt Engineer; Generation QA (rôles candidats). |
| **10. Données nécessaires** | video_generation_jobs, generated_sequences, video_models, scene_variants, generation_parameters. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Moteurs vidéo externes ou modèles locaux seulement après vérification; aucune génération gratuite/illimitée présumée. |
| **13. Dépendances avec les autres modules** | M02, M10, M13, M22, M24, M30. |
| **14. Workflows entrants et sortants** | Scène approuvée → prompt et paramètres → provider/local engine → job → fichier rendu → validation. |
| **15. Écrans et espaces de travail** | /app/video-generation.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Moteur indisponible, quota nul, fichier de référence invalide, génération refusée ou coût non nul; ne pas basculer vers un fournisseur payant. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Le statut dépend de la réponse réelle; le fichier est lisible et ses limites/coûts/licences sont documentés. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Jobs terminés/échoués; temps réel; coût par génération; taux d’assets acceptés. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M12 — AUDIO & VOICE INTELLIGENCE

### Fiche source — vision validée

### Centre de production audio

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M12 |
| **2. Nom officiel** | AUDIO & VOICE INTELLIGENCE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Importer/enregistrer, transcrire, générer une voix autorisée, nettoyer, mixer et organiser pistes audio. |
| **8. Actions IA** | Transcrire, segmenter, proposer voix/intonations et aider au mixage selon moteurs testés. |
| **9. Agents spécialisés associés** | Speech Analyst; Voiceover Producer; Audio QA; Subtitle Assistant (rôles candidats). |
| **10. Données nécessaires** | audio_tracks, voice_profiles, transcripts, audio_jobs, sfx_assets, audio_mix_projects. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | FFmpeg, Faster-Whisper, TTS/STT locaux et API audio candidates; licences et performance à vérifier. |
| **13. Dépendances avec les autres modules** | M08, M09, M11, M13, M14, M15, M22, M30, M36. |
| **14. Workflows entrants et sortants** | Script/audio → transcription/voix → édition/mixage → synchronisation → QA → piste exportée. |
| **15. Écrans et espaces de travail** | /app/audio.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | L’audio se lit, les timestamps et droits sont conservés, les voix sensibles exigent consentement. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Transcriptions corrigées; qualité audio; synchronisation; temps de traitement. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M13 — MEDIA PRODUCTION FACTORY

### Fiche source — vision validée

### Montage, assemblage et rendu

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M13 |
| **2. Nom officiel** | MEDIA PRODUCTION FACTORY |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Importer médias, organiser timeline, découper/assembler, prévisualiser, créer proxies et exporter. |
| **8. Actions IA** | Proposer assemblage, détection de scènes, sous-titres et QA; aucune action destructrice sans validation. |
| **9. Agents spécialisés associés** | Timeline Assistant; Render Supervisor; Media QA; Recovery Agent (rôles candidats). |
| **10. Données nécessaires** | media_projects, timeline_tracks, timeline_clips, render_jobs, render_outputs, qc_results. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | FFmpeg/FFprobe, codecs, Worker Windows local et Supabase Storage pour les objets sources/exports privés lorsque configuré. |
| **13. Dépendances avec les autres modules** | M10, M11, M12, M14, M15, M17, M22, M25, M28, M29, M30, M37. |
| **14. Workflows entrants et sortants** | Assets validés → timeline → preview/proxy → rendu local/cloud autorisé → FFprobe/QA → export. |
| **15. Écrans et espaces de travail** | /app/production.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Échec de rendu, codec non pris en charge, manque d’espace disque/RAM, worker indisponible, export corrompu; conserver les travaux précédents et autoriser reprise/annulation. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Le rendu produit un vrai fichier lisible, avec audio/ratio/durée vérifiés; reprise et annulation gérées. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Rendus réussis; temps de rendu; échecs; ressources CPU/RAM; défauts détectés. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M14 — LOCALIZATION & GLOBAL CONTENT

### Fiche source — vision validée

### Adaptation internationale

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M14 |
| **2. Nom officiel** | LOCALIZATION & GLOBAL CONTENT |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Choisir langues source/cible, adapter textes, traduire, corriger sous-titres/doublages et valider les variantes. |
| **8. Actions IA** | Traduire puis localiser séparément, préserver sens/faits, repérer ambiguïtés et synchroniser les segments. |
| **9. Agents spécialisés associés** | Translator; Cultural Reviewer; Subtitle QA; Dubbing Coordinator (rôles candidats). |
| **10. Données nécessaires** | locales, translations, subtitle_tracks, localization_variants, glossaries, dubbing_jobs. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Modèles traduction, Argos/LibreTranslate ou fournisseurs voix; couverture linguistique/licence à tester. |
| **13. Dépendances avec les autres modules** | M08, M09, M12, M15, M16, M17, M19, M36. |
| **14. Workflows entrants et sortants** | Contenu source → traduction → adaptation culturelle → QA linguistique/audio → variante approuvée. |
| **15. Écrans et espaces de travail** | /app/localization.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | La variante reste liée à l’original; faits, noms, timecodes et droits voix sont validés. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Langues supportées par moteur; corrections; timecodes conformes; variantes approuvées. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M15 — REPURPOSING ENGINE

### Fiche source — vision validée

### Transformation intelligente de contenus existants

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M15 |
| **2. Nom officiel** | REPURPOSING ENGINE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Importer un média autorisé, transcrire, sélectionner des segments et créer des formats dérivés. |
| **8. Actions IA** | Repérer des passages candidats, générer variantes et captions en gardant le lien avec le contenu parent. |
| **9. Agents spécialisés associés** | Clip Finder; Repurposing Planner; Derivative QA (rôles candidats). |
| **10. Données nécessaires** | repurposing_jobs, source_media, clip_candidates, derived_content, repurpose_variants. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | FFmpeg, transcription locale et parseurs de documents; API externe facultative. |
| **13. Dépendances avec les autres modules** | M03, M08, M09, M10, M11, M12, M13, M14, M16, M17, M22, M37, M38. |
| **14. Workflows entrants et sortants** | Source autorisée → transcription/analyse → segments candidats → sélection humaine → variantes → exports. |
| **15. Écrans et espaces de travail** | /app/repurpose.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Les timecodes sont vérifiables, l’utilisateur valide chaque extrait et la source parent reste attachée. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Extraits sélectionnés; variantes exportées; temps gagné; erreurs de découpe. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M16 — PLATFORM INTELLIGENCE

### Fiche source — vision validée

### Compréhension des plateformes de distribution

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M16 |
| **2. Nom officiel** | PLATFORM INTELLIGENCE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Gérer profils de plateformes, règles, formats, comptes/destinations déclarés et checklists. |
| **8. Actions IA** | Adapter les recommandations de format/métadonnées à partir de règles officielles datées et signaler celles qui sont périmées. |
| **9. Agents spécialisés associés** | Platform Rules Analyst; Format Adapter; Policy Monitor (rôles candidats). |
| **10. Données nécessaires** | platform_profiles, platform_rules, format_specs, account_profiles, platform_api_records. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Documentation officielle des plateformes et API de lecture autorisées; profils versionnés. |
| **13. Dépendances avec les autres modules** | M05, M07, M09, M14, M17, M18, M19, M20, M31, M34, M36, M38. |
| **14. Workflows entrants et sortants** | Profil/règles officielles → vérification/date → adaptation → checklist → publication manuelle. |
| **15. Écrans et espaces de travail** | /app/platforms.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Chaque règle est sourcée, datée, versionnée et conditionnelle à la plateforme/pays/type de compte. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Profils à jour; conformité des exports; erreurs de format évitées. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M17 — DISTRIBUTION & PUBLISHING CENTER

### Fiche source — vision validée

### Centre de préparation et de distribution

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M17 |
| **2. Nom officiel** | DISTRIBUTION & PUBLISHING CENTER |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Préparer les packs, vérifier fichiers/métadonnées/droits, enregistrer la publication manuelle et URL réelle. |
| **8. Actions IA** | Composer des packs adaptés, générer métadonnées et signaler les éléments manquants; pas d’auto-publication en V1. |
| **9. Agents spécialisés associés** | Distribution Planner; Publication Pack QA; Manual Publication Tracker (rôles candidats). |
| **10. Données nécessaires** | publication_packs, distribution_plans, manual_publications, publication_checklists, publication_history. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Aucune API de publication nécessaire en V1; publication manuelle, APIs de lecture plus tard sous approbation. |
| **13. Dépendances avec les autres modules** | M07, M09, M14, M16, M18, M19, M21, M31, M33, M38. |
| **14. Workflows entrants et sortants** | Contenu validé → format/profil → pack → validation → publication utilisateur → URL/statut enregistré. |
| **15. Écrans et espaces de travail** | /app/distribution.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Pack incomplet, profil plateforme périmé, licence inconnue ou export absent; bloquer l’état READY. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | L’utilisateur publie; chaque pack bloque si fichier/licence/métadonnée essentielle manque. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Packs READY conformes; publications documentées; erreurs de préparation. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M18 — COMMUNITY & ENGAGEMENT INTELLIGENCE

### Fiche source — vision validée

### Gestion des communautés et interactions

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M18 |
| **2. Nom officiel** | COMMUNITY & ENGAGEMENT INTELLIGENCE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Importer/consulter des commentaires accessibles, classer retours, préparer FAQ et brouillons de réponse. |
| **8. Actions IA** | Identifier thèmes/questions, résumer signaux publics et proposer réponses soumises à validation. |
| **9. Agents spécialisés associés** | Community Analyst; FAQ Curator; Response Draft Assistant (rôles candidats). |
| **10. Données nécessaires** | community_sources, comment_samples, comment_themes, faq_items, response_drafts, community_conversations. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | APIs publiques/officialisées de commentaires ou imports utilisateur, sous autorisation; pas de mots de passe sociaux. |
| **13. Dépendances avec les autres modules** | M05, M16, M17, M19, M20, M26, M33. |
| **14. Workflows entrants et sortants** | Données autorisées/import → anonymisation si utile → thèmes/FAQ → brouillons → validation humaine. |
| **15. Écrans et espaces de travail** | /app/community.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Limiter l’analyse aux données publiques autorisées ou fournies; ne pas inférer de caractéristiques sensibles ni accéder à des conversations privées sans permission. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Aucun compte privé n’est accédé sans autorisation; aucune réponse publique sans validation humaine. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Questions récurrentes traitées; thèmes identifiés; délais de réponse; brouillons validés. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M19 — ANALYTICS & PERFORMANCE INTELLIGENCE

### Fiche source — vision validée

### Analyse réelle des performances

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M19 |
| **2. Nom officiel** | ANALYTICS & PERFORMANCE INTELLIGENCE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Saisir/importer des métriques, relier une publication et comparer contenus/campagnes/périodes. |
| **8. Actions IA** | Analyser les données observées, comparer seulement des métriques compatibles et expliquer l’incertitude. |
| **9. Agents spécialisés associés** | Performance Analyst; Metrics Validator; Reporting Agent (rôles candidats). |
| **10. Données nécessaires** | performance_snapshots, metric_definitions, content_performance, campaign_performance, analytics_imports. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Saisie manuelle/CSV d'abord; analytics officielles en lecture seule si OAuth et scopes autorisés. |
| **13. Dépendances avec les autres modules** | M01, M05, M07, M17, M18, M20, M34, M35, M38. |
| **14. Workflows entrants et sortants** | Publication/mesures → validation de provenance → normalisation → comparaison → rapport. |
| **15. Écrans et espaces de travail** | /app/analytics.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Source MANUAL/API/IMPORT et définition sont distinguées; pas de zéro inventé ni de causalité inférée. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Complétude de données; comparaisons valides; rapports périodiques; métriques sourcées. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M20 — GROWTH & OPTIMIZATION ENGINE

### Fiche source — vision validée

### Croissance et amélioration continue

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M20 |
| **2. Nom officiel** | GROWTH & OPTIMIZATION ENGINE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Définir objectifs de croissance, suivre plans, lancer expériences et transformer constats en actions testables. |
| **8. Actions IA** | Repérer schémas dans données documentées, proposer des tests et ajuster calendriers sans prétendre connaître les algorithmes internes. |
| **9. Agents spécialisés associés** | Growth Strategist; Experiment Analyst; Learning Planner (rôles candidats). |
| **10. Données nécessaires** | growth_goals, growth_plans, experiments, experiment_results, learning_items, optimization_recommendations. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Données internes issues des modules 19 et 17; aucune collecte cachée. |
| **13. Dépendances avec les autres modules** | M05, M07, M17, M19, M21, M26, M32, M33, M34, M35. |
| **14. Workflows entrants et sortants** | Objectifs/baseline → plan → production/distribution → mesure → expérience → recommandation prudente. |
| **15. Écrans et espaces de travail** | /app/growth.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Les recommandations renvoient aux données et périodes; les résultats insuffisants sont signalés. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Objectifs suivis; expériences concluantes; recommandations testées; progression observée. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M21 — BUSINESS & MONETIZATION ENGINE

### Fiche source — vision validée

### Développement commercial et monétisation

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M21 |
| **2. Nom officiel** | BUSINESS & MONETIZATION ENGINE |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Décrire offres, modèles de revenus, prospects, partenariats, dépenses et revenus réellement déclarés. |
| **8. Actions IA** | Comparer modèles économiques, préparer propositions et analyser rentabilité à partir des données fournies. |
| **9. Agents spécialisés associés** | Business Model Analyst; Partnership Assistant; Revenue Analyst (rôles candidats). |
| **10. Données nécessaires** | monetization_models, offers, leads, partnerships, sponsorships, revenue_records, expense_records, conversions. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Exports/comptabilité déclarative; passerelles de paiement uniquement après éligibilité pays, frais, conformité et accord. |
| **13. Dépendances avec les autres modules** | M07, M17, M19, M20, M22, M25, M33, M38. |
| **14. Workflows entrants et sortants** | Marché/offre → prospect/partenaire → proposition → suivi → revenus/dépenses déclarés → bilan. |
| **15. Écrans et espaces de travail** | /app/business.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Donnée financière incomplète, devise/période absente, frais non vérifiés ou passerelle non éligible; aucune transaction simulée. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Données commerciales et financières privées, accès propriétaire uniquement au démarrage, journaliser les exports; pas de données de paiement sensibles. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Les montants sont saisis/importés avec devise/source/date; aucun paiement ou transaction n'est simulé. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Prospects qualifiés; offres suivies; revenus déclarés; marge documentée; conversions sourcées. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M22 — ASSET & KNOWLEDGE MANAGEMENT

### Fiche source — vision validée

### Bibliothèque centrale et mémoire de production

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M22 |
| **2. Nom officiel** | ASSET & KNOWLEDGE MANAGEMENT |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Importer, classer, taguer, rechercher, versionner, relier et archiver ressources et connaissances. |
| **8. Actions IA** | Proposer tags/résumés, dédupliquer, retrouver ressources et signaler les droits ou relations incomplets. |
| **9. Agents spécialisés associés** | Knowledge Curator; Asset Librarian; Rights Reviewer (rôles candidats). |
| **10. Données nécessaires** | assets, documents, knowledge_items, prompt_templates, asset_versions, license_records, content_relationships. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Supabase PostgreSQL/Storage et fichiers locaux contrôlés; moteurs de recherche locale/sémantique à activer après vérification. |
| **13. Dépendances avec les autres modules** | M03, M08, M10, M11, M12, M13, M14, M15, M17, M19, M23, M24, M25, M37. |
| **14. Workflows entrants et sortants** | Import → provenance/droits → indexation → recherche → réutilisation → version/archivage. |
| **15. Écrans et espaces de travail** | /app/library.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Les fichiers restent reliés aux droits, versions et projets; suppression protégée si ressource référencée. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Ressources retrouvées; complétude de droits; doublons évités; temps de recherche. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M23 — WORKFLOW & AI AGENT ORCHESTRATOR

### Fiche source — vision validée

### Le système d'agents autonomes contrôlés

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M23 |
| **2. Nom officiel** | WORKFLOW & AI AGENT ORCHESTRATOR |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Créer/consulter workflows, définir étapes, permissions, dépendances, validations et lancer/annuler des missions. |
| **8. Actions IA** | Décomposer des missions, affecter outils autorisés, suivre tâches, reprendre les erreurs et demander approbation humaine. |
| **9. Agents spécialisés associés** | Workflow Planner; Agent Dispatcher; Approval Coordinator; Recovery Manager (rôles candidats). |
| **10. Données nécessaires** | agent_definitions, workflows, workflow_runs, workflow_steps, approval_requests, tool_permissions, execution_events. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Cloudflare Queues/Workflows seulement si requis et autorisés; orchestration interne et journaux. |
| **13. Dépendances avec les autres modules** | M01, M02, M24, M25 et modules consommateurs. |
| **14. Workflows entrants et sortants** | Objectif → plan → permissions/budget → approbations → exécution des étapes → vérification → rapport. |
| **15. Écrans et espaces de travail** | /app/orchestrator.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Permissions par outil, approbations humaines, budgets/quotas, journal d’étapes; interdiction d’acheter, publier ou modifier des ressources externes sans autorisation. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Chaque étape a entrée/sortie, statut réel, permission et preuve; pas d’action externe engageante sans confirmation. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Workflows exécutés; taux d’échec; reprises réussies; actions bloquées correctement. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M24 — INTEGRATION & EXTENSION HUB

### Fiche source — vision validée

### Connexion aux outils et services externes

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M24 |
| **2. Nom officiel** | INTEGRATION & EXTENSION HUB |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Consulter le registre, ajouter connecteurs, configurer autorisations et tester les endpoints/intégrations. |
| **8. Actions IA** | Classifier les intégrations, expliquer compatibilité et restrictions, suggérer alternatives après vérification. |
| **9. Agents spécialisés associés** | Integration Curator; API Compatibility Analyst; Connector QA (rôles candidats). |
| **10. Données nécessaires** | provider_registry, api_endpoints, mcp_servers, integration_configs, integration_tests, provider_limits, license_records, webhooks. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | REST/SDK/MCP/CLI/local, documentations officielles; tous les connecteurs candidats doivent être testés. |
| **13. Dépendances avec les autres modules** | M02, M23, M25 et tous les modules intégrés. |
| **14. Workflows entrants et sortants** | Fournisseur candidat → vérification docs/région/coût/licence → configuration → test → statut ACTIVE ou bloqué. |
| **15. Écrans et espaces de travail** | /app/integrations.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Secrets privilégiés uniquement dans Cloudflare Worker Secrets ou un gestionnaire sécurisé; métadonnées dans Supabase PostgreSQL; médias dans le bucket Supabase Storage privé; scopes minimaux; aucune clé secrète ou `service_role` dans le navigateur, la base, le stockage, Git, exports ou journaux. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Un connecteur n'est ACTIVE qu'après test réel; région, coûts, quotas, droits commerciaux et scopes sont affichés. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Connecteurs testés; taux de réussite; fournisseurs périmés; couverture de capacités. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---

### Contrat détaillé — M25 — SYSTEM ADMINISTRATION, SECURITY & OPERATIONS

### Fiche source — vision validée

### Administration et fiabilité de la plateforme

### Contrat en 25 dimensions — proposition technique

| Dimension | Spécification |
|---|---|
| **1. Identifiant unique** | M25 |
| **2. Nom officiel** | SYSTEM ADMINISTRATION, SECURITY & OPERATIONS |
| **3. Mission** | Mission décrite par la fiche fonctionnelle source. |
| **4. Objectifs** | Réaliser la mission décrite ci-dessus avec des résultats persistants, vérifiables et réutilisables. **PROPOSITION À CONFIRMER.** |
| **5. Sous-modules** | À décomposer en sous-modules pendant la conception détaillée. |
| **6. Fonctionnalités détaillées** | La liste complète des fonctions de la vision source est conservée verbatim dans la fiche source immédiatement au-dessus; les sous-fonctionnalités seront décomposées en REQ atomiques avant développement. |
| **7. Actions utilisateur** | Gérer utilisateurs/espaces/rôles, politiques, sauvegardes, audit, incidents, santé et paramètres système. |
| **8. Actions IA** | Détecter anomalies opérationnelles documentées, résumer incidents et proposer diagnostics non destructifs. |
| **9. Agents spécialisés associés** | Security Auditor; Operations Supervisor; Backup Monitor; Incident Triage (rôles candidats). |
| **10. Données nécessaires** | users, workspaces, workspace_members, roles, permissions, sessions, audit_events, incidents, backups, system_settings. **Entités logiques candidates; à valider.** |
| **11. Tables et relations concernées** | Tables Supabase PostgreSQL candidates issues des entités ci-dessus; relations minimales via workspace_id, owner_id, project_id, asset_id ou source_id selon le cas. Migrations non créées à ce stade. |
| **12. API et intégrations nécessaires** | Cloudflare Workers, Supabase PostgreSQL/Storage, journaux et contrôles internes; aucune ressource Cloudflare préexistante modifiée sans accord. |
| **13. Dépendances avec les autres modules** | Tous les modules; dépendance de contrôle avec M01, M02, M23, M24. |
| **14. Workflows entrants et sortants** | Événements système → contrôles de sécurité/état → alertes → diagnostic → action autorisée → preuve. |
| **15. Écrans et espaces de travail** | /app/admin.; routes indicatives à harmoniser avec le routeur global. |
| **16. Gestion des erreurs** | Entrée invalide, permission insuffisante, service indisponible, quota dépassé, timeout, stockage échoué ou données incomplètes; conserver les états précédents et afficher une erreur vérifiable. |
| **17. Permissions** | V1 mono-propriétaire; permissions serveur par workspace et ressource; lecture seule pour les intégrations non nécessaires; approbation explicite pour toute action externe engageante. |
| **18. Sécurité** | Contrôles côté serveur, isolation par propriétaire/espace, validation des entrées/fichiers, journalisation non sensible et secrets hors du navigateur/Git. |
| **19. Coûts et quotas** | Objectif 0 FCFA obligatoire autant que possible; aucun fournisseur payant ou quota facturable activé par défaut; afficher prix, limites et région avant activation. |
| **20. Solutions gratuites et locales envisageables** | Mode manuel prioritaire; logiciels open source et traitements locaux lorsque compatibles; API gratuites seulement après vérification officielle du quota, de la région, de la licence et de l’usage commercial. |
| **21. Conditions d’activation** | Contrat API/UI implémenté, stockage persistant, permissions testées, dépendances disponibles; connecteur externe = ACTIVE uniquement après documentation, autorisation, quota, licence et test réel. |
| **22. Critères de validation** | Accès refusé par défaut; audit des actions; restauration testée avant de la déclarer fiable; secrets externalisés. |
| **23. Tests attendus** | Tests de création/lecture/modification/rechargement, états vide/chargement/erreur, permissions positives/négatives, limites, reprise/annulation si applicable et non-régression; résultats à archiver. |
| **24. Indicateurs de réussite** | Incidents détectés; temps de rétablissement; sauvegardes vérifiées; tests d’accès négatifs réussis. |
| **25. Statut réel de développement** | REQUIREMENT / PLANNED. Cette reconstruction est une spécification documentaire; aucun écran, endpoint, table, agent, connecteur ou rendu n'est déclaré implémenté ou testé par ce document. |

---



# NO LIMITS MEDIA NETWORK — EXTENSION VIRAL CONTENT & AUDIENCE GROWTH

**Document maître complémentaire — systèmes M26 à M38**  
**Version :** 1.0 — proposition validée par le propriétaire  
**Date :** 30 novembre 2026  
**Statut :** spécification cible approuvée — aucune fonctionnalité n'est déclarée développée ou active  
**Document parent :** NO_LIMITS_MEDIA_NETWORK_MASTER_M01-M38_v3.md  
**Protocole obligatoire :** NO_LIMITS_MEDIA_NETWORK_EXECUTION_PROTOCOL.md

## 1. Décision et portée

Le propriétaire a validé l'extension de la vision de NO LIMITS MEDIA NETWORK afin de placer la création de vidéos à fort potentiel de diffusion, la compréhension des audiences, la qualité narrative, la rétention, l'expérimentation et la croissance durable au cœur de toute la chaîne de production.

Cette extension ajoute **13 systèmes fonctionnels identifiés M26 à M38**. Ils ne doivent pas devenir 13 applications isolées ni nécessairement 13 entrées principales dans la navigation. Ils constituent des domaines fonctionnels transversaux, intégrés aux 25 grands modules existants. Cette organisation conserve une architecture cohérente et évite la multiplication artificielle des modules.

**Principe central :** NLMN doit aider à découvrir une opportunité éditoriale, comprendre son audience, concevoir un concept différencié, construire une narration solide, produire un contenu audiovisuel réel, l'adapter aux plateformes, préparer sa diffusion, mesurer les résultats disponibles et apprendre des résultats observés.

La viralité n'est jamais garantie. Tout score de potentiel est une heuristique explicable, accompagnée de ses critères, de ses données d'entrée, de son niveau de confiance et de ses limites. Les métriques réelles doivent provenir d'une API autorisée ou d'une saisie clairement identifiée comme manuelle.

## 2. Décisions non négociables héritées du document maître et du protocole

- Nom du produit : **NO LIMITS MEDIA NETWORK**.
- Application réelle, pas une maquette, un simple chatbot ou un tableau de bord décoratif.
- **Firebase interdit**. Stack de référence : React + TypeScript + Vite, Cloudflare Workers + Static Assets, Supabase PostgreSQL/Auth/Storage comme plateforme de données, Cloudflare Queues si justifiées, Worker Secrets, GitHub et worker Windows local restreint pour les traitements lourds.
- Le projet Supabase `NO LIMIT NETWORK` est approuvé pour NLMN selon ADR-0001; le nom NEXA était une erreur de dénomination. Les autres projets Supabase et Workers Cloudflare préexistants restent hors périmètre sans autorisation.
- Publication sociale manuelle dans la première version. NLMN prépare les packs, mais ne publie pas automatiquement.
- Priorité aux solutions gratuites, open source et locales. Aucune dépense, API payante, souscription ou action engageante sans validation.
- Vérifier pour chaque fournisseur : disponibilité réelle depuis le Cameroun, inscription, quotas, coûts, licences, droits commerciaux, attribution, approbations et date de vérification.
- Aucun scraping massif, contournement de restrictions, faux engagement, faux commentaires, spam ou manipulation trompeuse.
- Ne pas inventer de tendances, sources, statistiques, vues, rétention, connexions ou tests.
- Les droits des médias, musiques, voix, images, vidéos, marques et personnes doivent être contrôlés.
- Les rendus lourds ne doivent pas être exécutés dans une requête HTTP courte. Utiliser le worker local ou un mécanisme asynchrone approprié.
- Toute exigence doit être suivie, testée et prouvée selon le protocole obligatoire.

## 3. Résultat produit attendu

À partir d'une idée, d'un thème, d'un texte, d'un document, d'un média ou d'une vidéo source, NLMN doit pouvoir orchestrer le parcours suivant :

1. Détecter des sujets et signaux d'intérêt avec sources et dates.
2. Comprendre les besoins, questions et contextes d'une audience.
3. Évaluer plusieurs opportunités et angles éditoriaux.
4. Construire des concepts distincts et des séries potentielles.
5. Concevoir des hooks visuels, sonores et narratifs.
6. Écrire et contrôler la structure du récit.
7. Découper le contenu en scènes et plans.
8. Préparer ou produire les ressources visuelles et sonores.
9. Monter, sous-titrer, traduire et contrôler le fichier vidéo.
10. Créer des miniatures, titres et métadonnées adaptés.
11. Décliner le contenu en plusieurs formats et langues.
12. Préparer les packs de publication manuelle.
13. Enregistrer les résultats réellement disponibles.
14. Comparer les variantes et capitaliser les enseignements.

## 4. Architecture fonctionnelle : systèmes M26 à M38

Les systèmes sont décrits ci-dessous. Chaque fiche utilise les 25 dimensions de spécification demandées dans la vision initiale. Les API et outils cités sont des candidats, pas des intégrations réputées actives.


## M26 — AUDIENCE INTELLIGENCE ENGINE
**Mission :** Comprendre les audiences et leurs intérêts observables afin d'aider à choisir des sujets, des angles et des formats pertinents, sans inférer de caractéristiques sensibles ni prétendre connaître les intentions privées des personnes.
- **Identifiant unique :** M26
- **Nom officiel :** AUDIENCE INTELLIGENCE ENGINE
- **Mission :** Comprendre les audiences et leurs intérêts observables afin d'aider à choisir des sujets, des angles et des formats pertinents, sans inférer de caractéristiques sensibles ni prétendre connaître les intentions privées des personnes.
- **Objectifs :** Comprendre les audiences et leurs intérêts observables afin d'aider à choisir des sujets, des angles et des formats pertinents, sans inférer de caractéristiques sensibles ni prétendre connaître les intentions privées des personnes.
- **Sous-modules :** Audience segments éditoriaux déclarés; Questions et besoins récurrents; Analyse de commentaires publics autorisés/importés; Intentions de recherche et thèmes associés; Comparaison pays/langues/plateformes; Audience profile par marque et série
- **Fonctionnalités détaillées :** Audience segments éditoriaux déclarés; Questions et besoins récurrents; Analyse de commentaires publics autorisés/importés; Intentions de recherche et thèmes associés; Comparaison pays/langues/plateformes; Audience profile par marque et série
- **Actions utilisateur :** Définir une audience, choisir un pays/langue/plateforme, importer des commentaires ou sources autorisés, filtrer les thèmes, comparer deux audiences et enregistrer une hypothèse.
- **Actions IA :** Classer les thèmes, regrouper les questions, extraire les besoins explicites, signaler les contradictions et proposer des angles éditoriaux avec sources et confiance.
- **Agents spécialisés associés :** Audience Research Agent; Comment Analysis Agent; Localization Agent; Evidence Verification Agent.
- **Données nécessaires :** audience_profiles, audience_hypotheses, audience_questions, comment_samples, topic_clusters, source_records, analysis_runs.
- **API et intégrations nécessaires :** Recherche web autorisée, données publiques sous conditions, API de plateformes approuvées, exports fournis par le propriétaire. Pas d'accès privé non autorisé.
- **Dépendances avec les autres modules :** M03 Research & Intelligence Engine; M04 Discovery Intelligence; M05 Market & Audience Intelligence; M18 Community & Engagement; M19 Analytics; M24 Integration Hub.
- **Workflows entrants et sortants :** Brief audience → collecte autorisée → nettoyage/anonymisation → regroupement → analyse → validation humaine → idées et scripts.
- **Écrans et espaces de travail :** Audience Workspace avec filtres, segments éditoriaux, questions, sources, comparaison et historique.
- **Gestion des erreurs :** Source inaccessible, échantillon insuffisant, langue mal détectée, doublons, données périmées ou permissions manquantes; afficher la limite et conserver les résultats valides.
- **Permissions :** Accès propriétaire au départ; rôles lecture/analyse/édition plus tard; import et export contrôlés.
- **Sécurité :** Minimisation des données, suppression des identifiants non nécessaires, contrôle d'accès, durée de conservation, provenance et conformité aux conditions de source.
- **Coûts et quotas :** Gratuit/local prioritaire; coûts possibles de recherche/API à bloquer avant activation.
- **Solutions gratuites et locales envisageables :** Sources publiques autorisées, exports manuels, outils locaux de traitement de texte; fournisseurs externes seulement après vérification.
- **Conditions d'activation :** Documentation officielle, accès depuis le Cameroun, conditions d'utilisation, quotas, droits de conservation et test réel documentés.
- **Critères de validation :** Une analyse affiche échantillon, période, filtres, sources, méthode, limites et permet de reproduire le résultat.
- **Tests attendus :** Tests langues, doublons, données vides, sources interdites, anonymisation, permissions, erreurs API et exactitude des liens.
- **Indicateurs de réussite :** Couverture des sources, fraîcheur, taux d'éléments vérifiables, utilité des hypothèses validées par le créateur.
- **Statut réel de développement :** REQUIREMENT / PLANNED; aucun connecteur réputé actif.


## M27 — VIRAL CONTENT ENGINE
**Mission :** Orchestrer l'identification et l'évaluation d'opportunités de contenus vidéo à fort potentiel d'intérêt et de partage, avec une méthode transparente et sans promesse de viralité.
- **Identifiant unique :** M27
- **Nom officiel :** VIRAL CONTENT ENGINE
- **Mission :** Orchestrer l'identification et l'évaluation d'opportunités de contenus vidéo à fort potentiel d'intérêt et de partage, avec une méthode transparente et sans promesse de viralité.
- **Objectifs :** Orchestrer l'identification et l'évaluation d'opportunités de contenus vidéo à fort potentiel d'intérêt et de partage, avec une méthode transparente et sans promesse de viralité.
- **Sous-modules :** Opportunity scoring explicable; Angle differentiation analyzer; Format and platform fit; Content gap detector; Share/comment/watch rationale; Opportunity watchlist; Creative brief generator
- **Fonctionnalités détaillées :** Opportunity scoring explicable; Angle differentiation analyzer; Format and platform fit; Content gap detector; Share/comment/watch rationale; Opportunity watchlist; Creative brief generator
- **Actions utilisateur :** Saisir sujet, objectif, audience, région, langue, plateforme, format, durée, ressources et niveau de preuve attendu; comparer, sauvegarder ou rejeter des concepts.
- **Actions IA :** Générer des concepts distincts, analyser nouveauté, clarté, intérêt, potentiel narratif, faisabilité, concurrence estimée et besoins de vérification.
- **Agents spécialisés associés :** Trend Research Agent; Strategy Agent; Concept Agent; Fact-check Agent; Production Planner Agent.
- **Données nécessaires :** opportunities, opportunity_scores, score_dimensions, creative_briefs, competing_angles, evidence_links, review_decisions.
- **API et intégrations nécessaires :** M03 Trend Radar, recherche web, tendances issues de sources accessibles, catalogues de recherche autorisés et outils IA configurés.
- **Dépendances avec les autres modules :** M03 Research; M04 Discovery; M05 Audience; M06 Viral & Opportunity Lab; M07 Strategy; M08 Script & Story; M09 Content Factory; M23 Orchestrator.
- **Workflows entrants et sortants :** Sujet → recherche → audience → lacunes → concepts → score explicable → revue humaine → brief de production.
- **Écrans et espaces de travail :** Opportunity Board avec classement, filtres, comparaison côte à côte, preuves, confiance, coût/complexité et actions de conversion en projet.
- **Gestion des erreurs :** Données insuffisantes, score non calculable, tendances contradictoires, API limitée ou absence de preuve; afficher 'indéterminé' plutôt qu'un faux score.
- **Permissions :** Le propriétaire valide la sélection finale; les agents peuvent proposer, jamais déclarer un succès garanti.
- **Sécurité :** Journaliser les sources et versions de prompt; filtrer les contenus illicites, trompeurs ou portant atteinte aux droits.
- **Coûts et quotas :** Calcul local des heuristiques; génération IA soumise à quotas et plafond de dépenses nul par défaut.
- **Solutions gratuites et locales envisageables :** Scoring local documenté, recherche manuelle et fournisseurs gratuits vérifiés.
- **Conditions d'activation :** Méthodologie de score versionnée; provenance des données; disponibilité régionale et quotas des fournisseurs vérifiés.
- **Critères de validation :** Chaque score est décomposé, reproductible, daté et accompagné de confiance et limites; plusieurs concepts sont réellement différenciés.
- **Tests attendus :** Tests de score, absence de données, données biaisées, contradictions, répétitions de concepts, et comparaison avec jugement humain.
- **Indicateurs de réussite :** Part des concepts retenus, diversité des angles, faisabilité, précision des hypothèses après publication; jamais une 'probabilité de viralité' non démontrée.
- **Statut réel de développement :** REQUIREMENT / PLANNED; score heuristique, non prédictif.


## M28 — RETENTION ENGINEERING
**Mission :** Améliorer la clarté, la progression narrative et le rythme d'une vidéo en repérant les passages susceptibles de perdre l'attention, sans utiliser de manipulation trompeuse.
- **Identifiant unique :** M28
- **Nom officiel :** RETENTION ENGINEERING
- **Mission :** Améliorer la clarté, la progression narrative et le rythme d'une vidéo en repérant les passages susceptibles de perdre l'attention, sans utiliser de manipulation trompeuse.
- **Objectifs :** Améliorer la clarté, la progression narrative et le rythme d'une vidéo en repérant les passages susceptibles de perdre l'attention, sans utiliser de manipulation trompeuse.
- **Sous-modules :** Opening and first-seconds review; Narrative promise tracking; Pacing and repetition review; Information-density map; Transition and continuity audit; Payoff and ending review; Retention timeline hypothesis
- **Fonctionnalités détaillées :** Opening and first-seconds review; Narrative promise tracking; Pacing and repetition review; Information-density map; Transition and continuity audit; Payoff and ending review; Retention timeline hypothesis
- **Actions utilisateur :** Soumettre script, storyboard, transcription ou montage; définir format et durée; demander une analyse, accepter/refuser des suggestions et comparer les versions.
- **Actions IA :** Repérer introduction lente, répétitions, digressions, transitions faibles, promesses non résolues, manque de contexte et fin sans conclusion.
- **Agents spécialisés associés :** Script Editor Agent; Story Analyst Agent; Video QA Agent; Audience Research Agent.
- **Données nécessaires :** retention_reviews, script_segments, pacing_notes, narrative_promises, revision_suggestions, version_comparisons.
- **API et intégrations nécessaires :** Modèles de langage configurés; transcription locale Faster-Whisper; FFprobe/FFmpeg pour métadonnées et timecodes.
- **Dépendances avec les autres modules :** M06 Viral Lab; M08 Script & Story; M09 Content Factory; M13 Media Production; M19 Analytics; M20 Growth.
- **Workflows entrants et sortants :** Script/vidéo → segmentation → diagnostic → recommandations → révision → comparaison → validation humaine.
- **Écrans et espaces de travail :** Timeline d'analyse avec segments, timecodes, problèmes, justification, gravité et proposition de correction.
- **Gestion des erreurs :** Transcription manquante, timecodes incohérents, langue inconnue ou média illisible; offrir une analyse textuelle limitée si possible.
- **Permissions :** Suggestions non destructives; l'original est conservé; toute réécriture ou coupe est validée.
- **Sécurité :** Ne pas écraser le média source; conserver les versions et contrôler les accès aux fichiers.
- **Coûts et quotas :** Analyse texte locale ou via quota gratuit vérifié; analyse vidéo coûteuse désactivée par défaut.
- **Solutions gratuites et locales envisageables :** Scripts, transcriptions locales, FFmpeg/FFprobe; IA gratuite uniquement après vérification.
- **Conditions d'activation :** Moteur testé sur des scripts et vidéos de référence; limites et langues prises en charge documentées.
- **Critères de validation :** Chaque remarque cite un passage ou timecode et explique le problème; l'utilisateur peut comparer avant/après.
- **Tests attendus :** Tests de timecodes, faux positifs, textes courts/longs, langues, répétitions, sauvegarde des versions.
- **Indicateurs de réussite :** Taux de suggestions acceptées, réduction des problèmes éditoriaux; corrélation avec rétention réelle seulement si métriques réelles disponibles.
- **Statut réel de développement :** REQUIREMENT / PLANNED; estimation éditoriale, pas mesure de rétention.


## M29 — SCENE INTELLIGENCE ENGINE
**Mission :** Transformer scripts et concepts en plans de scènes audiovisuels exécutables et maintenir la cohérence entre narration, visuels, son, durée et ressources.
- **Identifiant unique :** M29
- **Nom officiel :** SCENE INTELLIGENCE ENGINE
- **Mission :** Transformer scripts et concepts en plans de scènes audiovisuels exécutables et maintenir la cohérence entre narration, visuels, son, durée et ressources.
- **Objectifs :** Transformer scripts et concepts en plans de scènes audiovisuels exécutables et maintenir la cohérence entre narration, visuels, son, durée et ressources.
- **Sous-modules :** Scene decomposition; Shot list and camera intent; Visual continuity; Scene timing and transitions; Asset requirements; Narration/sound synchronization; Storyboard validation
- **Fonctionnalités détaillées :** Scene decomposition; Shot list and camera intent; Visual continuity; Scene timing and transitions; Asset requirements; Narration/sound synchronization; Storyboard validation
- **Actions utilisateur :** Générer ou éditer les scènes, réordonner les plans, joindre des médias, définir durée, cadrage, mouvement, voix et transition.
- **Actions IA :** Proposer le découpage, décrire la fonction de chaque scène, repérer les ruptures de continuité et estimer les ressources nécessaires.
- **Agents spécialisés associés :** Director Agent; Storyboard Agent; Art Direction Agent; Production Planner Agent.
- **Données nécessaires :** scenes, shots, storyboards, scene_assets, continuity_notes, timing_maps, transition_specs.
- **API et intégrations nécessaires :** Aucune API externe obligatoire; génération IA ou média optionnelle après validation.
- **Dépendances avec les autres modules :** M08 Script & Story; M10 Visual Intelligence; M11 Video Generation; M13 Media Production; M22 Asset & Knowledge.
- **Workflows entrants et sortants :** Script validé → scènes → plans → ressources → storyboard → revue → export vers Video Studio.
- **Écrans et espaces de travail :** Storyboard chronologique et liste de plans; panneau scène; aperçu; liens vers ressources et statut de production.
- **Gestion des erreurs :** Scène sans ressource, durée incohérente, asset manquant, référence cassée ou conflit de version; permettre réparation et reprise.
- **Permissions :** Édition par propriétaire; validation avant génération ou remplacement de ressources.
- **Sécurité :** Contrôle de type/taille des fichiers, liens privés, provenance et droits des ressources attachées.
- **Coûts et quotas :** Structure et découpage sans coût obligatoire; génération d'images/vidéos soumise aux quotas.
- **Solutions gratuites et locales envisageables :** Éditeur de storyboard, modèles de plans et assets locaux; Blender/GIMP/FFmpeg si installés.
- **Conditions d'activation :** Outils externes vérifiés et installés; prise en charge réelle des formats et performances documentée.
- **Critères de validation :** Un script peut être converti en scènes éditables, réordonnées, sauvegardées et exportées sans perte de liens.
- **Tests attendus :** CRUD scènes, ordre, versions, timecodes, ressources manquantes, export/import et récupération après erreur.
- **Indicateurs de réussite :** Couverture du script en scènes, scènes validées, assets manquants, révisions nécessaires.
- **Statut réel de développement :** REQUIREMENT / PLANNED.


## M30 — ANIMATION & MOTION STUDIO
**Mission :** Créer ou assembler des animations, motion graphics, visualizers et séquences graphiques pour enrichir les vidéos, dans les limites du matériel et des licences disponibles.
- **Identifiant unique :** M30
- **Nom officiel :** ANIMATION & MOTION STUDIO
- **Mission :** Créer ou assembler des animations, motion graphics, visualizers et séquences graphiques pour enrichir les vidéos, dans les limites du matériel et des licences disponibles.
- **Objectifs :** Créer ou assembler des animations, motion graphics, visualizers et séquences graphiques pour enrichir les vidéos, dans les limites du matériel et des licences disponibles.
- **Sous-modules :** 2D motion graphics; Title and kinetic typography; Audio visualizers; Simple compositing; Animated charts/maps; Logo and transition animation; Export presets
- **Fonctionnalités détaillées :** 2D motion graphics; Title and kinetic typography; Audio visualizers; Simple compositing; Animated charts/maps; Logo and transition animation; Export presets
- **Actions utilisateur :** Choisir un modèle d'animation, fournir textes/images/audio, régler durée, format et paramètres, prévisualiser puis exporter.
- **Actions IA :** Proposer un storyboard animé, des mouvements et transitions compatibles avec les outils disponibles; générer des instructions de scène.
- **Agents spécialisés associés :** Motion Design Agent; Art Direction Agent; Render Agent; Quality Control Agent.
- **Données nécessaires :** animation_projects, motion_templates, compositions, render_jobs, render_profiles, generated_assets, license_records.
- **API et intégrations nécessaires :** Blender, FFmpeg, ImageMagick, Remotion ou outils locaux uniquement après vérification des licences, dépendances et capacités.
- **Dépendances avec les autres modules :** M10 Visual Intelligence; M11 Video Generation; M12 Audio & Voice; M13 Media Production; M22 Asset & Knowledge; M24 Integrations.
- **Workflows entrants et sortants :** Brief visuel → composition → prévisualisation → rendu local/asynchrone → QA → export.
- **Écrans et espaces de travail :** Motion workspace avec timeline simplifiée, calques, paramètres, aperçu proxy et file de rendu.
- **Gestion des erreurs :** GPU insuffisant, mémoire, codec absent, modèle incompatible ou rendu interrompu; préserver le projet et permettre reprise.
- **Permissions :** Rendu déclenché par l'utilisateur; limites de ressources; annulation disponible.
- **Sécurité :** Worker local limité à un répertoire autorisé; aucun shell arbitraire; fichiers validés et sorties contrôlées.
- **Coûts et quotas :** Local/open source d'abord; services cloud payants exclus par défaut.
- **Solutions gratuites et locales envisageables :** Blender, FFmpeg, ImageMagick et outils locaux compatibles; performances à mesurer sur le PC.
- **Conditions d'activation :** Licences des logiciels et modèles vérifiées; test réel sur matériel cible; codecs disponibles.
- **Critères de validation :** Un projet test produit un fichier lisible, synchronisé, conforme au profil choisi et avec journal de rendu.
- **Tests attendus :** Formats, codecs, résolution, audio sync, annulation, reprise, mémoire et rendu sans GPU dédié.
- **Indicateurs de réussite :** Temps de rendu, taux d'échec, poids des exports, conformité aux profils.
- **Statut réel de développement :** REQUIREMENT / PLANNED; dépend fortement du matériel et des outils installés.


## M31 — THUMBNAIL & CONTENT PACKAGING STUDIO
**Mission :** Optimiser la présentation d'un contenu avant sa diffusion grâce aux miniatures, titres, descriptions et éléments de marque cohérents et honnêtes.
- **Identifiant unique :** M31
- **Nom officiel :** THUMBNAIL & CONTENT PACKAGING STUDIO
- **Mission :** Optimiser la présentation d'un contenu avant sa diffusion grâce aux miniatures, titres, descriptions et éléments de marque cohérents et honnêtes.
- **Objectifs :** Optimiser la présentation d'un contenu avant sa diffusion grâce aux miniatures, titres, descriptions et éléments de marque cohérents et honnêtes.
- **Sous-modules :** Thumbnail composition; Title variants; Description and metadata; Visual hierarchy checks; Brand consistency; Safe-area and aspect-ratio checks; Packaging experiment records
- **Fonctionnalités détaillées :** Thumbnail composition; Title variants; Description and metadata; Visual hierarchy checks; Brand consistency; Safe-area and aspect-ratio checks; Packaging experiment records
- **Actions utilisateur :** Créer/importer une miniature, choisir une identité de marque, générer des variantes de titre, prévisualiser les formats et exporter.
- **Actions IA :** Proposer plusieurs directions visuelles et titres; vérifier lisibilité, cohérence, exactitude et adéquation au contenu réel.
- **Agents spécialisés associés :** Thumbnail Designer Agent; Copywriting Agent; Brand Guardian Agent; Platform Adaptation Agent.
- **Données nécessaires :** thumbnails, title_variants, descriptions, metadata_profiles, brand_rules, packaging_tests, export_assets.
- **API et intégrations nécessaires :** Génération image ou banques sous licence uniquement si accès et droits confirmés; sinon éditeur local.
- **Dépendances avec les autres modules :** M09 Content Factory; M10 Visual Intelligence; M16 Platform Intelligence; M17 Distribution; M22 Asset & Knowledge; M37 Creative Asset.
- **Workflows entrants et sortants :** Vidéo/script final → brief miniature → variantes → contrôle vérité/marque → export → pack de publication.
- **Écrans et espaces de travail :** Canvas de miniature, aperçu par plateforme, variantes, comparaison et historique.
- **Gestion des erreurs :** Police manquante, image trop petite, ratio incorrect, licence inconnue ou export invalide; signaler sans marquer prêt.
- **Permissions :** Validation humaine obligatoire des titres et miniatures; aucune affirmation trompeuse.
- **Sécurité :** Conserver sources, licences, droits d'image et versions; interdire l'usurpation d'identité.
- **Coûts et quotas :** Édition locale gratuite prioritaire; API image à coût nul obligatoire pour activation initiale.
- **Solutions gratuites et locales envisageables :** GIMP, Inkscape, ImageMagick et modèles locaux licites.
- **Conditions d'activation :** Profils de plateforme datés; droits des assets; export réel testé.
- **Critères de validation :** Pack contient fichiers, variantes, dimensions, métadonnées et provenance; miniature lisible au format cible.
- **Tests attendus :** Dimensions, zones de sécurité, encodage, police, contraste, lisibilité, liens d'assets et export.
- **Indicateurs de réussite :** Tests comparatifs réels, clics/impressions uniquement si données fournies par une source autorisée.
- **Statut réel de développement :** REQUIREMENT / PLANNED.


## M32 — CONTENT SERIES UNIVERSE
**Mission :** Développer des séries, franchises éditoriales et univers cohérents avec épisodes, personnages, thèmes, continuité et calendrier de production.
- **Identifiant unique :** M32
- **Nom officiel :** CONTENT SERIES UNIVERSE
- **Mission :** Développer des séries, franchises éditoriales et univers cohérents avec épisodes, personnages, thèmes, continuité et calendrier de production.
- **Objectifs :** Développer des séries, franchises éditoriales et univers cohérents avec épisodes, personnages, thèmes, continuité et calendrier de production.
- **Sous-modules :** Series bible; Episode planning; Recurring formats; Character/world continuity; Season and episode arcs; Cross-episode references; Series asset library
- **Fonctionnalités détaillées :** Series bible; Episode planning; Recurring formats; Character/world continuity; Season and episode arcs; Cross-episode references; Series asset library
- **Actions utilisateur :** Créer une série, définir concept, public, ton, règles, personnages, épisodes, ordre, statut et liens entre productions.
- **Actions IA :** Proposer arcs, épisodes et rappels de continuité; détecter contradictions avec la bible de série et les épisodes existants.
- **Agents spécialisés associés :** Series Architect Agent; Story Editor Agent; Continuity Agent; Production Planner Agent.
- **Données nécessaires :** series, series_bibles, episodes, characters, locations, story_arcs, continuity_rules, episode_assets.
- **API et intégrations nécessaires :** Pas d'API obligatoire; IA rédactionnelle optionnelle avec fournisseurs validés.
- **Dépendances avec les autres modules :** M07 Strategy; M08 Script & Story; M09 Content Factory; M20 Growth; M22 Asset & Knowledge; M23 Orchestrator.
- **Workflows entrants et sortants :** Concept de série → bible → saison → épisodes → scripts → production → publication manuelle → retour audience.
- **Écrans et espaces de travail :** Series workspace avec vue saison/épisodes, bible éditoriale, graphe de continuité et avancement.
- **Gestion des erreurs :** Référence manquante, contradiction, épisode déplacé ou version incompatible; proposer une résolution sans modifier l'original.
- **Permissions :** Propriétaire valide bible et changements canoniques; historique complet.
- **Sécurité :** Droits des personnages, marques et œuvres tiers; distinction claire entre créations originales et contenus sous licence.
- **Coûts et quotas :** Gestion de contenu locale; génération IA selon quotas.
- **Solutions gratuites et locales envisageables :** Modèles documentaires et stockage NLMN; export Markdown/JSON.
- **Conditions d'activation :** Fonctions de graphe et versioning testées; intégrations IA optionnelles validées.
- **Critères de validation :** Une série conserve bible, épisodes, liens, versions et cohérence vérifiable après fermeture/réouverture.
- **Tests attendus :** Création/édition/archivage, ordre des épisodes, liens, détection de contradictions et restauration de version.
- **Indicateurs de réussite :** Épisodes planifiés/produits, continuité validée, cadence déclarée et retours audience documentés.
- **Statut réel de développement :** REQUIREMENT / PLANNED.


## M33 — AUDIENCE GROWTH ENGINE
**Mission :** Aider à développer une audience durable par une stratégie éditoriale cohérente, une cadence réaliste, des séries, une identité reconnaissable et des appels à l'action non trompeurs.
- **Identifiant unique :** M33
- **Nom officiel :** AUDIENCE GROWTH ENGINE
- **Mission :** Aider à développer une audience durable par une stratégie éditoriale cohérente, une cadence réaliste, des séries, une identité reconnaissable et des appels à l'action non trompeurs.
- **Objectifs :** Aider à développer une audience durable par une stratégie éditoriale cohérente, une cadence réaliste, des séries, une identité reconnaissable et des appels à l'action non trompeurs.
- **Sous-modules :** Growth goals and baselines; Editorial cadence planner; Audience journey hypotheses; Series and format strategy; Community prompts; Subscriber/follower source notes; Growth review
- **Fonctionnalités détaillées :** Growth goals and baselines; Editorial cadence planner; Audience journey hypotheses; Series and format strategy; Community prompts; Subscriber/follower source notes; Growth review
- **Actions utilisateur :** Définir objectifs, plateformes, cadence, ressources disponibles, séries prioritaires et indicateurs réellement suivis.
- **Actions IA :** Proposer un plan éditorial réaliste, repérer les lacunes de couverture, suggérer des contenus complémentaires et expliquer les hypothèses.
- **Agents spécialisés associés :** Growth Strategist Agent; Editorial Planner Agent; Community Agent; Performance Analyst Agent.
- **Données nécessaires :** growth_plans, channel_baselines, publishing_calendar, audience_journeys, growth_reviews, cta_variants.
- **API et intégrations nécessaires :** API analytiques autorisées en lecture seule si approuvées; sinon saisie manuelle et exports.
- **Dépendances avec les autres modules :** M05 Market & Audience; M07 Strategy; M17 Distribution; M18 Community; M19 Analytics; M20 Growth; M21 Monetization; M38 Distribution Intelligence.
- **Workflows entrants et sortants :** Objectifs → état de départ → stratégie → calendrier → production → publication manuelle → mesure → révision.
- **Écrans et espaces de travail :** Growth workspace avec objectifs, calendrier, progression réelle, hypothèses et revue périodique.
- **Gestion des erreurs :** Données insuffisantes, métriques non comparables ou période incomplète; afficher la limite et ne pas extrapoler.
- **Permissions :** Aucun achat publicitaire, abonnement ou action de compte sans approbation explicite.
- **Sécurité :** Accès limité aux comptes et données fournis; pas de collecte de mots de passe sociaux.
- **Coûts et quotas :** Planification locale et métriques manuelles gratuites; services payants désactivés par défaut.
- **Solutions gratuites et locales envisageables :** Calendrier NLMN, exports CSV et saisie manuelle; APIs gratuites uniquement après vérification.
- **Conditions d'activation :** Objectifs et définitions de métriques documentés; API lecture seule autorisée et testée le cas échéant.
- **Critères de validation :** Le plan est exploitable, relié aux contenus et distingue objectif, hypothèse et résultat observé.
- **Tests attendus :** Dates, fuseaux, cadence, données manquantes, métriques incohérentes et absence de fausses valeurs.
- **Indicateurs de réussite :** Régularité, contenus publiés déclarés, évolution d'audience mesurée par source autorisée, taux de réalisation du plan.
- **Statut réel de développement :** REQUIREMENT / PLANNED; aucun résultat de croissance garanti.


## M34 — CREATIVE EXPERIMENTATION ENGINE
**Mission :** Organiser des expérimentations contrôlées sur les éléments créatifs afin d'apprendre ce qui fonctionne dans un contexte précis.
- **Identifiant unique :** M34
- **Nom officiel :** CREATIVE EXPERIMENTATION ENGINE
- **Mission :** Organiser des expérimentations contrôlées sur les éléments créatifs afin d'apprendre ce qui fonctionne dans un contexte précis.
- **Objectifs :** Organiser des expérimentations contrôlées sur les éléments créatifs afin d'apprendre ce qui fonctionne dans un contexte précis.
- **Sous-modules :** Hook A/B records; Thumbnail/title comparisons; Script and duration variants; Format experiments; Experiment design and hypotheses; Results capture; Experiment archive
- **Fonctionnalités détaillées :** Hook A/B records; Thumbnail/title comparisons; Script and duration variants; Format experiments; Experiment design and hypotheses; Results capture; Experiment archive
- **Actions utilisateur :** Définir une hypothèse, choisir une variable, créer des variantes, préciser la période et enregistrer les résultats.
- **Actions IA :** Aider à concevoir un test propre, repérer les variables confondues, comparer les résultats et formuler une conclusion prudente.
- **Agents spécialisés associés :** Experiment Designer Agent; Performance Analyst Agent; Creative Editor Agent.
- **Données nécessaires :** experiments, experiment_variants, hypotheses, exposure_metrics, result_snapshots, conclusions, test_conditions.
- **API et intégrations nécessaires :** Analytics officielles autorisées; saisie manuelle sinon. Pas d'automatisation d'engagement.
- **Dépendances avec les autres modules :** M06 Viral Lab; M16 Platform Intelligence; M17 Distribution; M19 Analytics; M20 Growth; M35 Learning.
- **Workflows entrants et sortants :** Hypothèse → protocole → variantes → validation → diffusion manuelle → collecte → comparaison → conclusion.
- **Écrans et espaces de travail :** Experiment Lab avec fiches de test, variantes, statut, métriques, contexte et conclusion.
- **Gestion des erreurs :** Échantillon trop faible, période différente, mesures absentes ou variables multiples; marquer résultat non concluant.
- **Permissions :** L'utilisateur décide de lancer le test et valide les variantes; pas de publication automatique.
- **Sécurité :** Ne pas altérer les comptes ou audiences; conserver l'origine et la méthode de collecte des métriques.
- **Coûts et quotas :** Analyse locale; API externe uniquement sous quota gratuit vérifié.
- **Solutions gratuites et locales envisageables :** Comparaison locale de tableaux et saisie manuelle; exports CSV.
- **Conditions d'activation :** Définitions de métriques et comparabilité vérifiées; intégrations autorisées et en lecture seule.
- **Critères de validation :** Chaque conclusion indique hypothèse, variantes, contexte, volume, période, source et limites.
- **Tests attendus :** Données manquantes, échantillons faibles, métriques inversées, périodes différentes et résultats contradictoires.
- **Indicateurs de réussite :** Expériences documentées, taux de conclusions exploitables, taux de résultats non concluants correctement identifiés.
- **Statut réel de développement :** REQUIREMENT / PLANNED.


## M35 — CONTENT LEARNING INTELLIGENCE
**Mission :** Transformer les résultats réels et les retours éditoriaux en enseignements réutilisables pour les projets futurs, sans prétendre entraîner automatiquement un modèle propriétaire.
- **Identifiant unique :** M35
- **Nom officiel :** CONTENT LEARNING INTELLIGENCE
- **Mission :** Transformer les résultats réels et les retours éditoriaux en enseignements réutilisables pour les projets futurs, sans prétendre entraîner automatiquement un modèle propriétaire.
- **Objectifs :** Transformer les résultats réels et les retours éditoriaux en enseignements réutilisables pour les projets futurs, sans prétendre entraîner automatiquement un modèle propriétaire.
- **Sous-modules :** Content performance memory; Topic and format comparisons; Hook and packaging learning; Retention review linkage; Lessons and recommendations; Confidence and recency decay; Human correction loop
- **Fonctionnalités détaillées :** Content performance memory; Topic and format comparisons; Hook and packaging learning; Retention review linkage; Lessons and recommendations; Confidence and recency decay; Human correction loop
- **Actions utilisateur :** Saisir/importer des résultats, confirmer les conclusions, corriger une recommandation et consulter les apprentissages d'un projet ou d'une marque.
- **Actions IA :** Comparer les contenus comparables, repérer tendances internes, proposer des enseignements et signaler les limites d'échantillon.
- **Agents spécialisés associés :** Performance Analyst Agent; Learning Curator Agent; Strategy Agent; Evidence Agent.
- **Données nécessaires :** performance_records, metric_definitions, learning_items, recommendations, confidence_history, human_feedback.
- **API et intégrations nécessaires :** YouTube Analytics ou autres APIs officielles après autorisation; saisie manuelle sinon.
- **Dépendances avec les autres modules :** M01 Command Center; M03 Research; M19 Analytics; M20 Growth; M23 Orchestrator.
- **Workflows entrants et sortants :** Résultat → validation source → normalisation → comparaison → enseignement → approbation → recommandation future.
- **Écrans et espaces de travail :** Learning Center avec leçons, contenus comparables, sources, date, confiance et possibilité de corriger.
- **Gestion des erreurs :** Métriques incompatibles, période inconnue, données dupliquées ou source absente; exclure de l'analyse ou marquer incertain.
- **Permissions :** Les recommandations restent consultatives; validation humaine pour les règles éditoriales durables.
- **Sécurité :** Traçabilité, accès par espace de travail, rétention limitée et suppression des imports selon la politique.
- **Coûts et quotas :** Calculs statistiques locaux; IA optionnelle selon quotas.
- **Solutions gratuites et locales envisageables :** Données structurées Supabase PostgreSQL, exports CSV et analyse locale.
- **Conditions d'activation :** Définitions de métriques versionnées; connecteurs en lecture seule testés; provenance conservée.
- **Critères de validation :** Toute recommandation renvoie aux données source, période, méthode, limites et correction humaine.
- **Tests attendus :** Normalisation, comparaison de périodes, données manquantes, métriques incompatibles, suppression et révision des conclusions.
- **Indicateurs de réussite :** Enseignements validés, recommandations corrigées, traçabilité et amélioration mesurée sur jeux comparables.
- **Statut réel de développement :** REQUIREMENT / PLANNED.


## M36 — LOCALIZATION & CULTURAL ADAPTATION ENGINE
**Mission :** Adapter un contenu à plusieurs langues, régions et contextes culturels sans se limiter à une traduction littérale et sans déformer les faits.
- **Identifiant unique :** M36
- **Nom officiel :** LOCALIZATION & CULTURAL ADAPTATION ENGINE
- **Mission :** Adapter un contenu à plusieurs langues, régions et contextes culturels sans se limiter à une traduction littérale et sans déformer les faits.
- **Objectifs :** Adapter un contenu à plusieurs langues, régions et contextes culturels sans se limiter à une traduction littérale et sans déformer les faits.
- **Sous-modules :** Translation and subtitle adaptation; Cultural references review; Local examples and units; Voiceover language variants; Regional title and metadata; Terminology glossary; Localization QA
- **Fonctionnalités détaillées :** Translation and subtitle adaptation; Cultural references review; Local examples and units; Voiceover language variants; Regional title and metadata; Terminology glossary; Localization QA
- **Actions utilisateur :** Choisir langue source/cible, pays ou région, ton, vocabulaire, public et éléments qui doivent rester invariants.
- **Actions IA :** Traduire, adapter les références, signaler les expressions ambiguës, préserver les faits et proposer une version localisée.
- **Agents spécialisés associés :** Localization Agent; Translator Agent; Cultural Review Agent; Subtitle QA Agent.
- **Données nécessaires :** locales, translations, glossaries, localization_rules, subtitle_tracks, regional_metadata, review_notes.
- **API et intégrations nécessaires :** LibreTranslate/Argos ou fournisseurs IA seulement après vérification des langues, licences, coûts et disponibilité.
- **Dépendances avec les autres modules :** M08 Script & Story; M09 Content Factory; M12 Audio; M14 Localization; M16 Platform Intelligence; M17 Distribution; M22 Asset & Knowledge.
- **Workflows entrants et sortants :** Contenu source → glossaire → traduction → adaptation culturelle → sous-titres/voix → QA → validation humaine.
- **Écrans et espaces de travail :** Localization workspace côte à côte avec source, traduction, commentaires, glossaire et statut de validation.
- **Gestion des erreurs :** Langue non prise en charge, traduction incertaine, timecodes cassés ou référence culturelle ambiguë; signaler et demander revue.
- **Permissions :** Validation humaine des versions finales, particulièrement pour actualités, santé, droit et sujets sensibles.
- **Sécurité :** Respect des droits de voix et des données; ne pas cloner une voix ou identité sans autorisation.
- **Coûts et quotas :** Outils locaux/gratuits prioritaires; voix ou traduction payante interdite sans validation.
- **Solutions gratuites et locales envisageables :** Argos/LibreTranslate auto-hébergé si matériel et couverture linguistique adéquats; sous-titres locaux.
- **Conditions d'activation :** Qualité linguistique testée pour chaque langue; licences des modèles et voix documentées.
- **Critères de validation :** Version localisée complète, alignée sur la source, avec sous-titres synchronisés et validation enregistrée.
- **Tests attendus :** Langues, caractères, timecodes, terminologie, nombres, noms propres et aller-retour de traduction.
- **Indicateurs de réussite :** Langues couvertes, taux de corrections, conformité des sous-titres, retours locaux documentés.
- **Statut réel de développement :** REQUIREMENT / PLANNED.


## M37 — CREATIVE ASSET INTELLIGENCE
**Mission :** Centraliser, retrouver, qualifier et réutiliser les ressources créatives en conservant leur provenance, leurs droits, leur version et leur lien avec les productions.
- **Identifiant unique :** M37
- **Nom officiel :** CREATIVE ASSET INTELLIGENCE
- **Mission :** Centraliser, retrouver, qualifier et réutiliser les ressources créatives en conservant leur provenance, leurs droits, leur version et leur lien avec les productions.
- **Objectifs :** Centraliser, retrouver, qualifier et réutiliser les ressources créatives en conservant leur provenance, leurs droits, leur version et leur lien avec les productions.
- **Sous-modules :** Asset catalog and semantic tags; Duplicate detection; Rights and license records; Asset-to-scene relationships; Brand and style references; Usage history; Missing asset detection
- **Fonctionnalités détaillées :** Asset catalog and semantic tags; Duplicate detection; Rights and license records; Asset-to-scene relationships; Brand and style references; Usage history; Missing asset detection
- **Actions utilisateur :** Importer, taguer, rechercher, filtrer, prévisualiser, relier ou retirer une ressource et consulter ses droits.
- **Actions IA :** Proposer tags et descriptions, repérer doublons, détecter ressources manquantes et alerter sur les licences incomplètes.
- **Agents spécialisés associés :** Asset Librarian Agent; Rights Compliance Agent; Visual QA Agent.
- **Données nécessaires :** assets, asset_versions, asset_tags, asset_sources, license_records, usage_links, checksums, retention_rules.
- **API et intégrations nécessaires :** Openverse, Wikimedia Commons, NASA ou autres catalogues seulement avec vérification des droits de chaque élément.
- **Dépendances avec les autres modules :** M10 Visual; M11 Video Generation; M13 Media Production; M22 Asset & Knowledge; M25 System Administration; M30 Animation; M31 Packaging.
- **Workflows entrants et sortants :** Import/recherche → provenance → licence → classification → liaison projet/scène → vérification avant export.
- **Écrans et espaces de travail :** Media Library avec filtres, aperçu, provenance, licence, usages, versions et alertes.
- **Gestion des erreurs :** Métadonnées manquantes, fichier corrompu, droits inconnus, doublon ou objet Supabase Storage absent; bloquer l'usage commercial non vérifié.
- **Permissions :** Accès par propriétaire/espace; suppression protégée si la ressource est utilisée dans un projet.
- **Sécurité :** Validation MIME/type/taille, stockage privé, URL temporaire, antivirus/inspection adaptée et journalisation.
- **Coûts et quotas :** Supabase PostgreSQL pour métadonnées et Supabase Storage pour les objets; quotas, transfert et coûts surveillés.
- **Solutions gratuites et locales envisageables :** Fichiers locaux et banques ouvertes; attention aux licences par asset.
- **Conditions d'activation :** Test upload/download, licence par élément, quotas et accès régionaux vérifiés.
- **Critères de validation :** Chaque asset a identifiant, source, hash, statut de droits, usages et comportement de suppression documentés.
- **Tests attendus :** Upload, corruption, doublon, droits inconnus, accès non autorisé, suppression référencée et export.
- **Indicateurs de réussite :** Part d'assets avec droits complets, doublons évités, ressources manquantes, temps de recherche.
- **Statut réel de développement :** REQUIREMENT / PLANNED.


## M38 — DISTRIBUTION INTELLIGENCE ENGINE
**Mission :** Préparer une stratégie de diffusion par plateforme et produire des packs adaptés, tout en maintenant la publication manuelle dans la première version.
- **Identifiant unique :** M38
- **Nom officiel :** DISTRIBUTION INTELLIGENCE ENGINE
- **Mission :** Préparer une stratégie de diffusion par plateforme et produire des packs adaptés, tout en maintenant la publication manuelle dans la première version.
- **Objectifs :** Préparer une stratégie de diffusion par plateforme et produire des packs adaptés, tout en maintenant la publication manuelle dans la première version.
- **Sous-modules :** Platform-specific format profiles; Publishing pack builder; Distribution checklist; Timing hypotheses and calendar; Cross-platform variant planner; Manual publication log; Destination-specific performance links
- **Fonctionnalités détaillées :** Platform-specific format profiles; Publishing pack builder; Distribution checklist; Timing hypotheses and calendar; Cross-platform variant planner; Manual publication log; Destination-specific performance links
- **Actions utilisateur :** Sélectionner les plateformes, profils, comptes/destinations déclarés, langues, horaires envisagés et fichiers à exporter.
- **Actions IA :** Adapter titres, descriptions, hashtags, CTA, formats et checklists; expliquer les hypothèses sans garantir la portée.
- **Agents spécialisés associés :** Distribution Strategist Agent; Platform Adaptation Agent; Metadata Agent; Performance Analyst Agent.
- **Données nécessaires :** platform_profiles, distribution_plans, publication_packs, manual_publications, destination_records, metadata_variants.
- **API et intégrations nécessaires :** Documentation officielle des plateformes; APIs de lecture autorisées pour données propres; aucune API de publication en V1.
- **Dépendances avec les autres modules :** M14 Localization; M16 Platform Intelligence; M17 Distribution; M18 Community; M19 Analytics; M20 Growth; M21 Monetization; M22 Asset & Knowledge; M24 Integration Hub; M25 Operations.
- **Workflows entrants et sortants :** Master content → variantes → profil plateforme → contrôle droits/format → pack export → publication manuelle → saisie URL/date/résultats.
- **Écrans et espaces de travail :** Distribution workspace avec checklist, prévisualisation par plateforme, fichiers, métadonnées et statut manuel.
- **Gestion des erreurs :** Profil périmé, format non supporté, média manquant ou règle plateforme non vérifiée; afficher date de vérification et bloquer la checklist concernée.
- **Permissions :** Publication toujours effectuée par l'utilisateur; NLMN ne clique pas et ne publie pas automatiquement en V1.
- **Sécurité :** Pas de collecte de mots de passe; OAuth social non requis; journaux de publication fournis par l'utilisateur.
- **Coûts et quotas :** Préparation locale gratuite; services externes facultatifs et vérifiés.
- **Solutions gratuites et locales envisageables :** Packs ZIP, profils maintenus manuellement et exports standards.
- **Conditions d'activation :** Règles de format issues de sources officielles et datées; profils révisables.
- **Critères de validation :** Chaque pack contient le bon fichier, ratio, titre, description, hashtags, CTA, miniature, sous-titres, licences et checklist.
- **Tests attendus :** Vérification des fichiers, métadonnées, profil daté, liens, export ZIP, doublons et publication manuelle enregistrée.
- **Indicateurs de réussite :** Packs conformes, erreurs de préparation évitées, publications manuelles documentées, résultats reliés au bon contenu.
- **Statut réel de développement :** REQUIREMENT / PLANNED; publication automatique explicitement exclue de la V1.


## 5. Cartographie actualisée vers les 25 modules principaux

Cette cartographie remplace les références numériques de l'ancienne architecture. Les noms M01–M25 ci-dessous sont ceux de la vision validée dans `Texte collé(9).txt`. M26–M38 restent des capacités transversales identifiées pour le suivi; elles ne deviennent pas automatiquement 13 applications ou entrées de navigation séparées.

| Système transversal | Modules principaux concernés dans la nouvelle taxonomie |
|---|---|
| M26 Audience Intelligence | M03 Research; M04 Discovery; M05 Market & Audience; M18 Community; M19 Analytics; M24 Integration |
| M27 Viral Content Engine | M03 Research; M04 Discovery; M05 Audience; M06 Viral Lab; M07 Strategy; M08 Script & Story; M09 Content Factory; M23 Orchestrator |
| M28 Retention Engineering | M06 Viral Lab; M08 Script & Story; M09 Content Factory; M13 Media Production; M19 Analytics; M20 Growth |
| M29 Scene Intelligence | M08 Script & Story; M10 Visual; M11 Video Generation; M13 Media Production; M22 Asset & Knowledge |
| M30 Animation & Motion Studio | M10 Visual; M11 Video Generation; M12 Audio; M13 Media Production; M22 Asset & Knowledge; M24 Integration |
| M31 Thumbnail & Content Packaging | M09 Content Factory; M10 Visual; M16 Platform Intelligence; M17 Distribution; M22 Asset & Knowledge; M37 Asset Intelligence |
| M32 Content Series Universe | M07 Strategy; M08 Script & Story; M09 Content Factory; M20 Growth; M22 Asset & Knowledge; M23 Orchestrator |
| M33 Audience Growth Engine | M05 Market & Audience; M07 Strategy; M17 Distribution; M18 Community; M19 Analytics; M20 Growth; M21 Monetization; M38 Distribution |
| M34 Creative Experimentation | M06 Viral Lab; M16 Platform Intelligence; M17 Distribution; M19 Analytics; M20 Growth; M35 Learning |
| M35 Content Learning Intelligence | M01 Command Center; M03 Research; M19 Analytics; M20 Growth; M23 Orchestrator |
| M36 Localization & Cultural Adaptation | M08 Script & Story; M09 Content Factory; M12 Audio; M14 Localization; M16 Platform Intelligence; M17 Distribution; M22 Asset & Knowledge |
| M37 Creative Asset Intelligence | M10 Visual; M11 Video Generation; M13 Media Production; M22 Asset & Knowledge; M25 Operations; M30 Animation; M31 Packaging |
| M38 Distribution Intelligence | M14 Localization; M16 Platform Intelligence; M17 Distribution; M18 Community; M19 Analytics; M20 Growth; M21 Monetization; M22 Asset & Knowledge; M24 Integration; M25 Operations |

**Règle de rattachement :** M26–M38 ajoutent des critères fonctionnels, des données, des agents et des tests aux modules parents; ils ne dupliquent pas automatiquement leurs écrans, tables ou services. La matrice de dépendances doit être tenue à jour avec les exigences atomiques.

---

## 6. Cartographie des workflows transversaux

### WF-V01 — Idée vers vidéo courte
Brief → recherche datée → analyse audience → opportunités → concepts → hook → script → storyboard → scènes → assets → montage → sous-titres → contrôle qualité → miniature/packaging → pack de publication → publication manuelle → saisie des résultats.

### WF-V02 — Vidéo longue vers plusieurs contenus
Import d'un média dont les droits sont confirmés → transcription → segmentation avec timecodes → sélection humaine des extraits → scripts courts adaptés → recadrage et montage → sous-titres/localisation → packaging → exports distincts → publication manuelle.

### WF-V03 — Série vidéo
Concept de série → bible → stratégie d'audience → saison → épisodes → continuité → production par épisode → publication manuelle → analyse par épisode et par saison.

### WF-V04 — Clip musical / visualizer
Fichier audio autorisé → analyse de structure → direction artistique → storyboard → scènes/animations → synchronisation → montage → paroles/sous-titres si droits confirmés → formats multiples → QA → export.

### WF-V05 — Expérimentation créative
Hypothèse → variable unique → variantes → protocole → publication manuelle → collecte de données réelles → comparaison → conclusion prudente → mise à jour des recommandations.

### WF-V06 — Apprentissage continu
Données de performance → validation de provenance → normalisation des métriques → comparaison de contenus réellement comparables → enseignement → approbation humaine → réutilisation dans les briefs futurs.

## 7. Cartographie des agents spécialisés

Les agents sont des rôles d'orchestration, pas nécessairement des modèles ou processus autonomes séparés. Un agent peut être implémenté par un workflow déterministe et un ou plusieurs modèles selon les capacités réellement disponibles.

- Research & Evidence Agent — recherche et provenance.
- Trend Analyst Agent — signaux et évolution datée.
- Audience Research Agent — thèmes et besoins observables.
- Opportunity Strategist Agent — opportunités et scorecard.
- Concept Architect Agent — angles et concepts distincts.
- Hook Editor Agent — accroches et ouverture.
- Script Editor Agent — structure et clarté.
- Retention Reviewer Agent — rythme et continuité.
- Scene Director Agent — scènes, plans et ressources.
- Art Direction Agent — direction visuelle.
- Motion Design Agent — animation.
- Audio & Subtitle Agent — voix, transcription et sous-titres.
- Thumbnail Designer Agent — packaging visuel.
- Localization Agent — langue et adaptation culturelle.
- Rights & Compliance Agent — licences et provenance.
- Video QA Agent — fichier, audio, ratio, durée et sous-titres.
- Distribution Strategist Agent — profils et packs.
- Experiment Designer Agent — protocoles de comparaison.
- Performance Analyst Agent — mesures et limites.
- Learning Curator Agent — enseignements approuvés.

Chaque agent doit avoir : contrat d'entrée/sortie, outils autorisés, limites, budget, permissions, politique d'erreur, journal d'exécution et validation humaine adaptée. Aucun agent ne peut acheter, publier, engager un compte, dépenser ou modifier une ressource externe sans autorisation explicite.

## 8. Cartographie des données et règles de provenance

Les tables ci-dessous sont des entités logiques candidates à intégrer au schéma Supabase PostgreSQL après audit, pas des migrations à exécuter immédiatement.

- `audience_profiles`, `audience_hypotheses`, `audience_questions`
- `opportunities`, `opportunity_scores`, `score_dimensions`, `creative_briefs`
- `retention_reviews`, `narrative_promises`, `pacing_notes`
- `scenes`, `shots`, `storyboards`, `continuity_notes`
- `animation_projects`, `motion_templates`, `render_jobs`
- `thumbnails`, `title_variants`, `metadata_profiles`
- `series`, `series_bibles`, `episodes`, `story_arcs`
- `growth_plans`, `channel_baselines`, `growth_reviews`
- `experiments`, `experiment_variants`, `result_snapshots`
- `performance_records`, `metric_definitions`, `learning_items`
- `locales`, `translations`, `glossaries`, `subtitle_tracks`
- `assets`, `asset_versions`, `asset_sources`, `license_records`, `usage_links`
- `platform_profiles`, `distribution_plans`, `publication_packs`, `manual_publications`

Règles :
1. Chaque source externe conserve URL/identifiant, éditeur, date de publication ou observation, date de collecte, méthode, licence/conditions et statut de vérification.
2. Chaque métrique conserve sa définition, sa période, son fuseau si connu, sa source (`API`, `MANUAL`, `IMPORT`) et son horodatage.
3. Une donnée manuelle ne doit jamais être présentée comme une donnée API.
4. Les données absentes ne sont pas remplacées par des zéros inventés.
5. Les fichiers binaires restent dans Supabase Storage privé ou dans le stockage local contrôlé; Supabase PostgreSQL conserve les métadonnées et relations.
6. Les migrations sont versionnées, testées et réversibles lorsque cela est possible.
7. Aucun secret API, clé secrète ou `service_role` ne doit être stocké dans Supabase PostgreSQL ou Supabase Storage; les secrets privilégiés restent dans Cloudflare Worker Secrets ou un gestionnaire dédié.

## 9. Cartographie des intégrations candidates

Les candidats doivent être évalués individuellement. La présence dans cette liste ne signifie ni disponibilité depuis le Cameroun, ni quota gratuit, ni droit commercial, ni activation.

- **Recherche et veille :** sources officielles, moteurs/API de recherche, GDELT, Wikimedia/Wikipedia, services de recherche externes selon leurs conditions actuelles.
- **Analyse de plateformes :** API officielles et accès autorisés aux statistiques des comptes appartenant au propriétaire; lecture seule prioritaire.
- **Images et médias :** Openverse, Wikimedia Commons, NASA et autres catalogues avec contrôle de licence élément par élément.
- **Traitement local :** FFmpeg, FFprobe, Faster-Whisper, GIMP, Inkscape, Blender, ImageMagick, Audacity, selon installation, licence et performances.
- **IA :** fournisseurs texte/image/audio/vidéo uniquement après vérification des clés disponibles, quotas, coût, région, conditions commerciales et test.
- **Automatisation :** Cloudflare Queues/Workflows si activés et adaptés; orchestration interne avec permissions minimales.

Pour chaque fournisseur, le registre doit contenir : nom, catégorie, documentation officielle, région, statut, compte requis, clé/OAuth, quotas, prix, conditions commerciales, attribution, restrictions, date de vérification, test, résultat et responsable.

## 10. Exigences non fonctionnelles

### Performance et matériel
- Interface utilisable sur le PC Windows de référence sans animation lourde permanente.
- Prévisualisations proxy et rendus asynchrones.
- Limites de résolution, FPS, durée et taille configurables selon les ressources.
- Contrôle CPU/RAM/disque avant les rendus.
- Annulation, reprise et conservation des étapes terminées.
- Pas de promesse de génération vidéo illimitée ou gratuite.

### Fiabilité
- États de job : `queued`, `running`, `completed`, `failed`, `cancelled`.
- Journaux structurés sans secrets.
- Retry contrôlé, idempotence et reprise.
- Sauvegarde des projets et stratégie de restauration documentée.
- Pas de progression affichée sans mesure réelle.

### Sécurité et droits
- Authentification et autorisation côté serveur.
- Validation des entrées et fichiers.
- Stockage privé par défaut.
- Secrets uniquement dans Worker Secrets.
- Protection contre abus, appels coûteux et upload malveillant.
- Droits vérifiés pour musique, images, vidéos, voix, visages et contenus tiers.
- Pas d'usurpation, faux engagement, spam ou scraping interdit.

### Qualité éditoriale
- Faits vérifiables et sources attachées aux affirmations.
- Distinction entre faits, hypothèses, interprétations et créations fictionnelles.
- Pas de titre ou miniature promettant quelque chose que la vidéo ne contient pas.
- Pas de montage conçu pour tromper ou manipuler le public.
- Contrôle humain avant export final et publication.

## 11. Critères de maturité des systèmes M26–M38

| Niveau | Définition |
|---|---|
| L0 — Spécifié | Objectif, entrées, sorties et limites décrits |
| L1 — Conçu | UX, données, dépendances, sécurité et critères de test définis |
| L2 — Implémenté | Code et écrans réels présents |
| L3 — Testé | Tests reproductibles exécutés et réussis |
| L4 — Intégré | Fonctionne avec les modules parents, persistance et erreurs vérifiées |
| L5 — Opérationnel | Usage réel documenté, limites connues, supervision et preuves conservées |

Un module ne passe pas automatiquement au niveau supérieur. La présence d'un écran ou d'un fichier ne suffit pas.

## 12. Ordre de réalisation recommandé

Cet ordre est une proposition de dépendances; il ne remplace pas les phases déjà définies dans le document maître. Les prérequis techniques du projet doivent être vérifiés avant de commencer.

1. **Fondations et modèle de données** : vérifier Supabase Auth/PostgreSQL/Storage, Cloudflare Worker, sécurité, jobs, stockage et contrats API.
2. **M26 Audience Intelligence** et **M27 Viral Content Engine** : produire des briefs fondés sur des sources et hypothèses explicites.
3. **M28 Retention Engineering** et **M29 Scene Intelligence** : renforcer script, storyboard et structure.
4. **M31 Thumbnail & Packaging** et **M36 Localization** : préparer des variantes prêtes à diffuser.
5. **M37 Creative Asset Intelligence** : fiabiliser ressources et droits avant la production avancée.
6. **M30 Animation & Motion Studio** : seulement après audit des outils et du matériel.
7. **M32 Content Series Universe** et **M33 Audience Growth** : développer des stratégies récurrentes.
8. **M34 Experiments** et **M35 Learning Intelligence** : exploiter les résultats réels.
9. **M38 Distribution Intelligence** : finaliser les packs manuels et la boucle de retour.

Ne pas commencer une phase dépendante si son prérequis est bloqué. Chaque phase doit être testée, documentée et validée avant la suivante.

## 13. Registre initial des exigences de cette extension

Les exigences sont regroupées par système pour le suivi. Les sous-exigences fonctionnelles détaillées figurent dans les fiches M26–M38. Elles devront être éclatées en IDs `REQ-XXX.a` lorsque des résultats ou tests distincts sont nécessaires, conformément au protocole.

| ID | Exigence | Critère de clôture | Statut initial |
|---|---|---|---|
| REQ-EXT-001 | Ajouter l'intelligence d'audience M26 | Sources, période, méthode, limites et analyses reproductibles | À FAIRE |
| REQ-EXT-002 | Ajouter le moteur d'opportunités M27 | Concepts différenciés et score explicable, jamais garantie | À FAIRE |
| REQ-EXT-003 | Ajouter l'analyse de rétention M28 | Recommandations liées à passages/timecodes | À FAIRE |
| REQ-EXT-004 | Ajouter l'intelligence des scènes M29 | Scènes éditables liées au script et aux ressources | À FAIRE |
| REQ-EXT-005 | Ajouter animation/motion M30 | Rendu réel validé sur outils/matériel/licences | À FAIRE |
| REQ-EXT-006 | Ajouter packaging M31 | Miniatures et métadonnées exportables et conformes | À FAIRE |
| REQ-EXT-007 | Ajouter univers de séries M32 | Bible, épisodes, continuité et versions persistants | À FAIRE |
| REQ-EXT-008 | Ajouter croissance M33 | Plan relié à des objectifs et données réelles | À FAIRE |
| REQ-EXT-009 | Ajouter expérimentation M34 | Hypothèses, variantes et résultats traçables | À FAIRE |
| REQ-EXT-010 | Ajouter apprentissage M35 | Enseignements reliés à des données vérifiées | À FAIRE |
| REQ-EXT-011 | Ajouter localisation M36 | Adaptation validée et sous-titres synchronisés | À FAIRE |
| REQ-EXT-012 | Ajouter gestion intelligente des assets M37 | Provenance, droits, versions et usages conservés | À FAIRE |
| REQ-EXT-013 | Ajouter distribution M38 | Packs par plateforme prêts à publier manuellement | À FAIRE |
| REQ-EXT-014 | Maintenir l'intégration aux 25 modules existants | Cartographie des dépendances approuvée et pas de duplication inutile | À FAIRE |
| REQ-EXT-015 | Préserver les décisions de sécurité et d'architecture | Pas de Firebase, pas d'auto-publication V1, pas d'autres projets Supabase ni de Workers étrangers | À FAIRE |
| REQ-EXT-016 | Préserver l'intégrité des données et des droits | Provenance, licences, secrets et permissions contrôlés | À FAIRE |
| REQ-EXT-017 | Construire la boucle de mesure et d'apprentissage | Données API/manuelles distinguées, comparaisons valides | À FAIRE |

**Nombre d'exigences de niveau supérieur dans ce registre : 17.** Ce nombre n'inclut pas les sous-exigences à éclater lors de la planification détaillée des phases.

## 14. Tests d'acceptation transversaux

- Un projet vidéo court peut être créé, sauvegardé, rouvert et parcouru de l'idée à l'export.
- Les concepts générés sont différenciés et leurs scores sont expliqués.
- Les sources et dates sont visibles; une tendance sans preuve n'est pas déclarée réelle.
- Les suggestions de rétention sont reliées à des segments ou timecodes.
- Les scènes sont modifiables et reliées à leurs assets.
- Un rendu test produit un fichier réellement lisible; audio, ratio, durée et sous-titres sont vérifiés.
- Les miniatures et métadonnées correspondent au contenu réel.
- Les variantes linguistiques conservent le sens et passent un contrôle humain.
- Les packs de publication sont téléchargeables et ne déclenchent aucune publication.
- Les mesures manuelles et API sont identifiées séparément.
- Les tests d'erreur, de reprise, d'annulation, de permissions et de non-régression sont exécutés.
- Aucune clé secrète n'apparaît dans le navigateur, le dépôt, les exports ou les journaux.

## 15. État du présent document et prochaines actions

- **Créé :** document complémentaire de spécification M26–M38.
- **Approuvé sur le plan conceptuel :** extension virale et audience growth validée par le propriétaire.
- **Non réalisé par ce document :** la spécification documentaire ne déclare à elle seule aucun code, écran, schéma de données, intégration, rendu ou déploiement terminé.
- **Fichiers originaux :** conservés; ce document est un complément et ne les remplace pas.
- **Prochaine étape recommandée :** intégrer ce complément au référentiel maître après revue des conflits éventuels, puis établir un lot de construction avec exigences atomiques, fichiers, tests et preuves avant toute modification du code.

## 16. Références documentaires et hiérarchie

1. `NO_LIMITS_MEDIA_NETWORK_EXECUTION_PROTOCOL.md` — règles obligatoires d'exécution, sécurité et suivi.
2. `NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md` — référence produit et architecture actuelle.
3. `Texte collé(9).txt` — vision étendue et décision de conserver 25 modules principaux.
4. Le présent document — extension approuvée M26–M38, complémentaire et subordonnée aux décisions de référence ci-dessus.

En cas de contradiction, le protocole obligatoire et les décisions du document maître unique priment. Toute modification de ces décisions doit être explicitement proposée et validée par le propriétaire.

# CARTOGRAPHIE INTÉGRÉE ET GOUVERNANCE DES DÉPENDANCES

## 1. Principe de structure

- **M01–M25 :** les 25 grands modules fonctionnels principaux validés dans la vision finale.
- **M26–M38 :** treize systèmes/capacités transversaux ajoutés à la suite. Ils possèdent des ID, des exigences, des tests et des statuts propres, mais leurs fonctionnalités sont intégrées dans les modules principaux concernés. Ils ne créent pas mécaniquement treize nouvelles applications.
- Le total documentaire est donc **38 identifiants de modules/systèmes**, répartis entre **25 modules principaux + 13 systèmes transversaux**.
- Le plan d’implémentation est géré par phases et lots; les identifiants de phase/tâche hérités (par ex. 0.1, 1.1, 10.4) ne sont pas des identifiants de produit M01–M38.

## 2. Dépendances transversales M26–M38

## 5. Cartographie actualisée vers les 25 modules principaux

Cette cartographie remplace les références numériques de l'ancienne architecture. Les noms M01–M25 ci-dessous sont ceux de la vision validée dans `Texte collé(9).txt`. M26–M38 restent des capacités transversales identifiées pour le suivi; elles ne deviennent pas automatiquement 13 applications ou entrées de navigation séparées.

| Système transversal | Modules principaux concernés dans la nouvelle taxonomie |
|---|---|
| M26 Audience Intelligence | M03 Research; M04 Discovery; M05 Market & Audience; M18 Community; M19 Analytics; M24 Integration |
| M27 Viral Content Engine | M03 Research; M04 Discovery; M05 Audience; M06 Viral Lab; M07 Strategy; M08 Script & Story; M09 Content Factory; M23 Orchestrator |
| M28 Retention Engineering | M06 Viral Lab; M08 Script & Story; M09 Content Factory; M13 Media Production; M19 Analytics; M20 Growth |
| M29 Scene Intelligence | M08 Script & Story; M10 Visual; M11 Video Generation; M13 Media Production; M22 Asset & Knowledge |
| M30 Animation & Motion Studio | M10 Visual; M11 Video Generation; M12 Audio; M13 Media Production; M22 Asset & Knowledge; M24 Integration |
| M31 Thumbnail & Content Packaging | M09 Content Factory; M10 Visual; M16 Platform Intelligence; M17 Distribution; M22 Asset & Knowledge; M37 Asset Intelligence |
| M32 Content Series Universe | M07 Strategy; M08 Script & Story; M09 Content Factory; M20 Growth; M22 Asset & Knowledge; M23 Orchestrator |
| M33 Audience Growth Engine | M05 Market & Audience; M07 Strategy; M17 Distribution; M18 Community; M19 Analytics; M20 Growth; M21 Monetization; M38 Distribution |
| M34 Creative Experimentation | M06 Viral Lab; M16 Platform Intelligence; M17 Distribution; M19 Analytics; M20 Growth; M35 Learning |
| M35 Content Learning Intelligence | M01 Command Center; M03 Research; M19 Analytics; M20 Growth; M23 Orchestrator |
| M36 Localization & Cultural Adaptation | M08 Script & Story; M09 Content Factory; M12 Audio; M14 Localization; M16 Platform Intelligence; M17 Distribution; M22 Asset & Knowledge |
| M37 Creative Asset Intelligence | M10 Visual; M11 Video Generation; M13 Media Production; M22 Asset & Knowledge; M25 Operations; M30 Animation; M31 Packaging |
| M38 Distribution Intelligence | M14 Localization; M16 Platform Intelligence; M17 Distribution; M18 Community; M19 Analytics; M20 Growth; M21 Monetization; M22 Asset & Knowledge; M24 Integration; M25 Operations |

**Règle de rattachement :** M26–M38 ajoutent des critères fonctionnels, des données, des agents et des tests aux modules parents; ils ne dupliquent pas automatiquement leurs écrans, tables ou services. La matrice de dépendances doit être tenue à jour avec les exigences atomiques.

---

## 3. Systèmes communs obligatoires

# PARTIE II — LES CAPACITÉS TRANSVERSALES OBLIGATOIRES

Les 25 modules ne doivent surtout pas fonctionner comme 25 applications indépendantes.

Voici les systèmes qui devront les relier.

## 1. Unified Project Graph

Chaque projet devra posséder un graphe de relations.

Exemple :

Une campagne peut être liée à :
- Une étude de marché.
- Plusieurs recherches.
- Des sources.
- Des tendances.
- Une stratégie.
- Des concepts.
- Plusieurs scripts.
- Des storyboards.
- Des images.
- Des vidéos.
- Des pistes audio.
- Des sous-titres.
- Des exports.
- Des publications.
- Des statistiques.
- Des revenus.

Chaque élément aura un identifiant, une origine, un historique et des relations.

**C'est essentiel pour éviter les modules isolés.**

## 2. Universal Content Model

Un système commun pour représenter les différents contenus :

- Texte.
- Image.
- Audio.
- Vidéo.
- Document.
- Publication.
- Campagne.
- Série.
- Projet.
- Ressource.
- Version.
- Variante linguistique.

Un contenu pourra évoluer sans perdre son historique.

## 3. Unified Job Engine

Un moteur central pour tous les traitements :

- Recherche.
- Génération IA.
- Transcription.
- Traduction.
- Génération d'images.
- Rendu vidéo.
- Export.
- Analyse.
- Import.
- Synchronisation.

Chaque opération possédera :
- Un identifiant.
- Un type.
- Un statut.
- Une priorité.
- Une progression réelle.
- Une date.
- Des dépendances.
- Des journaux.
- Un résultat.
- Une gestion des erreurs.

## 4. Universal Search

Une recherche globale dans :
- Les projets.
- Les contenus.
- Les médias.
- Les scripts.
- Les documents.
- Les sources.
- Les campagnes.
- Les conversations archivées dans NLMN.
- Les tâches.
- Les rapports.

La recherche sémantique pourra être ajoutée lorsqu'un moteur adapté sera disponible.

## 5. Unified Identity & Brand System

Gestion centralisée de plusieurs marques et identités éditoriales :
- Logos.
- Couleurs.
- Polices.
- Ton rédactionnel.
- Voix.
- Templates.
- Publics.
- Langues.
- Plateformes.
- Règles de communication.

Une même personne pourra gérer plusieurs univers de contenus sans les mélanger.

## 6. Rights & Compliance Engine

Chaque ressource devra conserver :
- Sa provenance.
- Son auteur.
- Sa licence.
- Ses restrictions.
- Son usage autorisé.
- Ses conditions commerciales.
- Ses obligations d'attribution.
- Sa date de vérification.

Un contenu dont les droits commerciaux ne sont pas établis ne devra pas être présenté comme prêt pour une exploitation commerciale.

---

# PARTIE III — LES GRANDS SYSTÈMES INTELLIGENTS À AJOUTER

Je veux aller encore plus loin que les modules traditionnels.

### A. Multi-Model Intelligence
Plusieurs modèles IA peuvent collaborer sur une même mission, chacun avec une fonction précise.

### B. Autonomous Research
Le système peut décomposer une question complexe en recherches successives, consulter les sources disponibles, comparer les résultats et constituer un rapport.

### C. Content Intelligence Graph
NLMN peut relier les sujets, les sources, les audiences, les contenus et les performances pour retrouver des relations utiles.

### D. Creative Memory
Le système conserve les décisions éditoriales, les styles, les personnages, les préférences et les versions des projets.

### E. Production Simulation
Avant de lancer une production, NLMN peut estimer les ressources, les étapes, les dépendances et les risques.

### F. Quality Assurance Engine
Contrôle automatique des livrables :
- Fichier lisible.
- Audio présent.
- Durée correcte.
- Sous-titres cohérents.
- Ratio approprié.
- Métadonnées présentes.
- Licence documentée.
- Absence de fichier manquant.

### G. Failure Recovery Engine
Lorsqu'un traitement échoue, le système identifie l'étape concernée, conserve les résultats précédents et permet de reprendre sans recommencer inutilement toute la production.

### H. Cross-Platform Adaptation
Un contenu source peut être adapté à plusieurs plateformes, sans simplement copier le même texte partout.

### I. Continuous Learning
Les performances documentées permettent d'améliorer les recommandations futures, sans inventer de données ni prétendre entraîner automatiquement un modèle propriétaire.

### J. External Developer Ecosystem
À long terme, des développeurs pourront créer des extensions et des connecteurs compatibles avec NLMN.

---

# PARTIE IV — LES GRANDES CHAÎNES DE PRODUCTION

Voici quelques exemples de ce que la plateforme finale devra permettre.

### WORKFLOW A — Créer une chaîne de contenus YouTube

1. Étudier une niche.
2. Analyser les concurrents.
3. Identifier les audiences.
4. Découvrir des sujets.
5. Construire une stratégie.
6. Générer des concepts.
7. Rédiger les scripts.
8. Créer les storyboards.
9. Rechercher ou générer les médias.
10. Produire les voix.
11. Monter les vidéos.
12. Générer les sous-titres.
13. Contrôler les fichiers.
14. Préparer les publications.
15. Publier manuellement.
16. Importer les statistiques.
17. Analyser les résultats.
18. Préparer la prochaine série.

### WORKFLOW B — Transformer une vidéo longue en réseau de contenus

1. Importer une vidéo.
2. Transcrire.
3. Analyser le contenu.
4. Identifier les passages intéressants.
5. Sélectionner les extraits.
6. Créer des vidéos verticales.
7. Produire des carrousels.
8. Générer des articles.
9. Préparer des publications.
10. Traduire.
11. Contrôler les droits.
12. Exporter les variantes.
13. Préparer la distribution.

### WORKFLOW C — Produire un clip musical

1. Importer la musique.
2. Analyser la structure du morceau.
3. Identifier les sections.
4. Concevoir un univers visuel.
5. Construire le storyboard.
6. Générer ou rechercher les images.
7. Animer les scènes.
8. Synchroniser les séquences.
9. Monter le clip.
10. Ajouter les paroles ou sous-titres.
11. Générer plusieurs formats.
12. Contrôler et exporter.

### WORKFLOW D — Lancer une campagne commerciale

1. Étudier le marché.
2. Identifier les clients potentiels.
3. Définir une offre.
4. Construire le positionnement.
5. Préparer la campagne.
6. Produire les supports.
7. Préparer les publications.
8. Suivre les contacts.
9. Mesurer les résultats.
10. Analyser les conversions.
11. Calculer les revenus et dépenses déclarés.

### WORKFLOW E — Mission de recherche complexe

1. Recevoir une question.
2. Décomposer la question.
3. Définir les sources pertinentes.
4. Effectuer plusieurs recherches.
5. Collecter les documents accessibles.
6. Comparer les résultats.
7. Identifier les contradictions.
8. Vérifier les références.
9. Construire une synthèse.
10. Générer un rapport.
11. Archiver les connaissances.
12. Réutiliser les résultats dans un projet.

---

# PARTIE V — L'ARCHITECTURE TECHNIQUE À FAIRE ÉVOLUER

La vision doit aussi être ambitieuse techniquement, mais réaliste.

Je recommande de conserver les décisions actuelles compatibles avec le projet :

| Couche | Mission |
|---|---|
| React + TypeScript + Vite | Interface et espaces de travail |
| Cloudflare Workers | API et logique serveur |
| Supabase PostgreSQL | Données relationnelles — source de vérité |
| Supabase Storage | Stockage privé des médias |
| Cloudflare Queues | Traitements différés si nécessaires |
| Windows Local Worker | Traitements multimédias locaux |
| FFmpeg / FFprobe | Montage, conversion et validation |
| Faster-Whisper | Transcription locale, si les performances le permettent |
| GitHub | Code et historique |
| AI Provider Adapters | Connexion aux modèles IA |
| Research Adapters | Connexion aux moteurs de recherche |
| Platform Adapters | Connexion aux plateformes compatibles |

Il faudra également prévoir :
- Une API interne versionnée.
- Une architecture événementielle lorsque nécessaire.
- Un système de permissions central.
- Une gestion des tâches distribuées.
- Une politique de sauvegarde.
- Une architecture multi-espace de travail.
- Un système d'extensions.
- Une stratégie de migration.
- Des outils de diagnostic.
- Une architecture permettant de remplacer un fournisseur sans reconstruire tous les modules.

## 4. Matrice de dépendances principales M01–M25

- **M10** → M08, M09, M11, M13, M16, M22, M29, M30, M31, M37.
- **M11** → M02, M10, M13, M22, M24, M30.
- **M12** → M08, M09, M11, M13, M14, M15, M22, M30, M36.
- **M13** → M10, M11, M12, M14, M15, M17, M22, M25, M28, M29, M30, M37.
- **M14** → M08, M09, M12, M15, M16, M17, M19, M36.
- **M15** → M03, M08, M09, M10, M11, M12, M13, M14, M16, M17, M22, M37, M38.
- **M16** → M05, M07, M09, M14, M17, M18, M19, M20, M31, M34, M36, M38.
- **M17** → M07, M09, M14, M16, M18, M19, M21, M31, M33, M38.
- **M18** → M05, M16, M17, M19, M20, M26, M33.
- **M19** → M01, M05, M07, M17, M18, M20, M34, M35, M38.
- **M20** → M05, M07, M17, M19, M21, M26, M32, M33, M34, M35.
- **M21** → M07, M17, M19, M20, M22, M25, M33, M38.
- **M22** → M03, M08, M10, M11, M12, M13, M14, M15, M17, M19, M23, M24, M25, M37.
- **M23** → M01, M02, M24, M25 et modules consommateurs.
- **M24** → M02, M23, M25 et tous les modules intégrés.
- **M25** → Tous les modules; dépendance de contrôle avec M01, M02, M23, M24.
- **M01** → M02, M23, M25.
- **M02** → M24, M25 et tous les modules consommateurs.
- **M03** → M02, M04, M05, M06, M22, M23, M24.
- **M04** → M02, M03, M05, M06, M07, M24.
- **M05** → M03, M04, M06, M07, M18, M19, M26.
- **M06** → M03, M04, M05, M07, M08, M09, M27.
- **M07** → M05, M06, M08, M09, M17, M20, M21, M32, M33.
- **M08** → M06, M07, M09, M10, M11, M12, M13, M14, M28, M29, M32.
- **M09** → M06, M07, M08, M10, M12, M14, M15, M16, M17, M31, M36.

## 5. Règles de gestion des conflits

1. Les décisions courantes de sécurité, de coûts, de stockage et d'architecture du document maître de référence propre priment sur les formulations historiques.
2. Les intitulés M01–M25 de `Texte collé(9).txt` sont la taxonomie principale validée; les mappings de l'ancienne extension qui pointaient vers une autre taxonomie sont remplacés par la cartographie ci-dessus.
3. Les exigences M26–M38 sont conservées, mais leurs liens vers les modules parents sont corrigés pour la taxonomie M01–M25 actuelle.
4. Une donnée, un agent, une route, une table, un endpoint ou une intégration indiqué comme candidat doit rester `PROPOSED` / `PLANNED` jusqu’à preuve.
5. Aucun module ne peut déclarer un statut `ACTIVE` sans configuration et test réels avec preuve.


## 6. Résumé d’architecture et de livraison

- Frontend : React + TypeScript + Vite.
- Backend/API : Cloudflare Workers + Static Assets.
- Données : Supabase PostgreSQL; fichiers médias/exports : Supabase Storage privé.
- Jobs différés : Cloudflare Queues uniquement si un besoin mesuré le justifie.
- Traitements lourds : Worker Windows local sécurisé, limité au répertoire autorisé; FFmpeg/FFprobe/Faster-Whisper seulement après contrôle d’installation et de performance.
- Secrets : Cloudflare Worker Secrets ou gestionnaire dédié; aucune clé secrète ni `service_role` dans Supabase DB/Storage, navigateur, Git ou logs.
- Publication : manuelle en V1.
- Services externes : statut par fournisseur; la présence au catalogue n’équivaut pas à l’activation.
- PC de référence : Windows 11, Intel Core 5, 16 Go RAM, iGPU; mode proxy/performance, un job lourd à la fois par défaut.

### Ordre général de construction issu de la vision validée

- 0 Audit, vision, exigences et architecture
- 1 Design system, shell et navigation
- 2 Backend, données, authentification et sécurité
- 3 Modèle universel de projets et de contenus
- 4 AI Control Center et Integration Hub
- 5 Research & Intelligence Engine
- 6 Discovery, Market & Audience Intelligence
- 7 Viral Lab et Strategy Planner
- 8 Script Studio et Content Factory
- 9 Visual Intelligence et Storyboard
- 10 Audio & Voice Intelligence
- 11 Video Generation Engine
- 12 Media Production Factory
- 13 Localization & Repurposing
- 14 Platform Intelligence et Distribution
- 15 Community & Engagement
- 16 Analytics & Performance Intelligence
- 17 Growth & Optimization
- 18 Business & Monetization
- 19 Workflow & AI Agent Orchestrator
- 20 Knowledge Management et Content Graph
- 21 Sécurité, administration et opérations avancées
- 22 Écosystème d’extensions et API développeur
- 23 Tests intégrés, optimisation et fiabilité
- 24 Préparation commerciale et déploiement contrôlé

### Critères globaux d’acceptation

- Un parcours complet peut être exécuté sans données fictives et avec persistance contrôlée.
- Chaque tâche longue possède un statut réel, un identifiant, des erreurs et une stratégie de reprise.
- Les API externes ne sont utilisées que si la permission, le quota, la région, le coût et les droits sont vérifiés.
- Les médias ont source, licence, version et relations aux projets/scènes.
- Les packs de distribution sont validables et publiés manuellement.
- Les statistiques manuelles/API/import sont distinguées et comparées avec prudence.
- Les actions d’agents respectent les permissions et validations humaines.
- Tous les tests sont reproductibles et les preuves archivées.

### Fichiers de référence complémentaires

- `README.md` — index de cette reconstruction.
- `AUDIT_REPORT.md` — anomalies identifiées et corrections documentaires appliquées.
- `BASELINE_EXECUTION_BLUEPRINT_CLEAN.md` — section propre du blueprint d’exécution antérieur, sans annexes composites.
- `CROSSWALK_AND_ARCHITECTURE.md` — cartographie actualisée et systèmes transversaux.
