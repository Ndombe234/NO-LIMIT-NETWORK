
**OCR :** Tesseract, PaddleOCR, EasyOCR, Google Cloud Vision, Azure AI Vision, AWS Textract, Gemini multimodal.

**Vision et compréhension :** Gemini, modèles vision OpenAI, Qwen-VL et autres modèles déployés via fournisseurs, Florence, YOLO et OpenCV pour tâches spécialisées.

Les noms listés ici ne garantissent pas une API hébergée gratuite. Pour chaque outil, enregistrer : API officielle ou bibliothèque locale, licence, quotas, données conservées, régions et coût.

6. Audio : voix, narration, musique, effets et traitement

| Besoin | Fournisseurs / outils à évaluer | Rôle |

|---|---|---|

| Text-to-speech | ElevenLabs, Google Cloud TTS, Gemini TTS, OpenAI Audio, Azure Speech, Amazon Polly, Cartesia, PlayHT, Resemble AI, Deepgram Aura, Piper, Kokoro | Voix off, narration, personnages et voix de marque |

| Speech-to-text | Whisper / faster-whisper, Deepgram, AssemblyAI, Google Speech-to-Text, Azure Speech, AWS Transcribe, Gladia | Transcription, sous-titres, chapitrage et recherche dans les vidéos |

| Musique générative | Eleven Music, Stable Audio, MusicGen/AudioCraft, services musicaux propriétaires accessibles via API autorisée | Musique originale et instrumentaux ; droits commerciaux à vérifier piste par piste |

| Effets sonores | ElevenLabs SFX, modèles audio sur fal/Replicate, bibliothèques audio sous licence | Ambiances, bruitages et sons synchronisés |

| Traitement audio | FFmpeg, Audacity, librosa, SoX, RNNoise, Demucs, UVR selon licence | Nettoyage, réduction de bruit, séparation de pistes, normalisation et mixage |

| Analyse audio | Essentia, librosa, Whisper, pyannote.audio selon licence et conditions | BPM, tonalité, diarisation, détection de silences et structure |

**Ne pas intégrer de wrapper non officiel autour d'un site musical comme s'il s'agissait d'une API autorisée.** Vérifier la documentation officielle, les droits de génération et les règles d'utilisation commerciale.

7. MCP : serveurs et outils agentiques à étudier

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

Autres catégories de MCP à rechercher dans un catalogue vivant

MCP des fournisseurs d'images, vidéo, voix, musique et upscaling.

MCP d'éditeurs, de banques médias, de DAM et de stockage.

MCP de recherche web, extraction web, navigateur et vérification des sources.

MCP de transcription, sous-titrage, traduction et analyse vidéo.

MCP de workflow/orchestration (n8n, Make, Pipedream et équivalents, selon support MCP officiel).

MCP de développement, test, observabilité, logs, stockage et déploiement.

**Politique de validation :** n'ajouter un MCP que si le dépôt ou la documentation du mainteneur est identifiable, si la méthode d'authentification est claire, si les outils et permissions sont inspectés, et si un test isolé est réussi. Les répertoires communautaires sont des pistes, pas des preuves d'officialité.

8. Routage intelligent : comment le logiciel choisit le moteur

Pour chaque demande, l'utilisateur choisit un profil :

**Gratuit/local d'abord** : outils locaux et allocations gratuites vérifiées, sans promettre un volume illimité.

**Qualité maximale** : compare les moteurs disponibles selon coût, qualité, durée, résolution et licences.

**Rapide** : modèles rapides et formats légers.

**Cohérence personnage/marque** : référence d'identité visuelle, images de référence et modèles qui supportent les références.

**Édition d'un média existant** : privilégie image-to-image ou video-to-video plutôt que de régénérer à l'aveugle.

Avant chaque génération, l'application affiche : fournisseur, modèle/version, résolution, durée, estimation de crédits/coût, quota restant si l'API l'expose, licence/conditions connues et risque d'échec. L'utilisateur confirme si l'opération peut coûter des crédits.

Mécanisme de secours (fallback)

1. Vérifier la santé de l'API et les limites.

2. Si indisponible, proposer un autre fournisseur de la même catégorie.

3. Comparer les différences de qualité, durée, ratio et droits.

4. Ne jamais envoyer automatiquement une requête payante à un autre fournisseur sans consentement budgétaire.

5. Enregistrer fournisseur, version, paramètres, coût réel, temps, statut et identifiant de tâche.

9. Architecture recommandée pour intégrer beaucoup de fournisseurs

`Provider Registry` : fournisseurs, API, MCP, modèles, pays/régions, plans, quotas, licence, état de vérification, dernière date de contrôle.

`Capability Registry` : `text_to_image`, `image_edit`, `inpaint`, `upscale`, `text_to_video`, `image_to_video`, `video_edit`, `text_to_speech`, `speech_to_text`, `music`, `sfx`, `render_timeline`, `transcode`, `ocr`, etc.

`Adapter` par fournisseur : authentification, validation, conversion de schéma, polling, webhook, gestion d'erreur et téléchargement de résultat.

`Job Queue` : tâches asynchrones, reprise, limites de concurrence, annulation et idempotence.

`Cost & Quota Guard` : estimation avant appel, budget quotidien/mensuel, seuils et arrêt automatique.

`Media Asset Store` : stockage durable dans Cloudflare R2 et copie locale ; ne pas conserver seulement des URLs temporaires.

`Render Engine` : timeline interne indépendante du fournisseur ; FFmpeg en premier, Remotion pour animations spécifiques.

`Rights Ledger` : provenance, modèle, licence, termes d'utilisation, musique/stock, consentement et restrictions commerciales.

`Audit Log` : qui a demandé quoi, modèle utilisé, paramètres, sortie, coûts, erreurs et approbation.

10. Schéma de données minimum

`providers`

`id`, `name`, `category`, `official_docs_url`, `api_base_url`, `auth_type`, `region_support`, `cameroon_status`, `card_required_status`, `free_tier_status`, `commercial_use_status`, `verification_status`, `last_verified_at`.

`models`

`id`, `provider_id`, `model_id_external`, `capabilities[]`, `input_schema`, `output_schema`, `supported_ratios[]`, `resolutions[]`, `duration_limits`, `pricing_reference`, `license_reference`, `is_active`, `last_verified_at`.

`mcp_servers`

`id`, `name`, `maintainer`, `officiality`, `transport`, `endpoint_or_package`, `auth_type`, `tools_reviewed`, `permissions`, `security_status`, `last_verified_at`.

`media_jobs`

`id`, `user_id`, `project_id`, `job_type`, `provider_id`, `model_id`, `input_asset_ids[]`, `parameters_json`, `estimated_cost`, `actual_cost`, `status`, `external_job_id`, `output_asset_ids[]`, `error_code`, `created_at`, `completed_at`.

`assets`

`id`, `storage_key`, `media_type`, `mime_type`, `width`, `height`, `duration`, `size_bytes`, `checksum`, `source_job_id`, `license_status`, `created_at`.

`render_projects`

`id`, `project_id`, `timeline_json`, `profile`, `render_engine`, `output_spec`, `status`, `output_asset_id`, `validation_report`.

11. Sécurité et conditions indispensables

Toutes les clés API restent dans les secrets serveur Cloudflare, jamais dans React, le navigateur, Firestore public ou Git.

Les tâches locales ne doivent pas exécuter des commandes arbitraires issues d'un prompt. FFmpeg doit recevoir des arguments validés et des chemins autorisés.

Limiter taille/durée/type des fichiers, mémoire, CPU, durée des jobs et concurrence.

Scanner les fichiers entrants, vérifier MIME réel et éviter les chemins arbitraires.

Vérifier droits commerciaux, droits musicaux, droits des images de référence, consentement des personnes représentées et conditions des fournisseurs.

Prévoir une modération des prompts et médias, des journaux d'audit et une validation humaine avant export/publication.

Les MCP locaux et distants doivent avoir des permissions minimales. Ne pas donner un accès shell complet ou l'accès global au disque à un agent de production.

12. Ce qui doit être intégré en premier

Niveau A — socle gratuit/local et robuste

1. FFmpeg (montage, conversions, sous-titres, export).

2. Remotion ou Motion Canvas (titres, motion design et templates) si nécessaire.

3. faster-whisper (transcription locale) et Tesseract (OCR) selon besoins.

4. ComfyUI seulement si le PC peut supporter les modèles choisis ; sinon utiliser un endpoint cloud à la demande.

5. Cloudflare Workers AI pour les modèles réellement présents dans le catalogue et dans les quotas.

6. Openverse/Wikimedia Commons pour rechercher des médias sous licence, avec vérification des licences de chaque fichier.

Niveau B — connecteurs cloud multimodèles

fal.ai, Replicate, Runware : intégrer d'abord un routeur, pas dix intégrations redondantes.

Gemini/Imagen, OpenAI Images, FLUX/BFL, Stability, Runway : intégrer les fournisseurs directs dont les comptes et conditions sont validés.

Veo, Kling, MiniMax, Luma, Wan, Seedance, Grok : exposer seulement les modèles réellement accessibles via une API documentée et autorisée.

Niveau C — montage cloud et services spécialisés

Shotstack / Creatomate / JSON2Video pour rendu hébergé si le coût est accepté.

Cloudinary / Mux pour transformations, stockage, livraison ou pipeline vidéo.

ElevenLabs / Google TTS / Azure Speech et un moteur STT pour la voix et les sous-titres.

13. Sources de vérification consultées

Les pages ci-dessous sont des points de départ. Les tarifs, quotas et disponibilités doivent être recontrôlés juste avant l'activation :

Cloudflare Workers AI : https://developers.cloudflare.com/workers-ai/

fal image API : https://fal.ai/docs/model-api-reference/image-generation-api/overview

Runway model catalogue : https://dev.runway.com/models/catalog

Runway API models : https://docs.dev.runwayml.com/guides/models/

Leonardo API : https://leonardo.ai/api

Grok Imagine API : https://x.ai/news/grok-imagine-api

JSON2Video API : https://json2video.com/video-api/video-editing-api/

Catalogue communautaire image API (pistes, à confirmer auprès des éditeurs) : https://github.com/yir-ai/free-image-generation-apis

Répertoire MCP orienté création média (pistes, vérifier chaque mainteneur) : https://mcp.film/

Répertoire d'API/MCP image : https://eater2.github.io/ai_agents_api_library/c/image-generation/

Répertoire d'API/MCP vidéo : https://eater2.github.io/ai_agents_api_library/c/video-generation/

14. Décision finale pour NO LIMITS MEDIA NETWORK

Le logiciel ne doit pas dépendre d'un seul générateur. Il doit posséder une architecture multi-fournisseurs avec des adaptateurs, un registre actualisable et un moteur de montage indépendant. Les générations IA créent les éléments ; FFmpeg/Remotion assemblent les éléments ; les outils STT/TTS/musique apportent la couche audio ; les MCP pilotent certains services pour les agents.

**Le terme “aucune limite” doit devenir une ambition d'extensibilité, pas une promesse de génération illimitée :** ajouter autant de fournisseurs que nécessaire, mais contrôler chaque coût, quota, droit et disponibilité. Les services cloud gratuits ont toujours des limites ; les volumes très élevés exigent du matériel, du temps de calcul ou un budget.

ANNEXE 07 — Registre API/MCP daté du 29-11-2026

ANNEXE 08 — Référentiel ORAMA G01-G38

ORAMA CONNECT — Référentiel provisoire G01–G38

Version : 0.1

Statut : taxonomie de travail provisoire, non présentée comme la copie d'un ancien registre.

Règles de classement

Un outil peut appartenir à plusieurs domaines.

« Répertorié », « disponible », « suggéré », « installé » et « connecté/authentifié » sont des états distincts.

Une possibilité d'action doit être vérifiée dans les fonctions réellement exposées par l'application.

Les coûts, quotas, restrictions géographiques et moyens de retrait doivent être vérifiés séparément.

Aucune recette ni aucun revenu n'est garanti.

Domaines

G01 — Freelancing et prestations professionnelles

Services livrables à distance : assistance, conseil, exécution et missions.

G02 — Rédaction, édition et correction

Articles, pages web, scripts, relecture, réécriture et édition.

G03 — Traduction et localisation

Traduction FR/EN, adaptation culturelle, sous-titrage et localisation.

G04 — Recherche et veille concurrentielle

Études de marché, tendances, analyse d'offres et recherche documentaire.

G05 — Production vidéo longue

Vidéos YouTube, tutoriels, documentaires et démonstrations.

G06 — Production vidéo courte

Shorts, Reels, TikTok et déclinaisons verticales.

G07 — YouTube et chaîne vidéo

Stratégie éditoriale, SEO vidéo, packaging et analyse de chaîne.

G08 — TikTok et formats courts

Recherche de tendances, scripts et optimisation de formats TikTok.

G09 — Instagram

Reels, carrousels, visuels, calendrier éditorial et statistiques.

G10 — Facebook et communautés sociales

Pages, groupes, publications et animation de communauté.

G11 — Gestion et analyse des réseaux sociaux

Planification, reporting, comparaison et optimisation multi-réseaux.

G12 — Livres et ebooks

Conception, mise en page, publication et promotion de livres numériques.

G13 — Romans et fiction sérielle

Univers, intrigues, épisodes, nouvelles et séries originales.

G14 — Webtoons, BD et mangas originaux

Scénarios, storyboard, planches et production graphique originale.

G15 — Création musicale

Composition originale, paroles, arrangements et identité sonore.

G16 — Audio, voix et podcasts

Voix off, narration, podcasts, transcription et montage audio.

G17 — Jeux vidéo

Game design, prototypes, niveaux, narration et tests.

G18 — Applications mobiles

Conception, développement, tests et documentation mobile.

G19 — Applications web et SaaS

Produits web, prototypes, tableaux de bord et services logiciels.

G20 — Sites web et CMS

Sites vitrines, blogs, pages d'atterrissage et gestion de contenu.

G21 — Développement logiciel et DevOps

Code, dépôts, tests, CI/CD, débogage et maintenance.

G22 — No-code, low-code et prototypage

Automatisation visuelle, maquettes, workflows et prototypes.

G23 — Produits numériques

Guides, packs, ressources téléchargeables et outils numériques.

G24 — Templates et ressources prêtes à l'emploi

Modèles, présentations, documents, feuilles de calcul et kits.

G25 — Design graphique et illustration

Identité visuelle, illustrations, couvertures, miniatures et assets.

G26 — Marketing, publicité et marque

Positionnement, campagnes, messages, créations publicitaires et branding.

G27 — Éducation et contenus pédagogiques

Tutoriels, supports, exercices, cours et documentation éducative.

G28 — Affiliation et commerce de contenu

Comparatifs, recommandations transparentes et contenus affiliés.

G29 — E-commerce et produits physiques

Boutiques, catalogues, impression à la demande et opérations associées.

G30 — Prospection, vente et CRM

Recherche de prospects, qualification, suivi et gestion commerciale.

G31 — Automatisation et agents IA

Workflows, agents, intégrations et tâches répétitives.

G32 — SEO et acquisition organique

Mots-clés, référencement, recherche, contenu et visibilité.

G33 — Analytics et intelligence décisionnelle

Tableaux de bord, mesures, cohortes et interprétation des résultats.

G34 — Communautés et abonnements

Communautés, adhésions, fidélisation et offres récurrentes.

G35 — Distribution, licences et propriété intellectuelle

Diffusion, licences, droits, catalogues et gestion des créations.

G36 — Paiements, facturation et traçabilité

Factures, suivi des paiements, justificatifs et rapprochements.

G37 — Organisation, gestion de projet et documentation

Plans, tâches, procédures, bases de connaissances et suivi.

G38 — Support client et opérations numériques

FAQ, assistance, retours utilisateurs, qualité et opérations.

Première cartographie d'outils repérés dans le catalogue ChatGPT

| Outil | Domaines principaux | Capacités annoncées | État observé dans le catalogue |

|---|---|---|---|

| Notion | G37, G04, G23 | Recherche, création et mise à jour de pages et bases de travail | Installé ; authentification externe non vérifiée |

| Canva | G25, G26, G06, G09, G10, G24 | Création et édition de designs, déclinaisons sociales | Disponible ; non installé au moment de la recherche |

| Metricool | G11, G07, G08, G09, G10 | Statistiques, planification et gestion de publications | Disponible ; non installé |

| vidIQ | G07, G08, G04, G32 | Idées, analyse de chaînes, mots-clés et performances vidéo | Disponible ; non installé |

| GitHub | G17, G18, G19, G21 | Dépôts, issues, pull requests, CI et changements | Disponible ; non installé |

| Replit | G18, G19, G20, G21, G22 | Création et exécution d'applications | Disponible ; non installé |

| WordPress | G02, G12, G20, G32 | Création et publication de sites et contenus | Disponible ; non installé |

| Runway | G05, G06, G15, G25 | Génération et édition multimédia | Disponible ; non installé ; crédits/abonnement à vérifier |

| Descript | G05, G06, G16 | Montage, transcription et export média | Disponible ; non installé |

| Similarweb | G04, G26, G32, G33 | Analyse de trafic, audience et concurrence | Disponible ; non installé |

| HubSpot | G30, G37, G38 | CRM, gestion des contacts, entreprises et opportunités | Disponible ; non installé |

| Gmail | G30, G37, G38 | Recherche, lecture, brouillons et gestion d'emails | Disponible ; non installé |

| Google Drive | G02, G12, G20, G37 | Fichiers, documents, feuilles et présentations | Non disponible dans le catalogue de ce compte au moment de la recherche |

| Salesforce | G30, G33, G37 | CRM et données commerciales | Non disponible dans le catalogue de ce compte au moment de la recherche |

Connexions et limites

Le catalogue de ChatGPT ne prouve pas qu'un compte tiers est connecté. La connexion nécessite le parcours de configuration officiel, la sélection du compte, la lecture des autorisations et l'authentification par le fournisseur. La disponibilité varie selon le compte, le forfait, la région, l'interface et les restrictions du fournisseur.

Suivi à compléter

[ ] Vérifier l'état de connexion réel de Notion.

[ ] Ouvrir les fiches officielles des applications retenues depuis le répertoire ChatGPT.

[ ] Faire confirmer les connexions par l'interface après authentification.

[ ] Vérifier les coûts, quotas gratuits, conditions d'utilisation et éligibilité régionale.

[ ] Vérifier séparément les moyens de retrait réellement accessibles au Cameroun.

[ ] Compléter les 38 domaines avec les applications pertinentes, sans doublons artificiels.

ANNEXE 09 — Vision complète A-Z précédente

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

ANNEXE 10 — Conversations copiées - fichier 1

C:\Users\MADAME TITI>kilo models

kilo/~anthropic/claude-fable-latest

kilo/~anthropic/claude-haiku-latest

kilo/~anthropic/claude-opus-latest

kilo/~anthropic/claude-sonnet-latest

kilo/~deepseek/deepseek-flash-latest

kilo/~deepseek/deepseek-pro-latest

kilo/~deepseek/deepseek-v4-flash-latest

kilo/~google/gemini-flash-latest

kilo/~google/gemini-pro-latest

kilo/~moonshotai/kimi-latest

kilo/~openai/gpt-astra-latest

kilo/~openai/gpt-luna-latest

kilo/~openai/gpt-mini-latest

kilo/~openai/gpt-sol-latest

kilo/~openai/gpt-terra-latest

kilo/~unbiased/pareto-latest

kilo/~x-ai/grok-latest

kilo/~z-ai/glm-flash-latest

kilo/~z-ai/glm-latest

kilo/aion-labs/aion-2.0

kilo/aion-labs/aion-3.0

kilo/aion-labs/aion-3.0-mini

kilo/aion-labs/aion-3.5

kilo/aion-labs/aion-3.5-mini

kilo/amazon/nova-2-lite-v1

kilo/amazon/nova-lite-v1

kilo/amazon/nova-micro-v1

kilo/amazon/nova-premier-v1

kilo/amazon/nova-pro-v1

kilo/anthropic/claude-fable-5

kilo/anthropic/claude-fable-5.1

kilo/anthropic/claude-haiku-4.5

kilo/anthropic/claude-haiku-5.5

kilo/anthropic/claude-opus-4.1

kilo/anthropic/claude-opus-4.5

kilo/anthropic/claude-opus-4.6

kilo/anthropic/claude-opus-4.7

kilo/anthropic/claude-opus-4.8

kilo/anthropic/claude-opus-5

kilo/anthropic/claude-opus-5.5

kilo/anthropic/claude-sonnet-4.5

kilo/anthropic/claude-sonnet-4.6

kilo/anthropic/claude-sonnet-5

kilo/anthropic/claude-sonnet-5.5

kilo/bytedance-seed/seed-1.6

kilo/bytedance-seed/seed-1.6-flash

kilo/bytedance-seed/seed-2-1-turbo

kilo/bytedance-seed/seed-2.0-code

kilo/bytedance-seed/seed-2.0-lite

kilo/bytedance-seed/seed-2.0-mini

kilo/cohere/command-a-plus

kilo/cohere/command-r-08-2024

kilo/cohere/command-r-plus-08-2024

kilo/cohere/north-mini-code:free

kilo/deepseek/deepseek-chat

kilo/deepseek/deepseek-chat-v3-0324

kilo/deepseek/deepseek-chat-v3.1

kilo/deepseek/deepseek-r1-0528

kilo/deepseek/deepseek-v3.1-terminus

kilo/deepseek/deepseek-v3.2

kilo/deepseek/deepseek-v3.2-exp

kilo/deepseek/deepseek-v4-flash

kilo/deepseek/deepseek-v4-flash-0731

kilo/deepseek/deepseek-v4-flash-vision-exp

kilo/deepseek/deepseek-v4-pro

kilo/deepseek/deepseek-v4-pro-0813

kilo/deepseek/deepseek-v4.1-flash

kilo/deepseek/deepseek-v4.1-flash-1017

kilo/dots-studio/dots-3-note-preview:free

kilo/elorian/glimpse

kilo/fireworks/ember-1

kilo/google/gemini-2.5-flash

kilo/google/gemini-2.5-flash-lite

kilo/google/gemini-2.5-pro

kilo/google/gemini-2.5-pro-preview

kilo/google/gemini-3-flash-preview

kilo/google/gemini-3-pro-image

kilo/google/gemini-3.1-flash-lite

kilo/google/gemini-3.1-flash-lite-preview

kilo/google/gemini-3.1-pro-preview

kilo/google/gemini-3.1-pro-preview-customtools

kilo/google/gemini-3.5-flash

kilo/google/gemini-3.5-flash-lite

kilo/google/gemini-3.6-flash

kilo/google/gemini-3.7-flash

kilo/google/gemini-3.8-flash

kilo/google/gemini-4-argon

kilo/google/gemini-nano-banana-2.1

kilo/google/gemma-3-12b-it

kilo/google/gemma-3-27b-it

kilo/google/gemma-4-26b-a4b-it

kilo/google/gemma-4-31b-it

kilo/ibm-granite/granite-4.2-8b

kilo/inception/mercury-2

kilo/inception/mercury-2.5

kilo/inception/mercury-3

kilo/inclusionai/ling-3.0-flash

kilo/inclusionai/ling-3.0-flash-vl

kilo/inclusionai/ling-3.1-flash

kilo/kilo-auto/balanced

kilo/kilo-auto/efficient

kilo/kilo-auto/free

kilo/kilo-auto/frontier

kilo/kilo-auto/small

kilo/liquid/lfm-2.5-2.6b

kilo/liquid/lfm-2.5-2.6b:free

kilo/liquid/lfm-2.5-24b-a2b

kilo/meituan/longcat-2.0

kilo/meta-llama/llama-3.1-70b-instruct

kilo/meta-llama/llama-3.1-8b-instruct

kilo/meta-llama/llama-3.3-70b-instruct

kilo/meta-llama/llama-4-maverick

kilo/meta-llama/llama-4-scout

kilo/meta/muse-glimmer-30b

kilo/meta/muse-spark-1.1

kilo/meta/muse-spark-1.2

kilo/meta/muse-spark-1.2-contributor

kilo/meta/muse-spark-1.3

kilo/meta/muse-spark-1.3-contributor

kilo/meta/muse-spark-open

kilo/meta/muse-wonder

kilo/minimax/minimax-m1

kilo/minimax/minimax-m2

kilo/minimax/minimax-m2.1

kilo/minimax/minimax-m2.5

kilo/minimax/minimax-m2.7

kilo/minimax/minimax-m3

kilo/minimax/minimax-m3.1-flash

kilo/mistralai/codestral-2508

kilo/mistralai/devstral-2512

kilo/mistralai/ministral-14b-2512

kilo/mistralai/ministral-3b-2512

kilo/mistralai/ministral-8b-2512

kilo/mistralai/mistral-large

kilo/mistralai/mistral-large-2407

kilo/mistralai/mistral-large-2512

kilo/mistralai/mistral-large-4-0

kilo/mistralai/mistral-medium-3

kilo/mistralai/mistral-medium-3-5

kilo/mistralai/mistral-medium-3.1

kilo/mistralai/mistral-nemo

kilo/mistralai/mistral-saba

kilo/mistralai/mistral-small-2603

kilo/mistralai/mistral-small-3.1-24b-instruct

kilo/mistralai/mistral-small-3.2-24b-instruct

kilo/mistralai/mixtral-8x22b-instruct

kilo/mistralai/voxtral-small-24b-2507

kilo/moonshotai/kimi-k2

kilo/moonshotai/kimi-k2-0905

kilo/moonshotai/kimi-k2-thinking

kilo/moonshotai/kimi-k2.5

kilo/moonshotai/kimi-k2.6

kilo/moonshotai/kimi-k2.7-code

kilo/moonshotai/kimi-k3

kilo/moonshotai/kimi-k3.1-pro

kilo/nex-agi/nex-n2.5-pro

kilo/nvidia/nemotron-3-nano-30b-a3b

kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free

kilo/nvidia/nemotron-3-super-120b-a12b

kilo/nvidia/nemotron-3-ultra-550b-a55b

kilo/nvidia/nemotron-3-ultra-550b-a55b:free

kilo/nvidia/nemotron-3.5-lightning

kilo/nvidia/nemotron-3.5-lightning:free

kilo/nvidia/nemotron-3.5-super-vl

kilo/nvidia/nemotron-3.5-super-vl:free

kilo/nvidia/switchyard

kilo/openai/gpt-3.5-turbo-0613

kilo/openai/gpt-3.5-turbo-16k

kilo/openai/gpt-4

kilo/openai/gpt-4.1

kilo/openai/gpt-4.1-mini

kilo/openai/gpt-4.1-nano

kilo/openai/gpt-4o

kilo/openai/gpt-4o-2024-05-13

kilo/openai/gpt-4o-2024-08-06

kilo/openai/gpt-4o-2024-11-20

kilo/openai/gpt-4o-mini

kilo/openai/gpt-4o-mini-2024-07-18

kilo/openai/gpt-5

kilo/openai/gpt-5-mini

kilo/openai/gpt-5-nano

kilo/openai/gpt-5-pro

kilo/openai/gpt-5.1

kilo/openai/gpt-5.1-codex

kilo/openai/gpt-5.1-codex-max

kilo/openai/gpt-5.1-codex-mini

kilo/openai/gpt-5.2

kilo/openai/gpt-5.2-codex

kilo/openai/gpt-5.2-pro

kilo/openai/gpt-5.3-codex

kilo/openai/gpt-5.4

kilo/openai/gpt-5.4-mini

kilo/openai/gpt-5.4-nano

kilo/openai/gpt-5.4-pro

kilo/openai/gpt-5.5

kilo/openai/gpt-5.5-pro

kilo/openai/gpt-5.6-luna

kilo/openai/gpt-5.6-luna-pro

kilo/openai/gpt-5.6-sol

kilo/openai/gpt-5.6-sol-pro

kilo/openai/gpt-5.6-terra

kilo/openai/gpt-5.6-terra-pro

kilo/openai/gpt-6-astra

kilo/openai/gpt-6-astra-pro

kilo/openai/gpt-6-luna

kilo/openai/gpt-6-luna-pro

kilo/openai/gpt-6-sol

kilo/openai/gpt-6-sol-pro

kilo/openai/gpt-6.1-sol

kilo/openai/gpt-6.1-sol-pro

kilo/openai/gpt-6.1-terra

kilo/openai/gpt-6.1-terra-pro

kilo/openai/gpt-audio

kilo/openai/gpt-audio-mini

kilo/openai/gpt-chat-latest

kilo/openai/gpt-oss-120b

kilo/openai/gpt-oss-20b

kilo/openai/gpt-oss-safeguard-20b

kilo/openai/o3

kilo/openai/o3-pro

kilo/openrouter/auto

kilo/openrouter/auto-beta

kilo/openrouter/bodybuilder

kilo/openrouter/free

kilo/openrouter/fusion

kilo/openrouter/pareto-code

kilo/particle-ai/particle-1

kilo/perceptron/perceptron-mk1.5

kilo/poolside/laguna-s-2.1

