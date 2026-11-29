Thumbnail Comparison

Script Variants

Format Experiments

Experiment Reports

9.13 PERFORMANCE

Performance Overview

Manual Metrics Entry

Content Comparison

Hook Performance

Topic Performance

Retention Review

Lessons Learned

9.14 LIBRARY

All Projects

Ideas

Scripts

Images

Video Files

Audio Files

Storyboards

Publication Packs

Licenses and Sources

9.15 EXPORT CENTER

Ready to Export

Export History

Download Packages

Manual Publication Records

9.16 INTEGRATION HUB

AI Providers

Research Providers

Image Providers

Video Providers

Audio Providers

Translation Providers

Local Tools

MCP Registry

Usage and Quotas

Integration Tests

9.17 SETTINGS

Creator Profile

General Preferences

Language and Region

AI Preferences

Storage

Local Worker

Firebase Status

Security

Activity Logs

About and Version

---

PART IV — DÉTAILS DES ÉCRANS ET DES INTERACTIONS

10. Dashboard — conception complète

Objectif

Donner un aperçu fiable du travail du créateur et proposer les prochaines actions utiles. Le dashboard n'est pas une scène 3D décorative.

Structure de l'écran

A. Header

Titre : « Workspace overview » ou équivalent français.

Sous-titre : « Retrouvez vos projets, productions et prochaines tâches. »

Bouton principal : `New Project`.

Bouton secondaire : `Quick Create`.

B. Bande de résumé

Afficher quatre à six indicateurs réels :

projets actifs ;

idées sauvegardées ;

scripts en cours ;

rendus terminés ;

dossiers prêts à exporter ;

tâches nécessitant une action.

Chaque indicateur ouvre la vue filtrée correspondante. Si aucune donnée n'existe, afficher `0` et non une valeur d'exemple.

C. Zone « Continue working »

Liste des projets récents :

miniature réelle ou placeholder neutre ;

nom du projet ;

dernier module utilisé ;

dernière modification ;

statut ;

action `Open`.

D. Zone « Suggested next actions »

Recommandations basées sur les vrais éléments sauvegardés : script sans storyboard, storyboard sans médias, rendu échoué, pack non exporté. Ne pas inventer une recommandation si aucune donnée ne la justifie.

E. Zone « Recent activity »

Historique chronologique des actions du propriétaire.

F. Zone « System health »

Firebase : connecté / erreur / non configuré ;

Cloudflare API : connecté / erreur / non configuré ;

R2 : disponible / indisponible ;

Local Worker : en ligne / hors ligne ;

AI providers : nombre configuré et testé.

Les statuts doivent venir de vrais tests.

G. Visualisation 3D facultative

Une petite visualisation du flux de production peut apparaître dans un panneau latéral ou une zone limitée. Elle montre les étapes sous forme d'un diagramme de flux professionnel. Aucun univers flottant, aucune planète, aucun avatar.

---

11. New Project — création de projet

Écran

Un formulaire en deux colonnes :

colonne principale : identité et objectif du projet ;

panneau droit : modèle de projet et checklist.

Champs :

Project name (obligatoire) ;

Description ;

Project type : YouTube channel / music release / educational series / brand / campaign / documentary / podcast / personal content / other ;

Primary audience ;

Main language ;

Target countries ;

Preferred platforms ;

Default aspect ratio ;

Brand tone ;

Reference links ;

Notes.

Boutons : `Create Project`, `Save as Draft`, `Cancel`.

Après création : ouvrir la page du projet avec les onglets Overview, Ideas, Scripts, Storyboards, Assets, Videos, Publication Packs, Performance.

---

12. Trend Radar — écran de recherche réel

12.1 Disposition

Header de page avec titre, description et bouton `New Search`.

Colonne de filtres gauche de 250 px.

Zone centrale de résultats en liste/tableau.

Inspector droit de 300 px, ouvert lorsqu'un résultat est sélectionné.

12.2 Formulaire de recherche

Champs visibles :

mots-clés ou sujet ;

catégorie ;

pays / région ;

langue ;

plateforme ;

période ;

audience ;

profondeur de recherche ;

sources autorisées.

Actions : `Search`, `Clear`, `Save Search`.

12.3 Résultats

Chaque ligne comporte :

sujet ;

source ;

date de publication ;

date de collecte ;

zone géographique ;

signal observé ;

indicateur de confiance ;

état : emerging / growing / established / uncertain.

Le clic sur une ligne ouvre l'Inspector : résumé, éléments de preuve, URL source, date, explication IA, hypothèse de contenu, limites et action `Create Idea`.

12.4 Règles de vérité

Ne pas prétendre observer les tendances TikTok en temps réel si aucune API autorisée ne fournit cette donnée. GDELT indique la couverture des médias, pas les vues TikTok. Un résultat de moteur de recherche n'est pas automatiquement une tendance. Toute interprétation est marquée comme hypothèse.

---

13. Viral Opportunity Generator — formulaire et résultats

13.1 Écran d'accueil

Titre : `Viral Opportunity Generator`.

Sous-titre : « Transformez un sujet, un problème ou une simple intuition en concepts de contenu documentés et adaptés à votre audience. »

Au centre : grand champ de saisie multi-ligne, avec exemple de placeholder. À gauche du champ : choix entre texte, URL, document, vidéo, audio ou image. Sous le champ : configuration avancée repliable.

13.2 Champs obligatoires

Sujet ou idée initiale.

Objectif : découverte / éducation / divertissement / discussion / sensibilisation / portfolio / présentation d'un produit.

Public cible.

Langue.

Plateforme visée ou « multi-platform ».

13.3 Champs avancés

Pays ou zone géographique.

Âge du public : uniquement catégories générales et paramètres appropriés, jamais de ciblage sensible.

Domaine / niche.

Type de contenu.

Durée cible.

Ton éditorial.

Ressources disponibles.

Contraintes de production.

Niveau de recherche factuelle.

Références ou liens.

Nombre de concepts à générer.

13.4 Résultat d'un concept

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

13.5 Analyse du potentiel

Les facteurs possibles : pertinence audience, preuve de demande, nouveauté, clarté du hook, potentiel narratif, valeur utile/émotionnelle, adéquation plateforme, faisabilité. Montrer les points forts, les faiblesses et les incertitudes. Le score est une aide de priorisation, pas une probabilité de viralité.

---

14. Hook Laboratory — disposition complète

Disposition :

panneau gauche : brief et paramètres ;

zone centrale : variantes de hooks ;

panneau droit : analyse du hook sélectionné.

Filtres : curiosité, mystère, récit, question, démonstration, surprise, éducatif, émotion, comparaison, découverte, opinion argumentée.

Chaque hook contient :

formulation ;

type ;

intention ;

audience ;

promesse ;

risque d'exagération ;

cohérence avec le script ;

note de clarté ;

possibilité d'édition.

Les variantes sont comparables dans un tableau. Boutons : `Regenerate`, `Rewrite`, `Shorten`, `Make More Specific`, `Check Accuracy`, `Select`, `Send to Script`.

---

15. Script Studio — véritable éditeur d'écriture

15.1 Disposition

barre supérieure : nom du script, sauvegarde, versions, export ;

panneau gauche : plan et scènes ;

éditeur central : texte riche et contenu du script ;

panneau droit : AI Assistant, sources, paramètres de narration ;

barre inférieure : nombre de mots, durée parlée estimée, langue, statut.

15.2 Champs du script

titre ;

idée liée ;

audience ;

plateforme ;

langue ;

durée cible ;

ton ;

style ;

narration / dialogue ;

sources ;

CTA ;

contraintes.

15.3 Structure proposée

Hook ;

mise en contexte ;

question centrale ;

développement ;

preuves ou exemples ;

changement de perspective ;

révélation ou conclusion ;

CTA facultatif.

L'utilisateur peut ajouter, retirer ou déplacer des sections. Ne pas forcer tous les scripts à suivre la même structure.

15.4 Commandes d'édition

Réécrire la sélection ;

raccourcir ;

développer ;

clarifier ;

changer le ton ;

renforcer la narration ;

vérifier les affirmations ;

ajouter des exemples ;

convertir en dialogue ;

convertir en voix off ;

découper en scènes ;

comparer avec une version précédente.

L'IA ne remplace jamais silencieusement le texte : montrer une proposition et permettre Accepter / Refuser / Insérer à la suite.

---

16. Storyboard Studio — plan de production

Chaque scène est une ligne et une vignette dans une grille ou une liste.

Colonnes : numéro, vignette, durée cible, objectif narratif, voix off, visuel, transition, statut.

À la sélection, l'Inspector contient :

description de scène ;

narration ;

texte à l'écran ;

type de plan ;

mouvement de caméra ;

sujet principal ;

décor ;

éclairage ;

style visuel ;

prompt image ;

prompt vidéo si un modèle compatible est disponible ;

besoins audio ;

continuité avec la scène précédente et suivante.

Actions : ajouter, dupliquer, déplacer, supprimer, générer une image, chercher une image, remplacer le média, éditer, prévisualiser, sauvegarder.

Fournir un mode storyboard horizontal, un mode liste et un aperçu de séquence. Le drag-and-drop doit avoir une alternative clavier.

---

17. Visual Studio — recherche et génération d'images

17.1 Onglets

Search Assets ;

Generate Image ;

Visual Director ;

Edit / Variation ;

Style Presets ;

My Assets.

17.2 Search Assets

Formulaire : sujet, type de média, orientation, couleurs, licence, usage commercial, attribution requise, fournisseur. Résultats en grille avec aperçu, auteur, source, licence, URL originale, date de consultation. Bouton `Import to Project`.

17.3 Generate Image

Formulaire : prompt, sujet, style, composition, ratio, résolution supportée, nombre de variantes, modèle fournisseur. Montrer les limites de crédits avant génération. Si aucun fournisseur fonctionnel n'est configuré, afficher un statut « provider not configured » et proposer la recherche d'images ou l'import manuel.

17.4 Image Editor

Prévoir recadrage, rotation, redimensionnement, ajustements simples, ajout de texte si implémenté, export et conservation de l'original. Les fonctions non disponibles doivent être marquées clairement.

---

18. Video Studio — interface professionnelle de montage

18.1 Référence d'interface

L'éditeur doit être inspiré de la logique des logiciels de montage : panneaux fonctionnels, prévisualisation, media bin, timeline multi-pistes et inspector. Ne pas faire de scène 3D ludique.

18.2 Layout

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

18.3 Fonctions par piste

V1 : vidéo principale ;

V2+ : B-roll, images et superpositions ;

T1+ : titres et sous-titres ;

A1+ : narration et voix ;

A2+ : musique et effets ;

FX : effets et marqueurs si le moteur les prend en charge.

18.4 Outils

Import ;

sélection ;

trim ;

split ;

ripple delete ;

déplacement ;

duplication ;

crop ;

scale ;

rotation ;

vitesse ;

volume ;

fondu ;

texte ;

sous-titres ;

transitions prises en charge ;

preview ;

export.

18.5 Contrôles de l'éditeur

lecture/pause ;

image précédente/suivante ;

timecode ;

zoom timeline ;

snap ;

verrouillage piste ;

mute/solo piste audio ;

undo/redo ;

raccourcis clavier documentés.

18.6 Export

Profils configurables : 9:16, 16:9, 1:1, résolution disponible, FPS, codec supporté, qualité, débit. Afficher estimation de taille si calculable. Lancer le rendu comme une tâche distincte. Ne jamais indiquer 100 % avant vérification du fichier final.

Le rendu lourd doit être exécuté par le worker local Windows ou un service de rendu séparé, pas par une requête courte Cloudflare Worker.

---

19. Audio Studio

Onglets : Transcription, Voiceover, Text-to-Speech, Audio Cleanup, Sound Effects, Music Library, Audio Editor.

Chaque écran doit préciser : fichier source, langue détectée, modèle, segments, timing, texte modifiable, aperçu audio, export, licence de la ressource.

Transcription : afficher segments avec timecodes et édition du texte.

Voiceover : texte, voix, langue, vitesse, ton si le modèle le permet, coût/quotas avant exécution.

Audio cleanup : réduction de bruit uniquement si le moteur le permet, comparaison avant/après.

Music library : licence, source, restrictions commerciales, attribution et date de vérification.

---

20. Content Repurposing

Page d'entrée avec upload ou import d'un lien autorisé. Afficher le fichier et demander quel résultat est souhaité.

Types de sortie :

clips courts ;

citations ;

carrousels ;

article ;

résumé ;

script pédagogique ;

questions/réponses ;

extraits podcast ;

publications texte.

Le module Clip Finder doit montrer les segments candidats avec timecodes, raison de la sélection, durée, sujet et aperçu. L'utilisateur confirme les extraits avant export.

Ne pas télécharger ou réutiliser des contenus protégés de tiers sans autorisation. Prévoir une confirmation des droits sur le fichier importé.

---

21. Platform Intelligence — profils de format

Un profil par plateforme : TikTok, YouTube, Instagram, Facebook, X, Threads, Reddit, Pinterest, Twitch, Discord, Telegram, Mastodon, Bluesky, LinkedIn.

Chaque profil contient :

types de contenus pris en charge ;

ratios et dimensions ;

durées minimales/maximales lorsqu'elles existent ;

limites de texte ;

formats de fichier ;

spécifications miniatures ;

champs de description ;

paramètres de publication manuelle ;

source officielle ;

date de dernière vérification ;

notes et incertitudes.

Ne pas coder de fausses limites. Les règles changent ; fournir un profil modifiable et une date de vérification.

21.1 Format Optimizer

Entrées : fichier, script ou publication source ; plateforme cible ; objectif ; durée ; langue.

Sorties :

suggestion de ratio ;

recadrage ;

version de script ;

titre ;

description ;

tags/hashtags ;

CTA ;

question ;

miniature recommandée ;

checklist technique.

L'utilisateur peut comparer les versions avant export.

---

22. Metadata & Engagement Studio

22.1 Title Generator

Génère plusieurs titres par angle ; affiche longueur, clarté, pertinence, mots-clés et risque de promesse excessive.

22.2 Description Generator

Génère des descriptions selon la plateforme, avec résumé, contexte, CTA, liens fournis par l'utilisateur et mentions nécessaires.

22.3 Hashtag Research

Ne pas inventer des volumes de recherche. Si aucune donnée de volume n'est disponible, classer les suggestions par pertinence sémantique et préciser que ce n'est pas une mesure de popularité.

22.4 Question Generator

Types : opinion, expérience, comparaison, découverte, retour d'expérience, question communautaire, quiz. Chaque question doit être reliée à la substance réelle du contenu. Éviter l'engagement artificiel et les questions hors sujet.

22.5 CTA Generator

Génère des appels à l'action adaptés : regarder une suite, sauvegarder, partager si utile, répondre, découvrir une ressource, consulter un lien. Éviter les demandes trompeuses.

---

23. Creative Experiments

Chaque expérimentation doit avoir :

hypothèse ;

objectif ;

variante A ;

variante B ;

variable modifiée ;

public / plateforme ;

date ;

méthode de comparaison ;

métriques disponibles ;

résultat ;

conclusion ;

limites de l'interprétation.

Les tests A/B réels nécessitent une méthode de publication et des données suffisantes. En mode manuel, l'application ne fait que préparer et analyser les variantes ; elle ne prétend pas randomiser l'audience.

---

24. Performance Intelligence — saisie manuelle

Puisque la publication est manuelle, fournir un formulaire de saisie après publication :

projet ;

contenu ;

plateforme ;

URL de la publication ;

date/heure ;

vues ;

likes ;

commentaires ;

partages ;

sauvegardes ;

durée moyenne ;

rétention si disponible ;

abonnements attribuables si la plateforme fournit la donnée ;

portée/impressions ;

notes de contexte.

Les métriques doivent conserver leur provenance : saisie manuelle, export CSV, API officielle ou import autorisé.

Rapports : meilleurs contenus, sujets, hooks, formats, durée, performance comparée par plateforme. Mentionner les échantillons faibles et éviter d'extrapoler à partir d'un seul post.

---

25. Publication Pack — livrable final d'un contenu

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

26. Campaign Factory

Un brief de campagne doit contenir :

nom ;

objectif ;

sujet ;

audience ;

langue ;

région ;

plateformes cibles ;

dates ;

livrables attendus ;

budget éventuel ;

ressources disponibles ;

critères de réussite.

Workflow Kanban :

`Brief → Research → Concepts → Scripts → Storyboard → Production → Review → Ready to Export → Manually Published → Performance Review`.

Chaque carte contient un propriétaire, une date, un statut, des dépendances et des pièces jointes. Pour un utilisateur individuel, le propriétaire est le compte connecté.

Vue calendrier : calendrier mensuel/hebdomadaire montrant les publications prévues, pas publiées automatiquement.

---

27. Content Universe — relation entre les contenus

Cette page représente les liens entre une idée mère et ses dérivés : scripts, épisodes, vidéos, images, clips, articles et dossiers de publication.

La visualisation principale doit être un graphe 2D lisible avec zoom, déplacement, recherche et filtres. Une vue 3D n'est autorisée qu'en option et doit rester discrète, rapide et accompagnée d'une vue liste.

Le graphe ne doit jamais devenir un jeu ou un décor. Les nœuds affichent nom, type, statut et date. Un clic ouvre le dossier correspondant.

---

PARTIE V — ARCHITECTURE TECHNIQUE ET DONNÉES

28. Stack technique cible

Frontend

React ;

TypeScript ;

Vite ;

design system de composants réutilisables ;

React Router ou équivalent ;

gestion d'état explicite ;

formulaires validés ;

Three.js / React Three Fiber seulement pour les visualisations choisies ;

Framer Motion ou équivalent pour des animations UI discrètes.

Backend et hébergement

Cloudflare Workers ;

Cloudflare Static Assets pour le frontend ;

Cloudflare Wrangler ;

secrets côté serveur ;

endpoints API structurés et versionnés.

Stockage

Cloudflare R2 pour les fichiers binaires, si les quotas et conditions conviennent ;

métadonnées de fichiers dans Firebase ;

URL signées ou mécanisme sécurisé pour les uploads/downloads ;

pas de stockage persistant dans le filesystem éphémère d'un Worker.

Traitement local

worker Windows indépendant ;

FFmpeg ;

Faster-Whisper ;

ImageMagick/OpenCV si utile ;

file d'attente et protocole de tâches sécurisé.

---

29. Deux bases de données : responsabilités strictes

Cette décision est imposée par le propriétaire du projet.

29.1 Firebase — base de l'application, construite par AI Studio

Firebase Authentication gère la connexion utilisateur. Cloud Firestore conserve les données opérationnelles du produit :

profil créateur ;

projets ;

briefs ;

idées ;

recherches sauvegardées ;

hooks ;

scripts et versions ;

storyboards et scènes ;

médias (métadonnées et références) ;

jobs de rendu ;

variantes de contenu ;

dossiers de publication ;

saisies de performances ;

préférences ;

historique d'activité de l'application.

Sécurité Firestore : règles deny-by-default, accès limité à l'utilisateur authentifié propriétaire des données. Ne jamais déployer des règles ouvertes en production.

29.2 Supabase — registre technique géré avec ChatGPT via MCP

Supabase PostgreSQL est réservé à la base de connaissances technique et d'intégration que le propriétaire souhaite gérer avec ChatGPT via Supabase MCP, une fois le connecteur autorisé :

catalogue des API ;

catalogue des MCP ;

statut de disponibilité et preuve de test ;

documentation et liens officiels ;

quotas, tarifs, région ;

restrictions d'usage commercial ;

attribution/licences ;

date de dernière vérification ;

registre des décisions d'architecture ;

versions des prompts système ;

définition des agents et de leurs permissions ;

workflows techniques ;

journaux d'intégration et preuves de validation.

Ne pas stocker les secrets API, clés privées, mots de passe, Firebase Admin credentials ou OAuth secrets dans les tables Supabase.

ChatGPT ne doit pas prétendre que Supabase est connecté ou modifié tant que le propriétaire n'a pas autorisé le MCP approprié et que l'opération n'a pas réellement réussi.

29.3 Règle de non-duplication

Firebase est source de vérité pour les données personnelles et les contenus de l'application.

Supabase est source de vérité pour le registre technique, les fournisseurs et les décisions d'architecture.

Ne pas écrire les mêmes données métiers dans les deux bases.

Ne pas créer une synchronisation bidirectionnelle.

Toute projection nécessaire doit être documentée, unidirectionnelle et minimale.

Ne pas ajouter Cloudflare D1 comme troisième base principale.

---

30. Cloudflare — remplacement de Netlify

Netlify n'est pas utilisé dans l'architecture cible.

Cloudflare assure :

hébergement de l'application React via Workers Static Assets ;

backend via Workers ;

secrets côté serveur ;

stockage média via R2 ;

Queues / Workflows pour tâches asynchrones quand utile ;

Turnstile pour protections adaptées ;

observabilité et logs.

Workers AI, Vectorize, KV, Durable Objects et Browser Rendering sont des options à tester, pas des dépendances obligatoires. Tout service payant ou limité doit être identifié avant activation.

Ne pas utiliser D1 comme troisième base principale ; Firebase et Supabase ont déjà leurs responsabilités.

---

31. API ET MCP — intégration progressive

31.1 Familles d'API à prévoir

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

31.2 MCP de développement

Les MCP sont des outils d'agent, pas des API automatiquement intégrées au site publié. À étudier et connecter séparément selon les autorisations disponibles :

Supabase MCP : ChatGPT, base technique uniquement ;

GitHub MCP : code, dépôts et issues ;

Filesystem MCP : dossier projet uniquement ;

Playwright MCP : tests UI ;

Docker MCP : conteneurs locaux ;

Cloudflare MCP : ressources Cloudflare autorisées ;

Context7 MCP : documentation à jour ;

Exa MCP : recherche ;

Firecrawl MCP : recherche/extraction selon quota ;

