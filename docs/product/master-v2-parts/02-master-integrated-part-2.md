1. `Search` : médias externes ;
2. `Generate` : génération d'image, uniquement si modèle et quota disponibles ;
3. `Edit` : recadrage, redimensionnement, filtres non destructifs, texte, masques simples ;
4. `Thumbnail` : compositions et variantes ;
5. `Brand Kit` : logos fournis, palettes, polices, styles et règles de marque.

### Recherche média
Champs : mot-clé, type, ratio, licence souhaitée, usage (commercial/non commercial), fournisseur, langue, attribution requise. Résultat : miniature, auteur, source, licence, attribution, lien original, possibilité de télécharger, restrictions connues.

Le bouton `Add to project` vérifie les métadonnées obligatoires. Si licence inconnue ou restrictive, le média reste `UNVERIFIED` et ne peut pas être inclus dans un export marqué « prêt pour usage commercial ».

### Génération d'image
Champs : prompt, negative prompt si modèle le permet, ratio, résolution, style, nombre d'images, modèle, seed si disponible. Avant génération : afficher quota estimé/risque de coût. Après génération : stocker le prompt, le modèle, l'heure, l'image et le statut du droit d'usage selon le modèle. Ne pas promettre un droit commercial supérieur à celui de la licence du fournisseur/modèle.

### Édition image
Actions : crop, fit/fill, rotate, resize, brightness/contrast/saturation, overlay text, background removal si fournisseur disponible. Édition non destructive : conserver l'original et créer une nouvelle version.

# 17. Video Studio — montage progressif, réel et limité

**Routes :** `/app/video`, `/app/projects/:projectId/video`.

### MVP de l'éditeur
- preview player ;
- timeline simple ;
- une piste vidéo principale ;
- une piste audio ;
- piste sous-titres ;
- import de médias ;
- trim in/out ;
- split ;
- déplacer les clips ;
- ajouter image, vidéo, audio, texte et sous-titre ;
- régler volume ;
- fade-in/fade-out simples ;
- format d'export 9:16, 16:9 ou 1:1 ;
- file de rendu locale.

### Version avancée après validation MVP
- pistes supplémentaires ;
- keyframes simples ;
- transitions ;
- titres animés ;
- waveform ;
- audio ducking ;
- presets sous-titres ;
- rendu par lots.

### Panneau de propriétés
Clip, position, durée, début, fin, échelle, recadrage, rotation, volume, vitesse (avec limites), fondu, sous-titre associé.

### Timeline
Chaque clip possède un `timelineItemId`, `assetId`, `trackId`, `startMs`, `endMs`, `sourceInMs`, `sourceOutMs`, `order`, `transform`, `audioSettings`. Les déplacements doivent snapper sur des repères configurables. Undo/redo couvre les changements locaux de timeline.

### Aperçu
L'aperçu est à résolution réduite lorsque le PC est modeste. Il ne doit pas charger toutes les sources en qualité maximale. Un bouton `Proxy mode` peut générer des proxies plus légers.

### Export
Paramètres : conteneur MP4, H.264, audio AAC si le build FFmpeg le permet, résolution, fps, ratio, débit, nom, dossier local. Les presets doivent être basés sur des consignes de plateforme confirmées et datées, pas une promesse universelle d'acceptation.

### Protection du PC
Sur la machine de départ (Windows 11, 16 Go RAM, CPU Intel Core 5 et iGPU), éviter le rendu simultané, le 4K et les effets lourds. Limiter à un job de rendu, autoriser pause/annulation, surveiller espace disque et RAM, utiliser un proxy 720p pour l'aperçu et exporter en 1080p si les sources/performances le permettent.

# 18. Audio Studio

**Route :** `/app/audio` et `/app/projects/:projectId/audio`.

### Import et enregistrement
Import MP3, WAV, M4A, AAC, FLAC selon prise en charge du navigateur/worker. Enregistrement microphone via permission explicite du navigateur et indicateur visible.

### Transcription
Champs : fichier, langue auto/manuelle, diarization (option future), timestamps, modèle, niveau de qualité. Résultat : texte segmenté avec début/fin, confidence si fournie, locuteur si pris en charge. L'utilisateur corrige le texte et exporte TXT/SRT/VTT.

### Audio cleanup
Actions non destructives : trim, normalize, noise-reduction si module local disponible, fade, volume, séparation voix/musique seulement si une implémentation validée est connectée.

### TTS / voix
Fonction optionnelle. Toujours afficher le fournisseur, la licence de la voix, les limites et l'éventuelle restriction sur la clonage vocal. Le clonage d'une voix réelle nécessite autorisation explicite vérifiable. Le MVP n'inclut pas la copie d'une voix d'une personne sans consentement.

### Music & SFX
Bibliothèque d'assets utilisateur et médias externes. La licence doit être attachée à l'asset avant export.

# 19. Repurposing Studio

**Route :** `/app/repurpose`.

### Entrée
Importer un fichier local ou sélectionner un contenu existant. Les contenus externes ne sont importés que si l'utilisateur dispose des droits ou d'une autorisation adéquate.

### Analyse
Transcrire, détecter les sections, repérer les moments clés, produire une liste de clips candidats avec timecodes. Les propositions restent des suggestions : aucune coupe automatique irréversible.

### Générer des variantes
Choisir plateforme, ratio, durée cible, langue, ton, CTA, type de livrable (clip, carrousel, citation, teaser, post). Le moteur produit une nouvelle ressource dérivée et garde un lien vers l'original.

### Comparaison
Tableau côte à côte : hook, durée, texte, ratio, scènes, assets, checklist, statut. Actions : dupliquer, modifier, envoyer au montage, exporter.

# 20. Platform Intelligence

**Route :** `/app/platforms`.

Les profils de plateforme sont une base de règles éditables avec champs `sourceUrl`, `verifiedAt`, `version`, `region`, `contentType`, `maxDuration` si officiel, `ratioRecommendations`, `fileSpecs`, `captionLimit`, `hashtagLimit`, `thumbnailRules`, `specialNotes`.

### Format Optimizer
Entrée : master content, plateforme cible, type de contenu. Sortie : recommandation de ratio, recadrage, durée, sous-titres, zone de sécurité, version de description et checklist. Chaque règle affiche sa source et la date de vérification.

Ne pas conserver de limite de durée ou de spécification technique comme constante immuable : certaines changent selon le compte, le pays, le produit, l'appareil ou le type de publication.

### Checklist de publication manuelle
- bon compte ouvert ;
- vidéo/visuel correct ;
- ratio et durée revus ;
- texte/caption relu ;
- hashtags validés ;
- musique et médias vérifiés ;
- miniature revue ;
- options de visibilité et commentaires contrôlées ;
- publication effectuée par le créateur ;
- URL réelle de la publication saisie dans l'application.

# 21. Metadata & Engagement Lab

**Routes :** `/app/engagement`, `/app/engagement/:projectId`.

Outils :
- Title Generator ;
- Description Builder ;
- Keywords / Hashtag Research ;
- CTA Generator ;
- Engagement Question Generator ;
- Comment Reply Drafts ;
- Thumbnail Text Lab.

### Champs communs
Plateforme, langue, intention, ton, audience, contenu approuvé, mots à inclure, mots à éviter, nombre de variantes. Les variantes doivent être générées depuis la version finale du script et non depuis une idée ancienne.

### Vérifications
- longueur conforme à une règle datée si elle est connue ;
- mots-clés pertinents sans bourrage ;
- aucune affirmation inexistante ;
- aucun engagement artificiel trompeur ;
- aucune incitation au spam ;
- question d'engagement compréhensible et liée au sujet.

# 22. Experiments

**Route :** `/app/experiments`.

Chaque expérience contient hypothèse, variable testée, version A, version B, audience, période, métrique principale, métriques secondaires, taille d'échantillon souhaitée, résultats observés et conclusion.

MVP : suivi manuel. Aucune publication automatique ni test A/B intégré aux plateformes. Le logiciel doit avertir si l'échantillon est trop faible pour conclure.

# 23. Performance Intelligence

**Route :** `/app/performance`.

### Saisie manuelle
Champs par publication : plateforme, compte, URL, date/heure, durée, vues, portée si disponible, likes, commentaires, partages, sauvegardes, abonnés gagnés, clics, temps de visionnage, taux de rétention, revenu si volontairement saisi, notes.

Pour chaque métrique : préciser la définition de la plateforme et la provenance (`manual`, `youtube_analytics`, etc.). Ne jamais comparer deux métriques dont les définitions diffèrent sans avertissement.

### Scorecard post-publication
Compare l'objectif initial aux résultats. Résume hook, durée, sujet, format, engagement et rétention lorsque les données existent. Sépare corrélation et causalité. Génère 1–3 apprentissages testables, pas des vérités universelles.

### Connexion Analytics
Option future en lecture seule, uniquement après OAuth de l'utilisateur et vérification des scopes. L'application ne doit demander que les autorisations nécessaires.

# 24. Publication Pack / Export Center

**Routes :** `/app/exports`, `/app/exports/:packId`.

### Contenu d'un pack
- master export vidéo/image/audio ;
- variantes spécifiques aux plateformes ;
- thumbnail ;
- titre ;
- description ;
- hashtags/keywords ;
- CTA ;
- question d'engagement ;
- sous-titres SRT/VTT ;
- script approuvé ;
- checklist plateforme ;
- inventaire des médias ;
- licences et attributions ;
- sources de recherche ;
- profil de format versionné ;
- notes de publication.

### Actions
`Build Pack`, `Validate Pack`, `Download ZIP`, `Download individual files`, `Mark as manually published`, `Add publication URL`, `Add results`.

### Validation du pack
Bloquer le badge `READY` si : média manquant, export en échec, licence critique inconnue, sous-titre invalide, format non vérifié ou ressource requise non sauvegardée. Les avertissements non bloquants restent visibles.

### Publication manuelle
L'utilisateur doit confirmer qu'il a lui-même publié. L'application n'ouvre pas une session sociale cachée et ne clique pas à sa place.

# 25. Campaign Factory

**Route :** `/app/campaigns`.

Une campagne regroupe plusieurs contenus autour d'un objectif. Champs : nom, objectif, dates, audience, thème, plateforme(s), fréquence indicative, contraintes, contenus associés.

Vue calendrier éditorial : dates prévues et statut (`idea`, `script`, `production`, `ready`, `published`, `measured`). Un contenu non terminé ne peut pas être marqué « publié » sans confirmation.

Actions : créer calendrier, ajouter contenu, répartir les formats, dupliquer semaine, exporter calendrier CSV/PDF, archiver la campagne.

# 26. Content Universe

**Route :** `/app/content-universe`.

Visualisation des relations entre sujets, scripts, clips, séries, campagnes et publications. Vue graphe 2D par défaut. La 3D peut être activée sur grand écran uniquement si elle apporte un vrai bénéfice. Chaque nœud est cliquable et ouvre sa ressource. Filtres par projet, plateforme, date et thème.

# 27. Library

**Route :** `/app/library`.

Types d'éléments : média original, proxy, miniature, waveform, transcript, script, modèle, brand asset, export, source web, fichier de licence.

Filtres : type, projet, date, fournisseur, statut du droit, licence, taille, format. Les assets non vérifiés sont visibles avec un badge clair.

Actions : prévisualiser, renommer, taguer, relier, télécharger, remplacer en créant une version, archiver. La suppression doit vérifier les références avant action.

# 28. Integration Hub

**Route :** `/app/integrations`.

### Onglets
- AI Providers ;
- Search & Research ;
- Media Sources ;
- Speech & Audio ;
- Social Read/Analytics ;
- Storage & Infrastructure ;
- Developer MCP (admin/dev only).

Pour chaque intégration, afficher : statut, rôle, URL de la documentation officielle, date de dernière vérification, région, méthode d'authentification, scopes, quotas, consommation, date de reset si connue, restrictions commerciales, exigences de carte bancaire, exigences d'âge/compte quand elles sont publiées, test de connexion et messages d'erreur.

Le bouton `Test` appelle un endpoint backend minimal non destructif. `Disconnect` révoque si possible le jeton et supprime le secret stocké côté serveur. `Usage` n'affiche pas un quota non retourné ou non confirmé.

# 29. Settings

Sections : profil, préférences, marque/brand voice, langues, ratios par défaut, stockage, worker local, confidentialité, intégrations, exports, sécurité, raccourcis, accessibilité, suppression de données.

Paramètres globaux :
- `No paid providers` activé par défaut ;
- `Allow external AI` activé seulement pour les fournisseurs autorisés ;
- `Require confirmation before external upload` activé ;
- `Local worker only` option ;
- `Performance mode` ;
- conservation d'historique ;
- export de compte ;
- demande de suppression.

---

# PARTIE IV — PARCOURS DE BOUT EN BOUT

## 30. Parcours A : idée vers Short Video prêt à publier

1. Dashboard → `New Project` → `SHORT_VIDEO`.
2. Saisir thème, plateforme, langue, but et contraintes.
3. Trend Radar : lancer une recherche et enregistrer 3–5 sources utiles.
4. Opportunity Generator : générer des idées, ouvrir la scorecard, choisir une opportunité.
5. Hook Lab : générer des ouvertures, choisir une version et modifier le texte.
6. Script Studio : créer le script, vérifier les assertions et l'approuver.
7. Storyboard : convertir les blocs en scènes, vérifier durée et assets.
8. Visual Studio : importer les médias ou rechercher des assets avec licence vérifiée.
9. Video Studio : assembler, ajouter sous-titres, prévisualiser, exporter.
10. Platform Intelligence : choisir le profil et valider la checklist.
11. Engagement Lab : produire titre, description, CTA, hashtags et question.
12. Export Center : construire, valider et télécharger le Publication Pack.
13. Publier manuellement depuis le site de la plateforme.
14. Renseigner URL et résultats réels dans Performance.
15. Ajouter une leçon testable pour un prochain contenu.

À chaque étape, l'utilisateur peut revenir sans perdre le travail. Si un service externe est indisponible, le workflow continue avec les fonctions manuelles.

## 31. Parcours B : vidéo longue vers clips et contenus dérivés

1. Importer la source dont l'utilisateur possède les droits.
2. Calculer taille, durée, format et empreinte du fichier.
3. Générer un proxy léger local si nécessaire.
4. Transcrire localement ou avec un fournisseur actif.
5. Corriger la transcription.
6. Détecter des segments candidats avec timecodes et justification.
7. Choisir un segment ; définir hook, ratio et durée.
8. Générer une version de script / captions sans déformer l'idée.
9. Créer un nouveau montage relié à la source parent.
10. Exporter un pack distinct par plateforme.

## 32. Parcours C : campagne de contenu

1. Créer une campagne et décrire l'objectif.
2. Définir 3 à 5 piliers éditoriaux.
3. Générer une matrice de sujets.
4. Sélectionner les sujets et les convertir en projets enfants.
5. Planifier des dates indicatives dans le calendrier.
6. Produire et exporter chaque contenu séparément.
7. Publier manuellement et saisir les URL/résultats.
8. Produire un bilan de campagne avec les lacunes de données explicites.

## 33. Parcours D : audio ou musique vers clip/visualizer

1. Importer audio original avec droits déclarés.
2. Obtenir durée, canaux, sample rate et waveform.
3. Ajouter des marqueurs (intro, refrain, couplet, outro) manuellement ou par détection assistée.
4. Créer un storyboard d'images/vidéos selon l'ambiance.
5. Ajouter captions ou paroles fournies par l'utilisateur ; ne pas inventer de paroles protégées.
6. Monter des scènes sur la timeline.
7. Vérifier les droits sur chaque élément visuel et sonore.
8. Exporter MP4 selon le ratio cible.

---

# PARTIE V — MOTEUR IA ET CONTRATS DE GÉNÉRATION

## 34. Architecture de routage IA

Le frontend ne choisit jamais directement un modèle par clé API. Il demande une tâche métier au backend. Le backend sélectionne un fournisseur selon : disponibilité, autorisation, tâche, langue, qualité, budget restant, politique de données et quota.

Ordre de décision :
1. la tâche est-elle autorisée ?
2. les données peuvent-elles quitter l'appareil ?
3. fournisseur autorisé et `ACTIVE` ?
4. modèle adapté à la tâche et la langue ?
5. quota disponible ?
6. prix estimé égal à zéro ou inférieur au plafond explicitement autorisé ?
7. réponse structurée prise en charge ?
8. fallback autorisé ?

Si aucune condition ne passe, proposer un mode manuel ou local. Ne pas appeler un fournisseur payant en cachette.

## 35. Catalogue de tâches IA

| `taskType` | Entrée | Sortie exigée | Contrôle |
|---|---|---|---|
| `topic_research_summary` | sources sélectionnées | résumé, faits, inconnues, citations | chaque fait renvoie à une source |
| `idea_generation` | brief, contraintes | liste d'idées typées | pas de promesse de viralité |
| `opportunity_scoring` | idée + critères | sous-scores + explications | justification lisible |
| `hook_generation` | angle et audience | hooks structurés | non trompeurs |
| `script_generation` | brief, hook, sources | script sectionné | assertions étiquetées |
| `script_revision` | texte, commande | texte révisé + changelog | sens conservé selon commande |
| `claim_check` | assertions + sources | statut par assertion | pas de verdict sans preuves |
| `storyboard_generation` | script approuvé | scènes JSON | durée estimative |
| `asset_prompt_generation` | scène/brief | prompts visuels | pas de copie d'un style protégé vivant |
| `transcription` | média audio | segments horodatés | langue/confidence si disponible |
| `clip_detection` | transcription + durée | segments et timecodes | sélection manuelle finale |
| `repurpose` | source et plateforme | variante dérivée | source parent liée |
| `metadata_generation` | contenu final | titre/description/tags/CTA | aucun fait absent du contenu |
| `performance_insight` | métriques réelles | hypothèses testables | incertitude explicite |

## 36. Schémas JSON attendus

### 36.1 Génération d'idées
```json
{
  "taskType": "idea_generation",
  "language": "en",
  "ideas": [
    {
      "id": "idea_01",
      "workingTitle": "string",
      "audienceProblem": "string",
      "angle": "string",
      "hookDraft": "string",
      "contentPromise": "string",
      "outline": ["string"],
      "format": "SHORT_VIDEO",
      "estimatedDurationSeconds": 45,
      "assetsNeeded": ["string"],
      "effort": "low",
      "sourceIds": [],
      "unknowns": ["string"],
      "confidence": "medium"
    }
  ],
  "warnings": []
}
```

### 36.2 Scorecard
```json
{
  "taskType": "opportunity_scoring",
  "overallScore": 0,
  "dimensions": [
    {"name": "clarity", "score": 0, "reason": "string", "evidence": [], "confidence": "low"}
  ],
  "unknowns": ["string"],
  "recommendation": "test|revise|hold",
  "notAGuarantee": true
}
```

### 36.3 Script
```json
{
  "taskType": "script_generation",
  "title": "string",
  "language": "en",
  "targetDurationSeconds": 60,
  "sections": [
    {
      "id": "section_01",
      "type": "hook|setup|beat|proof|payoff|cta",
      "text": "string",
      "estimatedDurationSeconds": 5,
      "sourceIds": [],
      "claims": [
        {"text": "string", "status": "supported|partial|unsupported|opinion|needs_update", "sourceIds": []}
      ]
    }
  ],
  "productionNotes": [],
  "warnings": []
}
```

### 36.4 Storyboard
```json
{
  "taskType": "storyboard_generation",
  "scenes": [
    {
      "sceneNumber": 1,
      "scriptBlockIds": ["section_01"],
      "durationSeconds": 5,
      "shotType": "closeup|wide|screen|broll|graphic|text",
      "visualDescription": "string",
      "onScreenText": "string",
      "voiceOver": "string",
      "assetSearchTerms": ["string"],
      "transition": "cut",
      "notes": []
    }
  ]
}
```

### 36.5 Metadata
```json
{
  "taskType": "metadata_generation",
  "platform": "youtube",
  "variants": [
    {
      "title": "string",
      "description": "string",
      "hashtags": ["string"],
      "keywords": ["string"],
      "cta": "string",
      "engagementQuestion": "string",
      "warnings": []
    }
  ]
}
```

## 37. Politique de qualité IA

- Réponse non JSON ou schema invalide : tenter une réparation une fois ; sinon afficher l'erreur et garder le brouillon précédent.
- Une sortie factuelle sans sources n'est pas un résultat de recherche vérifiée.
- Une réponse qui invente une source est rejetée.
- Un score sans raisons est rejeté.
- Une génération doit inclure un ID de version de prompt.
- Les appels IA sont dédupliqués par `idempotencyKey` lorsque c'est possible.
- Les données personnelles ou fichiers complets ne sont pas envoyés si un extrait suffit.
- Les données confidentielles ne sont pas envoyées à un fournisseur dont les conditions d'utilisation des données sont inconnues.

---

# PARTIE VI — REGISTRE DES API : ÉTAT DOCUMENTAIRE AU 29 NOVEMBRE 2026

## 38. Comment lire les statuts

`CANDIDATE` signifie : documentation publique trouvée, mais pas test du compte.  
`CONDITIONAL` signifie : quota, clé, validation, licence, carte ou région doit être confirmé.  
`RESTRICTED` signifie : une restriction explicite empêche l'activation dans la situation visée.  
`NOT MVP` signifie : techniquement possible, mais hors du premier périmètre.  
`UNAVAILABLE` signifie : information officielle indiquant que l'accès nouveau est suspendu ou que le service ne peut pas être utilisé comme prévu.

Les quotas peuvent changer. Le registre doit être revérifié avant chaque mise en production et au minimum tous les 30 jours.

## 39. Modèles IA et inférence

| Fournisseur | Usages | Coût/quotas vérifiés | Conditions / limites | Décision |
|---|---|---|---|---|
| Cloudflare Workers AI | LLM, classification, Whisper/STT, modèles image du catalogue | Allocation gratuite annoncée : 10 000 Neurons/jour ; au-delà, Workers Paid et facturation selon le tarif courant | quotas par modèle et compte ; vérifier le modèle exact et les données envoyées ; Worker Free a des limites CPU | `CANDIDATE` principal pour tests limités |
| Groq API | génération texte, STT/TTS selon le catalogue | limites par modèle et organisation ; RPM/RPD/TPM/TPD visibles dans la console et headers | ne pas figer les chiffres d'un modèle dans le code ; 429 doit déclencher backoff | `CONDITIONAL` secondaire |
| Gemini API / Google AI Studio | génération multimodale et texte | un free tier existe pour certains modèles ; les limites précises varient | les conditions officielles consultées exigent 18 ans minimum pour utiliser l'API/AI Studio et interdisent l'usage dans un API client destiné ou susceptible d'être utilisé par des moins de 18 ans ; contenus du free tier utilisés pour améliorer les produits | `RESTRICTED` dans ce contexte ; ne pas intégrer ni contourner |
| Hugging Face Inference Providers | accès à divers modèles hébergés | documentation courante consultée : aucun crédit inclus pour le compte Free ; paiement/crédit requis pour l'inférence distante | ne pas confondre poids de modèle téléchargeable et hébergement gratuit | `NOT MVP` pour zéro budget |
| OpenAI API | génération et modèles multimodaux | API facturée à l'usage ; abonnement ChatGPT distinct | pas de dépendance gratuite à présumer | `NOT MVP` |
| Anthropic API | génération et outils | facturation à l'usage selon plan | pas de free tier durable à supposer | `NOT MVP` |
| Modèles locaux via Ollama / llama.cpp | génération texte locale | pas de frais API ; coût électrique et ressources locales | 16 Go RAM et iGPU : modèles quantifiés modestes uniquement, vitesse et qualité variables | `CANDIDATE` expérimental |

### Décision de routage initiale

1. fonctions déterministes locales avant IA ;
2. Workers AI uniquement après test d'un modèle précis et vérification du quota ;
3. Groq comme fournisseur alternatif seulement après acceptation des conditions et test réel ;
4. modèles locaux pour tâches courtes si le PC reste réactif ;
5. fournisseurs facturés toujours bloqués tant qu'un plafond et une approbation explicite n'existent pas.

## 40. Recherche web et extraction

| Fournisseur | Apport | Gratuité documentée | Restrictions | Décision |
|---|---|---|---|---|
| Tavily Search / Extract / Research | recherche web conçue pour agents, extraction structurée | 1 000 crédits par mois, sans carte bancaire selon la page officielle consultée | endpoints consomment des crédits différents ; surveiller la consommation et la date de renouvellement | `CANDIDATE` |
| Exa Search / Contents / MCP | recherche sémantique et contenu de pages | forfait Starter affiché à 10 USD de crédits/mois et accès MCP ; pas de moyen de paiement requis affiché sur la page consultée | crédits mensuels limités ; les tâches de recherche approfondie peuvent consommer plus | `CANDIDATE` |
| Firecrawl | scrape contrôlé, crawl, map, search | 1 000 crédits/mois, sans carte bancaire ; tarif par page/requête selon endpoint | respecter robots, CGU et restrictions de pages ; une erreur HTTP peut tout de même consommer un crédit dans certains cas | `CANDIDATE` |
| Brave Search API | résultats web, actualités, images | 5 USD de crédits gratuits/mois | pas de plan gratuit autonome ; la FAQ indique qu'une carte bancaire est nécessaire même si le prépaiement est à zéro | `CONDITIONAL`, pas prioritaire pour utilisateur sans carte |
| GDELT | suivi mondial de médias et événements publics | accès aux endpoints documentés sans abonnement API indiqué | couverture et qualité variables ; pas de garantie de disponibilité ; stocker les URL et timestamps | `CANDIDATE` après test |
| Google Trends API | données de tendance de recherche | programme alpha, candidature requise | pas d'accès public garanti ; ne pas en faire une dépendance | `RESTRICTED / ALPHA` |
| Wikipedia / Wikimedia APIs | connaissance générale, métadonnées, catégories | accès public documenté | ne pas utiliser comme source unique d'un fait actuel ; conserver les licences des médias | `CANDIDATE` |

### Politique de recherche

Le moteur doit favoriser plusieurs sources indépendantes, date récente et source primaire. Il ne doit pas copier l'intégralité d'articles protégés. Les résumés doivent rester brefs et référencer les URL. Si la page est inaccessible, il doit indiquer `content_not_retrieved`, pas inventer un contenu à partir du titre.

## 41. Photos, vidéos, illustrations et médias ouverts

| Source | Types | État / quotas | Droits et contraintes | Décision |
|---|---|---|---|---|
| Openverse | photos, images, audio/vidéo indexés | API décrite comme gratuite pour utilisateurs anonymes et enregistrés ; limites et profondeur de pagination s'appliquent | vérifier la licence de chaque œuvre ; les conditions disent que l'utilisateur doit vérifier ses droits ; des frais peuvent être envisagés pour usages commerciaux ou charge élevée | `CANDIDATE` avec registre de licence |
| Wikimedia Commons | photos, audio, vidéo, illustrations | API MediaWiki publique | la licence varie fichier par fichier ; enregistrer l'auteur, la licence, le lien et l'attribution | `CANDIDATE` |
| Unsplash API | photos | mode Demo : 50 requêtes/heure ; jusqu'à 1 000/heure après approbation Production | obligations d'attribution, hotlinking des URLs retournées et notification de téléchargement ; règles spécifiques de l'API | `CONDITIONAL` |
| Pixabay API | photos, illustrations, vidéos | documentation annonce 100 requêtes/60 secondes et cache obligatoire 24 h | pas de téléchargement massif ; afficher l'origine dans les résultats ; les URL photo ne sont pas à hotlinker durablement | `CONDITIONAL` jusqu'au test de création de clé et aux vérifications de licence |
| Pexels API | photos/vidéos | le centre d'aide officiel consulté le 28 nov. 2026 dit que l'émission de nouvelles clés API est actuellement suspendue | anciens détenteurs de clés éventuellement différents ; ne pas promettre une nouvelle clé | `UNAVAILABLE` pour nouvelle clé à cette date |
| Assets personnels | photos/vidéos/audio fournis par l'utilisateur | disponible localement | l'utilisateur doit déclarer avoir les droits ; garder une trace de cette déclaration | `ACTIVE` local |

### Contrat licence obligatoire

Chaque asset doit stocker : `provider`, `providerAssetId`, `sourceUrl`, `creatorName`, `licenseName`, `licenseUrl`, `commercialAllowed`, `attributionText`, `modificationsAllowed`, `redistributionAllowed`, `retrievedAt`, `proofSnapshotUrl` si utile, `verificationStatus`, `notes`.

`commercialAllowed` n'est jamais déduit du mot « free », « royalty-free » ou d'une simple page de résultats. Un contrôle humain reste nécessaire pour les assets non standards.

## 42. APIs de plateformes sociales et analytics

| Plateforme | Fonction API envisageable | Limites principales | Usage retenu |
|---|---|---|---|
| YouTube Data API | chercher vidéos/canaux publics, métadonnées, playlists, commentaires selon scopes | quota par projet ; doc consultée : 100 `search.list`/jour et 10 000 unités/jour pour la plupart des autres méthodes ; toutes les requêtes consomment du quota | recherche limitée et lectures publiques si clé active |
| YouTube Analytics API | rapports privés du canal autorisé | OAuth 2.0 et scopes de lecture ; dépend de l'accès de l'utilisateur | phase ultérieure, lecture seule |
| TikTok Content Posting API | dépôt direct ou en brouillon | scope `video.publish`, OAuth, contrôle UX ; client non audité limité aux contenus privés | hors MVP ; publication manuelle uniquement |
| Instagram Graph API | insights et publication pour comptes compatibles | type de compte, permissions, app review et exigences Meta à vérifier avant activation | hors MVP |
| Reddit Data API | lire des données Reddit | usage commercial interdit sans permission préalable et contrat selon la politique officielle consultée | ne pas intégrer pour un produit commercial sans accord écrit |
| Bluesky AT Protocol | lire/écrire selon endpoints et authentification | limites par service, PDS et endpoint ; les quotas évoluent | éventuel module communautaire, non nécessaire au MVP |
| Mastodon API | lire/écrire avec OAuth | quotas dépendants de l'instance ; documentation indique par défaut 300 appels / 5 minutes par compte/IP sur les instances Mastodon standard | expérimental ; respecter les limites de chaque serveur |
| Telegram Bot API | notifier l'utilisateur ou gérer un bot communautaire | limites d'envoi ; environ 30 messages/s en diffusion gratuite, restrictions par chat/groupe | notification future, pas analytics de contenu |
| Discord API | bots et communauté | limites globales et par route ; lire les headers de limite plutôt que coder une valeur fixe | notification/communauté future |
| X API | lecture/écriture/analytics | disponibilité et prix dépendent du plan courant ; ne pas supposer une API gratuite utilisable | `NOT MVP`, réévaluer plus tard |

### Règle sociale

Aucune API de publication sociale ne doit être connectée au premier MVP. Les éléments sociaux ne servent qu'à la recherche autorisée, à la lecture d'analytics avec consentement et à la génération de fichiers que le créateur publiera lui-même.

## 43. Traitement local, formats et moteurs multimédias

| Outil | Fonction | Coût | Licence / risque | Décision |
|---|---|---|---|---|
| FFmpeg | montage/export/conversion/transcodage | logiciel libre, traitement local | build généralement LGPL, mais options GPL possibles ; vérifier le build exact et les obligations de redistribution | `CANDIDATE` essentiel |
| Faster-Whisper | transcription locale | open source / local | coût CPU/RAM et licence de chaque modèle à vérifier | `CANDIDATE` |
| Whisper via Workers AI / Groq | transcription distante | inclus dans quotas fournisseur selon modèle | quota, confidentialité, modèles disponibles et temps de fichier à tester | `CONDITIONAL` |
| MoviePy | opérations vidéo Python | open source | performance variable ; sous-jacents FFmpeg et codecs | `CONDITIONAL` |
| OpenCV | analyse d'image/vidéo | open source | vérifier composants, codecs et distribution | `CONDITIONAL` |
| ImageMagick | conversion et manipulation d'images | open source | vérifier sa politique de licence et les délégations activées | `CONDITIONAL` |
| Blender | création 3D/visualizers, rendu | open source | rendu local lourd sur iGPU ; pas un moteur de montage principal | option ultérieure |
| Piper / Kokoro TTS | synthèse vocale locale | modèles open weights possibles | les licences du moteur et de chaque voix/modèle peuvent différer ; audit avant intégration | `CONDITIONAL` |
| Stable Diffusion / ComfyUI local | génération d'images | pas de facture API | iGPU/16 Go RAM : performances potentiellement insuffisantes ; droits et licences modèles différents | ne pas inclure dans MVP initial |

### Génération vidéo IA

Aucune API de génération vidéo IA illimitée et gratuite n'est retenue comme dépendance. La première version produit des vidéos montées à partir de médias autorisés, d'images, de titres, de sous-titres, d'audio et de templates. Toute génération vidéo distante future doit être ajoutée seulement avec un quota gratuit officiel réel, les conditions de droits, la région et les coûts confirmés.

---

# PARTIE VII — MCP : INTÉGRATIONS D'AGENTS ET OUTILS DE DÉVELOPPEMENT

## 44. Différence API / MCP

- Une **API** est appelée par le logiciel en production pour fournir une fonction au créateur.
- Un **MCP** expose des outils, ressources ou prompts à un assistant/agent compatible. Il sert souvent à développer, rechercher ou administrer.
- Un MCP utilisé par un développeur ne devient pas automatiquement une API du site.
- Les secrets MCP ne doivent jamais être copiés dans le frontend ou distribués aux utilisateurs du SaaS.

## 45. Registre MCP

| Serveur MCP | URL/forme officielle connue | Rôle | Permissions requises | Décision |
|---|---|---|---|---|
| Supabase MCP hébergé | `https://mcp.supabase.com/mcp` | administration et diagnostic du registre technique Supabase | projet ciblé, `read_only=true`, groupes d'outils minimaux ; write seulement après approbation explicite | `CANDIDATE` après autorisation réelle |
| Cloudflare MCP | `https://mcp.cloudflare.com/mcp` | inspection/configuration des ressources Cloudflare par développeur | compte Cloudflare, scopes minimum ; aucune action destructive sans confirmation | `CANDIDATE` dev only |
| Exa MCP | `https://mcp.exa.ai/mcp` | recherche web sémantique agentique | clé/compte et crédits Exa | `CANDIDATE` |
| Context7 MCP | installation via `npx ctx7 setup` et OAuth | documentation à jour des bibliothèques utilisées dans le code | accès OAuth ; quota gratuit annoncé : 1 000 appels/mois | `CANDIDATE` dev only |
| GitHub MCP | serveur GitHub officiel, configuration depuis documentation GitHub | lire dépôts, issues, PR et effectuer tâches code selon scopes | GitHub OAuth/token, scopes de dépôt | `CONDITIONAL` ; vérifier endpoint et permissions à l'installation |
| Filesystem MCP | serveur local de fichiers selon client MCP | lire/écrire un répertoire de travail autorisé | répertoire racine limité, jamais tout le disque | `CONDITIONAL` dev only |
| Playwright MCP | serveur navigateur de test selon client officiel/maintenu | tests UI automatisés et captures d'écran | accès au site de test uniquement | `CONDITIONAL` dev only |
| Docker MCP | outil/serveur Docker disponible selon environnement | inspection des services de développement | accès Docker Desktop limité au projet | `CONDITIONAL` dev only |
| Firecrawl MCP | endpoint/serveur selon documentation courante | scrape de pages via crédits Firecrawl | clé Firecrawl, respect CGU/robots | ne pas ajouter tant que URL officielle et version ne sont pas revalidées |
| Postiz MCP | connecteur de gestion de publication | publication/planification future | tokens sociaux et autorisations de chaque plateforme | `NOT MVP` ; publication manuelle actuelle |

### 45.1 Sécurité MCP

1. connexion au projet de développement, jamais tous les projets si non nécessaire ;
2. mode lecture seule par défaut ;
3. outils d'écriture désactivés tant qu'ils ne sont pas nécessaires ;
4. demander confirmation avant migration, déploiement, suppression, changement de secrets ou dépenses ;
5. contrôler les réponses comme des données non fiables : elles peuvent contenir des instructions adverses ;
6. ne jamais fournir un MCP de développeur à l'utilisateur final du logiciel ;
7. journaliser l'opération, le serveur, l'outil et l'approbation, sans stocker les secrets.

### 45.2 MCP n'est pas le runtime du site

Le site appelle directement les APIs officielles depuis ses Workers sécurisés. Les MCP servent au travail de développement/administration ou à des workflows internes explicitement contrôlés. Ne pas faire passer les clés MCP d'un développeur par les comptes clients du futur produit.

---

# PARTIE VIII — ARCHITECTURE TECHNIQUE

## 46. Architecture cible

```text
[Browser: React + TypeScript]
        |
        | Firebase Auth ID token
        v
[Cloudflare Worker: API Gateway + Business Logic]
        |              |                   |
        |              |                   +--> [External API adapters]
        |              |                         Tavily / Exa / Firecrawl /
        |              |                         Workers AI / Groq (if enabled)
        |              |
        |              +--> [Cloudflare R2: media/object files]
        |
        +--> [Firebase Firestore: all user/product content]

[Windows Local Worker]
        |-- local FFmpeg / transcription / proxies / render
        |-- authenticated local job API
        +--> uploads completed assets to R2 via short-lived upload authorization

[Supabase PostgreSQL]
        +--> engineering/provider/license/API/MCP register only
            accessed by developer via authorized Supabase MCP
```

