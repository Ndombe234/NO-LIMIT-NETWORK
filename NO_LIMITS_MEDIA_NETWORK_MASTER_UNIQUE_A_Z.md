# NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md
# NO LIMITS MEDIA NETWORK — DOCUMENT MAÎTRE UNIQUE A → Z

Version: 1.0  
Branche de référence: `phase-1/module-1-1-clean-start`  
Langues: français et anglais  
Hébergement cible: Cloudflare Workers/Assets (nouveau Worker dédié uniquement)  
Publication sociale: manuelle, jamais automatique dans le périmètre initial  
Règles: lire aussi `CHATGPT_EXECUTION_PROTOCOL.md` avant toute intervention.

## 1. Vision et périmètre produit
NO LIMITS MEDIA NETWORK est un environnement modulaire de recherche, planification, création, édition, adaptation, export et analyse de contenus multimédias multi-plateformes. Il doit rester utilisable progressivement, avec des modules réellement fonctionnels, des données honnêtement qualifiées et des intégrations gratuites/open-source privilégiées. Les services payants, quotas et dépendances externes doivent être clairement signalés.

Plateformes visées à terme: YouTube, TikTok, Instagram, Facebook, Discord, Telegram, X, Threads, Reddit, Pinterest, Mastodon, Bluesky et PeerTube. Les contenus sont préparés dans l'application puis publiés manuellement par l'utilisateur jusqu'à décision explicite contraire.

Contraintes structurantes:
- Aucun Firebase.
- Ne pas réutiliser le projet Supabase NEXA ni un autre projet sans sélection/autorisation explicite.
- Ne pas modifier les Workers préexistants `otakuworld`, `otakuworld1`, `otakuworldconnect`.
- Aucun secret fournisseur dans le navigateur.
- Préférer les solutions gratuites, open-source et locales; vérifier les limites réelles.
- Cible poste local: Windows 11, 16 Go RAM, GPU intégré; éviter de rendre l'application dépendante d'un GPU dédié.
- Distinguer stockage local, stockage distant, données de démonstration et données réelles.

## 2. Architecture actuelle
- Frontend: React 18 + Vite.
- Tests logiques: Node.js test runner.
- Tests interface: Playwright/Chromium.
- Hébergement prévu: Cloudflare avec configuration `wrangler.jsonc`.
- Backend/base de données: non sélectionné pour ce projet; aucune synchronisation distante n'est actuellement garantie.
- Données des modules existants: stockage local navigateur lorsque précisé dans leur documentation.
- Dépôt: `Ndombe234/NO-LIMIT-NETWORK`.
- Branche de travail isolée: `phase-1/module-1-1-clean-start`.
- Ne pas fusionner dans `main` et ne pas déployer en production sans autorisation explicite.

## 3. Modules et sous-modules A → Z

### M00 — Gouvernance, socle et architecture
A. Dépôt, branches et règles de contribution.  
B. Protocole d'exécution et tableau de preuves.  
C. Design tokens, composants partagés et accessibilité.  
D. Navigation, routage, responsive et états vides.  
E. Configuration, environnement et observabilité.  
F. Sécurité, gestion des secrets et permissions.  
Critères: architecture reproductible, tests automatisés, aucune donnée fictive présentée comme réelle.