kilo/poolside/laguna-s-2.1:free

kilo/poolside/laguna-xs-2.1

kilo/poolside/laguna-xs-2.1:free

kilo/prism-ml/ternary-bonsai-2-27b

kilo/prism-ml/ternary-bonsai-2-9b

kilo/qwen/qwen-2.5-72b-instruct

kilo/qwen/qwen-2.5-7b-instruct

kilo/qwen/qwen-plus

kilo/qwen/qwen3-14b

kilo/qwen/qwen3-235b-a22b-2507

kilo/qwen/qwen3-235b-a22b-thinking-2507

kilo/qwen/qwen3-30b-a3b

kilo/qwen/qwen3-30b-a3b-instruct-2507

kilo/qwen/qwen3-32b

kilo/qwen/qwen3-coder

kilo/qwen/qwen3-coder-30b-a3b-instruct

kilo/qwen/qwen3-coder-flash

kilo/qwen/qwen3-coder-next

kilo/qwen/qwen3-next-80b-a3b-instruct

kilo/qwen/qwen3-vl-235b-a22b-instruct

kilo/qwen/qwen3-vl-30b-a3b-instruct

kilo/qwen/qwen3-vl-30b-a3b-thinking

kilo/qwen/qwen3-vl-8b-instruct

kilo/qwen/qwen3.5-122b-a10b

kilo/qwen/qwen3.5-27b

kilo/qwen/qwen3.5-35b-a3b

kilo/qwen/qwen3.5-397b-a17b

kilo/qwen/qwen3.5-9b

kilo/qwen/qwen3.5-flash-02-23

kilo/qwen/qwen3.5-plus-02-15

kilo/qwen/qwen3.5-plus-20260420

kilo/qwen/qwen3.6-27b

kilo/qwen/qwen3.6-35b-a3b

kilo/qwen/qwen3.6-flash

kilo/qwen/qwen3.6-plus

kilo/qwen/qwen3.7-flash

kilo/qwen/qwen3.7-max

kilo/qwen/qwen3.7-plus

kilo/qwen/qwen3.8-2.4t-a95b

kilo/qwen/qwen3.8-27b

kilo/qwen/qwen3.8-flash

kilo/qwen/qwen3.8-max-0902

kilo/qwen/qwen3.8-max-prime

kilo/qwen/qwen3.8-omni-flash

kilo/recursive/flint-v1.0:free

kilo/reflection/beam-1.0-501b-a23b

kilo/reflection/beam-free

kilo/rekaai/reka-edge

kilo/relace/relace-search

kilo/sakana/fugu-max

kilo/sakana/fugu-ultra

kilo/sakana/fugu-ultra-v2

kilo/sakana/sakana-namazu

kilo/stealth/glyph-cluster

kilo/stepfun/step-3.5-flash

kilo/stepfun/step-3.7-flash

kilo/stepfun/step-5-preview

kilo/tencent/hy3

kilo/tencent/hy3-preview

kilo/tencent/hy4-preview

kilo/thinkingmachines/inkling

kilo/thinkingmachines/inkling-small

kilo/typesafe/jev-router

kilo/unbiased/pareto-26.10

kilo/unbiased/pareto-26.9

kilo/upstage/solar-mini4

kilo/upstage/solar-pro4

kilo/x-ai/grok-4.20

kilo/x-ai/grok-4.3

kilo/x-ai/grok-4.5

kilo/x-ai/grok-4.6

kilo/x-ai/grok-4.7

kilo/x-ai/grok-build-0.1

kilo/xiaomi/mimo-v2.5

kilo/xiaomi/mimo-v2.5-pro

kilo/xiaomi/mimo-v2.6-flash

kilo/xiaomi/mimo-v2.6-pro

kilo/xiaomi/mimo-v2.6-pro-ultraspeed

kilo/xingchen-agi/xing4.0-29b-a4b:free

kilo/z-ai/glm-4.5

kilo/z-ai/glm-4.5-air

kilo/z-ai/glm-4.5v

kilo/z-ai/glm-4.6

kilo/z-ai/glm-4.6v

kilo/z-ai/glm-4.7

kilo/z-ai/glm-4.7-flash

kilo/z-ai/glm-5

kilo/z-ai/glm-5-turbo

kilo/z-ai/glm-5.1

kilo/z-ai/glm-5.2

kilo/z-ai/glm-5.3

kilo/z-ai/glm-5.3-flash

kilo/z-ai/glm-5.3-flashx

kilo/z-ai/glm-5.3-prime

kilo/z-ai/glm-5v-turbo

C:\Users\MADAME TITI>

ANNEXE 11 — Conversations copiées - fichier 2

69** | 0/8 ❌ | SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ | Backlog | Non implémenté ❌ | Aucun | 0% | 0% |

| **VTX-M70** | 0/8 ❌ | SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ | Backlog | Non implémenté ❌ | Aucun | 0% | 0% |

| **VTX-M71** | 0/8 ❌ | SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ | Backlog | Non implémenté ❌ | Aucun | 0% | 0% |

| **VTX-M72** | 0/8 ❌ | SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ | Backlog | Non implémenté ❌ | Aucun | 0% | 0% |

| **VTX-M73** | 0/8 ❌ | SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ | Backlog | Non implémenté ❌ | Aucun | 0% | 0% |

---

3. ANALYSE DES DIVERGENCES - NOTION vs LOCAL

Modules Terminé et Vérifié (Preuves réelles)

| Module | Notion (Spécifié) | Local (Implémenté) | Statut | Preuves |

|--------|------------------|-------------------|---------|----------|

| **VTX-M01** | ✅ SPECIFIÉ | ✅ Implémenté | **TERMINE ET VÉRIFIÉ** | 71/71 EditMode + 14/14 PlayMode |

| **VTX-M02** | ✅ SPECIFIÉ | ✅ Implémenté | **TERMINE ET VÉRIFIÉ** | Compilation propre, tests prêts |

Modules Non Implémentés (Spécifiés mais non implémentés)

| Module | Notion (Spécifié) | Local (Non implémenté) | Statut | Blocages |

|--------|------------------|-----------------------|---------|----------|

| **VTX-M03** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M04** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M05** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M06** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M07** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M08** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M09** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M10** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M11** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M12** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M13** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M14** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M15** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M16** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M17** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M18** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M19** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M20** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M21** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M22** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M23** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M24** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M25** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M26** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M27** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M28** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M29** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M30** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M31** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M32** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M33** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M34** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M35** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M36** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M37** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M38** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M39** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M40** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M41** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M42** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M43** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M44** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M45** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M46** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M47** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M48** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M49** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M50** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M51** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M52** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M53** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M54** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M55** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M56** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M57** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M58** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M59** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M60** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M61** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M62** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M63** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M64** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M65** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M66** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M67** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M68** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M69** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M70** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M71** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M72** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

| **VTX-M73** | ✅ SPECIFIÉ | ❌ Non implémenté | **SPECIFIÉ NON IMPLEMENTÉ NON TESTÉ** | Unity bloqué |

---

4. STATUT DES AGENTS KILO

Agents Spécialisés Kilo Disponibles

| Agent | Module | Statut | Rôle | Permissions |

|-------|---------|--------|------|-------------|

| **vtx-master** | Tous | ✅ Disponible | Coordinateur principal | Accès complet |

| **vtx-review-flint-experimental** | Tous | ✅ Disponible | Réviseur indépendant | Lecture seule |

| **VTX-M01** | M01 | ✅ Disponible | Inventaire non destructif | Accès complet |

| **VTX-M02** | M02 | ✅ Disponible | Architecture C# | Accès complet |

| **VTX-M03** | M03 | ✅ Disponible | Contrôles, caméra, déplacements | Accès complet |

| **VTX-M04** | M04 | ✅ Disponible | Véhicule, entrée/sortie | Accès complet |

| **VTX-M05** | M05 | ✅ Disponible | Tranche verticale | Accès complet |

| **VTX-M06** | M06 | ✅ Disponible | Bible artistique | Accès complet |

| **VTX-M07** | M07 | ✅ Disponible | Photos de référence | Accès complet |

| **VTX-M08** | M08 | ✅ Disponible | Pipeline texture | Accès complet |

| **VTX-M09** | M09 | ✅ Disponible | Kit modulaire | Accès complet |

| **VTX-M10** | M10 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M11** | M11 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M12** | M12 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M13** | M13 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M14** | M14 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M15** | M15 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M16** | M16 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M17** | M17 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M18** | M18 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M19** | M19 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M20** | M20 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M21** | M21 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M22** | M22 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M23** | M23 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M24** | M24 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M25** | M25 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M26** | M26 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M27** | M27 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M28** | M28 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M29** | M29 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M30** | M30 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M31** | M31 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M32** | M32 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M33** | M33 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M34** | M34 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M35** | M35 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M36** | M36 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M37** | M37 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M38** | M38 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M39** | M39 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M40** | M40 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M41** | M41 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M42** | M42 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M43** | M43 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M44** | M44 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M45** | M45 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M46** | M46 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M47** | M47 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M48** | M48 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M49** | M49 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M50** | M50 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M51** | M51 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M52** | M52 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M53** | M53 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M54** | M54 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M55** | M55 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M56** | M56 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M57** | M57 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M58** | M58 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M59** | M59 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M60** | M60 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M61** | M61 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M62** | M62 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M63** | M63 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M64** | M64 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M65** | M65 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M66** | M66 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M67** | M67 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M68** | M68 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M69** | M69 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M70** | M70 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M71** | M71 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M72** | M72 | ✅ Disponible | [À définir] | Accès complet |

| **VTX-M73** | M73 | ✅ Disponible | [À définir] | Accès complet |

---

5. VALIDATION DES MODULES - MATRICE DE SUCCÈS

VTX-M01 — Terminé et Vérifié

| Critère | État | Preuves | Résultat |

|-----------|------|----------|---------|

| **Spécification** | ✅ | Spécifié | **TERMINE ET VÉRIFIÉ** |

| **Implémentation** |

C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION>

ANNEXE 12 — Conversations copiées - fichier 3

nity scene with M02 controllers (binary criterion: opens without console errors)

[ ] Run Unity compilation and fix errors

[ ] Run EditMode M02 tests and fix failures

[ ] Create Backup_M02_YYYYMMDD.zip with SHA256 (dependency requirement)

[ ] Create Evidence/M02/Manifest.csv with SHA256, size, date

[ ] Update Linear issue NEX-154 with changes and proofs

[ ] Update Notion VTX-M02 page with changes and proofs

[ ] Re-read Linear and Notion to verify synchronization

Now let me run compilation check and update the todos.

✗ unity_unity_open_mcp_compile_check {"timeout_ms":300000} failed

Error: {"error":{"code":"editor_instance_locked","message":"A live Unity Editor (pid 18320) holds the project lock. instance lock fresh (pid 18320, state idle)","lockVariant":"listener_up"},"agentNextSteps":["A live Unity Editor holds the project lock, so the headless unity_open_mcp_compile_check spawn cannot open the project (one Editor per project).","The instance lock is fresh — the live bridge should be reachable. Call unity_open_mcp_ping or unity_open_mcp_bridge_status, then retry unity_open_mcp_compile_check on the live route.","To verify compile state without closing the Editor, call unity_open_mcp_read_compile_errors (reads Editor.log offline; if its logSource is a prev_log_* value, the log was rotated — prefer the live bridge's compile signal).","To run a true headless unity_open_mcp_compile_check, close the live Editor first."],"_route":{"route":"batch","fallbackReason":"compile_check_always_batch"}}

The live Editor holds the lock. Let me check the current compile state via the live bridge, then create the scene.

⚙ unity_unity_open_mcp_read_compile_errors {"tail_bytes":262144}

There's a pre-existing compilation error in VTX-M04 (unrelated to my changes). Let me read and fix it, then create the scene.

→ Read Assets/Scripts/VTX-M04/M04_01_VehiculeEntreeSortieController.cs [limit=20, offset=152]

Found the typo - `autore` should be `autre` on line 161. Let me fix it.

← Edit Assets/Scripts/VTX-M04/M04_01_VehiculeEntreeSortieController.cs

Index: C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION\Assets\Scripts\VTX-M04\M04_01_VehiculeEntreeSortieController.cs

===================================================================

--- C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION\Assets\Scripts\VTX-M04\M04_01_VehiculeEntreeSortieController.cs

+++ C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION\Assets\Scripts\VTX-M04\M04_01_VehiculeEntreeSortieController.cs