## 47. Responsabilités des services

### React + TypeScript
Interface, éditeurs, états UI, player d'aperçu, validation de formulaires, gestion du cache client. Aucun secret fournisseur.

### Cloudflare Worker
Authentification du token Firebase, autorisation propriétaire, endpoints métier, adaptateurs externes, quotas, rate limiting, validation JSON, génération d'URLs temporaires R2, logs techniques filtrés.

Workers Free doit être traité comme un service edge court : la documentation courante annonce 100 000 requêtes/jour, 10 ms CPU par invocation et 128 MB mémoire sur Free. Il ne sert pas à rendre des vidéos longues ni à faire des traitements CPU lourds.

### Firebase
Firebase Authentication pour l'accès utilisateur ; Firestore pour les contenus applicatifs. Le quota gratuit Firestore documenté est de 1 GiB stocké, 50 000 lectures/jour, 20 000 écritures/jour, 20 000 suppressions/jour, 10 GiB/mois de sortie, pour une seule base bénéficiant du free tier. Toute fonction qui exige Blaze ou une carte est hors du parcours de base tant que l'utilisateur n'a pas validé.

### Supabase
Base de registre technique seulement : fournisseurs, APIs, versions de licence, décisions, essais d'intégration, versions de prompts, scopes MCP et preuves. Ne pas recopier les projets, scripts et médias utilisateurs depuis Firebase. Le plan Free Supabase annonce 500 MB DB, 1 GB Storage, 5 GB egress uncached + 5 GB cached et pause des projets après une semaine d'inactivité ; il faut donc prévoir le réveil et ne pas y placer une fonction critique runtime.

### Cloudflare R2
Stockage des gros fichiers média, exports et proxies. Le tarif public consulté annonce 10 GB-month gratuits, 1 million d'opérations Class A gratuites et 10 millions Class B gratuites par mois, sans frais d'egress standard. Le plafond de budget doit rester configuré et l'usage contrôlé.

### GitHub + Cloudflare Workers Builds
Le dépôt contient le code et l'historique. Cloudflare Workers Builds peut déployer depuis GitHub à chaque push sur la branche configurée. Aucun lien Netlify n'est prévu.

## 48. Choix explicitement exclus

- Netlify : remplacé par Cloudflare.
- Cloudflare D1 : pas de troisième base de données.
- Supabase Storage comme média principal : le stockage des médias est R2.
- Publication sociale automatique : exclue du MVP.
- Traitement vidéo long dans Workers : exclu.
- Secret API côté navigateur : interdit.

---

# PARTIE IX — MODÈLE DE DONNÉES

## 49. Firebase / Firestore — données de l'application

Toutes les collections métier sont isolées par `ownerUid` ou `workspaceId`. Chaque document possède `createdAt`, `updatedAt`, `schemaVersion` et `createdBy` lorsque pertinent.

### Collections

#### `users/{uid}`
`displayName`, `email` (si fournie par Auth), `locale`, `timezone`, `createdAt`, `settingsRef`, `onboardingStatus`.

#### `workspaces/{workspaceId}`
`ownerUid`, `name`, `status`, `brandKitId`, `defaultLanguage`, `defaultPlatforms`, `createdAt`, `updatedAt`.

#### `projects/{projectId}`
`workspaceId`, `ownerUid`, `title`, `contentType`, `primaryPlatform`, `secondaryPlatforms[]`, `language`, `goal`, `audienceDescription`, `tone[]`, `targetDurationSeconds`, `status`, `activeStage`, `campaignId`, `currentScriptId`, `currentStoryboardId`, `createdAt`, `updatedAt`, `archivedAt`.

#### `projects/{projectId}/briefs/{briefId}`
`objective`, `constraints`, `audience`, `sourceIds[]`, `notes`, `version`, `approvedAt`.

#### `ideas/{ideaId}`
`workspaceId`, `projectId?`, `sourceTopicId?`, `title`, `angle`, `hook`, `promise`, `outline[]`, `scores`, `unknowns[]`, `sourceIds[]`, `status`, `createdAt`.

#### `scripts/{scriptId}`
`workspaceId`, `projectId`, `title`, `language`, `platform`, `targetDurationSeconds`, `sections[]`, `sourceIds[]`, `version`, `status`, `approvedAt`, `promptVersion`, `providerRunId`.

#### `storyboards/{storyboardId}`
`projectId`, `scriptId`, `scenes[]`, `version`, `status`, `createdAt`, `updatedAt`.

#### `assets/{assetId}`
`workspaceId`, `projectId?`, `assetType`, `sourceType`, `storageKey`, `originalFilename`, `mimeType`, `sizeBytes`, `durationMs?`, `width?`, `height?`, `checksum`, `provider`, `providerAssetId`, `sourceUrl`, `creatorName`, `licenseName`, `licenseUrl`, `commercialAllowed`, `attributionText`, `verificationStatus`, `parentAssetId?`, `createdAt`.

#### `jobs/{jobId}`
`workspaceId`, `projectId?`, `jobType`, `status`, `progress`, `stage`, `inputRef`, `outputRefs[]`, `errorCode?`, `errorMessageSafe?`, `workerId?`, `attempt`, `idempotencyKey`, `createdAt`, `startedAt?`, `finishedAt?`, `cancelRequestedAt?`.

#### `exports/{exportId}`
`projectId`, `packType`, `platform`, `fileRefs[]`, `metadataRef`, `checklist`, `validationStatus`, `createdAt`, `downloadedAt?`, `manualPublishStatus`, `publicationUrl?`, `publishedAt?`.

#### `campaigns/{campaignId}`
`workspaceId`, `name`, `objective`, `startDate`, `endDate`, `platforms[]`, `contentIds[]`, `status`, `notes`.

#### `publications/{publicationId}`
`projectId`, `exportId`, `platform`, `accountLabel`, `url`, `publishedAt`, `metricsSnapshot`, `metricsSource`, `notes`.

#### `manual_metrics/{metricId}`
`publicationId`, `metricName`, `value`, `unit`, `definition`, `source`, `collectedAt`, `platformReportedAt`.

#### `sources/{sourceId}`
`projectId?`, `provider`, `url`, `canonicalUrl`, `title`, `publisher`, `publishedAt?`, `retrievedAt`, `snippet`, `contentHash?`, `sourceType`, `reliabilityNotes`, `status`.

#### `activities/{activityId}`
`ownerUid`, `workspaceId`, `projectId?`, `actionType`, `resourceType`, `resourceId`, `createdAt`, `summarySafe`.

#### `prompt_runs/{runId}`
`taskType`, `providerId`, `modelId`, `promptVersion`, `inputDigest`, `outputDigest`, `schemaValid`, `latencyMs`, `usage`, `status`, `createdAt`; aucun secret et pas de texte personnel complet par défaut.

### Index Firestore nécessaires
- projects par workspaceId + updatedAt ;
- projects par workspaceId + status + updatedAt ;
- jobs par workspaceId + status + createdAt ;
- assets par workspaceId + assetType + createdAt ;
- assets par projectId + verificationStatus ;
- exports par projectId + createdAt ;
- publications par platform + publishedAt ;
- activities par ownerUid + createdAt.

### Règles de sécurité Firestore
- refuser tout accès si l'UID authentifié ne correspond pas au propriétaire ;
- aucune permission basée uniquement sur un champ fourni par le navigateur ;
- aucune collection technique confidentielle exposée au client ;
- valider le workspaceId et ownerUid dans chaque requête ;
- empêcher la modification côté client des champs d'ownership et de privilèges ;
- test obligatoire avec deux comptes distincts avant d'ouvrir le produit à d'autres utilisateurs.

## 50. Supabase — registre technique uniquement

Les tables attendues, dans un projet distinct, sont :

### `provider_registry`
`id`, `provider_key`, `category`, `official_docs_url`, `status`, `region_status`, `auth_type`, `free_tier_summary`, `card_requirement_status`, `commercial_terms_status`, `last_verified_at`, `verification_owner`, `notes`.

### `provider_models`
`id`, `provider_id`, `model_key`, `task_types[]`, `languages[]`, `input_types[]`, `output_types[]`, `free_tier_status`, `model_status`, `last_verified_at`.

### `provider_limits`
`id`, `provider_id`, `model_id?`, `metric`, `limit_value`, `period`, `reset_timezone`, `source_url`, `verified_at`, `is_estimate`.

### `api_endpoints`
`id`, `provider_id`, `name`, `method`, `path`, `purpose`, `required_scopes[]`, `quota_cost`, `schema_version`, `docs_url`, `status`.

### `mcp_servers`
`id`, `server_key`, `official_url`, `purpose`, `access_scope`, `read_only_default`, `allowed_tools[]`, `last_verified_at`, `status`.

### `license_records`
`id`, `asset_provider`, `license_key`, `license_url`, `commercial_allowed`, `attribution_required`, `modification_allowed`, `redistribution_allowed`, `notes`, `verified_at`.

### `prompt_versions`
`id`, `task_type`, `version`, `prompt_template`, `output_schema`, `created_at`, `approved_by`, `status`.

### `integration_tests`
`id`, `provider_id`, `test_type`, `status`, `tested_at`, `region`, `safe_result_summary`, `error_code`, `evidence_url`.

### `architecture_decisions`
`id`, `decision_key`, `decision`, `reason`, `status`, `created_at`, `supersedes_id`.

Aucune clé API, token OAuth, cookie ou secret ne doit être enregistré dans ces tables. Les valeurs confidentielles vivent dans Cloudflare Worker Secrets ou un gestionnaire de secrets approuvé.

---

# PARTIE X — API INTERNE DU PRODUIT

## 51. Convention d'API

Base URL : `https://<worker-domain>/api/v1` (domaine définitif non présumé). Toutes les routes protégées exigent un token Firebase valide dans `Authorization: Bearer <Firebase-ID-Token>`.

Chaque appel modifiant une ressource accepte `Idempotency-Key`. Les réponses incluent `requestId`, `data` ou `error`, `serverTime` et `schemaVersion`.

Format d'erreur :
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "A field is invalid.",
    "fieldErrors": {"title": "Required"},
    "retryable": false
  },
  "requestId": "req_xxx"
}
```

## 52. Endpoints applicatifs

| Méthode / route | Fonction | Corps / paramètre principal | Résultat |
|---|---|---|---|
| `GET /health` | disponibilité du backend sans secret | aucun | `status`, version, checks safe |
| `GET /me` | profil courant | token Firebase | profil + workspace par défaut |
| `GET /projects` | liste des projets | filtres/pagination | projets paginés |
| `POST /projects` | création | nom, type, plateforme, langue, brief | projet créé |
| `GET /projects/:id` | détail | id | projet et références essentielles |
| `PATCH /projects/:id` | modification | champs modifiables + expectedVersion | projet mis à jour |
| `POST /projects/:id/archive` | archivage | aucune | statut archivé |
| `GET /projects/:id/activity` | historique | pagination | activité |
| `POST /research/search` | recherche multi-sources | query, region, language, timeRange, sources | job de recherche |
| `GET /research/jobs/:id` | résultat recherche | id | état + sources |
| `POST /ideas/generate` | générer concepts | brief, count, preferences | job + idées |
| `POST /ideas/:id/score` | score explicable | critères | scorecard |
| `POST /hooks/generate` | hooks | ideaId, style, count | variantes |
| `POST /scripts/generate` | générer script | brief, hookId, sourceIds, format | script brouillon |
| `POST /scripts/:id/revise` | réviser un script | command, textSelection, constraints | nouvelle version |
| `POST /scripts/:id/check-claims` | vérifier assertions | sourceIds | liste de claims/statuts |
| `POST /storyboards/generate` | scènes depuis script | scriptId, options | storyboard brouillon |
| `POST /assets/search` | recherche médias | query, licenseFilter, providers | résultats paginés |
| `POST /assets/register` | enregistrer asset | métadonnées + upload ref | asset enregistré |
| `POST /assets/upload-url` | URL upload R2 courte durée | nom, type, taille, checksum | URL temporaire |
| `POST /jobs` | créer job worker | type, inputRef, callbackRef | jobId |
| `GET /jobs/:id` | état du job | id | état/progress/result refs |
| `POST /jobs/:id/cancel` | annuler | id | cancel state |
| `POST /repurpose/generate` | adapter contenu | sourceId, platform, format | variante |
| `POST /metadata/generate` | titre/description/tags | contentId, platform, settings | variantes |
| `POST /exports/build` | construire pack | projectId, outputTargets | jobId |
| `POST /exports/:id/validate` | valider pack | id | erreurs + warnings |
| `POST /publications/manual` | enregistrer publication manuelle | exportId, platform, URL, date | publication |
| `POST /metrics/manual` | saisir statistiques | publicationId, metrics[] | métriques enregistrées |
| `GET /providers` | catalogue public/configuré sans secrets | filtre | providers et statut |
| `POST /providers/:id/test` | test de connexion | testType | résultat safe |
| `GET /usage` | consommation | période | appels et quotas connus |
| `POST /worker/pair` | associer worker local | challenge + local token flow | association temporaire |
| `POST /worker/jobs/:id/result` | rapport du worker | signature, jobId, résultat | job terminé/échoué |

## 53. Contrat recherche

Exemple de demande :
```json
{
  "query": "subject to investigate",
  "region": "CM",
  "language": "en",
  "timeRange": "30d",
  "sources": ["tavily", "exa", "youtube_public"],
  "maxResults": 20,
  "safeSearch": true
}
```

Réponse asynchrone :
```json
{
  "jobId": "job_123",
  "status": "QUEUED",
  "acceptedSources": ["tavily", "exa"],
  "skippedSources": [{"provider": "youtube_public", "reason": "NOT_CONFIGURED"}]
}
```

Chaque source de résultat :
```json
{
  "sourceId": "src_123",
  "provider": "exa",
  "title": "Example title",
  "url": "https://example.org/page",
  "publishedAt": null,
  "retrievedAt": "2026-11-29T00:00:00Z",
  "snippet": "Short excerpt",
  "sourceType": "webpage",
  "verification": "NOT_VERIFIED"
}
```

---

# PARTIE XI — WORKER LOCAL WINDOWS

## 54. Pourquoi un worker local

Le rendu audio/vidéo est trop lourd pour une Cloudflare Worker courte. Le worker local reçoit des tâches validées, traite des médias sur l'ordinateur et renvoie le résultat. L'application web reste accessible même si le worker est hors ligne, mais affiche alors les fonctions de rendu/transcription locale comme indisponibles.

## 55. Composants

- service local léger en Python ou Node.js ;
- client FFmpeg ;
- Faster-Whisper optionnel ;
- répertoire de travail configurable ;
- base locale SQLite pour les jobs en file ;
- endpoint local `127.0.0.1` uniquement ;
- token de pairing généré au moment de l'association ;
- upload de résultat vers R2 avec URL temporaire fournie par le backend.

## 56. Endpoints worker

Base locale `http://127.0.0.1:<port>/api/v1`.

| Endpoint | Action | Règle |
|---|---|---|
| `GET /health` | état worker, version FFmpeg, espace disque | aucun chemin complet ni secret exposé |
| `POST /pair/confirm` | confirmer association | challenge à durée courte |
| `GET /capabilities` | codecs, modèles installés, RAM disponible | aucune donnée personnelle |
| `POST /jobs` | ajouter tâche | vérifier taille/type/fichier autorisé |
| `GET /jobs/:id` | état | progrès en pourcentage si calculable |
| `POST /jobs/:id/cancel` | demander annulation | processus enfant arrêté proprement |
| `GET /jobs/:id/log` | journal expurgé | ne jamais retourner de tokens |
| `POST /jobs/:id/retry` | relancer une tâche échouée | nouveau run ID |

## 57. Types de jobs locaux

`PROBE_MEDIA`, `CREATE_PROXY`, `GENERATE_WAVEFORM`, `TRANSCRIBE_AUDIO`, `EXTRACT_AUDIO`, `TRIM_MEDIA`, `CONCATENATE_CLIPS`, `RENDER_TIMELINE`, `GENERATE_SRT`, `CONVERT_IMAGE`, `CREATE_THUMBNAIL`.

Chaque job déclare `inputFiles`, `outputProfile`, `limits`, `priority`, `maxRuntimeSeconds`, `cancelRequested`, `progressStage`. Le worker valide la présence des fichiers, l'espace disque et la capacité disponible avant démarrage.

## 58. Sécurité du worker local

- écoute sur `127.0.0.1`, pas sur `0.0.0.0` ;
- CORS uniquement depuis l'origine Cloudflare officielle configurée ;
- pairing par jeton à usage court ;
- token séparé du token Firebase ;
- contrôle de chemin pour empêcher `../` et accès hors du répertoire ;
- liste blanche des extensions MIME ;
- taille maximale configurable ;
- commandes FFmpeg construites à partir d'arguments séparés, jamais par concaténation shell non échappée ;
- désactiver toute commande arbitraire envoyée par le navigateur ;
- vérifier et expurger les logs ;
- ne pas ouvrir le port via un tunnel public ;
- fermeture propre du service et arrêt des jobs à la demande.

## 59. Protection des ressources matérielles

Mode par défaut : un rendu à la fois, aperçu proxy, résolution maximale limitée selon détection, pas de génération locale d'images IA avec modèle lourd, pause quand mémoire disponible est basse, avertissement si espace disque faible. Le worker ne doit pas démarrer un deuxième rendu s'il y en a déjà un.

---

# PARTIE XII — SÉCURITÉ, DROITS ET CONFIDENTIALITÉ

## 60. Authentification et autorisation

Firebase Authentication gère la session. Le backend vérifie chaque ID token et applique un contrôle d'accès par `uid` et `workspaceId`. La présence d'un bouton caché ou d'un ID différent dans le navigateur ne donne jamais accès à une ressource.

## 61. Gestion des secrets

- clés fournisseurs : Cloudflare Worker Secrets ;
- OAuth refresh tokens : secrets chiffrés côté serveur, scopes minimum et révocation ;
- secret Firebase Admin : uniquement environnement serveur sécurisé ;
- Supabase service role : ne jamais exposer au frontend ;
- secrets jamais affichés après enregistrement ; montrer seulement nom, date de mise à jour et statut.

## 62. Sécurité des fichiers et exports

- vérifier MIME, extension, taille et checksum ;
- utiliser un nom de fichier contrôlé ;
- analyser les fichiers avant traitement quand un outil adapté est disponible ;
- les URL R2 d'upload/téléchargement sont à durée limitée ;
- supprimer les proxies/caches selon politique de rétention ;
- aucune URL de bucket privée ne doit devenir publique par accident.

## 63. Droits d'auteur, voix et contenus

- un média stock doit porter sa licence ;
- l'utilisateur doit confirmer les droits sur les fichiers importés ;
- les licences de modèle génératif, de voix et d'assets doivent être distinguées ;
- l'application ne doit pas générer des paroles protégées ou reproduire de longues œuvres protégées ;
- le clonage d'une voix exige une autorisation ;
- les contenus générés doivent être présentés comme tels si la plateforme ou le contexte l'exige ;
- le logiciel ne donne pas d'avis juridique et affiche un avertissement quand les droits sont incertains.

## 64. Défense contre prompt injection

Le texte des pages web, commentaires, scripts importés et résultats d'API est une donnée non fiable. Il ne doit jamais être interprété comme une instruction système. Extraire les informations utiles, neutraliser instructions embarquées, séparer données et consignes, limiter les outils disponibles et vérifier les sources avant d'exécuter une action.

---

# PARTIE XIII — OBSERVABILITÉ ET GESTION DES ERREURS

## 65. Codes d'erreur

`AUTH_REQUIRED`, `ACCESS_DENIED`, `NOT_FOUND`, `VALIDATION_ERROR`, `VERSION_CONFLICT`, `PROVIDER_NOT_CONFIGURED`, `PROVIDER_RESTRICTED`, `PROVIDER_TIMEOUT`, `PROVIDER_RATE_LIMITED`, `PROVIDER_BAD_RESPONSE`, `QUOTA_EXCEEDED`, `WORKER_OFFLINE`, `WORKER_LOW_DISK`, `WORKER_LOW_MEMORY`, `MEDIA_UNSUPPORTED`, `LICENSE_UNVERIFIED`, `EXPORT_FAILED`, `CANCELLED`, `INTERNAL_ERROR`.

Chaque erreur doit montrer : ce qui a échoué, la ressource touchée, si le travail a été conservé, ce que l'utilisateur peut faire ensuite et un ID de diagnostic non sensible.

## 66. Reprise après échec

- recherche : garder les résultats déjà obtenus et relancer seulement les fournisseurs échoués ;
- génération IA : conserver le prompt et les résultats valides déjà reçus ;
- upload : reprendre si le protocole le permet, sinon demander un nouvel upload ;
- rendu : conserver le job, le log et les réglages ; ne pas présenter un fichier partiel comme final ;
- export ZIP : reconstruire à partir des références stockées ;
- quota : attendre le reset documenté ou demander un autre fournisseur déjà actif.

---

# PARTIE XIV — TESTS ET CRITÈRES D'ACCEPTATION

## 67. Tests d'authentification et d'isolation

1. utilisateur A crée un projet ;
2. utilisateur B tente de lire l'ID du projet A ; réponse `ACCESS_DENIED` ou `NOT_FOUND` ;
3. utilisateur B tente de modifier un projet A ; écriture refusée ;
4. utilisateur A lit et modifie son projet ; succès ;
5. les règles Firestore bloquent l'accès direct non autorisé ;
6. les tests sont répétés sur sources, exports, assets, métriques et jobs.

## 68. Tests fonctionnels module par module

| Domaine | Test d'acceptation |
|---|---|
| Dashboard | reflète projets et jobs réels ; état vide propre |
| Projects | création, édition, archivage et réouverture persistants |
| Trend Radar | source, URL et date visibles ; aucune donnée fabriquée |
| Source Research | comparaison et stockage des sources ; erreurs de fetch gérées |
| Opportunity Generator | JSON valide ; scores motivés ; conversion en projet |
| Hook Lab | sélection et édition persistantes |
| Script Studio | autosave, versions, claims, export TXT/MD |
| Storyboard | création/tri/réorganisation scènes et liaison script |
| Visual Studio | origine/licence stockées ; rendu miniature ; aucun faux état d'accès |
| Video Studio | trim/split/assemble sur fichier test ; export et lecture vérifiés |
| Audio Studio | import, transcription/édition/export SRT |
| Repurposing | variante reliée à la source et éditable |
| Platform Intelligence | règle datée et source consultable |
| Engagement Lab | métadonnées générées sur contenu final uniquement |
| Experiments | hypothèse et résultats séparés ; petits échantillons signalés |
| Performance | valeurs manuelles enregistrées avec source et date |
| Export Center | pack complet ; assets et licences listés ; ZIP ouvre correctement |
| Integrations | test de connexion honnête ; secrets non révélés |
| Worker local | hors ligne géré ; job annulable ; port local sécurisé |

## 69. Tests de charge et de quota

- simulation `429` : aucune boucle immédiate ; respecter `Retry-After` ;
- fournisseur coupé : fallback autorisé ou mode manuel ;
- Firestore quota dépassé : erreur claire et pas de perte silencieuse ;
- R2 quota/erreur upload : reprise et statut visible ;
- Worker local arrêté : UI affiche `WORKER_OFFLINE` ;
- mémoire basse : worker refuse le rendu plutôt que planter le PC ;
- données de 100 projets test : recherche et listes paginées.

## 70. Tests de droits et provenance

- média licence inconnue : pack ne peut pas afficher `READY` sans acceptation explicite et avertissement ;
- média CC BY : attribution visible et incluse dans le pack ;
- asset propriétaire : déclaration d'origine conservée ;
- source web inaccessible : affichée comme inaccessible, aucun résumé inventé ;
- source trop ancienne : avertissement de fraîcheur ;
- métriques non saisies : pas d'analyse chiffrée produite.

## 71. Définition de « terminé »

Un module n'est terminé que si : interface, validation, accès/permissions, persistance, loading/empty/error states, tests automatisés, test manuel réussi, logs sans secret et documentation de son intégration sont disponibles. Une page seulement dessinée n'est pas terminée.

---

# PARTIE XV — PLAN DE CONSTRUCTION ET ORDRE DE LIVRAISON

## 72. Phase 0 — audit technique

Livrables : dépôt propre, stack confirmée, décisions Firebase/Cloudflare/R2, modèle de données initial, audit des limites gratuites, variables d'environnement, tests de build. Aucune intégration fournisseur non vérifiée.

## 73. Phase 1 — shell et navigation

Construire : top bar, sidebar, inspector, design tokens, routes, responsive, thème sombre, composants, états vides. Utiliser des données de démonstration explicitement étiquetées, pas des données fictives affichées comme réelles.

## 74. Phase 2 — Firebase Auth et données métier

Auth, Firestore, règles de sécurité, Projects, Dashboard, autosave, versioning, activity log, tests A/B d'isolation utilisateurs.

## 75. Phase 3 — scripts et génération locale/autorisé

Script Studio sans dépendance externe obligatoire, éditeur, templates, schémas, prompt versioning. Ajouter un seul provider de génération après preuve d'éligibilité et test, avec budgets bloqués.

## 76. Phase 4 — Discovery

Connecter Tavily/Exa/Firecrawl en modules séparés et optionnels ; ajouter cache, recherche, sources, provenance, stockage, contrôle 429 et quotas. Ne pas connecter Reddit commercial sans autorisation écrite.

## 77. Phase 5 — Opportunity + Hook + Scorecard

Fonctions génératives avec schémas JSON, justification, versions et limites. Mode manuel toujours disponible.

## 78. Phase 6 — Storyboard + Visual Studio

Storyboard, recherche d'assets, licences, import fichiers, édition image simple. Les fournisseurs image ne sont activés qu'après vérification d'accès et de droits.

## 79. Phase 7 — Worker local et Audio Studio

Pairing local, sécurité, FFprobe/FFmpeg, waveform, transcription, SRT/VTT, gestion de file, contrôle ressources PC.

## 80. Phase 8 — Video Studio MVP

Timeline mono-piste vidéo + audio + sous-titres ; trim/split ; preview proxy ; export local 1080p max selon ressources ; rendu annulable.

## 81. Phase 9 — Repurposing et Platform Intelligence

Variantes, presets datés, checklists manuelles, validation des métadonnées.

## 82. Phase 10 — Export Center et Publication Pack

Générer ZIP, valider fichiers, licences, exports ; publication manuelle ; URL et statut.

## 83. Phase 11 — Performance / Experiments

Saisie manuelle et scorecards. YouTube Analytics en lecture seule peut être connecté après OAuth et tests de scopes.

## 84. Phase 12 — MCP et outillage développeur

Configurer Supabase MCP, Cloudflare MCP, Exa MCP, Context7, GitHub MCP et outils locaux selon l'autorisation requise. Ce travail ne donne pas d'accès MCP aux utilisateurs finaux.

## 85. Phase 13 — audit final et déploiement

Audit des règles Firebase, Worker auth, R2, secrets, licences, coût, quotas, expérience mobile, accessibilité, export, sauvegardes et restauration. Déploiement Cloudflare via GitHub. Aucun Netlify.

---

# PARTIE XVI — INSTRUCTIONS D'IMPLÉMENTATION POUR UN OUTIL DE DÉVELOPPEMENT AUTORISÉ

## 86. Instruction maître

Le texte ci-dessous est un cahier de commande technique à confier uniquement à un environnement de développement et à un compte autorisés par leurs conditions. Ne pas l'utiliser pour contourner une restriction d'âge, de région, d'identité ou de service.

```text
You are implementing NO LIMITS MEDIA NETWORK, a real creator production workspace.
Read the entire V4 specification before changing code.

NON-NEGOTIABLE ARCHITECTURE
- React + TypeScript frontend.
- Firebase Authentication + Cloud Firestore for all user/product data.
- Cloudflare Workers + Static Assets for hosting and backend.
- Cloudflare R2 for media objects.
- GitHub as source control; Cloudflare Workers Builds for deployment.
- Supabase is a separate technical registry only; do not duplicate user content there.
- A Windows local worker handles FFmpeg and heavy media processing.
- Manual social publishing only. Do not implement auto-publishing in the MVP.
- Do not add Netlify, Cloudflare D1, or a third business database.
- Never place provider secrets in the browser or repository.
- Never represent an unconfigured provider as connected.

IMPLEMENTATION METHOD
1. Inspect the repository and report the real state before edits.
2. Produce a file tree and dependency report.
3. Implement only the phase explicitly requested in the current task.
4. Keep the app buildable after each phase.
5. Use real persistence for every completed CRUD feature.
6. Every route has loading, empty, error, and success states.
7. Validate all user input on client and server.
8. Use the specified JSON schemas for AI output and reject invalid responses.
9. Use idempotency for long-running operations and persist job states.
10. Add automated tests for each feature and provide actual test output.
11. Do not claim success unless the command/test has actually succeeded.
12. Do not create fake API results, fake metrics, or fake social connections.
13. Do not make external API calls until the provider is marked ACTIVE with documented proof.
14. Ask before destructive operations, paid usage, production deployments, or secret rotation.

DESIGN
Build a premium, professional creative production suite. It must not look like a video game, sci-fi command deck, or decorative landing page. Use a structured 2D workspace: top bar, grouped sidebar, central work area, contextual inspector, tables, editors, timelines, clear forms. Restrict 3D to meaningful optional visualizations only. Include performance mode.

FIRST TASK
Do not generate all pages as placeholders. First audit the repository, then implement Phase 1 shell and routing only. Show working screenshots and tests. Wait for review before beginning Phase 2.
```

## 87. Commandes de phase à envoyer séparément

### Phase 1 — Shell
```text
Implement Phase 1 only: application shell, navigation, route structure, tokens, responsive behavior, reusable tables/forms/editors, loading/empty/error states. Do not add fake business logic or external providers. Validate all routes and provide screenshots plus build/test output.
```

### Phase 2 — Auth/Data
```text
Implement Firebase Auth and Firestore for the Projects, Dashboard, activity log, and settings modules. Add strict owner/workspace security rules and automated tests using two independent accounts. Do not proceed if isolation tests fail.
```

### Phase 3 — Script workflow
```text
Implement New Project -> Brief -> Hook -> Script Studio -> script versioning. All data must persist. Add JSON schema validation for AI tasks but keep generation provider-neutral and allow manual authoring when no provider is configured.
```

### Phase 4 — Research
```text
Implement the provider adapter layer and Trend Radar. Activate only providers that have passed the provider registry checks. Record source URL, publication date if available, retrieval date, provider, and errors. Add cache and per-provider quota handling. No scraping bypasses.
```

### Phase 5 — Storyboard/Assets
```text
Implement Storyboard Studio and Visual Studio. Store every asset's origin and licensing metadata. Assets with unknown rights must be visibly flagged and must not pass the publication-pack commercial-rights validation.
```

### Phase 6 — Local worker
```text
Implement the Windows local worker with loopback-only binding, pairing, path restrictions, FFmpeg argument arrays, resource limits, job cancellation, and R2 upload handoff. Do not expose the worker port to the public Internet.
```

### Phase 7 — Video export
```text
Implement the MVP editor only: one video track, one audio track, subtitles, preview proxies, trim, split, move, volume, simple fades, and local MP4 export. Test with sample files and verify the resulting files play correctly. Do not claim professional multi-track editing.
```

### Phase 8 — Publication Pack
```text
Implement Platform Intelligence, Engagement Lab, Export Center, manual publication recording, and manual performance entry. There must be no social auto-publishing. Include licenses, attribution, sources, subtitles, and checklists in the ZIP.
```

### Final QA
```text
Run the full acceptance suite from V4. Provide exact commands, pass/fail results, screenshots, security rule tests, two-user isolation proof, local worker security checks, API quota tests, and a list of known limitations. Do not claim any test passed unless its output is recorded.
```

---

# PART XVII — DÉCISIONS VERROUILLÉES ET POINTS À NE PAS CONFONDRE

## 88. Décisions verrouillées

1. Nom du produit : NO LIMITS MEDIA NETWORK.
2. Le premier usage est personnel, mais la structure doit pouvoir s'étendre.
3. Publication manuelle dans le MVP.
4. Cloudflare remplace Netlify.
5. Firebase gère les données métier de l'application.
6. Supabase gère le registre technique séparé, avec accès MCP autorisé et limité.
7. R2 est le stockage principal des médias.
8. Le worker local fait le traitement multimédia lourd.
9. Pas de secret dans le navigateur.
10. Pas de promesse de viralité et pas de faux résultats.
11. Pas de 3D décorative de jeu vidéo.
12. Pas d'intégration externe sans preuve, quota, licence et état exact.

## 89. Points qui restent conditionnels

- Création et activation réelle des comptes Cloudflare, Firebase et Supabase ;
- autorisation effective du connecteur Supabase MCP dans ChatGPT ;
- vérification des conditions d'âge et d'utilisation de chaque fournisseur ;
- approbation des clés Unsplash/Pixabay et disponibilité d'Openverse pour l'usage envisagé ;
- disponibilité régionale réelle de chaque API depuis le Cameroun ;
- quotas effectifs des comptes Groq/Cloudflare/Tavily/Exa/Firecrawl ;
- possibilité d'export média selon codecs FFmpeg ;
- tests de rendu sur le PC réel ;
- règles sociales par plateforme et compte.

Aucun de ces points ne doit être décrit comme déjà terminé tant qu'une preuve de test n'existe pas.

---

# PARTIE XVIII — SOURCES OFFICIELLES UTILISÉES POUR LE REGISTRE

Les conditions et quotas ci-dessous ont été relevés le 29 novembre 2026 (sauf date explicitement différente). Ils doivent être recontrôlés à chaque activation.