Postiz MCP : facultatif, publication future ;

n8n MCP : option future après examen de licence ;

MCP multimédia : optionnel après audit du dépôt, de la licence et des commandes.

Ne jamais donner à un MCP un accès plus large que nécessaire. Un MCP connecté à ChatGPT ou Kilo n'est pas automatiquement disponible dans NO LIMITS MEDIA NETWORK.

---

32. Local Multimedia Worker — contrat de fonctionnement

Le site crée une tâche de rendu persistante. Le worker Windows prend la tâche, télécharge les fichiers autorisés, exécute les opérations FFmpeg/locales puis renvoie l'état et les fichiers produits.

États :

queued ;

assigned ;

running ;

uploading ;

completed ;

failed ;

cancelled.

Chaque tâche comporte : jobId, projectId, input assets, operation, parameters, output profile, createdAt, startedAt, finishedAt, errorCode, errorMessage, progressWhenMeasurable, outputAssetIds.

Sécurité :

authentification par jeton éphémère ;

périmètre de fichiers limité au dossier de travail ;

validation des fichiers ;

limite de taille configurable ;

aucun shell arbitraire depuis le site ;

liste blanche d'opérations ;

journal sans secrets ;

vérification de l'espace disque ;

capacité d'annulation.

Le site ne doit jamais exposer directement l'ordinateur au public via une route arbitraire.

---

PARTIE VI — COMPOSANTS COMMUNS ET QUALITÉ

33. Design system et inventaire de composants

Créer ces composants partagés avant de multiplier les pages :

Navigation

AppShell ;

TopBar ;

Sidebar ;

SidebarGroup ;

Breadcrumbs ;

ProjectSwitcher ;

GlobalSearch ;

CommandPalette ;

NotificationPanel ;

TaskStatusMenu ;

UserMenu.

Page layout

PageHeader ;

PageToolbar ;

FilterBar ;

SplitPane ;

InspectorPanel ;

TabBar ;

SectionHeader ;

StickyActionBar.

Data display

DataTable ;

ResultList ;

MediaGrid ;

MediaCard ;

StatusBadge ;

SourceCitation ;

LicenseBadge ;

ScoreBreakdown ;

ProgressBar ;

EmptyState ;

ErrorState ;

SkeletonLoader ;

Pagination ;

FilterChips.

Forms

TextInput ;

TextArea ;

Select ;

MultiSelect ;

Combobox ;

DatePicker ;

DurationInput ;

FileDropzone ;

PlatformSelector ;

LanguageSelector ;

CountrySelector ;

FormSection ;

ValidationMessage.

Editing

RichTextEditor ;

VersionHistory ;

DiffViewer ;

SceneList ;

Timeline ;

MediaPlayer ;

Waveform ;

ImageCanvas ;

InspectorControls.

Feedback

Toast ;

ConfirmDialog ;

UnsavedChangesDialog ;

JobDrawer ;

ProviderHealthIndicator ;

UsageMeter.

Chaque composant doit avoir des états hover, focus, disabled, loading et error appropriés. Les éléments interactifs doivent être accessibles au clavier.

---

34. Règles de contenu de démonstration

Pendant le développement :

utiliser un petit jeu de données de démonstration clairement marqué `SAMPLE` ;

ne jamais mélanger les données sample avec les données utilisateur ;

ajouter un bouton pour vider les données sample ;

ne jamais afficher les valeurs sample comme statistiques réelles ;

les données de démonstration ne doivent jamais être utilisées dans un rapport de performance réel.

En production personnelle, le dashboard doit démarrer vide et guider le propriétaire vers la première création.

---

35. États et interactions obligatoires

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

36. Sécurité, confidentialité et droits médias

API keys et secrets uniquement côté serveur.

Aucun secret dans les bundles frontend ou le dépôt Git.

Firestore Security Rules restrictives.

Authentification obligatoire pour les espaces personnels.

Vérification d'autorisation sur chaque endpoint.

Upload limité aux types et tailles autorisés.

Analyse des métadonnées de fichiers et nom de fichiers sécurisé.

URLs de téléchargement temporaires lorsque nécessaire.

Protection contre les appels API coûteux et abusifs.

Consentement et droits vérifiés pour les voix, visages, musiques et contenus tiers.

Attribution conservée pour les médias qui l'exigent.

Politique de suppression des fichiers temporaires et des rendus ratés.

Journaliser les opérations sensibles sans enregistrer les secrets.

---

PARTIE VII — PHASAGE ET CRITÈRES D'ACCEPTATION

37. Plan de construction par phases

Ne pas demander au builder d'implémenter 25 moteurs en une seule opération. Chaque phase doit être construite, testée et acceptée avant la suivante.

Phase 0 — Audit et fondation

inspecter le projet courant ;

confirmer le framework et les versions ;

produire l'arborescence ;

configurer React/TypeScript/Vite ;

configurer Cloudflare Workers + Static Assets ;

documenter Firebase et Supabase ;

préparer les variables d'environnement sans secret ;

créer le routeur ;

définir les tokens visuels.

Acceptation : build initial réussi, aucun secret dans Git, routes de base accessibles.

Phase 1 — Interface professionnelle complète

AppShell ;

top bar ;

sidebar groupée ;

workspace ;

inspector ;

recherche globale ;

toasts et modales ;

thème sombre ;

mode réduit pour GPU ;

toutes les routes et pages structurées ;

navigation testée.

Acceptation : chaque menu mène à une page spécifique, les layouts sont cohérents, aucun style de jeu vidéo, aucune page vitrine à la place de l'app.

Phase 2 — Firebase, authentification et données

Firebase Auth ;

Firestore ;

modèles initiaux ;

règles de sécurité ;

CRUD projets ;

autosave ;

activité.

Acceptation : connexion, création/édition/suppression contrôlée d'un projet, persistance après reconnexion, règles testées.

Phase 3 — Trend Radar

formulaires ;

adaptateurs recherche ;

résultat sourcé ;

sauvegarde et watchlist ;

erreurs/quotas.

Acceptation : une recherche réelle produit des sources vérifiables ou affiche clairement indisponibilité.

Phase 4 — Viral Opportunity + Hook Lab

brief ;

génération de concepts ;

analyses ;

scoring ;

comparateur ;

sauvegarde.

Acceptation : concepts distincts, score explicable, aucune promesse de viralité.

Phase 5 — Script Studio

éditeur ;

structure ;

suggestions ;

sources ;

versions ;

exports texte.

Acceptation : édition, sauvegarde et reprise après fermeture.

Phase 6 — Content Multiverse et Campaign Factory

création des variantes ;

liens de filiation ;

campagnes ;

Kanban ;

calendrier.

Acceptation : relation source/derivés persistée et navigation fonctionnelle.

Phase 7 — Visual Studio / Storyboard

recherche images ;

licences ;

import ;

prompts ;

scènes ;

storyboard modifiable.

Acceptation : source/license visibles, scènes persistantes, pas de faux générateur.

Phase 8 — Local Worker / Audio

worker Windows ;

Faster-Whisper ;

SRT ;

TTS local si modèle et licence vérifiés ;

suivi des jobs.

Acceptation : un audio réel est transcrit et les résultats sont récupérables.

Phase 9 — Video Studio

timeline ;

media bin ;

preview ;

montage ;

jobs FFmpeg ;

export réel.

Acceptation : vidéo source importée, découpage, assemblage, export, ouverture du fichier final.

Phase 10 — Repurposing et Platform Intelligence

découpage long-to-short ;

titres et descriptions ;

profils plateformes ;

checklist ;

packs.

Acceptation : package complet téléchargeable et cohérent avec le profil choisi.

Phase 11 — Engagement et expérimentation

questions ;

CTA ;

sondages ;

variantes ;

tests comparatifs.

Acceptation : chaque suggestion reliée au contenu ; aucune métrique A/B inventée.

Phase 12 — Performance Learning

saisie manuelle ;

comparaisons ;

rapports ;

apprentissages.

Acceptation : rapports basés uniquement sur données réelles saisies/importées.

Phase 13 — Integration Hub et Supabase MCP

catalogue fournisseur ;

statuts vérifiés ;

quotas et licences ;

connexion Supabase MCP par ChatGPT après autorisation ;

registre d'architecture.

Acceptation : chaque connecteur a un état exact, secrets exclus des tables.

Phase 14 — QA, sécurité et déploiement

tests unitaires ;

tests d'intégration ;

tests UI Playwright ;

tests sécurité ;

tests de fichiers ;

tests de sauvegarde ;

build Cloudflare ;

vérification des logs ;

documentation.

Acceptation : rapport QA, erreurs connues listées, aucune fonction principale présentée comme terminée si elle ne l'est pas.

---

38. Tests fonctionnels obligatoires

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

PARTIE VIII — PROMPT DE CONSTRUCTION POUR GOOGLE AI STUDIO BUILD

39. Prompt maître — à utiliser comme instruction de projet

Le texte suivant est le cahier des charges d'exécution. Il ne faut pas demander au builder de tout livrer en un seul prompt. Le prompt lui impose d'abord l'audit et la première phase.

---

MASTER BUILD PROMPT (ENGLISH FOR IMPLEMENTATION)

**PROJECT: NO LIMITS MEDIA NETWORK**

**PRODUCT: PROFESSIONAL AI CREATIVE & MULTIMEDIA PRODUCTION WORKSPACE**

Build a real, professional, full-stack application. This is a production software workspace, not a marketing landing page, not a game UI, not a sci-fi cockpit, not a mock dashboard, and not a collection of decorative cards.

Product purpose

The application helps one creator discover content opportunities, research topics, design concepts, write scripts, prepare storyboards, find or generate visual assets, produce/edit multimedia, adapt content to platforms, export publication-ready packages, publish manually, record results, and learn from actual performance.

Visual and UX requirements — critical

The previous visual direction was misunderstood as a game-like 3D interface. Do NOT create a game aesthetic.

Build a professional creative SaaS resembling a refined desktop production suite. Use a restrained dark graphite theme, clear typography, grid-based layout, precise spacing, dense but readable data views, practical tables, real forms, inspectors, media bins, timelines, file lists, filters, and modal workflows.

Use approximately 90% conventional professional 2D interface and at most 10% restrained depth/3D visualization where it adds real utility. 3D must never interfere with editing, reading, navigation, or data comparison.

Do NOT use floating planets, spaceships, fantasy environments, avatars, glowing spheres, full-screen particle effects, oversized neon cards, gamification, or decorative 3D objects.

Desktop shell

At 1440x900, implement:

fixed top bar: 60–64 px;

collapsible sidebar: 248 px expanded / 68 px compact;

central workspace;

collapsible contextual inspector: 300–320 px;

optional bottom task/status strip.

Top bar contains brand, breadcrumbs, global search, task status, notifications, help and profile.

Sidebar contains grouped navigation as specified in the full v3 specification.

Every page must have its own layout and appropriate controls. Never reuse one generic card grid for every module.

Design system

Use React, TypeScript and Vite. Use accessible semantic controls and reusable components. Default theme tokens:

background #111318;

primary surface #191D24;

secondary surface #202631;

divider #303846;

primary text #F1F4F8;

secondary text #A7B0BE;

cyan accent #48C7D9;

violet accent #9274E8.

Keep accent lighting subtle. Provide keyboard access, reduced motion, responsive layout, WebGL fallback and low-performance mode.

Infrastructure — do not change

Cloudflare Workers + Static Assets for web hosting and backend.

GitHub for source control.

Firebase Authentication + Firestore for application data; AI Studio owns this integration.

Supabase PostgreSQL for the technical/provider registry managed by ChatGPT through Supabase MCP after explicit connection and authorization.

Cloudflare R2 for media binaries if configured.

Local Windows worker for CPU-heavy FFmpeg and Faster-Whisper processing.

Do not use Netlify.

Do not add Cloudflare D1 as a third main database.

Do not duplicate the same business records across Firebase and Supabase.

First release behavior

Publishing is manual only. Do not add social publishing APIs yet. Build a complete publication pack with downloadable files, title, description, hashtags, keywords, CTA, engagement question, thumbnail, subtitle file, platform profile and license information.

Routes and modules

Implement the detailed information architecture from the full specification:

Dashboard; Projects; Trend Radar; Search Intelligence; Content Gaps; Viral Opportunity Generator; Hook Laboratory; Script Studio; Content Multiverse; Visual Studio; Storyboard; Video Studio; Audio Studio; Repurposing; Platform Intelligence; Engagement Lab; Creative Experiments; Performance; Content Universe; Campaign Factory; Media Library; Export Center; Integration Hub; Settings.

Functional requirements

For every module implement its actual forms, controls, loading states, empty states, errors, saving, history and outputs. Do not use fake metrics or placeholder success messages. If a provider is not configured, display an explicit configuration status rather than pretending generation works.

Persist application data in Firebase. Use strict Firestore security rules. Use Supabase only for the integration/provider/technical registry described in the v3 specification. Never store secrets in either database. Secrets belong in Cloudflare Worker Secrets.

AI and provider integration

Build a provider-adapter layer. Providers may include Gemini, Groq, Cloudflare Workers AI, Ollama, Tavily, Exa, Firecrawl, GDELT, Openverse, Wikimedia, Whisper/Faster-Whisper, Piper/Kokoro and others only after current availability, pricing, geographic access, quotas and commercial terms are checked.

Provider status values: AVAILABLE, CONDITIONAL, UNAVAILABLE, NOT TESTED. Record last verification. Never assume free access is unlimited.

Media processing

Do not run long video renders inside normal Worker requests. Create a job protocol for a local Windows worker running FFmpeg/Faster-Whisper. Use queued/running/completed/failed/cancelled states. Restrict local worker permissions; do not expose arbitrary shell execution or the local filesystem.

Development process — strict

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

Phase 1 acceptance criteria

No game-like aesthetic.

Professional desktop application layout.

Functional grouped navigation.

Each route has an appropriate unique page structure.

Responsive behavior.

Keyboard and accessibility basics.

Low-performance mode.

Real empty/loading/error states.

No fake metrics.

Cloudflare build configuration is valid.

Firebase and Supabase responsibilities are documented and not mixed.

Build passes.

If any requirement cannot be implemented in the current environment, state the exact limitation and do not fake the result.

---

PART IX — PREMIÈRE COMMANDE À ENVOYER AU BUILDER

40. Instruction immédiate — Phase 0 et Phase 1 uniquement

Après avoir ajouté ce document au contexte du projet Google AI Studio Build, envoyer uniquement cette commande d'exécution :

> Read the complete NO LIMITS MEDIA NETWORK Master Product & Interface Specification v3.0. Do not start implementing all modules. First inspect the existing project and report the framework, files, dependencies, current build status and any existing functionality that must be preserved. Then implement Phase 0 and Phase 1 only: the Cloudflare-compatible project foundation, the professional desktop application shell, exact grouped navigation, unique route layouts, design tokens, forms/tables/inspectors/status components, responsive behavior and low-performance mode. Follow the explicit anti-game visual rules. Use only restrained 3D where it serves a defined information purpose. Build and test the project. Do not continue to Firebase, AI provider integrations or content engines until the owner reviews the first phase. Report changed files, installed dependencies, routes, test results, screenshots/preview and remaining limitations.

---

41. Critères de refus d'une livraison

La phase doit être considérée comme REFUSÉE si :

le résultat ressemble à un jeu ;

la page principale est une landing page au lieu d'un workspace ;

les menus ne fonctionnent pas ;

toutes les pages ont la même grille de cartes ;

les boutons sont décoratifs ;

les données sont inventées ;

les erreurs ne sont pas gérées ;

les données ne sont pas sauvegardées ;

les secrets se trouvent dans le frontend ;

Firebase et Supabase reçoivent des copies non justifiées des mêmes données ;

le projet ne compile pas ;

aucune preuve du fonctionnement n'est fournie.

**La qualité visuelle doit servir l'usage. La qualité fonctionnelle doit primer sur les effets visuels. Le résultat final doit être reconnu comme un véritable logiciel professionnel de création et de production multimédia.**

---

42. Résumé de l'architecture verrouillée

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

ANNEXE 03 — Master Build Spec V2

NO LIMITS MEDIA NETWORK — MASTER BUILD SPECIFICATION v2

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

PART I — PRODUCT MISSION AND NON-NEGOTIABLE PRINCIPLES

1. Product mission

Build **NO LIMITS MEDIA NETWORK**, a professional AI-powered research, ideation, content design, multimedia production, editing, platform adaptation, export, and performance-learning application.

The first release is for one creator's personal workflow. The architecture must allow a future multi-user commercial product without requiring a complete rewrite.

The platform must take a subject, rough idea, text, document, image, audio file, or video and help the creator move through a complete workflow:

**Research → Opportunity discovery → Concept → Hook → Script → Storyboard → Image/audio/video production → Editing → Quality control → Platform adaptation → Publication pack → Manual publication → Performance entry → Learning.**

The application is not a social network, not a simple scheduler, not a landing-page template, and not a chatbot surrounded by decorative cards. It is a real production workspace with functional tools, saved projects, persistent data, file handling, background jobs, error reporting, and verifiable outputs.

2. Non-negotiable requirements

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

PART II — TWO DATABASES, TWO CLEAR RESPONSIBILITIES

3. Important architecture decision

The project intentionally uses **two distinct databases**:

**Firebase / Cloud Firestore:** the application runtime database, integrated by Google AI Studio Build.

**Supabase / PostgreSQL:** the assistant-managed operations and engineering database, managed with ChatGPT through the official Supabase MCP after the user connects and authorizes it.

These databases must not become two competing copies of the same application data. Each entity has one authoritative owner.