@@ -157,9 +157,9 @@

 {

     if (autre == null) return;

     Contrat.EstEnCollision = true;

     Contrat.PointCollision = autre.transform.position;

Contrat.NormaleCollision = -autore.transform.forward;

+    Contrat.NormaleCollision = -autre.transform.forward;

     Preuves.Add($"[{DateTime.Now}] M04.01 : Collision détectée avec {autre.name}");

 }

 catch (Exception ex)

 {

Now let me create the M02_Test.unity scene using execute_csharp. First, let me trigger a recompile to fix the typo, then create the scene.

✗ unity_unity_open_mcp_execute_csharp {"code":"using UnityEditor;\nusing UnityEditor.SceneManagement;\nusing UnityEngine;\nusing System.IO;\n\n// Force recompile by touching a script, then create M02_Test.unity\nvar scenePath = \"Assets/Scenes/M02_Test.unity\";\nif (File.Exists(scenePath))\n{\n    Debug.Log(\"[M02] M02_Test.unity existe déjà\");\n    return;\n}\n\n// Create empty scene\nvar scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);\n\n// Main Camera\nvar camGo = new GameObject(\"Main Camera\");\ncamGo.transform.position = new Vector3(0, 1, -10);\nvar cam = camGo.AddComponent<Camera>();\ncam.clearFlags = CameraClearFlags.SkyColor;\ncam.backgroundColor = new Color(0.1f, 0.1f, 0.1f, 1);\ncam.fieldOfView = 60;\ncam.nearClipPlane = 0.3f;\ncam.farClipPlane = 1000;\n\n// Directional Light\nvar lightGo = new GameObject(\"Directional Light\");\nlightGo.transform.rotation = Quaternion.Euler(50, -30, 0);\nvar light = lightGo.AddComponent<Light>();\nlight.type = LightType.Directional;\nlight.intensity = 1;\nlight.shadows = LightShadows.Soft;\n\n// LevelBounds per spec M02.07: BoxCollider 100x100m h10m tag LevelBounds\nvar boundsGo = new GameObject(\"LevelBounds\");\nboundsGo.tag = \"LevelBounds\";\nvar collider = boundsGo.AddComponent<BoxCollider>();\ncollider.size = new Vector3(100, 10, 100);\nboundsGo.transform.position = new Vector3(0, 5, 0);\nDebug.Log(\"[M02.07] LevelBounds créé : BoxCollider 100x10x100, tag LevelBounds\");\n\n// M02 controllers\nvar go1 = new GameObject(\"M02_01_BootstrapCycleVieController\");\ngo1.AddComponent<VORTALIX.VTX_M02.M02_01_BootstrapCycleVieController>();\nDebug.Log(\"[M02.01] BootstrapCycleVieController ajouté\");\n\nvar go2 = new GameObject(\"M02_02_ConventionNommageController\");\ngo2.AddComponent<VORTALIX.VTX_M02.M02_02_ConventionNommageController>();\nDebug.Log(\"[M02.02] ConventionNommageController ajouté\");\n\nvar go4 = new GameObject(\"M02_04_ContratsInteractionController\");\ngo4.AddComponent<VORTALIX.VTX_M02.M02_04_ContratsInteractionController>();\nDebug.Log(\"[M02.04] ContratsInteractionController ajouté\");\n\nvar go5 = new GameObject(\"M02_05_EvenementsSessionController\");\ngo5.AddComponent<VORTALIX.VTX_M02.M02_05_EvenementsSessionController>();\nDebug.Log(\"[M02.05] EvenementsSessionController ajouté\");\n\nvar go6 = new GameObject(\"M02_06_ConfigurationController\");\ngo6.AddComponent<VORTALIX.VTX_M02.M02_06_ConfigurationController>();\nDebug.Log(\"[M02.06] ConfigurationController ajouté\");\n\nvar go7 = new GameObject(\"M02_07_GestionErreursLogsController\");\ngo7.AddComponent<VORTALIX.VTX_M02.M02_07_GestionErreursLogsController>();\nDebug.Log(\"[M02.07] GestionErreursLogsController ajouté\");\n\nEditorSceneManager.MarkSceneDirty(scene);\nEditorSceneManager.SaveScene(scene, scenePath);\nDebug.Log($\"[M02] Scène M02_Test.unity sauvegardée : {scenePath}\");\nreturn scenePath;","paths_hint":["Assets/Scenes/M02_Test.unity"]} failed

Error: {"mutation":{"success":false,"output":null,"error":{"code":"compilation_error","message":"snippet(11,5): error CS0126: An object of a type convertible to 'object' is required\nsnippet(21,35): error CS0117: 'CameraClearFlags' does not contain a definition for 'SkyColor'\n\nNOTE — assembly boundary: this snippet compiles into its own assembly (UnityOpenMcpSnippet), so it can only see the PUBLIC members of your project's assemblies. If the member above exists but is declared 'internal' (or 'private'), that is why it is not found, and the diagnostic is not a typo. Reach it by reflection, e.g.:\n  var m = typeof(YourType).GetMethod(\"YourMember\", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Static);\n  return m.Invoke(null, new object[] { /* args */ });\n(use BindingFlags.Instance | BindingFlags.NonPublic and pass the instance for non-static members). Reflection loses compile-time checking, so prefer making the seam public — or exercise it from a test assembly with InternalsVisibleTo via unity_senses_run_tests — when you will call it more than once."}},"effectiveReadOnly":false,"gate":{"mode":"enforce","checkpointId":"cp_ff0054","skipped":true,"outcome":"skipped","skippedReason":"mutation_failed","validation":null,"delta":null},"lifecycle":"restart_then_settle","settleMs":0,"dirtyScenes":null,"logs":[],"agentNextSteps":["Mutation failed before gate could validate. Fix the mutation error and retry."],"_compileState":{"status":"compile_failed","generation":33,"sourceMatches":false,"beforeAssemblyMtimeMs":1793418940475.1516,"afterAssemblyMtimeMs":1793418940475.1516,"errorCount":1},"staleAssembly":true,"warning":"RESULT MAY BE WRONG — 'unity_open_mcp_execute_csharp' ran against a stale assembly. The built assembly appears stale — at least one Assets/**/*.cs source is newer than the newest Library/ScriptAssemblies/*.dll (Unity's incremental compiler likely no-op'd a recompile, so the running assembly predates the latest source). Do NOT trust a no_errors_found signal until the assembly is rebuilt: call unity_open_mcp_recompile_scripts (in the typed-editor group, not enabled by default — activate with manage_tools(action:\"activate\", group:\"typed-editor\")) to force a deterministic recompile, then re-read compile errors.","_staleDomain":{"hint":"The built assembly appears stale — at least one Assets/**/*.cs source is newer than the newest Library/ScriptAssemblies/*.dll (Unity's incremental compiler likely no-op'd a recompile, so the running assembly predates the latest source). Do NOT trust a no_errors_found signal until the assembly is rebuilt: call unity_open_mcp_recompile_scripts (in the typed-editor group, not enabled by default — activate with manage_tools(action:\"activate\", group:\"typed-editor\")) to force a deterministic recompile, then re-read compile errors.","newerSources":["Assets\\Scripts\\VTX-M02\\M02_01_BootstrapCycleVieController.cs","Assets\\Scripts\\VTX-M04\\M04_01_VehiculeEntreeSortieController.cs","Assets\\Scripts\\VTX-M05\\M05_01_TrancheVerticaleController.cs","Assets\\Scripts\\VTX-M06\\M06_01_BibleArtistiqueController.cs","Assets\\Tests\\EditMode\\VORTALIX\\M04\\M04_01_VehiculeEntreeSortieTests.cs"],"dllMtimeMs":1793418940475.1516},"_route":{"route":"live"}}

Two issues: C# errors in my snippet and stale assembly. Let me activate the typed-editor group and force a recompile first.

⚙ unity_unity_open_mcp_manage_tools {"action":"activate","group":"typed-editor"}

⚙ unity_unity_open_mcp_recompile_scripts {"paths_hint":["Assets/Scripts/VTX-M02/M02_01_BootstrapCycleVieController.cs","Assets/Scripts/VTX-M04/M04_01_VehiculeEntreeSortieController.cs"]}

The recompile was a no-op. Let me force an asset refresh to trigger recompilation.

⚙ unity_unity_open_mcp_assets_refresh {"paths_hint":["Assets/Scripts/VTX-M02/M02_01_BootstrapCycleVieController.cs","Assets/Scripts/VTX-M04/M04_01_VehiculeEntreeSortieController.cs"],"whole_project":false}

Let me check if compilation state changed after the refresh.

⚙ unity_unity_open_mcp_read_compile_errors {"tail_bytes":262144}

My M04 fix compiled (VTX-M04 error is gone). Now there are pre-existing M06 test errors. Let me read and fix that file.

→ Read Assets/Tests/EditMode/VORTALIX/M06/M06_01_BibleArtistiqueTests.cs [limit=100]

^C

C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION>

C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION>

C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION>

C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION>

C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION>

C:\Users\MADAME TITI\VORTALIS\VORTALIX_UNITY_NOUVELLE_VERSION>

ANNEXE 13 — Conversations copiées - fichier 4

C:\Users\MADAME TITI>docker --versiondocker compose versiondocker info

unknown flag: --versiondocker

Usage:  docker [OPTIONS] COMMAND [ARG...]

Run 'docker --help' for more information

C:\Users\MADAME TITI>docker --version

Docker version 29.9.2, build a82e528

C:\Users\MADAME TITI>docker compose version

Docker Compose version v5.6.1

C:\Users\MADAME TITI>docker info

Client:

 Version:    29.9.2

 Context:    desktop-linux

 Debug Mode: false

 Plugins:

  agent: Docker AI Agent Runner (Docker Inc.)

    Version:  v1.152.0

    Path:     C:\Program Files\Docker\cli-plugins\docker-agent.exe

  ai: Docker AI Agent - Ask Gordon (Docker Inc.)

    Version:  v1.33.0

    Path:     C:\Program Files\Docker\cli-plugins\docker-ai.exe

  buildx: Docker Buildx (Docker Inc.)

    Version:  v0.38.1

    Path:     C:\Program Files\Docker\cli-plugins\docker-buildx.exe

  compose: Docker Compose (Docker Inc.)

    Version:  v5.6.1

    Path:     C:\Program Files\Docker\cli-plugins\docker-compose.exe

  debug: Get a shell into any image or container (Docker Inc.)

    Version:  0.49.0

    Path:     C:\Program Files\Docker\cli-plugins\docker-debug.exe

  desktop: Docker Desktop commands (Docker Inc.)

    Version:  4.96.3

    Path:     C:\Program Files\Docker\cli-plugins\docker-desktop.exe

  dhi: CLI for managing Docker Hardened Images (Docker Inc.)

    Version:  v0.0.9

    Path:     C:\Program Files\Docker\cli-plugins\docker-dhi.exe

  extension: Manages Docker extensions (Docker Inc.)

    Version:  v0.2.32

    Path:     C:\Program Files\Docker\cli-plugins\docker-extension.exe

  init: Creates Docker-related starter files for your project (Docker Inc.)

    Version:  v1.4.1

    Path:     C:\Program Files\Docker\cli-plugins\docker-init.exe

  mcp: Docker MCP Plugin (Docker Inc.)

    Version:  v0.44.2

    Path:     C:\Program Files\Docker\cli-plugins\docker-mcp.exe

  model: Docker Model Runner (Docker Inc.)

    Version:  v1.2.9

    Path:     C:\Program Files\Docker\cli-plugins\docker-model.exe

  offload: Docker Offload (Docker Inc.)

    Version:  v0.7.19

    Path:     C:\Program Files\Docker\cli-plugins\docker-offload.exe

  pass: Docker Pass Secrets Manager Plugin (beta) (Docker Inc.)

    Version:  v0.3.2

    Path:     C:\Program Files\Docker\cli-plugins\docker-pass.exe

  sandbox: "docker sandbox" is deprecated, use Docker Sandboxes instead (Docker Inc.)

    Version:  v0.13.0

    Path:     C:\Program Files\Docker\cli-plugins\docker-sandbox.exe

  scout: Docker Scout (Docker Inc.)

    Version:  v1.27.0

    Path:     C:\Program Files\Docker\cli-plugins\docker-scout.exe

Server:

 Containers: 0

  Running: 0

  Paused: 0

  Stopped: 0

 Images: 12

 Server Version: 29.9.2

 Storage Driver: overlayfs

  driver-type: io.containerd.snapshotter.v1

 Logging Driver: local

 Cgroup Driver: cgroupfs

 Cgroup Version: 2

 Plugins:

  Volume: local

  Network: bridge host ipvlan macvlan null overlay

  Log: awslogs fluentd gcplogs gelf journald json-file local splunk syslog

 CDI spec directories:

  /etc/cdi

  /var/run/cdi

 Discovered Devices:

  cdi: docker.com/gpu=webgpu

 Swarm: inactive

 Runtimes: io.containerd.runc.v2 nvidia runc

 Default Runtime: runc

 Init Binary: docker-init

 containerd version: b7a25261e029d68978bbf290df0a62fc819b3c51

 runc version: v1.5.2-0-g29dd3dc2

 init version: de40ad0

 Security Options:

  seccomp

   Profile: builtin

  cgroupns

 Kernel Version: 6.18.54.1-microsoft-standard-WSL2

 Operating System: Docker Desktop

 OSType: linux

 Architecture: x86_64

 CPUs: 4

 Total Memory: 7.694GiB

 Name: docker-desktop

 ID: d655e12c-c1f6-43c9-8290-56ce048a71cc

 Docker Root Dir: /var/lib/docker

 Debug Mode: false

 HTTP Proxy: http.docker.internal:3128

 HTTPS Proxy: http.docker.internal:3128

 No Proxy: hubproxy.docker.internal

 Labels:

  com.docker.desktop.address=npipe://\\.\pipe\docker_cli

 Experimental: false

 Insecure Registries:

  hubproxy.docker.internal:5555

  127.0.0.0/8

  ::1/128

 Live Restore Enabled: false

 Firewall Backend: iptables

C:\Users\MADAME TITI> cd /d C:\NO_LIMITS_MEDIA_NETWORK\openpostdocker compose psdocker compose configdocker compose logs --tail=50 openpost

Le chemin d’accès spécifié est introuvable.

C:\Users\MADAME TITI>dir C:\NO_LIMITS_MEDIA_NETWORK

 Le volume dans le lecteur C s’appelle Windows_11_Pro

 Le numéro de série du volume est 5CA8-CE79

 Répertoire de C:\NO_LIMITS_MEDIA_NETWORK

26/11/2026  17:23    <DIR>          .

26/11/2026  17:45             3 587 docker-status.txt

26/11/2026  17:44               262 installation.log

26/11/2026  17:45    <DIR>          openpost

               2 fichier(s)            3 849 octets

               2 Rép(s)  239 918 538 752 octets libres

C:\Users\MADAME TITI>                                     dir C:\NO_LIMITS_MEDIA_NETWORK\openpost

 Le volume dans le lecteur C s’appelle Windows_11_Pro

 Le numéro de série du volume est 5CA8-CE79

 Répertoire de C:\NO_LIMITS_MEDIA_NETWORK\openpost

26/11/2026  17:45    <DIR>          .

26/11/2026  17:23    <DIR>          ..

26/11/2026  17:24            23 024 .env

26/11/2026  17:24            22 953 .env.example

26/11/2026  17:23               821 docker-compose.yml

26/11/2026  18:03             7 243 installation-openpost.log

               4 fichier(s)           54 041 octets

               2 Rép(s)  239 918 469 120 octets libres

C:\Users\MADAME TITI>cd /d C:\NO_LIMITS_MEDIA_NETWORK\openpost

C:\NO_LIMITS_MEDIA_NETWORK\openpost>docker compose ps

NAME       IMAGE                                 COMMAND            SERVICE    CREATED         STATUS                   PORTS

openpost   ghcr.io/getopenpost/openpost:latest   "./openpost all"   openpost   7 minutes ago   Up 7 minutes (healthy)   0.0.0.0:8080->8080/tcp, [::]:8080->8080/tcp

C:\NO_LIMITS_MEDIA_NETWORK\openpost>docker compose config

name: openpost

services:

  openpost:

    restart: unless-stopped

    container_name: openpost

    environment:

      FAL_KEY: ""

      LINKEDIN_CLIENT_ID: ""

      LINKEDIN_CLIENT_SECRET: ""

      LINKEDIN_REDIRECT_URI: ""

      MASTODON_REDIRECT_URI: urn:ietf:wg:oauth:2.0:oob

      MASTODON_SERVERS: '[]'

      META_GRAPH_API_VERSION: v25.0

      OPENPOST_AI_API_KEY: ""

      OPENPOST_AI_BASE_URL: ""

      OPENPOST_ALLOWED_PRIVATE_CIDRS: ""

      OPENPOST_APP_URL: http://localhost:8080

      OPENPOST_AUTH_GOOGLE_CLIENT_ID: ""

      OPENPOST_CLIENT_REVIEWS_ENABLED: "false"

      OPENPOST_CLOUDFLARE_EMAIL_ACCOUNT_ID: ""

      OPENPOST_CLOUDFLARE_EMAIL_API_TOKEN: ""

      OPENPOST_CONTENT_AI_PROVIDER: ""

      OPENPOST_CONTENT_AI_REQUIRE_ZDR: ""

      OPENPOST_DATABASE_DRIVER: sqlite

      OPENPOST_DATABASE_PATH: /data/db/openpost.db

      OPENPOST_DATABASE_URL: ""

      OPENPOST_DISABLE_LINKEDIN_THREAD_REPLIES: "false"

      OPENPOST_DISABLE_REGISTRATIONS: "false"

      OPENPOST_DISCORD_PRESENCE_STREAM_URL: ""

      OPENPOST_EDITION: selfhost

      OPENPOST_EMAIL_DELIVERY_WEBHOOK_SECRET: ""

      OPENPOST_EMAIL_FROM: ""

      OPENPOST_EMAIL_PROVIDER: ""

      OPENPOST_EMAIL_VERIFICATION_REQUIRED: "false"

      OPENPOST_ENCRYPTION_KEY: +09h9z27lK2Zcd6TAAuNvta4UA66fZr2fJKZZaPNKKVOAJcz3ofc9V3VMV+cV7Wp

      OPENPOST_ENCRYPTION_KEY_ID: ""

      OPENPOST_EXTRA_CORS_ORIGINS: ""

      OPENPOST_FEEDBACK_DESTINATION_URL: ""

      OPENPOST_FEEDBACK_ENABLED: "false"

      OPENPOST_FEEDBACK_RECIPIENT: ""

      OPENPOST_FEEDBACK_SUPPORT_URL: https://github.com/getopenpost/openpost/issues/new

      OPENPOST_IMAGE_CAPTION_MODEL: openai/gpt-6-luna

      OPENPOST_IMAGE_CAPTION_PROVIDER: ""

      OPENPOST_IMAGE_CAPTION_REQUIRE_ZDR: "false"

      OPENPOST_IMAGE_EDITOR_ENABLED: "true"

      OPENPOST_IMAGE_EDITOR_MODEL_BASE_URL: ""

      OPENPOST_JWT_SECRET: LComqIq91HPjpiI7ewkQSSDiW3urII9vN/BgdD1KvQRnnYEtEPJYa84wz3FuyRjb

      OPENPOST_LEGAL_ACCEPTANCE_REQUIRED: "false"

      OPENPOST_LINKEDIN_AUTH_MODE: openid

      OPENPOST_LINKEDIN_MEMBER_ANALYTICS_ENABLED: "false"

      OPENPOST_LINKEDIN_MEMBER_READS_ENABLED: "false"

      OPENPOST_LINKEDIN_ORGANIZATIONS_ENABLED: "false"

      OPENPOST_MCP_MODE: direct

      OPENPOST_MEDIA_PATH: /data/media

      OPENPOST_MEDIA_URL: http://localhost:8080/media

      OPENPOST_MEME_GENERATION_MODEL: openai/gpt-6-luna

      OPENPOST_MEME_GENERATOR_ENABLED: "true"

      OPENPOST_OAUTH_DYNAMIC_REGISTRATION_ENABLED: "false"

      OPENPOST_OIDC_BOOTSTRAP_ALLOWLIST: ""

      OPENPOST_OIDC_CLIENT_ID: ""

      OPENPOST_OIDC_ISSUER: ""

      OPENPOST_OIDC_JIT_ENABLED: "false"

      OPENPOST_OIDC_NAME: Single sign-on

      OPENPOST_OIDC_NATIVE_CALLBACK_URL: openpost://oidc/callback

      OPENPOST_OIDC_SCOPES: openid profile email

      OPENPOST_PADDLE_AGENCY_ANNUAL_PRICE_ID: ""

      OPENPOST_PADDLE_AGENCY_MONTHLY_PRICE_ID: ""

      OPENPOST_PADDLE_API_KEY: ""

      OPENPOST_PADDLE_CHECKOUT_RETURN_URL: ""

      OPENPOST_PADDLE_CLIENT_TOKEN: ""

      OPENPOST_PADDLE_ENVIRONMENT: ""

      OPENPOST_PADDLE_FOUNDER_ANNUAL_PRICE_ID: ""

      OPENPOST_PADDLE_FOUNDER_MONTHLY_PRICE_ID: ""

      OPENPOST_PADDLE_TEAM_ANNUAL_PRICE_ID: ""

      OPENPOST_PADDLE_TEAM_MONTHLY_PRICE_ID: ""

      OPENPOST_PADDLE_WEBHOOK_SECRET: ""

      OPENPOST_PEXELS_API_KEY: ""

      OPENPOST_PIXABAY_API_KEY: ""

      OPENPOST_PORT: "8080"

      OPENPOST_POSTHOG_API_HOST: ""

      OPENPOST_POSTHOG_BROWSER_HOST: ""

      OPENPOST_POSTHOG_PROJECT_TOKEN: ""

      OPENPOST_POSTHOG_UI_HOST: ""

      OPENPOST_PRIVACY_URL: ""

      OPENPOST_PRIVACY_VERSION: ""

      OPENPOST_PROVIDER_USAGE_RETENTION_DAYS: "180"

      OPENPOST_PROXY_AUTH_SECRET: ""

      OPENPOST_PROXY_AUTH_WORKSPACE_NAME: My Workspace

      OPENPOST_PUBLIC_PROFILES_ENABLED: "true"

      OPENPOST_PUBLIC_URL: http://localhost:8080

      OPENPOST_RESEND_API_KEY: ""

      OPENPOST_S3_ACCESS_KEY_ID: ""

      OPENPOST_S3_BUCKET: ""

      OPENPOST_S3_ENDPOINT: ""

      OPENPOST_S3_FORCE_PATH_STYLE: "false"

      OPENPOST_S3_PUBLIC_BASE_URL: ""

      OPENPOST_S3_REGION: ""

      OPENPOST_S3_SECRET_ACCESS_KEY: ""

      OPENPOST_SMTP_FROM: ""

      OPENPOST_SMTP_HOST: ""

      OPENPOST_SMTP_PASSWORD: ""

      OPENPOST_SMTP_PORT: "587"

      OPENPOST_SMTP_SERVER_NAME: ""

      OPENPOST_SMTP_TLS_MODE: starttls

      OPENPOST_SMTP_USERNAME: ""

      OPENPOST_SSO_BREAK_GLASS_EMAILS: ""

      OPENPOST_STOCK_MEDIA_ENABLED: "false"

      OPENPOST_STORAGE_DRIVER: local

      OPENPOST_SUPPORT_EMAIL: ""

      OPENPOST_TELEMETRY_ENABLED: "false"

      OPENPOST_TELEMETRY_ENVIRONMENT: selfhost

      OPENPOST_TERMS_URL: ""

      OPENPOST_TERMS_VERSION: ""

      OPENPOST_TEXT_GENERATION_MODEL: openai/gpt-6-luna

      OPENPOST_TRUSTED_PROXY_CIDRS: ""

      OPENPOST_UNSPLASH_ACCESS_KEY: ""

      OPENPOST_UPDATE_CHECK_ENABLED: "true"

      OPENPOST_VIDEO_MODEL_BASE_URL: ""

      OPENPOST_WORKFLOW_DECISION_MODEL: typesafe/jev-1.13

      OPENPOST_WORKFLOWS_AI_ENABLED: "true"

      OPENPOST_WORKFLOWS_AI_MONTHLY_CALL_LIMIT: "1000"

      OPENPOST_X_ACCOUNT_HISTORY_READ_REQUESTS_PER_DAY: "0"

      OPENPOST_X_ENGAGEMENT_DAILY_READ_BUDGET: "12"

      OPENPOST_X_MESSAGING_CLIENT_ID: ""

      OPENPOST_X_MESSAGING_CLIENT_SECRET: ""

      OPENPOST_X_MESSAGING_MONTHLY_BUDGET_MICROUSD: "0"

      OPENPOST_X_MESSAGING_PROVIDER_SPENDING_LIMIT_CONFIRMED: "false"

      OPENPOST_X_MESSAGING_REDIRECT_URI: ""

      OPENPOST_X_MESSAGING_WEBHOOK_ID: ""

      OPENPOST_X_MONTHLY_BUDGET_MICROUSD: "5000000"

      OPENPOST_X_POST_CREATE_COST_MICROUSD: "15000"

      OPENPOST_X_POST_CREATE_WITH_URL_COST_MICROUSD: "200000"

      THREADS_CLIENT_ID: ""

      THREADS_CLIENT_SECRET: ""

      THREADS_REDIRECT_URI: ""

      TZ: UTC

      X_CLIENT_ID: ""

      X_CLIENT_SECRET: ""

      X_REDIRECT_URI: ""

    image: ghcr.io/getopenpost/openpost:latest

    networks:

      default: null

    stop_grace_period: 15s

    volumes:

      - type: volume

        source: openpost_data

        target: /data

        volume: {}

    healthcheck:

      test:

        - CMD

        - wget

        - --no-verbose

        - --tries=1

        - --spider

        - http://localhost:8080/api/v1/health

      timeout: 3s

      interval: 30s

      retries: 3

      start_period: 10s

    ports:

      - mode: ingress

        target: 8080

        published: "8080"

        protocol: tcp

networks:

  default:

    name: openpost_default

volumes:

  openpost_data:

    name: openpost_openpost_data

C:\NO_LIMITS_MEDIA_NETWORK\openpost>docker compose logs --tail=50 openpost

openpost  | {"timestamp":"2026-11-26T17:05:46.904658271Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/accounts/providers","route":"/api/v1/accounts/providers","consumer":"web","status":200,"latency_ms":64,"bytes_out":16479,"remote_ip":"172.18.0.1","request_id":"VmAprKGTGXHXqDtIVGHVjWaAureSwKBe","error":null}

openpost  | {"timestamp":"2026-11-26T17:05:48.331027357Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"VszsLSEPdtkyhpZdcpZDGTwprPfVHChM","error":null}

openpost  | {"timestamp":"2026-11-26T17:06:00.212973525Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":5,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"xUStMqNtGOWgigxlxbwXhQrTlsZzxhih","error":null}

openpost  | {"timestamp":"2026-11-26T17:06:18.479061181Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"DPIvnRZiUSNiVXxGTzyDgUvyzOCHpMCD","error":null}

openpost  | {"timestamp":"2026-11-26T17:06:19.170295497Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] processing job: 613dbd7d-5097-4257-a859-1246e3af6b4f (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T17:06:19.175026162Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] job 613dbd7d-5097-4257-a859-1246e3af6b4f completed successfully"}

openpost  | {"timestamp":"2026-11-26T17:06:19.190446454Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T17:06:19.192702518Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T17:07:19Z"}

openpost  | {"timestamp":"2026-11-26T17:06:30.207459518Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":4,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"pGxjRbzGAcxRoaFEWaKAHTJTyYOXqYOF","error":null}

openpost  | {"timestamp":"2026-11-26T17:06:48.767165995Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"pxJsPRMEHpGqLNNkDcFPKSceUWpxFseG","error":null}

openpost  | {"timestamp":"2026-11-26T17:07:00.203468886Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":1,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"oGXqRIBQmvSjnUvCxWAgvsYeCJPodgFN","error":null}

openpost  | {"timestamp":"2026-11-26T17:07:18.899933127Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":2,"bytes_out":98,"remote_ip":"::1","request_id":"cAauWHcRCsmfrdnkcmiQcKOREmDTrvLb","error":null}

openpost  | {"timestamp":"2026-11-26T17:07:20.156032428Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] processing job: 864f79dc-4208-43d2-b15a-9d55c5747e32 (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T17:07:20.161576244Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] job 864f79dc-4208-43d2-b15a-9d55c5747e32 completed successfully"}

openpost  | {"timestamp":"2026-11-26T17:07:20.167314389Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T17:07:20.169979182Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T17:08:20Z"}

openpost  | {"timestamp":"2026-11-26T17:07:30.203707081Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":2,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"bgUUMFhwdLZtAmrJWzwASJoJWrUNpBpo","error":null}

openpost  | {"timestamp":"2026-11-26T17:07:49.012580585Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"xdUyjfCStzrgUYRhpMsEdohWxxEwXHDI","error":null}

openpost  | {"timestamp":"2026-11-26T17:08:00.205654651Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":4,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"ZutdWbenTxDTRpWMhastNElJXUGRQLFO","error":null}

openpost  | {"timestamp":"2026-11-26T17:08:17.150161208Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] processing job: 60ef0bb0-8095-48e8-9569-cfa7ef81662f (Type: engagement_sweep)"}

openpost  | {"timestamp":"2026-11-26T17:08:17.152510671Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] job 60ef0bb0-8095-48e8-9569-cfa7ef81662f completed successfully"}

openpost  | {"timestamp":"2026-11-26T17:08:17.153783776Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] processing job: e9506c97-9591-49dc-ba8f-9f520229e1be (Type: messaging_sweep)"}

openpost  | {"timestamp":"2026-11-26T17:08:17.156709677Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] job e9506c97-9591-49dc-ba8f-9f520229e1be completed successfully"}

openpost  | {"timestamp":"2026-11-26T17:08:18.130452716Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":3,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"uvovfsoxcWeFXZJsPmDyAsFKQhXJNmSy","error":null}

openpost  | {"timestamp":"2026-11-26T17:08:18.167941896Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/billing/status","route":"/api/v1/billing/status","consumer":"web","status":200,"latency_ms":15,"bytes_out":297,"remote_ip":"172.18.0.1","request_id":"nNoFQlDaEkGvIvOrHgRperYmzAYpBAfw","error":null}

openpost  | {"timestamp":"2026-11-26T17:08:19.100545081Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"sBjudhuCsZUimXdlwGwfnPBnRuUlTyyv","error":null}

openpost  | {"timestamp":"2026-11-26T17:08:21.144798137Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] processing job: b43e7d12-86d9-4502-aff3-96741bd9c8b4 (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T17:08:21.148895718Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] job b43e7d12-86d9-4502-aff3-96741bd9c8b4 completed successfully"}

openpost  | {"timestamp":"2026-11-26T17:08:21.155211231Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T17:08:21.157443666Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T17:09:21Z"}

openpost  | {"timestamp":"2026-11-26T17:08:29.466214346Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/billing/status","route":"/api/v1/billing/status","consumer":"web","status":200,"latency_ms":3,"bytes_out":297,"remote_ip":"172.18.0.1","request_id":"hLeDPxQNjToKWskvDRbOxqKhmyojgsVx","error":null}

openpost  | {"timestamp":"2026-11-26T17:08:30.215370539Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":1,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"watAScIoSgMusbpEHYpraPnHYYTOLZse","error":null}

openpost  | {"timestamp":"2026-11-26T17:08:49.216154902Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"KLQCIGTHivdIhgBexDiVhzZSXmyCatIF","error":null}

openpost  | {"timestamp":"2026-11-26T17:09:00.201965105Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":1,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"lWKBwaueYxfiMTVifIIILceRSrsEHboj","error":null}

openpost  | {"timestamp":"2026-11-26T17:09:19.33521772Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"PzKsxhBNkrXpNCkonjgfHeoQTwTlfcFk","error":null}

openpost  | {"timestamp":"2026-11-26T17:09:22.137008087Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] processing job: 130b327f-c615-4aee-94aa-59601652bc0c (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T17:09:22.141122692Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] job 130b327f-c615-4aee-94aa-59601652bc0c completed successfully"}

openpost  | {"timestamp":"2026-11-26T17:09:22.145337812Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T17:09:22.147978601Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T17:10:22Z"}

openpost  | {"timestamp":"2026-11-26T17:09:30.203218761Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":1,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"EaoUqRLswnSDisXaLEZMiVgpyYLDjUBE","error":null}

openpost  | {"timestamp":"2026-11-26T17:09:49.411852352Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"RfQRAOCgfkOmVEWZujxYpLZfvEfCOAyC","error":null}

openpost  | {"timestamp":"2026-11-26T17:10:00.202586306Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":1,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"aYVSmYMWTsAmVSbTugmzvlFyyLcMpeXP","error":null}

openpost  | {"timestamp":"2026-11-26T17:10:19.845741383Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"BLbrEykVCgmjYyqdDPdZNUivSmnuNYex","error":null}

openpost  | {"timestamp":"2026-11-26T17:10:23.127872272Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] processing job: d26461a6-0d63-4eab-b3d1-f058160d70da (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T17:10:23.132152702Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-5ab9307a-de44-4cd8-a233-bcadae582fab] job d26461a6-0d63-4eab-b3d1-f058160d70da completed successfully"}

openpost  | {"timestamp":"2026-11-26T17:10:23.13587875Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T17:10:23.137761227Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-114fd5da-ec95-4bcf-9997-aec2523ecbce] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T17:11:23Z"}

openpost  | {"timestamp":"2026-11-26T17:10:30.203218389Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":2,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"IvUUZkUMdSxdDsQaTQANxzzNQwMJyOCM","error":null}

openpost  | {"timestamp":"2026-11-26T17:10:49.978252215Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"DBGXTlGsDxcvAffYeYPkQSgeffTKPrTE","error":null}

openpost  | {"timestamp":"2026-11-26T17:11:00.2118832Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":1,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"PIOuneqXwwKBDaWHVEpYRzhGkQcijMOT","error":null}

C:\NO_LIMITS_MEDIA_NETWORK\openpost>

ANNEXE 14 — Conversations copiées - fichier 5

template [metrics] for index patterns [metrics-*-*]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:07,116Z", "level": "INFO", "component": "o.e.c.m.MetadataIndexTemplateService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index template [synthetics] for index patterns [synthetics-*-*]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:07,743Z", "level": "INFO", "component": "o.e.c.m.MetadataIndexTemplateService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index template [.deprecation-indexing-template] for index patterns [.logs-deprecation.*]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:08,465Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [ml-size-based-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:09,119Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [logs]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:09,675Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [metrics]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:10,082Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [synthetics]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:10,416Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [30-days-default]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:10,813Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [365-days-default]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:11,109Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [7-days-default]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:11,645Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [180-days-default]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:11,980Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [90-days-default]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:12,460Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [watch-history-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:13,413Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [ilm-history-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:14,046Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [slm-history-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:15,606Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [.deprecation-indexing-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:16,156Z", "level": "INFO", "component": "o.e.x.i.a.TransportPutLifecycleAction", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding index lifecycle policy [.fleet-actions-results-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:17,372Z", "level": "INFO", "component": "o.e.i.g.GeoIpDownloader", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "updating geoip databases", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:17,376Z", "level": "INFO", "component": "o.e.i.g.GeoIpDownloader", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "fetching geoip databases overview from [https://geoip.elastic.co/v1/database?elastic_geoip_service_tos=agree]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:19,088Z", "level": "INFO", "component": "o.e.l.LicenseService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "license [f0bb0868-7fa8-40bc-8992-57adee624b1c] mode [basic] - valid", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:22,445Z", "level": "INFO", "component": "o.e.c.s.ClusterSettings", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "updating [action.auto_create_index] from [true] to [false]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "deprecation.elasticsearch", "timestamp": "2026-11-26T23:03:22,700Z", "level": "WARN", "component": "o.e.d.r.RestController", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "Legacy index templates are deprecated in favor of composable templates.", "key": "deprecated_route_PUT_/_template/{name}", "category": "api", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:22,900Z", "level": "INFO", "component": "o.e.c.m.MetadataIndexTemplateService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding template [temporal_visibility_v1_template] for index patterns [temporal_visibility_v1*]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:23,379Z", "level": "INFO", "component": "o.e.c.m.MetadataCreateIndexService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "[.geoip_databases] creating index, cause [auto(bulk api)], templates [], shards [1]/[0]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:24,051Z", "level": "INFO", "component": "o.e.c.m.MetadataCreateIndexService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "[.ds-.logs-deprecation.elasticsearch-default-2026.11.26-000001] creating index, cause [initialize_data_stream], templates [.deprecation-indexing-template], shards [1]/[1]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:24,055Z", "level": "INFO", "component": "o.e.c.r.a.AllocationService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "updating number_of_replicas to [0] for indices [.ds-.logs-deprecation.elasticsearch-default-2026.11.26-000001]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:24,070Z", "level": "INFO", "component": "o.e.c.m.MetadataCreateDataStreamService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding data stream [.logs-deprecation.elasticsearch-default] with write index [.ds-.logs-deprecation.elasticsearch-default-2026.11.26-000001], backing indices [], and aliases []", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:24,588Z", "level": "INFO", "component": "o.e.c.m.MetadataCreateIndexService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "[temporal_visibility_v1_dev] creating index, cause [api], templates [temporal_visibility_v1_template], shards [1]/[0]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:26,130Z", "level": "INFO", "component": "o.e.c.r.a.AllocationService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "Cluster health status changed from [YELLOW] to [GREEN] (reason: [shards started [[temporal_visibility_v1_dev][0]]]).", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:27,304Z", "level": "INFO", "component": "o.e.c.m.MetadataMappingService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "[.ds-.logs-deprecation.elasticsearch-default-2026.11.26-000001/WPU7u7AiSzmvfbKH93GG_Q] update_mapping [_doc]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:28,621Z", "level": "INFO", "component": "o.e.x.i.IndexLifecycleTransition", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "moving index [.ds-.logs-deprecation.elasticsearch-default-2026.11.26-000001] from [null] to [{\"phase\":\"new\",\"action\":\"complete\",\"name\":\"complete\"}] in policy [.deprecation-indexing-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:29,863Z", "level": "INFO", "component": "o.e.x.i.IndexLifecycleTransition", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "moving index [.ds-.logs-deprecation.elasticsearch-default-2026.11.26-000001] from [{\"phase\":\"new\",\"action\":\"complete\",\"name\":\"complete\"}] to [{\"phase\":\"hot\",\"action\":\"unfollow\",\"name\":\"branch-check-unfollow-prerequisites\"}] in policy [.deprecation-indexing-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:30,524Z", "level": "INFO", "component": "o.e.x.i.IndexLifecycleTransition", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "moving index [.ds-.logs-deprecation.elasticsearch-default-2026.11.26-000001] from [{\"phase\":\"hot\",\"action\":\"unfollow\",\"name\":\"branch-check-unfollow-prerequisites\"}] to [{\"phase\":\"hot\",\"action\":\"rollover\",\"name\":\"check-rollover-ready\"}] in policy [.deprecation-indexing-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:32,089Z", "level": "INFO", "component": "o.e.i.g.DatabaseNodeService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "retrieve geoip database [GeoLite2-ASN.mmdb] from [.geoip_databases] to [/tmp/elasticsearch-12146102407658891481/geoip-databases/ESMQdPjdRNi5tfNUnCvJnQ/GeoLite2-ASN.mmdb.tmp.gz]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:32,596Z", "level": "INFO", "component": "o.e.i.g.GeoIpDownloader", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "successfully downloaded geoip database [GeoLite2-ASN.mmdb]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:35,420Z", "level": "INFO", "component": "o.e.c.m.MetadataCreateIndexService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "[.ds-ilm-history-5-2026.11.26-000001] creating index, cause [initialize_data_stream], templates [ilm-history], shards [1]/[0]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:35,488Z", "level": "INFO", "component": "o.e.c.m.MetadataCreateDataStreamService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "adding data stream [ilm-history-5] with write index [.ds-ilm-history-5-2026.11.26-000001], backing indices [], and aliases []", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:36,262Z", "level": "INFO", "component": "o.e.m.j.JvmGcMonitorService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "[gc][47] overhead, spent [374ms] collecting in the last [1.2s]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:38,622Z", "level": "INFO", "component": "o.e.x.i.IndexLifecycleTransition", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "moving index [.ds-ilm-history-5-2026.11.26-000001] from [null] to [{\"phase\":\"new\",\"action\":\"complete\",\"name\":\"complete\"}] in policy [ilm-history-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:40,185Z", "level": "INFO", "component": "o.e.c.r.a.AllocationService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "Cluster health status changed from [YELLOW] to [GREEN] (reason: [shards started [[.ds-ilm-history-5-2026.11.26-000001][0]]]).", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:40,142Z", "level": "INFO", "component": "o.e.i.g.DatabaseNodeService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "successfully reloaded changed geoip database file [/tmp/elasticsearch-12146102407658891481/geoip-databases/ESMQdPjdRNi5tfNUnCvJnQ/GeoLite2-ASN.mmdb]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:40,874Z", "level": "INFO", "component": "o.e.x.i.IndexLifecycleTransition", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "moving index [.ds-ilm-history-5-2026.11.26-000001] from [{\"phase\":\"new\",\"action\":\"complete\",\"name\":\"complete\"}] to [{\"phase\":\"hot\",\"action\":\"unfollow\",\"name\":\"branch-check-unfollow-prerequisites\"}] in policy [ilm-history-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

postiz-postgres         | server started

postiz-postgres         | CREATE DATABASE

postiz-postgres         |

postiz-postgres         |

postiz-postgres         | /usr/local/bin/docker-entrypoint.sh: ignoring /docker-entrypoint-initdb.d/*

temporal                |   ParentWorkflowId                    Keyword

temporal                |   RunId                               Keyword

temporal                |   TemporalNamespaceDivision           Keyword

temporal                |   WorkflowType                        Keyword

temporal                |   TemporalScheduledStartTime          Datetime

temporal                |   ExecutionTime                       Datetime

temporal                |   TemporalScheduledById               Keyword

temporal                |   HistoryLength                       Int

temporal                |   BatcherNamespace                    Keyword

temporal                |   BinaryChecksums                     KeywordList

temporal                |   ParentRunId                         Keyword

temporal                |   StateTransitionCount                Int

temporal                |   BuildIds                            KeywordList

temporal                |   RootRunId                           Keyword

temporal                |   TemporalPauseInfo                   KeywordList

temporal                |   TemporalWorkflowVersioningBehavior  Keyword

temporal                |   CloseTime                           Datetime

temporal                |   HistorySizeBytes                    Int

temporal                |   TaskQueue                           Keyword

temporal                |   ExecutionDuration                   Int

temporal                |   ExecutionStatus                     Keyword

temporal                | Namespace cache refreshed.

temporal                | Adding Custom*Field search attributes.

temporal                | Search attributes have been added

postiz-postgres         |

postiz-postgres         | waiting for server to shut down....2026-11-26 23:01:19.831 UTC [64] LOG:  received fast shutdown request

postiz-postgres         | 2026-11-26 23:01:19.858 UTC [64] LOG:  aborting any active transactions

postiz-postgres         | 2026-11-26 23:01:19.868 UTC [64] LOG:  background worker "logical replication launcher" (PID 70) exited with exit code 1

postiz-postgres         | 2026-11-26 23:01:19.918 UTC [65] LOG:  shutting down

postiz-postgres         | 2026-11-26 23:01:19.932 UTC [65] LOG:  checkpoint starting: shutdown immediate

postiz-postgres         | ...2026-11-26 23:01:23.612 UTC [65] LOG:  checkpoint complete: wrote 935 buffers (5.7%); 0 WAL file(s) added, 0 removed, 0 recycled; write=0.613 s, sync=2.879 s, total=3.694 s; sync files=301, longest=0.091 s, average=0.010 s; distance=4339 kB, estimate=4339 kB; lsn=0/1942C28, redo lsn=0/1942C28

postiz-postgres         | 2026-11-26 23:01:23.646 UTC [64] LOG:  database system is shut down

postiz-postgres         |  done

postiz-postgres         | server stopped

postiz-postgres         |

postiz-postgres         | PostgreSQL init process complete; ready for start up.

postiz-postgres         |

postiz-postgres         | 2026-11-26 23:01:24.055 UTC [1] LOG:  starting PostgreSQL 17.12 on x86_64-pc-linux-musl, compiled by gcc (Alpine 15.2.0) 15.2.0, 64-bit

postiz-postgres         | 2026-11-26 23:01:24.067 UTC [1] LOG:  listening on IPv4 address "0.0.0.0", port 5432

postiz-postgres         | 2026-11-26 23:01:24.067 UTC [1] LOG:  listening on IPv6 address "::", port 5432

postiz-postgres         | 2026-11-26 23:01:24.108 UTC [1] LOG:  listening on Unix socket "/run/postgresql/.s.PGSQL.5432"

postiz-postgres         | 2026-11-26 23:01:24.148 UTC [80] LOG:  database system was shut down at 2026-11-26 23:01:23 UTC

postiz-postgres         | 2026-11-26 23:01:24.261 UTC [1] LOG:  database system is ready to accept connections

postiz-redis            | 1:C 26 Nov 2026 23:00:36.256 * oO0OoO0OoO0Oo Redis is starting oO0OoO0OoO0Oo

postiz-redis            | 1:C 26 Nov 2026 23:00:36.256 * Redis version=7.2.17, bits=64, commit=00000000, modified=0, pid=1, just started

postiz-redis            | 1:C 26 Nov 2026 23:00:36.256 # Warning: no config file specified, using the default config. In order to specify a config file use redis-server /path/to/redis.conf

postiz-redis            | 1:M 26 Nov 2026 23:00:36.264 * monotonic clock: POSIX clock_gettime

postiz-redis            | 1:M 26 Nov 2026 23:00:36.274 * Running mode=standalone, port=6379.

postiz-redis            | 1:M 26 Nov 2026 23:00:36.288 * Server initialized

postiz-redis            | 1:M 26 Nov 2026 23:00:36.288 * Ready to accept connections tcp

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:41,586Z", "level": "INFO", "component": "o.e.c.m.MetadataMappingService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "[temporal_visibility_v1_dev/fBr5aUt9SZKnMVQTBgE4Ew] update_mapping [_doc]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:03:42,387Z", "level": "INFO", "component": "o.e.x.i.IndexLifecycleTransition", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "moving index [.ds-ilm-history-5-2026.11.26-000001] from [{\"phase\":\"hot\",\"action\":\"unfollow\",\"name\":\"branch-check-unfollow-prerequisites\"}] to [{\"phase\":\"hot\",\"action\":\"rollover\",\"name\":\"check-rollover-ready\"}] in policy [ilm-history-ilm-policy]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

temporal-elasticsearch  | {"type": "server", "timestamp": "2026-11-26T23:04:04,857Z", "level": "WARN", "component": "o.e.m.j.JvmGcMonitorService", "cluster.name": "docker-cluster", "node.name": "70e1dc6a13d7", "message": "[gc][75] overhead, spent [568ms] collecting in the last [1s]", "cluster.uuid": "GwAh2VJ9S2aP5Fd_8CCuHw", "node.id": "ESMQdPjdRNi5tfNUnCvJnQ"  }

Appuyez sur une touche pour continuer...

ANNEXE 15 — Conversations copiées - fichier 6

le provided: not found

What's next:

    Debug this Compose error with Gordon → docker ai "help me fix this compose error"

C:\NO_LIMITS_MEDIA_NETWORK>docker compose logs --tail=100

no configuration file provided: not found

What's next:

    Debug this Compose error with Gordon → docker ai "help me fix this compose error"

C:\NO_LIMITS_MEDIA_NETWORK>dir /s /b docker-compose.yml

C:\NO_LIMITS_MEDIA_NETWORK\openpost\docker-compose.yml

C:\NO_LIMITS_MEDIA_NETWORK>dir /s /b compose.yaml

Fichier introuvable

C:\NO_LIMITS_MEDIA_NETWORK>cd /d C:\NO_LIMITS_MEDIA_NETWORK\openpost

C:\NO_LIMITS_MEDIA_NETWORK\openpost>docker compose ps

NAME       IMAGE                                 COMMAND            SERVICE    CREATED       STATUS                 PORTS

openpost   ghcr.io/getopenpost/openpost:latest   "./openpost all"   openpost   6 hours ago   Up 2 hours (healthy)   127.0.0.1:8080->8080/tcp

C:\NO_LIMITS_MEDIA_NETWORK\openpost>docker compose logs --tail=100

openpost  | {"timestamp":"2026-11-26T23:03:40.22529028Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: cf8023d8-e4f3-49cb-97c9-a2b672b74c22 (Type: scheduled_account_preflight)"}

openpost  | {"timestamp":"2026-11-26T23:03:40.236298258Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job cf8023d8-e4f3-49cb-97c9-a2b672b74c22 scheduled for 2026-11-26T23:18:40Z"}

openpost  | {"timestamp":"2026-11-26T23:04:07.723423569Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"AGPqsSXsINVuSEDbLCxKGMuVqeHebebW","error":null}

openpost  | {"timestamp":"2026-11-26T23:04:11.026905477Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:04:11.043558957Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:05:11Z"}

openpost  | {"timestamp":"2026-11-26T23:04:30.131212376Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: c347bc3d-398b-4146-ac51-ad39cb3a2e72 (Type: engagement_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:04:30.187351856Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] job c347bc3d-398b-4146-ac51-ad39cb3a2e72 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:04:30.1891916Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: 35b28e52-e69e-4ebe-abcb-4bda55cf3860 (Type: messaging_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:04:30.2225222Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] job 35b28e52-e69e-4ebe-abcb-4bda55cf3860 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:04:37.005276514Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: 59a1ebcc-0ac9-4743-8734-49b60326ab8d (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:04:37.025549518Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job 59a1ebcc-0ac9-4743-8734-49b60326ab8d completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:04:38.571113828Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"aFainwRkaSDSWMbktWeqbJVMExEXuITx","error":null}

openpost  | {"timestamp":"2026-11-26T23:05:09.055048125Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"zJbwdhzLElusjeHZhaOmLzlOQUTaCtlp","error":null}

openpost  | {"timestamp":"2026-11-26T23:05:12.894447094Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:05:12.906768839Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:06:12Z"}

openpost  | {"timestamp":"2026-11-26T23:05:37.979853974Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: 2c2752da-bd73-4d2d-8cb9-bad048716f27 (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:05:37.984138759Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job 2c2752da-bd73-4d2d-8cb9-bad048716f27 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:05:39.902893386Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"MQYwsyxmJLIqGtOmzeJGCOnVvwxCfObP","error":null}

openpost  | {"timestamp":"2026-11-26T23:06:10.409726081Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"UheMWSvUHbpswZiEHsUOggwhRApBCvsY","error":null}

openpost  | {"timestamp":"2026-11-26T23:06:13.009834851Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:06:13.019694454Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:07:13Z"}

openpost  | {"timestamp":"2026-11-26T23:06:38.024201019Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: 411f5567-fc51-43d5-aad5-d39b88939504 (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:06:38.062204831Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job 411f5567-fc51-43d5-aad5-d39b88939504 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:06:41.29395638Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"RFjjdVuqRXtrXCCYtumUyzFMhxnPGrPc","error":null}

openpost  | {"timestamp":"2026-11-26T23:07:12.260539663Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"sVPMpQbLgOBtcabPBJyEHdurEsztpIHP","error":null}

openpost  | {"timestamp":"2026-11-26T23:07:14.912527278Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:07:14.931630934Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:08:14Z"}

openpost  | {"timestamp":"2026-11-26T23:07:38.93456277Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: f672eceb-2799-4a9d-af8d-f26816d2dfaf (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:07:38.981552083Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job f672eceb-2799-4a9d-af8d-f26816d2dfaf completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:07:42.972945575Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":8,"bytes_out":98,"remote_ip":"::1","request_id":"bKtpDcLsAyDEDxoiXHAAqzRGbFdqSmwv","error":null}

openpost  | {"timestamp":"2026-11-26T23:08:13.748162224Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"owtrCtxxYgMnCzYAGHABoEPMtHRKPvnb","error":null}

openpost  | {"timestamp":"2026-11-26T23:08:15.959290544Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:08:15.985143067Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:09:15Z"}

openpost  | {"timestamp":"2026-11-26T23:08:39.819400132Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: 4f79722b-6665-40b8-9bbf-66f937d13fe5 (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:08:39.835339141Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job 4f79722b-6665-40b8-9bbf-66f937d13fe5 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:08:43.941311286Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"NTGpkxLJILkiIejAMNhGrzvRHqjCPvhV","error":null}

openpost  | {"timestamp":"2026-11-26T23:09:14.168134526Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"NooMdvXQgwtGgceimXlQZIcEmFjYnieE","error":null}

openpost  | {"timestamp":"2026-11-26T23:09:16.804681023Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:09:16.807400614Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:10:16Z"}

openpost  | {"timestamp":"2026-11-26T23:09:19.721655265Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":0,"latency_ms":164,"bytes_out":0,"remote_ip":"172.18.0.1","request_id":"sZsVzKzHKodhlUYMSGpEGKgIsKWutZYr","error":null}

openpost  | {"timestamp":"2026-11-26T23:09:19.784363707Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":75,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"IudYdOhmdsgsvRaAXicTfpuLiAXOcExl","error":null}

openpost  | {"timestamp":"2026-11-26T23:09:19.827074964Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/billing/status","route":"/api/v1/billing/status","consumer":"web","status":200,"latency_ms":270,"bytes_out":297,"remote_ip":"172.18.0.1","request_id":"TVIItPpvnmAVwlvzWbGqxGoKwEWiMPll","error":null}

openpost  | {"timestamp":"2026-11-26T23:09:31.818292109Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: 88b8dd14-3d8b-48de-8b08-2000d88b5ba7 (Type: engagement_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:09:31.823141727Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] job 88b8dd14-3d8b-48de-8b08-2000d88b5ba7 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:09:31.825069318Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: 9bdddb41-fa72-4753-b298-72d7cc07a330 (Type: messaging_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:09:31.830110586Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] job 9bdddb41-fa72-4753-b298-72d7cc07a330 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:09:35.68287797Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/billing/status","route":"/api/v1/billing/status","consumer":"web","status":200,"latency_ms":4,"bytes_out":297,"remote_ip":"172.18.0.1","request_id":"SKVXpuvMqUVpkLqfuYOGDGVGLaqmYEGL","error":null}

openpost  | {"timestamp":"2026-11-26T23:09:35.692610195Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":9,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"GwVOaSkIAagqNrCBOTgAZSHgjcZTAQgK","error":null}

openpost  | {"timestamp":"2026-11-26T23:09:40.795951397Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: bdb7d05e-8527-4b53-820e-ed0ab6edaadb (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:09:40.800639578Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job bdb7d05e-8527-4b53-820e-ed0ab6edaadb completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:09:44.411595814Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"oOjcKSVKqMIETmSbbAfaciciBYLgGsqa","error":null}

openpost  | {"timestamp":"2026-11-26T23:10:14.562329894Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"ngXUJndDWFFbRgRWUFsnFZTMLfDuqiat","error":null}

openpost  | {"timestamp":"2026-11-26T23:10:17.78938352Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:10:17.893936471Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:11:17Z"}

openpost  | {"timestamp":"2026-11-26T23:10:41.772517653Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: a8dc4a7d-7a14-49e0-ae3c-361f2df05b17 (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:10:41.778580313Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job a8dc4a7d-7a14-49e0-ae3c-361f2df05b17 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:10:44.677971546Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"FUQajpYIUfrNoSGSrINyuMNwXlbdoNBE","error":null}

openpost  | {"timestamp":"2026-11-26T23:11:14.805919069Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"AbyNLyVvLBilfFLLvBSNhgjFcIoxaEgW","error":null}

openpost  | {"timestamp":"2026-11-26T23:11:18.756108558Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:11:18.760826154Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:12:18Z"}

openpost  | {"timestamp":"2026-11-26T23:11:42.753012088Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: a9fdfb89-72bf-40f7-a43f-efc8963027ee (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:11:42.765506832Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job a9fdfb89-72bf-40f7-a43f-efc8963027ee completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:11:45.195162549Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"uPYxOqBTddUlbrcCulXidEcSHYGvJzWI","error":null}

openpost  | {"timestamp":"2026-11-26T23:12:15.366432866Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"BZgeSyvFHVEboXZgTraipIjZruTJUpKP","error":null}

openpost  | {"timestamp":"2026-11-26T23:12:19.764819521Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:12:19.768272163Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:13:19Z"}

openpost  | {"timestamp":"2026-11-26T23:12:33.762838698Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":13,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"hipijwhwugoIAGXLtwwQoicQPWCSaPOp","error":null}

openpost  | {"timestamp":"2026-11-26T23:12:33.76958888Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/billing/status","route":"/api/v1/billing/status","consumer":"web","status":200,"latency_ms":18,"bytes_out":297,"remote_ip":"172.18.0.1","request_id":"UdmXXitmdlWiXeZCxVEnZEwOAvhJdrhQ","error":null}

openpost  | {"timestamp":"2026-11-26T23:12:36.071056904Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/billing/status","route":"/api/v1/billing/status","consumer":"web","status":200,"latency_ms":4,"bytes_out":297,"remote_ip":"172.18.0.1","request_id":"eupYDQzzZotxohIJUiqiNZDSYmpbXPOo","error":null}

openpost  | {"timestamp":"2026-11-26T23:12:43.739055901Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: 45a356fc-bdaa-459e-a767-f5651af77303 (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:12:43.745116Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job 45a356fc-bdaa-459e-a767-f5651af77303 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:12:45.494471908Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"DUhRDztoZVLcslPxUunrPehcyuOWPgLJ","error":null}

openpost  | {"timestamp":"2026-11-26T23:13:15.647721433Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"GousjZtBsejSuodLqgWprWNbvNQiVPXG","error":null}

openpost  | {"timestamp":"2026-11-26T23:13:16.032588533Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":4,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"PWIGeIHBmlAPjOlZPJEbBmBzBpeUPHVx","error":null}

openpost  | {"timestamp":"2026-11-26T23:13:16.043916288Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/billing/status","route":"/api/v1/billing/status","consumer":"web","status":200,"latency_ms":16,"bytes_out":297,"remote_ip":"172.18.0.1","request_id":"edyIjpPHktElGwGKSpKQmeXiNmaUGYoR","error":null}

openpost  | {"timestamp":"2026-11-26T23:13:20.73929183Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:13:20.743726465Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:14:20Z"}

openpost  | {"timestamp":"2026-11-26T23:13:44.735483895Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: 669dcc96-3ebc-44f3-956e-fe7cc9ef8a0f (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:13:44.747417979Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job 669dcc96-3ebc-44f3-956e-fe7cc9ef8a0f completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:13:45.864934418Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"nIzbaDzhUSsiUbFjwfIjJnAxMijgUKxJ","error":null}

openpost  | {"timestamp":"2026-11-26T23:14:15.957838445Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"vDwLIBhSwLMPaxgFYxniYVtgYfTVjtBa","error":null}

openpost  | {"timestamp":"2026-11-26T23:14:21.747786002Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:14:21.751447749Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:15:21Z"}

openpost  | {"timestamp":"2026-11-26T23:14:32.727519772Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: 5d0a4013-6571-4cba-b351-57ff910e2138 (Type: engagement_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:14:32.733449854Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] job 5d0a4013-6571-4cba-b351-57ff910e2138 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:14:32.736549867Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: d92f6fc1-978c-46d4-b353-96ea9c481387 (Type: messaging_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:14:32.743675247Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] job d92f6fc1-978c-46d4-b353-96ea9c481387 completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:14:35.282999401Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":18,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"omREseFJBytzgEgyAXTutVloFmukiEZg","error":null}

openpost  | {"timestamp":"2026-11-26T23:14:35.284209054Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/billing/status","route":"/api/v1/billing/status","consumer":"web","status":200,"latency_ms":20,"bytes_out":297,"remote_ip":"172.18.0.1","request_id":"qyYWoBrQqBTIYdDVvhaiiwSfKmyldKHd","error":null}

openpost  | {"timestamp":"2026-11-26T23:14:45.734569946Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: 308416dc-1f9a-444d-bdd6-4ab9707abe4c (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:14:45.743705274Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job 308416dc-1f9a-444d-bdd6-4ab9707abe4c completed successfully"}

openpost  | {"timestamp":"2026-11-26T23:14:46.125795757Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"lvqPXKMolBvDKMgKlIgBtsZIEBqKiGPz","error":null}

openpost  | {"timestamp":"2026-11-26T23:15:09.982697456Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/notifications","route":"/api/v1/notifications","consumer":"web","status":200,"latency_ms":4,"bytes_out":110,"remote_ip":"172.18.0.1","request_id":"ZwHkucbWlIcZiBFcxMZYaClkwvRuFHDO","error":null}

openpost  | {"timestamp":"2026-11-26T23:15:09.985552537Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/billing/status","route":"/api/v1/billing/status","consumer":"web","status":200,"latency_ms":7,"bytes_out":297,"remote_ip":"172.18.0.1","request_id":"YRYJrdbGgxmahFtYWlCGIuBgMZBLzPSw","error":null}

openpost  | {"timestamp":"2026-11-26T23:15:16.292934327Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"quJqIgpUiDgBbQPiDrfMgXVpvdNyetcG","error":null}

openpost  | {"timestamp":"2026-11-26T23:15:22.7157756Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] processing job: b5c2f03c-5c39-4efd-943b-ec1fea86f367 (Type: workflow_sweep)"}

openpost  | {"timestamp":"2026-11-26T23:15:22.719344419Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-af48f619-1ebb-4f4d-bc00-0c3b564b1b40] recurring job b5c2f03c-5c39-4efd-943b-ec1fea86f367 scheduled for 2026-11-26T23:16:22Z"}

openpost  | {"timestamp":"2026-11-26T23:15:46.384206424Z","severity":"INFO","event":"http_request","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","method":"GET","path":"/api/v1/health","route":"/api/v1/health","consumer":"api","status":200,"latency_ms":0,"bytes_out":98,"remote_ip":"::1","request_id":"VPLFHQXAMZynikKgpZXgslfDSkXLwBql","error":null}

openpost  | {"timestamp":"2026-11-26T23:15:46.709120901Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] processing job: 97cdb849-a137-45c5-85d6-8e5fd78588b9 (Type: messages_sync)"}

openpost  | {"timestamp":"2026-11-26T23:15:46.725641971Z","severity":"INFO","event":"legacy_log","service":"openpost","revision":"d30a756ae079c482843daa9a1bdb65375cef9ddc","message":"[Worker worker-c92ffd32-d063-43ac-b677-29c43d25596d] job 97cdb849-a137-45c5-85d6-8e5fd78588b9 completed successfully"}

C:\NO_LIMITS_MEDIA_NETWORK\openpost>docker compose ps

NAME       IMAGE                                 COMMAND            SERVICE    CREATED       STATUS                 PORTS

openpost   ghcr.io/getopenpost/openpost:latest   "./openpost all"   openpost   6 hours ago   Up 2 hours (healthy)   127.0.0.1:8080->8080/tcp

C:\NO_LIMITS_MEDIA_NETWORK\openpost>

ANNEXE 16 — Conversations copiées - fichier 7

C:\Users\MADAME TITI>

C:\Users\MADAME TITI>kilo models

kilo/~anthropic/claude-fable-latest

kilo/~anthropic/claude-haiku-latest

kilo/~anthropic/claude-opus-latest

kilo/~anthropic/claude-sonnet-latest

kilo/~deepseek/deepseek-flash-latest

kilo/~deepseek/deepseek-pro-latest

kilo/~deepseek/deepseek-v4-flash-latest

kilo/~google/gemini-flash-latest

kilo/~google/gemini-pro-latest

kilo/~moonshotai/kimi-latest

kilo/~openai/gpt-astra-latest

kilo/~openai/gpt-luna-latest

kilo/~openai/gpt-mini-latest

kilo/~openai/gpt-sol-latest

kilo/~openai/gpt-terra-latest

kilo/~x-ai/grok-latest

kilo/~z-ai/glm-flash-latest

kilo/~z-ai/glm-latest

kilo/aion-labs/aion-2.0

kilo/aion-labs/aion-3.0

kilo/aion-labs/aion-3.0-mini

kilo/aion-labs/aion-3.5

kilo/aion-labs/aion-3.5-mini

kilo/amazon/nova-2-lite-v1

kilo/amazon/nova-lite

kilo/amazon/nova-lite-v1

kilo/amazon/nova-micro

kilo/amazon/nova-micro-v1

kilo/amazon/nova-premier-v1

kilo/amazon/nova-pro

kilo/amazon/nova-pro-v1

kilo/anthropic/claude-fable-5

kilo/anthropic/claude-fable-5.1

kilo/anthropic/claude-fable-5.2

kilo/anthropic/claude-haiku-4.5

kilo/anthropic/claude-haiku-5.5

kilo/anthropic/claude-opus-4.1

kilo/anthropic/claude-opus-4.5

kilo/anthropic/claude-opus-4.6

kilo/anthropic/claude-opus-4.7

kilo/anthropic/claude-opus-4.8

kilo/anthropic/claude-opus-5

kilo/anthropic/claude-opus-5.5

kilo/anthropic/claude-sonnet-4.5

kilo/anthropic/claude-sonnet-4.6

kilo/anthropic/claude-sonnet-5

kilo/anthropic/claude-sonnet-5.5

kilo/baidu/ernie-5.5-flash-preview:free

kilo/baidu/ernie-light-dt-1.0-intl

kilo/bytedance-seed/seed-2-1-turbo

kilo/bytedance-seed/seed-2.0-lite

kilo/bytedance-seed/seed-2.0-mini

kilo/callstack/apex

kilo/cohere/command-a

kilo/cohere/command-a-plus

kilo/cohere/command-r-08-2024

kilo/cohere/command-r-plus-08-2024

kilo/cohere/command-r7b-12-2024

kilo/deepseek/deepseek-chat

kilo/deepseek/deepseek-chat-v3-0324

kilo/deepseek/deepseek-chat-v3.1

kilo/deepseek/deepseek-r1

kilo/deepseek/deepseek-r1-0528

kilo/deepseek/deepseek-v3.1-terminus

kilo/deepseek/deepseek-v3.2

kilo/deepseek/deepseek-v3.2-exp

kilo/deepseek/deepseek-v3.2-thinking

kilo/deepseek/deepseek-v4-flash

kilo/deepseek/deepseek-v4-flash-0731

kilo/deepseek/deepseek-v4-flash-vision-exp

kilo/deepseek/deepseek-v4-pro

kilo/deepseek/deepseek-v4-pro-0813

kilo/deepseek/deepseek-v4.1-flash

kilo/deepseek/deepseek-v4.1-flash-1017

kilo/deepseek/deepseek-v4.1-flash-1017-fast

kilo/deepseek/deepseek-v4.1-flash-1017-ultrafast

kilo/deepseek/deepseek-v4.1-flash-fast

kilo/elorian/glimpse

kilo/fireworks/ember-1

kilo/google/gemini-2.5-flash

kilo/google/gemini-2.5-flash-lite

kilo/google/gemini-2.5-pro

kilo/google/gemini-2.5-pro-preview

kilo/google/gemini-3-flash

kilo/google/gemini-3-flash-preview

kilo/google/gemini-3-pro-image

kilo/google/gemini-3.1-flash-lite

kilo/google/gemini-3.1-flash-lite-preview

kilo/google/gemini-3.1-pro-preview

kilo/google/gemini-3.1-pro-preview-customtools

kilo/google/gemini-3.5-flash

kilo/google/gemini-3.5-flash-lite

kilo/google/gemini-3.6-flash

kilo/google/gemini-3.7-flash

kilo/google/gemini-3.8-flash

kilo/google/gemini-4-argon

kilo/google/gemini-4-carbon

kilo/google/gemini-4-hydrogen

kilo/google/gemini-4-neon

kilo/google/gemini-4-neon-fast

kilo/google/gemini-nano-banana-2.1

kilo/google/gemma-3-12b-it

kilo/google/gemma-3-27b-it

kilo/google/gemma-4-26b-a4b-it

kilo/google/gemma-4-31b-it

kilo/humansand/ampersand-v0.1

kilo/ibm-granite/granite-4.2-8b

kilo/inclusionai/ling-3.0-flash

kilo/inclusionai/ling-3.0-flash-fin

kilo/inclusionai/ling-3.0-flash-sante

kilo/inclusionai/ling-3.0-flash-vl

kilo/inclusionai/ling-3.0-tiny

kilo/inclusionai/ling-3.1-flash

kilo/inclusionai/ling-3.1-flash-1019

kilo/inclusionai/ling-3.2-flash

kilo/inclusionai/lingsante-3.1-air-vl

kilo/interfaze/interfaze-beta

kilo/kilo-auto/balanced

kilo/kilo-auto/efficient

kilo/kilo-auto/free

kilo/kilo-auto/frontier

kilo/kilo-auto/small

kilo/kt/midm-k-3.0-pro

kilo/liquid/lfm-2.5-24b-a2b

kilo/liquid/lfm-3-1.7b

kilo/liquid/lfm-3-1.7b:free

kilo/meituan/longcat-2.5

kilo/meta-llama/llama-3.1-70b-instruct

kilo/meta-llama/llama-3.1-8b-instruct

kilo/meta-llama/llama-3.3-70b-instruct

kilo/meta-llama/llama-4-maverick

kilo/meta-llama/llama-4-scout

kilo/meta/muse-ember

kilo/meta/muse-glimmer-30b

kilo/meta/muse-spark-1.1

kilo/meta/muse-spark-1.2

kilo/meta/muse-spark-1.2-contributor

kilo/meta/muse-spark-1.3

kilo/meta/muse-spark-1.3-contributor

kilo/meta/muse-spark-open

kilo/meta/muse-wonder

kilo/minimax/minimax-m2.1

kilo/minimax/minimax-m2.5

kilo/minimax/minimax-m2.7

kilo/minimax/minimax-m3

kilo/minimax/minimax-m3.1-flash

kilo/mistralai/codestral

kilo/mistralai/codestral-2508

kilo/mistralai/devstral-2512

kilo/mistralai/ministral-14b

kilo/mistralai/ministral-14b-2512

kilo/mistralai/ministral-3b

kilo/mistralai/ministral-3b-2512

kilo/mistralai/ministral-8b

kilo/mistralai/ministral-8b-2512

kilo/mistralai/mistral-large

kilo/mistralai/mistral-large-2407

kilo/mistralai/mistral-large-2512

kilo/mistralai/mistral-large-4-0

kilo/mistralai/mistral-medium-3-5

kilo/mistralai/mistral-nemo

kilo/mistralai/mistral-saba

kilo/mistralai/mistral-small

kilo/mistralai/mistral-small-2603

kilo/mistralai/mistral-small-3.1-24b-instruct

kilo/mistralai/mistral-small-3.2-24b-instruct

kilo/mistralai/mixtral-8x22b-instruct

kilo/mistralai/voxtral-small-24b-2507

kilo/mixedbread/toast-1

kilo/moonshotai/kimi-k2

kilo/moonshotai/kimi-k2-0905

kilo/moonshotai/kimi-k2.5

kilo/moonshotai/kimi-k2.6

kilo/moonshotai/kimi-k2.7-code

kilo/moonshotai/kimi-k2.7-code-highspeed

kilo/moonshotai/kimi-k3

kilo/moonshotai/kimi-k3-fast

kilo/moonshotai/kimi-k3.1-pro

kilo/moonshotai/kimi-k3.1-pro-highspeed

kilo/motif-technologies/motif-3

kilo/nex-agi/nex-n2.5-pro

kilo/nex-agi/nex-n2.6

kilo/nvidia/nemotron-3-nano-30b-a3b

kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free

kilo/nvidia/nemotron-3-super-120b-a12b

kilo/nvidia/nemotron-3-ultra-550b-a55b

kilo/nvidia/nemotron-3-ultra-550b-a55b:free

kilo/nvidia/nemotron-3.5-lightning

kilo/nvidia/nemotron-3.5-lightning:free

kilo/nvidia/nemotron-3.5-super-vl

kilo/nvidia/nemotron-3.5-super-vl:free

kilo/nvidia/nemotron-nano-12b-v2-vl

kilo/nvidia/nemotron-nano-9b-v2

kilo/nvidia/switchyard

kilo/openai/gpt-3.5-turbo-0613

kilo/openai/gpt-3.5-turbo-16k

kilo/openai/gpt-4

kilo/openai/gpt-4.1

kilo/openai/gpt-4.1-fast

kilo/openai/gpt-4.1-mini

kilo/openai/gpt-4.1-mini-fast

kilo/openai/gpt-4.1-nano

kilo/openai/gpt-4o

kilo/openai/gpt-4o-2024-05-13

kilo/openai/gpt-4o-2024-08-06

kilo/openai/gpt-4o-2024-11-20

kilo/openai/gpt-4o-fast

kilo/openai/gpt-4o-mini

kilo/openai/gpt-4o-mini-2024-07-18

kilo/openai/gpt-4o-mini-fast

kilo/openai/gpt-5

kilo/openai/gpt-5-codex

kilo/openai/gpt-5-fast

kilo/openai/gpt-5-mini

kilo/openai/gpt-5-mini-fast

kilo/openai/gpt-5-nano

kilo/openai/gpt-5-pro

kilo/openai/gpt-5.1

kilo/openai/gpt-5.1-codex

kilo/openai/gpt-5.1-codex-max

kilo/openai/gpt-5.1-codex-mini

kilo/openai/gpt-5.1-thinking

kilo/openai/gpt-5.1-thinking-fast

kilo/openai/gpt-5.2

kilo/openai/gpt-5.2-codex

kilo/openai/gpt-5.2-fast

kilo/openai/gpt-5.2-pro

kilo/openai/gpt-5.3-codex

kilo/openai/gpt-5.3-codex-fast

kilo/openai/gpt-5.4

kilo/openai/gpt-5.4-fast

kilo/openai/gpt-5.4-mini

kilo/openai/gpt-5.4-mini-fast

kilo/openai/gpt-5.4-nano

kilo/openai/gpt-5.4-pro

kilo/openai/gpt-5.5

kilo/openai/gpt-5.5-fast

kilo/openai/gpt-5.5-pro

kilo/openai/gpt-5.6-luna

kilo/openai/gpt-5.6-luna-fast

kilo/openai/gpt-5.6-luna-pro

kilo/openai/gpt-5.6-sol

kilo/openai/gpt-5.6-sol-fast

kilo/openai/gpt-5.6-sol-pro

kilo/openai/gpt-5.6-terra

kilo/openai/gpt-5.6-terra-fast

kilo/openai/gpt-5.6-terra-pro

kilo/openai/gpt-6-astra

kilo/openai/gpt-6-astra-fast

kilo/openai/gpt-6-astra-pro

kilo/openai/gpt-6-luna

kilo/openai/gpt-6-luna-fast

kilo/openai/gpt-6-luna-pro

kilo/openai/gpt-6-sol

kilo/openai/gpt-6-sol-fast

kilo/openai/gpt-6-sol-pro

kilo/openai/gpt-6.1-sol

kilo/openai/gpt-6.1-sol-fast

kilo/openai/gpt-6.1-sol-pro

kilo/openai/gpt-6.1-terra

kilo/openai/gpt-6.1-terra-fast

kilo/openai/gpt-6.1-terra-pro

kilo/openai/gpt-6.2-astra

kilo/openai/gpt-6.2-astra-fast

kilo/openai/gpt-6.2-astra-pro

kilo/openai/gpt-6.2-sol

kilo/openai/gpt-6.2-sol-fast

kilo/openai/gpt-6.2-sol-pro

kilo/openai/gpt-audio

kilo/openai/gpt-audio-mini

kilo/openai/gpt-chat-latest

kilo/openai/gpt-oss-120b

kilo/openai/gpt-oss-20b

kilo/openai/gpt-oss-safeguard-120b

kilo/openai/gpt-oss-safeguard-20b

kilo/openai/o1

kilo/openai/o3

kilo/openai/o3-fast

kilo/openai/o3-mini

kilo/openai/o3-pro

kilo/openai/o4-mini

kilo/openrouter/auto

kilo/openrouter/auto-beta

kilo/openrouter/auto-code

kilo/openrouter/bodybuilder

kilo/openrouter/free

kilo/openrouter/fusion

kilo/openrouter/pareto-code

kilo/paperinstruments/ultramarine-1-flash

kilo/particle-ai/particle-1

kilo/particle-ai/particle-1:free

kilo/particle/particle-1

kilo/perceptron/perceptron-mk1.5

kilo/prism-ml/ternary-bonsai-2-27b

kilo/prism-ml/ternary-bonsai-2-9b

kilo/quiverai/arrow-2

kilo/quiverai/arrow-2-telos

kilo/qwen/qwen-2.5-72b-instruct

kilo/qwen/qwen-3-14b

kilo/qwen/qwen-plus

kilo/qwen/qwen3-14b

kilo/qwen/qwen3-235b-a22b-2507

kilo/qwen/qwen3-30b-a3b

kilo/qwen/qwen3-30b-a3b-instruct-2507

kilo/qwen/qwen3-32b

kilo/qwen/qwen3-coder

kilo/qwen/qwen3-coder-30b-a3b-instruct

kilo/qwen/qwen3-coder-flash

kilo/qwen/qwen3-coder-next

kilo/qwen/qwen3-next-80b-a3b-instruct

kilo/qwen/qwen3-vl-235b-a22b-instruct

kilo/qwen/qwen3-vl-30b-a3b-instruct

kilo/qwen/qwen3-vl-8b-instruct

kilo/qwen/qwen3.5-122b-a10b

kilo/qwen/qwen3.5-27b

kilo/qwen/qwen3.5-35b-a3b

kilo/qwen/qwen3.5-397b-a17b

kilo/qwen/qwen3.5-9b

kilo/qwen/qwen3.5-flash

kilo/qwen/qwen3.5-flash-02-23

kilo/qwen/qwen3.5-plus

kilo/qwen/qwen3.5-plus-02-15

kilo/qwen/qwen3.5-plus-20260420

kilo/qwen/qwen3.6-27b

kilo/qwen/qwen3.6-35b-a3b

kilo/qwen/qwen3.6-flash

kilo/qwen/qwen3.6-plus

kilo/qwen/qwen3.7-flash

kilo/qwen/qwen3.7-max

kilo/qwen/qwen3.7-plus

kilo/qwen/qwen3.8-2.4t-a95b

kilo/qwen/qwen3.8-27b

kilo/qwen/qwen3.8-flash

kilo/qwen/qwen3.8-max

kilo/qwen/qwen3.8-max-0902

kilo/qwen/qwen3.8-max-prime

kilo/qwen/qwen3.8-omni-flash

kilo/qwen/qwen4-max

kilo/radixark/daisyrose-27b

kilo/recursive/flint-v1.0

kilo/recursive/flint-v1.0:free

kilo/reflection/beam-1.0-501b-a23b

kilo/reflection/beam-free

kilo/rekaai/reka-edge

kilo/relace/relace-search

kilo/ricursiveai/ripple-65b-preview

kilo/sakana/fugu-max

kilo/sakana/fugu-ultra

kilo/sakana/fugu-ultra-v2

kilo/sakana/sakana-namazu

kilo/stealth/glyph-cluster

kilo/stepfun/step-3.7-flash

kilo/stepfun/step-5-preview

kilo/tencent/hy3

kilo/tencent/hy4

kilo/tencent/hy4-flash

kilo/tencent/hy4-preview

kilo/thinkingmachines/inkling

kilo/thinkingmachines/inkling-2-mini

kilo/thinkingmachines/inkling-2-small

kilo/thinkingmachines/inkling-small

kilo/typesafe/jev-router

kilo/upstage/solar-mini-4-5

kilo/upstage/solar-mini4

kilo/upstage/solar-pro-4-contributor

kilo/upstage/solar-pro4

kilo/x-ai/grok-4.20

kilo/x-ai/grok-4.20-multi-agent-beta

kilo/x-ai/grok-4.20-non-reasoning

kilo/x-ai/grok-4.20-non-reasoning-beta

kilo/x-ai/grok-4.20-reasoning

kilo/x-ai/grok-4.20-reasoning-beta

kilo/x-ai/grok-4.3

kilo/x-ai/grok-4.5

kilo/x-ai/grok-4.6

kilo/x-ai/grok-4.7

kilo/xiaomi/mimo-v2.6-flash

kilo/xiaomi/mimo-v2.6-flash-mopd

kilo/xiaomi/mimo-v2.6-pro

kilo/xiaomi/mimo-v2.6-pro-ultraspeed

kilo/z-ai/glm-4.5

kilo/z-ai/glm-4.5-air

kilo/z-ai/glm-4.5v

kilo/z-ai/glm-4.6

kilo/z-ai/glm-4.6v

kilo/z-ai/glm-4.7

kilo/z-ai/glm-4.7-flash

kilo/z-ai/glm-4.7-flashx

kilo/z-ai/glm-5

kilo/z-ai/glm-5-turbo

kilo/z-ai/glm-5.1

kilo/z-ai/glm-5.2

kilo/z-ai/glm-5.2-fast

kilo/z-ai/glm-5.3

kilo/z-ai/glm-5.3-fast

kilo/z-ai/glm-5.3-flash

kilo/z-ai/glm-5.3-flashx

kilo/z-ai/glm-5.3-flashx-legal

kilo/z-ai/glm-5.3-prime

kilo/z-ai/glm-5v-turbo

C:\Users\MADAME TITI>kilo --help

INFO  2026-11-28T15:16:03 +197ms service=default version=7.8.18 command=--help process_role=main run_id=28e1e0d6-777e-4929-b485-77da276d77fc opencode

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

Commands:

  kilo completion          generate shell completion script

  kilo acp                 start ACP (Agent Client Protocol) server

  kilo mcp                 manage MCP (Model Context Protocol) servers

  kilo [project]           start kilo tui                                                  [default]

  kilo attach <url>        attach to a running kilo server

  kilo run [message..]     run kilo with a message

  kilo debug               debugging and troubleshooting tools

  kilo auth                manage AI providers and credentials                  [aliases: providers]

  kilo agent               manage agents

  kilo upgrade [target]    upgrade kilo to the latest or a specific version

  kilo uninstall           uninstall kilo and remove all related files

  kilo serve               starts a headless kilo server

  kilo models [provider]   list all available models

  kilo stats               show token usage and cost statistics

  kilo export [sessionID]  export session data as JSON

  kilo import <file>       import session data from JSON file or URL

  kilo github              manage GitHub agent

  kilo pr                  manage pull requests

  kilo session             manage sessions

  kilo plugin <module>     install plugin and update config                          [aliases: plug]

  kilo db                  database tools

  kilo console             open or stop the local Kilo Console (deprecated)

  kilo cloud               run Cloud Agent tasks

  kilo roll-call <filter>  batch-test text models matching a filter for connectivity and latency

  kilo profile             show Kilo account profile

  kilo auto                custom auto routers: register client models and run client evals

  kilo remote              enable remote connection for real-time session relay

  kilo daemon              manage the local kilo daemon

  kilo config              configuration tools

  kilo worktree            manage git worktrees

  kilo help [command]      show full CLI reference

Positionals:

  project  path to start kilo in                                                            [string]

Options:

  -h, --help          show help                                                            [boolean]

  -v, --version       show version number                                                  [boolean]

      --print-logs    print logs to stderr                                                 [boolean]

      --log-level     log level                 [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure          run without external plugins                                         [boolean]

      --port          port to listen on                                        [number] [default: 0]

      --hostname      hostname to listen on                          [string] [default: "127.0.0.1"]

      --mdns          enable mDNS service discovery (defaults hostname to 0.0.0.0)

                                                                          [boolean] [default: false]

      --mdns-domain   custom domain name for mDNS service (default: kilo.local)

                                                                    [string] [default: "kilo.local"]

      --cors          additional domains to allow for CORS                     [array] [default: []]

  -m, --model         model to use in the format of provider/model                          [string]

  -c, --continue      continue the last session                                            [boolean]

  -s, --session       session id to continue                                                [string]

      --fork          fork the session when continuing (use with --continue or --session)  [boolean]

      --cloud-fork    fetch session from cloud and continue locally (use with --session)   [boolean]

      --worktree      create (or reuse) a git worktree with this name and start kilo there  [string]

      --prompt        prompt to use                                                         [string]

      --agent         agent to use                                                          [string]

      --auto          auto-approve permissions that are not explicitly denied (dangerous!)

                                                                          [boolean] [default: false]

      --mini          start the minimal interactive interface             [boolean] [default: false]

      --no-replay     disable mini session history replay on resume and after resize       [boolean]

      --replay-limit  cap visible mini replay to the newest N messages                      [number]

C:\Users\MADAME TITI>

ANNEXE 17 — Conversations copiées - fichier 8

    prompt to use                                                         [string]

      --agent         agent to use                                                          [string]

      --auto          auto-approve permissions that are not explicitly denied (dangerous!)

                                                                          [boolean] [default: false]

      --mini          start the minimal interactive interface             [boolean] [default: false]

      --no-replay     disable mini session history replay on resume and after resize       [boolean]

      --replay-limit  cap visible mini replay to the newest N messages                      [number]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>kilo mcp --help

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo mcp

manage MCP (Model Context Protocol) servers

Commands:

  kilo mcp add [name]     add an MCP server

  kilo mcp list           list MCP servers and their status                            [aliases: ls]

  kilo mcp auth [name]    authenticate with an OAuth-enabled MCP server

  kilo mcp logout [name]  remove OAuth credentials for an MCP server

  kilo mcp debug <name>   debug OAuth connection for an MCP server

Options:

  -h, --help        show help                                                              [boolean]

  -v, --version     show version number                                                    [boolean]

      --print-logs  print logs to stderr                                                   [boolean]

      --log-level   log level                   [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure        run without external plugins                                           [boolean]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>C:\Users\MADAME TITI>cd /d C:\NO_LIMITS_MEDIA_NETWORK\postiz

'C:\Users\MADAME' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>C:\NO_LIMITS_MEDIA_NETWORK\postiz>dir

'C:\NO_LIMITS_MEDIA_NETWORK\postiz' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz> Le volume dans le lecteur C s’appelle Windows_11_Pro

'Le' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz> Le numéro de série du volume est 5CA8-CE79

'Le' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz> Répertoire de C:\NO_LIMITS_MEDIA_NETWORK\postiz

'Répertoire' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>27/11/2026  02:11    <DIR>          .

Accès refusé.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>27/11/2026  01:56    <DIR>          ..

Accès refusé.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>27/11/2026  02:31               151 .env

'27' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>27/11/2026  02:16               113 .env.txt

'27' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>26/11/2026  21:02                 7 .gitignore

'26' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>26/11/2026  21:02             4 988 docker-compose.dev.yaml

'26' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>27/11/2026  22:03             9 623 docker-compose.yaml

'27' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>26/11/2026  21:02    <DIR>          dynamicconfig

Accès refusé.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>27/11/2026  02:02               284 env.example

'27' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>26/11/2026  21:02            35 139 LICENSE

'26' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>26/11/2026  21:02             1 145 README.md

'26' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>               8 fichier(s)           51 450 octets

'8' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>               3 Rép(s)  216 577 503 232 octets libres

'3' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>C:\NO_LIMITS_MEDIA_NETWORK\postiz>kilo --help

'C:\NO_LIMITS_MEDIA_NETWORK\postiz' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>INFO  2026-11-28T16:46:19 +127ms service=default version=7.8.18 command=--help process_role=main run_id=55d9634f-6697-4919-9685-a4fb8e0cc561 opencode

'INFO' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz> ██  ██ ████   ██  ██   ███      ████ ██     ████

'██' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz> ████     ██   ██     ██  ██   ██     ██       ██

'████' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz> ██  ██ ██████ ██████   ██       ████ ██████ ██████

'██' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>Commands:

'Commands:' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo completion          generate shell completion script

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo generate

Options:

  -h, --help        show help                                                              [boolean]

  -v, --version     show version number                                                    [boolean]

      --print-logs  print logs to stderr                                                   [boolean]

      --log-level   log level                   [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure        run without external plugins                                           [boolean]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo acp                 start ACP (Agent Client Protocol) server

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo acp

start ACP (Agent Client Protocol) server

Options:

  -h, --help         show help                                                             [boolean]

  -v, --version      show version number                                                   [boolean]

      --print-logs   print logs to stderr                                                  [boolean]

      --log-level    log level                  [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure         run without external plugins                                          [boolean]

      --port         port to listen on                                         [number] [default: 0]

      --hostname     hostname to listen on                           [string] [default: "127.0.0.1"]

      --mdns         enable mDNS service discovery (defaults hostname to 0.0.0.0)

                                                                          [boolean] [default: false]

      --mdns-domain  custom domain name for mDNS service (default: kilo.local)

                                                                    [string] [default: "kilo.local"]

      --cors         additional domains to allow for CORS                      [array] [default: []]

      --cwd          working directory       [string] [default: "C:\NO_LIMITS_MEDIA_NETWORK\postiz"]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo mcp                 manage MCP (Model Context Protocol) servers

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo mcp

manage MCP (Model Context Protocol) servers

Commands:

  kilo mcp add [name]     add an MCP server

  kilo mcp list           list MCP servers and their status                            [aliases: ls]

  kilo mcp auth [name]    authenticate with an OAuth-enabled MCP server

  kilo mcp logout [name]  remove OAuth credentials for an MCP server

  kilo mcp debug <name>   debug OAuth connection for an MCP server

Options:

  -h, --help        show help                                                              [boolean]

  -v, --version     show version number                                                    [boolean]

      --print-logs  print logs to stderr                                                   [boolean]

      --log-level   log level                   [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure        run without external plugins                                           [boolean]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo [project]           start kilo tui                                                  [default]

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

Commands:

  kilo completion          generate shell completion script

  kilo acp                 start ACP (Agent Client Protocol) server

  kilo mcp                 manage MCP (Model Context Protocol) servers

  kilo [project]           start kilo tui                                                  [default]

  kilo attach <url>        attach to a running kilo server

  kilo run [message..]     run kilo with a message

  kilo debug               debugging and troubleshooting tools

  kilo auth                manage AI providers and credentials                  [aliases: providers]

  kilo agent               manage agents

  kilo upgrade [target]    upgrade kilo to the latest or a specific version

  kilo uninstall           uninstall kilo and remove all related files

  kilo serve               starts a headless kilo server

  kilo models [provider]   list all available models

  kilo stats               show token usage and cost statistics

  kilo export [sessionID]  export session data as JSON

  kilo import <file>       import session data from JSON file or URL

  kilo github              manage GitHub agent

  kilo pr                  manage pull requests

  kilo session             manage sessions

  kilo plugin <module>     install plugin and update config                          [aliases: plug]

  kilo db                  database tools

  kilo console             open or stop the local Kilo Console (deprecated)

  kilo cloud               run Cloud Agent tasks

  kilo roll-call <filter>  batch-test text models matching a filter for connectivity and latency

  kilo profile             show Kilo account profile

  kilo auto                custom auto routers: register client models and run client evals

  kilo remote              enable remote connection for real-time session relay

  kilo daemon              manage the local kilo daemon

  kilo config              configuration tools

  kilo worktree            manage git worktrees

  kilo help [command]      show full CLI reference

Positionals:

  project  path to start kilo in                                                            [string]

Options:

  -h, --help          show help                                                            [boolean]

  -v, --version       show version number                                                  [boolean]

      --print-logs    print logs to stderr                                                 [boolean]

      --log-level     log level                 [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure          run without external plugins                                         [boolean]

      --port          port to listen on                                        [number] [default: 0]

      --hostname      hostname to listen on                          [string] [default: "127.0.0.1"]

      --mdns          enable mDNS service discovery (defaults hostname to 0.0.0.0)

                                                                          [boolean] [default: false]

      --mdns-domain   custom domain name for mDNS service (default: kilo.local)

                                                                    [string] [default: "kilo.local"]

      --cors          additional domains to allow for CORS                     [array] [default: []]

  -m, --model         model to use in the format of provider/model                          [string]

  -c, --continue      continue the last session                                            [boolean]

  -s, --session       session id to continue                                                [string]

      --fork          fork the session when continuing (use with --continue or --session)  [boolean]

      --cloud-fork    fetch session from cloud and continue locally (use with --session)   [boolean]

      --worktree      create (or reuse) a git worktree with this name and start kilo there  [string]

      --prompt        prompt to use                                                         [string]

      --agent         agent to use                                                          [string]

      --auto          auto-approve permissions that are not explicitly denied (dangerous!)

                                                                          [boolean] [default: false]

      --mini          start the minimal interactive interface             [boolean] [default: false]

      --no-replay     disable mini session history replay on resume and after resize       [boolean]

      --replay-limit  cap visible mini replay to the newest N messages                      [number]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo attach <url>        attach to a running kilo server

Le fichier spécifié est introuvable.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo run [message..]     run kilo with a message

> code · google/gemini-3-pro-image

[17:47:26.176] INFO (#34219): MCP OAuth automatic invalidation {

  server: "linear",

  type: "tokens",

  scope: "tokens",

  binding: "request",

  outcome: "cleared",

}

Error: Your authentication token is invalid. Please sign in again.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo debug               debugging and troubleshooting tools

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo debug

debugging and troubleshooting tools

Commands:

  kilo debug config        show resolved configuration

  kilo debug lsp           LSP debugging utilities

  kilo debug rg            ripgrep debugging utilities

  kilo debug file          file system debugging utilities

  kilo debug scrap         list all known projects

  kilo debug skill         list all available skills

  kilo debug snapshot      snapshot debugging utilities

  kilo debug startup       print startup timing

  kilo debug agent <name>  show agent configuration details

  kilo debug v2            debug v2 catalog and built-in plugins

  kilo debug info          show debug information

  kilo debug paths         show global paths (data, config, cache, state)

  kilo debug wait          wait indefinitely (for debugging)

Options:

  -h, --help        show help                                                              [boolean]

  -v, --version     show version number                                                    [boolean]

      --print-logs  print logs to stderr                                                   [boolean]

      --log-level   log level                   [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure        run without external plugins                                           [boolean]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo auth                manage AI providers and credentials                  [aliases: providers]

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo auth

manage AI providers and credentials

Commands:

  kilo auth list               list providers and credentials                          [aliases: ls]

  kilo auth login [url]        log in to a provider

  kilo auth logout [provider]  log out from a configured provider

Options:

  -h, --help        show help                                                              [boolean]

  -v, --version     show version number                                                    [boolean]

      --print-logs  print logs to stderr                                                   [boolean]

      --log-level   log level                   [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure        run without external plugins                                           [boolean]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo agent               manage agents

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo agent

manage agents

Commands:

  kilo agent create  create a new agent

  kilo agent list    list all available agents

Options:

  -h, --help        show help                                                              [boolean]

  -v, --version     show version number                                                    [boolean]

      --print-logs  print logs to stderr                                                   [boolean]

      --log-level   log level                   [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure        run without external plugins                                           [boolean]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo upgrade [target]    upgrade kilo to the latest or a specific version

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo upgrade [target]

upgrade kilo to the latest or a specific version

Positionals:

  target  version to upgrade to, for ex '0.1.48' or 'v0.1.48'                               [string]

Options:

  -h, --help        show help                                                              [boolean]

  -v, --version     show version number                                                    [boolean]

      --print-logs  print logs to stderr                                                   [boolean]

      --log-level   log level                   [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure        run without external plugins                                           [boolean]

  -m, --method      installation method to use

                  [string] [choices: "curl", "npm", "yarn", "pnpm", "bun", "brew", "choco", "scoop"]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo uninstall           uninstall kilo and remove all related files

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo uninstall

uninstall kilo and remove all related files

Options:

  -h, --help         show help                                                             [boolean]

  -v, --version      show version number                                                   [boolean]

      --print-logs   print logs to stderr                                                  [boolean]

      --log-level    log level                  [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure         run without external plugins                                          [boolean]

  -c, --keep-config  keep configuration files                             [boolean] [default: false]

  -d, --keep-data    keep session data and snapshots                      [boolean] [default: false]

      --dry-run      show what would be removed without removing          [boolean] [default: false]

  -f, --force        skip confirmation prompts                            [boolean] [default: false]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo serve               starts a headless kilo server

 ██  ██ ████   ██  ██   ███      ████ ██     ████

 ████     ██   ██     ██  ██   ██     ██       ██

 ██  ██ ██████ ██████   ██       ████ ██████ ██████

kilo serve

starts a headless kilo server

Options:

  -h, --help         show help                                                             [boolean]

  -v, --version      show version number                                                   [boolean]

      --print-logs   print logs to stderr                                                  [boolean]

      --log-level    log level                  [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

      --pure         run without external plugins                                          [boolean]

      --port         port to listen on                                         [number] [default: 0]

      --hostname     hostname to listen on                           [string] [default: "127.0.0.1"]

      --mdns         enable mDNS service discovery (defaults hostname to 0.0.0.0)

                                                                          [boolean] [default: false]

      --mdns-domain  custom domain name for mDNS service (default: kilo.local)

                                                                    [string] [default: "kilo.local"]

      --cors         additional domains to allow for CORS                      [array] [default: []]

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo models [provider]   list all available models

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo stats               show token usage and cost statistics

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo export [sessionID]  export session data as JSON

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo import <file>       import session data from JSON file or URL

Le fichier spécifié est introuvable.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo github              manage GitHub agent

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo pr                  manage pull requests

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo session             manage sessions

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo plugin <module>     install plugin and update config                          [aliases: plug]

Le fichier spécifié est introuvable.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo db                  database tools

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo console             open or stop the local Kilo Console (deprecated)

^C

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo cloud               run Cloud Agent tasks

^C

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo roll-call <filter>  batch-test text models matching a filter for connectivity and latency

Le fichier spécifié est introuvable.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo profile             show Kilo account profile

^C

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo auto                custom auto routers: register client models and run client evals

^C

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo remote              enable remote connection for real-time session relay

^C

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo daemon              manage the local kilo daemon

^C

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo config              configuration tools

^C

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo worktree            manage git worktrees

^C

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  kilo help [command]      show full CLI reference

^C

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>Positionals:

'Positionals:' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  project  path to start kilo in                                                            [string]

'project' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>Options:

'Options:' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  -h, --help          show help                                                            [boolean]

'-h' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  -v, --version       show version number                                                  [boolean]

'-v' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --print-logs    print logs to stderr                                                 [boolean]

'--print-logs' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --log-level     log level                 [string] [choices: "DEBUG", "INFO", "WARN", "ERROR"]

'--log-level' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --pure          run without external plugins                                         [boolean]

'--pure' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --port          port to listen on                                        [number] [default: 0]

'--port' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --hostname      hostname to listen on                          [string] [default: "127.0.0.1"]

'--hostname' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --mdns          enable mDNS service discovery (defaults hostname to 0.0.0.0)

'--mdns' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>                                                                          [boolean] [default: false]

'[boolean]' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --mdns-domain   custom domain name for mDNS service (default: kilo.local)

'--mdns-domain' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>                                                                    [string] [default: "kilo.local"]

'[string]' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --cors          additional domains to allow for CORS                     [array] [default: []]

'--cors' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  -m, --model         model to use in the format of provider/model                          [string]

'-m' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  -c, --continue      continue the last session                                            [boolean]

'-c' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>  -s, --session       session id to continue                                                [string]

'-s' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --fork          fork the session when continuing (use with --continue or --session)  [boolean]

'--fork' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --cloud-fork    fetch session from cloud and continue locally (use with --session)   [boolean]

'--cloud-fork' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --worktree      create (or reuse) a git worktree with this name and start kilo there  [string]

'--worktree' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --prompt        prompt to use                                                         [string]

'--prompt' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --agent         agent to use                                                          [string]

'--agent' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --auto          auto-approve permissions that are not explicitly denied (dangerous!)

'--auto' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>                                                                          [boolean] [default: false]

'[boolean]' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --mini          start the minimal interactive interface             [boolean] [default: false]

'--mini' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --no-replay     disable mini session history replay on resume and after resize       [boolean]

'--no-replay' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>      --replay-limit  cap visible mini replay to the newest N messages                      [number]

'--replay-limit' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>C:\NO_LIMITS_MEDIA_NETWORK\postiz>kilo mcp --help

'C:\NO_LIMITS_MEDIA_NETWORK\postiz' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz> ██  ██ ████   ██  ██   ███      ████ ██     ████

'██' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz> ████     ██   ██     ██  ██   ██     ██       ██

'████' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz> ██  ██ ██████ ██████   ██       ████ ██████ ██████

'██' n’est pas reconnu en tant que commande interne

ou externe, un programme exécutable ou un fichier de commandes.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>kilo mcp

^CTerminer le programme de commandes (O/N) ? O

C:\NO_LIMITS_MEDIA_NETWORK\postiz>cd /d C:\NO_LIMITS_MEDIA_NETWORK

C:\NO_LIMITS_MEDIA_NETWORK>

ANNEXE 18 — Conversations copiées - fichier 9

\postiz>cd /d C:\NO_LIMITS_MEDIA_NETWORK\postizkilo mcp list

Le chemin d’accès spécifié est introuvable.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>kilo mcp list

T  MCP Servers

|

•  ✓ notion connected

|      https://mcp.notion.com/mcp

|

•  ⚠ linear needs authentication

|      https://mcp.linear.app/mcp

|

•  ✗ unity failed

|      MCP error -32000: Connection closed

|      npx -y unity-open-mcp@1.5.0 --project-from-cwd

|

•  ✓ supabase connected

|      https://mcp.supabase.com/mcp

|

•  ✗ postiz-cloud failed

|      Failed to get tools

|      https://mcp.postiz.com/mcp-oauth-dynamic

|

—  5 server(s)

C:\NO_LIMITS_MEDIA_NETWORK\postiz>powershell -NoProfile -ExecutionPolicy Bypass -Command "$d=Join-Path $env:USERPROFILE '.config\kilo'; New-Item -ItemType Directory -Force -Path $d | Out-Null; $f=Join-Path $d 'kilo.json'; if(Test-Path $f){$j=Get-Content $f -Raw | ConvertFrom-Json}else{$j=[pscustomobject]@{}}; if(-not $j.PSObject.Properties['mcp']){$j | Add-Member NoteProperty mcp ([pscustomobject]@{})}; $c=[pscustomobject]@{type='remote';url='http://127.0.0.1:4007/mcp';enabled=$true;timeout=30000;headers=[pscustomobject]@{Authorization='Bearer {env:POSTIZ_API_KEY}'}}; $j.mcp | Add-Member NoteProperty 'postiz-local' $c -Force; $j | ConvertTo-Json -Depth 40 | Set-Content $f -Encoding UTF8; Write-Host 'Configuration globale Postiz local ajoutee.'"

Configuration globale Postiz local ajoutee.

C:\NO_LIMITS_MEDIA_NETWORK\postiz>kilo mcp list

T  MCP Servers

|

•  ✗ postiz-local failed

|      SSE error: Non-200 status code (405)

|      http://127.0.0.1:4007/mcp

|

•  ✓ notion connected

|      https://mcp.notion.com/mcp

|

•  ⚠ linear needs authentication

|      https://mcp.linear.app/mcp

|

•  ✗ unity failed

|      MCP error -32000: Connection closed

|      npx -y unity-open-mcp@1.5.0 --project-from-cwd

|

•  ✓ supabase connected

|      https://mcp.supabase.com/mcp

|

•  ✓ postiz-cloud connected

|      https://mcp.postiz.com/mcp-oauth-dynamic

|

—  6 server(s)

C:\NO_LIMITS_MEDIA_NETWORK\postiz>curl.exe -i -X POST "http://127.0.0.1:4007/mcp" -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"initialize\",\"params\":{\"protocolVersion\":\"2025-11-25\",\"capabilities\":{},\"clientInfo\":{\"name\":\"kilo-test\",\"version\":\"1.0\"}}}"

HTTP/1.1 307 Temporary Redirect                                                                                         Server: nginx/1.22.1                                                                                                    Date: Sat, 28 Nov 2026 19:07:47 GMT                                                                                     Transfer-Encoding: chunked                                                                                              Connection: keep-alive

Document-Policy: js-profiling

location: /auth

/auth

C:\NO_LIMITS_MEDIA_NETWORK\postiz>powershell -NoProfile -Command "$k=[Environment]::GetEnvironmentVariable('POSTIZ_API_KEY','User'); if(!$k){Write-Host 'CLE INTROUVABLE'; exit 1}; $h=@{Authorization='Bearer '+$k}; $b=@{jsonrpc='2.0';id=1;method='initialize';params=@{protocolVersion='2025-11-25';capabilities=@{};clientInfo=@{name='kilo-test';version='1.0'}}}|ConvertTo-Json -Depth 8; try{$r=Invoke-WebRequest -Uri 'http://127.0.0.1:4007/mcp' -Method POST -Headers $h -ContentType 'application/json' -Body $b -UseBasicParsing; Write-Host ('HTTP '+[int]$r.StatusCode); $r.Content}catch{if($_.Exception.Response){Write-Host ('HTTP '+[int]$_.Exception.Response.StatusCode); $s=New-Object IO.StreamReader($_.Exception.Response.GetResponseStream()); $s.ReadToEnd()}else{Write-Host $_.Exception.Message}}"

HTTP 200

<!DOCTYPE html><html><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><link rel="preload" as="image" href="/auth/avatars/iorn.jpg"/><link rel="preload" as="image" href="/auth/avatars/david.jpg"/><link rel="preload" as="image" href="/auth/avatars/serge.jpeg"/><link rel="preload" as="image" href="/auth/avatars/anica.jpg"/><link rel="preload" as="image" href="/auth/avatars/josh.jpg"/><link rel="preload" as="image" href="/auth/avatars/vince.jpeg"/><link rel="stylesheet" href="/_next/static/chunks/1fe9h6f4dnnt7.css" data-precedence="next"/><link rel="stylesheet" href="/_next/static/chunks/00cmi7ps0sp40.css" data-precedence="next"/><link rel="stylesheet" href="/_next/static/chunks/3n314qpkhbf-r.css" data-precedence="next"/><link rel="preload" as="script" fetchPriority="low" href="/_next/static/chunks/0o3qe1423s8l-.js"/><script src="/_next/static/chunks/2eobm9nb-6v7a.js" async=""></script><script src="/_next/static/chunks/0rykep33j217q.js" async=""></script><script src="/_next/static/chunks/2jayfbaoc8ecf.js" async=""></script><script src="/_next/static/chunks/05j6w5-2a4inr.js" async=""></script><script src="/_next/static/chunks/turbopack-3yv6cmuran_d1.js" async=""></script><script src="/_next/static/chunks/2vvkxrb7z-sze.js" async=""></script><script src="/_next/static/chunks/39jrs9t0yxaol.js" async=""></script><script src="/_next/static/chunks/2r02cygc-ws9m.js" async=""></script><script src="/_next/static/chunks/2tu6wwg06z6gh.js" async=""></script><script src="/_next/static/chunks/1k1d8ti2klore.js" async=""></script><script src="/_next/static/chunks/1hpms234jwjno.js" async=""></script><script src="/_next/static/chunks/3aj3xsa-_lm-k.js" async=""></script><script src="/_next/static/chunks/1x9xbnm-0k1mn.js" async=""></script><script src="/_next/static/chunks/0gggx5rafxfsp.js" async=""></script><script src="/_next/static/chunks/0mrjct0cw7g41.js" async=""></script><script src="/_next/static/chunks/3bc-xcp_cyz1g.js" async=""></script><script src="/_next/static/chunks/0nikur9l0jaxp.js" async=""></script><script src="/_next/static/chunks/1zgkm4a_fb2o0.js" async=""></script><script src="/_next/static/chunks/1a6pmiuvl65sz.js" async=""></script><script src="/_next/static/chunks/25vl88u1c9alb.js" async=""></script><script src="/_next/static/chunks/1s2ibke2v8h1f.js" async=""></script><title>Postiz Register</title><meta name="next-size-adjust" content=""/><link rel="icon" href="/favicon.ico" sizes="any"/><script src="/_next/static/chunks/0cz1d0mv5g_q7.js" noModule=""></script></head><body class="euIdgW_className dark text-primary !bg-primary"><div hidden=""><!--$--><!--/$--></div><!--$!--><template data-dgst=""></template><!--/$--><div><div class="transition-all w-full"><div class="bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white"><div class="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]"><div class="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white"><svg width="101" height="33" viewBox="0 0 101 33" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="22" x="8" y="3" fill="black"></rect><path d="M41.7953 5.76801V8.00208C42.1329 7.64463 42.5598 7.34675 43.0761 7.10845C43.5925 6.85029 44.218 6.72121 44.9528 6.72121C45.6279 6.72121 46.2634 6.85029 46.8592 7.10845C47.4748 7.36661 48.0109 7.78364 48.4677 8.35953C48.9443 8.91556 49.3216 9.66025 49.5996 10.5936C49.8776 11.5269 50.0166 12.6589 50.0166 13.9894C50.0166 14.9426 49.9273 15.8958 49.7486 16.849C49.5897 17.8022 49.3017 18.6561 48.8847 19.4107C48.4677 20.1653 47.9017 20.781 47.1868 21.2576C46.4918 21.7143 45.618 21.9427 44.5655 21.9427C43.8109 21.9427 43.2151 21.8434 42.7783 21.6448C42.3414 21.4264 42.0137 21.1781 41.7953 20.9001V28.1385L37.5059 29.2108V5.76801H41.7953ZM43.1357 19.3512C43.652 19.3512 44.0889 19.1824 44.4464 18.8448C44.8038 18.4873 45.0818 18.0306 45.2804 17.4745C45.4989 16.9185 45.6478 16.3029 45.7272 15.6277C45.8265 14.9327 45.8762 14.2475 45.8762 13.5724C45.8762 12.4801 45.7769 11.6163 45.5783 10.9808C45.3996 10.3454 45.1811 9.8787 44.923 9.58082C44.6648 9.26309 44.4067 9.0645 44.1485 8.98507C43.9102 8.90563 43.7215 8.86592 43.5825 8.86592C43.2251 8.86592 42.8776 8.995 42.54 9.25316C42.2024 9.49146 41.9541 9.85884 41.7953 10.3553V18.666C41.8946 18.8249 42.0534 18.9838 42.2719 19.1426C42.4903 19.2816 42.7783 19.3512 43.1357 19.3512Z" fill="currentColor"></path><path d="M69.9378 5.94673C70.4343 7.85314 70.8711 9.41202 71.2484 10.6234C71.6258 11.8149 71.9435 12.8177 72.2016 13.6319C72.4797 14.4461 72.6882 15.161 72.8272 15.7766C72.9861 16.3923 73.0655 17.0774 73.0655 17.832C73.4031 17.6135 73.7307 17.3852 74.0485 17.1469C74.3662 16.8887 74.6343 16.6504 74.8527 16.432H76.1038C75.5676 17.2462 75.0017 17.9213 74.4059 18.4575C73.8102 18.9738 73.2343 19.4306 72.6783 19.8278C72.3208 20.6022 71.7747 21.1483 71.0399 21.4661C70.3052 21.7838 69.5406 21.9427 68.7463 21.9427C67.8527 21.9427 67.0881 21.8235 66.4526 21.5852C65.8172 21.3271 65.2909 20.9895 64.8739 20.5724C64.4767 20.1356 64.1789 19.6391 63.9803 19.0831C63.7817 18.527 63.6824 17.9412 63.6824 17.3256C63.6824 16.6504 63.8413 16.1242 64.159 15.7469C64.4966 15.3497 64.8838 15.1511 65.3207 15.1511C66.5321 15.1511 67.1378 15.6376 67.1378 16.6107C67.1378 16.9284 67.0285 17.1965 66.8101 17.415C66.5917 17.6334 66.3136 17.7426 65.976 17.7426C65.8172 17.7426 65.6484 17.7228 65.4697 17.683C65.3108 17.6235 65.1817 17.5142 65.0824 17.3554C65.2413 18.0504 65.4994 18.5965 65.8569 18.9937C66.2342 19.3909 66.7108 19.5895 67.2867 19.5895C67.7832 19.5895 68.1505 19.4703 68.3888 19.232C68.6271 18.9738 68.7463 18.537 68.7463 17.9213C68.7463 17.266 68.6867 16.6802 68.5676 16.1639C68.4683 15.6277 68.3094 15.0419 68.091 14.4064C67.8725 13.7709 67.6044 13.0163 67.2867 12.1426C66.969 11.2489 66.6115 10.0971 66.2143 8.68719C65.2214 10.812 63.9108 12.1723 62.2824 12.7681C62.2824 12.927 62.2824 13.0858 62.2824 13.2447C62.3022 13.3837 62.3122 13.5326 62.3122 13.6915C62.3122 14.8433 62.2129 15.9256 62.0143 16.9384C61.8157 17.9313 61.4781 18.805 61.0015 19.5597C60.5448 20.2944 59.949 20.8802 59.2143 21.3171C58.4795 21.7342 57.5759 21.9427 56.5036 21.9427C55.7688 21.9427 55.0639 21.8335 54.3887 21.615C53.7333 21.3767 53.1475 20.9994 52.6312 20.4831C52.1149 19.9469 51.6979 19.2519 51.3801 18.3979C51.0823 17.5242 50.9333 16.4618 50.9333 15.2107C50.9333 14.3568 51.0227 13.4433 51.2014 12.4702C51.3801 11.4773 51.7078 10.5539 52.1844 9.69997C52.661 8.84606 53.3064 8.14109 54.1206 7.58505C54.9546 7.00916 56.0171 6.72121 57.3079 6.72121C58.6384 6.72121 59.7008 7.07866 60.4951 7.79356C61.3093 8.50847 61.8554 9.66025 62.1334 11.2489C62.8285 11.0901 63.454 10.6135 64.0101 9.81912C64.586 9.00493 65.1321 7.91271 65.6484 6.54249L69.9378 5.94673ZM57.3376 19.1426C57.7547 19.1426 58.1121 19.0036 58.41 18.7256C58.7277 18.4277 58.9859 18.0306 59.1845 17.5341C59.3831 17.0178 59.5221 16.4121 59.6015 15.7171C59.7008 15.022 59.7504 14.2674 59.7504 13.4532V13.066C58.9561 12.8872 58.5589 12.3014 58.5589 11.3085C58.5589 10.673 58.8171 10.256 59.3334 10.0574C59.115 9.42195 58.8469 9.00493 58.5291 8.80634C58.2313 8.60776 57.9731 8.50847 57.7547 8.50847C57.3178 8.50847 56.9405 8.71698 56.6227 9.13401C56.3249 9.53117 56.0766 10.0475 55.8781 10.683C55.6795 11.2986 55.5305 11.9837 55.4312 12.7383C55.3518 13.4929 55.3121 14.2178 55.3121 14.9128C55.3121 15.8064 55.3717 16.5313 55.4908 17.0873C55.6298 17.6433 55.7986 18.0703 55.9972 18.3682C56.1958 18.666 56.4142 18.8745 56.6525 18.9937C56.8908 19.093 57.1192 19.1426 57.3376 19.1426Z" fill="currentColor"></path><path d="M78.797 2.16371V6.87015H80.6141V8.06165H78.797V16.9979C78.797 17.832 78.9063 18.388 79.1247 18.666C79.363 18.9242 79.7701 19.0533 80.346 19.0533C80.9219 19.0533 81.3985 18.805 81.7758 18.3086C82.173 17.8121 82.4013 17.1866 82.4609 16.432H83.712C83.5531 17.6433 83.2751 18.6164 82.8779 19.3512C82.4808 20.0661 82.034 20.6221 81.5375 21.0193C81.041 21.3966 80.5347 21.6448 80.0183 21.7639C79.502 21.8831 79.0453 21.9427 78.6481 21.9427C77.119 21.9427 76.0467 21.5256 75.431 20.6916C74.8154 19.8377 74.5076 18.7157 74.5076 17.3256V8.06165H73.5544V6.87015H74.5076V2.75946L78.797 2.16371Z" fill="currentColor"></path><path d="M82.1214 2.9084C82.1214 2.25307 82.3498 1.69704 82.8065 1.24029C83.2632 0.763692 83.8193 0.525391 84.4746 0.525391C85.1299 0.525391 85.686 0.763692 86.1427 1.24029C86.6193 1.69704 86.8576 2.25307 86.8576 2.9084C86.8576 3.56373 86.6193 4.11976 86.1427 4.5765C85.686 5.03325 85.1299 5.26162 84.4746 5.26162C83.8193 5.26162 83.2632 5.03325 82.8065 4.5765C82.3498 4.11976 82.1214 3.56373 82.1214 2.9084ZM86.7385 6.87015V16.9979C86.7385 17.832 86.8477 18.388 87.0661 18.666C87.3044 18.9242 87.7115 19.0533 88.2874 19.0533C88.5456 19.0533 88.7342 19.0334 88.8534 18.9937C88.9924 18.954 89.1115 18.9143 89.2108 18.8745C89.2307 18.9738 89.2406 19.0731 89.2406 19.1724C89.2406 19.2717 89.2406 19.371 89.2406 19.4703C89.2406 19.9668 89.1513 20.3739 88.9725 20.6916C88.8137 21.0093 88.5952 21.2675 88.3172 21.4661C88.059 21.6448 87.7711 21.7639 87.4534 21.8235C87.1555 21.903 86.8675 21.9427 86.5895 21.9427C85.0604 21.9427 83.9881 21.5256 83.3725 20.6916C82.7569 19.8377 82.449 18.7157 82.449 17.3256V6.87015H86.7385ZM98.1471 19.0533C97.9088 19.0334 97.7301 18.954 97.6109 18.815C97.4918 18.6561 97.4322 18.4774 97.4322 18.2788C97.4322 18.0206 97.5414 17.7724 97.7599 17.5341C97.9783 17.2759 98.3358 17.1469 98.8322 17.1469C99.3883 17.1469 99.8053 17.3355 100.083 17.7128C100.361 18.0703 100.5 18.4972 100.5 18.9937C100.5 19.3114 100.441 19.6391 100.322 19.9767C100.202 20.2944 100.014 20.5923 99.7556 20.8703C99.4975 21.1285 99.1797 21.3469 98.8024 21.5256C98.4251 21.6845 97.9882 21.7639 97.4918 21.7639H89.2704L95.1088 8.47868H92.9045C92.4676 8.47868 92.1002 8.50847 91.8023 8.56804C91.5243 8.60776 91.3853 8.71698 91.3853 8.89571C91.3853 8.97514 91.4052 9.01486 91.4449 9.01486C91.5045 9.01486 91.564 9.03471 91.6236 9.07443C91.7031 9.11415 91.7626 9.19358 91.8023 9.31273C91.8619 9.43188 91.8917 9.6404 91.8917 9.93827C91.8917 10.3752 91.7527 10.6929 91.4747 10.8915C91.2165 11.0901 90.9187 11.1894 90.5811 11.1894C90.1839 11.1894 89.7966 11.0603 89.4193 10.8021C89.0619 10.5241 88.8832 10.1071 88.8832 9.55103C88.8832 9.25316 88.9427 8.95528 89.0619 8.6574C89.181 8.33967 89.3598 8.05172 89.5981 7.79356C89.8364 7.51555 90.1342 7.2971 90.4917 7.13824C90.8491 6.95951 91.2662 6.87015 91.7428 6.87015H99.9344L94.2449 19.4703C94.3641 19.4703 94.5329 19.4802 94.7513 19.5001C94.9698 19.5199 95.1981 19.5398 95.4364 19.5597C95.6946 19.5795 95.9428 19.5994 96.1811 19.6192C96.4393 19.6391 96.6677 19.649 96.8662 19.649C97.2237 19.649 97.5216 19.6093 97.7599 19.5299C98.018 19.4504 98.1471 19.2916 98.1471 19.0533Z" fill="currentColor"></path><path d="M5.02707 4.73535C5.04984 5.1031 5.08195 5.51796 5.11859 5.9915L6.44189 23.0906C6.5898 25.0018 6.66375 25.9574 7.09218 26.6586C7.46903 27.2753 8.03148 27.757 8.69889 28.0345C9.45764 28.3499 10.4132 28.2759 12.3244 28.128L25.4208 27.1145C26.6598 27.0186 27.4972 26.9538 28.124 26.8034C27.9138 27.2969 27.5895 27.7366 27.1746 28.0846C26.545 28.6126 25.6111 28.828 23.7433 29.2589L10.9438 32.2113C9.07597 32.6422 8.14206 32.8576 7.34479 32.6586C6.6435 32.4837 6.01561 32.0911 5.55111 31.5373C5.02305 30.9078 4.80762 29.9739 4.37678 28.106L0.521985 11.3946C0.0911391 9.52677 -0.124284 8.59286 0.0746573 7.79559C0.249651 7.0943 0.642167 6.46641 1.19595 6.00191C1.82552 5.47385 2.75943 5.25842 4.62725 4.82758L5.02707 4.73535Z" fill="#612BD3"></path><path d="M18.5599 14.4471C18.3196 14.7119 18.0123 14.8588 17.6378 14.8878C17.3786 14.9078 17.1659 14.8735 16.9998 14.785C16.8324 14.682 16.7083 14.5757 16.6274 14.4661L16.1615 8.43966C16.2489 8.07075 16.4083 7.79043 16.6397 7.5987C16.87 7.39257 17.1148 7.27949 17.374 7.25945C17.4748 7.25165 17.6138 7.26988 17.7911 7.31412C17.9827 7.35725 18.1811 7.48677 18.3861 7.7027C18.59 7.90423 18.7746 8.23039 18.9398 8.68117C19.1194 9.13084 19.2399 9.75168 19.3011 10.5437C19.3389 11.0333 19.3413 11.5329 19.3083 12.0424C19.2886 12.5365 19.2151 12.9913 19.0879 13.4067C18.975 13.821 18.799 14.1678 18.5599 14.4471Z" fill="white"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M6.10722 5.22211C6.00627 3.91762 5.95579 3.26537 6.1711 2.74748C6.36049 2.29192 6.68924 1.90802 7.11024 1.65079C7.58884 1.35836 8.24108 1.30788 9.54557 1.20693L24.0205 0.0867131C25.325 -0.0142411 25.9772 -0.0647182 26.4951 0.150593C26.9507 0.339986 27.3346 0.668737 27.5918 1.08973C27.8843 1.56833 27.9347 2.22058 28.0357 3.52507L29.4655 22.0008C29.5665 23.3052 29.617 23.9575 29.4016 24.4754C29.2123 24.9309 28.8835 25.3148 28.4625 25.5721C27.9839 25.8645 27.3317 25.915 26.0272 26.0159L11.5522 27.1362C10.2477 27.2371 9.59548 27.2876 9.0776 27.0723C8.62205 26.8829 8.23814 26.5541 7.98091 26.1331C7.68848 25.6545 7.63801 25.0023 7.53705 23.6978L6.10722 5.22211ZM16.0296 6.73324L15.9043 5.11323L12.7939 5.35371L14.1082 22.3531L17.1585 21.335L16.7527 16.0861C16.9267 16.2755 17.1782 16.4371 17.5072 16.571C17.8352 16.6905 18.2727 16.7291 18.8199 16.6868C19.5832 16.6278 20.204 16.4132 20.6824 16.0431C21.174 15.6574 21.5499 15.1792 21.81 14.6087C22.0701 14.0381 22.231 13.4027 22.2928 12.7026C22.369 12.0014 22.3803 11.3052 22.3269 10.614C22.2523 9.64915 22.088 8.83614 21.8341 8.17492C21.5802 7.5137 21.2648 6.99485 20.8881 6.61837C20.5246 6.22637 20.1124 5.95403 19.6515 5.80134C19.205 5.64754 18.737 5.58956 18.2474 5.62742C17.7146 5.66861 17.2682 5.79728 16.9083 6.01343C16.5472 6.21518 16.2543 6.45511 16.0296 6.73324Z" fill="white"></path></svg><div class="flex"><div class="text-center">Registration is disabled<br/><a class="underline hover:font-bold" href="/auth/login">Login instead</a></div><!--$--><!--/$--></div></div></div><div class="text-[36px] flex-1 pt-[88px] hidden lg:flex flex-col items-center"><div class="text-center">Over <span class="text-[42px] text-[#FC69FF]">20,000+</span> <!-- -->Entrepreneurs use<br/>Postiz To Grow Their Social Presence</div><div class="flex-1 relative w-full my-[30px] max-w-[850px]"><div class="absolute w-full h-full left-0 top-0 px-[40px] overflow-hidden"><div class="absolute w-full h-[120px] left-0 top-0 blackGradTopBg z-[100]"></div><div class="absolute w-full h-[120px] left-0 bottom-0 blackGradBottomBg z-[100]"></div><div class="flex justify-center gap-[12px]"><div class="flex flex-col animate-marqueeUp flex-1 gap-[12px]"><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/vincent.jpg" alt="Vincent L." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Vincent L.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Marketing Coordinator</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">The UI is friendly and the AI content assistant is surprisingly effective for professional tones. I especially like how it adjusts to different industries.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/dilini.jpeg" alt="Dilini R." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Dilini R.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">AI &amp; Tech Consultant</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">I just found out about Postiz, a tool for scheduling social media.<!-- --> <!-- -->

<!-- -->Exactly what I wish there was a few years back, I even thought of building one myself at one point, but didn&#x27;t have the time to. <!-- -->

<!-- -->What I like about it so far: <!-- -->

<!-- -->It connects to LinkedIn, X, Instagram, Facebook (and others) from one dashboard. <!-- -->

<!-- -->

<!-- -->Because it&#x27;s open-source, you can see how it works and even tweak it if you need to. <!-- -->

<!-- -->

<!-- -->I&#x27;ve used a few scheduling tools before and most of them are either expensive or try to be &quot;all-in-one marketing platforms.&quot; <!-- -->

<!-- -->

<!-- -->Postiz seems to focus on just doing one thing well. <!-- -->

<!-- -->

</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/johna.jpg" alt="Johannes D." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Johannes D.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">CEO</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">As a privacy-first company we appreciate being able to self-host Postiz! It brings all the core functionality of a social media scheduler plus a lot of AI to make things faster. It&#x27;s also very easy to deploy and use, great work!</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/george.jpg" alt="George B." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">George B.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Marketing Assistant</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">It&#x27;s so easy to jump in and start scheduling. I like that I can see all planned posts at a glance and edit them quickly if needed.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/maria.jpg" alt="Maria Camila A." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Maria Camila A.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Data Analyst</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">Postiz changed how we manage our social media presence by aggregating our platforms into one effective tool. Post scheduling, and AI post ideation are two of the many features that come with Postiz, and have made our management of social media simple and effective! Highly recommend</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/bart.jpg" alt="Bartolomeo H." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Bartolomeo H.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">CEO</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">It only takes 10 minutes to set up your X scheduling automation. <!-- -->

<!-- -->n8n + Postiz =🔥Never miss a day of posting again: <!-- -->

<!-- -->→ Easy to get started <!-- -->

<!-- -->→ Tutorial video included <!-- -->

<!-- -->→ Automated content creation <!-- -->

<!-- -->→ Multi-platform publishing <!-- -->

<!-- -->→ Self-hosted (no monthly fees) <!-- -->

<!-- -->→ Open-source (customize everything) <!-- -->

</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/henry.jpg" alt="Henry H." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Henry H.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Social Media Coordinator</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">The interface is clean and simple. I love how the AI assistant helps speed up caption writing without sounding generic. It&#x27;s really helpful when I&#x27;m on a tight schedule.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/andy.jpeg" alt="Andy C." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Andy C.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">AI Specialist</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">Manage all your social media accounts from a single place: Postiz, a really cool tool I recently discovered :D! <!-- -->

<!-- -->It comes with a bunch of cool tools for posting at specific times, posting across multiple platforms simultaneously, etc. And all of this can potentially be self-hosted for free; you just need a small server to configure everything ;D! It works really well :D!</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/vincent.jpg" alt="Vincent L." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Vincent L.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Marketing Coordinator</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">The UI is friendly and the AI content assistant is surprisingly effective for professional tones. I especially like how it adjusts to different industries.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/dilini.jpeg" alt="Dilini R." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Dilini R.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">AI &amp; Tech Consultant</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">I just found out about Postiz, a tool for scheduling social media.<!-- --> <!-- -->

<!-- -->Exactly what I wish there was a few years back, I even thought of building one myself at one point, but didn&#x27;t have the time to. <!-- -->

<!-- -->What I like about it so far: <!-- -->

<!-- -->It connects to LinkedIn, X, Instagram, Facebook (and others) from one dashboard. <!-- -->

<!-- -->

<!-- -->Because it&#x27;s open-source, you can see how it works and even tweak it if you need to. <!-- -->

<!-- -->

<!-- -->I&#x27;ve used a few scheduling tools before and most of them are either expensive or try to be &quot;all-in-one marketing platforms.&quot; <!-- -->

<!-- -->

<!-- -->Postiz seems to focus on just doing one thing well. <!-- -->

<!-- -->

</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/johna.jpg" alt="Johannes D." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Johannes D.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">CEO</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">As a privacy-first company we appreciate being able to self-host Postiz! It brings all the core functionality of a social media scheduler plus a lot of AI to make things faster. It&#x27;s also very easy to deploy and use, great work!</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/george.jpg" alt="George B." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">George B.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Marketing Assistant</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">It&#x27;s so easy to jump in and start scheduling. I like that I can see all planned posts at a glance and edit them quickly if needed.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/maria.jpg" alt="Maria Camila A." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Maria Camila A.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Data Analyst</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">Postiz changed how we manage our social media presence by aggregating our platforms into one effective tool. Post scheduling, and AI post ideation are two of the many features that come with Postiz, and have made our management of social media simple and effective! Highly recommend</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/bart.jpg" alt="Bartolomeo H." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Bartolomeo H.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">CEO</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">It only takes 10 minutes to set up your X scheduling automation. <!-- -->

<!-- -->n8n + Postiz =🔥Never miss a day of posting again: <!-- -->

<!-- -->→ Easy to get started <!-- -->

<!-- -->→ Tutorial video included <!-- -->

<!-- -->→ Automated content creation <!-- -->

<!-- -->→ Multi-platform publishing <!-- -->

<!-- -->→ Self-hosted (no monthly fees) <!-- -->

<!-- -->→ Open-source (customize everything) <!-- -->

</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/henry.jpg" alt="Henry H." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Henry H.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Social Media Coordinator</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">The interface is clean and simple. I love how the AI assistant helps speed up caption writing without sounding generic. It&#x27;s really helpful when I&#x27;m on a tight schedule.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/andy.jpeg" alt="Andy C." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Andy C.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">AI Specialist</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">Manage all your social media accounts from a single place: Postiz, a really cool tool I recently discovered :D! <!-- -->

<!-- -->It comes with a bunch of cool tools for posting at specific times, posting across multiple platforms simultaneously, etc. And all of this can potentially be self-hosted for free; you just need a small server to configure everything ;D! It works really well :D!</div></div></div></div><div class="flex flex-col animate-marqueeDown flex-1 gap-[12px]"><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/michael.jpeg" alt="Michael H." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Michael H.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Senior frontend developer</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">🌟 Exciting news! 🚀 I&#x27;ve just started using Postiz, a fantastic new tool for scheduling my social media content! <!-- -->

<!-- -->Why did I choose Postiz? The ability to self-host it means significant savings for me! 💰 <!-- -->

<!-- -->Postiz is an open-source scheduling tool that allows you to plan and automate posts across 19+ platforms, including X, LinkedIn, BlueSky, and Mastodon. <!-- -->

<!-- -->With its powerful editor, you can easily connect your accounts, create rich scheduled posts, and manage multiple channels all in one place. Plus, it supports image uploads, recurring posts, and timezone-aware scheduling! 📅✨ <!-- -->

<!-- -->Built with privacy and flexibility in mind, Postiz can run on your own infrastructure or be used as a hosted service. It&#x27;s perfect for individuals, teams, and communities looking for control and automation without the unnecessary bloat. <!-- -->

</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/kiley.jpeg" alt="Kiley H." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Kiley H.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Content Creator</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">The unified dashboard helps me manage Instagram, Facebook, and LinkedIn from one place. I love that it saves time and keeps our campaigns aligned across all platforms.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/iorn.jpg" alt="Iornienge S." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Iornienge S.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Social Media Manager</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">There are several things I love about this suite. Some of these things include <!-- -->

<!-- -->- Ease of use <!-- -->

<!-- -->- Helps me organize my social media accounts <!-- -->

<!-- -->- I get work done faster <!-- -->

<!-- -->- It does not consume my time <!-- -->

<!-- -->- it has a professional interface <!-- -->

</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/david.jpg" alt="David C." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">David C.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Digital Marketing Manager</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">Postiz makes it so easy to plan ahead. The AI suggestions are relevant, and the platform feels lightweight but powerful</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/serge.jpeg" alt="Serge A." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Serge A.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">CEO</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">Good tool for social media campaigns. The great thing is that the platform constantly evolves - new features appear all the time, so I can follow the latest trends (latest AI developments) without leaving Postiz.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/anica.jpg" alt="Anica R." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Anica R.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">University Applications Specialist</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">It is easy to use, manages your posts simple.It is a helpful tool that let you organize your content.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/josh.jpg" alt="Josh W." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Josh W.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Content Manager</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">It&#x27;s super easy to use even if you&#x27;re not very techy. The AI writing tool gives good drafts so I don&#x27;t have to start from scratch every time</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/vince.jpeg" alt="Vince C." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Vince C.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Developer Relations Engineer</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">I work in Developer Relations, so having a tool that helps me manage and crosspost to different platforms saves me so, so, so much time!</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/michael.jpeg" alt="Michael H." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Michael H.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Senior frontend developer</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">🌟 Exciting news! 🚀 I&#x27;ve just started using Postiz, a fantastic new tool for scheduling my social media content! <!-- -->

<!-- -->Why did I choose Postiz? The ability to self-host it means significant savings for me! 💰 <!-- -->

<!-- -->Postiz is an open-source scheduling tool that allows you to plan and automate posts across 19+ platforms, including X, LinkedIn, BlueSky, and Mastodon. <!-- -->

<!-- -->With its powerful editor, you can easily connect your accounts, create rich scheduled posts, and manage multiple channels all in one place. Plus, it supports image uploads, recurring posts, and timezone-aware scheduling! 📅✨ <!-- -->

<!-- -->Built with privacy and flexibility in mind, Postiz can run on your own infrastructure or be used as a hosted service. It&#x27;s perfect for individuals, teams, and communities looking for control and automation without the unnecessary bloat. <!-- -->

</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/kiley.jpeg" alt="Kiley H." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Kiley H.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Content Creator</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">The unified dashboard helps me manage Instagram, Facebook, and LinkedIn from one place. I love that it saves time and keeps our campaigns aligned across all platforms.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/iorn.jpg" alt="Iornienge S." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Iornienge S.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Social Media Manager</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">There are several things I love about this suite. Some of these things include <!-- -->

<!-- -->- Ease of use <!-- -->

<!-- -->- Helps me organize my social media accounts <!-- -->

<!-- -->- I get work done faster <!-- -->

<!-- -->- It does not consume my time <!-- -->

<!-- -->- it has a professional interface <!-- -->

</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/david.jpg" alt="David C." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">David C.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Digital Marketing Manager</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">Postiz makes it so easy to plan ahead. The AI suggestions are relevant, and the platform feels lightweight but powerful</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/serge.jpeg" alt="Serge A." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Serge A.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">CEO</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">Good tool for social media campaigns. The great thing is that the platform constantly evolves - new features appear all the time, so I can follow the latest trends (latest AI developments) without leaving Postiz.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/anica.jpg" alt="Anica R." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Anica R.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">University Applications Specialist</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">It is easy to use, manages your posts simple.It is a helpful tool that let you organize your content.</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/josh.jpg" alt="Josh W." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Josh W.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Content Manager</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">It&#x27;s super easy to use even if you&#x27;re not very techy. The AI writing tool gives good drafts so I don&#x27;t have to start from scratch every time</div></div></div><div class="flex flex-col gap-[12px]"><div class="rounded-[16px] w-full flex flex-col gap-[16px] p-[20px] bg-[#1A1919] border border-[#2b2a2a]"><div class="flex gap-[12px] min-w-0"><div class="w-[36px] h-[36px] rounded-full overflow-hidden shrink-0"><img src="/auth/avatars/vince.jpeg" alt="Vince C." width="36" height="36"/></div><div class="flex flex-col -mt-[4px] min-w-0"><div class="text-[16px] font-[700] truncate">Vince C.</div><div class="text-[11px] font-[400] text-[#D1D1D1]">Developer Relations Engineer</div></div></div><div class="text-[12px] font-[400] text-[#FFF] whitespace-pre-line w-full min-w-0">I work in Developer Relations, so having a tool that helps me manage and crosspost to different platforms saves me so, so, so much time!</div></div></div></div></div></div></div></div></div></div></div><script id="_R_">(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push({"otherChunks":["static/chunks/0o3qe1423s8l-.js","static/chunks/2eobm9nb-6v7a.js","static/chunks/0rykep33j217q.js","static/chunks/2jayfbaoc8ecf.js","static/chunks/05j6w5-2a4inr.js"],"runtimeModuleIds":[494553]});</script><script src="/_next/static/chunks/0o3qe1423s8l-.js" async=""></script><script>(self.__next_f=self.__next_f||[]).push([0])</script><script>self.__next_f.push([1,"1:\"$Sreact.fragment\"\n2:\"/_next/static/chunks/2vvkxrb7z-sze.js\"\n3:I[339756,[\"$2\"],\"default\"]\n4:I[837457,[\"$2\"],\"default\"]\nc:I[897367,[\"$2\"],\"OutletBoundary\"]\nd:\"$Sreact.suspense\"\nf:\"ViewportBoundary\"\n10:I[897367,[\"$2\"],\"$f\"]\n12:\"MetadataBoundary\"\n13:I[897367,[\"$2\"],\"$12\"]\n15:\"/_next/static/chunks/39jrs9t0yxaol.js\"\n16:\"/_next/static/chunks/2r02cygc-ws9m.js\"\n17:I[575344,[\"$15\",\"$16\"],\"default\"]\n:HL[\"/_next/static/chunks/1fe9h6f4dnnt7.css\",\"style\"]\n:HL[\"/_next/static/chunks/00cmi7ps0sp40.css\",\"style\"]\n:HL[\"/_next/static/chunks/3n314qpkhbf-r.css\",\"style\"]\n:HL[\"/_next/static/media/PlusJakartaSans-s.p.2gzke63tlio66.woff2\",\"font\",{\"crossOrigin\":\"\",\"type\":\"font/woff2\"}]\n:HL[\"/_next/static/media/PlusJakartaSans_Italic-s.p.0hgmv5cennbrl.woff2\",\"font\",{\"crossOrigin\":\"\",\"type\":\"font/woff2\"}]\n5:X\na:[[\"children\",{\"s\":\"__PAGE__\",\"d\":{\"r\":[\"$\",\"$1\",\"c\",{\"children\":[\"$Lb\",[[\"$\",\"script\",\"script-0\",{\"src\":\"/_next/static/chunks/3bc-xcp_cyz1g.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-1\",{\"src\":\"/_next/static/chunks/0nikur9l0jaxp.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-2\",{\"src\":\"/_next/static/chunks/1zgkm4a_fb2o0.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-3\",{\"src\":\"/_next/static/chunks/1a6pmiuvl65sz.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-4\",{\"src\":\"/_next/static/chunks/25vl88u1c9alb.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-5\",{\"src\":\"/_next/static/chunks/1s2ibke2v8h1f.js\",\"async\":true,\"nonce\":\"$undefined\"}]],[\"$\",\"$Lc\",null,{\"children\":[\"$\",\"$d\",null,{\"name\":\"Next.MetadataOutlet\",\"children\":\"$@e\"}]}]]}],\"p\":false,\"v\":null}}]]\n8:[[\"children\",{\"s\":\"auth\",\"d\":{\"r\":[\"$\",\"$1\",\"c\",{\"children\":[[[\"$\",\"script\",\"script-0\",{\"src\":\"/_next/static/chunks/0gggx5rafxfsp.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-1\",{\"src\":\"/_next/static/chunks/0mrjct0cw7g41.js\",\"async\":true,\"nonce\":\"$undefined\"}]],\"$L9\"]}],\"p\":false,\"v\":null},\"c\":\"$Qa\"}]]\n6:[[\"children\",{\"s\":\"(app)\",\"h\":16,\"d\":{\"r\":[\"$\",\"$1\",\"c\",{\"children\":[[[\"$\",\"link\",\"0\",{\"rel\":\"stylesheet\",\"href\":\"/_next/static/chunks/1fe9h6f4dnnt7.css\",\"precedence\":\"next\",\"crossOrigin\":\"$undefined\",\"nonce\":\"$undefined\"}],[\"$\",\"link\",\"1\",{\"rel\":\"stylesheet\",\"href\":\"/_next/static/chunks/00cmi7ps0sp40.css\",\"precedence\":\"next\",\"crossOrigin\":\"$undefined\",\"nonce\":\"$undefined\"}],[\"$\",\"link\",\"2\",{\"rel\":\"stylesheet\",\"href\":\"/_next/static/chunks/3n314qpkhbf-r.css\",\"precedence\":\"next\",\"crossOrigin\":\"$undefined\",\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-0\",{\"src\":\"/_next/static/chunks/2tu6wwg06z6gh.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-1\",{\"src\":\"/_next/static/chunks/1k1d8ti2klore.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-2\",{\"src\":\"/_next/static/chunks/1hpms234jwjno.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-3\",{\"src\":\"/_next/static/chunks/3aj3xsa-_lm-k.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-4\",{\"src\":\"/_next/static/chunks/2r02cygc-ws9m.js\",\"async\":true,\"nonce\":\"$undefined\"}],[\"$\",\"script\",\"script-5\",{\"src\":\"/_next/static/chunks/1x9xbnm-0k1mn.js\",\"async\":true,\"nonce\":\"$undefined\"}]],\"$L7\"]}],\"p\":false,\"v\":null},\"c\":\"$Q8\"}]]\n0:{\"P\":null,\"c\":[\"\",\"auth\"],\"q\":\"\",\"i\":false,\"t\":{\"t\":{\"s\":\"\",\"h\":16,\"d\":{\"r\":[\"$\",\"$1\",\"c\",{\"children\":[null,[\"$\",\"$L3\",null,{\"parallelRouterKey\":\"children\",\"error\":\"$undefined\",\"errorStyles\":\"$undefined\",\"errorScripts\":\"$undefined\",\"template\":[\"$\",\"$L4\",null,{}],\"templateStyles\":\"$undefined\",\"templateScripts\":\"$undefined\",\"notFound\":[[[\"$\",\"title\",null,{\"children\":\"404: This page could not be found.\"}],[\"$\",\"div\",null,{\"style\":{\"fontFamily\":\"system-ui,\\\"Segoe UI\\\",Roboto,Helvetica,Arial,sans-serif,\\\"Apple Color Emoji\\\",\\\"Segoe UI Emoji\\\"\",\"height\":\"100vh\",\"textAlign\":\"center\",\"display\":\"flex\",\"flexDirection\":\"column\",\"alignItems\":\"center\",\"justifyContent\":\"center\"},\"children\":[\"$\",\"div\",null,{\"children\":[[\"$\",\"style\",null,{\"dangerouslySetInnerHTML\":{\"__html\":\"body{color:#000;background:#fff;margin:0}.next-error-h1{border-right:1px solid rgba(0,0,0,.3)}@media (prefers-color-scheme:dark){body{color:#fff;background:#000}.next-error-h1{border-right:1px solid rgba(255,255,255,.3)}}\"}}],[\"$\",\"h1\",null,{\"className\":\"next-error-h1\",\"style\":{\"display\":\"inline-block\",\"margin\":\"0 20px 0 0\",\"padding\":\"0 23px 0 0\",\"fontSize\":24,\"fontWeight\":500,\"verticalAlign\":\"top\",\"lineHeight\":\"49px\"},\"children\":404}],[\"$\",\"div\",null,{\"style\":{\"display\":\"inline-block\"},\"children\":[\"$\",\"h2\",null,{\"style\":{\"fontSize\":14,\"fontWeight\":400,\"lineHeight\":\"49px\",\"margin\":0},\"children\":\"This page could not be found.\"}]}]]}]}]],[]],\"forbidden\":\"$undefined\",\"unauthorized\":\"$undefined\"}]]}],\"p\":false,\"v\":\"$5\"},\"c\":\"$Q6\"},\"h\":{\"r\":[\"$\",\"$1\",\"h\",{\"children\":[null,[\"$\",\"$L10\",null,{\"children\":\"$L11\"}],[\"$\",\"$L13\",null,{\"children\":[[\"$\",\"div\",null,{\"hidden\":true,\"children\":[\"$\",\"$d\",null,{\"name\":\"Next.Metadata\",\"children\":\"$L14\"}]}],null]}],[\"$\",\"meta\",null,{\"name\":\"next-size-adjust\",\"content\":\"\"}]]}],\"p\":false,\"v\":null}},\"m\":\"$undefined\",\"G\":[\"$17\",[]],\"S\":false,\"r\":\"$undefined\",\"s\":\"$undefined\",\"a\":\"$undefined\",\"l\":\"$undefined\",\"p\":\"$undefined\",\"d\":\"$undefined\",\"b\":\"Jc-Sa9laLwhmLmoFhpP1G\"}\n18:\"/_next/static/chunks/2tu6wwg06z6gh.js\"\n19:\"/_next/static/chunks/1k1d8ti2klore.js\"\n1a:\"/_next/static/chunks/1hpms234jwjno.js\"\n1b:\"/_next/static/chunks/3aj3xsa-_lm-k.js\"\n1c:\"/_next/static/chunks/1x9xbnm-0k1mn.js\"\n1d:I[915464,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\"],\"ChangeDirClient\"]\n1e:\"VariableContextComponent\"\n1f:I[471651,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\"],\"$1e\"]\n20:I[589478,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\"],\"SentryComponent\"]\n21:I[500261,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\"],\"HtmlComponent\"]\n22:I[714545,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\"],\"DubAnalytics\"]\n23:\"FacebookComponent\"\n24:I[386708,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\"],\"$23\"]\n25:\"GoogleTagManagerComponent\"\n26:I[548490,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\"],\"$25\"]\n27:I[907298,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\"],\"default\"]\n28:I[972711,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\"],\"default\"]\n29:\"/_next/static/chunks/0gggx5rafxfsp.js\"\n2a:\"/_next/static/chunks/0mrjct0cw7g41.js\"\n2b:I[467300,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\",\"$29\",\"$2a\"],\"MantineWrapper\"]\n2c:I[566148,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\",\"$29\",\"$2a\"],\"Toaster\"]\n2d:I[652157,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\",\"$29\",\"$2a\"],\"PreloadChunks\"]\n2e:I[715576,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\",\"$29\",\"$2a\"],\"default\"]\n2f:\"AttributionComponent\"\n30:I[808085,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\",\"$29\",\"$2a\"],\"$2f\"]\n5:C\n7:[\"$\",\"html\",null,{\"children\":[[\"$\",\"head\",null,{\"children\":[[\"$\",\"link\",null,{\"rel\":\"icon\",\"href\":\"/favicon.ico\",\"sizes\":\"any\"}],false]}],[\"$\",\"$L1d\",null,{}],[\"$\",\"body\",null,{\"className\":\"euIdgW_className dark text-primary !bg-primary\",\"children\":[\"$\",\"$L1f\",null,{\"storageProvider\":\"local\",\"environment\":\"production\",\"backendUrl\":\"https://desktop-if8jp39.tail809303.ts.net/api\",\"plontoKey\":\"\",\"stripeClient\":\"\",\"isChatBase\":false,\"billingEnabled\":false,\"discordUrl\":\"\",\"frontEndUrl\":\"https://desktop-if8jp39.tail809303.ts.net\",\"isGeneral\":true,\"genericOauth\":false,\"oauthLogoUrl\":\"$undefined\",\"oauthDisplayName\":\"$undefined\",\"uploadDirectory\":\"$undefined\",\"cloudflareUrl\":\"\",\"mainUrl\":\"https://desktop-if8jp39.tail809303.ts.net\",\"mcpUrl\":\"$undefined\",\"dub\":false,\"facebookPixel\":\"$undefined\",\"telegramBotName\":\"$undefined\",\"neynarClientId\":\"$undefined\",\"appleClientId\":\"$undefined\",\"isSecured\":true,\"disableImageCompression\":false,\"disableXAnalytics\":false,\"sentryDsn\":\"$undefined\",\"extensionId\":\"\",\"googleAdsId\":\"$undefined\",\"googleAdsTrialTracking\":\"$undefined\",\"language\":\"en\",\"recaptchaSiteKey\":\"\",\"mediaProcessing\":false,\"transloadit\":[],\"children\":[\"$\",\"$L20\",null,{\"children\":[[\"$\",\"$L21\",null,{}],[\"$\",\"$L22\",null,{}],[\"$\",\"$L24\",null,{}],[\"$\",\"$L26\",null,{\"gtmId\":\"$undefined\"}],[\"$\",\"$L27\",null,{\"children\":[[\"$\",\"$L28\",null,{}],[\"$\",\"$L3\",null,{\"parallelRouterKey\":\"children\",\"error\":\"$undefined\",\"errorStyles\":\"$undefined\",\"errorScripts\":\"$undefined\",\"template\":[\"$\",\"$L4\",null,{}],\"templateStyles\":\"$undefined\",\"templateScripts\":\"$undefined\",\"notFound\":[[[\"$\",\"title\",null,{\"children\":\"404: This page could not be found.\"}],[\"$\",\"div\",null,{\"style\":\"$0:t:t:d:r:props:children:1:props:notFound:0:1:props:style\",\"children\":[\"$\",\"div\",null,{\"children\":[[\"$\",\"style\",null,{\"dangerouslySetInnerHTML\":{\"__html\":\"body{color:#000;background:#fff;margin:0}.next-error-h1{border-right:1px solid rgba(0,0,0,.3)}@media (prefers-color-scheme:dark){body{color:#fff;background:#000}.next-error-h1{border-right:1px solid rgba(255,255,255,.3)}}\"}}],[\"$\",\"h1\",null,{\"className\":\"next-error-h1\",\"style\":\"$0:t:t:d:r:props:children:1:props:notFound:0:1:props:children:props:children:1:props:style\",\"children\":404}],[\"$\",\"div\",null,{\"style\":\"$0:t:t:d:r:props:children:1:props:notFound:0:1:props:children:props:children:2:props:style\",\"children\":[\"$\",\"h2\",null,{\"style\":\"$0:t:t:d:r:props:children:1:props:notFound:0:1:props:children:props:children:2:props:children:props:style\",\"children\":\"This page could not be found.\"}]}]]}]}]],[]],\"forbidden\":\"$undefined\",\"unauthorized\":\"$undefined\"}]]}]]}]}]}]]}]\n31:T4cd,M41.7953 5.76801V8.00208C42.1329 7.64463 42.5598 7.34675 43.0761 7.10845C43.5925 6.85029 44.218 6.72121 44.9528 6.72121C45.6279 6.72121 46.2634 6.85029 46.8592 7.10845C47.4748 7.36661 48.0109 7.78364 48.4677 8.35953C48.9443 8.91556 49.3216 9.66025 49.5996 10.5936C49.8776 11.5269 50.0166 12.6589 50.0166 13.9894C50.0166 14.9426 49.9273 15.8958 49.7486 16.849C49.5897 17.8022 49.3017 18.6561 48.8847 19.4107C48.4677 20.1653 47.9017 20.781 47.1868 21.2576C46.4918 21.7143 45.618 21.9427 44.5655 21.9427C43.8109 21.9427 43.2151 21.8434 42.7783 21.6448C42.3414 21.4264 42.0137 21.1781 41.7953 20.9001V28.1385L37.5059 29.2108V5.76801H41.7953ZM43.1357 19.3512C43.652 19.3512 44.0889 19.1824 44.4464 18.8448C44.8038 18.4873 45.0818 18.0306 45.2804 17.4745C45.4989 16.9185 45.6478 16.3029 45.7272 15.6277C45.8265 14.9327 45.8762 14.2475 45.8762 13.5724C45.8762 12.4801 45.7769 11.6163 45.5783 10.9808C45.3996 10.3454 45.1811 9.8787 44.923 9.58082C44.6648 9.26309 44.4067 9.0645 44.1485 8.98507C43.9102 8.90563 43.7215 8.86592 43.5825 8.86592C43.2251 8.86592 42.8776 8.995 42.54 9.25316C42.2024 9.49146 41.9541 9.85884 41.7953 10.3553V18.666C41.8946 18.8249 42.0534 18.9838 42.2719 19.1426C42.4903 19.2816 42.7783 19.3512 43.1357 19.3512Z32:Tc23,M69.9378 5.94673C70.4343 7.85314 70.8711 9.41202 71.2484 10.6234C71.6258 11.8149 71.9435 12.8177 72.2016 13.6319C72.4797 14.4461 72.6882 15.161 72.8272 15.7766C72.9861 16.3923 73.0655 17.0774 73.0655 17.832C73.4031 17.6135 73.7307 17.3852 74.0485 17.1469C74.3662 16.8887 74.6343 16.6504 74.8527 16.432H76.1038C75.5676 17.2462 75.0017 17.9213 74.4059 18.4575C73.8102 18.9738 73.2343 19.4306 72.6783 19.8278C72.3208 20.6022 71.7747 21.1483 71.0399 21.4661C70.3052 21.7838 69.5406 21.9427 68.7463 21.9427C67.8527 21.9427 67.0881 21.8235 66.4526 21.5852C65.8172 21.3271 65.2909 20.9895 64.8739 20.5724C64.4767 20.1356 64.1789 19.6391 63.9803 19.0831C63.7817 18.527 63.6824 17.9412 63.6824 17.3256C63.6824 16.6504 63.8413 16.1242 64.159 15.7469C64.4966 15.3497 64.8838 15.1511 65.3207 15.1511C66.5321 15.1511 67.1378 15.6376 67.1378 16.6107C67.1378 16.9284 67.0285 17.1965 66.8101 17.415C66.5917 17.6334 66.3136 17.7426 65.976 17.7426C65.8172 17.7426 65.6484 17.7228 65.4697 17.683C65.3108 17.6235 65.1817 17.5142 65.0824 17.3554C65.2413 18.0504 65.4994 18.5965 65.8569 18.9937C66.2342 19.3909 66.7108 19.5895 67.2867 19.5895C67.7832 19.5895 68.1505 19.4703 68.3888 19.232C68.6271 18.9738 68.7463 18.537 68.7463 17.9213C68.7463 17.266 68.6867 16.6802 68.5676 16.1639C68.4683 15.6277 68.3094 15.0419 68.091 14.4064C67.8725 13.7709 67.6044 13.0163 67.2867 12.1426C66.969 11.2489 66.6115 10.0971 66.2143 8.68719C65.2214 10.812 63.9108 12.1723 62.2824 12.7681C62.2824 12.927 62.2824 13.0858 62.2824 13.2447C62.3022 13.3837 62.3122 13.5326 62.3122 13.6915C62.3122 14.8433 62.2129 15.9256 62.0143 16.9384C61.8157 17.9313 61.4781 18.805 61.0015 19.5597C60.5448 20.2944 59.949 20.8802 59.2143 21.3171C58.4795 21.7342 57.5759 21.9427 56.5036 21.9427C55.7688 21.9427 55.0639 21.8335 54.3887 21.615C53.7333 21.3767 53.1475 20.9994 52.6312 20.4831C52.1149 19.9469 51.6979 19.2519 51.3801 18.3979C51.0823 17.5242 50.9333 16.4618 50.9333 15.2107C50.9333 14.3568 51.0227 13.4433 51.2014 12.4702C51.3801 11.4773 51.7078 10.5539 52.1844 9.69997C52.661 8.84606 53.3064 8.14109 54.1206 7.58505C54.9546 7.00916 56.0171 6.72121 57.3079 6.72121C58.6384 6.72121 59.7008 7.07866 60.4951 7.79356C61.3093 8.50847 61.8554 9.66025 62.1334 11.2489C62.8285 11.0901 63.454 10.6135 64.0101 9.81912C64.586 9.00493 65.1321 7.91271 65.6484 6.54249L69.9378 5.94673ZM57.3376 19.1426C57.7547 19.1426 58.1121 19.0036 58.41 18.7256C58.7277 18.4277 58.9859 18.0306 59.1845 17.5341C59.3831 17.0178 59.5221 16.4121 59.6015 15.7171C59.7008 15.022 59.7504 14.2674 59.7504 13.4532V13.066C58.9561 12.8872 58.5589 12.3014 58.5589 11.3085C58.5589 10.673 58.8171 10.256 59.3334 10.0574C59.115 9.42195 58.8469 9.00493 58.5291 8.80634C58.2313 8.60776 57.9731 8.50847 57.7547 8.50847C57.3178 8.50847 56.9405 8.71698 56.6227 9.13401C56.3249 9.53117 56.0766 10.0475 55.8781 10.683C55.6795 11.2986 55.5305 11.9837 55.4312 12.7383C55.3518 13.4929 55.3121 14.2178 55.3121 14.9128C55.3121 15.8064 55.3717 16.5313 55.4908 17.0873C55.6298 17.6433 55.7986 18.0703 55.9972 18.3682C56.1958 18.666 56.4142 18.8745 56.6525 18.9937C56.8908 19.093 57.1192 19.1426 57.3376 19.1426Z9:[\"$\",\"$L2b\",null,{\"children\":[[\"$\",\"$L2c\",null,{}],[\"$\",\"div\",null,{\"className\":\"bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white\",\"children\":[[[\"$\",\"$L2d\",null,{\"moduleIds\":[\"6653961155538661793\"]}],[\"$\",\"$L2e\",null,{}]],[\"$\",\"$L30\",null,{}],[\"$\",\"div\",null,{\"className\":\"flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]\",\"children\":[\"$\",\"div\",null,{\"className\":\"w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white\",\"children\":[[\"$\",\"svg\",null,{\"width\":\"101\",\"height\":\"33\",\"viewBox\":\"0 0 101 33\",\"fill\":\"none\",\"xmlns\":\"http://www.w3.org/2000/svg\",\"children\":[[\"$\",\"rect\",null,{\"width\":\"20\",\"height\":\"22\",\"x\":8,\"y\":3,\"fill\":\"black\"}],[\"$\",\"path\",null,{\"d\":\"$31\",\"fill\":\"currentColor\"}],[\"$\",\"path\",null,{\"d\":\"$32\",\"fill\":\"currentColor\"}],\"$L33\",\"$L34\",\"$L35\",\"$L36\",\"$L37\"]}],\"$L38\"]}]}],\"$L39\"]}]]}]\n3c:\"TestimonialComponent\"\n3d:I[93991,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\",\"$29\",\"$2a\"],\"$3c\"]\n33:[\"$\",\"path\",null,{\"d\":\"M78.797 2.16371V6.87015H80.6141V8.06165H78.797V16.9979C78.797 17.832 78.9063 18.388 79.1247 18.666C79.363 18.9242 79.7701 19.0533 80.346 19.0533C80.9219 19.0533 81.3985 18.805 81.7758 18.3086C82.173 17.8121 82.4013 17.1866 82.4609 16.432H83.712C83.5531 17.6433 83.2751 18.6164 82.8779 19.3512C82.4808 20.0661 82.034 20.6221 81.5375 21.0193C81.041 21.3966 80.5347 21.6448 80.0183 21.7639C79.502 21.8831 79.0453 21.9427 78.6481 21.9427C77.119 21.9427 76.0467 21.5256 75.431 20.6916C74.8154 19.8377 74.5076 18.7157 74.5076 17.3256V8.06165H73.5544V6.87015H74.5076V2.75946L78.797 2.16371Z\",\"fill\":\"currentColor\"}]\n3a:T9c7,M82.1214 2.9084C82.1214 2.25307 82.3498 1.69704 82.8065 1.24029C83.2632 0.763692 83.8193 0.525391 84.4746 0.525391C85.1299 0.525391 85.686 0.763692 86.1427 1.24029C86.6193 1.69704 86.8576 2.25307 86.8576 2.9084C86.8576 3.56373 86.6193 4.11976 86.1427 4.5765C85.686 5.03325 85.1299 5.26162 84.4746 5.26162C83.8193 5.26162 83.2632 5.03325 82.8065 4.5765C82.3498 4.11976 82.1214 3.56373 82.1214 2.9084ZM86.7385 6.87015V16.9979C86.7385 17.832 86.8477 18.388 87.0661 18.666C87.3044 18.9242 87.7115 19.0533 88.2874 19.0533C88.5456 19.0533 88.7342 19.0334 88.8534 18.9937C88.9924 18.954 89.1115 18.9143 89.2108 18.8745C89.2307 18.9738 89.2406 19.0731 89.2406 19.1724C89.2406 19.2717 89.2406 19.371 89.2406 19.4703C89.2406 19.9668 89.1513 20.3739 88.9725 20.6916C88.8137 21.0093 88.5952 21.2675 88.3172 21.4661C88.059 21.6448 87.7711 21.7639 87.4534 21.8235C87.1555 21.903 86.8675 21.9427 86.5895 21.9427C85.0604 21.9427 83.9881 21.5256 83.3725 20.6916C82.7569 19.8377 82.449 18.7157 82.449 17.3256V6.87015H86.7385ZM98.1471 19.0533C97.9088 19.0334 97.7301 18.954 97.6109 18.815C97.4918 18.6561 97.4322 18.4774 97.4322 18.2788C97.4322 18.0206 97.5414 17.7724 97.7599 17.5341C97.9783 17.2759 98.3358 17.1469 98.8322 17.1469C99.3883 17.1469 99.8053 17.3355 100.083 17.7128C100.361 18.0703 100.5 18.4972 100.5 18.9937C100.5 19.3114 100.441 19.6391 100.322 19.9767C100.202 20.2944 100.014 20.5923 99.7556 20.8703C99.4975 21.1285 99.1797 21.3469 98.8024 21.5256C98.4251 21.6845 97.9882 21.7639 97.4918 21.7639H89.2704L95.1088 8.47868H92.9045C92.4676 8.47868 92.1002 8.50847 91.8023 8.56804C91.5243 8.60776 91.3853 8.71698 91.3853 8.89571C91.3853 8.97514 91.4052 9.01486 91.4449 9.01486C91.5045 9.01486 91.564 9.03471 91.6236 9.07443C91.7031 9.11415 91.7626 9.19358 91.8023 9.31273C91.8619 9.43188 91.8917 9.6404 91.8917 9.93827C91.8917 10.3752 91.7527 10.6929 91.4747 10.8915C91.2165 11.0901 90.9187 11.1894 90.5811 11.1894C90.1839 11.1894 89.7966 11.0603 89.4193 10.8021C89.0619 10.5241 88.8832 10.1071 88.8832 9.55103C88.8832 9.25316 88.9427 8.95528 89.0619 8.6574C89.181 8.33967 89.3598 8.05172 89.5981 7.79356C89.8364 7.51555 90.1342 7.2971 90.4917 7.13824C90.8491 6.95951 91.2662 6.87015 91.7428 6.87015H99.9344L94.2449 19.4703C94.3641 19.4703 94.5329 19.4802 94.7513 19.5001C94.9698 19.5199 95.1981 19.5398 95.4364 19.5597C95.6946 19.5795 95.9428 19.5994 96.1811 19.6192C96.4393 19.6391 96.6677 19.649 96.8662 19.649C97.2237 19.649 97.5216 19.6093 97.7599 19.5299C98.018 19.4504 98.1471 19.2916 98.1471 19.0533Z34:[\"$\",\"path\",null,{\"d\":\"$3a\",\"fill\":\"currentColor\"}]\n35:[\"$\",\"path\",null,{\"d\":\"M5.02707 4.73535C5.04984 5.1031 5.08195 5.51796 5.11859 5.9915L6.44189 23.0906C6.5898 25.0018 6.66375 25.9574 7.09218 26.6586C7.46903 27.2753 8.03148 27.757 8.69889 28.0345C9.45764 28.3499 10.4132 28.2759 12.3244 28.128L25.4208 27.1145C26.6598 27.0186 27.4972 26.9538 28.124 26.8034C27.9138 27.2969 27.5895 27.7366 27.1746 28.0846C26.545 28.6126 25.6111 28.828 23.7433 29.2589L10.9438 32.2113C9.07597 32.6422 8.14206 32.8576 7.34479 32.6586C6.6435 32.4837 6.01561 32.0911 5.55111 31.5373C5.02305 30.9078 4.80762 29.9739 4.37678 28.106L0.521985 11.3946C0.0911391 9.52677 -0.124284 8.59286 0.0746573 7.79559C0.249651 7.0943 0.642167 6.46641 1.19595 6.00191C1.82552 5.47385 2.75943 5.25842 4.62725 4.82758L5.02707 4.73535Z\",\"fill\":\"#612BD3\"}]\n36:[\"$\",\"path\",null,{\"d\":\"M18.5599 14.4471C18.3196 14.7119 18.0123 14.8588 17.6378 14.8878C17.3786 14.9078 17.1659 14.8735 16.9998 14.785C16.8324 14.682 16.7083 14.5757 16.6274 14.4661L16.1615 8.43966C16.2489 8.07075 16.4083 7.79043 16.6397 7.5987C16.87 7.39257 17.1148 7.27949 17.374 7.25945C17.4748 7.25165 17.6138 7.26988 17.7911 7.31412C17.9827 7.35725 18.1811 7.48677 18.3861 7.7027C18.59 7.90423 18.7746 8.23039 18.9398 8.68117C19.1194 9.13084 19.2399 9.75168 19.3011 10.5437C19.3389 11.0333 19.3413 11.5329 19.3083 12.0424C19.2886 12.5365 19.2151 12.9913 19.0879 13.4067C18.975 13.821 18.799 14.1678 18.5599 14.4471Z\",\"fill\":\"white\"}]\n3b:T52b,M6.10722 5.22211C6.00627 3.91762 5.95579 3.26537 6.1711 2.74748C6.36049 2.29192 6.68924 1.90802 7.11024 1.65079C7.58884 1.35836 8.24108 1.30788 9.54557 1.20693L24.0205 0.0867131C25.325 -0.0142411 25.9772 -0.0647182 26.4951 0.150593C26.9507 0.339986 27.3346 0.668737 27.5918 1.08973C27.8843 1.56833 27.9347 2.22058 28.0357 3.52507L29.4655 22.0008C29.5665 23.3052 29.617 23.9575 29.4016 24.4754C29.2123 24.9309 28.8835 25.3148 28.4625 25.5721C27.9839 25.8645 27.3317 25.915 26.0272 26.0159L11.5522 27.1362C10.2477 27.2371 9.59548 27.2876 9.0776 27.0723C8.62205 26.8829 8.23814 26.5541 7.98091 26.1331C7.68848 25.6545 7.63801 25.0023 7.53705 23.6978L6.10722 5.22211ZM16.0296 6.73324L15.9043 5.11323L12.7939 5.35371L14.1082 22.3531L17.1585 21.335L16.7527 16.0861C16.9267 16.2755 17.1782 16.4371 17.5072 16.571C17.8352 16.6905 18.2727 16.7291 18.8199 16.6868C19.5832 16.6278 20.204 16.4132 20.6824 16.0431C21.174 15.6574 21.5499 15.1792 21.81 14.6087C22.0701 14.0381 22.231 13.4027 22.2928 12.7026C22.369 12.0014 22.3803 11.3052 22.3269 10.614C22.2523 9.64915 22.088 8.83614 21.8341 8.17492C21.5802 7.5137 21.2648 6.99485 20.8881 6.61837C20.5246 6.22637 20.1124 5.95403 19.6515 5.80134C19.205 5.64754 18.737 5.58956 18.2474 5.62742C17.7146 5.66861 17.2682 5.79728 16.9083 6.01343C16.5472 6.21518 16.2543 6.45511 16.0296 6.73324Z37:[\"$\",\"path\",null,{\"fillRule\":\"evenodd\",\"clipRule\":\"evenodd\",\"d\":\"$3b\",\"fill\":\"white\"}]\n38:[\"$\",\"div\",null,{\"className\":\"flex\",\"children\":[\"$\",\"$L3\",null,{\"parallelRouterKey\":\"children\",\"error\":\"$undefined\",\"errorStyles\":\"$undefined\",\"errorScripts\":\"$undefined\",\"template\":[\"$\",\"$L4\",null,{}],\"templateStyles\":\"$undefined\",\"templateScripts\":\"$undefined\",\"notFound\":\"$undefined\",\"forbidden\":\"$undefined\",\"unauthorized\":\"$undefined\"}]}]\n39:[\"$\",\"div\",null,{\"className\":\"text-[36px] flex-1 pt-[88px] hidden lg:flex flex-col items-center\",\"children\":[[\"$\",\"div\",null,{\"className\":\"text-center\",\"children\":[\"Over \",[\"$\",\"span\",null,{\"className\":\"text-[42px] text-[#FC69FF]\",\"children\":\"20,000+\"}],\" \",\"Entrepreneurs use\",[\"$\",\"br\",null,{}],\"Postiz To Grow Their Social Presence\"]}],[\"$\",\"$L3d\",null,{}]]}]\n11:[[\"$\",\"meta\",\"0\",{\"charSet\":\"utf-8\"}],[\"$\",\"meta\",\"1\",{\"name\":\"viewport\",\"content\":\"width=device-width, initial-scale=1\"}]]\ne:null\n14:[[\"$\",\"title\",\"0\",{\"children\":\"Postiz Register\"}]]\n3e:\"/_next/static/chunks/3bc-xcp_cyz1g.js\"\n3f:\"/_next/static/chunks/0nikur9l0jaxp.js\"\n40:\"/_next/static/chunks/1zgkm4a_fb2o0.js\"\n41:\"/_next/static/chunks/1a6pmiuvl65sz.js\"\n42:\"/_next/static/chunks/25vl88u1c9alb.js\"\n43:\"/_next/static/chunks/1s2ibke2v8h1f.js\"\n44:I[569007,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\",\"$29\",\"$2a\",\"$3e\",\"$3f\",\"$40\",\"$41\",\"$42\",\"$43\"],\"LoginWithOidc\"]\n45:I[522016,[\"$18\",\"$19\",\"$1a\",\"$1b\",\"$16\",\"$1c\",\"$29\",\"$2a\",\"$3e\",\"$3f\",\"$40\",\"$41\",\"$42\",\"$43\"],\"\"]\nb:[[\"$\",\"$L44\",null,{}],[\"$\",\"div\",null,{\"className\":\"text-center\",\"children\":[\"Registration is disabled\",[\"$\",\"br\",null,{}],[\"$\",\"$L45\",null,{\"className\":\"underline hover:font-bold\",\"href\":\"/auth/login\",\"children\":\"Login instead\"}]]}]]\n"])</script></body></html>

C:\NO_LIMITS_MEDIA_NETWORK\postiz>

ANNEXE 19 — Rapport de contrôle qualité

RAPPORT DE CONTRÔLE QUALITÉ — VORTALIX V8

Date : 2026-10-25

Audit de la consigne active

Fichier : `sources/INSTRUCTION_UNIQUE_CANONIQUE_VORTALIX_V8.md`

Lignes : 1801

Mots (whitespace) : 28669

Octets : 206404

SHA-256 : `acda68fa1dc2faafc16502ccbf6741dbd0eed3348d1314ea39ac8850122ba1c1`

Résultats du lot détaillé M01–M05

| Module | Mots (regex) | Sous-modules | KPI CMMI 4 | Étapes CMMI 5 | IDs atomiques | Validation structurelle |

|---|---:|---:|---:|---:|---:|---|

| VTX-M01 | 7154 | 8 | 5 | 10 | 24 | PASS (contrôle documentaire) |

| VTX-M02 | 6438 | 8 | 5 | 10 | 24 | PASS (contrôle documentaire) |

| VTX-M03 | 5981 | 8 | 5 | 10 | 24 | PASS (contrôle documentaire) |

| VTX-M04 | 6250 | 8 | 5 | 10 | 24 | PASS (contrôle documentaire; migration M04 à contrôler) |

| VTX-M05 | 7128 | 8 | 5 | 10 | 24 | PASS (contrôle documentaire) |

Résultats du lot 2 — M06–M10

Les contrôles automatiques ont été exécutés sur les fichiers générés, pas sur une build Unity. Le comptage `specific_words` est un indicateur de couverture documentaire calculé par le générateur; il ne prouve pas à lui seul la qualité technique.

| Module | Mots spécifiques | Sous-modules (mots spécifiques/submodule) | KPI CMMI 4 | CMMI 5 steps | IDs atomiques uniques | Tests uniques | Résultat structurel |

|---|---:|---|---:|---:|---:|---:|---|

| M06 | 4912 | 467, 429, 415, 404, 415, 452, 441, 458 | 5 | 10 | 64 | 24 | PASS |

| M07 | 4775 | 427, 432, 447, 420, 409, 422, 465, 455 | 5 | 10 | 64 | 24 | PASS |

| M08 | 4814 | 431, 434, 400, 467, 407, 408, 448, 459 | 5 | 10 | 64 | 24 | PASS |

| M09 | 5011 | 408, 480, 481, 480, 443, 476, 464, 462 | 5 | 10 | 64 | 24 | PASS |

| M10 | 4786 | 414, 401, 461, 456, 405, 409, 466, 430 | 5 | 10 | 64 | 24 | PASS |

Vérifications inter-fichiers

| Contrôle | Résultat |

|---|---|

| 236 asset inventory rows | PASS |

| stable asset ids unique | PASS |

| 236 license registry rows | PASS |

| 236 asset matrix rows | PASS |

| 25 metric registry rows | PASS |

| 40 requirement registry rows | PASS |

| all asset rights unknown explicit | PASS |

| original asset archive preserved | PASS |

Limites et décisions bloquantes

Aucun dépôt Unity réel n'est accessible dans cette session : aucune scène, `ProjectSettings/ProjectVersion.txt`, `Packages/manifest.json`, fichier C#, build, log de compilation ou capture Game View n'a été testé ici.

Le M01 GO réel reste non démontré. Les documents de M06–M10 sont des spécifications et outils de gouvernance, non la déclaration d'une implémentation.

Les 236 images JPEG fournies ont été inventoriées et conservées; quatre paires de fichiers ont le même SHA-256. La source d'origine et les licences d'exploitation commerciale ne figurent pas dans l'archive, et doivent être confirmées avant une version publique.

Les images sont des visuels 2D. Elles ne constituent pas en elles-mêmes des modèles 3D, géométrie jouable, rig, collision, animation ou matériaux PBR séparés.

La géographie réelle/fictive, les noms de régions, les logos et les marques restent des décisions à confirmer; aucune localisation ou licence n'a été inventée.

Les KPI CMMI 4 sont définis avec formule, population, contexte, propriétaire, cadence et action; les baselines demeurent NON ÉTABLIES. Le cycle CMMI 5 est décrit, mais aucune mesure de produit avant/après n'a été réalisée. Ce contrôle documentaire n'est pas une certification CMMI.

Les fichiers `agents/M06..M10/AGENT.md` et `.kilo/agents/vtx-m06.md` à `vtx-m10.md` ont été générés. Leur reconnaissance/exécution réelle dans Kilo n'a pas été testée.

Les notes et hashes M06–M10 ont été écrits dans Notion/Linear puis relus. Les cinq tickets restent Backlog. Le téléversement des fichiers Markdown complets est BLOQUÉ par une erreur DNS (`Could not resolve host: api.notion.com`); le paquet local contient les sources vérifiables. Aucun ticket n'est mis à Done par ce lot documentaire.

Bilan des lots

Lot 0 : vision, gouvernance, index 73 modules, registres et audit V8.

Lot 1 : spécifications M01–M05.

Lot 2 : spécifications M06–M10, profils d'agents dédiés et registre d'assets.

Reste à générer après ce lot : M11–M73 (63 modules).

Porte suivante

Après la synchronisation distante et la relecture des cinq pages Notion et cinq issues Linear, poursuivre M11–M15 conformément à V8. Aucune modification Unity ne doit contourner la porte M01 GO prouvée.

ANNEXE 20 — Lisez-moi / notes associées

ORAMA CONNECT — KIT INITIAL D'AUDIT

====================================

FICHIERS

ORAMA_CONNECT.cmd : lanceur Windows CMD.

ORAMA_CONNECT_CATALOGUE.csv : 101 entrées dédoublonnées par plugin ID.

ORAMA_CONNECT_CATALOGUE.html : catalogue local filtrable par texte, état et domaine G01–G38.

LANCEMENT

1. Extraire tous les fichiers dans le même dossier.

2. Ouvrir CMD dans ce dossier.

3. Exécuter : ORAMA_CONNECT.cmd

   ou : double-cliquer sur ORAMA_CONNECT.cmd

4. Le lanceur ouvre https://chatgpt.com/plugins dans Chrome, Edge et Opera s'ils sont détectés.

5. Le catalogue HTML local s'ouvre ensuite dans le navigateur par défaut.

AUTHENTIFICATION

Le parcours normal reste :

Répertoire ChatGPT > fiche officielle de l'application > Installer/Connecter >

authentification du fournisseur si demandée > examen des permissions > confirmation.

Le CMD ne lit ni ne saisit les mots de passe, codes OTP ou jetons OAuth.

Il ne prétend pas qu'une application est connectée.

LIENS

Les sources OpenAI consultées indiquent que l'installation et la connexion passent

par le répertoire ChatGPT et ses fiches. Aucun lien profond public par application

n'a été confirmé pendant cet audit. Par conséquent, aucun faux lien OAuth ou

URL de fiche construite à partir d'un plugin ID n'est généré.

Le lien répertoire utilisé est : https://chatgpt.com/plugins

ÉTATS

AVAILABLE : le catalogue de cet environnement indique que l'application est disponible.

INSTALLED : le catalogue la marque installée ; cela ne prouve pas l'authentification du fournisseur.

NOT_AVAILABLE : indisponible dans le catalogue/environnement observé, ou bloquée par l'administrateur.

Éligibilité Cameroun et offre gratuite : À vérifier. La portée GLOBAL du catalogue

  ne garantit pas l'éligibilité du fournisseur, la création de compte, les paiements,

  les retraits ou les quotas gratuits.

RÉFÉRENTIEL

Le fichier « REGISTRE MAÎTRE — MODE REVENUS & AUDIENCE ENGINE v1.3 » n'a pas été

retrouvé dans la bibliothèque interrogée. Les domaines G01–G38 du catalogue

reprennent le référentiel ORAMA provisoire déjà présent dans la bibliothèque.

Ce document n'est pas présenté comme une copie de v1.3.

LIMITES DE L'AUDIT

Les recherches du répertoire ont utilisé 12 requêtes thématiques et ont renvoyé

110 entrées uniques ; 100 ont été retenues comme candidates thématiques dans le

filtrage de travail. Ce n'est pas une preuve d'exhaustivité du répertoire entier.

Les recherches ne valident pas les conditions commerciales, géographiques ou

les autorisations de chaque fournisseur.

Sources OpenAI :

https://chatgpt.com/plugins

https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt

https://help.openai.com/en/articles/20001256-plugins-in-chatgpt

https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt

https://developers.openai.com/api/docs/guides/tools-connectors-mcp


[TABLE]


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




# ANNEXE COMPLÉMENTAIRE — SOURCE INTÉGRALE DE L’EXTENSION M26–M38

> Cette annexe conserve le document complémentaire approuvé dans son intégralité pour assurer la traçabilité. Pour les rattachements aux modules, utiliser la correspondance canonique de la section 4 BIS.2 ci-dessus. Le statut « prochaine étape » du document source est historique ; l’intégration documentaire est maintenant effectuée, mais les fonctionnalités restent à construire et à tester.


**Document maître complémentaire — systèmes M26 à M38**  
**Version :** 1.0 — proposition validée par le propriétaire  
**Date :** 30 novembre 2026  
**Statut :** spécification cible approuvée — aucune fonctionnalité n'est déclarée développée ou active  
**Document parent :** NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md  
**Protocole obligatoire :** NO_LIMITS_MEDIA_NETWORK_EXECUTION_PROTOCOL.md

## 1. Décision et portée

Le propriétaire a validé l'extension de la vision de NO LIMITS MEDIA NETWORK afin de placer la création de vidéos à fort potentiel de diffusion, la compréhension des audiences, la qualité narrative, la rétention, l'expérimentation et la croissance durable au cœur de toute la chaîne de production.

Cette extension ajoute **13 systèmes fonctionnels identifiés M26 à M38**. Ils ne doivent pas devenir 13 applications isolées ni nécessairement 13 entrées principales dans la navigation. Ils constituent des domaines fonctionnels transversaux, intégrés aux 25 grands modules existants. Cette organisation conserve une architecture cohérente et évite la multiplication artificielle des modules.

**Principe central :** NLMN doit aider à découvrir une opportunité éditoriale, comprendre son audience, concevoir un concept différencié, construire une narration solide, produire un contenu audiovisuel réel, l'adapter aux plateformes, préparer sa diffusion, mesurer les résultats disponibles et apprendre des résultats observés.

La viralité n'est jamais garantie. Tout score de potentiel est une heuristique explicable, accompagnée de ses critères, de ses données d'entrée, de son niveau de confiance et de ses limites. Les métriques réelles doivent provenir d'une API autorisée ou d'une saisie clairement identifiée comme manuelle.

## 2. Décisions non négociables héritées du document maître et du protocole

- Nom du produit : **NO LIMITS MEDIA NETWORK**.
- Application réelle, pas une maquette, un simple chatbot ou un tableau de bord décoratif.
- **Firebase interdit**. Stack de référence : React + TypeScript + Vite, Cloudflare Workers + Static Assets, Cloudflare D1, Cloudflare R2, Cloudflare Queues si justifiées, Worker Secrets, GitHub et worker Windows local restreint pour les traitements lourds.
- Le projet Supabase NEXA et les Workers Cloudflare existants restent hors périmètre.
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
- **Dépendances avec les autres modules :** M03 Research & Intelligence; M04 Audience/Market; M09 Viral Opportunity; M24 Integration Hub; M36 Localization.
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
- **Dépendances avec les autres modules :** M03 Research; M09 Viral Opportunity; M10 Hook; M26 Audience; M31 Packaging; M38 Distribution.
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
- **Dépendances avec les autres modules :** M10 Hook; M11 Script Studio; M12 Storyboard; M29 Scene Intelligence; M35 Performance Learning.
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
- **Dépendances avec les autres modules :** M11 Script Studio; M12 Storyboard; M13 Visual Studio; M30 Animation; M32 Series Universe.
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
- **Dépendances avec les autres modules :** M13 Visual Studio; M14 Video Studio; M29 Scene Intelligence; M37 Creative Asset Intelligence.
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
- **Dépendances avec les autres modules :** M05 Brand System; M13 Visual Studio; M16 Platform Intelligence; M34 Experiments; M38 Distribution.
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
- **Dépendances avec les autres modules :** M05 Brand System; M11 Script Studio; M29 Scene Intelligence; M33 Audience Growth; M35 Learning.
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
- **Dépendances avec les autres modules :** M26 Audience; M32 Series; M34 Experiments; M35 Learning; M38 Distribution.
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
- **Dépendances avec les autres modules :** M31 Packaging; M28 Retention; M35 Learning; M38 Distribution.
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
- **Dépendances avec les autres modules :** M17 Performance; M34 Experiments; M26 Audience; M27 Viral Engine; M33 Growth.
- **Workflows entrants et sortants :** Résultat → validation source → normalisation → comparaison → enseignement → approbation → recommandation future.
- **Écrans et espaces de travail :** Learning Center avec leçons, contenus comparables, sources, date, confiance et possibilité de corriger.
- **Gestion des erreurs :** Métriques incompatibles, période inconnue, données dupliquées ou source absente; exclure de l'analyse ou marquer incertain.
- **Permissions :** Les recommandations restent consultatives; validation humaine pour les règles éditoriales durables.
- **Sécurité :** Traçabilité, accès par espace de travail, rétention limitée et suppression des imports selon la politique.
- **Coûts et quotas :** Calculs statistiques locaux; IA optionnelle selon quotas.
- **Solutions gratuites et locales envisageables :** Données structurées D1, exports CSV et analyse locale.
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
- **Dépendances avec les autres modules :** M11 Script Studio; M15 Audio; M16 Platform Intelligence; M32 Series; M38 Distribution.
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
- **Dépendances avec les autres modules :** M05 Brand System; M13 Visual Studio; M14 Video Studio; M30 Animation; M31 Packaging.
- **Workflows entrants et sortants :** Import/recherche → provenance → licence → classification → liaison projet/scène → vérification avant export.
- **Écrans et espaces de travail :** Media Library avec filtres, aperçu, provenance, licence, usages, versions et alertes.
- **Gestion des erreurs :** Métadonnées manquantes, fichier corrompu, droits inconnus, doublon ou objet R2 absent; bloquer l'usage commercial non vérifié.
- **Permissions :** Accès par propriétaire/espace; suppression protégée si la ressource est utilisée dans un projet.
- **Sécurité :** Validation MIME/type/taille, stockage privé, URL temporaire, antivirus/inspection adaptée et journalisation.
- **Coûts et quotas :** D1 pour métadonnées, R2 selon quotas; coût de stockage surveillé.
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
- **Dépendances avec les autres modules :** M16 Platform Intelligence; M31 Packaging; M33 Growth; M35 Learning; M36 Localization.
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


## 5. Cartographie des rattachements aux 25 modules existants

| Système | Modules parents principalement concernés |
|---|---|
| M26 Audience Intelligence | M03 Research & Intelligence, M04 Audience/Market, M24 Integration Hub |
| M27 Viral Content Engine | M03, M09 Viral Opportunity, M10 Hook Laboratory, M23 Orchestrator |
| M28 Retention Engineering | M10 Hook Laboratory, M11 Script Studio, M14 Video Studio, M17 Performance |
| M29 Scene Intelligence | M11 Script Studio, M12 Storyboard, M13 Visual Studio, M14 Video Studio |
| M30 Animation & Motion Studio | M13 Visual Studio, M14 Video Studio, M15 Audio Studio |
| M31 Thumbnail & Packaging Studio | M05 Brand System, M13 Visual Studio, M16 Platform Intelligence |
| M32 Content Series Universe | M05 Brand System, M11 Script Studio, M19 Content Universe, M20 Campaign Factory |
| M33 Audience Growth Engine | M04 Audience/Market, M17 Performance, M20 Campaign Factory |
| M34 Creative Experimentation Engine | M10 Hook Laboratory, M16 Platform Intelligence, M17 Performance |
| M35 Content Learning Intelligence | M17 Performance, M23 AI Orchestrator, M03 Research |
| M36 Localization & Cultural Adaptation | M11 Script Studio, M15 Audio Studio, M16 Platform Intelligence |
| M37 Creative Asset Intelligence | M13 Visual Studio, M14 Video Studio, M21 Media Library, M22 Export Center |
| M38 Distribution Intelligence | M16 Platform Intelligence, M17 Performance, M20 Campaign Factory, M22 Export Center |

**Règle d'architecture :** M26–M38 sont des identifiants de systèmes/capacités pour le suivi des exigences et la conception. Ils ne doivent pas être transformés automatiquement en 13 nouvelles applications ou en 13 entrées principales de navigation. Les écrans peuvent être intégrés dans les modules parents existants.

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

Les tables ci-dessous sont des entités logiques candidates à intégrer au schéma D1 existant après audit, pas des migrations à exécuter immédiatement.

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
5. Les fichiers binaires restent dans R2 ou dans le stockage local contrôlé; D1 conserve les métadonnées et relations.
6. Les migrations sont versionnées, testées et réversibles lorsque cela est possible.
7. Aucun secret API ne doit être stocké dans D1 ou R2.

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

1. **Fondations et modèle de données** : vérifier D1/R2/Worker, sécurité, jobs, stockage et contrats API.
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
| REQ-EXT-015 | Préserver les décisions de sécurité et d'architecture | Pas de Firebase, pas d'auto-publication V1, pas de NEXA/Workers étrangers | À FAIRE |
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
- **Non réalisé :** aucun code, écran, schéma D1, intégration, rendu ou déploiement n'est déclaré terminé par la création de ce document.
- **Fichiers originaux :** conservés; ce document est un complément et ne les remplace pas.
- **Prochaine étape recommandée :** intégrer ce complément au référentiel maître après revue des conflits éventuels, puis établir un lot de construction avec exigences atomiques, fichiers, tests et preuves avant toute modification du code.

## 16. Références documentaires et hiérarchie

1. `NO_LIMITS_MEDIA_NETWORK_EXECUTION_PROTOCOL.md` — règles obligatoires d'exécution, sécurité et suivi.
2. `NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md` — référence produit et architecture actuelle.
3. `Texte collé(9).txt` — vision étendue et décision de conserver 25 modules principaux.
4. Le présent document — extension approuvée M26–M38, complémentaire et subordonnée aux décisions de référence ci-dessus.

En cas de contradiction, le protocole obligatoire et les décisions du document maître unique priment. Toute modification de ces décisions doit être explicitement proposée et validée par le propriétaire.


# FIN DU DOCUMENT MAÎTRE UNIQUE — VERSION INTÉGRÉE M26–M38

Ce fichier est le document de référence consolidé. Il regroupe la vision, les décisions actuelles, les phases, les modules, l'architecture, le modèle de données, l'arborescence cible, les tests, le déploiement et les sources documentaires récupérées. Il ne certifie pas que le logiciel ou les intégrations sont déjà construits.