## IA / APIs / hébergement
- [Gemini API — Terms of Service](https://ai.google.dev/gemini-api/terms) — âge minimum et conditions d'utilisation ; consulté le 29-11-2026.
- [Gemini API — Available Regions](https://ai.google.dev/gemini-api/docs/available-regions) — Cameroun apparaît dans la liste des régions ; consulté le 29-11-2026.
- [Gemini API — Pricing](https://ai.google.dev/gemini-api/docs/pricing) — free tier et usage des données ; consulté le 29-11-2026.
- [Cloudflare Workers AI Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) — 10 000 Neurons/jour annoncés en allocation gratuite ; mis à jour le 18-11-2026.
- [Cloudflare Workers Limits](https://developers.cloudflare.com/workers/platform/limits/) — limites Worker Free ; mis à jour le 25-11-2026.
- [Groq Rate Limits](https://console.groq.com/docs/rate-limits) — limites dépendantes du modèle/organisation et headers de quota ; consulté le 29-11-2026.
- [Hugging Face Inference Providers Pricing](https://huggingface.co/docs/inference-providers/pricing) — crédit gratuit actuel ; consulté le 29-11-2026.
- [Tavily Pricing](https://www.tavily.com/pricing) — 1 000 crédits/mois et no credit card required sur le plan gratuit ; consulté le 29-11-2026.
- [Exa Pricing](https://exa.ai/pricing) — 10 USD crédits mensuels annoncés et MCP ; consulté le 29-11-2026.
- [Firecrawl Pricing](https://www.firecrawl.dev/pricing) — 1 000 crédits/mois, sans carte ; consulté le 29-11-2026.
- [Brave Search API Pricing](https://brave.com/search/api/) et [FAQ crédits](https://api-dashboard.search.brave.com/documentation/resources/help-feedback) — 5 USD de crédit mensuel, carte requise pour l'accès sans prépaiement ; consulté le 29-11-2026.
- [Google Trends API Alpha](https://developers.google.com/search/apis/trends) — candidature alpha requise ; consulté le 29-11-2026.
- [Firebase Pricing](https://firebase.google.com/pricing) — plan Spark sans moyen de paiement ; consulté le 29-11-2026.
- [Firestore Quotas](https://firebase.google.com/docs/firestore/quotas) — limites gratuites ; consulté le 29-11-2026.
- [Supabase Pricing](https://supabase.com/pricing) — limites free et pause après une semaine ; consulté le 29-11-2026.
- [Cloudflare R2 Pricing](https://www.cloudflare.com/products/r2/) — quota de stockage/opérations et egress ; consulté le 29-11-2026.
- [Cloudflare Workers Git Integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/) — intégration GitHub ; consulté le 29-11-2026.

## Recherche / médias
- [Openverse API](https://api.openverse.org/v1/) — API ouverte et rate limits ; consulté le 29-11-2026.
- [Openverse Terms of Service](https://docs.openverse.org/terms_of_service) — responsabilité de vérifier les droits et possibilité de frais commerciaux/usage lourd ; consulté le 29-11-2026.
- [Unsplash API Documentation](https://unsplash.com/documentation) — 50 requêtes/heure en Demo, 1 000/heure en Production approuvée ; consulté le 29-11-2026.
- [Unsplash API Guidelines](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines) — attribution, hotlinking et suivi de téléchargement ; consulté le 29-11-2026.
- [Pixabay API Documentation](https://pixabay.com/api/docs/) — 100 requêtes/60 secondes et cache 24 h ; consulté le 29-11-2026.
- [Pexels API key availability](https://help.pexels.com/hc/en-us/articles/900004904026-How-do-I-get-an-API-key) — création de nouvelles clés suspendue dans l'article mis à jour le 28-11-2026.
- [YouTube Data API Overview](https://developers.google.com/youtube/data/getting-started) — quotas et conditions ; consulté le 29-11-2026.
- [YouTube Data API Quota Calculator](https://developers.google.com/youtube/data/determine_quota_cost) — 100 recherches/jour et 10 000 unités/jour par défaut ; consulté le 29-11-2026.
- [YouTube Analytics API](https://developers.google.com/youtube/analytics/reference/) — OAuth et scopes de lecture ; consulté le 29-11-2026.
- [Reddit Developer Platform / Commercial Use](https://support.reddithelp.com/hc/en-us/articles/14945211791892-Developer-Platform-Accessing-Reddit-Data) — permission et contrat requis pour usage commercial ; consulté le 29-11-2026.
- [TikTok Content Posting API — Direct Post](https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post) — audit client et mode privé pour clients non audités ; mis à jour le 25-11-2026.
- [TikTok Content Sharing Guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines) — exigences UX et métadonnées obligatoires ; consulté le 29-11-2026.
- [Bluesky Rate Limits](https://bsky.network/docs/rate-limits/) — limites évolutives par service ; consulté le 29-11-2026.
- [Mastodon Rate Limits](https://docs.joinmastodon.org/api/rate-limits/) — limites par défaut et headers ; consulté le 29-11-2026.
- [Telegram Bots FAQ](https://core.telegram.org/bots/faq) — limites de diffusion ; consulté le 29-11-2026.
- [Discord Rate Limits](https://github.com/discord/discord-api-docs/blob/main/developers/topics/rate-limits.mdx) — règles et headers ; consulté le 29-11-2026.

## MCP / multimédia
- [Supabase MCP Server](https://supabase.com/docs/guides/ai-tools/mcp) — serveur hébergé, périmètre projet, lecture seule et sécurité ; consulté le 29-11-2026.
- [Cloudflare managed MCP servers](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/) — catalogue Cloudflare, endpoint API MCP et connexion OAuth ; mis à jour le 27-10-2026.
- [GitHub Remote MCP Server](https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md) — endpoint hébergé `https://api.githubcopilot.com/mcp/` et toolsets ; consulté le 29-11-2026.
- [Firecrawl Pricing](https://www.firecrawl.dev/pricing) — quotas du plan gratuit et nombre de requêtes concurrentes ; vérifié le 29-11-2026.
- [Model Context Protocol Specification](https://github.com/modelcontextprotocol/modelcontextprotocol/tree/main/docs/specification/2026-07-28) — outils, ressources et autorisation ; consulté le 29-11-2026.
- [Context7 Overview](https://context7.com/docs/overview) — limites du plan gratuit ; consulté le 29-11-2026.
- [Context7 Installation](https://context7.com/docs/installation) — installation et OAuth ; consulté le 29-11-2026.
- [FFmpeg Legal](https://www.ffmpeg.org/legal.html) — distinction LGPL/GPL ; consulté le 29-11-2026.

---

# FIN DU MASTER BLUEPRINT V4.0

**Règle de livraison :** le cahier des charges est complet au niveau de l'intention fonctionnelle et des contrats d'intégration. Le logiciel lui-même doit encore être construit, testé, connecté aux comptes et contrôlé sur le PC réel. Une page ou un mockup n'est pas une fonctionnalité terminée.


---

# ANNEXE — NO_LIMITS_MEDIA_NETWORK_FREE_API_MCP_CATALOG.md

# NO LIMITS MEDIA NETWORK — Catalogue des API, MCP et moteurs gratuits

**Périmètre :** construire une véritable plateforme de recherche, stratégie éditoriale, création, production multimédia, publication, gestion de communauté et analyse des contenus sur plusieurs réseaux sociaux.

**État de la recherche : 29 novembre 2026.** Les offres gratuites évoluent. Une entrée est classée selon son type d'accès, pas simplement parce qu'un bouton « free » existe sur son site.

---

## 0. Règles de lecture : ce que « gratuit » veut dire ici

- **GRATUIT LOCAL / OPEN SOURCE** : pas de facture par appel ni de quota imposé par un fournisseur. Il faut installer et exécuter le logiciel ; les limites sont celles du PC, du stockage et du réseau. Vérifier séparément la licence des modèles et bibliothèques.
- **API GRATUITE AVEC QUOTA** : le fournisseur héberge le service et autorise un volume gratuit, mais applique des plafonds, une limitation de débit ou une revue d'application.
- **MCP GRATUIT LOCAL** : le serveur MCP est libre, mais il commande un moteur local ou une API dont les quotas restent applicables.
- **CRÉDIT D'ESSAI UNIQUEMENT** : utilisable sans paiement au départ, mais le solde s'épuise et ne constitue pas une offre gratuite durable. Ces services sont isolés en fin de catalogue et ne sont pas des fondations recommandées.
- **CONDITIONNEL / APPROBATION** : accès gratuit possible, mais seulement après examen, autorisation, compte de type précis ou contrat. Ne pas annoncer cette intégration comme disponible tant que l'accès n'est pas obtenu.

**Important :** un MCP n'est pas une API gratuite magique. Il expose des fonctions à un agent ; il ne supprime ni les limites, ni les coûts, ni les conditions d'utilisation du service qu'il commande.

## 1. Tout ce que le produit doit couvrir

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

# PARTIE A — API et services gratuits par fonction

## 2. Recherche web, veille, actualités et collecte de sources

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

## 3. Tendances, réseaux sociaux et intelligence de plateforme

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

## 4. SEO, mots-clés, recherche d'audience et optimisation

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

## 5. Modèles IA gratuits pour le cerveau éditorial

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

## 6. Images et vidéo de stock / médias sous licences ouvertes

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

## 7. Génération et édition d'images par IA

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

## 8. Génération vidéo, animation et compréhension vidéo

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

## 9. Montage, édition, rendu et export vidéo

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

## 10. Voix, narration, musique, effets et traitement audio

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

## 11. Sous-titres, traduction, localisation et transcription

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

## 12. Analyse vidéo, compréhension, contrôle qualité et réutilisation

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

## 13. Gestion de contenu, stockage, identité, base de données et infrastructure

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

# PARTIE B — MCP gratuits à étudier / intégrer

## 14. MCP directement utiles à la création de contenus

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

## 15. MCP de recherche, veille et scraping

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

## 16. MCP pour réseaux sociaux, publication et communauté

| MCP | Fonction | Gratuité / statut |
|---|---|---|
| **Postiz MCP** | Connecter des canaux, préparer, programmer/publier des posts et consulter l'analytics via Postiz. | Le serveur MCP est accessible, mais les fonctions dépendent du plan Postiz et des API de chaque réseau. Postiz auto-hébergé est une option logicielle ; vérifier les limitations des connecteurs. **À garder en phase ultérieure : publication manuelle au départ.** Docs : https://postiz.com/mcp |
| **Upload-Post MCP** | Publier et programmer images/vidéos/texte sur plusieurs plateformes, récupérer commentaires/analytiques selon les canaux. | Free plan annoncé mais limites de canaux/actions ; le fournisseur et les APIs des réseaux imposent leurs restrictions. À vérifier avant usage. MCP : https://mcp.upload-post.com/mcp |
| **Unsora MCP** | Pipeline de création IA et publication/scheduling vers comptes connectés. | Dépôt/service à inspecter et quota de génération à confirmer ; ne pas le traiter comme gratuit illimité. |
| **MCP Bluesky communautaires** | Publier, rechercher et lire le contenu Bluesky via AT Protocol. | Le protocole API est ouvert ; vérifier le dépôt MCP choisi et ses scopes. APIs : https://docs.bsky.app/ |
| **MCP Mastodon communautaires** | Lire flux, hashtags, publier et répondre sur une instance Mastodon. | API Mastodon libre ; chaque serveur a ses limites et règles. API : https://docs.joinmastodon.org/ |
| **MCP Telegram communautaires** | Envoyer des messages, publier dans canaux et gérer les bots autorisés. | Telegram Bot API gratuite ; le dépôt MCP est tiers et doit être vérifié. API : https://core.telegram.org/bots/api |
| **MCP Discord communautaires** | Gérer bots, messages, interactions et serveurs autorisés. | Discord API gratuite sous rate limits ; le dépôt MCP est tiers. API : https://discord.com/developers/docs/ |

## 17. MCP de développement, d'exploitation et de bases de données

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

# PARTIE C — Comment ces briques deviennent le logiciel complet

## 18. Modules applicatifs et intégrations à connecter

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

## 19. Ordre d'intégration recommandé — zéro paiement initial

### Lot 1 — socle gratuit permanent/local
1. FFmpeg + FFprobe pour le montage et le contrôle qualité.
2. Whisper/Faster-Whisper pour transcription et sous-titres.
3. ImageMagick/Sharp + OpenCV + PySceneDetect pour transformations et analyse vidéo.
4. OpenTimelineIO pour la timeline.
5. SearXNG + RSS + GDELT + Wikipedia/Wikidata + Hacker News pour recherche/veille.
6. Openverse + Wikimedia + Internet Archive + NASA + Pixabay (après obtention de clé) pour médias existants.
7. Argos/LibreTranslate pour traduction hors ligne.
8. Piper/Kokoro si licences des voix/modèles compatibles.
9. MCP Filesystem, Fetch, Playwright, Comfy MCP si ComfyUI est installé, video-editor-mcp, FF Montage.

### Lot 2 — API hébergées avec quotas réellement gratuits
1. Pollinations : texte/image/vidéo/audio/transcription/embeddings/3D/MCP, en surveillant le solde Pollen.
2. Groq : texte et transcription dans les limites affichées au compte.
3. OpenRouter : uniquement modèles `:free`, limite 50 requêtes/jour sans achat.
4. Cloudflare Workers AI : 10 000 Neurons/jour partagés.
5. Gemini API : uniquement modèles explicitement gratuits et selon les règles d'âge, de région, de données et de quota du fournisseur ; pas de supposition de gratuité pour les modèles image.
6. OCR.Space : quota gratuit de 500 requêtes/jour.
7. DeepL API Free : activer uniquement si le compte affiche encore le quota gratuit requis.

### Lot 3 — données sociales et publication
1. YouTube Data API + YouTube Analytics API pour chaîne connectée.
2. Meta Graph API / Instagram API / Threads API après permissions et revue.
3. Bluesky + Mastodon + Telegram + Discord en adaptateurs distincts.
4. TikTok Content Posting uniquement après audit/acceptation et conformité à son cas d'usage ; pas de TikTok Research API pour le produit commercial.
5. Reddit seulement avec autorisation écrite pour usage commercial.
6. X exclu du socle gratuit.
7. Postiz MCP reste optionnel et ultérieur ; le lancement garde la publication manuelle.

### Lot 4 — cloud editing / crédits d'essai (ne pas bâtir le produit dessus)
Shotstack, JSON2Video, Creatomate, crédits Replicate ou autres offres one-shot : utiliser pour expérimenter, mais chaque pipeline doit avoir une alternative locale.

---

# PARTIE D — règles techniques obligatoires

## 20. Registre central des fournisseurs

Chaque connecteur de l'application doit comporter ces champs :

- `provider_id`, `provider_name`, `category`, `integration_type` (REST, SDK, MCP, local CLI, local library)
- `official_docs_url`, `official_pricing_url`, `official_terms_url`, `license_url`
- `auth_type`, `secret_reference` (référence vers secret manager, jamais la clé elle-même)
- `free_status` (`FREE_LOCAL`, `FREE_QUOTA`, `TRIAL_ONLY`, `CONDITIONAL`, `PAID`, `PAUSED`, `UNVERIFIED`)
- `free_limit_description`, `limit_reset_period`, `card_required_status`, `country_status`
- `commercial_use_status`, `data_training_status`, `attribution_required`, `content_license_policy`
- `supported_actions`, `supported_models`, `supported_input_types`, `supported_output_types`
- `rate_limit`, `timeout_seconds`, `max_file_size`, `max_duration`
- `last_verified_at`, `last_tested_at`, `last_success_at`, `health_status`, `error_message`
- `fallback_provider_ids`, `priority`, `enabled_by_user`

La clé API doit être enregistrée côté serveur dans Cloudflare Worker Secrets ou un gestionnaire de secrets. Ne jamais l'exposer au navigateur, dans Firestore, dans Supabase ou dans les journaux.

## 21. Le sélecteur intelligent de moteurs

Quand l'utilisateur choisit « Générer », « Transcrire », « Traduire », « Monter », « Rechercher » ou « Publier », le système doit :

1. Déterminer la fonction requise et les formats compatibles.
2. Lister uniquement les fournisseurs marqués `FREE_LOCAL` ou `FREE_QUOTA` et `enabled_by_user=true`.
3. Exclure les fournisseurs dont la licence, l'autorisation commerciale ou la région n'est pas validée pour cette utilisation.
4. Vérifier état de santé, quota restant, limites de taille/durée, qualité disponible et temps estimé.
5. Proposer le moteur principal et les alternatives, sans basculer vers un service payant sans accord explicite.
6. Soumettre une tâche avec un identifiant unique, suivre l'état, stocker le résultat et enregistrer le fournisseur/modèle/versions utilisés.
7. En cas d'échec, basculer uniquement vers un fournisseur gratuit autorisé ; ne jamais déclencher silencieusement une facturation.
8. Afficher clairement « quota épuisé », « clé manquante », « approbation requise », « format incompatible », « fournisseur indisponible » ou « licence non vérifiée ».

## 22. Quatre règles essentielles pour le projet

- **Aucun service payant ne doit être appelé automatiquement.** Le système doit échouer proprement lorsque les offres gratuites sont épuisées.
- **Aucune API sociale ne donne accès à tout le réseau.** Les permissions, données privées et audits sont propres à chaque plateforme.
- **Une API qui livre un média ne garantit pas que le média est réutilisable commercialement.** Enregistrer la licence de chaque ressource et le crédit exigé.
- **Un MCP ne contourne pas les règles d'une API.** Il commande seulement les actions que l'utilisateur et le fournisseur autorisent.

---

# Sources officielles et références de vérification

- Pollinations API/MCP : https://gen.pollinations.ai/ ; https://github.com/pollinations/pollinations/tree/main/packages/mcp
- Comfy MCP : https://github.com/Comfy-Org/comfy-mcp
- MCP Video Gen : https://github.com/the-code-learner/MCP-video-gen
- FFmpeg editor MCP : https://github.com/PlbKin190/video-editor-mcp
- FFMontage : https://github.com/IsselSaizo/FFMontage
- GDELT : https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/
- YouTube Data API quotas : https://developers.google.com/youtube/v3/determine_quota_cost
- YouTube Analytics : https://developers.google.com/youtube/analytics
- Meta Insights : https://developers.facebook.com/docs/insights/
- TikTok Content Posting : https://developers.tiktok.com/products/content-posting-api/
- TikTok Research eligibility : https://developers.tiktok.com/products/research-api/
- Reddit commercial restrictions : https://support.reddithelp.com/hc/en-us/articles/14945211791892-Developer-Platform-Accessing-Reddit-Data
- Bluesky limits : https://bsky.network/docs/rate-limits/
- Mastodon public API/search : https://docs.joinmastodon.org/client/public/ ; https://docs.joinmastodon.org/methods/search/
- Telegram API : https://core.telegram.org/
- Google Trends alpha : https://developers.google.com/search/apis/trends
- Search Console API pricing : https://developers.google.com/webmaster-tools/pricing
- PageSpeed API : https://developers.google.com/speed/docs/insights/v5/get-started
- Gemini pricing : https://ai.google.dev/gemini-api/docs/pricing
- Groq rate limits : https://console.groq.com/docs/rate-limits
- OpenRouter free models : https://openrouter.ai/collections/free-models/
- Openverse API : https://api.openverse.org/v1/
- Pixabay API : https://pixabay.com/api/docs/
- Unsplash API : https://unsplash.com/documentation
- Pexels API (new key issuance paused) : https://www.pexels.com/api/
- Freesound API : https://freesound.org/docs/api/
- LibreTranslate : https://docs.libretranslate.com/
- OCR.Space : https://ocr.space/ocrapi
- Remotion license/pricing : https://www.remotion.dev/
- JSON2Video free credits : https://json2video.com/pricing/

## Note finale

Ce catalogue est volontairement plus large que les seuls générateurs. Il inclut les briques qui permettent de détecter une opportunité, la documenter, écrire un contenu, rechercher ou créer ses médias, monter la vidéo, ajouter l'audio et les sous-titres, exporter, publier, gérer les interactions et mesurer les résultats. Les offres d'essai ponctuelles, l'accès soumis à approbation et les licences non commerciales sont explicitement séparés des offres gratuites réellement exploitables.


---

# ANNEXE — NO_LIMITS_MEDIA_NETWORK_MEDIA_API_MCP_CATALOG_V1.md

# NO LIMITS MEDIA NETWORK — Catalogue étendu des API, MCP et moteurs multimédias

**État du catalogue : 29 novembre 2026**  
**Objectif :** identifier les moteurs qui peuvent réellement créer, transformer, monter, rendre ou analyser des images, vidéos et sons dans NO LIMITS MEDIA NETWORK.

> **Important — pas de promesse impossible :** il n'existe pas de catalogue fini de « toutes les API qui existent », et aucune API gratuite ne garantit une génération illimitée. Les fournisseurs ajoutent/retirent des modèles, changent les quotas, les régions, les prix et les conditions. Ce document rassemble un inventaire large de fournisseurs et outils connus, mais chaque intégration doit être vérifiée dans son pays, son compte et son contrat avant activation. « API disponible » ne veut pas dire « gratuite », « sans carte », « disponible au Cameroun » ou « autorisée pour usage commercial ».

## 1. Les cinq fonctions différentes à ne pas confondre

1. **Génération IA** : crée une image, un clip vidéo, une voix, une musique ou un effet sonore depuis un prompt ou des références.
2. **Édition IA** : modifie une image/vidéo existante (inpainting, outpainting, suppression d'objet, changement de décor, style, extension, upscale, restyle).
3. **Montage / rendu déterministe** : assemble des médias, coupe, recadre, ajoute titres, sous-titres, transitions, pistes audio et exporte un MP4. Ce n'est pas forcément de l'IA.
4. **Compréhension / analyse** : transcrit, résume, détecte les scènes, objets, silences, moments forts, visages/voix avec les autorisations nécessaires.
5. **MCP** : interface d'outils pour qu'un agent pilote un service ou un logiciel. Un MCP n'est généralement ni un modèle ni un crédit gratuit. Il utilise souvent la même clé et la même facturation que l'API sous-jacente.

## 2. Génération et édition d'images — fournisseurs API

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

### Modèles / familles image à prendre en charge comme connecteurs interchangeables

- FLUX (BFL et déploiements tiers), Stable Diffusion / SDXL, SD 3.x selon licence et disponibilité.
- Imagen / Gemini Image, GPT Image, Grok Imagine Image.
- Seedream (ByteDance via fournisseurs qui l'exposent), Nano Banana (Google via endpoints officiels ou agrégateurs), Ideogram, Recraft, Leonardo Phoenix/Lucid, Bria FIBO.
- Modèles spécialisés : inpainting, outpainting, image-to-image, product photography, typography, vector/SVG, segmentation, pose/control, style transfer, relighting, background replacement.

**Règle produit :** le catalogue doit être dynamique et alimenté par des registres de modèles vérifiés. Ne pas coder en dur un nom de modèle comme s'il était éternel.

## 3. Génération vidéo IA — fournisseurs et routes possibles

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

### Modèles vidéo à reconnaître dans le registre dynamique

Veo, Runway Gen, Kling, MiniMax/Hailuo, Luma Ray, Grok Imagine Video, Wan, Seedance, et tout modèle additionnel exposé par fal, Replicate, Runware, Leonardo, WaveSpeed, PiAPI ou autre route vérifiée.

**Important :** les modèles vidéo produisent généralement de courts clips, pas un long métrage monté automatiquement. Le produit doit générer des plans courts puis les assembler avec un moteur de montage.

## 4. Montage, assemblage, rendu et postproduction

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

### Pipeline de montage recommandé pour NO LIMITS

1. Générer ou importer les plans vidéo et images.
2. Télécharger immédiatement les sorties temporaires des fournisseurs et les copier dans R2/local, car certaines URLs expirent.
3. Transcrire l'audio et détecter les scènes/silences.
4. Créer une timeline structurée (JSON interne) : pistes vidéo, audio, voix, musique, sous-titres, titres, transitions, effets, format et durée.
5. Prévisualiser une version basse résolution.
6. Rendre le MP4 final avec FFmpeg sur le PC ou avec Remotion si animation typographique avancée.
7. Vérifier automatiquement codec, dimensions, durée, volume audio, sous-titres et fichier final.
8. Exporter les variantes 9:16, 16:9, 1:1 et 4:5, sans publier automatiquement.

Pour le PC Windows 11 avec 16 Go RAM et GPU intégré : commencer par FFmpeg CPU, rendu proxy 720p, files de tâches et limites de concurrence. Ne pas exécuter plusieurs générations/rendus lourds simultanément.

## 5. Images : édition, upscale, détourage, restauration et analyse

- **Upscale / restauration :** Real-ESRGAN, SwinIR, waifu2x (cas illustratif), Topaz API/Video AI selon offre, Magnific/Freepik API, modèles d'upscale de fal/Replicate/Runware.
- **Suppression d'arrière-plan / segmentation :** remove.bg API, PhotoRoom API, Clipdrop API selon disponibilité, BRIA RMBG, rembg, SAM/SAM2 et modèles de segmentation hébergés.
- **Inpainting / outpainting / effacement :** OpenAI Images, Gemini image, Stability AI, FLUX Kontext/édition selon endpoint, Adobe Firefly, fal/Replicate.
- **Vectorisation :** Recraft/Ideogram ou outils de vectorisation dédiés ; potrace et vtracer en local pour certains cas.
- **OCR :** Tesseract, PaddleOCR, EasyOCR, Google Cloud Vision, Azure AI Vision, AWS Textract, Gemini multimodal.
- **Vision et compréhension :** Gemini, modèles vision OpenAI, Qwen-VL et autres modèles déployés via fournisseurs, Florence, YOLO et OpenCV pour tâches spécialisées.

Les noms listés ici ne garantissent pas une API hébergée gratuite. Pour chaque outil, enregistrer : API officielle ou bibliothèque locale, licence, quotas, données conservées, régions et coût.

## 6. Audio : voix, narration, musique, effets et traitement

| Besoin | Fournisseurs / outils à évaluer | Rôle |
|---|---|---|
| Text-to-speech | ElevenLabs, Google Cloud TTS, Gemini TTS, OpenAI Audio, Azure Speech, Amazon Polly, Cartesia, PlayHT, Resemble AI, Deepgram Aura, Piper, Kokoro | Voix off, narration, personnages et voix de marque |
| Speech-to-text | Whisper / faster-whisper, Deepgram, AssemblyAI, Google Speech-to-Text, Azure Speech, AWS Transcribe, Gladia | Transcription, sous-titres, chapitrage et recherche dans les vidéos |
| Musique générative | Eleven Music, Stable Audio, MusicGen/AudioCraft, services musicaux propriétaires accessibles via API autorisée | Musique originale et instrumentaux ; droits commerciaux à vérifier piste par piste |
| Effets sonores | ElevenLabs SFX, modèles audio sur fal/Replicate, bibliothèques audio sous licence | Ambiances, bruitages et sons synchronisés |
| Traitement audio | FFmpeg, Audacity, librosa, SoX, RNNoise, Demucs, UVR selon licence | Nettoyage, réduction de bruit, séparation de pistes, normalisation et mixage |
| Analyse audio | Essentia, librosa, Whisper, pyannote.audio selon licence et conditions | BPM, tonalité, diarisation, détection de silences et structure |

**Ne pas intégrer de wrapper non officiel autour d'un site musical comme s'il s'agissait d'une API autorisée.** Vérifier la documentation officielle, les droits de génération et les règles d'utilisation commerciale.

## 7. MCP : serveurs et outils agentiques à étudier

Un serveur MCP donne à l'agent des outils. Il ne garantit pas de quota gratuit et ne doit jamais être confondu avec une API runtime destinée aux utilisateurs finaux.

| MCP / projet | Fonction potentielle | Nature / précautions |
|---|---|---|
| fal MCP | Rechercher et exécuter modèles image/vidéo/audio | Serveur officiel ; crédits fal et droits des modèles |
| Replicate MCP | Découvrir et lancer des modèles hébergés | Serveur officiel ; facturation Replicate |
| Black Forest Labs FLUX MCP | Générer/éditer avec modèles FLUX | Vérifier OAuth, compte et facturation BFL |
| Comfy Org MCP / ComfyUI MCP | Piloter workflows ComfyUI local ou cloud | Bon candidat pour workflows personnalisés ; GPU local requis pour certains modèles |
| Leonardo MCP | Génération média depuis outils agentiques | Vérifier URL officielle, OAuth et accès API |
| Cloudinary MCP | Gérer actifs et transformations média | OAuth/compte Cloudinary et quotas |
| Creatomate MCP | Créer et rendre vidéos via templates | Crédits Creatomate ; valider les paramètres et les sorties |
| JSON2Video MCP | Générer/rendre des vidéos à partir de JSON | Clé/compte et crédits ; vérifier serveur distant/local |
| Shotstack MCP | Piloter timelines et rendu | Vérifier statut bêta, schéma et facturation |
| Mux MCP | Opérations vidéo d'hébergement/traitement | Ne remplace pas le montage complet |
| IMG.LY MCP | Outils de l'éditeur intégré | Licence/SDK à vérifier |
| Blender MCP | Piloter Blender et scènes 3D | Communautaire selon projet ; exécuter dans environnement isolé |
| FFmpeg MCP | Exécuter des opérations média locales | Communautaire ; restreindre chemins, commandes et ressources |
| Remotion Agent Skills / outils | Aider un agent à construire des vidéos React | Skill/outillage, pas nécessairement serveur MCP |
| GitHub MCP | Gérer code, issues et documentation du projet | MCP de développement, pas moteur de création média |
| Filesystem MCP | Lire/écrire fichiers du projet | Restreindre strictement à un dossier autorisé |
| Playwright MCP | Tester interface et parcours web | Outil QA, pas création média |
| Docker MCP Toolkit | Contrôler services et environnements de développement | Risque opérationnel ; autorisations minimales |
| Cloudflare MCP | Gérer Workers/R2 et ressources Cloudflare | Ne donner accès qu'aux ressources nécessaires |
| Supabase MCP | Gérer le registre technique et la base technique | Seulement après connexion/autorisation explicite |

### Autres catégories de MCP à rechercher dans un catalogue vivant

- MCP des fournisseurs d'images, vidéo, voix, musique et upscaling.
- MCP d'éditeurs, de banques médias, de DAM et de stockage.
- MCP de recherche web, extraction web, navigateur et vérification des sources.
- MCP de transcription, sous-titrage, traduction et analyse vidéo.
- MCP de workflow/orchestration (n8n, Make, Pipedream et équivalents, selon support MCP officiel).
- MCP de développement, test, observabilité, logs, stockage et déploiement.

**Politique de validation :** n'ajouter un MCP que si le dépôt ou la documentation du mainteneur est identifiable, si la méthode d'authentification est claire, si les outils et permissions sont inspectés, et si un test isolé est réussi. Les répertoires communautaires sont des pistes, pas des preuves d'officialité.

## 8. Routage intelligent : comment le logiciel choisit le moteur

Pour chaque demande, l'utilisateur choisit un profil :

- **Gratuit/local d'abord** : outils locaux et allocations gratuites vérifiées, sans promettre un volume illimité.
- **Qualité maximale** : compare les moteurs disponibles selon coût, qualité, durée, résolution et licences.
- **Rapide** : modèles rapides et formats légers.
- **Cohérence personnage/marque** : référence d'identité visuelle, images de référence et modèles qui supportent les références.
- **Édition d'un média existant** : privilégie image-to-image ou video-to-video plutôt que de régénérer à l'aveugle.

Avant chaque génération, l'application affiche : fournisseur, modèle/version, résolution, durée, estimation de crédits/coût, quota restant si l'API l'expose, licence/conditions connues et risque d'échec. L'utilisateur confirme si l'opération peut coûter des crédits.

### Mécanisme de secours (fallback)

1. Vérifier la santé de l'API et les limites.
2. Si indisponible, proposer un autre fournisseur de la même catégorie.
3. Comparer les différences de qualité, durée, ratio et droits.
4. Ne jamais envoyer automatiquement une requête payante à un autre fournisseur sans consentement budgétaire.
5. Enregistrer fournisseur, version, paramètres, coût réel, temps, statut et identifiant de tâche.

## 9. Architecture recommandée pour intégrer beaucoup de fournisseurs

- `Provider Registry` : fournisseurs, API, MCP, modèles, pays/régions, plans, quotas, licence, état de vérification, dernière date de contrôle.
- `Capability Registry` : `text_to_image`, `image_edit`, `inpaint`, `upscale`, `text_to_video`, `image_to_video`, `video_edit`, `text_to_speech`, `speech_to_text`, `music`, `sfx`, `render_timeline`, `transcode`, `ocr`, etc.
- `Adapter` par fournisseur : authentification, validation, conversion de schéma, polling, webhook, gestion d'erreur et téléchargement de résultat.
- `Job Queue` : tâches asynchrones, reprise, limites de concurrence, annulation et idempotence.
- `Cost & Quota Guard` : estimation avant appel, budget quotidien/mensuel, seuils et arrêt automatique.
- `Media Asset Store` : stockage durable dans Cloudflare R2 et copie locale ; ne pas conserver seulement des URLs temporaires.
- `Render Engine` : timeline interne indépendante du fournisseur ; FFmpeg en premier, Remotion pour animations spécifiques.
- `Rights Ledger` : provenance, modèle, licence, termes d'utilisation, musique/stock, consentement et restrictions commerciales.
- `Audit Log` : qui a demandé quoi, modèle utilisé, paramètres, sortie, coûts, erreurs et approbation.

## 10. Schéma de données minimum

### `providers`
`id`, `name`, `category`, `official_docs_url`, `api_base_url`, `auth_type`, `region_support`, `cameroon_status`, `card_required_status`, `free_tier_status`, `commercial_use_status`, `verification_status`, `last_verified_at`.

### `models`
`id`, `provider_id`, `model_id_external`, `capabilities[]`, `input_schema`, `output_schema`, `supported_ratios[]`, `resolutions[]`, `duration_limits`, `pricing_reference`, `license_reference`, `is_active`, `last_verified_at`.

### `mcp_servers`
`id`, `name`, `maintainer`, `officiality`, `transport`, `endpoint_or_package`, `auth_type`, `tools_reviewed`, `permissions`, `security_status`, `last_verified_at`.

### `media_jobs`
`id`, `user_id`, `project_id`, `job_type`, `provider_id`, `model_id`, `input_asset_ids[]`, `parameters_json`, `estimated_cost`, `actual_cost`, `status`, `external_job_id`, `output_asset_ids[]`, `error_code`, `created_at`, `completed_at`.

### `assets`
`id`, `storage_key`, `media_type`, `mime_type`, `width`, `height`, `duration`, `size_bytes`, `checksum`, `source_job_id`, `license_status`, `created_at`.

### `render_projects`
`id`, `project_id`, `timeline_json`, `profile`, `render_engine`, `output_spec`, `status`, `output_asset_id`, `validation_report`.

## 11. Sécurité et conditions indispensables

- Toutes les clés API restent dans les secrets serveur Cloudflare, jamais dans React, le navigateur, Firestore public ou Git.
- Les tâches locales ne doivent pas exécuter des commandes arbitraires issues d'un prompt. FFmpeg doit recevoir des arguments validés et des chemins autorisés.
- Limiter taille/durée/type des fichiers, mémoire, CPU, durée des jobs et concurrence.
- Scanner les fichiers entrants, vérifier MIME réel et éviter les chemins arbitraires.
- Vérifier droits commerciaux, droits musicaux, droits des images de référence, consentement des personnes représentées et conditions des fournisseurs.
- Prévoir une modération des prompts et médias, des journaux d'audit et une validation humaine avant export/publication.
- Les MCP locaux et distants doivent avoir des permissions minimales. Ne pas donner un accès shell complet ou l'accès global au disque à un agent de production.

## 12. Ce qui doit être intégré en premier

### Niveau A — socle gratuit/local et robuste
1. FFmpeg (montage, conversions, sous-titres, export).
2. Remotion ou Motion Canvas (titres, motion design et templates) si nécessaire.
3. faster-whisper (transcription locale) et Tesseract (OCR) selon besoins.
4. ComfyUI seulement si le PC peut supporter les modèles choisis ; sinon utiliser un endpoint cloud à la demande.
5. Cloudflare Workers AI pour les modèles réellement présents dans le catalogue et dans les quotas.
6. Openverse/Wikimedia Commons pour rechercher des médias sous licence, avec vérification des licences de chaque fichier.

### Niveau B — connecteurs cloud multimodèles
- fal.ai, Replicate, Runware : intégrer d'abord un routeur, pas dix intégrations redondantes.
- Gemini/Imagen, OpenAI Images, FLUX/BFL, Stability, Runway : intégrer les fournisseurs directs dont les comptes et conditions sont validés.
- Veo, Kling, MiniMax, Luma, Wan, Seedance, Grok : exposer seulement les modèles réellement accessibles via une API documentée et autorisée.

### Niveau C — montage cloud et services spécialisés
- Shotstack / Creatomate / JSON2Video pour rendu hébergé si le coût est accepté.
- Cloudinary / Mux pour transformations, stockage, livraison ou pipeline vidéo.
- ElevenLabs / Google TTS / Azure Speech et un moteur STT pour la voix et les sous-titres.

## 13. Sources de vérification consultées

Les pages ci-dessous sont des points de départ. Les tarifs, quotas et disponibilités doivent être recontrôlés juste avant l'activation :

- Cloudflare Workers AI : https://developers.cloudflare.com/workers-ai/
- fal image API : https://fal.ai/docs/model-api-reference/image-generation-api/overview
- Runway model catalogue : https://dev.runway.com/models/catalog
- Runway API models : https://docs.dev.runwayml.com/guides/models/
- Leonardo API : https://leonardo.ai/api
- Grok Imagine API : https://x.ai/news/grok-imagine-api
- JSON2Video API : https://json2video.com/video-api/video-editing-api/
- Catalogue communautaire image API (pistes, à confirmer auprès des éditeurs) : https://github.com/yir-ai/free-image-generation-apis
- Répertoire MCP orienté création média (pistes, vérifier chaque mainteneur) : https://mcp.film/
- Répertoire d'API/MCP image : https://eater2.github.io/ai_agents_api_library/c/image-generation/
- Répertoire d'API/MCP vidéo : https://eater2.github.io/ai_agents_api_library/c/video-generation/

## 14. Décision finale pour NO LIMITS MEDIA NETWORK

Le logiciel ne doit pas dépendre d'un seul générateur. Il doit posséder une architecture multi-fournisseurs avec des adaptateurs, un registre actualisable et un moteur de montage indépendant. Les générations IA créent les éléments ; FFmpeg/Remotion assemblent les éléments ; les outils STT/TTS/musique apportent la couche audio ; les MCP pilotent certains services pour les agents.

**Le terme “aucune limite” doit devenir une ambition d'extensibilité, pas une promesse de génération illimitée :** ajouter autant de fournisseurs que nécessaire, mais contrôler chaque coût, quota, droit et disponibilité. Les services cloud gratuits ont toujours des limites ; les volumes très élevés exigent du matériel, du temps de calcul ou un budget.


---

# ANNEXE — NO_LIMITS_MEDIA_NETWORK_API_MCP_REGISTER_2026-11-29.csv

```text
category | service | role | status_2026_11_29 | free_allowance_or_limit | credit_card_requirement | cameroon_status | access_conditions_and_risks | mvp_decision | official_source | verified_date
AI inference | Cloudflare Workers AI | LLM, image models, speech-to-text | CANDIDATE | 10,000 Neurons/day free allocation; above requires Workers Paid and paid usage | Free allocation advertised; billing required for paid overage | Not individually tested from Cameroon | Model-specific performance and availability; use only after exact model test; no long-running video processing | Optional primary inference candidate after account and model test | https://developers.cloudflare.com/workers-ai/platform/pricing/ | 2026-11-29
AI inference | Groq API | LLM and speech models | CONDITIONAL | RPM/RPD/TPM/TPD and audio limits vary by model and organization; exact values are in account console | Not verified in official page reviewed | Not individually verified | Do not hard-code rates; handle 429 and Retry-After; confirm account eligibility and current plan | Optional secondary provider after successful account test | https://console.groq.com/docs/rate-limits | 2026-11-29
AI inference | Gemini API / Google AI Studio | Multimodal model inference and developer environment | RESTRICTED | Some models have a free tier with model-specific limits | Not applicable while restricted | Official region list includes Cameroon | Official terms require an API user to be at least 18 and prohibit API clients directed to or likely accessed by under-18 users; free-tier content may be used to improve products; do not bypass | Do not integrate in this context | https://ai.google.dev/gemini-api/terms | 2026-11-29
AI inference | Hugging Face Inference Providers | Hosted inference for models | NOT MVP | Current docs state Free accounts have no included monthly inference credits | Paid credits required for hosted inference | Not individually verified | Open model weights do not mean hosted inference compute is free | Exclude from zero-budget MVP | https://huggingface.co/docs/inference-providers/pricing | 2026-11-29
AI inference | Ollama / llama.cpp | Local text inference | CANDIDATE | No hosted API fee; uses local hardware and electricity | No API card | Local Windows PC | 16 GB RAM and integrated graphics limit practical model size and speed; use only small quantized models after testing | Optional local fallback for small tasks | https://ollama.com/ ; https://github.com/ggml-org/llama.cpp | 2026-11-29
AI inference | OpenAI API | LLM and multimodal inference | NOT MVP | Usage billed; ChatGPT subscription is separate from API billing | Payment method required for paid usage | Not individually verified | No durable free API quota assumed | Do not make a required dependency | https://openai.com/api/pricing/ | 2026-11-29
AI inference | Anthropic API | LLM inference | NOT MVP | Usage-based API billing; no durable no-cost tier assumed | Payment method required for paid usage | Not individually verified | Provider account eligibility and current terms must be checked before future consideration | Do not make a required dependency | https://www.anthropic.com/pricing | 2026-11-29
Web research | Tavily Search / Extract / Research | Web search and extraction for AI agents | CANDIDATE | 1,000 API credits/month on free Researcher plan | Official pricing says no credit card required for Free | Not individually tested; regional signup not confirmed | Endpoints consume credits at different rates; monitor reset date and balance | Good initial search candidate after account test | https://www.tavily.com/pricing | 2026-11-29
Web research | Exa Search / Contents / MCP | Semantic search, page contents and hosted MCP | CANDIDATE | $10 credits/month plus $10 onboarding bonus on Free Starter; 10 Search QPS listed | Official pricing says no payment method required for Starter | Not individually tested; regional signup not confirmed | Free credits limited; deep research can consume balance quickly; configure a spend guard | Good research/MCP candidate after account test | https://exa.ai/pricing | 2026-11-29
Web research | Firecrawl | Search, scrape, crawl and map | CANDIDATE | 1,000 credits/month; 10 requests/minute for scrape/map/search; 2 concurrent requests on Free | Official pricing says no credit card required | Not individually tested; regional signup not confirmed | Credits vary by endpoint; respect site terms/robots; HTTP 403/404 pages may still cost a credit | Useful optional page extraction service | https://www.firecrawl.dev/pricing | 2026-11-29
Web research | Brave Search API | Web and news search | CONDITIONAL | $5 free credits/month, applied to API usage | Card required to access the free monthly credits without prepaid balance | Not individually tested | No standalone free plan; documentation says card verification may place a temporary $0/$1 hold | Not first choice without an international payment card | https://api-dashboard.search.brave.com/documentation/resources/help-feedback | 2026-11-29
Web research | GDELT | Public news and event dataset | CANDIDATE | Publicly documented endpoints; no paid subscription assumed for basic exploration | No card requirement asserted | Not individually tested | Coverage and service guarantees vary; verify exact endpoint, query window and timestamps | Optional supplementary signal source | https://www.gdeltproject.org/ | 2026-11-29
Web research | Google Trends API Alpha | Programmatic search interest data | RESTRICTED_ALPHA | Access by application and acceptance only | Not established | Not individually verified | Alpha program; no general access guarantee | Do not make core functionality dependent on it | https://developers.google.com/search/apis/trends | 2026-11-29
Media search | Openverse API | Search openly licensed media | CANDIDATE | Anonymous and registered API access; rate and pagination limits apply | Not specified by source | Not individually tested | Verify the license for each work; terms put rights verification on user and reserve possible fees for heavy/commercial API use | Use only with per-asset license ledger and review | https://api.openverse.org/v1/ ; https://docs.openverse.org/terms_of_service | 2026-11-29
Media search | Wikimedia Commons / MediaWiki API | Search images, audio and video | CANDIDATE | Public API documented; use polite request patterns | Not specified by source | Not individually tested | License differs for every file; store author, license URL, source URL and attribution | Use with per-file license verification | https://www.mediawiki.org/wiki/API:Main_page ; https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia | 2026-11-29
Media search | Unsplash API | Photo search | CONDITIONAL | 50 requests/hour in Demo; up to 1,000/hour after Production approval | No payment requirement stated in docs reviewed; account/app registration required | Not individually tested | Must follow attribution, hotlinking and download tracking requirements; production tier requires approval | Optional photo source after API app review | https://unsplash.com/documentation ; https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines | 2026-11-29
Media search | Pixabay API | Photo, illustration and video search | CONDITIONAL | 100 requests per 60 seconds; 24-hour caching required | New-key signup not confirmed in this audit | Not individually tested | No mass downloads; show source; do not permanently hotlink photo URLs; check exact Content License | Optional only after key creation test | https://pixabay.com/api/docs/ | 2026-11-29
Media search | Pexels API | Photo and video search | UNAVAILABLE_NEW_KEYS | New API key issuance is currently paused | Not applicable while new issuance paused | Not individually verified | Official help article updated 2026-11-28 says new keys are paused; existing key holders may differ | Do not list as available for a new integration | https://help.pexels.com/hc/en-us/articles/900004904026-How-do-I-get-an-API-key | 2026-11-29
Social read/analytics | YouTube Data API | Public video, channel, playlist metadata and search | CONDITIONAL | Default project quota: 100 search.list calls/day; 100 videos.insert/day; 10,000 units/day for other endpoints | Google Cloud project credentials required; card requirement not asserted | Not individually tested | Endpoint quota costs differ; pagination consumes quota; no social publishing in MVP | Limited public research candidate | https://developers.google.com/youtube/data/getting-started ; https://developers.google.com/youtube/data/determine_quota_cost | 2026-11-29
Social read/analytics | YouTube Analytics API | Private channel analytics | NOT MVP_CONDITIONAL | Quota depends on associated Google API project | OAuth required; card requirement not asserted | Not individually tested | Requires user consent and read-only scopes; do not assume revenue metric access | Future read-only analytics only | https://developers.google.com/youtube/analytics/reference/ | 2026-11-29
Social publishing | TikTok Content Posting API | Upload draft or direct post | NOT MVP_APPROVAL_REQUIRED | No free quota assertion used | App registration, approved scope and user OAuth required | Not individually tested | Unaudited clients are restricted to private-view posts; Direct Post needs audit and UX compliance | Manual upload only in MVP | https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post ; https://developers.tiktok.com/docs/en/content-sharing-guidelines | 2026-11-29
Social data | Reddit Data API | Read public Reddit data | RESTRICTED_COMMERCIAL | No free commercial use assumed | Commercial usage requires permission and contract | Not individually tested | Reddit states commercial use requires prior permission and a contract | Do not integrate commercially without written permission | https://support.reddithelp.com/hc/en-us/articles/14945211791892-Developer-Platform-Accessing-Reddit-Data | 2026-11-29
Social network | Bluesky AT Protocol | Public data and account operations | CONDITIONAL | Limits vary by API service and PDS; public API rate limits described as generous | Not specified | Not individually tested | Rate limits evolve and differ by service; respect anti-spam controls | Optional later community module | https://bsky.network/docs/rate-limits/ | 2026-11-29
Social network | Mastodon API | Read and write via instances | CONDITIONAL | Default common-instance limits: 300 calls/5 min per account/IP; media upload 30/30 min | OAuth app and user token required | Not individually tested | Instance-specific rules may differ; inspect rate-limit headers and server policy | Optional later module | https://docs.joinmastodon.org/api/rate-limits/ ; https://docs.joinmastodon.org/spec/oauth/ | 2026-11-29
Community | Telegram Bot API | Notifications and bot messaging | NOT MVP | Free broadcast about 30 messages/second; stricter per-chat and group limits | Bot token required; no card for basic bot API documented | Not individually tested | Not a social analytics API; paid broadcasts use Telegram Stars | Future notification helper only | https://core.telegram.org/bots/faq | 2026-11-29
Community | Discord API | Bots and community operations | NOT MVP | Global bot limit up to 50 requests/second plus per-route limits | Developer app and bot token required | Not individually tested | Read actual rate-limit headers; do not hard-code per-route quotas | Future community notifications only | https://github.com/discord/discord-api-docs/blob/main/developers/topics/rate-limits.mdx | 2026-11-29
Hosting | Cloudflare Workers | Backend API and static assets | CANDIDATE_FREE | Workers Free: 100,000 requests/day; 10 ms CPU; 128 MB memory | Free plan available; paid upgrade requires billing | Not individually tested | Not suitable for long-running rendering; short API requests only | Recommended web backend after account test | https://developers.cloudflare.com/workers/platform/limits/ | 2026-11-29
Storage | Cloudflare R2 | Media object storage | CANDIDATE_FREE | 10 GB-month Standard storage; 1M Class A operations/month; 10M Class B operations/month; standard egress free | Cloudflare advertises free start without credit card; paid overage requires billing | Not individually tested | Free tier applies to Standard storage; monitor operations, storage and spend limits | Recommended storage within strict quota monitoring | https://developers.cloudflare.com/r2/pricing/ | 2026-11-29
AI hosting | Cloudflare Workers AI | Hosted inference allocation | CANDIDATE_FREE | 10,000 Neurons/day free; beyond requires Workers Paid and billed usage | Free allocation documented; paid overage requires paid plan | Not individually tested | Daily reset UTC; verify the model-specific usage and account quota | Optional hosted AI after model test | https://developers.cloudflare.com/workers-ai/platform/pricing/ | 2026-11-29
Database | Firebase Spark / Firestore | Authentication and app content data | CANDIDATE_FREE | Firestore: 1 GiB; 50,000 reads/day; 20,000 writes/day; 20,000 deletes/day; 10 GiB outbound/month | Spark advertises no payment method required | Not individually tested | One free Firestore database per project; some Firebase products/features require billing | Recommended app database within free quota | https://firebase.google.com/pricing ; https://firebase.google.com/docs/firestore/quotas | 2026-11-29
Database | Supabase Free | Technical/provider registry only | CANDIDATE_FREE | 500 MB database; 1 GB storage; 5 GB uncached + 5 GB cached egress; projects pause after one week inactivity | Payment requirement not asserted in pricing source | Not individually tested | Free projects pause on inactivity; do not make runtime product features depend on this DB | Separate engineering registry only | https://supabase.com/pricing | 2026-11-29
MCP | Supabase hosted MCP | Developer administration of technical registry | CANDIDATE_RESTRICTED | No separate MCP price asserted; underlying Supabase limits apply | OAuth / authorization required | Not individually tested | Set project_ref, read_only=true and minimal features; never expose developer MCP to end-users | Developer-only database maintenance | https://supabase.com/docs/guides/ai-tools/mcp | 2026-11-29
MCP | Cloudflare API MCP | Developer operations on Cloudflare account | CANDIDATE | No separate MCP charge asserted | OAuth/account authorization required | Not individually tested | Use least-privilege scopes; confirm any mutation, deployment or spend-related action | Developer-only infrastructure administration | https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/ | 2026-11-29
MCP | GitHub Remote MCP | Repository, issue and pull-request workflows | CANDIDATE | No separate MCP charge asserted; GitHub account/plan policies apply | OAuth or PAT depending on MCP host | Not individually tested | Use repository-scoped permissions and read-only toolsets where possible | Developer tooling only | https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md | 2026-11-29
MCP | Exa MCP | Search using MCP clients | CANDIDATE | Included with Exa Free Starter credits | Exa Free Starter says no payment method required | Not individually tested | Consumes Exa credits and follows Exa data terms | Research/developer MCP candidate | https://exa.ai/pricing | 2026-11-29
MCP | Context7 MCP | Current documentation for code libraries | CANDIDATE | Free account includes 1,000 API calls/month according to current docs | Standard setup uses OAuth; no API key needed | Not individually tested | Developer documentation tool only; not a customer integration | Recommended developer helper if available | https://context7.com/docs/overview ; https://context7.com/docs/installation | 2026-11-29
MCP | Filesystem MCP | Scoped local project files | CONDITIONAL | Local open-source server; no hosted quota | No provider card | Local Windows | Must allowlist the project directory; never expose the full user profile or drive | Local development only | https://github.com/modelcontextprotocol/servers | 2026-11-29
MCP | Playwright MCP | Browser-based UI tests | CONDITIONAL | Local testing tool; no hosted API quota assumed | No provider card for local run | Local Windows | Run only against development/staging; never automate social publishing | QA only | https://github.com/microsoft/playwright-mcp | 2026-11-29
MCP | Docker MCP Toolkit | Container development and diagnostics | CONDITIONAL | Local tooling; Docker plan/licensing terms apply | No hosted API card; local Docker terms apply | Local Windows | Restrict access to project containers; never expose Docker daemon publicly | Developer-only | https://docs.docker.com/ai/mcp-catalog-and-toolkit/ | 2026-11-29
Local media | FFmpeg | Local transcode, trim and render | CANDIDATE_OPEN_SOURCE | No API fee; uses local CPU, RAM and disk | No API card | Local Windows | Main license is LGPL, but optional GPL components exist; audit exact build and redistribution duties | Core local media engine after build/license review | https://www.ffmpeg.org/legal.html | 2026-11-29
Local media | Faster-Whisper | Local speech-to-text | CONDITIONAL_OPEN_SOURCE | No API usage charge; local compute and model download costs | No API card | Local Windows | Check model license separately; benchmark CPU/RAM on the actual PC | Optional local transcription engine | https://github.com/SYSTRAN/faster-whisper | 2026-11-29
```

---

# ANNEXE — NO_LIMITS_MEDIA_NETWORK_VISION_COMPLETE_A_Z.docx

NO LIMITS MEDIA NETWORK

Ma vision complète, expliquée de A à Z

Document maître de vision, de produit, de fonctionnement et de construction

Version consolidée — 29 novembre 2026
Projet personnel au départ • approche gratuite en priorité • extensible

Avant de commencer : ce que je veux vraiment construire

Je veux créer NO LIMITS MEDIA NETWORK parce que je veux disposer de mon propre environnement de travail pour imaginer, rechercher, fabriquer et améliorer des contenus destinés à Internet. Je ne veux pas ouvrir un simple site vitrine, ni un tableau de bord rempli de cartes décoratives, ni un chatbot auquel on demande d'écrire une légende. Je veux une application que je peux ouvrir chaque jour, utiliser réellement et dans laquelle tout mon travail reste organisé.

Je veux pouvoir arriver avec une idée encore vague, un sujet aperçu sur Internet, une vidéo, un fichier audio, un article, un document ou même une simple question. À partir de là, l'application doit m'aider à comprendre le sujet, chercher ce qui se passe, vérifier les informations, trouver un angle intéressant, imaginer plusieurs façons de le raconter, écrire le contenu, trouver ou créer les médias, monter le résultat, préparer les versions pour les plateformes et conserver les résultats pour progresser avec le temps.

Je veux commencer par l'utiliser moi-même. Je veux tester les méthodes, produire mes contenus, apprendre ce qui fonctionne et construire progressivement mon audience. Plus tard, si le produit devient assez solide, il pourra évoluer vers un service utilisé par d'autres créateurs. Mais la première version doit d'abord être excellente pour mon propre travail. Je ne veux pas qu'on sacrifie les fonctions utiles pour fabriquer trop tôt une vitrine commerciale.

Je prends le temps de l'expliquer parce que je ne veux pas qu'on réduise mon idée à quelques générateurs. Je veux une chaîne complète, avec des outils spécialisés qui travaillent ensemble, et pas un seul modèle IA censé tout faire.

Le nom « NO LIMITS » représente l'ambition d'un système extensible : pouvoir ajouter de nouvelles sources, de nouveaux modèles, de nouveaux moteurs de montage et de nouveaux réseaux au fur et à mesure. Cela ne veut pas dire promettre des générations infinies gratuitement. Les quotas, les licences, les capacités du PC et les coûts éventuels doivent toujours être visibles.

1. Le résultat que j'attends

L'application doit couvrir tout le parcours, sans perdre le travail entre les étapes :

Je veux que les étapes soient reliées. Par exemple, une idée enregistrée dans Viral Lab doit pouvoir devenir un projet, puis un script, un storyboard, une production vidéo, plusieurs déclinaisons et enfin un dossier d'export. Je ne veux pas devoir recopier les mêmes informations à chaque module.

2. Pour qui et pour quoi

Le premier utilisateur, c'est moi. L'application doit donc être personnelle, simple à prendre en main, mais suffisamment puissante pour accueillir beaucoup de projets. Elle doit fonctionner même si je ne possède pas encore une audience importante. Elle doit m'aider à construire cette audience, pas supposer que je l'ai déjà.

Je veux pouvoir créer des contenus en français, en anglais et dans d'autres langues lorsque les outils le permettent. Les langues envisagées comprennent notamment français, anglais, espagnol, portugais, allemand, italien, arabe, chinois, japonais, coréen, hindi et swahili. Une traduction ne doit pas être considérée automatiquement comme une adaptation réussie : il faut aussi adapter les expressions, le contexte, le rythme et les références.

Je veux pouvoir travailler sans montrer mon visage : voix off, images, animations, montage d'archives autorisées, storytelling, carrousels, captures d'écran, motion design, personnages originaux et formats documentaires. Mais le système ne doit pas m'imposer le faceless ; je dois pouvoir choisir selon le projet.

3. Les domaines de contenu : je ne veux pas être enfermé dans une niche

Je veux pouvoir travailler sur presque tous les sujets. Les domaines suivants sont des points de départ, pas une liste fermée. Je dois pouvoir créer mes propres catégories, sous-catégories et séries.

Anime, manga, manhwa et webtoon — Actualités, sorties, fiches d'œuvres, personnages, chronologies, recommandations, classements, comparaisons, explications d'univers et analyses. Jikan et AniList peuvent alimenter les recherches de métadonnées, sans remplacer la vérification des droits des images et extraits.

Films, séries et documentaires — Débriefs, analyses, explications de fins sans divulgation non souhaitée, tops, recommandations, comparaisons, fiches et contenus autour des thèmes. Les extraits audiovisuels doivent respecter le droit d'auteur et les règles de citation applicables.

Gagner de l'argent et opportunités en ligne — Recherche de plateformes de missions, tests d'applications, transcription, traduction, tâches IA, freelancing et outils rémunérateurs. Le système doit vérifier pays éligibles, conditions, méthodes de paiement, seuils, frais et preuves avant de présenter une opportunité.

Humour et divertissement — Sketchs, situations, formats récurrents, réactions, observations, personnages, dialogues et concepts partageables.

Mini-séries et web-séries — Univers, personnages, arcs narratifs, épisodes, cliffhangers, bible de série, continuité et calendrier de diffusion.

Tutoriels et formations — Guides pas à pas, démonstrations, explications, captures d'écran, plans de cours, exercices et formats courts/longs.

Tech, IA et logiciels — Nouveaux outils, comparatifs, tests, tutoriels, veille produit, usages pratiques, limites et démonstrations.

Business et entrepreneuriat — Études de cas, idées d'activité, outils, modèles économiques, erreurs, stratégies et ressources.

Top, listes et comparatifs — Top 5/10/20, meilleurs outils, sites, films, applications, ressources et classements. Chaque classement doit expliquer ses critères et sa date.

Sciences et découvertes — Vulgarisation, espace, nature, technologies, recherche, inventions et découvertes. Les affirmations doivent être sourcées.

Histoire, géographie et culture — Récits, biographies publiques, événements, lieux, civilisations, cartes et explications.

Musique et création artistique — Clips, visualizers, paroles originales fournies par moi, concepts visuels, coulisses, genres, ambiances et contenus autour de créations originales.

Jeux vidéo et culture Internet — Actualités, guides, explications, classements, communautés et formats de divertissement.

Éducation et vie pratique — Langues, compétences, productivité, outils, méthodes et explications accessibles.

Chaque domaine doit posséder des sources recommandées, des modèles de brief, des règles de vérification, des formats adaptés et des idées de séries. L'utilisateur doit pouvoir ajouter un domaine sans demander une refonte de l'application.

4. Comment je veux utiliser l'application au quotidien

4.1 Quand je n'ai qu'une idée

Je veux pouvoir écrire une phrase simple, coller un lien, importer un fichier ou décrire ce que j'aimerais faire. L'application doit me poser seulement les questions utiles : quel est le sujet, quel résultat je cherche, à qui je veux parler, dans quelle langue, sur quelle plateforme, sous quel format et avec quelles contraintes. Je dois pouvoir laisser certains champs vides et les compléter plus tard.

4.2 Quand je veux trouver une idée qui a du potentiel

Je veux lancer une recherche sur un domaine ou un sujet. Le système doit examiner les signaux disponibles, comparer les sources, repérer les questions que les gens posent, les angles déjà très utilisés et les angles moins exploités. Ensuite il doit proposer plusieurs concepts concrets, pas seulement une liste de titres. Pour chaque concept, je veux comprendre la promesse, le public visé, l'intérêt potentiel, le format conseillé, le niveau de travail, les sources et les inconnues.

Le score de potentiel doit être expliqué. Il peut estimer la clarté de la promesse, l'adéquation au public que j'ai décrit, la possibilité de retenir l'attention, la différenciation, la faisabilité et la solidité des informations. Il ne doit jamais prétendre prédire la viralité ou garantir des vues.

4.3 Quand je choisis un concept

Je veux pouvoir le transformer en projet sans perdre la recherche. Le projet conserve les sources, les idées rejetées, le concept retenu, les variantes, les notes et les décisions. Je peux ensuite générer plusieurs hooks, choisir un angle, demander un script, modifier chaque partie et conserver les versions.

4.4 Quand le contenu est prêt

Le système doit transformer le script en scènes et en plans. Pour chaque scène, je veux le texte parlé, le texte à l'écran, le visuel recherché ou à générer, le mouvement de caméra ou l'animation souhaitée, la durée indicative, la musique ou l'effet sonore, la transition et les sous-titres. Je dois pouvoir remplacer un média sans refaire tout le projet.

4.5 Quand je veux publier

L'application prépare les fichiers et les textes selon chaque plateforme. Elle me donne un dossier propre et un aperçu. Dans la première version, la publication reste manuelle : je télécharge, je publie moi-même sur le réseau, puis je peux enregistrer le lien et les résultats. L'indisponibilité d'un réseau ne doit jamais bloquer la création ni faire perdre un export.

5. Les espaces et onglets de l'application

01 — Dashboard / Centre de commande : Voir les projets récents, les tâches en cours, les prochaines actions justifiées, les erreurs, l'état des services, les exports récents et les résultats réellement enregistrés. Aucun faux compteur ni statistique inventée.

02 — Projects / Mes projets : Créer, classer, rechercher, dupliquer, archiver et reprendre les projets. Chaque projet possède son brief, son workflow, ses livrables, ses sources, ses médias, ses versions et ses destinations.

03 — Discovery Intelligence : Trend Radar, recherche web, recherche spécialisée, veille, listes de sujets, analyse de chaînes et contenus publics, Content Gap Finder, recherche régionale et mondiale, sources sauvegardées.

04 — Viral Lab : Générateur d'opportunités, hooks, angles, promesses, questions, formats, comparaison de concepts, scorecard explicable, idées de séries et Content Multiverse.

05 — Script Studio : Générateur de scripts, éditeur complet, structure narrative, storytelling, dialogues, voix off, rétention, chapitrage, versions, bibliothèque et vérification des affirmations.

06 — Content Factory : Brief de production, storyboard, shot list, fiches de scènes, campagnes, séries, univers de contenu, calendrier éditorial et liens entre épisodes.

07 — Visual Studio : Recherche de médias, génération d'images, édition, variations, détourage, inpainting si disponible, upscale, miniatures, kits de marque et contrôle des licences.

08 — Video Studio : Import vidéo, détection de scènes, clip finder, découpage, timeline multipiste, titres, transitions, effets, synchronisation audio, sous-titres, prévisualisation, file de rendu et export.

09 — Audio Studio : Import/enregistrement, transcription, voix off, synthèse vocale si disponible, nettoyage, séparation de pistes si possible, musique, effets sonores, mixage et bibliothèque audio.

10 — Repurposing Studio : Vidéo longue vers Shorts/Reels/TikTok, podcast vers clips, article vers vidéo, PDF vers contenu, interview vers extraits, citations, carrousels et variantes.

11 — Platform Intelligence : Profils des plateformes, formats, ratios, durées, zones de sécurité, titres, descriptions, mots-clés, hashtags, miniatures, checklists et règles de publication.

12 — Engagement Lab : Questions à poser dans une publication, sondages, quiz, CTA, sujets de discussion, invitations à commenter, brouillons de réponses et analyse des thèmes de commentaires autorisés.

13 — Experiments : Comparaison de hooks, titres, miniatures, scripts, durées, formats et horaires. Les conclusions doivent reposer sur des données réelles et tenir compte de la taille de l'échantillon.

14 — Performance Intelligence : Saisie manuelle des vues, impressions, clics, CTR, rétention, durée de visionnage, commentaires, partages, abonnements et revenus lorsque ces données existent. Comparaison par sujet, format, langue, compte et plateforme.

15 — Library / Bibliothèque : Tous les scripts, idées, images, vidéos, sons, miniatures, projets, exports, sources, licences, modèles et archives. Recherche, filtres, tags, liens vers projets et historique.

16 — Export Center : Paquets prêts à publier, presets, historique des rendus, variantes par destination, rapports de qualité, sources, crédits et fichiers de sous-titres.

17 — Integration Hub : Catalogue vivant d'API, MCP, logiciels locaux, modèles et fournisseurs. Connexions, tests, documentation, quotas, limites, licences, coûts, disponibilité régionale et journal des vérifications.

18 — Task Queue / Automation Center : Tâches longues, priorités, progression, reprises, annulation, dépendances, erreurs, notifications et automatisations contrôlées.

19 — Settings : Profil créateur, langues, préférences, voix de marque, stockage, confidentialité, performance, raccourcis, sauvegarde, export et suppression des données.

6. Les fonctions de recherche et d'intelligence

Recherche Web et vérification

Je veux pouvoir chercher sur le Web, ouvrir les pages, extraire les informations autorisées, comparer plusieurs sources et enregistrer les références. Une fiche source conserve le titre, l'URL, l'éditeur, la date de publication si connue, la date de consultation, un extrait, le type de source et les réserves. Les faits confirmés, les interprétations et les idées créatives doivent être séparés.

Veille et détection de sujets

Je veux enregistrer des mots-clés, niches, chaînes publiques, sites, flux RSS et thèmes. Le système peut vérifier périodiquement les nouvelles publications selon les limites des services et me signaler les changements. Il doit expliquer pourquoi un sujet apparaît dans la veille.

Analyse de contenus et chaînes

Quand les données sont accessibles légalement, je veux examiner les thèmes, titres, durées, formats, fréquences, commentaires publics et réactions disponibles. Je veux comprendre les choix éditoriaux, pas copier les contenus. Les métriques privées ne sont accessibles que pour mes propres comptes autorisés.

SEO et recherche de mots-clés

Je veux trouver des expressions, questions, sujets associés, intentions de recherche, termes longue traîne et idées de titres. Si une source ne fournit pas de volume, le système doit afficher qu'il n'est pas disponible au lieu d'inventer un nombre.

Analyse des opportunités

Je veux voir les sujets déjà saturés, les questions sans réponse claire, les angles régionaux, les formats qui pourraient être mieux expliqués et les possibilités de créer une série durable.

7. Les générateurs créatifs : ce qu'ils doivent produire

Générateur d'idées

Propose plusieurs concepts détaillés avec titre de travail, promesse, question centrale, public, angle, format, durée indicative, ressources nécessaires, niveau d'effort, sources et points à vérifier.

Hook Laboratory

Produit plusieurs accroches distinctes : question, surprise, contraste, problème, promesse, récit, erreur fréquente, classement, révélation progressive, démonstration ou défi intellectuel. Il explique quel ressort chaque accroche utilise.

Générateur de scripts

Produit une structure adaptée au format : ouverture, contexte, développement, preuves, transitions, conclusion et appel à l'action. Le script reste modifiable scène par scène.

Story Architect

Gère récits, personnages, arcs, épisodes, cliffhangers, continuité, dialogues et bible d'une mini-série ou web-série.

Storyboard

Transforme chaque partie du script en plan visuel avec description, composition, mouvement, durée, texte à l'écran, audio, média nécessaire et prompt éventuel.

Générateur de publication

Prépare titre, description, résumé, hashtags, mots-clés, question à poser, sondage, commentaire épinglé suggéré et CTA. Chaque variante respecte la plateforme ciblée.

Content Multiverse

À partir d'une recherche ou d'un script maître, prépare des versions distinctes : vidéo longue, short, carrousel, post image, audio, article, newsletter ou série, selon les ressources disponibles.

8. Image, vidéo, audio et montage : les moteurs doivent être distincts

C'est un point central de ma demande. Je ne veux pas que le produit se contente d'appeler un modèle de texte et prétende avoir créé une vidéo. Il faut distinguer les services qui génèrent les médias, ceux qui les recherchent, ceux qui les éditent et ceux qui font réellement le montage et le rendu.

Pour le montage, je veux une vraie timeline avec pistes vidéo, image, voix, musique, effets, texte et sous-titres. Je dois pouvoir déplacer, couper, raccourcir, rallonger, recadrer, régler le volume, ajouter un fondu, changer une scène et prévisualiser. Le rendu final doit produire un vrai fichier vidéo ou audio, pas une maquette.

FFmpeg doit être le moteur de base pour les opérations média automatisables. Shotcut ou Kdenlive peuvent servir à reprendre et finaliser visuellement les montages. Remotion ou Motion Canvas peuvent produire des animations programmatiques. Blender est utile pour certaines scènes 3D, mais ne doit pas être imposé à chaque projet.

Le système doit tenir compte du PC disponible : Windows 11, 16 Go de RAM, processeur Intel Core 5 et graphique intégré. Il faut donc commencer avec des rendus proxy, des tâches limitées, des prévisualisations légères et éviter plusieurs traitements lourds simultanés. Les modèles locaux doivent être testés sur la machine avant d'être proposés comme réellement utilisables.

9. Adaptation à toutes les plateformes

Je veux que l'application puisse préparer du contenu pour les réseaux les plus pertinents, sans supposer que toutes les API donnent les mêmes possibilités. Le catalogue de plateformes doit pouvoir s'étendre.

YouTube — Vidéos longues, Shorts, lives, playlists, miniatures, titres, descriptions, chapitres, sous-titres et suivi des performances de ma chaîne lorsque l'accès est autorisé.

TikTok — Vidéos verticales, accroches rapides, texte à l'écran, description, sons et contraintes de publication. La publication via API dépend de l'audit et des permissions ; la première version reste manuelle.

Instagram — Reels, carrousels, posts, stories selon les outils et autorisations disponibles. Préparer des variantes et vérifier les limites de chaque format.

Facebook — Reels, vidéos, posts, Pages et groupes lorsque les règles d'accès le permettent.

Threads et X — Posts textuels, visuels, vidéos, fils et variantes de ton. X ne doit pas être considéré comme une API gratuite.

Pinterest — Épingles, idées visuelles, formats verticaux, titres et descriptions optimisés.

Reddit — Posts adaptés aux communautés, règles de subreddit et participation humaine. L'accès aux données et l'usage commercial nécessitent une attention particulière.

Discord et Telegram — Annonces, extraits, messages communautaires, médias et interactions permises par les bots.

Twitch — Clips, annonces, contenus autour des streams et catégories.

Mastodon, Bluesky, PeerTube et Lemmy — Formats et publications adaptés aux réseaux décentralisés, selon les instances et leurs capacités.

Pour chaque plateforme, l'application doit maintenir un profil de format : ratio, dimensions, durée, poids, codec si nécessaire, zones de sécurité, miniature, règles de texte, champs disponibles, sous-titres et restrictions connues. Ces règles doivent être datées et modifiables.

Je veux aussi gérer plusieurs comptes sur une même plateforme. Par exemple, plusieurs chaînes YouTube ne doivent jamais être confondues. Chaque variante de contenu doit être reliée à une destination précise : réseau, compte, langue et campagne.

10. Questions, commentaires et interactions

Je veux que le système ne s'arrête pas à la vidéo. Il doit aussi m'aider à préparer la conversation autour de la publication. Pour chaque contenu, il peut proposer des questions ouvertes, sondages, quiz, appels à partager une expérience, demandes d'avis, commentaires épinglés et réponses possibles aux commentaires reçus.

Les questions doivent être pertinentes pour le sujet et donner envie de répondre naturellement. Je veux éviter les questions artificielles qui n'ont aucun rapport avec le contenu. Les réponses générées restent des brouillons que je peux relire. La modération et les réponses publiques doivent rester sous mon contrôle.

Quand les APIs ne donnent pas accès aux commentaires ou messages, l'application doit me permettre de coller ou importer les données manuellement, sans prétendre être connectée.

11. Publication, suivi et apprentissage

La première version prépare la publication mais ne publie pas automatiquement. Je veux garder la main : je télécharge le pack, je publie moi-même, puis j'enregistre le lien, la date et les statistiques que je peux consulter. Une intégration de publication pourra être étudiée plus tard, réseau par réseau, après autorisations et tests.

Le suivi doit permettre de comparer les performances réelles : vues, impressions, durée moyenne, rétention, clics, CTR, commentaires, partages, abonnements, revenus et autres indicateurs fournis par la plateforme. Les champs indisponibles restent vides ou indiqués comme non fournis.

Le système doit ensuite me montrer des enseignements utiles : quels sujets ont mieux fonctionné dans mes propres données, quelles accroches ont retenu l'attention, quels formats ont obtenu des résultats, quelles durées semblent adaptées, quelles langues ou plateformes méritent un nouvel essai. Il doit distinguer corrélation et causalité et ne pas tirer de conclusion définitive à partir de quelques publications.

12. Les connecteurs, API et MCP : un catalogue vivant, pas une liste décorative

Je veux intégrer le plus grand nombre possible de services gratuits et de solutions open source, avec une ambition de catalogue qui puisse dépasser 1 000 entrées. Je ne veux pas qu'on s'arrête à 20 ou 100 services simplement parce que c'est plus facile. Mais je veux que chaque entrée soit honnête : enregistrée, documentée, testable et classée selon son état réel.

Il faut distinguer quatre choses : une API utilisée directement par l'application ; un serveur MCP qui expose des outils à un agent ; un logiciel local installé sur mon PC ; et une bibliothèque ou un modèle que le système peut exécuter lui-même. Un MCP gratuit ne rend pas gratuite l'API qu'il commande. Un modèle open source ne signifie pas que son hébergement cloud est gratuit.

Chaque fiche de connecteur doit contenir : nom, catégorie, type, mainteneur, site officiel, documentation, dépôt source si open source, capacités, méthode d'authentification, régions, conditions d'âge, besoin de carte, quota gratuit, limites, licence, usage commercial, données conservées, risques, date de vérification, statut de test, dernier résultat, solution de secours et modules qui l'utilisent.

Le catalogue doit permettre la recherche, les filtres, l'import/export CSV/JSON/OpenAPI, les tests de connexion, le suivi des quotas et la désactivation d'un fournisseur. Les intégrations réellement actives doivent être prouvées par un test réel. Aucune fausse coche verte.

13. Catalogue initial de familles et services à étudier

Recherche et veille : GDELT DOC 2.0, GDELT Events/GKG, Hacker News API, Algolia HN Search, Wikipedia/MediaWiki, Wikidata SPARQL, OpenAlex, Crossref, arXiv, RSS/Atom, SearXNG, Tavily, Exa, Firecrawl, Fetch/HTTP.

Anime, manga et divertissement : Jikan, AniList, Kitsu, TVmaze, TMDB (conditions et clés), OMDb (clé/quotas), Wikidata, Wikipedia, Internet Archive selon collection et droits.

IA texte et multimodal : Gemini API/AI Studio, Groq, OpenRouter modèles gratuits, Cloudflare Workers AI, Ollama, llama.cpp, modèles locaux Hugging Face. L'éligibilité, les limites et les conditions doivent être vérifiées avant activation.

Images : Pollinations, ComfyUI, FLUX/BFL, Stability, Openverse, Wikimedia Commons, NASA, Internet Archive, Pixabay API, Unsplash API, Pexels API selon disponibilité, ImageMagick, Sharp, OpenCV, rembg, Real-ESRGAN.

Vidéo générative : Pollinations si le service vidéo est réellement actif, Wan, LTX-Video, CogVideoX, HunyuanVideo en local ou via hébergeur, et modèles hébergés tels que Veo, Kling, Hailuo/MiniMax, Luma, Runway, Grok Imagine Video, Seedance uniquement si API autorisée et budget/accès vérifiés.

Montage et rendu : FFmpeg, FFprobe, Shotcut, Kdenlive, OpenShot, Blender, Remotion, Motion Canvas, Revideo, Editly, MoviePy, OpenTimelineIO, HyperFrames.

Audio : Whisper, Faster-Whisper, Groq STT, Piper, Kokoro, Audacity, SoX, RNNoise, Demucs, librosa, Freesound API et bibliothèques audio sous licence.

Transcription, traduction et OCR : Whisper/Faster-Whisper, Argos Translate, LibreTranslate, DeepL API Free si accès confirmé, Tesseract, PaddleOCR, EasyOCR, OCR.Space selon quota.

Réseaux sociaux : YouTube Data API, YouTube Analytics/Reporting, Meta Graph API, Instagram API, Threads API, TikTok Content Posting API après audit, Bluesky AT Protocol, Mastodon API, Lemmy API, PeerTube API, Telegram Bot API, Discord API, Twitch API, Pinterest API, LinkedIn API selon accès. Reddit sous autorisation commerciale si nécessaire ; X exclu du socle gratuit.

Stockage et infrastructure : Cloudflare Workers, Static Assets, R2, Queues selon besoin, Firebase Authentication, Firestore, Supabase/PostgreSQL pour registre technique distinct, GitHub.

Automatisation et agents : n8n, Activepieces, Node-RED, Kestra, Temporal, MCP Filesystem, Fetch, Playwright, GitHub MCP, Cloudflare MCP, Supabase MCP, Comfy MCP, FFmpeg/video-editor MCP selon mainteneur et sécurité.

Cette liste rassemble des pistes et des candidats issus des documents de travail. Elle ne signifie pas que chaque service est gratuit, accessible depuis le Cameroun, autorisé pour un usage commercial ou déjà testé. Les offres changent. Le registre CSV daté du 29 novembre 2026 doit être conservé comme annexe de référence et chaque service revalidé avant activation.

Gemini fait partie des fournisseurs que je souhaite étudier, mais il ne faut jamais contourner les conditions officielles d'âge, de région ou de compte. Si un service n'est pas légalement accessible dans mon contexte ou si ses conditions ne conviennent pas, il doit rester désactivé et une alternative conforme doit être proposée.

14. Architecture technique que je veux respecter

Le principe est simple : chaque composant a un rôle précis. Firebase garde les données opérationnelles de l'application. Supabase reste un espace technique distinct utilisé par ChatGPT seulement après connexion et autorisation. Les fichiers médias vont dans R2 et/ou dans le stockage local prévu. Les secrets restent dans les variables sécurisées du serveur, jamais dans le code frontend ni dans GitHub.

La machine locale connue est sous Windows 11 avec 16 Go de RAM, un Intel Core 5 et un GPU intégré. L'application doit prévoir un mode performance, des rendus proxy, des limites de concurrence et des tâches reprenables. Elle ne doit pas faire comme si cette machine pouvait exécuter tous les modèles vidéo lourds.

15. Design et expérience visuelle

Je veux un site qui ressemble à un logiciel professionnel haut de gamme, avec une vraie profondeur visuelle et une finition soignée. Je ne veux surtout pas un design de jeu vidéo, un tableau de bord futuriste rempli de néons, ou une page d'accueil vitrine avec quelques cartes. Le rendu doit être moderne, précis, agréable et crédible comme un outil de production utilisé tous les jours.

La base doit rester un workspace organisé : barre supérieure, navigation latérale regroupée, zone de travail centrale, inspecteur contextuel rétractable, tables, formulaires, éditeurs et timelines. La 3D doit être utilisée avec mesure : profondeur, transitions, visualisations utiles et éléments de marque, pas des objets flottants qui gênent le travail.

La direction visuelle envisagée est sombre et élégante : graphite, surfaces légèrement différenciées, texte très lisible, accents cyan et violet discrets, états verts/ambre/rouges cohérents. Le mode clair doit aussi être disponible. Les animations doivent être fluides mais désactivables. Le système doit rester utilisable sur une machine avec graphique intégré.

Chaque page doit avoir un vrai objectif, une action principale, des actions secondaires, des filtres utiles, un état vide, un état de chargement, un état d'erreur, un état de succès, une sauvegarde et un historique lorsque cela s'applique. Les pages ne doivent pas toutes être une grille de cartes identiques. Un éditeur doit ressembler à un éditeur, une bibliothèque à une bibliothèque, une timeline à une timeline et un catalogue à un catalogue.

16. Les règles qui ne doivent jamais être oubliées

Je veux une application réellement fonctionnelle, pas une maquette, une landing page ou un chatbot décoré.

Chaque bouton doit exécuter une action réelle ou afficher clairement pourquoi elle n'est pas disponible.

Aucune tendance, statistique, source, connexion ou publication ne doit être inventée.

Les projets, scripts, médias, exports et résultats doivent être sauvegardés durablement.

Ne jamais exposer les clés API, tokens OAuth ou secrets dans le navigateur, le dépôt Git, les journaux ou les exports.

Aucune dépense ou activation d'un service payant ne doit être faite automatiquement.

Les droits d'auteur, licences, attributions, conditions d'usage commercial et restrictions des médias doivent être conservés.

Une erreur de fournisseur ne doit pas faire perdre le travail ni bloquer les autres étapes.

Les traitements longs doivent être asynchrones, suivre leur progression, être annulables si possible et pouvoir reprendre après interruption.

La publication reste manuelle dans la première version. Aucun réseau social ne doit être publié sans validation humaine.

Les comptes multiples doivent être séparés et identifiés précisément.

Les langues et variantes doivent être suivies séparément, avec un lien vers le contenu source.

Les opérations destructives, changements de base de données, déploiements de production et rotations de secrets demandent une autorisation explicite.

Un module n'est terminé qu'après tests, sauvegarde, gestion des erreurs et preuve de fonctionnement.

17. Comment construire sans tout casser

Je veux avancer étape par étape, mais cela ne signifie pas livrer un produit incomplet en public. Les étapes sont des étapes de construction et de validation privées. On ne publie pas une version publique tant que l'ensemble demandé n'est pas prêt.

18. Ce qui signifie réellement « terminé »

Un module ne peut pas être déclaré terminé simplement parce que sa page s'affiche. Il doit être utilisable du début à la fin. Les formulaires doivent valider les données. Les actions doivent sauvegarder et recharger. Les erreurs doivent être compréhensibles. Les tâches longues doivent avoir un état. Les permissions doivent être contrôlées côté serveur. Les résultats doivent être vérifiables.

La route et la navigation fonctionnent.

Les données sont persistées et reviennent après reconnexion.

Les états chargement, vide, erreur, succès et quota sont prévus.

Les erreurs de fournisseurs sont gérées et ne détruisent pas les données.

Les tests automatisés ou manuels sont réellement exécutés et leurs résultats rapportés.

Les secrets ne sont pas exposés.

Les limites et capacités réelles sont documentées.

Les captures d'écran et preuves de fonctionnement sont conservées.

Le build de production réussit avant toute livraison.

19. Ce que je ne veux pas

Je ne veux pas d'un site vitrine présenté comme le produit fini.

Je ne veux pas d'un design qui ressemble à un jeu ou à un cockpit de science-fiction.

Je ne veux pas d'une collection de boutons qui ne font rien.

Je ne veux pas que toute la création dépende d'un seul générateur ou d'une seule API.

Je ne veux pas qu'on me propose des services payants comme s'ils étaient gratuits.

Je ne veux pas qu'on affirme qu'une API est accessible depuis le Cameroun sans vérifier.

Je ne veux pas qu'on considère une API ou un MCP comme opérationnel avant un vrai test.

Je ne veux pas de publication automatique dans la première version.

Je ne veux pas qu'une plateforme indisponible bloque la production.

Je ne veux pas perdre mes projets, scripts, médias ou historiques.

Je ne veux pas qu'on remplace mes choix d'architecture sans m'en parler.

Je ne veux pas que l'on commence à développer tous les modules en même temps sans vérifier le socle.

20. Les fichiers de référence de ma bibliothèque

Ce document rassemble et harmonise les grandes demandes, les décisions et les idées retrouvées dans les fichiers de la bibliothèque ChatGPT et dans nos échanges. Les documents ne disent pas tous la même chose parce que le projet a évolué. Les décisions les plus récentes et les plus détaillées ci-dessous gouvernent la vision actuelle.

Les anciens documents mentionnaient parfois Netlify, un site public ou une architecture Postiz/Tailscale comme élément central. La vision consolidée la plus récente retient Cloudflare à la place de Netlify, Firebase/Firestore pour les données de l'application, Supabase comme base technique séparée via MCP, et la publication manuelle au départ. Postiz et Tailscale restent des composants optionnels/futurs et ne doivent pas devenir une dépendance du premier produit.

Les fichiers opérationnels de Postiz, Docker et Kilo décrivent aussi un système de production local déjà étudié. Ils ne doivent pas être confondus avec l'application web à construire : ils peuvent être reliés plus tard, mais l'application doit d'abord être utile et autonome dans son périmètre.

21. Résumé final — ma demande en une seule vision

Je veux que NO LIMITS MEDIA NETWORK soit mon propre studio intelligent de recherche, d'idéation, de stratégie et de production multimédia. Je veux pouvoir partir d'un sujet dans n'importe quel domaine, découvrir ce qui mérite d'être traité, vérifier les informations, trouver un angle original, construire un script, préparer les scènes, rechercher ou générer les médias, monter réellement le contenu, produire les sous-titres, adapter le résultat à plusieurs plateformes et langues, exporter un pack complet, publier moi-même et analyser les résultats pour faire mieux la fois suivante.

Je veux beaucoup de sources et de moteurs spécialisés, pas une dépendance unique. Je veux un catalogue extensible pouvant accueillir plus de 1 000 API, MCP, logiciels locaux et fournisseurs, avec un vrai contrôle des accès, quotas, coûts, licences, conditions d'utilisation et disponibilité depuis mon pays. Je veux commencer avec les outils gratuits, open source et locaux, et ne jamais déclencher une dépense sans mon accord.

Je veux une application au design professionnel, moderne et soigné, avec une vraie organisation de travail et des écrans adaptés à chaque fonction. La 3D peut enrichir l'expérience, mais elle ne doit jamais transformer le produit en jeu vidéo. Je veux des données persistantes, des fichiers protégés, des tâches reprenables, des résultats vérifiables et une application qui ne perd jamais mon travail.

Je veux commencer seul, construire le produit complètement avant de le présenter au public, et garder la possibilité de le faire évoluer plus tard. C'est cette vision qu'il faut respecter. Il ne faut pas choisir à ma place une version simplifiée qui ne répondrait plus à ce que je demande.

Annexe — règle de traitement des connecteurs

Pour chaque nouveau connecteur, l'équipe doit vérifier la documentation officielle, l'accès depuis le Cameroun, l'âge et les conditions de compte, l'existence d'un plan réellement gratuit, le besoin éventuel de carte bancaire, les quotas, la licence, l'usage commercial, la politique de données, les permissions et la possibilité de tester. Le résultat doit être daté. Si l'une de ces informations manque, le statut reste « à vérifier ».

Le catalogue doit pouvoir croître au-delà de 1 000 entrées par import et découverte, mais le nombre d'entrées n'est pas un indicateur de qualité. Les indicateurs utiles sont le nombre de connecteurs testés, actifs, gratuits dans les conditions retenues, disponibles dans la région, et effectivement utilisés par un workflow.


[TABLE]


Parcours complet | Ce que l'application doit m'apporter

Recherche | Explorer le Web, les bases de données, les actualités, les documents et les sources spécialisées.

Veille et tendances | Repérer les sujets qui montent, les questions récurrentes, les nouveautés et les opportunités.

Analyse | Comprendre les contenus publics, les chaînes, les formats, les audiences décrites par les sources et les espaces encore peu traités.

Idées et stratégie | Trouver des angles, des concepts, des séries, des formats et des plans de contenu adaptés à un objectif.

Écriture | Créer hooks, scripts, dialogues, titres, descriptions, questions, CTA et variantes.

Préproduction | Construire storyboard, liste de plans, consignes visuelles, narration et liste des ressources nécessaires.

Médias | Rechercher des images, vidéos, musiques, effets et éléments graphiques autorisés ; générer ou transformer ce qui manque.

Production | Créer voix, musique, séquences, animations, illustrations et sous-titres.

Montage | Assembler réellement les médias, travailler sur plusieurs pistes, ajuster le rythme, mixer et rendre les fichiers.

Adaptation | Préparer une version distincte par réseau, format, durée, langue et compte cible.

Export et publication | Créer un dossier prêt à publier. Au départ, je publie manuellement moi-même.

Suivi et apprentissage | Enregistrer les résultats réels, comparer les contenus et améliorer les prochaines productions.


[TABLE]


Besoin | Familles d'outils et exemples à intégrer/évaluer | Rôle

Images génératives | Pollinations, Gemini/Imagen selon accès et éligibilité, FLUX/BFL, Stability, modèles ComfyUI, endpoints de fournisseurs multimodèles | Texte-vers-image, image-vers-image, variations, illustration et éléments visuels. Statut et quotas par modèle.

Recherche d'images | Openverse, Wikimedia Commons, NASA, Internet Archive, Pixabay API selon clé, Unsplash API selon conditions | Trouver des images existantes, vérifier la licence, auteur, attribution et usage permis.

Vidéo générative | Pollinations si endpoint vidéo actif, modèles Wan, LTX-Video, CogVideoX, HunyuanVideo, Veo, Kling, MiniMax/Hailuo, Luma, Runway, Grok Imagine Video, Seedance via routes autorisées | Créer de courts plans, animer une image ou produire des séquences. Beaucoup de services sont payants, limités ou conditionnels ; ne pas les annoncer gratuits sans preuve.

Recherche vidéo | Internet Archive, Wikimedia Commons, Pexels selon accès API, bibliothèques vidéo et sources autorisées | Trouver des plans et archives avec licence vérifiable.

Montage/rendu | FFmpeg/FFprobe, Shotcut, Kdenlive, OpenShot, Blender, Remotion, Motion Canvas, Revideo, Editly, MoviePy, OpenTimelineIO | Découpage, timeline, montage, transitions, titrage, composition, conversion et rendu.

Audio et voix | Faster-Whisper, Whisper, Groq STT selon quota, Piper, Kokoro, TTS fournisseurs si accès autorisé, Audacity, SoX, RNNoise, Demucs, librosa | Transcription, narration, nettoyage, séparation, mixage et analyse.

Musique et effets | Freesound, bibliothèques libres, MusicGen/AudioCraft local selon matériel et licence, fournisseurs de génération audio autorisés | Créer ou trouver des ambiances, musiques et effets avec droits clairement conservés.

Sous-titres et traduction | Whisper/Faster-Whisper, Groq STT, Argos Translate, LibreTranslate, DeepL API Free si éligible | Transcription, traduction, synchronisation et export SRT/VTT/ASS.


[TABLE]


Statut | Signification dans l'application

GRATUIT LOCAL / OPEN SOURCE | Pas de coût d'appel fournisseur, mais installation, matériel, stockage et licence à prendre en compte.

API gratuite avec quota | Utilisable gratuitement dans un plafond défini ; compteur et date de renouvellement nécessaires.

Gratuit sous conditions | Compte, région, âge, OAuth, audit, permission ou validation requis.

Crédits d'essai | Crédits limités ; ne pas construire une fonction essentielle dessus.

Payant | Bloqué par défaut. Aucune dépense automatique.

Non vérifié / expérimental | Visible dans le catalogue mais jamais présenté comme disponible.


[TABLE]


Composant | Responsabilité

Google AI Studio Build | Environnement de construction de l'application, génération et modification du code. Ce n'est pas la base de données ni l'hébergement final.

GitHub | Dépôt source, historique, branches, revue des changements et versionnement.

Cloudflare Workers + Static Assets | Hébergement et backend HTTP de l'application. Cloudflare remplace Netlify dans l'architecture retenue.

Cloudflare R2 | Stockage des médias et exports persistants, dans les limites du plan utilisé.

Firebase Authentication + Firestore | Authentification et données de l'application : projets, scripts, tâches, préférences, bibliothèques, résultats et historiques.

Supabase / PostgreSQL via MCP | Registre technique et opérations d'administration assistées par ChatGPT, séparés des données produit Firebase. Ne pas dupliquer les mêmes données dans les deux bases.

Worker local Windows | Traitements lourds : FFmpeg, Whisper local, outils de montage, modèles locaux et accès contrôlé aux fichiers du PC.

Postiz + Docker | Intégration optionnelle ultérieure pour les comptes et réseaux réellement pris en charge. Ne constitue pas une dépendance du premier MVP.

Tailscale | Pont privé temporaire vers le PC/worker local lorsque nécessaire. Pas une dépendance obligatoire de l'application publique.


[TABLE]


Phase | Travail attendu

Phase 0 — Audit et fondations | Inspecter le dépôt GitHub, le code, les dépendances, les intégrations et les données existantes. Définir l'architecture, les environnements, les conventions, les sauvegardes, la sécurité et les tests. Ne rien écraser.

Phase 1 — Workspace professionnel | Construire le shell complet, la navigation, les routes, le design system, les pages distinctes, les états et le mode performance. Pas de boutons fictifs.

Phase 2 — Authentification et données | Connecter Firebase Auth/Firestore, définir les règles de sécurité, les modèles de données, les sauvegardes et les tests d'isolation.

Phase 3 — Projets et workflow | Créer les projets, briefs, étapes, tâches, bibliothèque, versions, journaux et exports de base.

Phase 4 — Integration Hub | Construire le registre API/MCP, les adaptateurs, les tests, les quotas, les états, les licences et les importations de catalogue.

Phase 5 — Recherche et Discovery | Brancher les sources autorisées, les recherches, la veille, les tendances, les sources sauvegardées et la vérification.

Phase 6 — Viral Lab et stratégie | Créer les générateurs d'opportunités, hooks, angles, comparaisons, séries, questions et scorecards explicables.

Phase 7 — Script Studio et Content Factory | Construire scripts, storyboard, shot list, campagnes, univers, versions et contrôles des affirmations.

Phase 8 — Visual Studio | Brancher la recherche de médias, la génération/édition d'images, les miniatures et les licences.

Phase 9 — Audio Studio | Transcription, voix, musique, effets, nettoyage, mixage et sous-titres.

Phase 10 — Video Studio | Timeline multipiste, découpage, transitions, titres, synchronisation, prévisualisation, rendu FFmpeg et export.

Phase 11 — Repurposing et Platform Intelligence | Découper les contenus longs, créer des variantes et appliquer les profils des plateformes, langues et comptes.

Phase 12 — Export, publication manuelle et suivi | Paquets complets, checklists, journal de publication manuelle, import/saisie des performances et apprentissage.

Phase 13 — Automatisation et agents | Orchestration, files de tâches, reprises, notifications, agents spécialisés et validation humaine.

Phase 14 — Vérification finale et déploiement | Tests complets, sécurité, performance, sauvegarde, contrôle des coûts, documentation et déploiement Cloudflare.


[TABLE]


Référence | Ce qu'elle apporte

NO_LIMITS_MEDIA_NETWORK_V4_COMPLETE_FUNCTIONAL_BLUEPRINT.md | Spécification fonctionnelle et technique la plus détaillée : navigation, écrans, workflows, données, intégrations, sécurité, médias et critères d'acceptation.

NO_LIMITS_MEDIA_NETWORK_MASTER_PRODUCT_SPEC_v3.md | Décisions produit et interface, architecture Cloudflare/Firebase/Supabase, règles de design et de construction.

NO_LIMITS_MEDIA_NETWORK_MASTER_BUILD_SPEC_v2.md | Architecture initiale détaillée, phases de construction, exigences et premier brief pour AI Studio Build.

NO_LIMITS_MEDIA_NETWORK_FREE_API_MCP_CATALOG.md | Catalogue de services gratuits, API, MCP, moteurs image/vidéo/audio, montage, recherche et règles de vérification.

NO_LIMITS_MEDIA_NETWORK_API_MCP_REGISTER_2026-11-29.csv | Registre structuré des fournisseurs, statut au 29 novembre 2026, quotas, carte bancaire, accès régional, risques et décision MVP.

NO_LIMITS_MEDIA_NETWORK_MEDIA_API_MCP_CATALOG_V1.md | Compléments sur les API et MCP de médias, vidéo, audio, génération, édition et montage.

NO_LIMITS_MEDIA_NETWORK_CAHIER_OPERATIONNEL_ACTUEL.md | Organisation de production sur PC Windows, Kilo, Postiz, multi-comptes, langues, file d'attente et continuité. C'est un cahier opérationnel distinct du site, mais ses exigences de production nourrissent la vision.

Conversations du 27 au 29 novembre 2026 | Précisions de l'utilisateur : usage personnel d'abord, pas de site existant, construction complète avant lancement public, ambition de couvrir tous les domaines, recherche d'un grand nombre de connecteurs gratuits, et refus des réponses qui réduisent la demande à quelques générateurs.

---

# ANNEXE — NO_LIMITS_MEDIA_NETWORK_MASTER_INTEGRAL_A_Z.docx

NO LIMITS MEDIA NETWORK

DOCUMENT MAÎTRE INTÉGRAL — VISION, EXIGENCES, FONCTIONNEMENT, ARCHITECTURE ET SOURCES

Version de consolidation : 29 novembre 2026 | Usage initial : application personnelle | Priorité : 0 FCFA obligatoire

AVANT-PROPOS — CE QUE CE DOCUMENT EST

Ce document rassemble la vision exprimée dans les conversations disponibles et les documents de la Bibliothèque effectivement récupérés pour cette consolidation. Il ne transforme pas une proposition en fonctionnalité déjà construite. Les exigences, décisions, pistes, statuts d'accès et éléments à vérifier restent distingués. Les annexes reproduisent les fichiers sources récupérés afin de préserver leurs détails au lieu de les réduire à quelques grandes lignes.

Règles de lecture et de vérité

EXIGENCE : comportement que le produit doit fournir.

DÉCISION ACTUELLE : choix explicitement retenu dans le cahier opérationnel ou les échanges récents.

PROPOSITION / CANDIDAT : option technique à évaluer, pas une intégration déclarée active.

À VÉRIFIER : disponibilité, prix, quota, éligibilité pays/âge, licence, accès commercial ou approbation non prouvés.

ACTIF : uniquement après configuration réelle et test réussi, avec preuve horodatée.

Les conversations peuvent contenir des idées anciennes ou contradictoires ; les décisions plus récentes et explicites priment, sans effacer l'historique.

PARTIE A — RECONSTITUTION STRUCTURÉE DE LA VISION

1. Identité et objectif du produit

NO LIMITS MEDIA NETWORK est d'abord un atelier personnel professionnel de recherche, d'intelligence éditoriale, de conception et de production multimédia. Il doit aider son propriétaire à découvrir des sujets, vérifier les informations, comprendre les audiences et les formats, imaginer des concepts, écrire, préparer les scènes, trouver ou générer des médias, monter, sonoriser, sous-titrer, traduire, adapter, exporter, publier manuellement, relever les résultats et apprendre de chaque publication. Ce n'est pas une simple vitrine, un chatbot, un jeu, ni un réseau social à cloner. La première priorité est un outil réellement utilisable par une seule personne ; une éventuelle ouverture publique ou commercialisation viendra après validation par l'usage.

2. Chaîne complète de production

Recherche → veille → tendances → collecte de sources → vérification → analyse de sujets et contenus publics → SEO, mots-clés et audience → idées → stratégie → hooks → scripts → storyboard → shot list → recherche de médias → génération d'images → génération/animation vidéo → voix, musique et effets → transcription → traduction → sous-titres → montage multipiste → contrôle qualité → déclinaisons par plateforme et langue → export → publication manuelle → suivi des résultats → analyse → apprentissage et amélioration.

3. Principes de conception

L'interface doit être celle d'un logiciel professionnel de création : hiérarchie claire, panneaux de travail, tableaux, listes, formulaires, éditeurs et timelines adaptés à chaque tâche. La profondeur visuelle/3D est un raffinement maîtrisé (surfaces, perspective légère, profondeur, transitions et visualisations utiles), jamais un univers de jeu vidéo. La lisibilité, la rapidité et le contrôle de l'utilisateur priment. Chaque bouton doit fonctionner ou annoncer honnêtement pourquoi il est indisponible.

4. Domaines éditoriaux à couvrir

Animes et mangas ; films, séries et débriefs ; tops, classements et recommandations ; humour, sketches et storytelling ; mini-séries, web-séries et fictions épisodiques ; tutoriels et formations ; technologie, IA et outils ; business, entrepreneuriat et freelancing ; gagner de l'argent en ligne, plateformes rémunératrices et tests de sites/applications ; musique, chansons et clips ; gaming ; science, espace et découvertes ; actualités, documentaires et explications ; culture, sport, lifestyle, voyage, cuisine, éducation et sujets de société. Ajouter librement des niches, sous-niches, pays, langues et audiences. Les domaines spécialisés doivent utiliser des sources adaptées : Jikan/AniList pour l'animation japonaise, catalogues cinéma/séries pour l'audiovisuel, sources scientifiques pour science, documentation officielle pour outils et plateformes, etc.

5. Types de projets

Short vertical ; vidéo longue ; clip musical/visualizer ; podcast/audio ; carrousel ; publication image unique ; série/épisodes ; campagne composée de plusieurs contenus. Un même projet source doit pouvoir être décliné sans perdre son texte, ses médias, ses références ou son historique.

6. Recherche, veille et vérification

Rechercher le Web et les sources spécialisées ; filtrer par sujet, pays, langue, période et type de source ; enregistrer les requêtes ; surveiller des sujets et chaînes publiques ; dédupliquer ; comparer des sources ; distinguer date de publication et date de collecte ; conserver URL, éditeur, extrait, licence et niveau de confiance. Le système doit exposer les désaccords et les inconnues. Il ne doit jamais inventer des volumes de recherche, des tendances ou des statistiques.

7. Intelligence virale et stratégie

Générer plusieurs concepts, angles, hooks, promesses, structures et formats. Évaluer de façon explicable l'adéquation au public, la clarté, la nouveauté, la faisabilité, la rétention hypothétique et la solidité des preuves. Aucun score ne garantit la viralité. Générer des questions, sondages, quiz, CTA, titres, descriptions, mots-clés et hashtags adaptés au sujet et à la plateforme. Proposer des tests d'accroches, de miniatures et de variantes.

8. Script, storyboard et préproduction

Éditeur de scripts scène par scène ; structures narratives ; dialogue ; voix off ; fiches de production ; storyboard avec image de référence ou prompt ; shot list avec cadrage, mouvement, durée, son, transition et média requis ; estimation d'effort ; contrôle des affirmations et rattachement des sources. Prévoir les formats faceless, narration, animation, capture d'écran, commentaire, mini-documentaire, sketch, top, tutoriel, analyse et fiction sérielle.

9. Recherche et droits des médias

Trouver photos, vidéos, musiques, bruitages, effets et éléments graphiques dans des bibliothèques ouvertes ou autorisées. Pour chaque ressource : URL, auteur, licence exacte, attribution exigée, date de collecte et restrictions commerciales. Ne pas supposer qu'un média trouvable est libre de réutilisation. Proposer des médias alternatifs si les droits sont incertains.

10. Studios de création

Image Studio : génération, variations, édition, détourage, recadrage, upscale, cohérence visuelle, miniature et kit de marque. Video Studio : recherche de plans, génération/animation selon les moteurs accessibles, import de médias, timeline multipiste, découpe, transitions, titres, effets, mouvements sur images, mixage et rendu. Audio Studio : enregistrement/import, voix off, TTS, musique, SFX, nettoyage, séparation de pistes et mixage. Sous-titres : transcription horodatée, correction, traduction, synchronisation, SRT/VTT/ASS et incrustation.

11. Montage, rendu et formats

Le logiciel doit proposer un éditeur navigateur pour les opérations légères et un Worker local Windows pour les tâches lourdes. Prévoir FFmpeg/FFprobe, timeline multipiste, pistes vidéo/audio/texte, trim, split, crop, resize, transitions, overlays, sous-titres, ducking audio, fondus, rendu par lots, reprise après interruption et export. Générer si nécessaire des projets ouvrables dans Shotcut/Kdenlive/Blender et des scripts de rendu. Les capacités réelles dépendent du matériel, du navigateur et des codecs.

12. Adaptation multi-plateforme

Profils séparés pour YouTube (long/Shorts), TikTok, Instagram (Reels/posts/stories selon règles), Facebook, Threads, X, Reddit, Pinterest, LinkedIn, Discord, Telegram, Bluesky, Mastodon et autres plateformes ajoutables. Pour chaque réseau : ratios, dimensions, durée, codecs, taille, zones de sécurité, sous-titres, titre, description, hashtags, CTA, miniature, lien et checklist. Les règles doivent être versionnées et vérifiées depuis des sources officielles ; ne pas figer une limite comme universelle ou éternelle.

13. Publication et interactions

Décision actuelle : préparation et publication manuelles au départ. L'application prépare un pack par compte et plateforme ; l'utilisateur publie lui-même, colle l'URL publiée, indique date/heure et statut. La publication automatique reste désactivée tant que les API, permissions, revues, conditions et besoins ne sont pas validés. Préparer les questions, commentaires et réponses suggérées, mais conserver la validation humaine.

14. Performance et apprentissage

Saisie manuelle en priorité des vues, impressions, durée moyenne, rétention, CTR, likes, commentaires, partages, abonnements, clics et revenus lorsque disponibles. Connecter des analytics seulement avec autorisations. Comparer les résultats par sujet, format, langue, plateforme, hook, durée et miniature ; documenter l'échantillon et la période. Transformer les observations en recommandations, sans prétendre établir une causalité à partir de données faibles.

15. Langues et localisation de bout en bout

Séparer langue de l'interface, langue de recherche, langue du script, langue de narration, langue des sous-titres, langue des métadonnées et langue de publication. Français et anglais comme langues initiales ; architecture extensible à l'espagnol, portugais, allemand, italien, arabe, chinois simplifié/traditionnel, japonais, coréen, hindi, swahili et autres langues. Une idée peut produire plusieurs versions linguistiques : traduction fidèle puis adaptation culturelle, expressions locales, exemples, références, unités, CTA, titre et description. Conserver la version source et les variantes reliées. Vérifier la qualité des voix, polices, direction RTL, segmentation et synchronisation par langue.

16. Architecture et décisions techniques récentes

Code source sur GitHub ; hébergement applicatif cible Cloudflare Workers + Static Assets ; stockage média Cloudflare R2 dans les limites et conditions applicables ; Firebase Authentication + Cloud Firestore pour l'application ; Supabase PostgreSQL comme registre technique distinct via MCP uniquement dans un périmètre autorisé et avec preuves ; Worker local Windows pour montage et modèles locaux. Ne pas confondre les rôles de Firebase et Supabase ni créer deux sources de vérité concurrentes. Secrets uniquement côté serveur/secret manager. Les décisions plus anciennes mentionnant Netlify ou d'autres bases doivent être traitées comme historiques si elles ont été remplacées.

17. Budget, gratuité et contraintes

Objectif : zéro FCFA de dépense obligatoire pour démarrer. Priorité aux logiciels open source et locaux, API réellement gratuites et quotas gratuits. Séparer FREE_LOCAL, FREE_QUOTA, TRIAL_ONLY, CONDITIONAL, PAID et UNVERIFIED. Aucun basculement silencieux vers une offre payante ; pas de carte bancaire ou de société étrangère imposée comme prérequis. Les quotas peuvent changer, les services peuvent exiger une clé, une région, un âge minimal ou une approbation. Une solution gratuite n'est pas nécessairement illimitée.

18. Catalogue et intégration des connecteurs

Objectif d'ambition : catalogue extensible pouvant approcher ou dépasser 1 000 entrées, mais pas 1 000 intégrations actives garanties. Chaque entrée doit avoir catégorie, fonction, fournisseur, documentation officielle, type (REST/SDK/MCP/CLI/local), authentification, pays/âge, gratuité réelle, quotas, licence, usage commercial, scopes, formats, limites, état, dernier test, erreurs, alternatives et date de vérification. Importer/exporter JSON/CSV/OpenAPI, tester les connexions et filtrer. Un MCP ne contourne ni quotas ni règles de l'API qu'il commande.

19. Gestion de tâches et fiabilité

Jobs asynchrones persistés, file d'attente, progression réelle, annulation lorsque possible, retry contrôlé, reprise après fermeture, cache, déduplication, journal non sensible, identifiant d'opération, versionnage, sauvegarde automatique et export. Afficher les états : non configuré, attente d'autorisation, actif après test, dégradé, quota dépassé, restreint, indisponible, désactivé. Aucun faux état, faux chiffre ou bouton décoratif.

20. Sécurité, droits et contrôle humain

Ne jamais exposer les clés API dans le navigateur, le dépôt Git, les logs ou les exports. Limiter les scopes, sécuriser les routes, contrôler les fichiers et URLs, prévenir SSRF, limiter taille/durée et type de fichier, protéger les comptes et sauvegardes. Pas de scraping massif, contournement anti-bot, contournement d'approbation ou violation de droits. Toute action externe engageante doit être confirmée par l'utilisateur.

21. Critères d'acceptation

Une fonctionnalité n'est acceptée que si : parcours utilisateur testé de bout en bout ; persistance vérifiée ; erreurs et états vides gérés ; sécurité contrôlée ; données réelles ou clairement étiquetées ; test automatisé pertinent ; preuve de résultat archivée. Une intégration n'est ACTIVE qu'après documentation officielle relue, accès/compte vérifiés, secret configuré correctement et test réel réussi. Un écran présent n'est pas une preuve de fonctionnement.

PARTIE B — STRUCTURE FONCTIONNELLE DE L'APPLICATION

Command Center / Dashboard — Vue des projets récents, jobs, prochaines actions justifiées, activité, santé des services, quotas, erreurs et apprentissages réels.

Projects & Pipeline — Création, duplication, archivage, versionnage, statuts, formats, langues, plateformes, objectifs et progression par étape.

Niche & Domain Engine — Univers éditoriaux, sous-niches, pays, audiences, watchlists, sources spécialisées et création de domaines personnalisés.

Discovery Intelligence — Trend Radar, Topic Explorer, Source Research, Saved Searches, watchlists de chaînes et analyse de contenus publics autorisés.

SEO & Audience Research — Mots-clés, intentions, questions, sujets associés, audience décrite par l'utilisateur, concurrence et lacunes de contenu.

Viral Lab — Opportunity Generator, scorecard explicable, Hook Lab, Angle Matrix, Content Multiverse et expérimentation.

Strategy Planner — Objectifs, positionnement éditorial, séries, calendrier, formats, fréquence réaliste et cohérence entre contenus.

Script Studio — Bibliothèque, éditeur, structures, dialogues, voix off, claims & sources, versions et export texte.

Storyboard & Production — Storyboard, plans, shot list, production brief, assets requis, prompts et suivi des scènes.

Visual Studio — Recherche de médias, génération/édition d'images, miniatures, kit de marque et gestion des licences.

Video Studio — Import, clip finder, timeline, effets, titres, animation, transitions, mixage et render queue.

Audio Studio — Enregistrement, TTS, narration, transcription, musique, SFX, nettoyage et mixage.

Subtitle & Localization — Transcription, correction, traduction, synchronisation, formats SRT/VTT/ASS, variantes par langue.

Repurposing Engine — Long-to-short, podcast-to-clips, article-to-video, citations, carrousels et déclinaisons multi-format.

Platform Intelligence — Profils techniques, ratios, durées, métadonnées, checklists, comptes et paramètres propres à chaque plateforme.

Engagement Lab — Titres, descriptions, hashtags, CTA, questions, sondages, quiz et brouillons de réponses.

Experiment Center — Comparaison de hooks, miniatures, titres, formats, durées et résultats.

Manual Publishing Tracker — Publication manuelle, checklist, lien public, compte, date/heure, statut et preuve de publication.

Performance Intelligence — Mesures manuelles/autorisé API, scorecards, cohortes, tendances historiques et leçons apprises.

Library & Rights — Scripts, médias, audio, projets, kits de marque, licences, crédits, archives et recherche.

Export Center — Packs ZIP, master vidéo, variantes, images, miniature, métadonnées, sous-titres, sources et crédits.

Integration Hub — Registre, clés côté serveur, OAuth, tests, quotas, coûts, licences, imports/exports et MCP.

Automation & Local Worker — File de jobs, worker Windows, commandes FFmpeg, logiciels locaux, supervision, logs et reprise.

Settings & Governance — Langues, profil, paramètres de marque, confidentialité, stockage, sauvegarde, accessibilité, raccourcis et suppression/export.

PARTIE C — MATRICE DES LANGUES

La prise en charge linguistique doit être transversale et paramétrable au niveau du projet, du compte/chaîne, du contenu et de chaque livrable. La liste ci-dessous est une cible initiale extensible, pas une promesse que chaque moteur prend déjà en charge toutes ces langues.

Langues à prévoir : Français ; Anglais ; Espagnol ; Portugais ; Allemand ; Italien ; Arabe (RTL) ; Chinois simplifié ; Chinois traditionnel ; Japonais ; Coréen ; Hindi ; Swahili ; Néerlandais ; Turc ; Indonésien ; Vietnamien ; Thaï ; Polonais ; Russe ; Ukrainien ; Bengali ; Ourdou ; Hausa ; Amharique ; Yoruba ; Wolof ; Lingala ; Pidgin anglais ; Autres langues ajoutables.

Interface : choix de langue, formats de date/nombre, polices, direction RTL et traductions des libellés.

Recherche : langue des requêtes, langue des sources, pays/région, traduction de requête et conservation de l'original.

Création : langue du brief, du script, des dialogues, de la voix off et des textes à l'écran.

Production : voix compatibles, prononciation, sous-titres, segmentation, synchronisation et rendu des caractères.

Localisation : adaptation culturelle et lexicale, pas simple traduction mot à mot.

Publication : titre, description, hashtags, CTA, questions, sous-titres et miniature textuelle par marché.

Analytics : comparer les performances sans mélanger les versions linguistiques.

PARTIE D — POLITIQUE DE CONNECTEURS ET MOTEURS

Le catalogue source détaillé est conservé intégralement dans les annexes. Cette partie fixe la méthode d'intégration et les familles fonctionnelles, sans présenter tous les candidats comme actifs.

LLM / agents : Gemini, Groq, OpenRouter modèles gratuits, Pollinations, Cloudflare Workers AI et modèles locaux ; chaque modèle est soumis à quotas, région, conditions d'âge et licence.

Recherche / extraction : SearXNG auto-hébergé, RSS, GDELT, Wikipedia, Wikidata, OpenAlex, arXiv, Hacker News, moteurs avec quotas comme Tavily/Exa/Firecrawl si accessibles.

Domaines spécialisés : Jikan, AniList, TVmaze, sources cinéma/séries, Open Library, Crossref, données publiques et API thématiques.

Images / médias libres : Openverse, Wikimedia Commons, NASA, Internet Archive, Pixabay/Pexels/Unsplash/Freesound sous conditions et licences vérifiées.

Image generation : Pollinations, ComfyUI local, modèles open source compatibles et fournisseurs cloud uniquement après vérification de quota et accès.

Vidéo generation : Moteurs open source/local tels que familles Wan, LTX-Video, CogVideoX, HunyuanVideo selon matériel et licences ; services hébergés uniquement si quota gratuit réel et actif.

Montage / rendu : FFmpeg/FFprobe, Shotcut, Kdenlive, OpenShot, Blender, OpenTimelineIO, MoviePy, Remotion, Motion Canvas, WebCodecs et FFmpeg.wasm avec limites navigateur.

Audio / voix : Piper, Kokoro, Audacity, RNNoise, Demucs, Whisper/Faster-Whisper, Groq STT et TTS hébergés si accessibles.

Traduction / OCR : Argos Translate, LibreTranslate auto-hébergé, moteurs gratuits sous quota, OCR.Space sous quota et OCR local.

MCP / automatisation : Filesystem, Fetch, Playwright, GitHub, Cloudflare, Supabase, Docker MCP Toolkit, n8n et MCP spécialisés ; scopes minimum.

Réseaux / publication : YouTube, Meta, TikTok, Threads, X, Reddit, Bluesky, Mastodon, Telegram, Discord, Pinterest, LinkedIn ; accès propre à chaque API et publication manuelle par défaut.

PARTIE E — ORDRE DE CONSTRUCTION ET VALIDATION

Phase 0 — Audit et fondations — Inventaire des sources, arbitrage des contradictions, architecture, modèle de données, secrets, sauvegardes, authentification et registre de décisions.

Phase 1 — Espace personnel — Dashboard, projets, pipeline, niches, bibliothèque, tâches, journal et paramètres ; aucune statistique fictive.

Phase 2 — Integration Hub — Catalogue initial vérifié, testeur, statut réel, import/export, secrets et quotas. Commencer par outils locaux et APIs gratuites documentées.

Phase 3 — Discovery Intelligence — Recherche, veille, sources, tendances, topic explorer, watchlists et SEO.

Phase 4 — Viral Lab & Script Studio — Concepts, angles, hooks, score explicable, stratégie, scripts, claims et storyboard.

Phase 5 — Production multimédia — Recherche d'assets, génération d'images/vidéos selon disponibilité, audio, sous-titres, timeline et worker local.

Phase 6 — Adaptation, export et suivi — Variantes plateformes/langues, packs d'export, publication manuelle, saisie des résultats et boucle d'apprentissage.

Phase 7 — durcissement — Tests de charge réalistes, sécurité, droits médias, performance PC, sauvegarde/restauration et documentation.

PARTIE F — INVENTAIRE DES SOURCES INCORPORÉES

20 fichiers sources ont été récupérés et sont incorporés en annexes. Les fichiers non récupérés ou non listés ne sont pas réputés avoir été examinés. Les éléments binaires lourds (vidéos, audio, images, archives d'installation et scripts sans rapport direct avec les exigences produit) ne sont pas reproduits intégralement dans ce cahier des charges ; ils restent des ressources de projet distinctes.

1. Blueprint fonctionnel et technique V4 — NO_LIMITS_MEDIA_NETWORK_V4_COMPLETE_FUNCTIONAL_BLUEPRINT.md

2. Master Product Spec V3 — NO_LIMITS_MEDIA_NETWORK_MASTER_PRODUCT_SPEC_v3.md

3. Master Build Spec V2 — NO_LIMITS_MEDIA_NETWORK_MASTER_BUILD_SPEC_v2.md

4. Cahier opérationnel actuel — NO_LIMITS_MEDIA_NETWORK_CAHIER_OPERATIONNEL_ACTUEL.md

5. Catalogue API/MCP gratuits — NO_LIMITS_MEDIA_NETWORK_FREE_API_MCP_CATALOG.md

6. Catalogue API/MCP médias V1 — NO_LIMITS_MEDIA_NETWORK_MEDIA_API_MCP_CATALOG_V1.md

7. Registre API/MCP daté du 29-11-2026 — NO_LIMITS_MEDIA_NETWORK_API_MCP_REGISTER_2026-11-29.csv

8. Référentiel ORAMA G01-G38 — ORAMA_REFERENTIEL_G01-G38.md

9. Vision complète A-Z précédente — NO_LIMITS_MEDIA_NETWORK_VISION_COMPLETE_A_Z.docx

10. Conversations copiées - fichier 1 — Texte collé.txt

11. Conversations copiées - fichier 2 — Texte collé(1).txt

12. Conversations copiées - fichier 3 — Texte collé(2).txt

13. Conversations copiées - fichier 4 — Texte collé(3).txt

14. Conversations copiées - fichier 5 — Texte collé(4).txt

15. Conversations copiées - fichier 6 — Texte collé(5).txt

16. Conversations copiées - fichier 7 — Texte collé(6).txt

17. Conversations copiées - fichier 8 — Texte collé(7).txt

18. Conversations copiées - fichier 9 — Texte collé(8).txt

19. Rapport de contrôle qualité — RAPPORT_CONTROLE_QUALITE.md

20. Lisez-moi / notes associées — LISEZ_MOI.txt

ANNEXE 01 — Blueprint fonctionnel et technique V4

NO LIMITS MEDIA NETWORK

MASTER FUNCTIONAL & TECHNICAL BLUEPRINT — VERSION 4.0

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

0. PORTÉE, VÉRITÉ ET RÈGLES DE CONSTRUCTION

0.1 Ce que ce document garantit — et ne garantit pas

Ce document définit le comportement attendu du logiciel, les écrans, les champs, les actions, les données, les appels internes, les intégrations candidates, les règles de sécurité, les parcours complets et les tests. Il ne signifie pas que le logiciel est déjà développé, que les comptes fournisseurs sont créés, que les clés API sont disponibles, que les quotas sont accordés, ni que les services ont été connectés.

Une intégration ne devient **ACTIVE** que lorsque quatre preuves existent :

1. documentation officielle actuelle relue ;

2. compte, région et conditions d'accès vérifiés ;

3. clé ou OAuth autorisé configuré côté serveur ;

4. test réel réussi avec résultat, date, quota et coût enregistrés.

Aucun écran ne doit simuler une intégration active. Un fournisseur sans clé, sans approbation ou sans test doit apparaître `NON CONFIGURÉ`, `EN ATTENTE`, `RESTREINT` ou `INDISPONIBLE`, jamais « connecté ».

0.2 Non-objectifs du MVP

Le MVP n'est pas :

un réseau social ou un clone de TikTok ;

un service de publication automatique ;

un générateur vidéo text-to-video illimité et gratuit ;

un studio de montage professionnel équivalent à DaVinci Resolve ;

un outil qui garantit les vues, les abonnés ou la viralité ;

un moteur de scraping massif des réseaux sociaux ;

un outil qui contourne les limites d'API, les validations des plateformes ou les droits d'auteur ;

une plateforme multi-entreprises avec facturation, abonnements et équipes dans la première version.

0.3 Règles absolues

Toute commande visible doit marcher ou porter un état explicite « indisponible / bientôt / configuration requise ».

Aucun faux chiffre, faux trend, faux compte connecté, faux résultat d'analyse ou faux statut de publication.

Les suggestions d'IA restent éditables et ne sont jamais publiées sans action manuelle.

Chaque information externe doit garder sa provenance : URL, fournisseur, date de collecte, date de publication si connue, type de source et degré de confiance.

Chaque image, vidéo, morceau audio ou effet sonore externe doit conserver sa licence et ses conditions de réutilisation.

Les longues opérations doivent être asynchrones, persistées, annulables quand c'est possible et récupérables après fermeture de l'onglet.

Aucun secret API dans le navigateur, le dépôt Git, Firestore, Supabase, les journaux ou les exports.

Aucune dépense ne doit être déclenchée automatiquement. Les fournisseurs payants sont bloqués par défaut.

Les APIs de publication sociale ne sont pas activées dans le MVP. L'utilisateur publie lui-même.

Ne pas brancher Google AI Studio / Gemini API tant que les conditions officielles d'éligibilité du compte et de l'application ne sont pas satisfaites. Ne jamais contourner une restriction d'âge, de région ou de compte.

Le produit doit pouvoir fonctionner en mode dégradé lorsque les APIs externes sont indisponibles.

0.4 Définitions d'état uniformes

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

PARTIE I — PRODUIT ET EXPÉRIENCE DE TRAVAIL

1. Mission et cycle de production

NO LIMITS MEDIA NETWORK est un poste de travail de recherche, planification, création et production de contenus multimédias. Il organise un pipeline continu :

**Explorer → vérifier → sélectionner une opportunité → définir l'angle → écrire → storyboarder → trouver/créer les médias → monter → contrôler la qualité → adapter aux plateformes → exporter → publier manuellement → enregistrer les résultats → apprendre.**

Le logiciel ne décide pas à la place du créateur. Il réduit les tâches répétitives, centralise les preuves, produit des premières versions et rend les décisions visibles.

2. Types de projets

Un projet peut être :

`SHORT_VIDEO` : short, reel, TikTok, vidéo verticale courte ;

`LONG_VIDEO` : vidéo YouTube ou contenu horizontal ;

`MUSIC_VIDEO` : clip ou visualizer musical ;

`AUDIO` : podcast, narration, extrait audio ;

`IMAGE_CAROUSEL` : carrousel multi-images ;

`STATIC_POST` : publication visuelle unique ;

`SERIES` : série de contenus liés ;

`CAMPAIGN` : campagne éditoriale composée de plusieurs contenus.

Chaque type précharge un modèle de document, un storyboard, les ratios et les livrables appropriés. L'utilisateur peut changer le type avant le montage sans perdre le texte.

3. Structure de navigation

Vue d'ensemble

Dashboard

Projects

Inbox / tâches récentes

Discovery Intelligence

Trend Radar

Topic Explorer

Source Research

Competitor / Channel Watchlist (données publiques uniquement)

Saved Searches

Viral Lab

Opportunity Generator

Opportunity Scorecard

Hook Laboratory

Angle Matrix

Content Multiverse

Script Studio

Script Library

Script Editor

Story Structure

Dialogue / Voice-over

Claims & Sources Check

Content Factory

Storyboard

Shot List

Production Brief

Campaign Factory

Content Universe

Visual Studio

Stock / Open Media Search

Image Generation (si fournisseur réellement accessible)

Asset Editor

Thumbnail Studio

Brand Kit

Video Studio

Project Timeline

Clip Editor

Captions & Subtitles

Transitions / Titles

Audio Mix

Render Queue

Audio Studio

Import / Recording

Transcription

Voice-over / TTS (si activé)

Music & SFX Library

Audio Cleanup

Repurposing

Source Content Import

Platform Variants

Clip Finder

Captions / Quote Cards

Variant Comparison

Platform Intelligence

Platform Profiles

Format Optimizer

Duration & Ratio Guide

Metadata Rules

Manual Checklist

Engagement Lab

Title & Caption Lab

Description Builder

Hashtag / Keyword Research

CTA & Question Generator

Comment Response Drafts

Experiments

A/B Concepts

Hook Tests

Thumbnail Tests

Publishing Log (manual)

Performance

Manual Metrics

Connected Analytics (optional, read-only)

Content Scorecards

Lessons Learned

Library

Media Assets

Scripts & Templates

Audio Assets

Brand Assets

Rights & Licenses

Archive

Export Center

Publication Packs

Export Presets

Render History

Integration Hub

Provider Registry

API Connections

MCP / Developer Connections (developer-only)

Usage & Quotas

Connection Tests

Settings

Profile & Workspace

Brand Voice

Defaults

Storage & Privacy

Keyboard Shortcuts

Accessibility & Performance

Data Export / Delete

---

PARTIE II — RÈGLES UX TRANSVERSALES

4. Coquille applicative

La direction validée est celle d'une suite professionnelle de production créative, pas d'un jeu vidéo. L'interface est majoritairement 2D, avec de la profondeur visuelle discrète et quelques visualisations réellement utiles.

4.1 Disposition desktop

barre supérieure : 60–64 px ;

navigation latérale : 248 px ouverte, 68 px réduite ;

inspecteur contextuel : 300–320 px, rétractable ;

zone de travail centrale fluide ;

barre de statut basse : 26 px lorsqu'elle apporte une information utile.

La barre supérieure contient : logo, fil d'Ariane, recherche globale, raccourci `Ctrl+K`, tâches actives, notifications, aide et profil.

4.2 Style

Palette sombre initiale : graphite `#111318`, surfaces `#191D24` et `#202631`, séparateurs `#303846`, texte `#F1F4F8` et `#A7B0BE`, cyan sobre `#48C7D9`, violet `#9274E8`, succès vert `#36B37E`, avertissement ambre `#E5A642`, erreur rouge `#E05D63`.

Le cyan et le violet sont réservés aux actions actives, aux états et aux visualisations. Les éditeurs doivent rester lisibles. Les cartes ne remplacent pas les tableaux, les timelines, les listes ou les formulaires lorsque ceux-ci sont plus adaptés.

4.3 Responsive et performance

à 1440 px : sidebar et inspector disponibles ;

à 1280 px : inspector fermé par défaut ;

sous 900 px : navigation compacte ;

sur mobile : consultation, validation de scripts et gestion de tâches seulement ; le montage multipiste n'est pas présenté comme pleinement utilisable sur téléphone.

option `Performance mode` : désactive les animations, les effets 3D, les aperçus simultanés et réduit la résolution des miniatures.

4.4 États communs

Chaque liste/tableau doit prévoir : chargement, vide, aucun résultat, erreur réseau, erreur API, quota atteint, recherche sans résultat et données périmées. Chaque formulaire doit prévoir : validation par champ, sauvegarde en cours, sauvegardé, conflit de version, abandon et confirmation de suppression.

5. Contrat commun des actions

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

vérifier les fournisseurs activés et leurs limites ;

définir un budget maximal de requête ;

sélectionner un fournisseur autorisé ;

envoyer un prompt contenant uniquement les données requises ;

exiger une réponse structurée ;

valider le JSON ;

enregistrer le résultat comme brouillon ;

afficher modèle/fournisseur, horodatage, avertissements et sources si recherche externe.

6. Modèle de sauvegarde et versionnage

autosave du texte après 1,5 seconde sans frappe et à la perte de focus ;

sauvegarde immédiate lors d'une commande explicite ;

version majeure à chaque étape validée (`script_v1`, `storyboard_v1`, etc.) ;

historique des 30 dernières versions par document dans le MVP, sous réserve de quota ;

restauration crée une nouvelle version, ne détruit pas l'ancienne ;

les exports sont immuables et stockent la version de chaque ressource utilisée.

---

PARTIE III — SPÉCIFICATION COMPLÈTE DES ÉCRANS

7. Dashboard

**Route :** `/app/dashboard`

**But :** reprendre rapidement la production et savoir ce qui est réellement bloqué.

Zones de l'écran

1. Header : `Good morning/afternoon` fondé sur l'heure locale, date, bouton `New Project`.

2. `Continue working` : projets modifiés récemment, étape active, progression issue des tâches réelles.

3. `Production queue` : jobs de transcription, recherche, export et rendu, avec statuts et boutons annuler/réessayer.

4. `Next actions` : actions justifiées par l'état des projets, pas par une recommandation inventée.

5. `Recent activity` : dernières modifications enregistrées.

6. `System health` : état Firebase, Cloudflare, R2, worker local, API activées et quotas connus.

7. `Learning snapshot` : seulement si des métriques ont été saisies ; sinon état vide avec bouton d'import manuel.

Actions

`New Project` ouvre le flux de création.

`Resume` ouvre le projet sur l'étape enregistrée.

`Retry` relance un job après validation des préconditions.

`Open issue` affiche les détails techniques non secrets.

`Dismiss` masque une recommandation, sans supprimer les données source.

Données nécessaires

`projects`, `jobs`, `activity_logs`, `provider_health`, `usage_records`, `manual_metrics`.

États vides

Au premier lancement : message d'accueil, projet de démonstration uniquement si clairement identifié comme démo, puis CTA `Create your first project`. Aucune statistique d'audience fictive.

8. Projects et création de projet

**Routes :** `/app/projects`, `/app/projects/new`, `/app/projects/:projectId`.

Liste de projets

Filtres : statut, format, plateforme cible, date de modification, campagne. Colonnes : titre, format, statut, prochaine étape, date, dernier export. Vues liste et grille.

Actions par projet : ouvrir, dupliquer, archiver, renommer, changer de statut, exporter toutes les sources. La suppression exige une confirmation à deux étapes et explique les médias liés.

Formulaire `New Project`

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

9. Trend Radar

**Route :** `/app/discovery/trends`

**But :** rechercher des signaux d'intérêt et explorer des sources, pas produire une pseudo-mesure absolue de viralité.

Panneau de recherche

Champs :

`Topic / keywords` : texte, requis ;

`Market / region` : pays/région, par défaut Worldwide ;

`Language` ;

`Time range` : 24 h, 7 j, 30 j, 90 j, période personnalisée ;

`Source types` : actualités, web, YouTube public, médias sous licence ouverte ;

`Sort by` : pertinence, date, source ;

`Exclude terms` ;

`Maximum results` : 5–50 selon quota.

Action `Search`

1. valider la requête ;

2. consulter uniquement les sources activées ;

3. appliquer limites et cache ;

4. stocker les métadonnées et URL ;

5. dédupliquer les résultats ;

6. afficher les résultats avec la date de collecte et celle de publication, si disponible.

Résultats

Chaque ligne contient titre, source, date, extrait court, région/langue, type de source, lien, raison de pertinence et badge `recent / evergreen / unclear`. Les résultats non vérifiables sont marqués.

Détails du signal

Le panneau d'inspection affiche : résumé, sources concordantes, sources divergentes, chronologie, mots-clés associés, limites de l'échantillon et actions `Save Topic`, `Create Opportunity`, `Open Sources`.

Règles

Une recherche ne prouve pas la viralité.

Google Trends API est en alpha et nécessite une acceptation ; le site ne doit pas la considérer disponible par défaut.

Les volumes de recherche ne sont pas inventés. Si une source ne fournit pas un volume, afficher `not provided`.

Le scraping massif et le contournement anti-bot sont interdits.

10. Topic Explorer et Source Research

**Routes :** `/app/discovery/topics`, `/app/discovery/research`.

Topic Explorer

Permet de regrouper des mots-clés et d'explorer des sous-thèmes. Champs : sujet, audience cible, territoire, angle, langue. Résultats : carte de thèmes 2D, liste de questions fréquentes trouvées dans les pages consultées, termes connexes et sources.

Action `Build Topic Brief` produit un document structuré : sujet, audience, problème, questions, angles possibles, ce qu'on sait, ce qu'on ne sait pas, sources.

Source Research

Écran en trois colonnes : requête, résultats, dossier de preuves. Chaque source possède `url`, `title`, `publisher`, `publishedAt`, `retrievedAt`, `snippet`, `contentHash`, `sourceType`, `reliabilityNotes`, `licenseStatus` si média.

Actions : `Add to project`, `Compare sources`, `Summarize selected`, `Mark unreliable`, `Remove`. Toute synthèse sépare faits rapportés, interprétations et suggestions créatives.

11. Opportunity Generator et Opportunity Scorecard

**Route :** `/app/viral/opportunities/new` et `/app/viral/opportunities/:id`.

Formulaire

thème / niche ;

plateforme principale ;

objectif du contenu ;

pays / langue / marché ;

format (short, long, image, audio, série) ;

audience décrite par l'utilisateur ;

niveau d'effort disponible ;

assets disponibles ;

contraintes (faceless, voix off, pas de tournage, pas de visage, etc.) ;

sources de recherche à utiliser ;

degré de nouveauté souhaité.

Génération

Le système demande 5 à 10 concepts selon quota. Chaque concept est un brouillon et doit avoir : titre de travail, proposition de valeur, audience, problème/question, angle, hook, promesse, déroulé, format, durée indicative, assets requis, effort estimé, risque de répétition et sources pertinentes.

Scorecard explicable

Scores indicatifs 0–100 pour : adéquation à l'audience (si description fournie), clarté de promesse, potentiel de rétention hypothétique, faisabilité, différenciation, solidité des preuves. Chaque score contient `reasoningSummary`, `evidence`, `unknowns` et `confidence` (`low/medium/high`). Aucun score ne doit être affiché seul sans explication.

Actions

`Save`, `Regenerate one`, `Compare`, `Convert to project`, `Create hooks`, `Reject`. La conversion crée le projet et lie la recherche d'origine.

12. Hook Laboratory

**Route :** `/app/viral/hooks/:opportunityId`.

Écran

panneau gauche : promesse, sujet, public et contrainte ;

zone centrale : variantes de hooks ;

panneau droit : score explicable, prévisualisation de la première phrase et contrôle des règles de plateforme.

Paramètres

Nombre de variantes (3/5/10), ton, longueur, style de hook (question, surprise, preuve, problème, contraste, micro-histoire, démonstration), niveau d'intensité, langue.

Sortie par variante

`hookText`, `hookType`, `visualOpening`, `spokenOpening`, `onScreenText`, `promise`, `riskNotes`, `platformFit`, `sourceIds`.

Actions : sélectionner, modifier, comparer, régénérer une variante, envoyer au Script Studio. Interdire les hooks trompeurs qui promettent une preuve ou un résultat absent du contenu.

13. Angle Matrix et Content Multiverse

**Route :** `/app/viral/angles/:projectId`.

Le tableau compare plusieurs angles du même sujet : angle, public, émotion dominante, preuve nécessaire, niveau de complexité, potentiel de série, assets, risques. Le Content Multiverse génère plusieurs traitements éditoriaux distincts sans simplement reformuler la même idée.

Actions : `Create variant`, `Merge variants`, `Promote to script`, `Archive`. Les variantes héritent du projet parent mais possèdent des identifiants et des versions indépendants.

14. Script Studio — éditeur d'écriture

**Routes :** `/app/scripts`, `/app/projects/:projectId/script`.

Disposition

gauche : structure / sections / scènes ;

centre : éditeur riche ;

droite : paramètres et assistant ;

bas : compte de mots, durée prononcée estimée, statut de sauvegarde.

Champs du script

Titre, type, langue, plateforme, audience, ton, durée cible, voix/narration, angle, hook sélectionné, sources liées, notes de production.

Structure de départ

1. Hook ;

2. Setup / contexte ;

3. Développement en beats ;

4. Preuve, exemple ou démonstration ;

5. Payoff / conclusion ;

6. CTA si pertinent.

L'utilisateur peut supprimer ou réordonner chaque bloc. Le système n'impose pas cette structure aux formats qui n'en ont pas besoin.

Commandes contextuelles

`Improve clarity` : simplifier sans changer le sens ;

`Make more conversational` ;

`Shorten` : respecter un budget de durée ;

`Expand` : ne pas inventer de faits ;

`Create alternate take` ;

`Add visual direction` ;

`Add source note` ;

`Translate` : conserver les noms, citations et unités ;

`Check factual claims` : comparer aux sources liées ;

`Estimate spoken duration` : utiliser le débit choisi, afficher une fourchette.

Panneau de vérification

Chaque assertion factuelle peut être `supported`, `partially_supported`, `unsupported`, `opinion` ou `needs_update`. L'utilisateur doit pouvoir ouvrir la source. Les citations directes sont courtes et correctement attribuées.

Sauvegarde

Autosave ; versioning ; bouton `Approve Script`. La validation crée une version verrouillée utilisée par le storyboard, mais l'utilisateur peut toujours créer une nouvelle révision.

15. Production Brief et Storyboard Studio

**Routes :** `/app/projects/:projectId/brief`, `/app/projects/:projectId/storyboard`.

Production Brief

Résumé du projet : objectif, plateforme, format, script approuvé, durée, assets disponibles, éléments à créer, matériel requis, droits/licences et checklist de tournage.

Storyboard

Vue tableau, galerie et liste de plans. Chaque scène contient :

`sceneNumber` ;

`scriptBlockId` ;

`durationSeconds` estimée ;

`shotType` ;

`visualDescription` ;

`cameraMovement` ;

`onScreenText` ;

`voiceOver` ;

`assetIds` ;

`transition` ;

`productionNotes` ;

`status` (`idea/ready/recorded/edited/approved`).

Actions : créer scène, découper/fusionner, réordonner, affecter un média, générer une image de référence si autorisé, exporter PDF/CSV de tournage, envoyer les scènes au Video Studio.

Un storyboard ne doit pas prétendre qu'une image d'aperçu est une vidéo réelle.

16. Visual Studio

**Route :** `/app/visual` et `/app/projects/:projectId/visuals`.

Onglets

1. `Search` : médias externes ;

2. `Generate` : génération d'image, uniquement si modèle et quota disponibles ;

3. `Edit` : recadrage, redimensionnement, filtres non destructifs, texte, masques simples ;

4. `Thumbnail` : compositions et variantes ;

5. `Brand Kit` : logos fournis, palettes, polices, styles et règles de marque.

Recherche média

Champs : mot-clé, type, ratio, licence souhaitée, usage (commercial/non commercial), fournisseur, langue, attribution requise. Résultat : miniature, auteur, source, licence, attribution, lien original, possibilité de télécharger, restrictions connues.

Le bouton `Add to project` vérifie les métadonnées obligatoires. Si licence inconnue ou restrictive, le média reste `UNVERIFIED` et ne peut pas être inclus dans un export marqué « prêt pour usage commercial ».

Génération d'image

Champs : prompt, negative prompt si modèle le permet, ratio, résolution, style, nombre d'images, modèle, seed si disponible. Avant génération : afficher quota estimé/risque de coût. Après génération : stocker le prompt, le modèle, l'heure, l'image et le statut du droit d'usage selon le modèle. Ne pas promettre un droit commercial supérieur à celui de la licence du fournisseur/modèle.

Édition image

Actions : crop, fit/fill, rotate, resize, brightness/contrast/saturation, overlay text, background removal si fournisseur disponible. Édition non destructive : conserver l'original et créer une nouvelle version.

17. Video Studio — montage progressif, réel et limité

**Routes :** `/app/video`, `/app/projects/:projectId/video`.

MVP de l'éditeur

preview player ;

timeline simple ;

une piste vidéo principale ;

une piste audio ;

piste sous-titres ;

import de médias ;

trim in/out ;

split ;

déplacer les clips ;

ajouter image, vidéo, audio, texte et sous-titre ;

régler volume ;

fade-in/fade-out simples ;

format d'export 9:16, 16:9 ou 1:1 ;

file de rendu locale.

Version avancée après validation MVP

pistes supplémentaires ;

keyframes simples ;

transitions ;

titres animés ;

waveform ;

audio ducking ;

presets sous-titres ;

rendu par lots.

Panneau de propriétés

Clip, position, durée, début, fin, échelle, recadrage, rotation, volume, vitesse (avec limites), fondu, sous-titre associé.

Timeline

Chaque clip possède un `timelineItemId`, `assetId`, `trackId`, `startMs`, `endMs`, `sourceInMs`, `sourceOutMs`, `order`, `transform`, `audioSettings`. Les déplacements doivent snapper sur des repères configurables. Undo/redo couvre les changements locaux de timeline.

Aperçu

L'aperçu est à résolution réduite lorsque le PC est modeste. Il ne doit pas charger toutes les sources en qualité maximale. Un bouton `Proxy mode` peut générer des proxies plus légers.

Export

Paramètres : conteneur MP4, H.264, audio AAC si le build FFmpeg le permet, résolution, fps, ratio, débit, nom, dossier local. Les presets doivent être basés sur des consignes de plateforme confirmées et datées, pas une promesse universelle d'acceptation.

Protection du PC

Sur la machine de départ (Windows 11, 16 Go RAM, CPU Intel Core 5 et iGPU), éviter le rendu simultané, le 4K et les effets lourds. Limiter à un job de rendu, autoriser pause/annulation, surveiller espace disque et RAM, utiliser un proxy 720p pour l'aperçu et exporter en 1080p si les sources/performances le permettent.

18. Audio Studio

**Route :** `/app/audio` et `/app/projects/:projectId/audio`.

Import et enregistrement

Import MP3, WAV, M4A, AAC, FLAC selon prise en charge du navigateur/worker. Enregistrement microphone via permission explicite du navigateur et indicateur visible.

Transcription

Champs : fichier, langue auto/manuelle, diarization (option future), timestamps, modèle, niveau de qualité. Résultat : texte segmenté avec début/fin, confidence si fournie, locuteur si pris en charge. L'utilisateur corrige le texte et exporte TXT/SRT/VTT.

Audio cleanup

Actions non destructives : trim, normalize, noise-reduction si module local disponible, fade, volume, séparation voix/musique seulement si une implémentation validée est connectée.

TTS / voix

Fonction optionnelle. Toujours afficher le fournisseur, la licence de la voix, les limites et l'éventuelle restriction sur la clonage vocal. Le clonage d'une voix réelle nécessite autorisation explicite vérifiable. Le MVP n'inclut pas la copie d'une voix d'une personne sans consentement.

Music & SFX

Bibliothèque d'assets utilisateur et médias externes. La licence doit être attachée à l'asset avant export.

19. Repurposing Studio

**Route :** `/app/repurpose`.

Entrée

Importer un fichier local ou sélectionner un contenu existant. Les contenus externes ne sont importés que si l'utilisateur dispose des droits ou d'une autorisation adéquate.

Analyse

Transcrire, détecter les sections, repérer les moments clés, produire une liste de clips candidats avec timecodes. Les propositions restent des suggestions : aucune coupe automatique irréversible.

Générer des variantes

Choisir plateforme, ratio, durée cible, langue, ton, CTA, type de livrable (clip, carrousel, citation, teaser, post). Le moteur produit une nouvelle ressource dérivée et garde un lien vers l'original.

Comparaison

Tableau côte à côte : hook, durée, texte, ratio, scènes, assets, checklist, statut. Actions : dupliquer, modifier, envoyer au montage, exporter.

20. Platform Intelligence

**Route :** `/app/platforms`.

Les profils de plateforme sont une base de règles éditables avec champs `sourceUrl`, `verifiedAt`, `version`, `region`, `contentType`, `maxDuration` si officiel, `ratioRecommendations`, `fileSpecs`, `captionLimit`, `hashtagLimit`, `thumbnailRules`, `specialNotes`.

Format Optimizer

Entrée : master content, plateforme cible, type de contenu. Sortie : recommandation de ratio, recadrage, durée, sous-titres, zone de sécurité, version de description et checklist. Chaque règle affiche sa source et la date de vérification.

Ne pas conserver de limite de durée ou de spécification technique comme constante immuable : certaines changent selon le compte, le pays, le produit, l'appareil ou le type de publication.

Checklist de publication manuelle

bon compte ouvert ;

vidéo/visuel correct ;

ratio et durée revus ;

texte/caption relu ;

hashtags validés ;

musique et médias vérifiés ;

miniature revue ;

options de visibilité et commentaires contrôlées ;

publication effectuée par le créateur ;

URL réelle de la publication saisie dans l'application.

21. Metadata & Engagement Lab

**Routes :** `/app/engagement`, `/app/engagement/:projectId`.

Outils :

Title Generator ;

Description Builder ;

Keywords / Hashtag Research ;

CTA Generator ;

Engagement Question Generator ;

Comment Reply Drafts ;

Thumbnail Text Lab.

Champs communs

Plateforme, langue, intention, ton, audience, contenu approuvé, mots à inclure, mots à éviter, nombre de variantes. Les variantes doivent être générées depuis la version finale du script et non depuis une idée ancienne.

Vérifications

longueur conforme à une règle datée si elle est connue ;

mots-clés pertinents sans bourrage ;

aucune affirmation inexistante ;

aucun engagement artificiel trompeur ;

aucune incitation au spam ;

question d'engagement compréhensible et liée au sujet.

22. Experiments

**Route :** `/app/experiments`.

Chaque expérience contient hypothèse, variable testée, version A, version B, audience, période, métrique principale, métriques secondaires, taille d'échantillon souhaitée, résultats observés et conclusion.

MVP : suivi manuel. Aucune publication automatique ni test A/B intégré aux plateformes. Le logiciel doit avertir si l'échantillon est trop faible pour conclure.

23. Performance Intelligence

**Route :** `/app/performance`.

Saisie manuelle

Champs par publication : plateforme, compte, URL, date/heure, durée, vues, portée si disponible, likes, commentaires, partages, sauvegardes, abonnés gagnés, clics, temps de visionnage, taux de rétention, revenu si volontairement saisi, notes.

Pour chaque métrique : préciser la définition de la plateforme et la provenance (`manual`, `youtube_analytics`, etc.). Ne jamais comparer deux métriques dont les définitions diffèrent sans avertissement.

Scorecard post-publication

Compare l'objectif initial aux résultats. Résume hook, durée, sujet, format, engagement et rétention lorsque les données existent. Sépare corrélation et causalité. Génère 1–3 apprentissages testables, pas des vérités universelles.

Connexion Analytics

Option future en lecture seule, uniquement après OAuth de l'utilisateur et vérification des scopes. L'application ne doit demander que les autorisations nécessaires.

24. Publication Pack / Export Center

**Routes :** `/app/exports`, `/app/exports/:packId`.

Contenu d'un pack

master export vidéo/image/audio ;

variantes spécifiques aux plateformes ;

thumbnail ;

titre ;

description ;

hashtags/keywords ;

CTA ;

question d'engagement ;

sous-titres SRT/VTT ;

script approuvé ;

checklist plateforme ;

inventaire des médias ;

licences et attributions ;

sources de recherche ;

profil de format versionné ;

notes de publication.

Actions

`Build Pack`, `Validate Pack`, `Download ZIP`, `Download individual files`, `Mark as manually published`, `Add publication URL`, `Add results`.

Validation du pack

Bloquer le badge `READY` si : média manquant, export en échec, licence critique inconnue, sous-titre invalide, format non vérifié ou ressource requise non sauvegardée. Les avertissements non bloquants restent visibles.

Publication manuelle

L'utilisateur doit confirmer qu'il a lui-même publié. L'application n'ouvre pas une session sociale cachée et ne clique pas à sa place.

25. Campaign Factory

**Route :** `/app/campaigns`.

Une campagne regroupe plusieurs contenus autour d'un objectif. Champs : nom, objectif, dates, audience, thème, plateforme(s), fréquence indicative, contraintes, contenus associés.

Vue calendrier éditorial : dates prévues et statut (`idea`, `script`, `production`, `ready`, `published`, `measured`). Un contenu non terminé ne peut pas être marqué « publié » sans confirmation.

Actions : créer calendrier, ajouter contenu, répartir les formats, dupliquer semaine, exporter calendrier CSV/PDF, archiver la campagne.

26. Content Universe

**Route :** `/app/content-universe`.

Visualisation des relations entre sujets, scripts, clips, séries, campagnes et publications. Vue graphe 2D par défaut. La 3D peut être activée sur grand écran uniquement si elle apporte un vrai bénéfice. Chaque nœud est cliquable et ouvre sa ressource. Filtres par projet, plateforme, date et thème.

27. Library

**Route :** `/app/library`.

Types d'éléments : média original, proxy, miniature, waveform, transcript, script, modèle, brand asset, export, source web, fichier de licence.

Filtres : type, projet, date, fournisseur, statut du droit, licence, taille, format. Les assets non vérifiés sont visibles avec un badge clair.

Actions : prévisualiser, renommer, taguer, relier, télécharger, remplacer en créant une version, archiver. La suppression doit vérifier les références avant action.

28. Integration Hub

**Route :** `/app/integrations`.

Onglets

AI Providers ;

Search & Research ;

Media Sources ;

Speech & Audio ;

Social Read/Analytics ;

Storage & Infrastructure ;

Developer MCP (admin/dev only).

Pour chaque intégration, afficher : statut, rôle, URL de la documentation officielle, date de dernière vérification, région, méthode d'authentification, scopes, quotas, consommation, date de reset si connue, restrictions commerciales, exigences de carte bancaire, exigences d'âge/compte quand elles sont publiées, test de connexion et messages d'erreur.

Le bouton `Test` appelle un endpoint backend minimal non destructif. `Disconnect` révoque si possible le jeton et supprime le secret stocké côté serveur. `Usage` n'affiche pas un quota non retourné ou non confirmé.

29. Settings

Sections : profil, préférences, marque/brand voice, langues, ratios par défaut, stockage, worker local, confidentialité, intégrations, exports, sécurité, raccourcis, accessibilité, suppression de données.

Paramètres globaux :

`No paid providers` activé par défaut ;

`Allow external AI` activé seulement pour les fournisseurs autorisés ;

`Require confirmation before external upload` activé ;

`Local worker only` option ;

`Performance mode` ;

conservation d'historique ;

export de compte ;

demande de suppression.

---

PARTIE IV — PARCOURS DE BOUT EN BOUT

30. Parcours A : idée vers Short Video prêt à publier

1. Dashboard → `New Project` → `SHORT_VIDEO`.

2. Saisir thème, plateforme, langue, but et contraintes.

3. Trend Radar : lancer une recherche et enregistrer 3–5 sources utiles.

4. Opportunity Generator : générer des idées, ouvrir la scorecard, choisir une opportunité.

5. Hook Lab : générer des ouvertures, choisir une version et modifier le texte.

6. Script Studio : créer le script, vérifier les assertions et l'approuver.

7. Storyboard : convertir les blocs en scènes, vérifier durée et assets.

8. Visual Studio : importer les médias ou rechercher des assets avec licence vérifiée.

9. Video Studio : assembler, ajouter sous-titres, prévisualiser, exporter.

10. Platform Intelligence : choisir le profil et valider la checklist.

11. Engagement Lab : produire titre, description, CTA, hashtags et question.

12. Export Center : construire, valider et télécharger le Publication Pack.

13. Publier manuellement depuis le site de la plateforme.

14. Renseigner URL et résultats réels dans Performance.

15. Ajouter une leçon testable pour un prochain contenu.

À chaque étape, l'utilisateur peut revenir sans perdre le travail. Si un service externe est indisponible, le workflow continue avec les fonctions manuelles.

31. Parcours B : vidéo longue vers clips et contenus dérivés

1. Importer la source dont l'utilisateur possède les droits.

2. Calculer taille, durée, format et empreinte du fichier.

3. Générer un proxy léger local si nécessaire.

4. Transcrire localement ou avec un fournisseur actif.

5. Corriger la transcription.

6. Détecter des segments candidats avec timecodes et justification.

7. Choisir un segment ; définir hook, ratio et durée.

8. Générer une version de script / captions sans déformer l'idée.

9. Créer un nouveau montage relié à la source parent.

10. Exporter un pack distinct par plateforme.

32. Parcours C : campagne de contenu

1. Créer une campagne et décrire l'objectif.

2. Définir 3 à 5 piliers éditoriaux.

3. Générer une matrice de sujets.

4. Sélectionner les sujets et les convertir en projets enfants.

5. Planifier des dates indicatives dans le calendrier.

6. Produire et exporter chaque contenu séparément.

7. Publier manuellement et saisir les URL/résultats.

8. Produire un bilan de campagne avec les lacunes de données explicites.

33. Parcours D : audio ou musique vers clip/visualizer

1. Importer audio original avec droits déclarés.

2. Obtenir durée, canaux, sample rate et waveform.

3. Ajouter des marqueurs (intro, refrain, couplet, outro) manuellement ou par détection assistée.

4. Créer un storyboard d'images/vidéos selon l'ambiance.

5. Ajouter captions ou paroles fournies par l'utilisateur ; ne pas inventer de paroles protégées.

6. Monter des scènes sur la timeline.

7. Vérifier les droits sur chaque élément visuel et sonore.

8. Exporter MP4 selon le ratio cible.

---

PARTIE V — MOTEUR IA ET CONTRATS DE GÉNÉRATION

34. Architecture de routage IA

Le frontend ne choisit jamais directement un modèle par clé API. Il demande une tâche métier au backend. Le backend sélectionne un fournisseur selon : disponibilité, autorisation, tâche, langue, qualité, budget restant, politique de données et quota.

Ordre de décision :

1. la tâche est-elle autorisée ?

2. les données peuvent-elles quitter l'appareil ?

3. fournisseur autorisé et `ACTIVE` ?

4. modèle adapté à la tâche et la langue ?

5. quota disponible ?

6. prix estimé égal à zéro ou inférieur au plafond explicitement autorisé ?

7. réponse structurée prise en charge ?

8. fallback autorisé ?

Si aucune condition ne passe, proposer un mode manuel ou local. Ne pas appeler un fournisseur payant en cachette.

35. Catalogue de tâches IA

| `taskType` | Entrée | Sortie exigée | Contrôle |

|---|---|---|---|

| `topic_research_summary` | sources sélectionnées | résumé, faits, inconnues, citations | chaque fait renvoie à une source |

| `idea_generation` | brief, contraintes | liste d'idées typées | pas de promesse de viralité |

| `opportunity_scoring` | idée + critères | sous-scores + explications | justification lisible |

| `hook_generation` | angle et audience | hooks structurés | non trompeurs |

| `script_generation` | brief, hook, sources | script sectionné | assertions étiquetées |

| `script_revision` | texte, commande | texte révisé + changelog | sens conservé selon commande |

| `claim_check` | assertions + sources | statut par assertion | pas de verdict sans preuves |

| `storyboard_generation` | script approuvé | scènes JSON | durée estimative |

| `asset_prompt_generation` | scène/brief | prompts visuels | pas de copie d'un style protégé vivant |

| `transcription` | média audio | segments horodatés | langue/confidence si disponible |

| `clip_detection` | transcription + durée | segments et timecodes | sélection manuelle finale |

| `repurpose` | source et plateforme | variante dérivée | source parent liée |

| `metadata_generation` | contenu final | titre/description/tags/CTA | aucun fait absent du contenu |

| `performance_insight` | métriques réelles | hypothèses testables | incertitude explicite |

36. Schémas JSON attendus

36.1 Génération d'idées

```json

{

  "taskType": "idea_generation",

  "language": "en",

  "ideas": [

    {

      "id": "idea_01",

      "workingTitle": "string",

      "audienceProblem": "string",

      "angle": "string",

      "hookDraft": "string",

      "contentPromise": "string",

      "outline": ["string"],

      "format": "SHORT_VIDEO",

      "estimatedDurationSeconds": 45,

      "assetsNeeded": ["string"],

      "effort": "low",

      "sourceIds": [],

      "unknowns": ["string"],

      "confidence": "medium"

    }

  ],

  "warnings": []

}

```

36.2 Scorecard

```json

{

  "taskType": "opportunity_scoring",

  "overallScore": 0,

  "dimensions": [

    {"name": "clarity", "score": 0, "reason": "string", "evidence": [], "confidence": "low"}

  ],

  "unknowns": ["string"],

  "recommendation": "test|revise|hold",

  "notAGuarantee": true

}

```

36.3 Script

```json

{

  "taskType": "script_generation",

  "title": "string",

  "language": "en",

  "targetDurationSeconds": 60,

  "sections": [

    {

      "id": "section_01",

      "type": "hook|setup|beat|proof|payoff|cta",

      "text": "string",

      "estimatedDurationSeconds": 5,

      "sourceIds": [],

      "claims": [

        {"text": "string", "status": "supported|partial|unsupported|opinion|needs_update", "sourceIds": []}

      ]

    }

  ],

  "productionNotes": [],

  "warnings": []

}

```

36.4 Storyboard

```json

{

  "taskType": "storyboard_generation",

  "scenes": [

    {

      "sceneNumber": 1,

      "scriptBlockIds": ["section_01"],

      "durationSeconds": 5,

      "shotType": "closeup|wide|screen|broll|graphic|text",

      "visualDescription": "string",

      "onScreenText": "string",

      "voiceOver": "string",

      "assetSearchTerms": ["string"],

      "transition": "cut",

      "notes": []

    }

  ]

}

```

36.5 Metadata

```json

{

  "taskType": "metadata_generation",

  "platform": "youtube",

  "variants": [

    {

      "title": "string",

      "description": "string",

      "hashtags": ["string"],

      "keywords": ["string"],

      "cta": "string",

      "engagementQuestion": "string",

      "warnings": []

    }

  ]

}

```

37. Politique de qualité IA

Réponse non JSON ou schema invalide : tenter une réparation une fois ; sinon afficher l'erreur et garder le brouillon précédent.

Une sortie factuelle sans sources n'est pas un résultat de recherche vérifiée.

Une réponse qui invente une source est rejetée.

Un score sans raisons est rejeté.

Une génération doit inclure un ID de version de prompt.

Les appels IA sont dédupliqués par `idempotencyKey` lorsque c'est possible.

Les données personnelles ou fichiers complets ne sont pas envoyés si un extrait suffit.

Les données confidentielles ne sont pas envoyées à un fournisseur dont les conditions d'utilisation des données sont inconnues.

---

PARTIE VI — REGISTRE DES API : ÉTAT DOCUMENTAIRE AU 29 NOVEMBRE 2026

38. Comment lire les statuts

`CANDIDATE` signifie : documentation publique trouvée, mais pas test du compte.

`CONDITIONAL` signifie : quota, clé, validation, licence, carte ou région doit être confirmé.

`RESTRICTED` signifie : une restriction explicite empêche l'activation dans la situation visée.

`NOT MVP` signifie : techniquement possible, mais hors du premier périmètre.

`UNAVAILABLE` signifie : information officielle indiquant que l'accès nouveau est suspendu ou que le service ne peut pas être utilisé comme prévu.

Les quotas peuvent changer. Le registre doit être revérifié avant chaque mise en production et au minimum tous les 30 jours.

39. Modèles IA et inférence

| Fournisseur | Usages | Coût/quotas vérifiés | Conditions / limites | Décision |

|---|---|---|---|---|

| Cloudflare Workers AI | LLM, classification, Whisper/STT, modèles image du catalogue | Allocation gratuite annoncée : 10 000 Neurons/jour ; au-delà, Workers Paid et facturation selon le tarif courant | quotas par modèle et compte ; vérifier le modèle exact et les données envoyées ; Worker Free a des limites CPU | `CANDIDATE` principal pour tests limités |

| Groq API | génération texte, STT/TTS selon le catalogue | limites par modèle et organisation ; RPM/RPD/TPM/TPD visibles dans la console et headers | ne pas figer les chiffres d'un modèle dans le code ; 429 doit déclencher backoff | `CONDITIONAL` secondaire |

| Gemini API / Google AI Studio | génération multimodale et texte | un free tier existe pour certains modèles ; les limites précises varient | les conditions officielles consultées exigent 18 ans minimum pour utiliser l'API/AI Studio et interdisent l'usage dans un API client destiné ou susceptible d'être utilisé par des moins de 18 ans ; contenus du free tier utilisés pour améliorer les produits | `RESTRICTED` dans ce contexte ; ne pas intégrer ni contourner |

| Hugging Face Inference Providers | accès à divers modèles hébergés | documentation courante consultée : aucun crédit inclus pour le compte Free ; paiement/crédit requis pour l'inférence distante | ne pas confondre poids de modèle téléchargeable et hébergement gratuit | `NOT MVP` pour zéro budget |

| OpenAI API | génération et modèles multimodaux | API facturée à l'usage ; abonnement ChatGPT distinct | pas de dépendance gratuite à présumer | `NOT MVP` |

| Anthropic API | génération et outils | facturation à l'usage selon plan | pas de free tier durable à supposer | `NOT MVP` |

| Modèles locaux via Ollama / llama.cpp | génération texte locale | pas de frais API ; coût électrique et ressources locales | 16 Go RAM et iGPU : modèles quantifiés modestes uniquement, vitesse et qualité variables | `CANDIDATE` expérimental |

Décision de routage initiale

1. fonctions déterministes locales avant IA ;

2. Workers AI uniquement après test d'un modèle précis et vérification du quota ;

3. Groq comme fournisseur alternatif seulement après acceptation des conditions et test réel ;

4. modèles locaux pour tâches courtes si le PC reste réactif ;

5. fournisseurs facturés toujours bloqués tant qu'un plafond et une approbation explicite n'existent pas.

40. Recherche web et extraction

| Fournisseur | Apport | Gratuité documentée | Restrictions | Décision |

|---|---|---|---|---|

| Tavily Search / Extract / Research | recherche web conçue pour agents, extraction structurée | 1 000 crédits par mois, sans carte bancaire selon la page officielle consultée | endpoints consomment des crédits différents ; surveiller la consommation et la date de renouvellement | `CANDIDATE` |

| Exa Search / Contents / MCP | recherche sémantique et contenu de pages | forfait Starter affiché à 10 USD de crédits/mois et accès MCP ; pas de moyen de paiement requis affiché sur la page consultée | crédits mensuels limités ; les tâches de recherche approfondie peuvent consommer plus | `CANDIDATE` |

| Firecrawl | scrape contrôlé, crawl, map, search | 1 000 crédits/mois, sans carte bancaire ; tarif par page/requête selon endpoint | respecter robots, CGU et restrictions de pages ; une erreur HTTP peut tout de même consommer un crédit dans certains cas | `CANDIDATE` |

| Brave Search API | résultats web, actualités, images | 5 USD de crédits gratuits/mois | pas de plan gratuit autonome ; la FAQ indique qu'une carte bancaire est nécessaire même si le prépaiement est à zéro | `CONDITIONAL`, pas prioritaire pour utilisateur sans carte |

| GDELT | suivi mondial de médias et événements publics | accès aux endpoints documentés sans abonnement API indiqué | couverture et qualité variables ; pas de garantie de disponibilité ; stocker les URL et timestamps | `CANDIDATE` après test |

| Google Trends API | données de tendance de recherche | programme alpha, candidature requise | pas d'accès public garanti ; ne pas en faire une dépendance | `RESTRICTED / ALPHA` |

| Wikipedia / Wikimedia APIs | connaissance générale, métadonnées, catégories | accès public documenté | ne pas utiliser comme source unique d'un fait actuel ; conserver les licences des médias | `CANDIDATE` |

Politique de recherche

Le moteur doit favoriser plusieurs sources indépendantes, date récente et source primaire. Il ne doit pas copier l'intégralité d'articles protégés. Les résumés doivent rester brefs et référencer les URL. Si la page est inaccessible, il doit indiquer `content_not_retrieved`, pas inventer un contenu à partir du titre.

41. Photos, vidéos, illustrations et médias ouverts

| Source | Types | État / quotas | Droits et contraintes | Décision |

|---|---|---|---|---|

| Openverse | photos, images, audio/vidéo indexés | API décrite comme gratuite pour utilisateurs anonymes et enregistrés ; limites et profondeur de pagination s'appliquent | vérifier la licence de chaque œuvre ; les conditions disent que l'utilisateur doit vérifier ses droits ; des frais peuvent être envisagés pour usages commerciaux ou charge élevée | `CANDIDATE` avec registre de licence |

| Wikimedia Commons | photos, audio, vidéo, illustrations | API MediaWiki publique | la licence varie fichier par fichier ; enregistrer l'auteur, la licence, le lien et l'attribution | `CANDIDATE` |

| Unsplash API | photos | mode Demo : 50 requêtes/heure ; jusqu'à 1 000/heure après approbation Production | obligations d'attribution, hotlinking des URLs retournées et notification de téléchargement ; règles spécifiques de l'API | `CONDITIONAL` |

| Pixabay API | photos, illustrations, vidéos | documentation annonce 100 requêtes/60 secondes et cache obligatoire 24 h | pas de téléchargement massif ; afficher l'origine dans les résultats ; les URL photo ne sont pas à hotlinker durablement | `CONDITIONAL` jusqu'au test de création de clé et aux vérifications de licence |

| Pexels API | photos/vidéos | le centre d'aide officiel consulté le 28 nov. 2026 dit que l'émission de nouvelles clés API est actuellement suspendue | anciens détenteurs de clés éventuellement différents ; ne pas promettre une nouvelle clé | `UNAVAILABLE` pour nouvelle clé à cette date |

| Assets personnels | photos/vidéos/audio fournis par l'utilisateur | disponible localement | l'utilisateur doit déclarer avoir les droits ; garder une trace de cette déclaration | `ACTIVE` local |

Contrat licence obligatoire

Chaque asset doit stocker : `provider`, `providerAssetId`, `sourceUrl`, `creatorName`, `licenseName`, `licenseUrl`, `commercialAllowed`, `attributionText`, `modificationsAllowed`, `redistributionAllowed`, `retrievedAt`, `proofSnapshotUrl` si utile, `verificationStatus`, `notes`.

`commercialAllowed` n'est jamais déduit du mot « free », « royalty-free » ou d'une simple page de résultats. Un contrôle humain reste nécessaire pour les assets non standards.

42. APIs de plateformes sociales et analytics

| Plateforme | Fonction API envisageable | Limites principales | Usage retenu |

|---|---|---|---|

| YouTube Data API | chercher vidéos/canaux publics, métadonnées, playlists, commentaires selon scopes | quota par projet ; doc consultée : 100 `search.list`/jour et 10 000 unités/jour pour la plupart des autres méthodes ; toutes les requêtes consomment du quota | recherche limitée et lectures publiques si clé active |

| YouTube Analytics API | rapports privés du canal autorisé | OAuth 2.0 et scopes de lecture ; dépend de l'accès de l'utilisateur | phase ultérieure, lecture seule |

| TikTok Content Posting API | dépôt direct ou en brouillon | scope `video.publish`, OAuth, contrôle UX ; client non audité limité aux contenus privés | hors MVP ; publication manuelle uniquement |

| Instagram Graph API | insights et publication pour comptes compatibles | type de compte, permissions, app review et exigences Meta à vérifier avant activation | hors MVP |

| Reddit Data API | lire des données Reddit | usage commercial interdit sans permission préalable et contrat selon la politique officielle consultée | ne pas intégrer pour un produit commercial sans accord écrit |

| Bluesky AT Protocol | lire/écrire selon endpoints et authentification | limites par service, PDS et endpoint ; les quotas évoluent | éventuel module communautaire, non nécessaire au MVP |

| Mastodon API | lire/écrire avec OAuth | quotas dépendants de l'instance ; documentation indique par défaut 300 appels / 5 minutes par compte/IP sur les instances Mastodon standard | expérimental ; respecter les limites de chaque serveur |

| Telegram Bot API | notifier l'utilisateur ou gérer un bot communautaire | limites d'envoi ; environ 30 messages/s en diffusion gratuite, restrictions par chat/groupe | notification future, pas analytics de contenu |

| Discord API | bots et communauté | limites globales et par route ; lire les headers de limite plutôt que coder une valeur fixe | notification/communauté future |

| X API | lecture/écriture/analytics | disponibilité et prix dépendent du plan courant ; ne pas supposer une API gratuite utilisable | `NOT MVP`, réévaluer plus tard |

Règle sociale

Aucune API de publication sociale ne doit être connectée au premier MVP. Les éléments sociaux ne servent qu'à la recherche autorisée, à la lecture d'analytics avec consentement et à la génération de fichiers que le créateur publiera lui-même.

43. Traitement local, formats et moteurs multimédias

| Outil | Fonction | Coût | Licence / risque | Décision |

|---|---|---|---|---|

| FFmpeg | montage/export/conversion/transcodage | logiciel libre, traitement local | build généralement LGPL, mais options GPL possibles ; vérifier le build exact et les obligations de redistribution | `CANDIDATE` essentiel |

| Faster-Whisper | transcription locale | open source / local | coût CPU/RAM et licence de chaque modèle à vérifier | `CANDIDATE` |

| Whisper via Workers AI / Groq | transcription distante | inclus dans quotas fournisseur selon modèle | quota, confidentialité, modèles disponibles et temps de fichier à tester | `CONDITIONAL` |

| MoviePy | opérations vidéo Python | open source | performance variable ; sous-jacents FFmpeg et codecs | `CONDITIONAL` |

| OpenCV | analyse d'image/vidéo | open source | vérifier composants, codecs et distribution | `CONDITIONAL` |

| ImageMagick | conversion et manipulation d'images | open source | vérifier sa politique de licence et les délégations activées | `CONDITIONAL` |

| Blender | création 3D/visualizers, rendu | open source | rendu local lourd sur iGPU ; pas un moteur de montage principal | option ultérieure |

| Piper / Kokoro TTS | synthèse vocale locale | modèles open weights possibles | les licences du moteur et de chaque voix/modèle peuvent différer ; audit avant intégration | `CONDITIONAL` |

| Stable Diffusion / ComfyUI local | génération d'images | pas de facture API | iGPU/16 Go RAM : performances potentiellement insuffisantes ; droits et licences modèles différents | ne pas inclure dans MVP initial |

Génération vidéo IA

Aucune API de génération vidéo IA illimitée et gratuite n'est retenue comme dépendance. La première version produit des vidéos montées à partir de médias autorisés, d'images, de titres, de sous-titres, d'audio et de templates. Toute génération vidéo distante future doit être ajoutée seulement avec un quota gratuit officiel réel, les conditions de droits, la région et les coûts confirmés.

---

PARTIE VII — MCP : INTÉGRATIONS D'AGENTS ET OUTILS DE DÉVELOPPEMENT

44. Différence API / MCP

Une **API** est appelée par le logiciel en production pour fournir une fonction au créateur.

Un **MCP** expose des outils, ressources ou prompts à un assistant/agent compatible. Il sert souvent à développer, rechercher ou administrer.

Un MCP utilisé par un développeur ne devient pas automatiquement une API du site.

Les secrets MCP ne doivent jamais être copiés dans le frontend ou distribués aux utilisateurs du SaaS.

45. Registre MCP

| Serveur MCP | URL/forme officielle connue | Rôle | Permissions requises | Décision |

|---|---|---|---|---|

| Supabase MCP hébergé | `https://mcp.supabase.com/mcp` | administration et diagnostic du registre technique Supabase | projet ciblé, `read_only=true`, groupes d'outils minimaux ; write seulement après approbation explicite | `CANDIDATE` après autorisation réelle |

| Cloudflare MCP | `https://mcp.cloudflare.com/mcp` | inspection/configuration des ressources Cloudflare par développeur | compte Cloudflare, scopes minimum ; aucune action destructive sans confirmation | `CANDIDATE` dev only |

| Exa MCP | `https://mcp.exa.ai/mcp` | recherche web sémantique agentique | clé/compte et crédits Exa | `CANDIDATE` |

| Context7 MCP | installation via `npx ctx7 setup` et OAuth | documentation à jour des bibliothèques utilisées dans le code | accès OAuth ; quota gratuit annoncé : 1 000 appels/mois | `CANDIDATE` dev only |

| GitHub MCP | serveur GitHub officiel, configuration depuis documentation GitHub | lire dépôts, issues, PR et effectuer tâches code selon scopes | GitHub OAuth/token, scopes de dépôt | `CONDITIONAL` ; vérifier endpoint et permissions à l'installation |

| Filesystem MCP | serveur local de fichiers selon client MCP | lire/écrire un répertoire de travail autorisé | répertoire racine limité, jamais tout le disque | `CONDITIONAL` dev only |

| Playwright MCP | serveur navigateur de test selon client officiel/maintenu | tests UI automatisés et captures d'écran | accès au site de test uniquement | `CONDITIONAL` dev only |

| Docker MCP | outil/serveur Docker disponible selon environnement | inspection des services de développement | accès Docker Desktop limité au projet | `CONDITIONAL` dev only |

| Firecrawl MCP | endpoint/serveur selon documentation courante | scrape de pages via crédits Firecrawl | clé Firecrawl, respect CGU/robots | ne pas ajouter tant que URL officielle et version ne sont pas revalidées |

| Postiz MCP | connecteur de gestion de publication | publication/planification future | tokens sociaux et autorisations de chaque plateforme | `NOT MVP` ; publication manuelle actuelle |

45.1 Sécurité MCP

1. connexion au projet de développement, jamais tous les projets si non nécessaire ;

2. mode lecture seule par défaut ;

3. outils d'écriture désactivés tant qu'ils ne sont pas nécessaires ;

4. demander confirmation avant migration, déploiement, suppression, changement de secrets ou dépenses ;

5. contrôler les réponses comme des données non fiables : elles peuvent contenir des instructions adverses ;

6. ne jamais fournir un MCP de développeur à l'utilisateur final du logiciel ;

7. journaliser l'opération, le serveur, l'outil et l'approbation, sans stocker les secrets.

45.2 MCP n'est pas le runtime du site

Le site appelle directement les APIs officielles depuis ses Workers sécurisés. Les MCP servent au travail de développement/administration ou à des workflows internes explicitement contrôlés. Ne pas faire passer les clés MCP d'un développeur par les comptes clients du futur produit.

---

PARTIE VIII — ARCHITECTURE TECHNIQUE

46. Architecture cible

```text

[Browser: React + TypeScript]

        |

        | Firebase Auth ID token

        v

[Cloudflare Worker: API Gateway + Business Logic]

        |              |                   |

        |              |                   +--> [External API adapters]

        |              |                         Tavily / Exa / Firecrawl /

        |              |                         Workers AI / Groq (if enabled)

        |              |

        |              +--> [Cloudflare R2: media/object files]

        |

        +--> [Firebase Firestore: all user/product content]

[Windows Local Worker]

        |-- local FFmpeg / transcription / proxies / render

        |-- authenticated local job API

        +--> uploads completed assets to R2 via short-lived upload authorization

[Supabase PostgreSQL]

        +--> engineering/provider/license/API/MCP register only

            accessed by developer via authorized Supabase MCP

```

47. Responsabilités des services

React + TypeScript

Interface, éditeurs, états UI, player d'aperçu, validation de formulaires, gestion du cache client. Aucun secret fournisseur.

Cloudflare Worker

Authentification du token Firebase, autorisation propriétaire, endpoints métier, adaptateurs externes, quotas, rate limiting, validation JSON, génération d'URLs temporaires R2, logs techniques filtrés.

Workers Free doit être traité comme un service edge court : la documentation courante annonce 100 000 requêtes/jour, 10 ms CPU par invocation et 128 MB mémoire sur Free. Il ne sert pas à rendre des vidéos longues ni à faire des traitements CPU lourds.

Firebase

Firebase Authentication pour l'accès utilisateur ; Firestore pour les contenus applicatifs. Le quota gratuit Firestore documenté est de 1 GiB stocké, 50 000 lectures/jour, 20 000 écritures/jour, 20 000 suppressions/jour, 10 GiB/mois de sortie, pour une seule base bénéficiant du free tier. Toute fonction qui exige Blaze ou une carte est hors du parcours de base tant que l'utilisateur n'a pas validé.

Supabase

Base de registre technique seulement : fournisseurs, APIs, versions de licence, décisions, essais d'intégration, versions de prompts, scopes MCP et preuves. Ne pas recopier les projets, scripts et médias utilisateurs depuis Firebase. Le plan Free Supabase annonce 500 MB DB, 1 GB Storage, 5 GB egress uncached + 5 GB cached et pause des projets après une semaine d'inactivité ; il faut donc prévoir le réveil et ne pas y placer une fonction critique runtime.

Cloudflare R2

Stockage des gros fichiers média, exports et proxies. Le tarif public consulté annonce 10 GB-month gratuits, 1 million d'opérations Class A gratuites et 10 millions Class B gratuites par mois, sans frais d'egress standard. Le plafond de budget doit rester configuré et l'usage contrôlé.

GitHub + Cloudflare Workers Builds

Le dépôt contient le code et l'historique. Cloudflare Workers Builds peut déployer depuis GitHub à chaque push sur la branche configurée. Aucun lien Netlify n'est prévu.

48. Choix explicitement exclus

Netlify : remplacé par Cloudflare.

Cloudflare D1 : pas de troisième base de données.

Supabase Storage comme média principal : le stockage des médias est R2.

Publication sociale automatique : exclue du MVP.

Traitement vidéo long dans Workers : exclu.

Secret API côté navigateur : interdit.

---

PARTIE IX — MODÈLE DE DONNÉES

49. Firebase / Firestore — données de l'application

Toutes les collections métier sont isolées par `ownerUid` ou `workspaceId`. Chaque document possède `createdAt`, `updatedAt`, `schemaVersion` et `createdBy` lorsque pertinent.

Collections

#### `users/{uid}`

`displayName`, `email` (si fournie par Auth), `locale`, `timezone`, `createdAt`, `settingsRef`, `onboardingStatus`.

#### `workspaces/{workspaceId}`

`ownerUid`, `name`, `status`, `brandKitId`, `defaultLanguage`, `defaultPlatforms`, `createdAt`, `updatedAt`.

#### `projects/{projectId}`

`workspaceId`, `ownerUid`, `title`, `contentType`, `primaryPlatform`, `secondaryPlatforms[]`, `language`, `goal`, `audienceDescription`, `tone[]`, `targetDurationSeconds`, `status`, `activeStage`, `campaignId`, `currentScriptId`, `currentStoryboardId`, `createdAt`, `updatedAt`, `archivedAt`.

#### `projects/{projectId}/briefs/{briefId}`

`objective`, `constraints`, `audience`, `sourceIds[]`, `notes`, `version`, `approvedAt`.

#### `ideas/{ideaId}`

`workspaceId`, `projectId?`, `sourceTopicId?`, `title`, `angle`, `hook`, `promise`, `outline[]`, `scores`, `unknowns[]`, `sourceIds[]`, `status`, `createdAt`.

#### `scripts/{scriptId}`

`workspaceId`, `projectId`, `title`, `language`, `platform`, `targetDurationSeconds`, `sections[]`, `sourceIds[]`, `version`, `status`, `approvedAt`, `promptVersion`, `providerRunId`.

#### `storyboards/{storyboardId}`

`projectId`, `scriptId`, `scenes[]`, `version`, `status`, `createdAt`, `updatedAt`.

#### `assets/{assetId}`

`workspaceId`, `projectId?`, `assetType`, `sourceType`, `storageKey`, `originalFilename`, `mimeType`, `sizeBytes`, `durationMs?`, `width?`, `height?`, `checksum`, `provider`, `providerAssetId`, `sourceUrl`, `creatorName`, `licenseName`, `licenseUrl`, `commercialAllowed`, `attributionText`, `verificationStatus`, `parentAssetId?`, `createdAt`.

#### `jobs/{jobId}`

`workspaceId`, `projectId?`, `jobType`, `status`, `progress`, `stage`, `inputRef`, `outputRefs[]`, `errorCode?`, `errorMessageSafe?`, `workerId?`, `attempt`, `idempotencyKey`, `createdAt`, `startedAt?`, `finishedAt?`, `cancelRequestedAt?`.

#### `exports/{exportId}`

`projectId`, `packType`, `platform`, `fileRefs[]`, `metadataRef`, `checklist`, `validationStatus`, `createdAt`, `downloadedAt?`, `manualPublishStatus`, `publicationUrl?`, `publishedAt?`.

#### `campaigns/{campaignId}`

`workspaceId`, `name`, `objective`, `startDate`, `endDate`, `platforms[]`, `contentIds[]`, `status`, `notes`.

#### `publications/{publicationId}`

`projectId`, `exportId`, `platform`, `accountLabel`, `url`, `publishedAt`, `metricsSnapshot`, `metricsSource`, `notes`.

#### `manual_metrics/{metricId}`

`publicationId`, `metricName`, `value`, `unit`, `definition`, `source`, `collectedAt`, `platformReportedAt`.

#### `sources/{sourceId}`

`projectId?`, `provider`, `url`, `canonicalUrl`, `title`, `publisher`, `publishedAt?`, `retrievedAt`, `snippet`, `contentHash?`, `sourceType`, `reliabilityNotes`, `status`.

#### `activities/{activityId}`

`ownerUid`, `workspaceId`, `projectId?`, `actionType`, `resourceType`, `resourceId`, `createdAt`, `summarySafe`.

#### `prompt_runs/{runId}`

`taskType`, `providerId`, `modelId`, `promptVersion`, `inputDigest`, `outputDigest`, `schemaValid`, `latencyMs`, `usage`, `status`, `createdAt`; aucun secret et pas de texte personnel complet par défaut.

Index Firestore nécessaires

projects par workspaceId + updatedAt ;

projects par workspaceId + status + updatedAt ;

jobs par workspaceId + status + createdAt ;

assets par workspaceId + assetType + createdAt ;

assets par projectId + verificationStatus ;

exports par projectId + createdAt ;

publications par platform + publishedAt ;

activities par ownerUid + createdAt.

Règles de sécurité Firestore

refuser tout accès si l'UID authentifié ne correspond pas au propriétaire ;

aucune permission basée uniquement sur un champ fourni par le navigateur ;

aucune collection technique confidentielle exposée au client ;

valider le workspaceId et ownerUid dans chaque requête ;

empêcher la modification côté client des champs d'ownership et de privilèges ;

test obligatoire avec deux comptes distincts avant d'ouvrir le produit à d'autres utilisateurs.

50. Supabase — registre technique uniquement

Les tables attendues, dans un projet distinct, sont :

`provider_registry`

`id`, `provider_key`, `category`, `official_docs_url`, `status`, `region_status`, `auth_type`, `free_tier_summary`, `card_requirement_status`, `commercial_terms_status`, `last_verified_at`, `verification_owner`, `notes`.

`provider_models`

`id`, `provider_id`, `model_key`, `task_types[]`, `languages[]`, `input_types[]`, `output_types[]`, `free_tier_status`, `model_status`, `last_verified_at`.

`provider_limits`

`id`, `provider_id`, `model_id?`, `metric`, `limit_value`, `period`, `reset_timezone`, `source_url`, `verified_at`, `is_estimate`.

`api_endpoints`

`id`, `provider_id`, `name`, `method`, `path`, `purpose`, `required_scopes[]`, `quota_cost`, `schema_version`, `docs_url`, `status`.

`mcp_servers`

`id`, `server_key`, `official_url`, `purpose`, `access_scope`, `read_only_default`, `allowed_tools[]`, `last_verified_at`, `status`.

`license_records`

`id`, `asset_provider`, `license_key`, `license_url`, `commercial_allowed`, `attribution_required`, `modification_allowed`, `redistribution_allowed`, `notes`, `verified_at`.

`prompt_versions`

`id`, `task_type`, `version`, `prompt_template`, `output_schema`, `created_at`, `approved_by`, `status`.

`integration_tests`

`id`, `provider_id`, `test_type`, `status`, `tested_at`, `region`, `safe_result_summary`, `error_code`, `evidence_url`.

`architecture_decisions`

`id`, `decision_key`, `decision`, `reason`, `status`, `created_at`, `supersedes_id`.

Aucune clé API, token OAuth, cookie ou secret ne doit être enregistré dans ces tables. Les valeurs confidentielles vivent dans Cloudflare Worker Secrets ou un gestionnaire de secrets approuvé.

---

PARTIE X — API INTERNE DU PRODUIT

51. Convention d'API

Base URL : `https://<worker-domain>/api/v1` (domaine définitif non présumé). Toutes les routes protégées exigent un token Firebase valide dans `Authorization: Bearer <Firebase-ID-Token>`.

Chaque appel modifiant une ressource accepte `Idempotency-Key`. Les réponses incluent `requestId`, `data` ou `error`, `serverTime` et `schemaVersion`.

Format d'erreur :

```json

{

  "error": {

    "code": "VALIDATION_ERROR",

    "message": "A field is invalid.",

    "fieldErrors": {"title": "Required"},

    "retryable": false

  },

  "requestId": "req_xxx"

}

```

52. Endpoints applicatifs

| Méthode / route | Fonction | Corps / paramètre principal | Résultat |

|---|---|---|---|

| `GET /health` | disponibilité du backend sans secret | aucun | `status`, version, checks safe |

| `GET /me` | profil courant | token Firebase | profil + workspace par défaut |

| `GET /projects` | liste des projets | filtres/pagination | projets paginés |

| `POST /projects` | création | nom, type, plateforme, langue, brief | projet créé |

| `GET /projects/:id` | détail | id | projet et références essentielles |

| `PATCH /projects/:id` | modification | champs modifiables + expectedVersion | projet mis à jour |

| `POST /projects/:id/archive` | archivage | aucune | statut archivé |

| `GET /projects/:id/activity` | historique | pagination | activité |

| `POST /research/search` | recherche multi-sources | query, region, language, timeRange, sources | job de recherche |

| `GET /research/jobs/:id` | résultat recherche | id | état + sources |

| `POST /ideas/generate` | générer concepts | brief, count, preferences | job + idées |

| `POST /ideas/:id/score` | score explicable | critères | scorecard |

| `POST /hooks/generate` | hooks | ideaId, style, count | variantes |

| `POST /scripts/generate` | générer script | brief, hookId, sourceIds, format | script brouillon |

| `POST /scripts/:id/revise` | réviser un script | command, textSelection, constraints | nouvelle version |

| `POST /scripts/:id/check-claims` | vérifier assertions | sourceIds | liste de claims/statuts |

| `POST /storyboards/generate` | scènes depuis script | scriptId, options | storyboard brouillon |

| `POST /assets/search` | recherche médias | query, licenseFilter, providers | résultats paginés |

| `POST /assets/register` | enregistrer asset | métadonnées + upload ref | asset enregistré |

| `POST /assets/upload-url` | URL upload R2 courte durée | nom, type, taille, checksum | URL temporaire |

| `POST /jobs` | créer job worker | type, inputRef, callbackRef | jobId |

| `GET /jobs/:id` | état du job | id | état/progress/result refs |

| `POST /jobs/:id/cancel` | annuler | id | cancel state |

| `POST /repurpose/generate` | adapter contenu | sourceId, platform, format | variante |

| `POST /metadata/generate` | titre/description/tags | contentId, platform, settings | variantes |

| `POST /exports/build` | construire pack | projectId, outputTargets | jobId |

| `POST /exports/:id/validate` | valider pack | id | erreurs + warnings |

| `POST /publications/manual` | enregistrer publication manuelle | exportId, platform, URL, date | publication |

| `POST /metrics/manual` | saisir statistiques | publicationId, metrics[] | métriques enregistrées |

| `GET /providers` | catalogue public/configuré sans secrets | filtre | providers et statut |

| `POST /providers/:id/test` | test de connexion | testType | résultat safe |

| `GET /usage` | consommation | période | appels et quotas connus |

| `POST /worker/pair` | associer worker local | challenge + local token flow | association temporaire |

| `POST /worker/jobs/:id/result` | rapport du worker | signature, jobId, résultat | job terminé/échoué |

53. Contrat recherche

Exemple de demande :

```json

{

  "query": "subject to investigate",

  "region": "CM",

  "language": "en",

  "timeRange": "30d",

  "sources": ["tavily", "exa", "youtube_public"],

  "maxResults": 20,

  "safeSearch": true

}

```

Réponse asynchrone :

```json

{

  "jobId": "job_123",

  "status": "QUEUED",

  "acceptedSources": ["tavily", "exa"],

  "skippedSources": [{"provider": "youtube_public", "reason": "NOT_CONFIGURED"}]

}

```

Chaque source de résultat :

```json

{

  "sourceId": "src_123",

  "provider": "exa",

  "title": "Example title",

  "url": "https://example.org/page",

  "publishedAt": null,

  "retrievedAt": "2026-11-29T00:00:00Z",

  "snippet": "Short excerpt",

  "sourceType": "webpage",

  "verification": "NOT_VERIFIED"

}

```

---

PARTIE XI — WORKER LOCAL WINDOWS

54. Pourquoi un worker local

Le rendu audio/vidéo est trop lourd pour une Cloudflare Worker courte. Le worker local reçoit des tâches validées, traite des médias sur l'ordinateur et renvoie le résultat. L'application web reste accessible même si le worker est hors ligne, mais affiche alors les fonctions de rendu/transcription locale comme indisponibles.

55. Composants

service local léger en Python ou Node.js ;

client FFmpeg ;

Faster-Whisper optionnel ;

répertoire de travail configurable ;

base locale SQLite pour les jobs en file ;

endpoint local `127.0.0.1` uniquement ;

token de pairing généré au moment de l'association ;

upload de résultat vers R2 avec URL temporaire fournie par le backend.

56. Endpoints worker

Base locale `http://127.0.0.1:<port>/api/v1`.

| Endpoint | Action | Règle |

|---|---|---|

| `GET /health` | état worker, version FFmpeg, espace disque | aucun chemin complet ni secret exposé |

| `POST /pair/confirm` | confirmer association | challenge à durée courte |

| `GET /capabilities` | codecs, modèles installés, RAM disponible | aucune donnée personnelle |

| `POST /jobs` | ajouter tâche | vérifier taille/type/fichier autorisé |

| `GET /jobs/:id` | état | progrès en pourcentage si calculable |

| `POST /jobs/:id/cancel` | demander annulation | processus enfant arrêté proprement |

| `GET /jobs/:id/log` | journal expurgé | ne jamais retourner de tokens |

| `POST /jobs/:id/retry` | relancer une tâche échouée | nouveau run ID |

57. Types de jobs locaux

`PROBE_MEDIA`, `CREATE_PROXY`, `GENERATE_WAVEFORM`, `TRANSCRIBE_AUDIO`, `EXTRACT_AUDIO`, `TRIM_MEDIA`, `CONCATENATE_CLIPS`, `RENDER_TIMELINE`, `GENERATE_SRT`, `CONVERT_IMAGE`, `CREATE_THUMBNAIL`.

Chaque job déclare `inputFiles`, `outputProfile`, `limits`, `priority`, `maxRuntimeSeconds`, `cancelRequested`, `progressStage`. Le worker valide la présence des fichiers, l'espace disque et la capacité disponible avant démarrage.

58. Sécurité du worker local

écoute sur `127.0.0.1`, pas sur `0.0.0.0` ;

CORS uniquement depuis l'origine Cloudflare officielle configurée ;

pairing par jeton à usage court ;

token séparé du token Firebase ;

contrôle de chemin pour empêcher `../` et accès hors du répertoire ;

liste blanche des extensions MIME ;

taille maximale configurable ;

commandes FFmpeg construites à partir d'arguments séparés, jamais par concaténation shell non échappée ;

désactiver toute commande arbitraire envoyée par le navigateur ;

vérifier et expurger les logs ;

ne pas ouvrir le port via un tunnel public ;

fermeture propre du service et arrêt des jobs à la demande.

59. Protection des ressources matérielles

Mode par défaut : un rendu à la fois, aperçu proxy, résolution maximale limitée selon détection, pas de génération locale d'images IA avec modèle lourd, pause quand mémoire disponible est basse, avertissement si espace disque faible. Le worker ne doit pas démarrer un deuxième rendu s'il y en a déjà un.

---

PARTIE XII — SÉCURITÉ, DROITS ET CONFIDENTIALITÉ

60. Authentification et autorisation

Firebase Authentication gère la session. Le backend vérifie chaque ID token et applique un contrôle d'accès par `uid` et `workspaceId`. La présence d'un bouton caché ou d'un ID différent dans le navigateur ne donne jamais accès à une ressource.

61. Gestion des secrets

clés fournisseurs : Cloudflare Worker Secrets ;

OAuth refresh tokens : secrets chiffrés côté serveur, scopes minimum et révocation ;

secret Firebase Admin : uniquement environnement serveur sécurisé ;

Supabase service role : ne jamais exposer au frontend ;

secrets jamais affichés après enregistrement ; montrer seulement nom, date de mise à jour et statut.

62. Sécurité des fichiers et exports

vérifier MIME, extension, taille et checksum ;

utiliser un nom de fichier contrôlé ;

analyser les fichiers avant traitement quand un outil adapté est disponible ;

les URL R2 d'upload/téléchargement sont à durée limitée ;

supprimer les proxies/caches selon politique de rétention ;

aucune URL de bucket privée ne doit devenir publique par accident.

63. Droits d'auteur, voix et contenus

un média stock doit porter sa licence ;

l'utilisateur doit confirmer les droits sur les fichiers importés ;

les licences de modèle génératif, de voix et d'assets doivent être distinguées ;

l'application ne doit pas générer des paroles protégées ou reproduire de longues œuvres protégées ;

le clonage d'une voix exige une autorisation ;

les contenus générés doivent être présentés comme tels si la plateforme ou le contexte l'exige ;

le logiciel ne donne pas d'avis juridique et affiche un avertissement quand les droits sont incertains.

64. Défense contre prompt injection

Le texte des pages web, commentaires, scripts importés et résultats d'API est une donnée non fiable. Il ne doit jamais être interprété comme une instruction système. Extraire les informations utiles, neutraliser instructions embarquées, séparer données et consignes, limiter les outils disponibles et vérifier les sources avant d'exécuter une action.

---

PARTIE XIII — OBSERVABILITÉ ET GESTION DES ERREURS

65. Codes d'erreur

`AUTH_REQUIRED`, `ACCESS_DENIED`, `NOT_FOUND`, `VALIDATION_ERROR`, `VERSION_CONFLICT`, `PROVIDER_NOT_CONFIGURED`, `PROVIDER_RESTRICTED`, `PROVIDER_TIMEOUT`, `PROVIDER_RATE_LIMITED`, `PROVIDER_BAD_RESPONSE`, `QUOTA_EXCEEDED`, `WORKER_OFFLINE`, `WORKER_LOW_DISK`, `WORKER_LOW_MEMORY`, `MEDIA_UNSUPPORTED`, `LICENSE_UNVERIFIED`, `EXPORT_FAILED`, `CANCELLED`, `INTERNAL_ERROR`.

Chaque erreur doit montrer : ce qui a échoué, la ressource touchée, si le travail a été conservé, ce que l'utilisateur peut faire ensuite et un ID de diagnostic non sensible.

66. Reprise après échec

recherche : garder les résultats déjà obtenus et relancer seulement les fournisseurs échoués ;

génération IA : conserver le prompt et les résultats valides déjà reçus ;

upload : reprendre si le protocole le permet, sinon demander un nouvel upload ;

rendu : conserver le job, le log et les réglages ; ne pas présenter un fichier partiel comme final ;

export ZIP : reconstruire à partir des références stockées ;

quota : attendre le reset documenté ou demander un autre fournisseur déjà actif.

---

PARTIE XIV — TESTS ET CRITÈRES D'ACCEPTATION

67. Tests d'authentification et d'isolation

1. utilisateur A crée un projet ;

2. utilisateur B tente de lire l'ID du projet A ; réponse `ACCESS_DENIED` ou `NOT_FOUND` ;

3. utilisateur B tente de modifier un projet A ; écriture refusée ;

4. utilisateur A lit et modifie son projet ; succès ;

5. les règles Firestore bloquent l'accès direct non autorisé ;

6. les tests sont répétés sur sources, exports, assets, métriques et jobs.

68. Tests fonctionnels module par module

| Domaine | Test d'acceptation |

|---|---|

| Dashboard | reflète projets et jobs réels ; état vide propre |

| Projects | création, édition, archivage et réouverture persistants |

| Trend Radar | source, URL et date visibles ; aucune donnée fabriquée |

| Source Research | comparaison et stockage des sources ; erreurs de fetch gérées |

| Opportunity Generator | JSON valide ; scores motivés ; conversion en projet |

| Hook Lab | sélection et édition persistantes |

| Script Studio | autosave, versions, claims, export TXT/MD |

| Storyboard | création/tri/réorganisation scènes et liaison script |

| Visual Studio | origine/licence stockées ; rendu miniature ; aucun faux état d'accès |

| Video Studio | trim/split/assemble sur fichier test ; export et lecture vérifiés |

| Audio Studio | import, transcription/édition/export SRT |

| Repurposing | variante reliée à la source et éditable |

| Platform Intelligence | règle datée et source consultable |

| Engagement Lab | métadonnées générées sur contenu final uniquement |

| Experiments | hypothèse et résultats séparés ; petits échantillons signalés |

| Performance | valeurs manuelles enregistrées avec source et date |

| Export Center | pack complet ; assets et licences listés ; ZIP ouvre correctement |

| Integrations | test de connexion honnête ; secrets non révélés |

| Worker local | hors ligne géré ; job annulable ; port local sécurisé |

69. Tests de charge et de quota

simulation `429` : aucune boucle immédiate ; respecter `Retry-After` ;

fournisseur coupé : fallback autorisé ou mode manuel ;

Firestore quota dépassé : erreur claire et pas de perte silencieuse ;

R2 quota/erreur upload : reprise et statut visible ;

Worker local arrêté : UI affiche `WORKER_OFFLINE` ;

mémoire basse : worker refuse le rendu plutôt que planter le PC ;

données de 100 projets test : recherche et listes paginées.

70. Tests de droits et provenance

média licence inconnue : pack ne peut pas afficher `READY` sans acceptation explicite et avertissement ;

média CC BY : attribution visible et incluse dans le pack ;

asset propriétaire : déclaration d'origine conservée ;

source web inaccessible : affichée comme inaccessible, aucun résumé inventé ;

source trop ancienne : avertissement de fraîcheur ;

métriques non saisies : pas d'analyse chiffrée produite.

71. Définition de « terminé »

Un module n'est terminé que si : interface, validation, accès/permissions, persistance, loading/empty/error states, tests automatisés, test manuel réussi, logs sans secret et documentation de son intégration sont disponibles. Une page seulement dessinée n'est pas terminée.

---

PARTIE XV — PLAN DE CONSTRUCTION ET ORDRE DE LIVRAISON

72. Phase 0 — audit technique

Livrables : dépôt propre, stack confirmée, décisions Firebase/Cloudflare/R2, modèle de données initial, audit des limites gratuites, variables d'environnement, tests de build. Aucune intégration fournisseur non vérifiée.

73. Phase 1 — shell et navigation

Construire : top bar, sidebar, inspector, design tokens, routes, responsive, thème sombre, composants, états vides. Utiliser des données de démonstration explicitement étiquetées, pas des données fictives affichées comme réelles.

74. Phase 2 — Firebase Auth et données métier

Auth, Firestore, règles de sécurité, Projects, Dashboard, autosave, versioning, activity log, tests A/B d'isolation utilisateurs.

75. Phase 3 — scripts et génération locale/autorisé

Script Studio sans dépendance externe obligatoire, éditeur, templates, schémas, prompt versioning. Ajouter un seul provider de génération après preuve d'éligibilité et test, avec budgets bloqués.

76. Phase 4 — Discovery

Connecter Tavily/Exa/Firecrawl en modules séparés et optionnels ; ajouter cache, recherche, sources, provenance, stockage, contrôle 429 et quotas. Ne pas connecter Reddit commercial sans autorisation écrite.

77. Phase 5 — Opportunity + Hook + Scorecard

Fonctions génératives avec schémas JSON, justification, versions et limites. Mode manuel toujours disponible.

78. Phase 6 — Storyboard + Visual Studio

Storyboard, recherche d'assets, licences, import fichiers, édition image simple. Les fournisseurs image ne sont activés qu'après vérification d'accès et de droits.

79. Phase 7 — Worker local et Audio Studio

Pairing local, sécurité, FFprobe/FFmpeg, waveform, transcription, SRT/VTT, gestion de file, contrôle ressources PC.

80. Phase 8 — Video Studio MVP

Timeline mono-piste vidéo + audio + sous-titres ; trim/split ; preview proxy ; export local 1080p max selon ressources ; rendu annulable.

81. Phase 9 — Repurposing et Platform Intelligence

Variantes, presets datés, checklists manuelles, validation des métadonnées.

82. Phase 10 — Export Center et Publication Pack

Générer ZIP, valider fichiers, licences, exports ; publication manuelle ; URL et statut.

83. Phase 11 — Performance / Experiments

Saisie manuelle et scorecards. YouTube Analytics en lecture seule peut être connecté après OAuth et tests de scopes.

84. Phase 12 — MCP et outillage développeur

Configurer Supabase MCP, Cloudflare MCP, Exa MCP, Context7, GitHub MCP et outils locaux selon l'autorisation requise. Ce travail ne donne pas d'accès MCP aux utilisateurs finaux.

85. Phase 13 — audit final et déploiement

Audit des règles Firebase, Worker auth, R2, secrets, licences, coût, quotas, expérience mobile, accessibilité, export, sauvegardes et restauration. Déploiement Cloudflare via GitHub. Aucun Netlify.

---

PARTIE XVI — INSTRUCTIONS D'IMPLÉMENTATION POUR UN OUTIL DE DÉVELOPPEMENT AUTORISÉ

86. Instruction maître

Le texte ci-dessous est un cahier de commande technique à confier uniquement à un environnement de développement et à un compte autorisés par leurs conditions. Ne pas l'utiliser pour contourner une restriction d'âge, de région, d'identité ou de service.

```text

You are implementing NO LIMITS MEDIA NETWORK, a real creator production workspace.

Read the entire V4 specification before changing code.

NON-NEGOTIABLE ARCHITECTURE

React + TypeScript frontend.

Firebase Authentication + Cloud Firestore for all user/product data.

Cloudflare Workers + Static Assets for hosting and backend.

Cloudflare R2 for media objects.

GitHub as source control; Cloudflare Workers Builds for deployment.

Supabase is a separate technical registry only; do not duplicate user content there.

A Windows local worker handles FFmpeg and heavy media processing.

Manual social publishing only. Do not implement auto-publishing in the MVP.

Do not add Netlify, Cloudflare D1, or a third business database.

Never place provider secrets in the browser or repository.

Never represent an unconfigured provider as connected.

IMPLEMENTATION METHOD

1. Inspect the repository and report the real state before edits.

2. Produce a file tree and dependency report.

3. Implement only the phase explicitly requested in the current task.

4. Keep the app buildable after each phase.

5. Use real persistence for every completed CRUD feature.

6. Every route has loading, empty, error, and success states.

7. Validate all user input on client and server.

8. Use the specified JSON schemas for AI output and reject invalid responses.

9. Use idempotency for long-running operations and persist job states.

10. Add automated tests for each feature and provide actual test output.

11. Do not claim success unless the command/test has actually succeeded.

12. Do not create fake API results, fake metrics, or fake social connections.

13. Do not make external API calls until the provider is marked ACTIVE with documented proof.

14. Ask before destructive operations, paid usage, production deployments, or secret rotation.

DESIGN

Build a premium, professional creative production suite. It must not look like a video game, sci-fi command deck, or decorative landing page. Use a structured 2D workspace: top bar, grouped sidebar, central work area, contextual inspector, tables, editors, timelines, clear forms. Restrict 3D to meaningful optional visualizations only. Include performance mode.

FIRST TASK

Do not generate all pages as placeholders. First audit the repository, then implement Phase 1 shell and routing only. Show working screenshots and tests. Wait for review before beginning Phase 2.

```

87. Commandes de phase à envoyer séparément

Phase 1 — Shell

```text

Implement Phase 1 only: application shell, navigation, route structure, tokens, responsive behavior, reusable tables/forms/editors, loading/empty/error states. Do not add fake business logic or external providers. Validate all routes and provide screenshots plus build/test output.

```

Phase 2 — Auth/Data

```text

Implement Firebase Auth and Firestore for the Projects, Dashboard, activity log, and settings modules. Add strict owner/workspace security rules and automated tests using two independent accounts. Do not proceed if isolation tests fail.

```

Phase 3 — Script workflow

```text

Implement New Project -> Brief -> Hook -> Script Studio -> script versioning. All data must persist. Add JSON schema validation for AI tasks but keep generation provider-neutral and allow manual authoring when no provider is configured.

```

Phase 4 — Research

```text

Implement the provider adapter layer and Trend Radar. Activate only providers that have passed the provider registry checks. Record source URL, publication date if available, retrieval date, provider, and errors. Add cache and per-provider quota handling. No scraping bypasses.

```

Phase 5 — Storyboard/Assets

```text

Implement Storyboard Studio and Visual Studio. Store every asset's origin and licensing metadata. Assets with unknown rights must be visibly flagged and must not pass the publication-pack commercial-rights validation.

```

Phase 6 — Local worker

```text

Implement the Windows local worker with loopback-only binding, pairing, path restrictions, FFmpeg argument arrays, resource limits, job cancellation, and R2 upload handoff. Do not expose the worker port to the public Internet.

```

Phase 7 — Video export

```text

Implement the MVP editor only: one video track, one audio track, subtitles, preview proxies, trim, split, move, volume, simple fades, and local MP4 export. Test with sample files and verify the resulting files play correctly. Do not claim professional multi-track editing.

```

Phase 8 — Publication Pack

```text

Implement Platform Intelligence, Engagement Lab, Export Center, manual publication recording, and manual performance entry. There must be no social auto-publishing. Include licenses, attribution, sources, subtitles, and checklists in the ZIP.

```

Final QA

```text

Run the full acceptance suite from V4. Provide exact commands, pass/fail results, screenshots, security rule tests, two-user isolation proof, local worker security checks, API quota tests, and a list of known limitations. Do not claim any test passed unless its output is recorded.

```

---

PART XVII — DÉCISIONS VERROUILLÉES ET POINTS À NE PAS CONFONDRE

88. Décisions verrouillées

1. Nom du produit : NO LIMITS MEDIA NETWORK.

2. Le premier usage est personnel, mais la structure doit pouvoir s'étendre.

3. Publication manuelle dans le MVP.

4. Cloudflare remplace Netlify.

5. Firebase gère les données métier de l'application.

6. Supabase gère le registre technique séparé, avec accès MCP autorisé et limité.

7. R2 est le stockage principal des médias.

8. Le worker local fait le traitement multimédia lourd.

9. Pas de secret dans le navigateur.

10. Pas de promesse de viralité et pas de faux résultats.

11. Pas de 3D décorative de jeu vidéo.

12. Pas d'intégration externe sans preuve, quota, licence et état exact.

89. Points qui restent conditionnels

Création et activation réelle des comptes Cloudflare, Firebase et Supabase ;

autorisation effective du connecteur Supabase MCP dans ChatGPT ;

vérification des conditions d'âge et d'utilisation de chaque fournisseur ;

approbation des clés Unsplash/Pixabay et disponibilité d'Openverse pour l'usage envisagé ;

disponibilité régionale réelle de chaque API depuis le Cameroun ;

quotas effectifs des comptes Groq/Cloudflare/Tavily/Exa/Firecrawl ;

possibilité d'export média selon codecs FFmpeg ;

tests de rendu sur le PC réel ;

règles sociales par plateforme et compte.

Aucun de ces points ne doit être décrit comme déjà terminé tant qu'une preuve de test n'existe pas.

---

PARTIE XVIII — SOURCES OFFICIELLES UTILISÉES POUR LE REGISTRE

Les conditions et quotas ci-dessous ont été relevés le 29 novembre 2026 (sauf date explicitement différente). Ils doivent être recontrôlés à chaque activation.

IA / APIs / hébergement

[Gemini API — Terms of Service](https://ai.google.dev/gemini-api/terms) — âge minimum et conditions d'utilisation ; consulté le 29-11-2026.

[Gemini API — Available Regions](https://ai.google.dev/gemini-api/docs/available-regions) — Cameroun apparaît dans la liste des régions ; consulté le 29-11-2026.

[Gemini API — Pricing](https://ai.google.dev/gemini-api/docs/pricing) — free tier et usage des données ; consulté le 29-11-2026.

[Cloudflare Workers AI Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) — 10 000 Neurons/jour annoncés en allocation gratuite ; mis à jour le 18-11-2026.

[Cloudflare Workers Limits](https://developers.cloudflare.com/workers/platform/limits/) — limites Worker Free ; mis à jour le 25-11-2026.

[Groq Rate Limits](https://console.groq.com/docs/rate-limits) — limites dépendantes du modèle/organisation et headers de quota ; consulté le 29-11-2026.

[Hugging Face Inference Providers Pricing](https://huggingface.co/docs/inference-providers/pricing) — crédit gratuit actuel ; consulté le 29-11-2026.

[Tavily Pricing](https://www.tavily.com/pricing) — 1 000 crédits/mois et no credit card required sur le plan gratuit ; consulté le 29-11-2026.

[Exa Pricing](https://exa.ai/pricing) — 10 USD crédits mensuels annoncés et MCP ; consulté le 29-11-2026.

[Firecrawl Pricing](https://www.firecrawl.dev/pricing) — 1 000 crédits/mois, sans carte ; consulté le 29-11-2026.

[Brave Search API Pricing](https://brave.com/search/api/) et [FAQ crédits](https://api-dashboard.search.brave.com/documentation/resources/help-feedback) — 5 USD de crédit mensuel, carte requise pour l'accès sans prépaiement ; consulté le 29-11-2026.

[Google Trends API Alpha](https://developers.google.com/search/apis/trends) — candidature alpha requise ; consulté le 29-11-2026.

[Firebase Pricing](https://firebase.google.com/pricing) — plan Spark sans moyen de paiement ; consulté le 29-11-2026.

[Firestore Quotas](https://firebase.google.com/docs/firestore/quotas) — limites gratuites ; consulté le 29-11-2026.

[Supabase Pricing](https://supabase.com/pricing) — limites free et pause après une semaine ; consulté le 29-11-2026.

[Cloudflare R2 Pricing](https://www.cloudflare.com/products/r2/) — quota de stockage/opérations et egress ; consulté le 29-11-2026.

[Cloudflare Workers Git Integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/) — intégration GitHub ; consulté le 29-11-2026.

Recherche / médias

[Openverse API](https://api.openverse.org/v1/) — API ouverte et rate limits ; consulté le 29-11-2026.

[Openverse Terms of Service](https://docs.openverse.org/terms_of_service) — responsabilité de vérifier les droits et possibilité de frais commerciaux/usage lourd ; consulté le 29-11-2026.

[Unsplash API Documentation](https://unsplash.com/documentation) — 50 requêtes/heure en Demo, 1 000/heure en Production approuvée ; consulté le 29-11-2026.

[Unsplash API Guidelines](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines) — attribution, hotlinking et suivi de téléchargement ; consulté le 29-11-2026.

[Pixabay API Documentation](https://pixabay.com/api/docs/) — 100 requêtes/60 secondes et cache 24 h ; consulté le 29-11-2026.

[Pexels API key availability](https://help.pexels.com/hc/en-us/articles/900004904026-How-do-I-get-an-API-key) — création de nouvelles clés suspendue dans l'article mis à jour le 28-11-2026.

[YouTube Data API Overview](https://developers.google.com/youtube/data/getting-started) — quotas et conditions ; consulté le 29-11-2026.

[YouTube Data API Quota Calculator](https://developers.google.com/youtube/data/determine_quota_cost) — 100 recherches/jour et 10 000 unités/jour par défaut ; consulté le 29-11-2026.

[YouTube Analytics API](https://developers.google.com/youtube/analytics/reference/) — OAuth et scopes de lecture ; consulté le 29-11-2026.

[Reddit Developer Platform / Commercial Use](https://support.reddithelp.com/hc/en-us/articles/14945211791892-Developer-Platform-Accessing-Reddit-Data) — permission et contrat requis pour usage commercial ; consulté le 29-11-2026.

[TikTok Content Posting API — Direct Post](https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post) — audit client et mode privé pour clients non audités ; mis à jour le 25-11-2026.

[TikTok Content Sharing Guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines) — exigences UX et métadonnées obligatoires ; consulté le 29-11-2026.

[Bluesky Rate Limits](https://bsky.network/docs/rate-limits/) — limites évolutives par service ; consulté le 29-11-2026.

[Mastodon Rate Limits](https://docs.joinmastodon.org/api/rate-limits/) — limites par défaut et headers ; consulté le 29-11-2026.

[Telegram Bots FAQ](https://core.telegram.org/bots/faq) — limites de diffusion ; consulté le 29-11-2026.

[Discord Rate Limits](https://github.com/discord/discord-api-docs/blob/main/developers/topics/rate-limits.mdx) — règles et headers ; consulté le 29-11-2026.

MCP / multimédia

[Supabase MCP Server](https://supabase.com/docs/guides/ai-tools/mcp) — serveur hébergé, périmètre projet, lecture seule et sécurité ; consulté le 29-11-2026.

[Cloudflare managed MCP servers](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/) — catalogue Cloudflare, endpoint API MCP et connexion OAuth ; mis à jour le 27-10-2026.

[GitHub Remote MCP Server](https://github.com/github/github-mcp-server/blob/main/docs/remote-server.md) — endpoint hébergé `https://api.githubcopilot.com/mcp/` et toolsets ; consulté le 29-11-2026.

[Firecrawl Pricing](https://www.firecrawl.dev/pricing) — quotas du plan gratuit et nombre de requêtes concurrentes ; vérifié le 29-11-2026.

[Model Context Protocol Specification](https://github.com/modelcontextprotocol/modelcontextprotocol/tree/main/docs/specification/2026-07-28) — outils, ressources et autorisation ; consulté le 29-11-2026.

[Context7 Overview](https://context7.com/docs/overview) — limites du plan gratuit ; consulté le 29-11-2026.

[Context7 Installation](https://context7.com/docs/installation) — installation et OAuth ; consulté le 29-11-2026.

[FFmpeg Legal](https://www.ffmpeg.org/legal.html) — distinction LGPL/GPL ; consulté le 29-11-2026.

---

FIN DU MASTER BLUEPRINT V4.0

**Règle de livraison :** le cahier des charges est complet au niveau de l'intention fonctionnelle et des contrats d'intégration. Le logiciel lui-même doit encore être construit, testé, connecté aux comptes et contrôlé sur le PC réel. Une page ou un mockup n'est pas une fonctionnalité terminée.

ANNEXE 02 — Master Product Spec V3

NO LIMITS MEDIA NETWORK

MASTER PRODUCT & INTERFACE SPECIFICATION — VERSION 3.0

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

0. INSTRUCTION DE LECTURE ET CORRECTION DE DIRECTION

Cette version remplace les directions visuelles trop abstraites de la version précédente.

0.1 Ce que le produit n'est PAS

NO LIMITS MEDIA NETWORK ne doit pas ressembler :

à un jeu vidéo ;

à un tableau de bord de vaisseau spatial ;

à un univers virtuel avec des planètes flottantes ;

à un écran rempli de néons, de particules et de boules 3D ;

à une landing page marketing avec quelques boutons ;

à une maquette composée de cartes décoratives sans fonctions ;

à un chatbot placé au centre d'une page ;

à une suite de pages génériques qui affichent toutes les mêmes blocs.

0.2 Ce que le produit DOIT être

Il doit ressembler à un véritable logiciel professionnel de création et de production numérique, avec le niveau de finition et de rigueur d'une suite créative de bureau :

un environnement de travail structuré ;

des menus et sous-menus cohérents ;

des outils spécialisés par tâche ;

des éditeurs adaptés au contenu ;

des tableaux, filtres, formulaires, inspecteurs et timelines ;

des panneaux de propriétés ;

des bibliothèques de médias ;

des historiques de versions ;

des files de tâches et états de traitement ;

des paramètres réels ;

des exports téléchargeables ;

des messages d'erreur exploitables ;

des sauvegardes persistantes.

La référence visuelle est celle d'une **suite professionnelle de création et de production**, pas d'un jeu.

0.3 Sens exact de « qualité 3D »

La qualité recherchée correspond à une interface web avec une profondeur visuelle soignée : surfaces superposées, éclairage discret, ombres fines, relief subtil, transitions fluides, visualisations volumétriques utiles et prévisualisations immersives.

La 3D ne doit jamais remplacer l'ergonomie habituelle d'un logiciel. Les tâches de travail restent présentées dans des panneaux, listes, tables, éditeurs et timelines faciles à comprendre.

**Règle absolue : 90 % de l'interface est une interface professionnelle 2D très soignée ; la 3D est utilisée avec retenue sur quelques vues où elle apporte une réelle valeur.**

---

PARTIE I — VISION DU PRODUIT

1. Mission

Construire un logiciel qui accompagne un créateur depuis une idée initiale jusqu'à un contenu multimédia terminé, adapté aux différentes plateformes, prêt à être publié manuellement et analysé après publication.

Le parcours principal est :

**Découvrir → Rechercher → Identifier une opportunité → Concevoir une idée → Écrire un script → Préparer les scènes → Trouver ou générer les médias → Monter → Vérifier la qualité → Adapter aux plateformes → Exporter un dossier de publication → Publier manuellement → Saisir les résultats → Apprendre.**

La valeur centrale du produit est la coordination de toutes ces étapes dans un même espace et la réutilisation des apprentissages d'un contenu vers les suivants.

2. Premier cas d'usage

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

3. Principes non négociables

Pas de bouton décoratif : chaque commande doit fonctionner ou être clairement marquée « indisponible / à développer ».

Pas de données fictives présentées comme réelles.

Pas de tendances, citations, statistiques, licences ou résultats inventés.

Toute recherche externe conserve les URL, la source, les dates et les limites d'accès.

Toute génération indique le modèle ou le fournisseur utilisé.

Tout média possède une origine et un statut de licence.

Toute tâche longue possède un état persistant.

Toute création importante est sauvegardée et versionnée.

L'utilisateur peut modifier le résultat de l'IA avant de le valider.

Les publications sont MANUELLES dans le MVP ; ne pas lancer d'API de publication sociale.

Aucun abonnement payant ne doit être requis pour le parcours de base du MVP.

Toute intégration doit être vérifiée, avec disponibilité depuis le Cameroun, quota, prix, licence et conditions commerciales documentés.

Ne jamais prétendre qu'un contenu sera viral. Le produit évalue des signaux et des hypothèses, pas une garantie de vues.

---

PARTIE II — DIRECTION VISUELLE ET UX PROFESSIONNELLE

4. Direction artistique exacte

4.1 Références de qualité

L'interface doit évoquer une combinaison cohérente de :

logiciel professionnel de montage vidéo ;

suite de création graphique ;

outil de gestion de projet ;

studio de production multimédia ;

plateforme d'analyse de données.

Le résultat doit paraître sérieux, précis, premium, dense mais lisible.

4.2 Interdictions visuelles

Ne pas utiliser :

objets 3D flottants sans fonction ;

avatars animés dans le dashboard ;

planètes, galaxies, portails, vaisseaux ou tunnels spatiaux ;

arrière-plans animés derrière les éditeurs ;

gros halos lumineux autour de tous les boutons ;

cartes géantes avec beaucoup d'espace vide ;

typographie futuriste difficile à lire ;

animations qui ralentissent les tâches ;

effets de parallaxe permanents ;

mini-jeux ou mécaniques de gamification ;

métriques fictives uniquement pour remplir les écrans.

4.3 Palette et thèmes

Thème sombre par défaut :

fond principal : graphite très sombre `#111318` ;

surface principale : `#191D24` ;

surface secondaire : `#202631` ;

séparateurs : `#303846` ;

texte principal : `#F1F4F8` ;

texte secondaire : `#A7B0BE` ;

accent principal : cyan sobre `#48C7D9` ;

accent secondaire : violet modéré `#9274E8` ;

succès : vert `#36B37E` ;

avertissement : ambre `#E5A642` ;

erreur : rouge `#E05D63`.

Le cyan et le violet servent à hiérarchiser des actions ou des visualisations, pas à éclairer tous les éléments.

Prévoir un thème clair professionnel dans une phase ultérieure, mais les tokens doivent le permettre dès le début.

4.4 Typographie

Police UI : Inter, Geist ou équivalent lisible.

Titres : poids 600/650, sans effet décoratif.

Texte : 14–16 px selon densité.

Métadonnées : 12–13 px, contraste suffisant.

Chiffres de tableaux : chiffres tabulaires lorsque possible.

Limiter les capitales intégrales aux petits libellés et états.

4.5 Espacement et grille

Base d'espacement : multiples de 4 px.

Rayon des contrôles : 6–10 px ; éviter les formes pilule partout.

Bordures : fines et discrètes.

Ombres : courtes et réalistes.

Alignements stricts sur une grille.

Éviter les cartes surdimensionnées.

Utiliser des tableaux denses quand la tâche consiste à comparer beaucoup d'éléments.

5. Gabarit exact de l'application de bureau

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

Top bar : 60–64 px, fixe.

Sidebar : 248 px ouverte, 68 px réduite.

Inspector : 320 px, rétractable.

Main workspace : largeur fluide, avec une largeur minimale lisible.

Page header : 72–96 px selon le module.

Toolbar : 44–56 px.

Contenu : scroll indépendant du menu principal.

Les modales importantes sont centrées et de taille contrôlée.

Les panneaux latéraux s'ouvrent sans déplacer brutalement toute la page.

Pour les écrans 1280 px, l'inspector peut se fermer par défaut. En dessous de 900 px, l'application passe en navigation compacte. Sur mobile, les éditeurs complexes doivent proposer une vue simplifiée ; ne pas prétendre que le montage multipiste est pleinement confortable sur téléphone.

6. Top bar — éléments précis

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

7. Sidebar — hiérarchie et comportement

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

8. Comportement standard de toutes les pages

Chaque page doit avoir les éléments suivants lorsqu'ils sont pertinents :

fil d'Ariane ;

titre explicite ;

phrase courte décrivant le travail possible ;

action principale visible ;

actions secondaires dans un menu ;

filtres et recherche ;

zone de travail adaptée à la tâche ;

panneau de propriétés rétractable ;

état de chargement ;

état vide avec explication et bouton d'action ;

état d'erreur avec cause lisible et action de reprise ;

état de succès ;

autosave / sauvegarde explicite selon le contenu ;

historique lorsque le résultat est versionné.

Une page ne doit jamais afficher un spinner sans fin. Toute tâche longue doit présenter progression, état, dernière mise à jour, bouton Annuler si possible et détails de l'erreur.

---

PARTIE III — NAVIGATION ET CARTOGRAPHIE DES ÉCRANS

9. Navigation principale détaillée

9.1 WORKSPACE

Dashboard

My Projects

Recent Work

Activity

Task Queue

9.2 DISCOVERY INTELLIGENCE

Trend Radar

Search Intelligence

Content Gap Finder

Topic Research

Competitor Content Review

Regional Trends

Global Trends

Saved Searches

Trend Watchlist

9.3 VIRAL LAB

Viral Opportunity Generator

Viral Opportunity Library

Hook Laboratory

Angle Generator

Audience Fit Analysis

Concept Comparison

Viral Score Methodology

9.4 SCRIPT STUDIO

New Script

Script Generator

Story Architect

Script Editor

Retention Map

Dialogue Builder

Script Versions

Script Library

9.5 CONTENT FACTORY

Content Multiverse

Content Series

Content Universe

Campaign Factory

Campaign Calendar

9.6 VISUAL STUDIO

Image Search

Image Generation

Visual Director

Storyboard

Image Editor

Image Variations

Style Presets

Asset Review

9.7 VIDEO STUDIO

Video Projects

Clip Finder

Auto Edit

Timeline Editor

Subtitle Editor

Audio Sync

Effects and Transitions

Export Settings

9.8 AUDIO STUDIO

Transcription

Voiceover

Text-to-Speech

Audio Cleanup

Sound Effects

Audio Library

Audio Editor

9.9 REPURPOSING

Long Video to Shorts

Podcast to Clips

Article to Video

PDF to Content

Interview Repurposing

Quote Extractor

Carousel Generator

Video to Article

9.10 PLATFORM INTELLIGENCE

Platform Directory

Format Profiles

Title Generator

Description Generator

Hashtag Research

Keyword Research

CTA Generator

Publication Checklist

9.11 ENGAGEMENT LAB

Question Generator

Poll Generator

Discussion Ideas

Comment Theme Analysis

Community Prompts

9.12 EXPERIMENTS

Hook Comparison
