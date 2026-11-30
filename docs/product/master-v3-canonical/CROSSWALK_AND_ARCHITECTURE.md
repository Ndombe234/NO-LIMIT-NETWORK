# CARTOGRAPHIE INTÉGRÉE ET GOUVERNANCE DES DÉPENDANCES

## 1. Principe de structure

- **M01–M25 :** les 25 grands modules fonctionnels principaux validés dans la vision finale.
- **M26–M38 :** treize systèmes/capacités transversaux ajoutés à la suite. Ils possèdent des ID, des exigences, des tests et des statuts propres, mais leurs fonctionnalités sont intégrées dans les modules principaux concernés. Ils ne créent pas mécaniquement treize nouvelles applications.
- Le total documentaire est donc **38 identifiants de modules/systèmes**, répartis entre **25 modules principaux + 13 systèmes transversaux**.
- Le plan d’implémentation est géré par phases et lots; les identifiants de phase/tâche hérités (par ex. 0.1, 1.1, 10.4) ne sont pas des identifiants de produit M01–M38.

## 2. Dépendances transversales M26–M38

### Cartographie M26–M38 vers les modules parents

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

## 3.1 Capacités transversales obligatoires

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

## 3.2 Grands systèmes intelligents à ajouter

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

## 3.3 Grandes chaînes de production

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

## 3.4 Architecture technique à faire évoluer

La vision doit aussi être ambitieuse techniquement, mais réaliste.

Je recommande de conserver les décisions actuelles compatibles avec le projet :

| Couche | Mission |
|---|---|
| React + TypeScript + Vite | Interface et espaces de travail |
| Cloudflare Workers | API et logique serveur |
| Supabase PostgreSQL | Données relationnelles et documents persistants — source de vérité |
| Supabase Storage | Stockage privé des médias et fichiers utilisateurs |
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


## 3.5 Amendement de la plateforme de données — ADR-0001

La décision approuvée du 30 novembre 2026 désigne le projet Supabase `NO LIMIT NETWORK` (`lhucctcndriwonpxewqa`, `eu-west-1`) comme plateforme de données principale de NLMN : PostgreSQL, Auth et Storage privé. Le nom « NEXA » présent dans l'ancien Master était une erreur de dénomination clarifiée par le propriétaire.

Cloudflare Workers + Static Assets restent responsables de l'hébergement et de l'exécution serveur. Le navigateur n'est qu'un cache/file d'attente contrôlée. D1 et R2 ne sont pas des sources de vérité parallèles; tout usage futur spécifique doit être isolé, documenté et validé par une ADR. Voir [ADR-0001](ADR-0001-SUPABASE-PRIMARY-DATA-PLATFORM.md).