3.1 Firebase — application data plane (AI Studio's responsibility)

Use Firebase Authentication and Cloud Firestore for the application users and their day-to-day work.

Firebase owns:

User identity and authentication state.

Creator profile and personal preferences.

Projects and project membership (initially single-owner, future-ready).

Content briefs and ideas.

Research-result snapshots selected by the user.

Trend watchlists saved by the user.

Hook variants and selected hooks.

Scripts and script versions.

Storyboards and scenes.

Content variants and platform-specific drafts.

Media metadata and asset references (not necessarily the binary media files).

Video-render job metadata and status.

Publication packs.

Manually entered publication dates and performance figures.

User settings, interface preferences, and recent activity.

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

3.2 Supabase — assistant-managed control/operations plane (ChatGPT's responsibility)

Use Supabase PostgreSQL for structured technical and operational information that ChatGPT will help maintain through the official Supabase MCP after the user explicitly connects that MCP to ChatGPT.

Supabase owns:

API and MCP provider registry.

Provider categories, capabilities, authentication type, documentation links, quotas, geographic availability, current free-tier status, commercial-use conditions, attribution conditions, and last-checked timestamp.

Integration verification history and test evidence.

Architecture decisions and technical change records.

Database migration ledger / schema documentation where appropriate.

AI-agent definitions, tool permissions, and workflow templates.

System-wide prompt/version registry.

Provider usage observations and quota-check history (not secret credentials).

Non-personal research-source catalog and source metadata.

Technical task records and release/acceptance evidence.

Do not store API secrets, Firebase private credentials, service-role keys, OAuth client secrets, or user passwords in Supabase tables managed through MCP. Secrets belong in Cloudflare Worker Secrets or the relevant provider's secure secret manager.

ChatGPT may read or modify Supabase only after the user connects and authorizes the official Supabase MCP in the ChatGPT environment. **Do not assume that this MCP is already connected in the current session.** If it is not connected, provide the exact connection instructions and stop before claiming that a database operation was performed.

When connecting Supabase MCP:

Scope access to the single intended Supabase project (`project_ref`).

Start in read-only mode for inspection and schema review.

Use a development branch/project for schema changes.

Require explicit user approval for destructive SQL, drops, truncations, production changes, or migrations that may alter existing data.

Never expose access tokens or database credentials in chat output.

Use the official server: `https://mcp.supabase.com/mcp` with project scoping as supported by the current Supabase setup flow.

3.3 Data ownership and no-duplication rules

Firebase is authoritative for user-facing application records listed in 3.1.

Supabase is authoritative for technical/provider/control-plane records listed in 3.2.

Do not dual-write the same entity to both databases.

Do not synchronize entire Firebase collections into Supabase or vice versa.

If a future reporting feature needs a copy, create a one-way, documented projection containing only the minimum required fields, with source ID, timestamp, and deletion/update policy.

Every cross-system operation must have a clear owner, data contract, retry behavior, and audit trail.

Do not use Cloudflare D1 as a third primary application database. D1 may be considered only for a clearly justified cache/index or future isolated service, never as an accidental duplicate of Firestore or Supabase.

---

PART III — HOSTING AND INFRASTRUCTURE

4. Cloudflare replaces Netlify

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

4.1 Cloudflare services

Core first-release services:

Workers + Static Assets: web application and API endpoints.

Worker Secrets: provider credentials and private configuration.

R2: images, audio, video, thumbnails, and final exports.

Queues or Workflows: long-running/asynchronous jobs and retries, only where needed.

Turnstile: optional abuse protection for public forms.

AI Gateway: optional provider request observability and routing.

Optional later services, after checking current free limits and actual need:

Workers AI.

Vectorize.

Workers KV.

Durable Objects.

Browser Rendering.

Analytics Engine.

Cloudflare Images or Stream (do not make paid services a requirement for the zero-budget MVP).

Do not add D1 as a third primary database. Do not assume every Cloudflare product is free; record current plan limits and pricing in the Integration Hub before enabling it.

4.2 Local multimedia worker

Long video renders, CPU-heavy conversions, and local Whisper transcription should run in a separate local worker on the user's Windows PC where practical. Use a job protocol with status reporting, retry, cancel, and clear error messages.

The user's machine is Windows, 16 GB RAM, integrated graphics. Optimize for CPU operation and modest resolutions. Do not assume a discrete GPU. Avoid loading several large AI models simultaneously. Use chunking, job queues, low-memory settings, and explicit disk-space checks.

The local worker must not expose arbitrary local filesystem access to the public Internet. It may poll a securely authenticated job queue or use a narrowly scoped outbound connection. Do not make Tailscale Funnel a permanent public application dependency.

4.3 GitHub and deployment

Use GitHub for version control and Cloudflare Workers Builds for deployment.

Keep `.env`, private keys, tokens, Firebase service-account files, Supabase service keys, and generated private data out of Git.

Provide `.env.example` containing names and safe placeholders only.

Use separate development and production environments.

Add build/test commands and a deployment README.

Never run production migrations automatically without a migration review and backup plan.

---

PART IV — API, MCP, AND FREE-FIRST INTEGRATIONS

5. Integration policy

Maintain an Integration Hub in the application and a corresponding technical/provider registry in Supabase.

Every provider record must contain:

Provider name and category.

API / MCP / local-tool type.

Official documentation URL.

Sign-up or access URL.

Authentication method.

Whether a new key can currently be obtained.

Whether access is available from Cameroon (verified, uncertain, or unavailable).

Free allowance and quota, with verification date.

Payment-card requirement, if any.

Commercial-use conditions.

Attribution / licensing conditions.

Rate limits.

Data/privacy notes.

Status: `AVAILABLE`, `CONDITIONAL`, `UNAVAILABLE`, or `NOT_TESTED`.

Last checked date and evidence.

Fallback provider.

Never label a provider `AVAILABLE` merely because its GitHub repository exists. A provider is available only after checking current registration/key issuance, geographic access, authentication, quota, and terms.

5.1 Initial providers to evaluate (not all automatically enabled)

**LLM / reasoning:**

Gemini API (retain in the architecture; verify account eligibility and current free quota before activation).

Groq API (conditional on current free-tier eligibility and limits).

Cloudflare Workers AI (Cloudflare quota/plan limited).

Ollama (local, subject to PC resource limits).

llama.cpp (local, subject to model license and performance).

Hugging Face Inference (conditional; do not assume meaningful free inference quota).

**Web research and search:**

Tavily (limited free tier, key required).

Exa MCP (free/limited access as currently published; verify current terms).

Firecrawl MCP (only the operations available in current free/unauthenticated mode; verify current terms).

GDELT (public research API; obey rate limits and source terms).

Brave Search API (check current free offer and key requirements).

Wikipedia / Wikimedia APIs (public access; follow rate limits and attribution).

**Images and licensed media search:**

Openverse API.

Wikimedia Commons API.

Pixabay API (only if a new API key can currently be issued; otherwise mark `UNAVAILABLE` for new sign-ups).

NASA API (for suitable public-domain/appropriately licensed material; verify item-level rights).

Pexels (do not mark available until new-key issuance is confirmed; availability has previously been suspended).

**Audio / speech:**

Faster-Whisper (local).

Whisper-compatible providers only if free quota is verified.

Piper TTS / Kokoro TTS (local; check model and voice licenses).

LibreTranslate / Argos Translate (self-hosted; honor their licenses and language coverage).

Audacity (desktop audio editing).

**Video / image processing:**

FFmpeg.

OpenCV.

ImageMagick.

Remotion (check license and team/business limits before any commercial distribution).

Blender.

ComfyUI (local; model license and PC performance must be checked).

**Social/platform research APIs (read-only research first; no automatic publishing in V1):**

YouTube Data API and YouTube Analytics API for authorized own-channel analytics.

Bluesky AT Protocol for permitted public data and account-authorized operations.

Mastodon API for public and authorized data.

Reddit API only under current developer terms and data-retention/deletion requirements.

Twitch Helix API where authorized.

TikTok APIs only after approval, scopes, and use-case eligibility are verified.

Meta APIs only for supported account types and approved permissions.

**Analytics / monitoring:**

Firebase Analytics where appropriate.

Cloudflare analytics facilities within their current plan limits.

Matomo / Umami self-hosted options, if the local/hosting resources allow.

5.2 MCP development tools (for the coding assistant, not automatically for the deployed app)

Evaluate and configure only when needed:

Official Supabase MCP — ChatGPT's authorized access to the Supabase operations database.

GitHub MCP — repository and issue workflows.

Filesystem MCP — restricted to the NO LIMITS project directory.

Playwright MCP — UI and browser testing.

Docker MCP Toolkit / relevant Docker MCP servers — local container administration.

Exa MCP — research.

Firecrawl MCP — extraction/research.

Cloudflare MCP — Cloudflare account resources, with least privilege.

Context7 MCP — current library/framework documentation.

Postiz MCP — future, optional; not required while publishing is manual.

n8n MCP — future, optional; check license and hosting requirements before use.

Video-editing MCP servers — evaluate code, license, dependencies, and actual render behavior before installation.

Important: MCP tools connected to ChatGPT or Kilo do not automatically become tools inside NO LIMITS MEDIA NETWORK. A deployed app needs its own backend API integration or a deliberately implemented MCP client/runtime. Do not expose a broad MCP server directly to anonymous website users.

---

PART V — PRODUCT DESIGN AND USER EXPERIENCE

6. Visual identity and 3D design direction

The application must look and behave like a high-end professional creative workstation, not a conventional marketing website.

Visual direction:

Deep graphite / obsidian background.

Restrained cyan and violet accent lighting.

Subtle metallic and smoked-glass surfaces.

Layered depth and precise grid alignment.

Strong typography and readable data density.

Controlled motion and polished micro-interactions.

Real 3D elements where they improve understanding, not decorative 3D everywhere.

Suggested front-end stack:

React + TypeScript + Vite.

Three.js + React Three Fiber for selected 3D views.

Framer Motion for UI motion.

A consistent component library and design-token system.

Accessible HTML controls and keyboard navigation.

The user's PC has integrated graphics. Therefore:

Provide a performance mode that reduces or disables real-time 3D.

Lazy-load 3D scenes.

Avoid unnecessary post-processing and high-poly models.

Use static fallbacks when WebGL is unavailable.

Respect reduced-motion preferences.

Keep editing interfaces fast and predictable.

7. Application shell

Use four persistent interface regions:

1. **Top bar:** brand, global search, command palette, task status, notifications, project switcher, profile/settings.

2. **Left sidebar:** collapsible, grouped navigation with icons and labels.

3. **Main workspace:** the active module, its toolbar, content area, and contextual actions.

4. **Right inspector:** properties, AI suggestions, metadata, source/licensing information, and settings for the selected item. It must be collapsible.

Add a bottom status/task area where appropriate: provider status, local worker connection, storage usage, render jobs, and background tasks. Do not display invented “online” statuses; use real health checks.

8. Main navigation and all required pages

Each entry below must have a real route, page title, page description, working controls, loading state, empty state, error state, and permission-aware actions.

COMMAND CENTER

Dashboard

Activity

AI Agents

Task Queue

DISCOVERY INTELLIGENCE

Trend Radar

Search Intelligence

Content Gaps

Competitor Research

Regional Trends

Global Trends

Trend Watchlist

VIRAL LAB

Viral Opportunities

Viral Scoring

Hook Laboratory

Angle Generator

Concept Comparison

SCRIPT STUDIO

Script Generator

Story Architect

Script Editor

Retention Map

Dialogue Builder

Script Versions

Script Library

CONTENT FACTORY

Content Multiverse

Content Universe

Campaign Factory

VISUAL STUDIO

AI Image Studio

Image Search

Visual Director

Storyboard

Image Editor

Image Variations

Style Library

VIDEO STUDIO

Video Generator

Automatic Editor

Timeline Editor

Clip Finder

Transitions

Effects

Subtitle Editor

Export Settings

AUDIO STUDIO

Text-to-Speech

Voiceover Studio

Speech-to-Text

Audio Cleanup

Sound Design

Music Library

Audio Editor

CONTENT REPURPOSING

Long-to-Shorts

Podcast Repurposing

Article-to-Video

Document-to-Content

Quote Extractor

Carousel Generator

Video-to-Article

PLATFORM INTELLIGENCE

Platform Profiles

Format Optimizer

Title Generator

Description Generator

Hashtag Research

Keyword Research

Metadata Generator

ENGAGEMENT LAB

Question Generator

Poll Generator

CTA Generator

Comment Intelligence

Community Discussion Ideas

CREATIVE EXPERIMENTS

Hook A/B Comparison

Thumbnail Comparison

Script Variations

Format Experiments

Experiment History

PERFORMANCE INTELLIGENCE

Analytics Overview

Retention Analysis

Engagement Analysis

Topic Performance

Hook Performance

Content Learning

Manual Metrics Entry

LIBRARY

Projects

Ideas

Scripts

Storyboards

Images

Videos

Audio

Publication Packs

Licenses and Attributions

INTEGRATION HUB

AI Providers

Search Providers

Image Providers

Video Providers

Audio Providers

Social APIs

Analytics APIs

MCP Registry

Local Tools

API Usage and Quotas

SYSTEM

Creator Profile

General Settings

AI Preferences

Database Status

Storage

Security

Activity Logs

About / Version

---

PART VI — MODULE-BY-MODULE FUNCTIONAL SPECIFICATION

9. Command Center / Dashboard

Display:

Current projects.

Ideas saved.

Scripts completed.

Storyboards in progress.

Videos rendered.

Publication packs ready.

Manual publication records.

Recent performance entries.

Active provider health checks.

Local worker status.

Running/queued/failed jobs.

Add a 3D “Creative Production Map” showing the actual workflow stages:

`Discovery → Idea → Script → Storyboard → Assets → Edit → Quality Check → Export → Manual Publish → Performance`.

Each node must navigate to the relevant project/module. Do not use fake numeric counts; load real Firebase data or show a helpful empty state.

10. Trend Radar Intelligence

Inputs:

Topic/keyword.

Industry/category.

Country/region.

Language.

Target platform.

Time window.

Audience.

Research depth.

Categories:

Technology.

Music.

Entertainment.

Gaming.

Education.

Science.

Business.

Sport.

Lifestyle.

Fashion.

Culture.

News/current affairs.

Health/wellness (informational only; use reputable sources and avoid medical claims).

Results must display:

Topic/title.

Source URL and source publisher.

Publication/observation date.

Exact query used.

Geographic/language relevance.

Evidence of interest (if available).

Competition estimate with methodology.

Content-gap hypothesis.

Platform fit hypothesis.

Confidence level and explanation.

Last checked timestamp.

Actions:

Save to watchlist.

Compare topics.

Open source.

Generate idea.

Generate campaign brief.

Export research report.

A trend must never be described as emerging or growing without dated evidence. Clearly separate observed data from AI interpretation.

11. Viral Opportunity Engine

This is a core module.

Input form:

Subject or rough idea.

Objective (discovery, education, entertainment, discussion, awareness, portfolio, product information).

Audience.

Country/region.

Language.

Platform.

Content type (short video, long video, image, carousel, article, podcast, audio, live concept).

Tone (documentary, humorous, serious, emotional, curious, explanatory, experimental, etc.).

Desired duration or length.

Creativity level.

Source requirements / evidence requirement.

Available production resources.

Output several meaningfully different concepts, each with:

Working title.

Core idea.

Unique angle.

Intended audience.

Audience problem/interest.

Hook options.

Narrative mechanism.

Emotional or informational value.

Reason to watch/share/comment (not manipulative).

Novelty assessment.

Search/demand evidence when available.

Saturation/competition estimate.

Platform fit.

Production complexity.

Required assets.

Factual claims to verify.

Source list.

Estimated production time range.

Transparent score breakdown.

Scoring dimensions (configurable, not a guaranteed viral probability):

Audience relevance.

Evidence of interest/demand.

Novelty / differentiation.

Hook clarity and curiosity.

Narrative potential.

Shareability rationale.

Platform suitability.

Production feasibility.

Display score methodology and confidence. Do not simply label an idea “viral”.

Actions:

Generate alternative concepts.

Improve concept.

Compare selected concepts.

Save to project.

Build script.

Build campaign.

Create content multiverse.

12. Hook Laboratory

Generate categories:

Curiosity.

Mystery.

Storytelling.

Educational.

Demonstration.

Question.

Surprise.

Comparison.

Discovery.

Emotional.

Contrarian (with factual fairness; do not fabricate claims).

Hook analysis:

Clarity.

Specificity.

Curiosity.

Credibility.

Relevance to the final content.

Originality.

Audience fit.

Support side-by-side comparison, editing, versioning, and selection. Do not claim A/B test results until real audience tests have occurred.

13. Script Studio

Inputs:

Idea/concept.

Audience.

Platform.

Target duration.

Language.

Narrative style.

Tone.

Required facts and sources.

Desired number of scenes.

CTA preference.

Script structure options:

Hook.

Context.

Central question/problem.

Development.

Evidence/example.

Turning point/revelation.

Payoff/conclusion.

CTA.

Include:

Rich text editor.

Scene-by-scene script view.

Voiceover/dialogue distinction.

Estimated speaking time based on configurable speaking rate.

Source/reference panel.

Inline AI improvement suggestions.

Version history and comparison.

Autosave and manual save.

Export as TXT, Markdown, PDF (if implemented), and production brief.

Retention Map is a narrative quality estimate, not measured audience retention. It must identify slow sections, repetition, unclear transitions, missing context, weak payoff, and unsupported claims.

14. Content Multiverse

One source idea can branch into independent creative treatments:

Documentary.

Storytelling.

Educational explainer.

Animation concept.

Short vertical video.

Long-form video.

Carousel.

Podcast.

Article.

Interview outline.

Visual essay.

Use a graph visualization that links derivatives to the original idea. Allow the user to branch, compare, merge notes, and preserve attribution/source lineage.

15. AI Visual Studio / Visual Director

Provide:

Prompt-to-image interface through configured providers.

Image search across licensed/public collections.

Style presets.

Aspect-ratio selection.

Composition, camera framing, perspective, lighting, palette, atmosphere, and subject controls.

Multiple variants when provider quotas allow.

Edit/variation workflows if supported by the provider.

Asset metadata and source/licence tracking.

Do not present a search result as AI-generated. Label each asset as `Generated`, `Found`, `User uploaded`, or `Edited`.

Visual Director converts a script into a scene plan. Each scene contains:

Scene ID and number.

Narrative purpose.

Description.

Shot type.

Camera movement suggestion.

Composition.

Lighting.

Palette.

Characters/objects.

Background.

Image prompt.

Video prompt (only if a video model is configured).

Audio/sound requirements.

Duration estimate.

Continuity notes.

16. Storyboard Studio

Views:

Storyboard grid.

Scene list.

Timeline.

Scene details inspector.

Actions:

Add/remove/duplicate scene.

Reorder scene.

Replace visual.

Edit script/voiceover.

Adjust scene duration.

Add transition note.

Regenerate prompt.

Preview sequence.

All edits must save to Firebase and keep a revision history.

17. Video Production Studio

Build a real editing workflow, not a static mock-up.

Editor layout:

Media bin.

Video preview.

Properties inspector.

Multi-track timeline.

Video/audio/text/effects tracks.

Export panel.

Features, implemented progressively:

Import media.

Trim and split.

Arrange clips.

Crop and resize.

Set aspect ratio.

Add images and B-roll.

Add title/text overlays.

Add and adjust subtitles.

Add audio and control volume.

Synchronize audio.

Add supported transitions.

Set playback speed.

Preview a low-resolution proxy.

Export final file.

Use FFmpeg in a separate local processing worker or another persistent rendering service. Do not run long renders in a normal Cloudflare Worker request. Represent renders as jobs with states: `queued`, `running`, `completed`, `failed`, `cancelled`. Support retries, progress updates where measurable, logs without secrets, output validation, and disk-space checks.

The user's PC is CPU-first with integrated graphics and 16 GB RAM. Default to low/medium proxy settings, moderate output resolutions, chunking, and conservative parallelism.

18. Audio Studio

Features:

Speech-to-text transcription.

Language detection.

Timestamped segments.

Subtitle generation.

Text-to-speech using configured local or API providers.

Voiceover recording/import.

Audio cleanup and normalization.

Noise reduction where supported.

Music/SFX library with licence metadata.

Timeline synchronization.

Never clone or imitate a real person's voice without authorization. Record the model/voice used and its usage terms.

19. Content Repurposing

Input types:

Long video.

Audio/podcast.

Article/URL.

PDF/document.

Image.

Presentation.

Transform into:

Short clip candidates.

Quote cards.

Carousel outline.

Educational post.

Article.

Script.

Podcast notes.

Short-form story.

Clip Finder must show exact timestamps and why each candidate segment was selected. The user must preview and approve cuts. Do not claim a segment will go viral.

20. Platform Format Intelligence

Create versioned platform profiles for TikTok, YouTube, Instagram, Facebook, X, Threads, Reddit, Pinterest, Twitch, Discord, Telegram, Mastodon, Bluesky, and LinkedIn.

Each profile can contain:

Supported aspect ratios.

Resolution recommendations/limits.

Supported file types/codecs.

Duration limits/recommendations.

File-size limits.

Title/description limits.

Hashtag/caption guidance.

Thumbnail requirements.

Content policy notes.

Last-verified date and official documentation source.

Never hard-code changing platform limits without recording the source and date. If not verified, mark the value `Needs verification`.

For each selected platform, generate a distinct publication pack:

Video/image export profile.

Title.

Description/caption.

Hashtags (only relevant, not excessive).

Keywords.

CTA.

Engagement question.

First-comment suggestion if useful.

Thumbnail.

Alt text where useful.

Recommended date/time suggestion (label as suggestion, not guarantee).

21. Engagement Lab

Generate content-specific:

Open questions.

Experience questions.

Opinion prompts.

Comparison questions.

Poll options.

Quiz questions.

Constructive discussion prompts.

CTA variants.

Comment-reply drafts.

Questions must match the content and invite genuine participation. Do not generate spam, deceptive engagement bait, or repetitive engagement farming.

22. Creative Experiments

Create experiments with:

Hypothesis.

Variants.

Target platform.

Intended audience.

Primary metric.

Secondary metrics.

Start/end date.

Sample notes.

Outcome.

Confidence/limitations.

Allow comparison of hooks, thumbnails, scripts, formats, and narrative structures. Pre-publication scores are predictions; post-publication results must come from actual entered or authorized metrics.

23. Performance Intelligence

First release uses manual entry. Record:

Platform.

Content ID/link.

Publication date/time.

Views/reach/impressions, clearly distinguished.

Likes/reactions.

Comments.

Shares.

Saves.

Watch time / average view duration.

Retention metrics where available.

Profile visits/clicks/follows where available.

Optional campaign conversion fields.

Analytics pages:

Content overview.

Best-performing content.

Lowest-performing content.

Hook comparisons.

Topic comparisons.

Format comparisons.

Audience response.

Historical trends.

Every chart must show its data range, source, and whether values are manually entered or API-obtained. Never invent missing metrics.

24. Content Universe

Create a visual graph of relationships between:

Projects.

Briefs.

Research sources.

Trends.

Ideas.

Scripts.

Storyboards.

Assets.

Videos.

Publication packs.

Performance records.

The graph must be navigable and useful, with search/filter and a non-3D list fallback.

25. Campaign Factory

Create an end-to-end campaign workspace.

A campaign contains:

Objective.

Brief.

Target audience.

Region/language.

Key message.

Research sources.

Concepts.

Scripts.

Storyboards.

Assets.

Platform variants.

Publication packs.

Manual publication log.

Performance records.

Views:

Kanban.

Calendar.

List.

Campaign map.

Suggested workflow:

`Idea → Research → Concept → Approved → Script → Storyboard → Production → Quality Review → Ready to Export → Manually Published → Analyzed`.

User approval is required before any irreversible or external action.

26. Export Center / Manual publishing

The first release does not publish automatically and does not require social-account OAuth.

Each publication pack should include:

Final video/image.

Thumbnail.

Title.

Description/caption.

Hashtags.

Keywords.

Question/CTA.

Platform format settings.

Source/licence details.

Manual posting checklist.

Allow individual downloads and ZIP export. Record a manual publication date/link after the user publishes. Do not claim that publication occurred until the user records it or an authorized source confirms it.

---

PART VII — AI ORCHESTRATION

27. NO LIMITS AI ORCHESTRATOR

Create an orchestration layer that routes work to specialized agents. Initially implement simple, inspectable workflows rather than uncontrolled autonomous chains.

Agents:

Research Agent.

Trend Agent.

Opportunity Agent.

Viral Analysis Agent.

Hook Agent.

Script Agent.

Storytelling Agent.

Visual Director Agent.

Image Agent.

Video Planning Agent.

Audio Agent.

Subtitle Agent.

Localization Agent.

Engagement Agent.

Platform Adaptation Agent.

Quality Control Agent.

Campaign Agent.

Performance Agent.

Optimization Agent.

Each agent must define:

Purpose.

Input schema.

Output schema.

Allowed providers/tools.

Tool permissions.

Timeout and retry policy.

Cost/quota budget.

Error behavior.

Human approval checkpoints.

Use structured JSON outputs with schema validation. If a model returns malformed data, retry with bounded attempts and then present a useful error. Record provider/model name and time, but do not log secrets or unnecessary personal data.

28. Provider routing and fallback

Create provider adapters rather than coding provider-specific logic directly into UI components.

Each task chooses a compatible provider based on:

Task capability.

Current availability.

Free quota remaining (when known).

Latency and output quality observations.

User preference.

Commercial-use terms.

Data/privacy requirements.

If a provider is unavailable, show alternatives. Never silently send private content to a different provider without the user's configured privacy preference.

Gemini must remain in the planned provider catalogue. Verify current account eligibility and quota before activation. Do not remove Gemini simply because an earlier availability/age assumption was incorrect.

---

PART VIII — SECURITY, PRIVACY, AND GOVERNANCE

29. Authentication and access

Use Firebase Authentication as the single app-user authentication system for V1.

Use Firestore Security Rules with default-deny access.

Validate ownership on every read/write.

Protect Cloudflare Worker endpoints with verified Firebase ID tokens or an equivalent server-verified session.

Do not trust user IDs supplied only in request bodies.

Use rate limiting for expensive AI operations and upload endpoints.

Restrict file type, size, and content as appropriate.

Use signed or short-lived R2 upload/download URLs where required.

30. Secrets

Store private values only in Cloudflare Worker Secrets or the provider's recommended secure store:

Gemini API key.

Tavily/Exa/other provider keys.

Firebase server credentials only if truly required; prefer Firebase client config plus Firestore Rules for ordinary client operations.

Supabase server credentials only if a future Worker endpoint genuinely needs Supabase.

Other OAuth/API secrets if approved in a future version.

Never place service-role keys in frontend variables, GitHub, Firestore, public documents, or browser storage.

31. Supabase MCP safety

When ChatGPT is connected to Supabase MCP:

Begin with read-only inspection.

Use only the designated Supabase project.

Never infer a project reference or database from old unrelated projects.

Confirm the active project and environment before changes.

No deletions, production changes, destructive SQL, or secret modifications without explicit authorization.

Verify each operation and retain non-secret evidence.

32. Content, rights, and trust

Preserve source URLs and asset attribution.

Track licenses and restrictions.

Do not reuse copyrighted content without permission or a valid legal basis.

Do not imply that AI-generated material is documentary evidence.

Clearly mark fictional/simulated material.

Verify factual claims before export when the user requests factual content.

Provide content moderation and safety checks appropriate to the subject and platform.

---

PART IX — DEVELOPMENT PHASES AND ACCEPTANCE TESTS

33. Build in phases (mandatory)

Do not ask the builder to complete the entire platform in one unverified generation pass.

Phase 0 — Inspect and plan

Inspect the existing repository and package versions.

Identify whether it is Vite/React or another framework.

Document current files and existing work.

Confirm Firebase project/integration state.

Do not overwrite existing Firebase configuration.

Produce architecture plan and route map.

Identify incompatible dependencies before installing anything.

Acceptance: build plan and file inventory exist; no existing user data or config has been deleted.

Phase 1 — Application shell and 3D design system

React/TypeScript base.

Cloudflare Workers/Vite integration.

Main layout, sidebar, topbar, inspector, task tray.

Design tokens, typography, icon system.

3D primitives for Dashboard/Trend Radar/Content Universe.

Responsive layout and reduced-motion mode.

All routes registered with functional page skeletons and explicit “not implemented yet” labels where applicable.

Acceptance: app builds; navigation works; no decorative button falsely claims completion; WebGL fallback works.

Phase 2 — Firebase setup and persistence

Confirm AI Studio has connected the intended Firebase project.

Configure Firebase Auth and Firestore.

Implement Firestore collections for projects, ideas, scripts, assets metadata, and publication packs only as needed.

Add strict Security Rules and test owner isolation.

Add data validation, timestamps, and schema versioning.

Acceptance: sign-in works; create/read/update/delete of a test project works under ownership rules; a different user cannot access it; no public test rules.

Phase 3 — Supabase operations database

Do not create or modify Supabase unless the user connects Supabase MCP and confirms the intended project.

Inspect the project read-only first.

Create the provider/integration registry schema in a development branch or approved non-production environment.

Add migrations, indexes, and RLS where applicable.

Do not copy Firebase user data into Supabase.

Acceptance: schema documented; MCP access scoped; no secrets stored; destructive operations absent.

Phase 4 — Integration Hub

Build provider catalogue UI.

Add statuses and verification evidence.

Add provider test actions only for configured services.

Add quotas, pricing, license, and region fields.

Seed only verified public metadata; mark unknown values `NOT_TESTED`.

Acceptance: user can see which integrations are truly available, conditional, unavailable, or not tested.

Phase 5 — Trend Radar

Search provider adapters.

Query forms and filters.

Source citations and date metadata.

Save and compare findings.

Content-gap hypotheses.

Acceptance: results show real sources and clear timestamps; empty/unavailable sources are handled honestly.

Phase 6 — Viral Opportunity and Hook Laboratory

Idea input.

Concept generation.

Scoring methodology.

Hook variants.

Comparisons and saving.

Acceptance: generated ideas are distinct; scores have visible methodology; no “guaranteed viral” claims.

Phase 7 — Script Studio and Content Multiverse

Script editor and versions.

Story architecture.

Retention quality estimate.

Branching content concepts.

Acceptance: save/reopen/edit/version/compare works with persistent Firebase data.

Phase 8 — Visual Studio and Storyboard

Image provider adapters.

Openverse/Wikimedia search where accessible.

License attribution capture.

Scene/storyboard CRUD.

Acceptance: images are labelled by origin; attribution persists; scene reordering works.

Phase 9 — Audio and local worker

Local worker protocol.

Faster-Whisper installation/health check.

FFmpeg health check.

Audio transcription and subtitle generation.

Job status and error handling.

Acceptance: a small test audio file transcribes; a test job reports correct status; worker access is not publicly exposed.

Phase 10 — Video editing and rendering

Media import.

Timeline state model.

Preview proxies.

FFmpeg render pipeline.

Export profiles.

Retry/cancel/logging.

Acceptance: one short sample project exports a real playable video; file integrity and audio sync verified.

Phase 11 — Repurposing and platform adaptation

Long-to-short candidate segments.

Captions/descriptions/hashtags.

Per-platform profiles with source/date.

Manual publishing packs.

Acceptance: downloads work; each pack contains its actual files and metadata; no auto-publishing.

Phase 12 — Engagement, experiments, performance

Questions, polls, CTA generator.

Experiment records.

Manual metrics entry.

Performance comparisons.

Acceptance: analytics distinguish entered metrics from fetched metrics; no fake data.

Phase 13 — Campaign Factory, Content Universe, AI orchestration

Campaign workflows.

Graph of related creative items.

Agent orchestration with structured contracts.

Human approval controls.

Acceptance: an example campaign can move from brief through script, assets, export pack and manual performance entry.

Phase 14 — Cloudflare deployment and security review

Configure Cloudflare Workers + Static Assets.

Configure Worker secrets.

Configure R2 and queues only if used.

Deploy via Cloudflare Workers Builds/GitHub.

Test production auth, Firestore rules, upload/download security, Worker rate limits, and error logs.

Acceptance: production URL works; authenticated data is private; no secrets in client bundle; build and tests pass.

34. Definition of done for every module

A module is not complete until:

Its route and navigation work.

Inputs validate.

Loading, empty, success, and error states exist.

Data saves and reloads correctly.

API errors are handled.

The user can cancel or retry long operations where appropriate.

No sample/demo data is presented as live data.

Core behavior has automated tests or a recorded manual test.

Documentation says what is supported and what is not.

35. Required final report after each phase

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

PART X — FIRST PROMPT TO GIVE GOOGLE AI STUDIO BUILD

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

PART XI — CURRENT DECISIONS SUMMARY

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

ANNEXE 04 — Cahier opérationnel actuel

NO LIMITS MEDIA NETWORK — Cahier des exigences opérationnelles

**Version :** 1.2

**Date :** 28 novembre 2026

**Périmètre :** organisation et automatisation de la production de contenu dès maintenant, sur le PC Windows existant.

> **Important — périmètre de ce document**

> Ce cahier des charges ne décrit PAS la création du futur site web NO LIMITS MEDIA NETWORK, ni un SaaS à construire dans AI Studio. Il décrit le système de travail à mettre en place maintenant : Kilo, logiciels locaux de création/montage, bibliothèque de contenus, comptes sociaux et Postiz pour la distribution.

---

1. Objectif principal

Mettre en place une chaîne locale, pilotée par Kilo, qui permet de :

1. Transformer une idée ou un brief en contenu exploitable.

2. Préparer scripts, textes, visuels, audio, sous-titres et vidéos.

3. Monter et exporter des contenus de qualité avec des outils adaptés au PC.

4. Décliner un contenu selon plusieurs réseaux, plusieurs comptes et plusieurs langues.

5. Envoyer vers Postiz les contenus destinés aux comptes effectivement connectés.

6. Conserver localement, sans perte, tout contenu destiné à un réseau ou à un compte qui n'est pas encore disponible.

7. Reprendre ultérieurement les contenus en attente lorsque le compte ou l'intégration devient disponible.

La production ne doit jamais être bloquée par l'indisponibilité d'une plateforme sociale.

2. Périmètre immédiat — ce qui est inclus et exclu

Inclus maintenant

PC Windows et environnement de fichiers local.

Kilo CLI comme orchestrateur des tâches techniques et des commandes.

Outils de création graphique, audio et vidéo.

Bibliothèque de projets et de fichiers sources.

Production multilingue et multi-comptes.

Postiz local sous Docker pour les comptes pris en charge et connectés.

File d'attente locale pour les comptes ou réseaux indisponibles.

Contrôles qualité, journalisation et validation avant publication.

Hors périmètre de cette version

Construire ou publier le site web NO LIMITS MEDIA NETWORK.

Construire un SaaS public ou un espace client.

Déployer l'application avec Google AI Studio ou Netlify.

Promettre une intégration API pour un réseau qui n'est pas effectivement disponible.

Publier automatiquement sans validation explicite.

Ces sujets pourront être étudiés séparément plus tard. Ils ne doivent pas détourner le travail de la production de contenu maintenant.

3. Environnement connu et état initial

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

Intégrations visibles dans l'interface Postiz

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

4. Principes non négociables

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

5. Rôle de Kilo

Kilo CLI est l'orchestrateur de la chaîne. Il doit pouvoir, selon les outils réellement installés et configurés :

lire les briefs et les fichiers de projet ;

organiser et renommer les fichiers selon une convention définie ;

préparer des scripts, descriptions, titres, hashtags et sous-titres ;

lancer FFmpeg pour les opérations vidéo/audio répétitives ;

lancer des contrôles techniques sur les fichiers exportés ;

préparer des projets ou ressources pour Shotcut, Audacity et GIMP ;

communiquer avec Postiz via son API lorsqu'une clé API est configurée et testée ;

créer une file d'attente locale pour les destinations indisponibles ;

produire un rapport final indiquant ce qui est réellement terminé et ce qui nécessite une action humaine.

Limites à respecter

Kilo ne doit pas prétendre piloter parfaitement l'interface graphique de Shotcut, Audacity ou GIMP sans mécanisme d'automatisation testé.

Les actions de montage complexes peuvent nécessiter une intervention manuelle dans Shotcut.

La génération de voix, d'images ou de vidéos dépendra des outils et services effectivement disponibles, de leurs licences, quotas et coûts. Ne jamais inventer une capacité gratuite ou illimitée.

Kilo doit vérifier les commandes et les chemins avant de les exécuter.

6. Outils de production à installer et configurer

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

Contraintes matérielles

Commencer avec des projets **1080p**.

Privilégier les proxys et une résolution de prévisualisation réduite dans le logiciel de montage.

Éviter de lancer simultanément plusieurs traitements lourds.

La 4K et les effets très lourds ne sont pas prioritaires sur le GPU intégré.

Mesurer temps d'export, utilisation RAM/CPU et stabilité avant d'augmenter la complexité.

6 bis. Chaîne complète orchestrée par Kilo — de l'idée à la distribution

Kilo doit orchestrer la chaîne de production de bout en bout. Il agit comme coordinateur : il choisit et lance les outils réellement installés, transmet les fichiers entre les étapes, vérifie les résultats, conserve les artefacts et signale les étapes qui nécessitent une intervention humaine. Il ne doit pas prétendre qu'une étape est terminée si l'outil requis n'est pas installé, si le traitement a échoué ou si le résultat n'a pas été contrôlé.

Les neuf étapes obligatoires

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

Dossier de sortie et preuves par étape

Chaque campagne doit conserver, selon les étapes réalisées :

brief et fiche de recherche avec sources ;

script source et scripts localisés ;

ressources visuelles et références/licences ;

pistes audio, narration et mix final ;

projet de montage, fichiers intermédiaires et commandes/paramètres FFmpeg utilisés ;

miniatures sources et exports ;

transcriptions et sous-titres SRT/VTT ;

exports finaux par langue, réseau, compte et format ;

rapports de contrôle qualité ;

brouillons Postiz, programmations, identifiants de publication et résultats ;

liste des éléments en attente ou nécessitant une action humaine.

Règle de continuité

Une erreur à une étape ou une destination indisponible ne doit pas effacer les résultats des étapes précédentes. Kilo doit reprendre au dernier état valide, réutiliser les artefacts existants et éviter de refaire inutilement les traitements coûteux. Toute reprise doit être idempotente autant que possible et laisser une trace dans le rapport de campagne.

7. Chaîne de production standard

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

8. Gestion multi-comptes

Règle de base

Un même réseau peut posséder un nombre quelconque de comptes distincts, dans la limite des capacités et conditions de chaque plateforme. Chaque compte doit être enregistré comme une destination indépendante.

Objectif connu

YouTube : **5 comptes/chaînes différents au total**. Une chaîne est déjà préparée ; quatre autres restent à connecter.

Autres réseaux : permettre plusieurs comptes, pages, chaînes, serveurs ou profils lorsque la plateforme et Postiz le permettent.

Profil obligatoire par compte

Chaque destination doit avoir au minimum :

identifiant interne unique ;

réseau social ;

identifiant externe du compte/chaîne/page ;

nom affiché ;

statut de connexion ;

langue principale ;

langues secondaires éventuelles ;

pays/région et public cible ;

fuseau horaire ;

identité éditoriale/ton ;

types de contenus autorisés ;

formats requis ;

calendrier et fréquence souhaités ;

statut de publication et historique.

Ne jamais mélanger les identifiants, les audiences, les langues ou les statistiques de deux comptes différents.

Sélection des destinations

Pour chaque campagne, l'utilisateur doit pouvoir choisir :

un compte précis ;

plusieurs comptes d'un même réseau ;

plusieurs comptes de plusieurs réseaux ;

une langue différente pour chaque compte.

Aucune diffusion à tous les comptes ne doit être déclenchée implicitement.

9. Moteur multilingue et localisation

Langues initiales à prévoir

Français

Anglais

Espagnol

Portugais

Allemand

Italien

Arabe

Chinois

Japonais

Coréen

Hindi

Swahili

L'architecture doit permettre d'ajouter d'autres langues sans refonte.

La localisation doit couvrir

script et narration ;

voix/audio lorsque requis ;

sous-titres et fichiers SRT ;

titre ;

description ;

hashtags ;

texte à l'écran ;

miniature ;

appel à l'action ;

références culturelles et unités pertinentes.

Règles de qualité linguistique

Éviter la traduction littérale lorsqu'elle sonne artificielle.

Adapter le vocabulaire, le ton, les références et les appels à l'action à l'audience.

Conserver le lien entre la source et chaque variante traduite/adaptée.

Signaler les langues qui n'ont pas été relues par une personne compétente.

Ne pas inventer une voix native ou une qualité de traduction garantie.

10. Une idée, plusieurs contenus et destinations

Une idée source doit pouvoir produire plusieurs versions indépendantes.

Exemple : une vidéo éducative source peut être déclinée en :

YouTube 16:9 en anglais ;

YouTube 16:9 en français ;

YouTube Shorts 9:16 ;

TikTok 9:16 lorsqu'il sera disponible ;

Instagram Reels 9:16 lorsqu'il sera disponible ;

Facebook Reels lorsqu'il sera disponible ;

visuel carré 1:1 pour les destinations adaptées.

Chaque variante doit contenir :

identifiant du contenu source ;

identifiant du compte destinataire ;

plateforme cible ;

langue ;

fichier vidéo/image ;

piste audio ;

sous-titres ;

titre et description ;

hashtags ;

format et paramètres d'export ;

statut ;

date souhaitée ;

résultat et historique.

Les variantes ne doivent pas être considérées comme identiques simplement parce qu'elles proviennent de la même idée.

11. Formats de production de départ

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

12. Contrôle qualité avant export et publication

Une publication ne passe à l'état « prête » que si les contrôles applicables sont satisfaits :

la vidéo s'ouvre et se lit jusqu'au bout ;

le début et la fin ne sont pas coupés ;

l'image est correctement cadrée ;

le son est intelligible et synchronisé ;

les sous-titres correspondent à la langue et à la voix ;

les titres et descriptions sont adaptés à la destination ;

la miniature correspond au contenu ;

les médias et musiques ont des droits compatibles avec l'usage ;

la durée et le format respectent les limites du réseau cible ;

le compte destinataire est le bon ;

aucune publication identique n'a déjà été envoyée accidentellement.

13. Distribution avec Postiz

Rôle de Postiz

Postiz est le moteur de distribution et de programmation pour les comptes et plateformes réellement connectés et pris en charge.

Fonctions recherchées :

afficher les comptes/canaux connectés ;

créer des brouillons ;

programmer des publications ;

publier lorsque l'API et les autorisations le permettent ;

suivre le statut et les erreurs ;

éviter les doublons.

Ne jamais supposer qu'une intégration affichée dans Postiz est déjà autorisée ou fonctionnelle. Tester chaque destination.

Publication partielle

Si le compte est connecté et l'API accepte le format : transmettre le brouillon ou la programmation à Postiz.

Si le réseau est visible mais le compte non connecté : conserver localement tous les fichiers et métadonnées ; ne pas prétendre que le contenu est déjà dans Postiz.

Si l'intégration n'existe pas ou échoue : mettre en attente et fournir un paquet prêt à publier manuellement.

Lorsqu'un compte devient disponible : proposer de transférer les éléments en attente vers Postiz, sans publier automatiquement sans autorisation.

14. File d'attente locale — aucun contenu perdu

La bibliothèque locale est la source de vérité pour les contenus en production et en attente. Postiz ne doit pas être l'unique emplacement de conservation.

Statuts à gérer

`IDEA`

`RESEARCH_REQUIRED`

`SCRIPT_DRAFT`

`LOCALIZATION_IN_PROGRESS`

`READY_FOR_EDIT`

`EDITING`

`RENDERING`

`QUALITY_CHECK`

`NEEDS_APPROVAL`

`READY_TO_DISTRIBUTE`

`WAITING_FOR_ACCOUNT`

`WAITING_FOR_PLATFORM`

`POSTIZ_DRAFT`

`SCHEDULED`

`PUBLISHED`

`FAILED_RETRYABLE`

`FAILED_MANUAL_ACTION`

Règles de conservation

Ne jamais supprimer un fichier après un upload réussi sans politique d'archivage validée.

Conserver le fichier source, le projet de montage, les exports et les métadonnées.

Enregistrer les erreurs et les tentatives ; éviter les boucles de répétition infinies.

Une panne de réseau doit mettre le travail en attente, pas le supprimer.

Fournir un paquet manuel par destination : média, texte, hashtags, sous-titres, miniature et consignes de publication.

15. Structure de dossiers locale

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

Convention de nommage proposée

`YYYY-MM-DD_ID-SUJET_LANGUE_RESEAU_COMPTE_FORMAT_VERSION.ext`

Exemple :

`2026-11-28_C014-AI_NEWS_EN_YOUTUBE_CH01_16x9_V01.mp4`

16. Règles de campagne et de publication

Chaque campagne doit définir :

objectif éditorial ;

sujet et public ;

comptes cibles ;

langues cibles ;

formats attendus ;

date/heure et fuseau horaire ;

quantité de variantes ;

personne qui valide ;

état de chaque destination.

Le système doit présenter un tableau de suivi par compte et par langue. Une réussite sur un compte ne doit pas masquer un échec sur un autre.

17. Sécurité et état actuel de Postiz/Tailscale

Informations de travail observées pendant la configuration :

Postiz est local via Docker sur `http://localhost:4007`.

Tailscale Funnel fournit actuellement `https://desktop-if8jp39.tail809303.ts.net/`.

`DISABLE_REGISTRATION` a été réglé sur `true` et vérifié.

Les URL publiques Postiz ont été remplacées dans Compose par le domaine Tailscale.

Le correctif `allowPrivateDomains: true` a été appliqué directement dans le fichier compilé du conteneur afin de corriger la boucle de connexion sur le domaine `.ts.net`.

Point de maintenance important

Le correctif de cookie a été appliqué directement dans le conteneur actif et une sauvegarde `.bak` y a été créée. Il risque de disparaître si le conteneur est recréé ou si l'image est mise à jour. Il faut donc le rendre persistant de manière documentée avant une reconstruction ou une mise à jour. Ne pas écraser l'image et ne pas supprimer la sauvegarde sans stratégie de retour arrière.

Exposition réseau

Tailscale Funnel rend le service Postiz accessible sur Internet. Même si l'objectif est l'intégration sociale, ce n'est pas un tunnel privé limité à TikTok. Garder l'authentification, les inscriptions fermées et les secrets protégés. Ne jamais considérer le tunnel comme un contrôle d'accès suffisant.

Secrets

Garder les clés OAuth et API dans `.env` ou dans un gestionnaire de secrets local sécurisé.

Ne jamais afficher les valeurs des secrets dans les sorties de diagnostic.

Ne jamais les inclure dans les fichiers de projet, rapports publics ou dépôts Git.

Si un secret est exposé, le révoquer et en générer un nouveau.

18. Règles pour les actions de Kilo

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

19. Ordre de mise en œuvre immédiat

Étape A — Installer et vérifier les outils

1. Installer FFmpeg et confirmer `ffmpeg -version`.

2. Installer Shotcut et confirmer son lancement.

3. Installer Audacity et confirmer son lancement.

4. Vérifier GIMP ou l'installer si nécessaire.

5. Choisir et tester un outil de transcription/sous-titrage adapté au PC et au budget.

Étape B — Construire le poste de production

1. Créer l'arborescence `content-studio`.

2. Créer les modèles de projet vidéo et audio.

3. Préparer les profils d'export horizontaux, verticaux et carrés.

4. Préparer une méthode de sous-titrage et de contrôle qualité.

5. Tester un contenu complet de bout en bout avant d'automatiser en masse.

Étape C — Configurer Kilo

1. Vérifier l'accès de Kilo au dossier de travail.

2. Vérifier les commandes FFmpeg et les autres outils.

3. Créer des scripts non destructifs pour les tâches répétitives.

4. Créer le suivi de campagnes, variantes et destinations.

5. Ajouter les intégrations Postiz une par une après test de l'API.

Étape D — Organiser les comptes

1. Terminer la connexion des cinq chaînes YouTube différentes.

2. Tester une publication brouillon ou un test contrôlé sur un compte autorisé.

3. Connecter les autres plateformes progressivement.

4. Enregistrer chaque compte comme destination distincte avec sa langue et son profil éditorial.

Étape E — Valider la chaîne complète

Faire un pilote : une idée, une version française, une version anglaise, une vidéo horizontale, une vidéo verticale, sous-titres, miniature, contrôle qualité, puis brouillon Postiz pour un compte effectivement connecté. Conserver une autre variante dans la file locale pour simuler un réseau indisponible.

---

20. Critères de réussite

Le système immédiat sera considéré opérationnel lorsque :

Kilo peut lancer et vérifier les outils locaux configurés ;

un contenu source peut être transformé en plusieurs exports ;

chaque export est associé à une langue, un réseau et un compte précis ;

au moins deux langues sont traitées dans un pilote ;

plusieurs comptes d'un même réseau sont gérés comme des destinations distinctes ;

les brouillons peuvent être envoyés à Postiz pour les comptes réellement connectés ;

les destinations indisponibles sont conservées dans la file locale ;

aucune donnée n'est perdue en cas de panne d'intégration ;

chaque opération importante laisse une trace vérifiable ;

aucune publication ne part sans autorisation explicite.

**Principe final : créer d'abord, localiser ensuite, contrôler, puis distribuer. La production doit continuer même lorsqu'un réseau social est absent.**

14 bis. Fonctionnement obligatoire — production sans blocage et publication différée

Cette section formalise le fonctionnement demandé : **l'absence, la déconnexion ou l'indisponibilité d'une intégration sociale ne doit jamais arrêter la production de contenu.** Le contenu doit être conservé et pouvoir être distribué plus tard.

Règle directrice

**NO CONTENT LOST — NO PLATFORM BLOCKING**

La production et la distribution sont deux moteurs indépendants :

1. **Content Production Engine** : transforme les idées en contenus finis, les décline par langue, compte et plateforme, effectue le montage et le contrôle qualité, puis conserve tous les fichiers et métadonnées dans la bibliothèque locale.

2. **Distribution Engine** : vérifie l'état des destinations et transmet les contenus à Postiz uniquement lorsque le compte est effectivement connecté et que le format est pris en charge. Il ne doit jamais bloquer ou annuler le moteur de production.

Décision automatique selon l'état de la destination

| État de la destination au moment de la distribution | Action obligatoire |

|---|---|

| Réseau et compte connectés à Postiz | Créer/enregistrer un brouillon dans Postiz. Ne programmer ou publier qu'après autorisation explicite. |

| Réseau pris en charge par Postiz, mais compte non connecté | Terminer la production et conserver le contenu dans la bibliothèque locale, associé au compte cible ; statut `WAITING_FOR_ACCOUNT`. |

| Réseau ou API temporairement indisponible | Terminer la production, conserver le contenu et ses métadonnées dans la file locale ; statut `WAITING_FOR_PLATFORM` ou `FAILED_RETRYABLE`. Réessayer selon une politique limitée, sans perdre le contenu. |

| Réseau non pris en charge par Postiz | Terminer la production et créer un paquet manuel prêt à publier ; statut `FAILED_MANUAL_ACTION` ou `MANUAL_PUBLISH_READY`. |

| Compte connecté ultérieurement | Détecter ou confirmer la disponibilité, proposer le transfert du contenu en attente vers Postiz comme brouillon, puis enregistrer l'identifiant du brouillon créé. Ne pas publier automatiquement sans autorisation. |

Données à conserver pour chaque destination en attente

Chaque élément mis en attente doit conserver, lorsque pertinent :

fichier vidéo final et fichier source ;

images, visuels et miniature ;

fichier de projet de montage et ressources associées ;

texte de publication, titre et description ;

hashtags et appel à l'action ;

sous-titres incrustés et fichier SRT/VTT ;

piste audio/voix et version linguistique ;

plateforme et identifiant précis du compte cible ;

format et paramètres d'export demandés ;

date et heure de publication souhaitées, avec fuseau horaire ;

état de connexion de la destination au moment du contrôle ;

état de traitement, nombre de tentatives, dernière erreur et historique ;

identifiant du brouillon Postiz ou de la publication, une fois disponible.

Les fichiers doivent rester disponibles localement même après transfert vers Postiz, sauf politique d'archivage explicitement validée. Le système doit éviter les doublons lors des tentatives et des transferts différés.

Cycle opérationnel obligatoire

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

Comportement attendu de Kilo

À chaque campagne, Kilo doit contrôler séparément chaque couple **plateforme + compte + langue**. L'indisponibilité d'une destination ne doit pas bloquer les autres destinations de la campagne. Il doit :

1. produire les variantes demandées même si aucune intégration n'est connectée ;

2. enregistrer les fichiers et métadonnées avant toute tentative de transfert ;

3. envoyer à Postiz uniquement les destinations réellement connectées et prises en charge ;

4. garder les autres destinations dans la file locale avec un motif explicite ;

5. détecter ou permettre de vérifier ultérieurement le retour d'une intégration ;

6. proposer le transfert vers Postiz en brouillon, sans publication automatique ;

7. éviter les doublons avec un identifiant stable de contenu/destination et un historique des transferts ;

8. produire un rapport distinguant les brouillons Postiz créés, les contenus en attente, les paquets manuels et les erreurs.

Test d'acceptation obligatoire

Un pilote doit vérifier les quatre cas suivants :

**Cas A :** un compte YouTube connecté reçoit un brouillon Postiz et son identifiant est enregistré ;

**Cas B :** une deuxième destination non connectée reçoit tout de même un export complet dans la bibliothèque locale ;

**Cas C :** une destination simulée indisponible passe en attente sans interrompre la production des autres variantes ;

**Cas D :** après connexion de cette destination, le système peut transférer son contenu en attente dans Postiz comme brouillon, sans créer de doublon et sans publier sans validation.

Le système n'est pas considéré opérationnel tant que ces quatre cas n'ont pas été vérifiés.

ANNEXE 05 — Catalogue API/MCP gratuits

NO LIMITS MEDIA NETWORK — Catalogue des API, MCP et moteurs gratuits

**Périmètre :** construire une véritable plateforme de recherche, stratégie éditoriale, création, production multimédia, publication, gestion de communauté et analyse des contenus sur plusieurs réseaux sociaux.

**État de la recherche : 29 novembre 2026.** Les offres gratuites évoluent. Une entrée est classée selon son type d'accès, pas simplement parce qu'un bouton « free » existe sur son site.

---

0. Règles de lecture : ce que « gratuit » veut dire ici

**GRATUIT LOCAL / OPEN SOURCE** : pas de facture par appel ni de quota imposé par un fournisseur. Il faut installer et exécuter le logiciel ; les limites sont celles du PC, du stockage et du réseau. Vérifier séparément la licence des modèles et bibliothèques.

**API GRATUITE AVEC QUOTA** : le fournisseur héberge le service et autorise un volume gratuit, mais applique des plafonds, une limitation de débit ou une revue d'application.

**MCP GRATUIT LOCAL** : le serveur MCP est libre, mais il commande un moteur local ou une API dont les quotas restent applicables.

**CRÉDIT D'ESSAI UNIQUEMENT** : utilisable sans paiement au départ, mais le solde s'épuise et ne constitue pas une offre gratuite durable. Ces services sont isolés en fin de catalogue et ne sont pas des fondations recommandées.

**CONDITIONNEL / APPROBATION** : accès gratuit possible, mais seulement après examen, autorisation, compte de type précis ou contrat. Ne pas annoncer cette intégration comme disponible tant que l'accès n'est pas obtenu.

**Important :** un MCP n'est pas une API gratuite magique. Il expose des fonctions à un agent ; il ne supprime ni les limites, ni les coûts, ni les conditions d'utilisation du service qu'il commande.

1. Tout ce que le produit doit couvrir

| Étape du cycle de contenu | Ce que NO LIMITS MEDIA NETWORK doit faire |

|---|---|

| 1. Veille | Surveiller sujets, nouvelles, tendances, discussions, formats et évolutions des plateformes. |

| 2. Recherche | Trouver des sources, comparer les informations, consulter pages, vidéos et documents, conserver les références. |

| 3. Intelligence sociale | Repérer les questions récurrentes, commentaires, publications populaires et angles éditoriaux accessibles légalement. |

| 4. Stratégie | Choisir audience, objectif, canal, format, fréquence, angle et calendrier. |

| 5. Idéation | Proposer des idées, séries, campagnes, concepts et variantes. |

| 6. Rédaction | Générer briefs, hooks, scripts, titres, descriptions, appels à l'action, hashtags et commentaires/questions. |

| 7. Préproduction | Transformer le script en scènes, plans, storyboard, liste de ressources et instructions de tournage. |

| 8. Recherche d'actifs | Chercher photos, vidéos, sons, musiques, icônes, illustrations et médias réutilisables avec licences. |

| 9. Création visuelle | Générer des images, illustrations, couvertures, vignettes, fonds, éléments de marque et variantes. |

| 10. Création vidéo | Générer des séquences, animer des images, produire des scènes et assembler un récit. |

| 11. Audio | Produire voix off, narration, musique/ambiance autorisée, effets, nettoyage et mixage. |

| 12. Montage | Couper, ordonner, recadrer, ajouter texte, transitions, sous-titres, voix, musique et effets, puis rendre le fichier. |

| 13. Adaptation | Décliner le master en vertical, carré, horizontal, durée et habillage adaptés à chaque plateforme. |

| 14. Localisation | Traduire, doubler et sous-titrer dans d'autres langues. |

| 15. Contrôle | Vérifier format, lisibilité, audio, noirs, silences, résolution, durée, droits et qualité d'export. |

| 16. Publication | Préparer le pack de publication ; garder la mise en ligne manuelle au départ ; connecter les API de publication plus tard si autorisées. |

| 17. Communauté | Centraliser commentaires, réponses à préparer, questions, modération et suivi des conversations autorisées. |

| 18. Mesure | Récupérer les statistiques accessibles, comparer les publications, suivre la rétention et les résultats. |

| 19. Apprentissage | Comparer les hypothèses aux résultats et réutiliser les enseignements dans les prochains contenus. |

| 20. Automatisation | Déclencher les tâches, gérer la file d'attente, reprendre les échecs et conserver les journaux. |

---

PARTIE A — API et services gratuits par fonction

2. Recherche web, veille, actualités et collecte de sources

| API / service | Fonction dans le produit | Accès gratuit et limites / précautions |

|---|---|---|

| **GDELT DOC 2.0 API** | Recherche mondiale d'articles, chronologie de couverture et tonalité, données multilingues. Sert à détecter des sujets qui émergent dans l'actualité. | Gratuit, sans clé ; service public limité en débit. Ne représente pas toutes les publications web. Docs : https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/ |

| **GDELT Events / GKG** | Analyse structurée d'événements, lieux, personnes, organisations et thèmes issus de l'actualité. | Données/fichiers publics gratuits ; ce n'est pas la même API de recherche temps réel que DOC 2.0. Docs : https://www.gdeltproject.org/ |

| **Hacker News API** | Repérer les sujets technologiques discutés, articles et commentaires. | API publique sans clé pour les données publiques ; pas un outil de veille généraliste. Docs : https://github.com/HackerNews/API |

| **Algolia HN Search API** | Recherche historique dans les titres, articles et commentaires Hacker News ; utile aux tendances tech. | API de recherche publique ; respecter ses limites. Docs : https://hn.algolia.com/api |

| **Wikipedia / MediaWiki Action API** | Contexte de fond, recherche d'articles, liens, catégories et références. | API publique sans coût ; citer les sources et ne pas prendre Wikipédia comme seule preuve. Docs : https://www.mediawiki.org/wiki/API:Main_page |

| **Wikidata SPARQL** | Données structurées sur personnes publiques, organisations, œuvres, dates et relations. | Endpoint public gratuit avec limites de débit. Docs : https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service |

| **OpenAlex API** | Recherche bibliographique, auteurs, institutions, thèmes et évolution de la recherche. | Accès API public gratuit avec politique de débit/polite pool. Docs : https://docs.openalex.org/ |

| **Crossref REST API** | Métadonnées de publications, DOI, auteurs et dates pour vérifier une information scientifique. | API publique gratuite ; utiliser le paramètre mailto recommandé. Docs : https://www.crossref.org/documentation/retrieve-metadata/rest-api/ |

| **arXiv API** | Recherche de prépublications et de travaux de recherche. | API ouverte ; respecter les limites et conditions d'accès. Docs : https://info.arxiv.org/help/api/index.html |

| **NewsAPI** | Recherche de titres et articles, actualités par pays, source et sujet. | Clé gratuite en mode développement ; l'offre Developer n'est pas une licence de production/commerciale. Ne pas l'utiliser comme source de production commerciale gratuite. Docs : https://newsapi.org/docs |

| **Tavily Search / Extract** | Recherche pour agents, extraction de pages et réponses fondées sur des sources. | Offre gratuite annoncée de 1 000 crédits/mois sans carte sur le plan gratuit ; quota mensuel, à confirmer dans le compte. Docs : https://docs.tavily.com/ |

| **Exa Search / Contents** | Recherche sémantique, découverte de pages, récupération du contenu de pages. | Accès d'essai / crédits ou mode hébergé limité selon route. Ce n'est pas illimité ; ne compter que le quota visible dans le tableau de bord. Docs : https://docs.exa.ai/ |

| **Firecrawl** | Crawler, extraction HTML vers Markdown/JSON, exploration de sites pour la recherche. | Offre de crédits gratuite limitée ; pas illimitée. Docs : https://docs.firecrawl.dev/ |

| **SearXNG** | Métamoteur de recherche auto-hébergé pour agréger plusieurs moteurs. | Logiciel libre, sans clé fournisseur si auto-hébergé ; disponibilité et réponses dépendent des moteurs tiers. Projet : https://github.com/searxng/searxng |

| **DuckDuckGo via bibliothèques communautaires** | Recherche de base et découverte de pages. | Pas d'API officielle générale garantissant un accès sans limite ; solutions non officielles peuvent casser ou être bloquées. Ne pas la traiter comme une API SLA. |

| **RSS / Atom** | Veille régulière de sites, blogs, chaînes, médias et flux spécialisés. | Standards ouverts, souvent sans clé ni frais. Ajouter les flux approuvés par l'utilisateur et respecter les conditions des sites. |

| **Fetch / HTTP GET interne** | Lire une URL fournie et convertir sa page en texte exploitable. | Fonction locale à construire ; pas besoin d'un service facturé. Respecter robots.txt, droits d'auteur, anti-bot et conditions de site. |

**Usage dans l'app :** Trend Radar, Topic Watchlist, Source Library, Research Brief, Competitor Watch et Fact-check panel.

3. Tendances, réseaux sociaux et intelligence de plateforme

| API | Fonction | Accès gratuit / conditions |

|---|---|---|

| **YouTube Data API v3** | Recherche de vidéos/chaînes, statistiques publiques, commentaires, playlists, catégories et métadonnées. | Quota gratuit par projet. Google documente 10 000 unités/jour pour les méthodes générales, avec compartiments distincts pour `search.list` et `videos.insert` ; la recherche a un quota propre de 100 appels/jour dans la configuration documentée. Docs : https://developers.google.com/youtube/v3 |

| **YouTube Analytics API** | Statistiques privées de la chaîne connectée : vues, durée de visionnage, abonnés, revenus et métriques disponibles selon rapport. | API gratuite sous OAuth et autorisation du propriétaire de la chaîne ; données seulement pour les comptes autorisés. Docs : https://developers.google.com/youtube/analytics |

| **YouTube Reporting API** | Rapports de performance plus volumineux et planifiés pour les comptes admissibles. | Gratuit sous OAuth et conditions YouTube ; nécessite accès au compte correspondant. Docs : https://developers.google.com/youtube/reporting |

| **Meta Graph API — Facebook Pages** | Lire les Pages gérées, publier selon permissions, lire commentaires et Insights. | API sans prix par appel mais demande application Meta, jetons, permissions et parfois Advanced Access/App Review. Docs : https://developers.facebook.com/docs/graph-api/ |

| **Instagram API / Instagram Login** | Infos et contenus des comptes professionnels, commentaires, publication et Insights selon permissions. | Accès développeur gratuit sous conditions ; compte Professional et autorisations/revue requis pour plusieurs fonctions. Pas une API ouverte pour extraire toutes les tendances d'Instagram. Docs : https://developers.facebook.com/docs/instagram-platform/ |

| **Meta Insights API** | Métriques de publications, Reels, vidéos, Pages et comptes Instagram autorisés. | Gratuit par API mais permissions, rôle de Page et éventuel App Review obligatoires. Docs : https://developers.facebook.com/docs/insights/ |

| **Threads API** | Lire et publier du contenu Threads, gérer réponses et Insights sur comptes autorisés. | API développeur gratuite sous OAuth et permissions ; disponibilité des fonctions et limites selon l'app. Docs : https://developers.facebook.com/docs/threads/ |

| **TikTok Content Posting API** | Importer ou publier vidéos/photos avec consentement de l'utilisateur. | API sans frais d'appel annoncés, mais app, permissions et audit requis pour publication publique. Les clients non audités sont soumis à des restrictions fortes (notamment publication privée/SELF_ONLY et plafond d'utilisateurs). Docs : https://developers.tiktok.com/products/content-posting-api/ |

| **TikTok Research API** | Recherche de contenus/comptes publics pour recherche autorisée. | **Non adaptée à une plateforme commerciale de créateurs.** Réservée à chercheurs/organisations et régions éligibles ; le développeur individuel/commercial n'est pas éligible selon les critères publiés. Ne pas compter dessus pour le produit. Docs : https://developers.tiktok.com/products/research-api/ |

| **Bluesky AT Protocol** | Rechercher/lire les posts publics, profils, flux, événements Jetstream et publier via compte. | Protocoles et endpoints publics ouverts, avec limites anti-abus ; utiliser les endpoints publics/cachés indiqués par Bluesky. Docs : https://docs.bsky.app/ et https://bsky.network/docs/rate-limits/ |

| **Mastodon REST API** | Lire flux publics, hashtags, profils, publier et recevoir notifications via instance choisie. | API libre ; chaque instance peut limiter ou désactiver certains endpoints publics. Recherche plein texte dépend de l'instance et de son backend. Docs : https://docs.joinmastodon.org/ |

| **Lemmy API** | Lire communautés, publications et commentaires d'une instance fédérée. | API ouverte et auto-hébergeable ; endpoints, limites et visibilité dépendent de l'instance. Docs : https://join-lemmy.org/docs/en/contributors/05-api.html |

| **PeerTube API** | Découvrir, rechercher et gérer les vidéos d'instances PeerTube. | API ouverte ; chaque instance contrôle son accès et ses règles. Docs : https://docs.joinpeertube.org/api-rest-reference.html |

| **Reddit Data API** | Recherche et lecture de posts/commentaires autorisés, suivi de discussions. | Accès gratuit limité pour usages admissibles, OAuth obligatoire et limites documentées. **Le commercial/produit monétisé nécessite l'autorisation préalable de Reddit et peut nécessiter un contrat** : ne pas intégrer pour un SaaS commercial sans accord écrit. Docs : https://support.reddithelp.com/hc/en-us/articles/16160319875092-Reddit-Data-API-Wiki |

| **Telegram Bot API** | Envoyer/recevoir les messages de bots, publier dans canaux/groupes où le bot est autorisé. | API gratuite ; limites de débit et consentement/permissions de chat. Docs : https://core.telegram.org/bots/api |

| **Discord API** | Bots, messages, interactions, serveurs et webhooks autorisés. | API gratuite sous application/bot et règles de rate-limit. Docs : https://discord.com/developers/docs/ |

| **Twitch API / EventSub** | Découverte de streams, catégories, chaînes et événements des chaînes autorisées. | API développeur gratuite avec client ID/OAuth et quotas. Docs : https://dev.twitch.tv/docs/api/ |

| **Pinterest API** | Pins, boards et analytics pour comptes autorisés. | API développeur sur inscription et accès approuvé ; ne pas considérer comme garantie avant validation de l'application. Docs : https://developers.pinterest.com/docs/api/v5/ |

| **LinkedIn API** | Pages, posts et statistiques pour produits/permissions autorisés. | APIs gratuites techniquement mais l'accès est restreint par produits et approbations ; pas d'accès général garanti à tous les profils et posts. Docs : https://learn.microsoft.com/linkedin/ |

| **X API** | Posts, recherche et métriques X. | **À exclure du panier gratuit** : accès API actuel soumis à des offres payantes / crédits commerciaux ; ne pas construire une dépendance gratuite dessus. Docs : https://developer.x.com/ |

**Conséquence importante :** les API sociales ne donnent pas un accès universel aux tendances mondiales ou aux statistiques de n'importe quel compte. Elles donnent accès aux données publiques autorisées ou aux comptes qui ont explicitement connecté leur propre compte. Pour TikTok Research et Reddit, les restrictions sont particulièrement importantes. Sources : docs TikTok Research et Reddit ci-dessus ; Meta Insights : https://developers.facebook.com/docs/insights/ ; YouTube quotas : https://developers.google.com/youtube/v3/determine_quota_cost.

4. SEO, mots-clés, recherche d'audience et optimisation

| API / service | Fonction | Gratuité / limite |

|---|---|---|

| **Google Trends API (Alpha)** | Mesurer l'intérêt de recherche par sujet, région et intervalle, sur cinq ans de données glissantes. | **Accès alpha sur candidature**, pas encore une API librement ouverte à tous. L'interface Google Trends peut servir de recherche manuelle, mais ce n'est pas la même chose qu'un accès API. Docs : https://developers.google.com/search/apis/trends |

| **Google Search Console API** | Requêtes de recherche, clics, impressions, CTR et position des sites possédés/vérifiés. | Utilisation API gratuite sous quotas ; uniquement les propriétés auxquelles le compte a accès. Docs : https://developers.google.com/webmaster-tools/pricing |

| **PageSpeed Insights API** | Audit vitesse, accessibilité/performance et suggestions Lighthouse d'une page web. | API utilisable gratuitement, avec limites et clé recommandée pour usage automatisé fréquent. Docs : https://developers.google.com/speed/docs/insights/v5/get-started |

| **Chrome UX Report (CrUX) API** | Données publiques d'expérience utilisateur réelle sur les sites admissibles. | Accès gratuit via API/BigQuery public sous conditions d'usage. Docs : https://developer.chrome.com/docs/crux/api/ |

| **YouTube Data API Search** | Recherche de sujets, chaînes et vidéos, comparaison de métadonnées visibles et de résultats. | Quota gratuit mais `search.list` consomme un compartiment spécifique. Ce n'est pas le volume exact des recherches YouTube. |

| **Google Search suggestions / autosuggest** | Suggestions de requêtes et variantes de formulation pour idées de contenu. | Interfaces non documentées publiquement peuvent changer ; ne pas utiliser comme dépendance critique sans API officielle. |

| **Stack Exchange API** | Questions populaires, tags, réponses et tendances dans les communautés techniques. | API gratuite avec quotas et conditions de partage/attribution. Docs : https://api.stackexchange.com/docs |

| **GitHub REST API** | Tendances de dépôts, sujets, releases, issues et activité open source. | API publique gratuite avec limites ; 60 requêtes/heure sans authentification, davantage avec token selon le plan documenté. Docs : https://docs.github.com/en/rest |

| **Dev.to API** | Articles, tags, commentaires et posts tendance dans la communauté Dev. | API publique gratuite pour ressources exposées ; vérifier la politique et les limites. Docs : https://developers.forem.com/api |

| **Product Hunt API** | Produits lancés et actualités produit. | Accès API avec compte/token et conditions d'utilisation ; demander accès et tester avant intégration. Docs : https://api.producthunt.com/v2/docs |

5. Modèles IA gratuits pour le cerveau éditorial

Ces API servent à générer et transformer des textes, classer les idées, résumer les recherches, écrire scripts/titres/descriptions, créer des variantes et analyser les résultats. Elles ne remplacent pas la recherche de sources.

| API | Fonctions utiles | Accès gratuit |

|---|---|---|

| **Pollinations Text API** | Brainstorming, rédaction, résumés, scripts, hooks, titres, conversations, appels d'outils et multimodal selon modèles. | Accès par clé et portefeuille Pollen ; des récompenses gratuites existent mais la quantité de génération dépend du solde et du modèle. Non illimité. Docs : https://gen.pollinations.ai/ |

| **Google Gemini Developer API** | Génération de texte, compréhension de documents/images/audio/vidéo selon modèles, extraction et classement. | Certains modèles ont une offre gratuite avec limites ; Google indique que le contenu du niveau gratuit peut être utilisé pour améliorer ses produits. Les modèles d'images de la gamme actuelle ne sont pas tous gratuits en API : vérifier le modèle précis. Docs : https://ai.google.dev/gemini-api/docs/pricing |

| **Groq API** | Génération de texte rapide avec modèles ouverts ; certains modèles Whisper pour transcription. | Plan gratuit limité par RPM/TPM/RPD/temps audio, variables par modèle et organisation. Pas d'usage illimité. Docs : https://console.groq.com/docs/rate-limits |

| **OpenRouter — modèles `:free`** | Routeur unique vers plusieurs modèles de texte gratuits. | Modèles marqués `:free` à 0 $ ; limites publiées : 20 requêtes/minute et 50 requêtes/jour sans achat de crédits. Ne pas acheter de crédits pour atteindre les plafonds supérieurs si la règle est zéro dépense. Docs : https://openrouter.ai/collections/free-models/ |

| **Cloudflare Workers AI** | Texte, embeddings, classification, vision et modèles multimodaux du catalogue. | Allocation gratuite de 10 000 Neurons/jour ; chaque modèle consomme différemment cette allocation. Docs : https://developers.cloudflare.com/workers-ai/platform/pricing/ |

| **Cohere API** | Résumé, classification, reranking, embeddings et génération selon modèle. | Accès d'essai/trial limité ; vérifier l'éligibilité et la limite d'appels. Ce n'est pas une base de production sans plafond. Docs : https://docs.cohere.com/ |

| **SambaNova Cloud** | Inférence de modèles ouverts pour génération et raisonnement. | Niveau gratuit publié mais les limites, l'accès du compte et l'obligation éventuelle de moyen de paiement doivent être testés avant de l'inclure comme connecteur activé. Docs : https://docs.sambanova.ai/ |

| **NVIDIA NIM / Build** | Catalogue de modèles d'inférence pour prototypage, texte et vision selon disponibilité. | Accès développeur gratuit avec quotas/rate limits pouvant varier ; confirmer conditions de production et données. Docs : https://build.nvidia.com/ |

| **Ollama** | Exécuter des LLM localement et offrir une API locale aux autres modules. | Gratuit / open source ; pas de quota cloud, mais calcul limité par le matériel. API : https://github.com/ollama/ollama/blob/main/docs/api.md |

| **llama.cpp server** | API locale compatible OpenAI pour modèles GGUF. | Gratuit / open source ; performance dépend du CPU/RAM/GPU. Projet : https://github.com/ggml-org/llama.cpp |

| **vLLM** | Serveur d'inférence local ou sur serveur GPU, API compatible OpenAI. | Logiciel open source ; aucun quota d'API tiers, mais nécessite machine adaptée. Docs : https://docs.vllm.ai/ |

**À ne pas présenter comme gratuits permanents :** les crédits d'essai ponctuels de Replicate, Together, Fireworks, Cerebras, Deepgram, AssemblyAI, Shotstack, Creatomate et autres sont des essais limités, pas des services sans coût à long terme.

6. Images et vidéo de stock / médias sous licences ouvertes

| API / source | Fonction | Accès gratuit / précautions |

|---|---|---|

| **Openverse API** | Recherche d'images et pistes audio sous licences ouvertes ou domaine public ; permet de récupérer auteur, source, licence et URL. | Accès gratuit anonyme ou enregistré, avec limites d'usage. Vérifier la licence de chaque élément. Docs : https://api.openverse.org/v1/ |

| **Wikimedia Commons / MediaWiki API** | Photos, illustrations, sons, vidéos, catégories et métadonnées de licences. | API publique gratuite ; licences différentes par fichier, conserver l'attribution. Docs : https://www.mediawiki.org/wiki/API:Main_page |

| **Pixabay API** | Recherche d'images, illustrations et vidéos de stock. | Clé API gratuite ; 100 requêtes par 60 secondes dans la documentation. Afficher la provenance, respecter la licence et les règles de cache/téléchargement. Docs : https://pixabay.com/api/docs/ |

| **Unsplash API** | Recherche et récupération de photos. | Demo : 50 requêtes/heure ; production nécessite approbation et peut passer à 1 000/h. Attribution et règles API obligatoires. Docs : https://unsplash.com/documentation |

| **Pexels API** | Photos et vidéos de stock. | API normalement gratuite, mais **la création de nouvelles clés API est actuellement suspendue** ; ne pas planifier une nouvelle intégration tant que la demande de clés est bloquée. Docs : https://www.pexels.com/api/ |

| **Internet Archive Metadata / Advanced Search** | Recherche de films, vidéos, audio, images, textes et documents archivés. | API publique gratuite ; droits à contrôler item par item, car tout le contenu n'est pas libre de réutilisation commerciale. Docs : https://archive.org/developers/ |

| **NASA Image and Video Library API** | Recherche de photos, vidéos et métadonnées NASA. | API publique ; respecter les règles NASA, les crédits et les exceptions sur les contenus tiers/logos/personnes. Docs : https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf |

| **Freesound API** | Recherche de sons, ambiances et effets audio avec métadonnées et similarité. | API gratuite et clé requise ; 60 requêtes/minute et 2 000/jour pour accès standard selon la doc. Les licences des sons varient ; exclure les licences NC si usage commercial. L'usage commercial de l'API elle-même doit être autorisé/licencié par Freesound. Docs : https://freesound.org/docs/api/ |

| **Poly Haven API** | Textures, HDRI et modèles 3D sous CC0. | Catalogue CC0 avec API publique ; afficher le crédit/attribution de la source lorsqu'exigé par l'API. Docs : https://polyhaven.com/ |

| **GIPHY API** | Recherche et intégration de GIFs/stickers. | Clé et revue/conditions d'usage requises ; usage de marque/GIPHY et restrictions à examiner. Docs : https://developers.giphy.com/docs/api/ |

| **Lorem Picsum** | Images de remplissage pour maquettes, tests UI et prototypes. | Gratuit sans clé ; ne pas considérer comme banque d'images éditoriale avec droits/provenance garantis. Docs : https://picsum.photos/ |

7. Génération et édition d'images par IA

| API / moteur | Fonction | Type d'accès gratuit |

|---|---|---|

| **Pollinations Image API** | Génération d'images, variantes et édition selon modèles exposés. | Clé API + Pollen ; crédits gratuits possibles par récompenses, mais génération bornée par le portefeuille. Docs : https://gen.pollinations.ai/ |

| **Cloudflare Workers AI — modèles image** | Génération d'images selon les modèles text-to-image présents au catalogue. | Utilise les 10 000 Neurons/jour partagés avec les autres modèles ; vérifier le coût en Neurons du modèle choisi. Docs : https://developers.cloudflare.com/workers-ai/models/ |

| **ComfyUI local API** | Composer des workflows de modèles d'images, contrôler ControlNet/LoRA/édition/inpainting selon les extensions installées. | Logiciel local gratuit ; poids des modèles et licences à examiner. Le PC intégré n'est pas adapté à tous les gros modèles. Docs : https://docs.comfy.org/ |

| **RunOnWeb** | Modules navigateur pour image generation, OCR, background removal, image captioning, embeddings, traduction, speech-to-text/text-to-speech et détection d'objets. | Modules WebGPU/WASM annoncés gratuits et exécutés sur l'appareil ; dépend des capacités du navigateur et du matériel. Projet : https://runonweb.ai/ |

| **Knockout API** | Détourage, masque et traitement d'image ; API et exemples open source. | Dépôt annonce 30 images/mois gratuites sans carte pour les fonctions de base ; la plupart des outils avancés et la vidéo sont payants. Traiter comme quota gratuit limité, à confirmer au compte. Projet : https://github.com/useknockout/api |

| **ImageMagick** | Conversion, recadrage, compositing, watermark, format, couleur et batch. | Local / open source, sans API cloud. https://imagemagick.org/ |

| **Sharp** | Traitement d'images côté Node.js : resize, crop, format, compression et pipelines. | Bibliothèque libre locale. https://sharp.pixelplumbing.com/ |

| **OpenCV** | Vision par ordinateur, détection, transformations, tracking, analyse de frames. | Bibliothèque libre locale ; certains poids/modèles ont leur propre licence. https://opencv.org/ |

**À noter :** la génération d'images n'est pas synonyme de banque d'images. Le produit doit proposer à la fois « Générer », « Chercher un média existant » et « Éditer le média importé ».

8. Génération vidéo, animation et compréhension vidéo

| API / moteur | Fonction | Accès gratuit / réalité |

|---|---|---|

| **Pollinations Video API** | Générer une vidéo à partir d'un prompt, selon les modèles exposés par le service. | Accès API par clé et Pollen ; la disponibilité et le prix varient selon modèle. Les récompenses gratuites ne rendent pas la génération illimitée. Docs : https://gen.pollinations.ai/ |

| **ComfyUI + workflows vidéo locaux** | Piloter des modèles vidéo compatibles, animer des images, produire des plans et séquences. | Moteur libre ; génération locale exige du GPU/RAM/VRAM importants pour beaucoup de modèles. Pas de facture par rendu mais limites matérielles. Docs : https://docs.comfy.org/ |

| **Cloudflare Workers AI** | Exécuter les modèles présents au catalogue (texte, image, vision, audio selon catalogue). | 10 000 Neurons/jour partagés ; ne pas le présenter comme service de génération de vidéos longues sans modèle vidéo correspondant dans le catalogue actif. |

| **YouTube Data API** | Trouver des vidéos de référence, métadonnées et vidéos publiques. | Gratuit sous quota ; ce n'est PAS une API de téléchargement de vidéos. Respecter droits et conditions. |

| **Internet Archive API** | Découvrir films et vidéos archivés. | Gratuit ; droits variables, vérifier chaque item. |

| **PySceneDetect** | Détecter les changements de scènes dans les vidéos importées, découper et créer des plans. | Local / open source ; pas un générateur de vidéos IA. https://www.scenedetect.com/ |

| **OpenCV Video I/O** | Lire/écrire/analyser frames, mouvement, objets et transformations vidéo. | Local / open source, limites matérielles uniquement. https://opencv.org/ |

| **RIFE** | Interpolation d'images pour augmenter la fluidité / FPS. | Modèle et code à exécuter localement ; vérifier licence du modèle et besoins GPU. https://github.com/hzwer/ECCV2022-RIFE |

| **Real-ESRGAN** | Amélioration / upscale de frames et images. | Local / open source ; traitement vidéo = pipeline d'extraction + upscale + réassemblage. https://github.com/xinntao/Real-ESRGAN |

| **VapourSynth** | Pipeline avancé de filtres, nettoyage, redimensionnement et restauration vidéo. | Local / open source. https://www.vapoursynth.com/ |

**Réalité à retenir :** il existe bien des API de génération vidéo, mais les fournisseurs cloud gratuits et renouvelables sont beaucoup plus rares que les API texte. Pollinations est un connecteur API réel ; les workflows ComfyUI sont une voie locale. Le montage d'une vidéo complète peut, lui, être fait gratuitement avec des outils locaux même lorsque la génération de nouveaux plans est limitée.

9. Montage, édition, rendu et export vidéo

| Moteur / API | Fonction | Gratuité / notes |

|---|---|---|

| **FFmpeg** | Couper, concaténer, recadrer, encoder, convertir, mixer, ajouter pistes, filtres et sous-titres. | Gratuit / open source local ; pas de quota fournisseur. C'est le moteur technique de base recommandé. https://ffmpeg.org/ |

| **FFprobe** | Inspecter codecs, durée, résolution, FPS, audio, métadonnées et flux. | Fourni avec FFmpeg, local et gratuit. |

| **Remotion** | Générer des vidéos par composants React/HTML/CSS, données dynamiques, titres, animations et templates. | Licence gratuite pour particuliers et petites entreprises éligibles jusqu'à 3 personnes ; l'offre « Automators » pour construire un produit de génération vidéo automatisée est payante selon les conditions publiées. Vérifier le cas d'usage produit avant de l'intégrer. https://www.remotion.dev/ |

| **Blender** | Animation 3D, motion design, scènes, objets, composition et rendu. | Gratuit / open source ; rendu lourd sur PC intégré. https://www.blender.org/ |

| **Kdenlive** | Montage multipiste, pistes audio/vidéo, titres, transitions et export. | Gratuit / open source ; logiciel de bureau, pas API cloud. https://kdenlive.org/ |

| **Shotcut** | Montage vidéo multi-piste et filtres. | Gratuit / open source. https://shotcut.org/ |

| **OpenShot** | Montage vidéo, transitions, pistes, titres et export. | Gratuit / open source. https://www.openshot.org/ |

| **Olive Editor** | Montage vidéo non linéaire. | Gratuit / open source, projet en évolution ; vérifier stabilité avant de l'utiliser comme moteur de production. https://olivevideoeditor.org/ |

| **MoviePy** | Assemblage programmatique de clips, textes, images, audio et effets via Python. | Bibliothèque libre locale ; peut être plus lente que FFmpeg pour certains traitements. https://zulko.github.io/moviepy/ |

| **OpenTimelineIO** | Format et API de timeline éditable pour échanger clips, pistes et montages. | Bibliothèque open source, pas un moteur de rendu. https://opentimelineio.readthedocs.io/ |

| **GStreamer** | Pipelines de capture, traitement et streaming audio/vidéo. | Framework libre local. https://gstreamer.freedesktop.org/ |

| **JSON2Video API** | Rendu vidéo piloté par JSON et templates. | 600 crédits de démarrage annoncés ; c'est un essai, pas une API gratuite illimitée. https://json2video.com/pricing/ |

| **Shotstack API** | Rendu vidéo cloud à partir d'une timeline JSON. | Crédits d'essai limités ; pas un moteur gratuit permanent. https://shotstack.io/docs/ |

| **Creatomate API** | Templates vidéo et rendu automatisé. | Crédits de départ ; pas une solution permanente sans dépense à haut volume. https://creatomate.com/docs |

**Recommandation de construction :** l'éditeur de NO LIMITS MEDIA NETWORK doit utiliser une timeline interne puis un moteur de rendu local FFmpeg. Les API cloud de montage restent des connecteurs facultatifs, pas une dépendance essentielle.

10. Voix, narration, musique, effets et traitement audio

| API / moteur | Fonction | Gratuité / précautions |

|---|---|---|

| **Pollinations Audio API** | Génération audio/voix/musique selon les modèles publiés par le service. | Dépend des modèles disponibles et du portefeuille Pollen ; pas illimité. Docs : https://gen.pollinations.ai/ |

| **Gemini TTS (modèles indiqués gratuits au catalogue)** | Synthèse vocale à partir de texte et génération audio expressive, selon modèle et région. | La page tarifaire indique des modèles TTS avec entrée/sortie gratuite, sous quotas ; les données du niveau gratuit peuvent être utilisées pour améliorer les produits Google. Vérifier le modèle précis et les conditions du compte. https://ai.google.dev/gemini-api/docs/pricing |

| **Piper TTS** | Génération vocale locale pour narration et voix off. | Gratuit / open source ; vérifier la licence de chaque voix téléchargée. https://github.com/OHF-Voice/piper1-gpl |

| **Kokoro TTS** | Synthèse vocale locale avec voix naturelles. | Modèle ouvert ; vérifier la version, la licence du modèle et les voix avant usage commercial. https://github.com/hexgrad/kokoro |

| **Coqui TTS** | Synthèse vocale locale, entraînement et inférence. | Code ouvert ; licence des modèles/voix à vérifier. https://github.com/coqui-ai/TTS |

| **Whisper** | Transcription et reconnaissance vocale multilingue. | Modèle/code local gratuit ; traitement CPU possible mais plus lent. https://github.com/openai/whisper |

| **Faster-Whisper** | Exécuter Whisper plus efficacement via CTranslate2 et produire des timestamps. | Gratuit / open source local. https://github.com/SYSTRAN/faster-whisper |

| **Groq Speech-to-Text** | Transcription via modèles Whisper hébergés. | Quotas d'API du plan gratuit selon organisation et modèle ; vérifier limite exacte dans le dashboard. https://console.groq.com/docs/speech-to-text |

| **Vosk** | Reconnaissance vocale locale, légère et hors ligne. | Gratuit / open source ; qualité dépend du modèle linguistique. https://alphacephei.com/vosk/ |

| **DeepFilterNet** | Réduction du bruit sur la voix. | Local / open source. https://github.com/Rikorose/DeepFilterNet |

| **RNNoise** | Réduction de bruit vocale. | Local / open source. https://github.com/xiph/rnnoise |

| **Demucs** | Séparer voix, batterie, basse et accompagnement de morceaux audio. | Code ouvert ; vérifier les droits d'utilisation des weights et respecter les droits du morceau traité. https://github.com/facebookresearch/demucs |

| **Audacity** | Enregistrement, nettoyage, montage, égalisation et mixage audio. | Gratuit / open source ; logiciel local. https://www.audacityteam.org/ |

| **aubio** | Détection tempo, beats, onset et pitch. | Bibliothèque open source. https://aubio.org/ |

| **Openverse Audio** | Rechercher des sons et pistes sous licences ouvertes. | API gratuite ; licence de chaque enregistrement à vérifier. https://api.openverse.org/v1/ |

| **Freesound API** | Rechercher des effets sonores et ambiances. | Clé gratuite, mais usage API commercial soumis à autorisation/licence ; droits de chaque son variables. https://freesound.org/docs/api/ |

11. Sous-titres, traduction, localisation et transcription

| API / moteur | Fonction | Gratuité / conditions |

|---|---|---|

| **Whisper / Faster-Whisper** | Transcrire les dialogues, générer timestamps et fichiers SRT/VTT. | Gratuit local / open source. |

| **Groq Whisper API** | Transcription cloud rapide. | Offre gratuite limitée par les quotas audio et les modèles activés. |

| **LibreTranslate** | API REST de traduction basée sur Argos Translate. | Gratuit et open source si auto-hébergé ; les instances publiques partagées peuvent imposer des clés et limites. Docs : https://docs.libretranslate.com/ |

| **Argos Translate** | Traduction locale hors ligne. | Gratuit / open source ; télécharger les packs de langues nécessaires. https://github.com/argosopentech/argos-translate |

| **DeepL API Free** | Traduction de textes et documents via API. | Clé API Free sans carte annoncée ; plafond d'usage Free propre au compte, à vérifier avant déploiement. Ne pas confondre l'offre API Free avec DeepL Pro. Docs : https://www.deepl.com/en/developers |

| **Google Cloud Translation** | Traduction texte et documents. | Offre de crédit mensuel/conditions Google Cloud ; nécessite configuration de facturation selon le compte. À garder comme facultatif, pas comme hypothèse zéro carte. https://cloud.google.com/translate |

| **Microsoft Azure AI Translator** | Traduction de textes dans de nombreuses langues. | Niveau gratuit sous quota dans Azure ; compte Azure et règles de facturation applicables. https://learn.microsoft.com/azure/ai-services/translator/ |

| **FFmpeg subtitles filters** | Brûler les sous-titres dans la vidéo, créer plusieurs exports. | Gratuit local ; nécessite polices installées et contrôle d'affichage. https://ffmpeg.org/ffmpeg-filters.html |

| **pysubs2** | Créer, convertir, styliser et valider SRT/ASS/VTT. | Bibliothèque open source. https://github.com/tkarabela/pysubs2 |

| **Tesseract OCR** | Lire le texte de vignettes, images, captures et documents scannés. | Gratuit local / open source. https://github.com/tesseract-ocr/tesseract |

| **PaddleOCR** | OCR multilingue et extraction structurée de texte. | Gratuit local / open source ; dépendances et modèles lourds possibles. https://github.com/PaddlePaddle/PaddleOCR |

| **OCR.Space API** | OCR d'images et PDF avec réponse JSON. | Free API : 500 requêtes/jour par IP selon la page officielle ; limites de taille/format à respecter. https://ocr.space/ocrapi |

12. Analyse vidéo, compréhension, contrôle qualité et réutilisation

| Outil / API | Fonction | Gratuité / limites |

|---|---|---|

| **Gemini multimodal** | Analyser une vidéo/audio/image fournie, extraire résumé, scènes, objets et structure selon modèle. | Certains modèles ont quotas API gratuits ; traitements vidéo et fonctionnalités disponibles varient selon modèle. Voir pricing. https://ai.google.dev/gemini-api/docs/pricing |

| **Pollinations multimodal** | Modèles multimodaux, embeddings, inspection de disponibilité et génération de contenus. | Quotas/solde Pollen et disponibilité de modèles ; pas illimité. https://gen.pollinations.ai/ |

| **PySceneDetect** | Découper automatiquement une vidéo en scènes. | Local gratuit. |

| **OpenCV** | Lire frames, détecter mouvement, objets, répétitions et changements. | Local gratuit. |

| **Whisper** | Transcrire l'audio pour repérer les meilleurs passages et créer des clips fondés sur le texte. | Local gratuit, puissance machine nécessaire. |

| **FFmpeg silencedetect / blackdetect / loudnorm** | Détecter silences, écrans noirs et normaliser le son. | Filtres FFmpeg gratuits. |

| **FFprobe** | Contrôle des codecs, résolution, FPS, durée et pistes. | Local gratuit. |

| **ImageHash / perceptual hash** | Détecter doublons visuels ou miniatures proches. | Bibliothèques locales gratuites. https://github.com/JohannesBuchner/imagehash |

| **OpenTimelineIO** | Représenter les timelines et exporter/importer des séquences. | Local gratuit. |

13. Gestion de contenu, stockage, identité, base de données et infrastructure

| Service | Fonction | Gratuité / limites |

|---|---|---|

| **Firebase Spark** | Authentification, Firestore, données de projets et événements. | Plan sans frais avec limites ; surveiller quotas et conditions Firebase. https://firebase.google.com/pricing |

| **Supabase Free** | PostgreSQL, Auth, Storage, Edge Functions pour registre technique et paramètres. | Plan gratuit limité en ressources ; ne pas stocker les clés secrètes en tables. https://supabase.com/pricing |

| **Cloudflare Workers** | API backend, authentification serveur et routes de l'application. | Plan gratuit avec limites d'exécution. https://developers.cloudflare.com/workers/platform/pricing/ |

| **Cloudflare R2** | Stockage objet des vidéos, images, exports et miniatures. | Plan/quotas gratuits et coûts au-delà ; vérifier la grille actuelle avant d'y stocker de gros fichiers. https://developers.cloudflare.com/r2/pricing/ |

| **Cloudflare Turnstile** | Protection anti-bot des formulaires et connexions. | Service gratuit selon la documentation. https://developers.cloudflare.com/turnstile/ |

| **GitHub REST API** | Dépôts, issues, releases, versionning et journaux de développement. | API publique avec quotas gratuits. https://docs.github.com/en/rest |

| **n8n Community Edition** | Workflows d'automatisation et connecteurs. | Auto-hébergé sans licence d'abonnement, mais licence Sustainable Use ; ne pas revendre/white-label comme service sans vérifier les droits. https://docs.n8n.io/ |

| **Activepieces Community** | Automatisations visuelles, tâches planifiées et déclencheurs. | Édition communautaire auto-hébergeable ; vérifier licence de la version et connecteurs. https://www.activepieces.com/docs |

| **Node-RED** | Automatisations et intégration d'API via flux. | Gratuit / open source, auto-hébergé. https://nodered.org/docs/ |

| **Kestra OSS** | Orchestration de tâches, flux de production et jobs réessayables. | Édition open source ; exécution sur infrastructure propre. https://kestra.io/docs |

| **Temporal** | Orchestration fiable de tâches longues, retries et états de jobs. | SDK/runtime open source auto-hébergé ; cloud managé distinct. https://docs.temporal.io/ |

| **Docker Engine / Compose** | Exécuter et isoler les services locaux. | Docker Engine gratuit dans les conditions prévues par Docker ; Desktop a des règles de licence selon la taille/type d'organisation. https://docs.docker.com/ |

---

PARTIE B — MCP gratuits à étudier / intégrer

14. MCP directement utiles à la création de contenus

| MCP | Outils qu'il expose / rôle | Coût / dépendances / statut |

|---|---|---|

| **Pollinations MCP** | Texte, image, vidéo, audio, transcription, modèles, embeddings, 3D, état du modèle et solde de compte. | Serveur hébergé Pollinations ; clé API et portefeuille Pollen requis. Gratuit seulement dans la limite des Pollen gratuits disponibles. Endpoint : `https://gen.pollinations.ai/mcp/pollinations`. Source : https://github.com/pollinations/pollinations/tree/main/packages/mcp |

| **Pollinations FFmpeg MCP** | Découper, convertir, redimensionner, compresser et remixer audio/vidéo via FFmpeg. | MCP hébergé Pollinations ; clé et budget Pollen selon la configuration. Endpoint listé dans les docs Pollinations : `https://gen.pollinations.ai/mcp/ffmpeg`. Source : https://gen.pollinations.ai/ |

| **Comfy MCP (première partie Comfy-Org)** | Soumettre workflows API JSON, génération prompt→image, surveiller/annuler les jobs, inspecter nodes, modèles et résultats. | Gratuit et auto-hébergé ; nécessite ComfyUI local et modèles téléchargés. Source : https://github.com/Comfy-Org/comfy-mcp |

| **MCP Video Gen** | Expose ComfyUI, Blender, FFmpeg, analyse vidéo, timelines, sous-titres, speech/audio et contrôles qualité à un agent. | Projet communautaire auto-hébergé ; inspecter le dépôt, les versions et la sécurité avant connexion. Source : https://github.com/the-code-learner/MCP-video-gen |

| **video-editor-mcp** | 9 outils FFmpeg : probe, trim, concat, transform, overlay, audio mix, render timeline JSON et QA. | Local, sans clé API, Apache-2.0 ; dépend de FFmpeg/ffprobe. Source : https://github.com/PlbKin190/video-editor-mcp |

| **FFMontage MCP** | Contrôler un éditeur vidéo de bureau : importer, couper, déplacer des clips, pistes, textes, sous-titres, transitions, audio, sauvegarde et export. | Logiciel desktop gratuit/open source, MCP intégré ; projet beta, tester sur copies des fichiers. Source : https://github.com/IsselSaizo/FFMontage |

| **Blender MCP (communautaire)** | Commander Blender par un agent : scène, objets, scripts et rendu. | Le serveur MCP et Blender peuvent être gratuits ; les fonctions et licences varient selon le dépôt précis. Utiliser un dépôt actif et audité, pas un nom générique. |

| **Playwright MCP (Microsoft)** | Naviguer, cliquer, remplir formulaires et inspecter les pages web depuis un navigateur contrôlé. | Gratuit, local ; ne doit pas contourner connexions, protections ou conditions de plateformes. Source : https://github.com/microsoft/playwright-mcp |

| **Fetch MCP (MCP reference servers)** | Récupérer une URL et fournir son contenu à l'agent. | Gratuit, local ; source : https://github.com/modelcontextprotocol/servers |

| **Filesystem MCP (MCP reference servers)** | Lire/écrire/organiser des fichiers dans des répertoires explicitement autorisés. | Gratuit, local ; limiter strictement les chemins accessibles. Source : https://github.com/modelcontextprotocol/servers |

| **GitHub MCP (officiel)** | Rechercher dépôts, issues, PR, fichiers, releases et code. | Serveur gratuit ; l'usage des API GitHub reste soumis à quotas et autorisations. Source : https://github.com/github/github-mcp-server |

| **Context7 MCP** | Chercher la documentation récente des bibliothèques et frameworks de développement. | MCP gratuit selon l'accès/quotas ; utile au développement, pas au pipeline de contenu lui-même. Source : https://github.com/upstash/context7 |

| **Sequential Thinking MCP** | Décomposer les tâches complexes en étapes et hypothèses contrôlables. | Serveur de référence local gratuit ; ce n'est pas une source de données. Source : https://github.com/modelcontextprotocol/servers |

15. MCP de recherche, veille et scraping

| MCP | Fonction | Gratuité / précautions |

|---|---|---|

| **SearXNG MCP** | Recherche multi-moteurs par une instance SearXNG auto-hébergée. | Gratuit local ; qualité et résultats dépendent des moteurs amont et du réglage. |

| **DuckDuckGo Search MCP communautaire** | Rechercher sur le web sans clé API. | Code libre / local ; dépend de scraping non officiel, donc peut être bloqué ou changer. Ne pas garantir une disponibilité permanente. |

| **Exa MCP** | Recherche sémantique et lecture de pages pour la recherche agentique. | Serveur et plans gratuits/quotas limités selon endpoint ; API Exa éventuellement soumise à crédits. Docs : https://docs.exa.ai/ |

| **Tavily MCP** | Recherche, extraction, crawl et cartographie de sites. | Clé gratuite et 1 000 crédits/mois annoncés sur le plan free ; quota épuisable. Docs : https://docs.tavily.com/ |

| **Firecrawl MCP** | Crawl, scrape et extraction structurée en Markdown/JSON. | Clé et crédits gratuits limités ; pas illimité. Docs : https://docs.firecrawl.dev/ |

| **Apify MCP** | Lancer des Actors/scrapers pour des sources publiques et tâches autorisées. | Le MCP est gratuit/open source mais les Actors et le compute utilisent le plan/credits Apify ; ne pas compter sur des appels gratuits illimités. Source : https://github.com/apify/actors-mcp-server |

| **Brave Search MCP** | Recherche web, news, images et vidéos. | Le serveur est gratuit ; API Brave peut demander moyen de paiement et crédit limité. À exclure si aucune carte bancaire n'est disponible. Source : https://github.com/brave/brave-search-mcp-server |

| **Cluefinch MCP** | Recherche web locale avec lecture progressive et collecte d'évidence multi-source. | Projet communautaire local ; vérifier licence et maintenance. |

16. MCP pour réseaux sociaux, publication et communauté

| MCP | Fonction | Gratuité / statut |

|---|---|---|

| **Postiz MCP** | Connecter des canaux, préparer, programmer/publier des posts et consulter l'analytics via Postiz. | Le serveur MCP est accessible, mais les fonctions dépendent du plan Postiz et des API de chaque réseau. Postiz auto-hébergé est une option logicielle ; vérifier les limitations des connecteurs. **À garder en phase ultérieure : publication manuelle au départ.** Docs : https://postiz.com/mcp |

| **Upload-Post MCP** | Publier et programmer images/vidéos/texte sur plusieurs plateformes, récupérer commentaires/analytiques selon les canaux. | Free plan annoncé mais limites de canaux/actions ; le fournisseur et les APIs des réseaux imposent leurs restrictions. À vérifier avant usage. MCP : https://mcp.upload-post.com/mcp |

| **Unsora MCP** | Pipeline de création IA et publication/scheduling vers comptes connectés. | Dépôt/service à inspecter et quota de génération à confirmer ; ne pas le traiter comme gratuit illimité. |

| **MCP Bluesky communautaires** | Publier, rechercher et lire le contenu Bluesky via AT Protocol. | Le protocole API est ouvert ; vérifier le dépôt MCP choisi et ses scopes. APIs : https://docs.bsky.app/ |

| **MCP Mastodon communautaires** | Lire flux, hashtags, publier et répondre sur une instance Mastodon. | API Mastodon libre ; chaque serveur a ses limites et règles. API : https://docs.joinmastodon.org/ |

| **MCP Telegram communautaires** | Envoyer des messages, publier dans canaux et gérer les bots autorisés. | Telegram Bot API gratuite ; le dépôt MCP est tiers et doit être vérifié. API : https://core.telegram.org/bots/api |

| **MCP Discord communautaires** | Gérer bots, messages, interactions et serveurs autorisés. | Discord API gratuite sous rate limits ; le dépôt MCP est tiers. API : https://discord.com/developers/docs/ |

17. MCP de développement, d'exploitation et de bases de données

| MCP | Fonction | Coût / limites |

|---|---|---|

| **Cloudflare MCP (officiel)** | Gérer Workers, ressources et services Cloudflare depuis un agent. | Serveur officiel ; authentification et permissions Cloudflare exigées. Source : https://github.com/cloudflare/mcp-server-cloudflare |

| **Supabase MCP (officiel)** | Inspecter schéma, migrations, SQL, logs, types et paramètres du projet. | Serveur gratuit/open source ; protéger les opérations et limiter les scopes. Source : https://supabase.com/features/mcp-server |

| **Docker MCP Toolkit / Catalog** | Gérer les outils MCP et connecter des serveurs MCP dans un environnement Docker. | Fonctionnalités et licence selon édition Docker ; vérifier les conditions de Docker Desktop. Source : https://docs.docker.com/ai/mcp-catalog-and-toolkit/ |

| **PostgreSQL MCP communautaire** | Lire schéma et exécuter requêtes SQL autorisées. | Serveur local gratuit selon dépôt ; lecture seule par défaut et aucun secret en prompt. |

| **SQLite MCP** | Lire/écrire les bases SQLite locales et consulter les données. | Serveur local gratuit ; restreindre le fichier DB accessible. |

| **Memory MCP** | Stocker des notes structurées de projet et préférences agent. | Serveur de référence local gratuit ; données à gérer et supprimer explicitement. |

| **n8n MCP / outils** | Déclencher et consulter des workflows d'automatisation n8n. | Auto-hébergement disponible ; licence et mode d'exposition à vérifier. |

---

PARTIE C — Comment ces briques deviennent le logiciel complet

18. Modules applicatifs et intégrations à connecter

| Écran / module produit | API / MCP à relier | Résultat produit attendu |

|---|---|---|

| Dashboard | Firebase/Supabase, Workers, queue/jobs | Vue des projets, productions en cours, tâches, erreurs, quota des fournisseurs et contenu récent. |

| Trend Radar | GDELT, YouTube Data, RSS, Bluesky, Mastodon, Hacker News, Google Trends alpha si accepté | Tendances datées avec source, volume observable, région, évolution, niveau de confiance et limites de collecte. |

| Research Workspace | Tavily/Exa/Firecrawl/SearXNG, Wikipedia, Wikidata, GDELT, OpenAlex, arXiv | Dossier de recherche avec citations, extraits, URLs, date de collecte et vérification croisée. |

| Audience & Community Intelligence | YouTube comments, Meta Insights, Threads, Reddit seulement si permission, Bluesky, Mastodon | Questions, objections, attentes et thèmes récurrents ; jamais prétendre analyser les réseaux non accessibles. |

| Idea Lab | API LLM (Pollinations, Groq, OpenRouter free, Cloudflare, Gemini si admissible) | Idées classées par audience, originalité, faisabilité, plateforme et objectif. |

| Strategy Planner | LLM + données de chaînes connectées + Search Console | Objectif, persona, angle, format, call-to-action, série éditoriale et calendrier. |

| Hook & Script Studio | LLM + recherche web + base de formats | Hooks alternatifs, script scène par scène, narration, titre, description, CTA et question finale. |

| Fact Check | Tavily/Exa/GDELT/Crossref/Wikidata + LLM | Liste des affirmations vérifiées/non vérifiées avec sources ; le modèle ne doit pas inventer de références. |

| Storyboard | LLM + Pollinations Image + ComfyUI | Scènes, plans, cadrage, durée, voix, visuel de référence et prompt image/vidéo. |

| Asset Search | Openverse, Pixabay, Unsplash, Wikimedia, Internet Archive, NASA, Freesound | Résultats avec licence, auteur, source, URL et crédit prêt à copier. |

| Image Studio | Pollinations Image, Cloudflare image models, ComfyUI, RunOnWeb, ImageMagick/Sharp | Générer, éditer, détourer, recadrer, upscale, décliner et conserver variantes. |

| Thumbnail Studio | LLM + Pollinations/ComfyUI + Sharp/ImageMagick + OCR | Vignettes multi-variantes, texte lisible, aperçu des formats et check OCR. |

| Video Studio | Pollinations Video + ComfyUI + vidéo importée + PySceneDetect | Génération de plans, animation, sélection de scènes, preview et organisation d'actifs. |

| Timeline Editor | FFmpeg/FFprobe + OpenTimelineIO + video-editor-mcp/FFMontage | Montage multipiste, trims, transitions, overlays, audio mix, preview et export. |

| Audio Studio | Pollinations Audio, Gemini TTS si quota gratuit, Piper/Kokoro, Audacity, RNNoise, Demucs | Narration, musique autorisée, nettoyage, séparation et mixage. |

| Subtitle & Localize | Whisper/Faster-Whisper, Groq STT, LibreTranslate/Argos/DeepL Free | Transcription horodatée, traduction, SRT/VTT/ASS et sous-titres brûlés. |

| Repurpose Engine | FFmpeg, FFprobe, LLM, Whisper, OpenCV | Un master décliné en vertical/carré/horizontal, segments, hooks et légendes. |

| Platform Pack | Spécifications de formats locales et API publiques autorisées | Pour chaque plateforme : format, durée cible, ratio, titre, description, mots-clés, miniature et checklist. |

| Export Center | FFmpeg, R2 ou stockage local, license registry | MP4, audio, images, SRT/VTT, miniature, métadonnées, sources et crédits. |

| Manual Publishing Tracker | YouTube/Meta/TikTok/Threads/etc. API si accessible, sinon saisie manuelle | Pack prêt à poster ; l'utilisateur publie lui-même, colle le lien publié et enregistre la date. |

| Community Inbox | Meta/YouTube/Threads/Telegram/Discord APIs selon permissions | Commentaires/messages autorisés, brouillons de réponses, étiquettes et escalade humaine. |

| Performance Analytics | YouTube Analytics, Meta Insights, Search Console, APIs connectées, saisie manuelle | Vues, impressions, durée de visionnage, CTR, commentaires, partages et évolution selon données disponibles. |

| Experiments | Firestore + analytics + LLM | Tests d'accroche, titre, miniature, durée et heure ; comparaison avec un échantillon réel. |

| Automation Center | n8n/Activepieces/Node-RED/Kestra/Temporal + MCP | Déclencheurs, tâches récurrentes, retries, file d'attente et notifications. |

| Provider Control Center | Tous les connecteurs API | Tester clé, état, modèle, quotas, coût, licence, région, dernier succès et fallback. |

19. Ordre d'intégration recommandé — zéro paiement initial

Lot 1 — socle gratuit permanent/local

1. FFmpeg + FFprobe pour le montage et le contrôle qualité.

2. Whisper/Faster-Whisper pour transcription et sous-titres.

3. ImageMagick/Sharp + OpenCV + PySceneDetect pour transformations et analyse vidéo.

4. OpenTimelineIO pour la timeline.

5. SearXNG + RSS + GDELT + Wikipedia/Wikidata + Hacker News pour recherche/veille.

6. Openverse + Wikimedia + Internet Archive + NASA + Pixabay (après obtention de clé) pour médias existants.

7. Argos/LibreTranslate pour traduction hors ligne.

8. Piper/Kokoro si licences des voix/modèles compatibles.

9. MCP Filesystem, Fetch, Playwright, Comfy MCP si ComfyUI est installé, video-editor-mcp, FF Montage.

Lot 2 — API hébergées avec quotas réellement gratuits

1. Pollinations : texte/image/vidéo/audio/transcription/embeddings/3D/MCP, en surveillant le solde Pollen.

2. Groq : texte et transcription dans les limites affichées au compte.

3. OpenRouter : uniquement modèles `:free`, limite 50 requêtes/jour sans achat.

4. Cloudflare Workers AI : 10 000 Neurons/jour partagés.

5. Gemini API : uniquement modèles explicitement gratuits et selon les règles d'âge, de région, de données et de quota du fournisseur ; pas de supposition de gratuité pour les modèles image.

6. OCR.Space : quota gratuit de 500 requêtes/jour.

7. DeepL API Free : activer uniquement si le compte affiche encore le quota gratuit requis.

Lot 3 — données sociales et publication

1. YouTube Data API + YouTube Analytics API pour chaîne connectée.

2. Meta Graph API / Instagram API / Threads API après permissions et revue.

3. Bluesky + Mastodon + Telegram + Discord en adaptateurs distincts.

4. TikTok Content Posting uniquement après audit/acceptation et conformité à son cas d'usage ; pas de TikTok Research API pour le produit commercial.

5. Reddit seulement avec autorisation écrite pour usage commercial.

6. X exclu du socle gratuit.

7. Postiz MCP reste optionnel et ultérieur ; le lancement garde la publication manuelle.

Lot 4 — cloud editing / crédits d'essai (ne pas bâtir le produit dessus)

Shotstack, JSON2Video, Creatomate, crédits Replicate ou autres offres one-shot : utiliser pour expérimenter, mais chaque pipeline doit avoir une alternative locale.

---

PARTIE D — règles techniques obligatoires

20. Registre central des fournisseurs

Chaque connecteur de l'application doit comporter ces champs :

`provider_id`, `provider_name`, `category`, `integration_type` (REST, SDK, MCP, local CLI, local library)

`official_docs_url`, `official_pricing_url`, `official_terms_url`, `license_url`

`auth_type`, `secret_reference` (référence vers secret manager, jamais la clé elle-même)

`free_status` (`FREE_LOCAL`, `FREE_QUOTA`, `TRIAL_ONLY`, `CONDITIONAL`, `PAID`, `PAUSED`, `UNVERIFIED`)

`free_limit_description`, `limit_reset_period`, `card_required_status`, `country_status`

`commercial_use_status`, `data_training_status`, `attribution_required`, `content_license_policy`

`supported_actions`, `supported_models`, `supported_input_types`, `supported_output_types`

`rate_limit`, `timeout_seconds`, `max_file_size`, `max_duration`

`last_verified_at`, `last_tested_at`, `last_success_at`, `health_status`, `error_message`

`fallback_provider_ids`, `priority`, `enabled_by_user`

La clé API doit être enregistrée côté serveur dans Cloudflare Worker Secrets ou un gestionnaire de secrets. Ne jamais l'exposer au navigateur, dans Firestore, dans Supabase ou dans les journaux.

21. Le sélecteur intelligent de moteurs

Quand l'utilisateur choisit « Générer », « Transcrire », « Traduire », « Monter », « Rechercher » ou « Publier », le système doit :

1. Déterminer la fonction requise et les formats compatibles.

2. Lister uniquement les fournisseurs marqués `FREE_LOCAL` ou `FREE_QUOTA` et `enabled_by_user=true`.

3. Exclure les fournisseurs dont la licence, l'autorisation commerciale ou la région n'est pas validée pour cette utilisation.

4. Vérifier état de santé, quota restant, limites de taille/durée, qualité disponible et temps estimé.

5. Proposer le moteur principal et les alternatives, sans basculer vers un service payant sans accord explicite.

6. Soumettre une tâche avec un identifiant unique, suivre l'état, stocker le résultat et enregistrer le fournisseur/modèle/versions utilisés.

7. En cas d'échec, basculer uniquement vers un fournisseur gratuit autorisé ; ne jamais déclencher silencieusement une facturation.

8. Afficher clairement « quota épuisé », « clé manquante », « approbation requise », « format incompatible », « fournisseur indisponible » ou « licence non vérifiée ».

22. Quatre règles essentielles pour le projet

**Aucun service payant ne doit être appelé automatiquement.** Le système doit échouer proprement lorsque les offres gratuites sont épuisées.

**Aucune API sociale ne donne accès à tout le réseau.** Les permissions, données privées et audits sont propres à chaque plateforme.

**Une API qui livre un média ne garantit pas que le média est réutilisable commercialement.** Enregistrer la licence de chaque ressource et le crédit exigé.

**Un MCP ne contourne pas les règles d'une API.** Il commande seulement les actions que l'utilisateur et le fournisseur autorisent.

---

Sources officielles et références de vérification

Pollinations API/MCP : https://gen.pollinations.ai/ ; https://github.com/pollinations/pollinations/tree/main/packages/mcp

Comfy MCP : https://github.com/Comfy-Org/comfy-mcp

MCP Video Gen : https://github.com/the-code-learner/MCP-video-gen

FFmpeg editor MCP : https://github.com/PlbKin190/video-editor-mcp

FFMontage : https://github.com/IsselSaizo/FFMontage

GDELT : https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/

YouTube Data API quotas : https://developers.google.com/youtube/v3/determine_quota_cost

YouTube Analytics : https://developers.google.com/youtube/analytics

Meta Insights : https://developers.facebook.com/docs/insights/

TikTok Content Posting : https://developers.tiktok.com/products/content-posting-api/

TikTok Research eligibility : https://developers.tiktok.com/products/research-api/

Reddit commercial restrictions : https://support.reddithelp.com/hc/en-us/articles/14945211791892-Developer-Platform-Accessing-Reddit-Data

Bluesky limits : https://bsky.network/docs/rate-limits/

Mastodon public API/search : https://docs.joinmastodon.org/client/public/ ; https://docs.joinmastodon.org/methods/search/

Telegram API : https://core.telegram.org/

Google Trends alpha : https://developers.google.com/search/apis/trends

Search Console API pricing : https://developers.google.com/webmaster-tools/pricing

PageSpeed API : https://developers.google.com/speed/docs/insights/v5/get-started

Gemini pricing : https://ai.google.dev/gemini-api/docs/pricing

Groq rate limits : https://console.groq.com/docs/rate-limits

OpenRouter free models : https://openrouter.ai/collections/free-models/

Openverse API : https://api.openverse.org/v1/

Pixabay API : https://pixabay.com/api/docs/

Unsplash API : https://unsplash.com/documentation

Pexels API (new key issuance paused) : https://www.pexels.com/api/

Freesound API : https://freesound.org/docs/api/

LibreTranslate : https://docs.libretranslate.com/

OCR.Space : https://ocr.space/ocrapi

Remotion license/pricing : https://www.remotion.dev/

JSON2Video free credits : https://json2video.com/pricing/

Note finale

Ce catalogue est volontairement plus large que les seuls générateurs. Il inclut les briques qui permettent de détecter une opportunité, la documenter, écrire un contenu, rechercher ou créer ses médias, monter la vidéo, ajouter l'audio et les sous-titres, exporter, publier, gérer les interactions et mesurer les résultats. Les offres d'essai ponctuelles, l'accès soumis à approbation et les licences non commerciales sont explicitement séparés des offres gratuites réellement exploitables.

ANNEXE 06 — Catalogue API/MCP médias V1

NO LIMITS MEDIA NETWORK — Catalogue étendu des API, MCP et moteurs multimédias

**État du catalogue : 29 novembre 2026**

**Objectif :** identifier les moteurs qui peuvent réellement créer, transformer, monter, rendre ou analyser des images, vidéos et sons dans NO LIMITS MEDIA NETWORK.

> **Important — pas de promesse impossible :** il n'existe pas de catalogue fini de « toutes les API qui existent », et aucune API gratuite ne garantit une génération illimitée. Les fournisseurs ajoutent/retirent des modèles, changent les quotas, les régions, les prix et les conditions. Ce document rassemble un inventaire large de fournisseurs et outils connus, mais chaque intégration doit être vérifiée dans son pays, son compte et son contrat avant activation. « API disponible » ne veut pas dire « gratuite », « sans carte », « disponible au Cameroun » ou « autorisée pour usage commercial ».

1. Les cinq fonctions différentes à ne pas confondre

1. **Génération IA** : crée une image, un clip vidéo, une voix, une musique ou un effet sonore depuis un prompt ou des références.

2. **Édition IA** : modifie une image/vidéo existante (inpainting, outpainting, suppression d'objet, changement de décor, style, extension, upscale, restyle).

3. **Montage / rendu déterministe** : assemble des médias, coupe, recadre, ajoute titres, sous-titres, transitions, pistes audio et exporte un MP4. Ce n'est pas forcément de l'IA.

4. **Compréhension / analyse** : transcrit, résume, détecte les scènes, objets, silences, moments forts, visages/voix avec les autorisations nécessaires.

5. **MCP** : interface d'outils pour qu'un agent pilote un service ou un logiciel. Un MCP n'est généralement ni un modèle ni un crédit gratuit. Il utilise souvent la même clé et la même facturation que l'API sous-jacente.

2. Génération et édition d'images — fournisseurs API

| Fournisseur / famille | Capacités utiles | Accès / statut à retenir | Remarques d'intégration |

|---|---|---|---|

| OpenAI Images / GPT Image | Texte-vers-image, édition avec image de référence, variations selon modèle | API commerciale ; quota/prix à vérifier sur le compte | Prévoir modération, stockage, formats PNG/JPEG/WebP et suivi de tâche |

| Google Gemini image / Imagen | Génération et édition multimodale selon modèles | API et disponibilité modèle/région à vérifier | Distinguer accès AI Studio, Vertex AI et quotas gratuits ; conditions différentes |

| xAI Grok Imagine | Image génération/édition ; gamme vidéo associée | API commerciale selon offre | Vérifier accès API effectif, prix, région et règles d'utilisation |

| Black Forest Labs FLUX | Génération, édition, variations ; modèles ouverts et hébergés | API hébergée payante ; certains poids disponibles en auto-hébergement sous licence propre | Ne pas confondre API BFL et poids open-source locaux |

| Stability AI | Stable Image, génération, édition, upscale et outils de contrôle | API commerciale / conditions de crédit | Très large gamme d'édition ; vérifier la version et la licence exacte du modèle |

| Adobe Firefly Services | Génération et opérations créatives via API | Accès soumis à compte développeur, entitlement et conditions Adobe | À examiner pour une chaîne de production commerciale et gestion des droits |

| Leonardo.Ai API | Génération, modèles personnalisés et capacités vidéo selon catalogue | API soumise à compte, crédits et limites | Vérifier endpoint, modèle et droit commercial dans les conditions |

| fal.ai | Passerelle vers de nombreux modèles image, vidéo et audio | Paiement à l'usage / crédits ; disponibilité par modèle | Un seul compte donne accès à de nombreux endpoints, mais chaque modèle a son schéma et son prix |

| Replicate | Catalogue de modèles hébergés, image/vidéo/audio | Paiement à l'usage ; modèles et déploiements variables | Versions épinglées, coût estimé avant exécution, polling/webhooks |

| Hugging Face Inference Providers | Modèles de génération et de traitement via partenaires | Crédits/conditions selon plan et fournisseur | Vérifier le fournisseur réel qui exécute le modèle |

| Cloudflare Workers AI | Modèles ouverts hébergés, dont génération d'images selon catalogue | Offre Free et payante, allocation limitée | Bonne intégration Worker ; ce n'est pas un service vidéo générative universel |

| Together AI | Inférence de modèles ouverts, y compris image selon catalogue | Tarification et disponibilité variables | Vérifier la liste de modèles image actuellement exposés |

| Runware | API multi-modèles image/vidéo/audio et outils média | Crédit / usage selon offre | Bon candidat de routage multi-modèles ; comparer coûts et politiques |

| Novita AI | API d'inférence de modèles ouverts et génération média | Crédit / paiement selon modèle | Vérifier modèles, régions, limites et licence |

| Segmind | API de modèles de génération et workflows média | Crédit / paiement selon modèle | Vérifier le catalogue réellement maintenu |

| SiliconFlow | API d'inférence, modèles image et texte selon catalogue | Conditions et régions variables ; certains modèles peuvent avoir des offres gratuites | Certains accès peuvent nécessiter vérification de compte ou région |

| Freepik / Magnific API | Génération/édition image, vidéo, audio, upscale et stock selon API | Offre payante/crédits ; nommage et migration de services à contrôler | Les API et domaines ont évolué ; vérifier les docs actuelles avant intégration |

| Ideogram | Génération image avec typographie ; accès API selon disponibilité officielle/partenaire | Ne pas présumer d'une API directe ouverte pour chaque plan | Peut être accessible par un fournisseur agrégateur ; tracer le fournisseur réel |

| Amazon Bedrock | Accès à plusieurs modèles image selon catalogue AWS | Facturation AWS, région et accès modèle | IAM, région, coûts, conformité et limites à configurer |

| Azure AI Foundry | Catalogue de modèles partenaires selon région | Facturation et accès Azure | Vérifier si le modèle image souhaité est déployable dans la région |

| Puter.js | Appels côté navigateur à plusieurs modèles, dont images | Modèle « user-pays » : usage imputé au compte utilisateur selon ses conditions | Ne pas présenter comme une API gratuite illimitée payée par l'application |

| Pollinations | Génération média via API selon modèle et mécanisme de crédits/clé | Quotas et accès évolutifs ; vérifier la clé et les conditions | Ne pas réutiliser d'anciens exemples keyless sans vérification |

Modèles / familles image à prendre en charge comme connecteurs interchangeables

FLUX (BFL et déploiements tiers), Stable Diffusion / SDXL, SD 3.x selon licence et disponibilité.

Imagen / Gemini Image, GPT Image, Grok Imagine Image.

Seedream (ByteDance via fournisseurs qui l'exposent), Nano Banana (Google via endpoints officiels ou agrégateurs), Ideogram, Recraft, Leonardo Phoenix/Lucid, Bria FIBO.

Modèles spécialisés : inpainting, outpainting, image-to-image, product photography, typography, vector/SVG, segmentation, pose/control, style transfer, relighting, background replacement.

**Règle produit :** le catalogue doit être dynamique et alimenté par des registres de modèles vérifiés. Ne pas coder en dur un nom de modèle comme s'il était éternel.

3. Génération vidéo IA — fournisseurs et routes possibles

| Fournisseur / famille | Capacités | Accès / statut à retenir | Remarques |

|---|---|---|---|

| Google Veo via Gemini/Vertex ou agrégateurs | Texte-vers-vidéo, image-vers-vidéo, audio natif selon version | Accès, quotas, région et prix variables | Séparer API Google officielle et disponibilité chez les revendeurs |

| Runway API | Génération et édition vidéo, modèles Runway, capacités image/audio selon catalogue | API commerciale, crédits et limites | Un endpoint/API peut exposer des modèles partenaires en plus de Runway |

| Kling AI | Texte/image/vidéo-vers-vidéo selon modèle | API et accès partenaires selon offre | Vérifier API officielle ou agrégateur ; ne pas promettre un accès universel |

| MiniMax / Hailuo | Texte/image-vers-vidéo, vidéo et audio selon modèle | API avec crédits et limites | Vérifier durée, résolution, prix et droits de sortie |

| Luma Dream Machine / Agents | Génération et extension vidéo depuis texte/images | API commerciale | Vérifier génération, API actuelle et facturation séparée des abonnements web |

| xAI Grok Imagine Video | Texte/image-vers-vidéo et édition selon version | API commerciale | Vérifier version et disponibilité de l'API |

| Alibaba Wan | Famille de modèles vidéo, parfois auto-hébergée ou exposée via agrégateurs | Accès dépend du modèle, fournisseur et licence | Les poids ouverts ne signifient pas API hébergée gratuite |

| ByteDance Seedance | Génération vidéo selon fournisseurs/agrégateurs | Disponibilité et conditions à vérifier | Ne pas supposer un endpoint public direct stable |

| fal.ai | Routage vers de nombreux modèles vidéo | Crédits/paiement à l'usage | Comparateur multi-modèle utile, chaque modèle a son tarif |

| Replicate | Modèles vidéo hébergés | Paiement à l'usage | Vérifier version, disponibilité et durée maximale |

| Leonardo.Ai API | Vidéo et image selon catalogue | API/credits | Confirmer modèle et paramètres courants |

| Higgsfield | Génération vidéo et modèles créatifs selon offre | Crédits/plan ; API/MCP selon offre | Vérifier si l'accès programmatique est officiellement activé |

| PiAPI | Passerelle vers plusieurs modèles vidéo/audio/image | Crédit et API | Vérifier provenance/licence et stabilité des endpoints |

| Kie.ai | Passerelle multi-modèles vidéo/audio/image | Crédit et API | Vérifier modèles et autorisations de redistribution |

| WaveSpeedAI | Catalogue multi-modèles image/vidéo/audio/3D | Crédit et API/MCP | Vérifier chaque modèle, prix et région |

| Runware | API unifiée multi-modèles | Crédit/usage | À comparer avec fal/Replicate et fournisseurs directs |

| Freepik/Magnific | Génération vidéo via API selon modèles | Payant/crédits | Vérifier le nom actuel du service et les limites |

| Amazon Bedrock / Azure AI Foundry | Certains modèles multimodaux selon catalogue et région | Cloud facturé, accès spécifique | Ne pas supposer que chaque modèle vidéo tiers est disponible |

Modèles vidéo à reconnaître dans le registre dynamique

Veo, Runway Gen, Kling, MiniMax/Hailuo, Luma Ray, Grok Imagine Video, Wan, Seedance, et tout modèle additionnel exposé par fal, Replicate, Runware, Leonardo, WaveSpeed, PiAPI ou autre route vérifiée.

**Important :** les modèles vidéo produisent généralement de courts clips, pas un long métrage monté automatiquement. Le produit doit générer des plans courts puis les assembler avec un moteur de montage.

4. Montage, assemblage, rendu et postproduction

Ce sont les moteurs qui feront réellement le montage, même quand les plans sont générés par des modèles différents.

| Outil | Type | Ce qu'il fait | Coût / statut général |

|---|---|---|---|

| FFmpeg | Logiciel libre local/serveur | Découpage, concaténation, codecs, audio, filtres, sous-titres, transcodage, extraction d'images | Gratuit, très puissant ; moteur de base recommandé |

| Remotion | Framework React vidéo | Crée des vidéos par code React et rend les scènes en MP4 | Framework utilisable gratuitement sous conditions de licence ; rendu cloud/entreprise peut coûter |

| Motion Canvas | Framework TypeScript | Animations programmatiques et scènes | Open source ; nécessite développement |

| Revideo | Framework vidéo TypeScript | Vidéo programmatique, animations et templates | Open source ; vérifier maturité et licence |

| Editly | Outil Node/FFmpeg | Montage déclaratif depuis configuration | Open source ; utile pour séquences simples |

| MoviePy | Bibliothèque Python | Montage, texte, images, audio et composition | Open source ; performances à mesurer |

| OpenCV | Bibliothèque vision | Traitement image/vidéo, tracking, filtres, analyse | Open source ; pas un éditeur complet clé en main |

| Blender | Suite 3D et montage | Animation, rendu 3D, compositing et séquences | Gratuit/open source ; lourd sur PC modeste |

| Shotstack | API cloud de montage/rendu | Timeline JSON, composition et rendu | Service payant avec éventuels essais/crédits ; pas illimité |

| Creatomate | API cloud/template | Rendu vidéo/image depuis templates ou JSON | Service payant/crédits ; MCP disponible selon documentation |

| JSON2Video | API cloud/template | Génération vidéo depuis JSON et templates | Service payant, essais/credits éventuels ; MCP/CLI disponibles |

| Cloudinary Video | API média | Upload, transformation, recadrage, livraison, optimisation | Offre avec quotas ; ne remplace pas un modèle vidéo génératif |

| Mux | Infrastructure vidéo | Ingestion, encodage, diffusion, clipping selon produits | Facturation à l'usage ; pas un générateur IA généraliste |

| OpusClip | Clipping IA | Transforme vidéos longues en clips courts | Offre/limites à vérifier ; API à vérifier selon plan |

| IMG.LY CE.SDK | SDK éditeur intégré | Éditeur créatif intégré dans une application | Licence commerciale à vérifier ; API/SDK/MCP selon offre |

| Plainly | API vidéo/template | Rendu à partir de templates After Effects | Payant |

| Bannerbear | API templates | Images et vidéos de marque depuis modèles | Payant/crédits |

| Placid | API templates | Images, PDF et vidéos automatisés | Payant |

| Rendi | API FFmpeg hébergée | Exécute des opérations FFmpeg dans le cloud | Free tier/limites à vérifier |

| HyperFrames | Framework open source | Vidéos HTML rendues par code | Gratuit côté framework ; infrastructure à fournir |

| Diffusion Studio | Éditeur orienté agents | Analyse, découpe, transcription et édition assistée | Vérifier licence, intégrations et état du projet |

| CapCut / DaVinci Resolve / Kdenlive / Shotcut | Applications desktop | Montage manuel ou semi-automatisé | Ne sont pas automatiquement des API/MCP intégrables ; export manuel possible |

Pipeline de montage recommandé pour NO LIMITS

1. Générer ou importer les plans vidéo et images.

2. Télécharger immédiatement les sorties temporaires des fournisseurs et les copier dans R2/local, car certaines URLs expirent.

3. Transcrire l'audio et détecter les scènes/silences.

4. Créer une timeline structurée (JSON interne) : pistes vidéo, audio, voix, musique, sous-titres, titres, transitions, effets, format et durée.

5. Prévisualiser une version basse résolution.

6. Rendre le MP4 final avec FFmpeg sur le PC ou avec Remotion si animation typographique avancée.

7. Vérifier automatiquement codec, dimensions, durée, volume audio, sous-titres et fichier final.

8. Exporter les variantes 9:16, 16:9, 1:1 et 4:5, sans publier automatiquement.

Pour le PC Windows 11 avec 16 Go RAM et GPU intégré : commencer par FFmpeg CPU, rendu proxy 720p, files de tâches et limites de concurrence. Ne pas exécuter plusieurs générations/rendus lourds simultanément.

5. Images : édition, upscale, détourage, restauration et analyse

**Upscale / restauration :** Real-ESRGAN, SwinIR, waifu2x (cas illustratif), Topaz API/Video AI selon offre, Magnific/Freepik API, modèles d'upscale de fal/Replicate/Runware.

**Suppression d'arrière-plan / segmentation :** remove.bg API, PhotoRoom API, Clipdrop API selon disponibilité, BRIA RMBG, rembg, SAM/SAM2 et modèles de segmentation hébergés.

**Inpainting / outpainting / effacement :** OpenAI Images, Gemini image, Stability AI, FLUX Kontext/édition selon endpoint, Adobe Firefly, fal/Replicate.

**Vectorisation :** Recraft/Ideogram ou outils de vectorisation dédiés ; potrace et vtracer en local pour certains cas.