### M01 — Foundation & Workspace
A. Dashboard / Command Center.  
B. Projects: créer, modifier, supprimer, rechercher et consulter les projets.  
C. Inbox / tâches récentes: file de travail et suivi d'état.  
D. Paramètres et préférences (préférences locales: langue, page d'ouverture, navigation compacte, inspecteur).  
E. Centre d'aide searchable et notifications locales liées aux tâches Inbox.  
F. Inspecteur contextuel et recherche globale.  
Statut connu: shell, navigation, Projects, Inbox, paramètres locaux, centre d'aide searchable, notifications locales et Dashboard data-driven implémentés. La traduction complète n'est pas réalisée. Le Dashboard agrège les données locales des six modules; pas de métriques de plateformes distantes.

### M02 — Research & Trends
A. Trend Radar.  
B. Topic Explorer.  
C. Source Research.  
D. Competitor / Channel Watchlist.  
E. Saved Searches.  
F. Vérification des sources, dates, citations et provenance.  
Critères: recherche traçable, horodatage, sources consultables, erreurs réseau gérées.

### M03 — Strategy & Ideas
A. Opportunity Generator.  
B. Opportunity Scorecard.  
C. Hook Laboratory.  
D. Angle Matrix.  
E. Content Multiverse.  
F. Audience, positionnement et piliers éditoriaux.  
Critères: idées modifiables, scores explicables, hypothèses séparées des données observées.

### M04 — Scripts & Storyboards
A. Script Library.  
B. Script Editor.  
C. Story Structure.  
D. Dialogue / Voice-over.  
E. Claims & Sources Check.  
F. Storyboard, Shot List, Production Brief.  
Statut connu: Script Studio editor implémenté avec formats, statuts, recherche, édition et persistance locale; autres sous-modules restent à construire.

### M05 — Media Library
A. Media Assets.  
B. Stock / Open Media Search.  
C. Upload et métadonnées.  
D. Attribution, droits et licences.  
E. Audio Assets, Brand Assets et Archive.  
Statut connu: bibliothèque média locale présente; stockage distant et recherche externe ne sont pas garantis.

### M06 — AI Studio
A. Registre de fournisseurs IA.  
B. Génération texte.  
C. Génération image.  
D. Génération audio et voix.  
E. Génération vidéo.  
F. Quotas, coûts, limites, clés et journal d'usage.  
Critères: appels serveur uniquement pour les secrets, fournisseurs et droits documentés, gestion des limites et échecs. Aucun fournisseur n'est considéré connecté avant test réel.

### M07 — Editing & Audio
A. Project Timeline.  
B. Clip Editor.  
C. Captions & Subtitles.  
D. Transitions / Titles.  
E. Audio Mix.  
F. Render Queue.  
G. Import / Recording, Transcription, Voice-over / TTS, Music & SFX, Audio Cleanup.  
Critères: formats, synchronisation, export et erreurs de rendu testés sur fichiers de test.

### M08 — Localization & Repurposing
A. Source Content Import.  
B. Platform Variants.  
C. Clip Finder.  
D. Captions / Quote Cards.  
E. Variant Comparison.  
F. Traduction, adaptation culturelle et plans de doublage.  
Critères: contenu source préservé, variantes traçables, langues identifiées et révision possible.

### M09 — Platform Intelligence & Engagement
A. Platform Profiles.  
B. Format Optimizer.  
C. Duration & Ratio Guide.  
D. Metadata Rules.  
E. Manual Checklist.  
F. Title & Caption Lab.  
G. Description Builder.  
H. Hashtag / Keyword Research.  
I. CTA & Question Generator.  
J. Comment Response Drafts.  
Critères: règles datées et sourcées; aucune promesse d'algorithme ou de viralité garantie.

### M10 — Export & Publishing Packs
A. Content Calendar.  
B. Publication Packs.  
C. Export Presets.  
D. Render History.  
E. Publishing Log (manual).  
F. Préparation des fichiers et métadonnées par plateforme.  
Statut connu: calendrier éditorial local présent; publication reste manuelle et aucune connexion de compte social n'est active.

### M11 — Analytics & Learning
A. Manual Metrics.  
B. Connected Analytics (uniquement après intégration vérifiée).  
C. Content Scorecards.  
D. Lessons Learned.  
E. A/B Concepts, Hook Tests et Thumbnail Tests.  
Critères: métriques saisies ou connectées identifiées comme telles, périodes explicites, calculs vérifiables.

## 4. État réel au 29 novembre 2026
- Projects: module présent; consulter `docs/modules/projects.md` pour le détail.
- Media Library: module présent; consulter `docs/modules/media-library.md`.
- Content Calendar: module présent; consulter `docs/modules/content-calendar.md`; données localStorage, publication manuelle.
- Script Studio: module présent; données localStorage, aucune synchronisation distante.
- Inbox / tâches: création, édition, suppression, recherche, filtres, priorité, statut, échéance et persistance locale implémentés; création et achèvement déclenchent des notifications locales.\n- Paramètres: persistance locale du choix de langue, route d'accueil, navigation compacte et visibilité de l'inspecteur; la langue ne traduit pas encore l'interface.
- Les autres routes non citées comme implémentées affichent actuellement un espace réservé « Module non implémenté ».
- Base de données distante: non sélectionnée/non connectée.
- Publication automatique: hors périmètre.
- Déploiement de production: non effectué.
- Validation CI complète réussie pour le commit `e8488cd7c80765ef1985e322ef05b9e7b711cbb0` (run Cloudflare Preview 46303572526): tests des modèles, tests E2E Chromium, build Vite et dry-run Wrangler. Cela valide les étapes du workflow, pas un déploiement ni une validation utilisateur sur URL publique.

## 5. Ordre de livraison recommandé
1. Stabiliser M00 et terminer M01 (paramètres, états dashboard, aide et notifications; Inbox est implémenté).
2. M04 finaliser bibliothèque et structures de script/storyboard.
3. M02 recherche/sources et traçabilité.
4. M03 stratégie/opportunités.
5. M05 droits, attribution et médias.
6. M06 registre fournisseurs IA sécurisé.
7. M07 édition/audio en tenant compte des capacités réelles du PC.
8. M08 localisation et repurposing.
9. M09 intelligence plateformes et engagement.
10. M10 packs d'export.
11. M11 analytics et apprentissage.

L'ordre peut être ajusté seulement si les dépendances sont explicites et les exigences restent suivies.

## 6. Contrat de test pour chaque module
Chaque module doit fournir:
- exigences identifiées REQ-xxx et critères d'acceptation observables;
- documentation de périmètre, fichiers, dépendances et limitations;
- tests unitaires/logiques, intégration et E2E adaptés;
- tests des cas normaux, limites et erreurs;
- régression des modules existants;
- preuves de commit et de CI;
- test utilisateur sur URL réelle dès qu'un preview déployé et accessible existe.
Un test non exécuté est NON TESTÉ. Une compilation réussie ne vaut pas validation fonctionnelle.

## 7. Tableau de statut actuel
| Domaine | État initial | Preuve / limite |
|---|---|---|
| Socle React/Vite | EN PLACE | dépôt et workflow CI |
| Navigation | EN PLACE | test navigation |
| Projects | IMPLÉMENTÉ | docs et tests du modèle |
| Media Library | IMPLÉMENTÉ LOCAL | docs et tests du modèle |
| Content Calendar | IMPLÉMENTÉ LOCAL | docs et tests du modèle |
| Script Studio | IMPLÉMENTÉ LOCAL | docs et tests du modèle + E2E |
| Inbox / tâches | IMPLÉMENTÉ LOCAL — CI RÉUSSIE | modèle, interface, route, tests unitaires et E2E Chromium; stockage local uniquement |\n| Paramètres | IMPLÉMENTÉS LOCALEMENT — TEST E2E EN COURS DE CORRECTION | stockage local et états initiaux; premier E2E a révélé un état React non initialisé, corrigé dans `ceaf5eecf8a18f24974815fb6e55ccee990191a2`; validation CI à refaire |
| Research & Trends | À FAIRE | routes placeholder |
| Strategy & Ideas | À FAIRE | routes placeholder |
| AI Studio | À FAIRE | routes placeholder |
| Editing & Audio | À FAIRE | routes placeholder |
| Localization & Repurposing | À FAIRE | routes placeholder |
| Platform Intelligence | À FAIRE | routes placeholder |
| Export Center | À FAIRE | routes placeholder |
| Analytics & Learning | À FAIRE | routes placeholder |
| Backend distant | BLOQUÉ / DÉCISION REQUISE | projet de données non sélectionné |
| Preview public | À VÉRIFIER | aucun déploiement dans ce run |
| Production | NON AUTORISÉ | approbation explicite requise |

## 8. Journal de livraison
- 2026-11-29: correction du test E2E Script Studio; commit `359b1c546d94c3ef06ab5be4edb2225bf2cdf611`.
- 2026-11-29: workflow « Phase 1 — Build validation » run 98: succès sur validation tokens, navigation, modèles Projects/Media/Calendar/Scripts, Playwright Chromium, build Vite et dry-run Wrangler.
- 2026-11-29: création du présent document maître sur la branche isolée.
- 2026-11-29: implémentation Inbox / tâches (CRUD, recherche, filtres, échéance, priorité, statut, persistance localStorage, tests modèle et E2E).
- 2026-11-29: correction du scénario E2E de suppression Inbox; commit `e8488cd7c80765ef1985e322ef05b9e7b711cbb0`.
- 2026-11-29: workflow Cloudflare Preview run 46303572526 réussi: tous les tests de modèles, E2E Chromium, build Vite et dry-run Wrangler; aucun déploiement de production.
\n- 2026-11-29: paramètres workspace ajoutés dans AppShell; premier test E2E a échoué car l'état React `settings` n'était pas initialisé. Correction appliquée au commit `ceaf5eecf8a18f24974815fb6e55ccee990191a2`; le nouveau run CI doit encore confirmer la correction.\n- 2026-11-29: deuxième validation paramètres: 15 tests E2E réussis, mais le test route d'accueil a révélé que l'état interne passait sur `/inbox` sans actualiser l'URL du navigateur après rechargement. Correction appliquée dans `d298cbd2070b460eea86351010d0b7ae7089d46d`; CI à confirmer.\n

## 9. Mise à jour de validation — 29 novembre 2026
- Commit validé: `491d07abc41ee67a67db1782eb268cc3b5721510` (branche isolée).
- Workflow complet `Phase 1 — Build validation`: run `46307924708` — SUCCESS.
- Étapes confirmées: dépendances, design tokens, navigation, tests de modèles Projects/Media/Calendar/Scripts/Inbox, installation Chromium, suite E2E réelle (18 tests, tous réussis), build Vite et dry-run Wrangler.
- Workflow App Shell Build: run `46307924729` — SUCCESS.
- Workflow Design Tokens: run `46307924706` — SUCCESS.
- Le précédent run `46306825589` a échoué sur un sélecteur Playwright ambigu, et non sur le fonctionnement de l'application. Le test a été corrigé au commit `491d07abc41ee67a67db1782eb268cc3b5721510`, puis les 18 tests E2E ont passé.
- Notifications: centre local, badge non lu, lecture individuelle/tout lire/effacement, événements Inbox création et tâche terminée. Aucun push, aucune synchronisation serveur.
- Aide: articles locaux filtrables par recherche.
- Paramètres: persistance locale; la préférence anglais/français ne traduit pas encore l'interface.
- Aucun merge dans `main`; aucun déploiement de production.

## 10. Prochaine étape — Dashboard data-driven
Le Dashboard doit agréger les données réellement présentes dans le navigateur: Projects (localStorage), Inbox (localStorage), Scripts (localStorage), Content Calendar (localStorage), Notifications (localStorage), Media Library (IndexedDB). Il affichera les volumes exacts, les tâches ouvertes/terminées, les projets actifs/archivés, les scripts, les publications planifiées/publiées et les médias par type. Il ne doit afficher ni audience, vues, revenus, performances de plateformes ou analytics non connectés. Les cartes doivent préciser « données locales sur cet appareil ». Les erreurs IndexedDB/localStorage doivent être traitées sans faire planter le shell.


## 11. État vérifié après Dashboard — 29 novembre 2026
Cette section prévaut sur les descriptions de statut antérieures qui n'auraient pas été actualisées plus haut.

### M01 — Foundation & Workspace
- Dashboard: composant `src/app/DashboardWorkspace.jsx`, connecté à AppShell.
- Agrégats calculés à partir des vrais stockages navigateur:
  - Projects: projets actifs et archivés (`nlmn.projects.v1`).
  - Inbox: tâches ouvertes et terminées (`nlmn.inbox.v1`).
  - Script Studio: scripts totaux et brouillons (`nlmn.scripts.v1`).
  - Content Calendar: publications planifiées et publiées (`nlmn.content-calendar.v1`).
  - Media Library: total et catégories image/vidéo/audio depuis IndexedDB (`nlmn-media-library`).
  - Notifications: nombre de notifications non lues (`nlmn.notifications.v1`).
- Actualisation manuelle et écoute des changements localStorage / notifications. Si IndexedDB est indisponible, le Dashboard signale l'indisponibilité de la bibliothèque.
- Les compteurs sont étiquetés « Données locales de cet appareil ». Aucun nombre de vues, abonnés, revenus ou performance sociale n'est inventé.
- Raccourcis vers Projects, Inbox, Script Studio et Calendrier.
- Test E2E spécifique: `tests/e2e/dashboard.spec.js`, vérifie les données injectées, les compteurs, l'avertissement sur les métriques non connectées et la navigation.
- Limites: stockage par navigateur/appareil, aucune synchronisation inter-appareils, pas de connexion analytique sociale; le média est rafraîchi manuellement.

### Validation CI — commit `0bfaaced5351ac623862dfe119636d92da8b03c4`
- Workflow `Phase 1 — Build validation`, run `46308367036`: SUCCESS.
- 19 tests E2E Chromium réussis, dont le test Dashboard, Notifications, Paramètres, Help Center, Inbox, Projects, Media Library, Calendar et Script Studio.
- Tests de modèles exécutés: Projects, Media Library, Content Calendar, Script Studio et Inbox.
- Build Vite réussi; dry-run Wrangler réussi.
- App Shell Build run `46308367071`: SUCCESS.
- Design Tokens run `46308367039`: SUCCESS.
- Note de couverture: le workflow complet n'exécutait pas encore le test unitaire `test:notifications`. Le workflow a été corrigé au commit `0be97b6d6871d279dfbb14d622843b8037997108` pour inclure cette étape; une nouvelle validation est obligatoire avant de déclarer le workflow final vert.

### Gouvernance
- Branche isolée: `phase-1/module-1-1-clean-start`.
- Aucun merge vers `main`; aucun déploiement de production.
- Le dry-run Wrangler ne déploie rien et ne valide pas une URL publique.


## 12. M04 — Storyboard & Shot List — première livraison fonctionnelle (29 novembre 2026)

### Exigences suivies
| ID | Résultat attendu | Critère d'acceptation | Preuve / test | État |
|---|---|---|---|---|
| M04-SB-01 | Créer un projet storyboard avec titre et plateforme | Refuser un titre vide; projet conservé localement | `storyboard-model.test.mjs`, `storyboard.spec.js` | À valider CI |
| M04-SB-02 | Ajouter et modifier des plans | Champs plan, type, visuel, narration, durée et notes validés | Tests modèle et E2E | À valider CI |
| M04-SB-03 | Ordonner les plans et calculer la durée | Déplacement haut/bas et total en secondes cohérent | Composant `StoryboardWorkspace.jsx` | À valider CI |
| M04-SB-04 | Supprimer un plan ou un storyboard | Suppression limitée à l'élément sélectionné | Tests modèle et E2E | À valider CI |
| M04-SB-05 | Préserver la transparence des capacités | Mention stockage local; aucune génération ni rendu simulé | Interface et E2E | À valider CI |

### Fichiers
- `src/app/storyboard-model.js`: modèle local, validation, CRUD de projets/plans et calcul de durée.
- `src/app/StoryboardWorkspace.jsx` et `src/app/storyboard.css`: interface responsive utilisée par les routes `/factory/storyboard` et `/factory/shot-list`.
- `tests/storyboard-model.test.mjs` et `tests/e2e/storyboard.spec.js`.
- `package.json` et workflow Cloudflare Preview: ajout du test unitaire storyboard.
- `src/app/AppShell.jsx`: routage des deux espaces.

### Limites explicites
- Données dans `localStorage` de ce navigateur; aucune synchronisation multi-appareils.
- Les plans décrivent le tournage ou la création; aucun fichier média n'est généré, aucun montage ni rendu n'est réalisé.
- L'ordre des plans est modifiable par commandes haut/bas; aucune timeline visuelle ni prévisualisation vidéo.
- Les durées sont des estimations saisies par l'utilisateur.
- Aucune publication sociale n'est automatisée.
- Le lot ne sera déclaré terminé qu'après CI complète verte, y compris E2E Chromium, build Vite et dry-run Wrangler.


## 13. M04 — validation Storyboard et liaison Script Studio (29 novembre 2026)

### Validation de la première livraison Storyboard
- Commit validé: `7bd5375b3bc86c1c46135174973445fe6a6b7325`.
- Workflow complet `46312087190`: SUCCESS.
- Playwright/Chromium: **21 tests E2E réussis**, dont les deux scénarios Storyboard.
- Tests des modèles: Projects, Media Library, Content Calendar, Script Studio, Storyboard, Inbox et Notifications: réussis.
- Build Vite: réussi.
- `npx wrangler deploy --dry-run`: réussi; aucun déploiement n'a été effectué.
- Cette validation couvre la livraison Storyboard avant la nouvelle liaison Script Studio → Storyboard.

### Liaison Script Studio → Storyboard — implémentation en cours
- Ajout d'une action explicite « Créer un storyboard » sur un script déjà enregistré.
- La conversion utilise la dernière version enregistrée; les modifications non sauvegardées ne sont pas reprises.
- L'accroche, les paragraphes du corps et la conclusion sont transformés en scènes ordonnées; la narration d'origine est conservée.
- Les champs visuels restent vides avec une note « Visuel à définir »: aucune génération IA ou visuelle n'est prétendue.
- Le script source n'est pas modifié. Le storyboard est enregistré dans le stockage local existant.
- Tests ajoutés: conversion du modèle et parcours E2E depuis Script Studio.
- Commits d'implémentation et de tests: `0468126`, `dcbcf55`, `ecb755a`, `e156962`.
- État: **validation CI de la liaison en attente**; ne pas déclarer ce sous-lot terminé avant le passage des tests modèle/E2E, du build et du dry-run Wrangler.

### Limites persistantes
- Stockage local au navigateur; aucune synchronisation distante ou inter-appareils.
- La conversion est une structuration déterministe, pas une analyse IA, une génération de storyboard visuel, un rendu ou un montage.
- Aucun merge vers `main`, aucune modification de Workers préexistants, aucun déploiement de production.


## 14. M04 — validation de la conversion Script Studio → Storyboard — 29 novembre 2026

- Commit validé: `9f9ac4cc2cf2950ed2c6dc1595569ea16268c2b7`.
- Workflow complet `Phase 1 — Build validation`, run `46313156040`: **SUCCESS**.
- Tests E2E Playwright/Chromium: **22/22 réussis**, incluant le parcours complet de création d'un script, sauvegarde, conversion en storyboard et vérification du résultat.
- Tests des modèles: Projects, Media Library, Content Calendar, Script Studio, Storyboard, Inbox et Notifications: réussis.
- Build Vite: réussi.
- Validation `npx wrangler deploy --dry-run`: réussie; aucun déploiement effectué.
- Workflows complémentaires: Design Tokens run `46313155960` SUCCESS; App Shell Build run `46313155926` SUCCESS.
- La correction du sélecteur d'URL E2E a supprimé l'erreur de syntaxe précédente. Le parcours de conversion a ensuite été réellement exécuté par Chromium et réussi.
- Statut: Storyboard et conversion depuis un script enregistré **IMPLÉMENTÉS ET VALIDÉS PAR CI**.
- Limites: conversion déterministe, scènes créées à partir des paragraphes, visuels à définir manuellement; pas de génération IA, d'édition vidéo, de rendu, de synchronisation distante ou de publication sociale.
- Gouvernance inchangée: branche isolée `phase-1/module-1-1-clean-start`; aucun merge vers `main`, aucun déploiement de production, aucun changement sur les Workers préexistants.



## 15. M04 — Production Brief — livraison validée (29 novembre 2026)

### Fonctionnalités
- Espace accessible sur la route `/factory/production-brief`.
- Création, modification et suppression des briefs.
- Champs: titre, plateforme, format, statut, objectif, public cible, message clé, livrables, ressources, calendrier et risques/points de contrôle.
- Statuts: Brouillon, Prêt, En production, Terminé.
- Liste des briefs triée par dernière modification.
- Export local du brief en fichier TXT.
- Persistance dans `localStorage` sous la clé `nlmn.production-briefs.v1`.
- Tests modèle: création/validation, mise à jour/suppression, persistance/lecture.
- Test E2E: création, enregistrement, rechargement, modification et vérification de la disponibilité de l'export.

### Validation CI
- Commit de livraison: `6f7486ce857d83d9a956622e650c5de9af7606ec`.
- Workflow complet `Phase 1 — Build validation`, run `46314128529`: **SUCCESS**.
- Playwright/Chromium: **23/23 tests E2E réussis**, dont le nouveau parcours Production Brief.
- Tests de modèles: Projects, Media Library, Content Calendar, Script Studio, Storyboard, Production Brief, Inbox et Notifications: réussis.
- Build Vite: réussi.
- `npx wrangler deploy --dry-run`: réussi; aucun déploiement effectué.
- Workflows complémentaires: App Shell Build run `46314128563` SUCCESS; Design Tokens run `46314128534` SUCCESS.

### Limites
- Données locales au navigateur/appareil; aucune synchronisation distante.
- Export TXT uniquement; aucun export PDF/Word actuellement.
- Le brief organise le travail, mais ne génère pas automatiquement les médias, ne lance pas de tâches externes et ne publie aucun contenu.
- Aucune intégration de métriques sociales ou de revenus.
- Gouvernance inchangée: branche isolée `phase-1/module-1-1-clean-start`; aucun merge vers `main`, aucun déploiement de production et aucune modification des Workers préexistants.


## 16. M04 — Campaign Factory — livraison locale validée (29 novembre 2026)

### Fonctionnalités livrées
- Route: `/factory/campaign-factory`; accès ajouté à la navigation et au choix de route par défaut.
- Création, modification et suppression de campagnes.
- Champs campagne: titre, objectif, audience, message clé, plateformes, statut, dates et notes.
- Validation: titre obligatoire; date de fin égale ou postérieure à la date de début.
- Plan de contenu par campagne: titre, plateforme, format, statut, échéance et référence textuelle facultative.
- Statuts de campagne: planification, active, en pause, terminée.
- Statuts des contenus: idée, planifié, en production, prêt, publié manuellement.
- Calcul local du pourcentage de contenus prêts ou indiqués comme publiés manuellement.
- Export TXT du plan de campagne.
- Persistance locale sous `nlmn.campaigns.v1`.
- Article Campaign Factory ajouté au Centre d'aide; l'inspecteur et les préférences de navigation signalent le stockage local.
- Tests: `tests/campaign-factory-model.test.mjs` et `tests/e2e/campaign-factory.spec.js`.

### Validation CI
- Dernier commit du module: `8655ade42025665216630e6cbda8f45cb841ee86`.
- Workflow complet `Phase 1 — Build validation`, run `46315290549`: **SUCCESS**.
- Playwright/Chromium: **25/25 tests E2E réussis**. Les deux nouveaux scénarios Campaign Factory couvrent création, ajout de contenu, sauvegarde, rechargement, modification, export et rejet d'une période invalide.
- Tests de modèles: Projects, Media Library, Content Calendar, Script Studio, Storyboard, Production Brief, Campaign Factory, Inbox et Notifications: réussis.
- Build Vite: réussi (1600 modules transformés).
- `npx wrangler deploy --dry-run`: réussi; Wrangler indique `--dry-run: exiting now`; aucun déploiement n'a été effectué.
- Workflows complémentaires sur le même commit: App Shell Build run `46315290536` SUCCESS; Design Tokens run `46315290586` SUCCESS.
- Rapport Playwright téléversé dans les artefacts du run `46315290549` (conservation GitHub Actions 7 jours).

### Limites et transparence
- Données conservées dans le stockage local du navigateur/appareil; pas de synchronisation distante ou inter-appareils.
- Les références aux scripts, storyboards et briefs sont du texte libre: aucune liaison par identifiant, intégration ou synchronisation automatique entre modules.
- Le statut « publié manuellement » est une indication saisie par l'utilisateur, pas une vérification d'une publication sur un réseau social.
- Aucun média n'est généré, aucun contenu n'est publié et aucune métrique sociale ou de revenus n'est récupérée.
- Export TXT uniquement.
- Gouvernance: branche isolée `phase-1/module-1-1-clean-start`; aucun merge vers `main`, aucun déploiement de production, aucune modification des Workers préexistants.

### Validation complémentaire Production Brief
- Les ajustements de navigation, préférences de route, Centre d'aide et état de l'inspecteur introduits après la première livraison Production Brief ont été validés par le workflow complet run `46314478971`: **SUCCESS**, commit `1b4632ac88790334f8aba636dfc55dcb54fee19d`.


## 17. M04 / E — Claims & Sources Check — livraison validée (29 novembre 2026)

### Fonctionnalités livrées
- Route: `/scripts/claims-sources`, intégrée à la navigation, aux paramètres et au Centre d'aide.
- Création, modification de statut et suppression de fiches de vérification de claims.
- Association facultative à un script Script Studio déjà enregistré; l'association conserve l'identifiant et le titre du script au moment de la sélection.
- Champs d'un claim: affirmation, contexte/emplacement dans le script, état de vérification et notes.
- États: non vérifié, source nécessaire, étayé, contredit.
- Ajout et retrait de sources avec titre, URL, éditeur/auteur, date de publication, date de consultation, extrait et relation (étaye, contredit, contexte).
- Validation des URL: seuls les liens HTTP et HTTPS valides sont acceptés.
- Persistance locale sous `nlmn.claims-sources.v1`; export d'un rapport TXT.
- Le module précise explicitement qu'il s'agit d'un outil de revue manuelle: il ne vérifie pas automatiquement la véracité des affirmations, n'ouvre pas les liens et n'évalue pas la fiabilité des sources.

### Fichiers et tests
- `src/app/claims-sources-model.js`
- `src/app/ClaimsSourcesWorkspace.jsx`
- `src/app/claims-sources.css`
- `tests/claims-sources-model.test.mjs`
- `tests/e2e/claims-sources.spec.js`
- Intégration: `src/app/navigation.js`, `src/app/AppShell.jsx`, paramètres, article du Centre d'aide, `package.json` et `.github/workflows/cloudflare-preview.yml`.
- Tests modèle: 3 tests dédiés réussis (création/validation, gestion des sources et statuts, persistance/export).
- Playwright/Chromium: **27/27 tests E2E réussis**, incluant création d'un claim, association à un script enregistré, ajout/retrait/réajout d'une source, persistance après rechargement, téléchargement du rapport et rejet d'une URL FTP.
- Build Vite: réussi.
- `npx wrangler deploy --dry-run`: réussi; la commande a quitté en mode dry-run sans déployer.

### Preuves CI
- Commit testé: `9f781b78ed0397eb6b35d8ace430a9ffe5496329`.
- Workflow complet `Phase 1 — Build validation`, run `46315851171`: **SUCCESS**.
- Job `141512437759`: toutes les étapes terminées avec succès, y compris les tests de modèles, Chromium, E2E, build et dry-run Wrangler.
- Workflows complémentaires: App Shell Build run `46315851165` SUCCESS; Design Tokens run `46315851252` SUCCESS.

### Limites et gouvernance
- Données locales au navigateur/appareil; aucune synchronisation distante.
- Les sources ne sont ni récupérées ni validées automatiquement; leur qualité doit être évaluée par l'utilisateur.
- Aucun moteur de recherche, fact-checking IA, vérification de citation ou accès web automatique n'est intégré.
- Le test utilisateur sur une URL publique/de préproduction réelle reste **BLOQUÉ / NON EXÉCUTÉ**: aucune URL de preview déployée n'a été confirmée. Les E2E ci-dessus utilisent le serveur local de test CI et ne remplacent pas le test sur environnement déployé.
- Branche isolée `phase-1/module-1-1-clean-start`; aucun merge vers `main`, aucun déploiement de production et aucune modification des Workers préexistants.


## 18. M02 / Discovery Intelligence — Trend Radar — livraison validée (29 novembre 2026)

### Fonctionnalités livrées
- Route `/discovery/trend-radar`, intégrée à l'App Shell et à la navigation.
- Registre manuel des observations: sujet, plateforme, date, signal déclaré, titre/URL de source, éléments observés et notes.
- États déclaratifs: émergent, en hausse, stable, en baisse.
- Recherche textuelle, filtres par plateforme et signal, création, modification, suppression.
- Persistance locale sous `nlmn.trend-radar.v1` et export TXT; URL HTTP/HTTPS uniquement.
- Article du Centre d'aide et choix de route par défaut ajoutés.

### Fichiers
- `src/app/trend-radar-model.js`, `src/app/TrendRadarWorkspace.jsx`, `src/app/trend-radar.css`
- `tests/trend-radar-model.test.mjs`, `tests/e2e/trend-radar.spec.js`
- Intégration dans navigation, AppShell, paramètres, Centre d'aide, `package.json` et workflow CI.

### Preuves de validation
- Commit testé: `af8348c9300be2d53414c69e5b711da99a2c1e31`.
- Workflow complet `Phase 1 — Build validation`, run `46317552823`: **SUCCESS**.
- Playwright/Chromium: **29/29 tests E2E réussis**, dont création, filtres, persistance après rechargement, export et rejet d'une URL non HTTP/HTTPS.
- Tests des modèles de données et validation de navigation: réussis, y compris Trend Radar et modules précédents.
- Build Vite: réussi, 1606 modules transformés.
- `npx wrangler deploy --dry-run`: réussi; aucun déploiement effectué.
- Rapport Playwright téléversé comme artefact du run `46317552823` (rétention 7 jours).

### Limites et gouvernance
- Registre manuel uniquement: aucune collecte de tendances en direct, aucun score de popularité ou classement automatique.
- Les sources ne sont pas ouvertes ni évaluées automatiquement.
- Données locales au navigateur/appareil; aucune synchronisation distante.
- Les E2E CI ne constituent pas une validation sur URL publique ou de préproduction déployée.
- Branche isolée `phase-1/module-1-1-clean-start`; aucun merge vers `main`, aucun déploiement de production et aucune modification des Workers préexistants.


## 19. M02 / Discovery Intelligence — Topic Explorer — implémentation en validation

### Fonctionnalités implémentées
- Route `/discovery/topic-explorer`, intégrée à l'App Shell, à la navigation, aux paramètres et au Centre d'aide.
- Carnet manuel de sujets: titre, contexte, public visé, objectif, mots-clés, questions, constats et source de départ.
- États: idée, en recherche, documenté, archivé.
- Création, modification, suppression, recherche textuelle, filtre par état.
- Persistance locale sous `nlmn.topic-explorer.v1` et export TXT.
- URL de source limitée à HTTP/HTTPS.

### Fichiers
- `src/app/topic-explorer-model.js`
- `src/app/TopicExplorerWorkspace.jsx`
- `src/app/topic-explorer.css`
- `tests/topic-explorer-model.test.mjs`
- `tests/e2e/topic-explorer.spec.js`
- Intégration: `src/app/navigation.js`, `src/app/AppShell.jsx`, `package.json`, `.github/workflows/cloudflare-preview.yml`.

### Limites et validation
- Carnet de recherche manuel uniquement: aucune recherche web, collecte automatique, synthèse IA ou vérification de source.
- Stockage local au navigateur/appareil; pas de synchronisation distante.
- Tests modèle et E2E, build Vite et Wrangler dry-run: validation CI en attente; aucun résultat de test n'est revendiqué avant la fin du workflow.
- Aucun merge vers `main`, aucun déploiement de production et aucune modification des Workers préexistants.
