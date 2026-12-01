# NO LIMITS MEDIA NETWORK
# DOCUMENT MAÎTRE UNIQUE — ÉDITION RENFORCÉE NIVEAU 3
## Vision complète, 38 systèmes, administration visuelle, gestion des API, sécurité, fonctionnement et plan de réalisation

**Version :** 4.0 — consolidation du 1 décembre 2026  
**Statut :** référence produit et cahier de construction à faire appliquer  
**Langue de référence :** français naturel, avec noms de modules conservés pour faciliter le suivi  
**Projet :** NO LIMITS MEDIA NETWORK (NLMN)  
**Dépôt :** Ndombe234/NO-LIMIT-NETWORK  
**Principe directeur :** un seul produit, une seule base de données principale, une seule source de vérité et des fournisseurs interchangeables.

---

# 1. À QUOI DOIT SERVIR NO LIMITS MEDIA NETWORK ?

NO LIMITS MEDIA NETWORK doit devenir un véritable atelier numérique de recherche, d'intelligence, de création, de production, de diffusion préparée et d'analyse. Ce n'est pas seulement un site vitrine, une page de discussion avec une IA ou un assemblage de boutons qui ne font rien.

L'utilisateur doit pouvoir partir d'une idée très simple, même incomplète, et être accompagné jusqu'à un résultat concret : recherche du sujet, compréhension du public, choix d'un angle, rédaction, création des images, préparation de la voix et de la musique, montage, adaptation à plusieurs formats, export et analyse des résultats après publication.

Le système doit aussi pouvoir servir à plusieurs domaines de création : vidéos courtes, vidéos longues, musique, clips, podcasts, images, carrousels, séries, documentaires, tutoriels, contenus éducatifs, technologie, intelligence artificielle, jeux vidéo, anime, cinéma, science, espace, business, entrepreneuriat, culture, sport, voyage et nouveaux domaines que le propriétaire pourra ajouter.

L'ambition est de réunir dans un même espace les outils, les intelligences artificielles, les services de recherche, les logiciels de création et les fournisseurs spécialisés nécessaires à ces activités. NLMN doit savoir choisir le bon outil pour le travail demandé, expliquer ce qu'il va utiliser, exécuter les étapes autorisées et conserver le résultat.

Le système doit rester honnête : il ne doit jamais prétendre qu'une vidéo est montée si aucun fichier final n'a été produit, qu'une API est active si elle n'a pas été testée, qu'une tendance est réelle sans source, ou qu'une publication a été faite si l'utilisateur ne l'a pas publiée.

## 1.1 Les quatre principes fondamentaux

1. **Administration visuelle :** le propriétaire doit pouvoir gérer le site depuis le site lui-même, sans devoir modifier le programme pour chaque réglage courant.
2. **Fournisseurs interchangeables :** une fonction ne doit pas dépendre définitivement d'une seule entreprise. Plusieurs fournisseurs peuvent proposer le même service.
3. **Construction modulaire :** chaque partie doit pouvoir évoluer sans obliger à reconstruire toute la plateforme.
4. **Contrôle et preuves :** chaque action importante doit être autorisée, enregistrée, vérifiable et réversible lorsque cela est possible.

## 1.2 Priorité économique

Le projet doit privilégier les outils gratuits, les logiciels libres et les traitements réalisables localement. Aucune dépense, aucun abonnement et aucun appel payant ne doivent être activés automatiquement. Avant d'utiliser un service payant, le site doit afficher le coût connu, la limite, le période concernée et demander une autorisation claire.

Le fait qu'un fournisseur propose une offre gratuite ne garantit pas qu'elle soit accessible depuis le Cameroun, qu'elle accepte l'usage commercial, qu'elle ne demande pas une carte bancaire ou qu'elle fournisse un quota suffisant. Chaque cas doit être vérifié avant activation.

---

# 2. DÉCISIONS D'ARCHITECTURE QUI FONT AUTORITÉ

Cette section remplace les choix contradictoires des anciens documents. Elle doit être appliquée dans les nouvelles constructions, dans Google AI Studio et dans les modifications du dépôt.

## 2.1 Firebase est définitivement retiré

Firebase ne fait plus partie de NLMN. Il ne faut pas ajouter Firebase Authentication, Firestore, Firebase Storage, Firebase Functions, ni installer de dépendance Firebase pour ce projet.

Aucune partie du site ne doit dépendre de Firebase, même si un outil de construction propose de l'ajouter automatiquement. Si un générateur de code propose Firebase par défaut, cette proposition doit être refusée et remplacée par l'architecture définie ici.

## 2.2 La base de données principale est Supabase

Le projet Supabase nommé **NO LIMIT NETWORK** est le projet de données de NLMN. Il ne faut pas le confondre avec l'ancien nom NEXA qui avait été cité par erreur dans des échanges précédents.

Supabase doit être le lieu central où sont conservés les comptes, les espaces de travail, les projets, les scripts, les paramètres, les fournisseurs, les références de clés API, les historiques, les tâches et les informations nécessaires au fonctionnement du site.

Supabase apporte trois services essentiels :
- **La base PostgreSQL :** elle conserve les informations organisées et les relations entre les éléments.
- **L'authentification :** elle gère les comptes, les connexions et les sessions.
- **Le stockage de fichiers :** il conserve les images, vidéos, sons, documents et exports, dans des espaces privés lorsque les fichiers ne doivent pas être publics.

La base distante est la source de vérité. Le stockage local du navigateur ou de l'ordinateur ne doit servir que de cache temporaire, de file hors ligne contrôlée ou de sauvegarde provisoire. Il ne doit pas devenir une deuxième base principale concurrente.

## 2.3 Cloudflare reste la porte d'entrée et le moteur d'exécution

Cloudflare Workers doit recevoir les demandes du site, vérifier les droits, appliquer les règles de sécurité, choisir les fournisseurs, communiquer avec Supabase et exécuter les opérations autorisées.

Cloudflare héberge l'application et son interface publique. Les fichiers du site sont servis avec les ressources statiques prévues pour l'application. Les opérations qui nécessitent une protection ou une clé secrète passent par le serveur, jamais directement depuis le navigateur.

Les gros traitements vidéo ou audio qui ne sont pas adaptés à une exécution courte dans le cloud pourront être confiés à un outil local sécurisé sur l'ordinateur du propriétaire, après vérification de sa disponibilité. Cet outil local ne doit pas être ouvert librement à Internet.

## 2.4 Répartition des responsabilités

- **Google AI Studio :** outil de construction et d'itération de l'application. Il peut proposer du code, des écrans et des fonctions, mais ses résultats doivent être contrôlés avant d'être acceptés.
- **GitHub :** conserve les versions du code, les modifications et l'historique du projet.
- **Supabase :** conserve les données et les fichiers de référence de NLMN.
- **Cloudflare :** héberge le site et exécute les opérations protégées.
- **NLMN lui-même :** fournit au propriétaire les écrans d'administration, les modules métier, les règles de fonctionnement et les connexions aux fournisseurs.
- **ChatGPT :** aide à analyser les documents, définir les besoins, contrôler le code, examiner les résultats, préparer les tests, détecter les contradictions et proposer ou effectuer les corrections autorisées.

Aucun outil ne doit être présenté comme ayant réalisé un travail qui n'a pas été effectivement vérifié.

## 2.5 Ce qui est interdit

- Firebase sous toutes ses formes.
- Une base D1 ou un stockage R2 parallèle qui ferait double emploi avec Supabase pour les mêmes données métier ou les mêmes fichiers.
- Le stockage principal des projets dans le navigateur.
- Les clés API dans le code visible du site, dans les fichiers publics ou dans GitHub.
- Les clés API en clair dans les journaux, les exports ou les réponses du serveur.
- Les modifications des ressources d'autres projets, notamment celles de NEXA ou des Workers Cloudflare préexistants qui ne sont pas dédiés à NLMN.
- La fusion dans la branche principale ou le déploiement de production sans autorisation explicite.
- La publication automatique sur les réseaux sociaux dans la première version.
- Les coûts ou abonnements activés sans accord.
- Les chiffres, tests, connexions et fonctionnalités inventés.

---

# 3. LE TABLEAU DE BORD GÉNÉRAL DU PROPRIÉTAIRE

Le site doit comporter un véritable tableau de bord de pilotage, accessible après connexion. Il doit permettre au propriétaire de voir et de contrôler le fonctionnement de NLMN sans devoir aller dans plusieurs consoles techniques pour les opérations courantes.

Le tableau de bord général doit afficher les informations réellement disponibles :
- projets en cours, terminés ou en attente ;
- tâches en cours, terminées, bloquées ou en échec ;
- créations récentes ;
- fichiers et médias enregistrés ;
- fournisseurs disponibles, en attente de test, désactivés ou en erreur ;
- état des capacités de création ;
- consommation connue et limites connues ;
- alertes de sécurité et d'administration ;
- historique des opérations ;
- actions qui attendent une validation du propriétaire.

Les compteurs doivent venir des données réellement enregistrées. Si une donnée n'est pas disponible, le site doit afficher « non renseigné », « non connecté » ou « non mesuré ». Il ne doit jamais remplacer une donnée inconnue par un chiffre inventé.

## 3.1 Administration visuelle

Le propriétaire doit pouvoir, depuis le site :
- activer ou désactiver une fonction ;
- régler les préférences autorisées ;
- ajouter un fournisseur ;
- ajouter, remplacer, tester, désactiver ou révoquer une clé ;
- associer un fournisseur à une ou plusieurs capacités ;
- choisir un fournisseur principal et des solutions de remplacement ;
- fixer des limites d'utilisation et des plafonds de dépenses ;
- consulter les erreurs et les historiques ;
- modifier les paramètres généraux autorisés ;
- ajouter progressivement de nouveaux modules et de nouvelles capacités.

Les réglages qui peuvent casser le fonctionnement du site doivent présenter un avertissement, un aperçu du changement et une demande de confirmation.

---

# 4. API MANAGER — LE CENTRE DE GESTION DE TOUTES LES CLÉS API

L'API Manager est une fonction centrale de NLMN. Il ne doit pas être une simple page décorative ou une liste de noms de fournisseurs. Il doit communiquer avec le serveur et la base distante pour que les changements réalisés dans le site modifient réellement la configuration utilisée par les modules.

Le propriétaire doit pouvoir saisir lui-même les clés API dans l'interface du site. Il ne doit jamais être obligé de les envoyer dans une conversation, un ticket ou un fichier public.

Une fois une clé enregistrée, le site ne doit plus pouvoir afficher sa valeur complète. Il doit seulement montrer son fournisseur, son nom interne, la capacité à laquelle elle est affectée, son environnement, son état, sa date de test et une empreinte masquée. Pour changer une clé, le propriétaire en saisit une nouvelle. L'ancienne est désactivée ou révoquée selon l'action choisie.

## 4.1 Les 20 besoins de service à gérer

Le registre initial comprend vingt grandes familles. Chaque famille doit avoir sa propre page ou vue de gestion, ses fournisseurs, ses modèles, ses clés, ses limites et ses règles de sélection.

1. **Rédaction et génération de texte :** scripts, titres, descriptions, publications, briefs, résumés et textes de travail.
2. **Raisonnement et analyse :** comparaisons, synthèses, planification, réflexion multi-étapes et résolution de problèmes.
3. **Développement logiciel :** création, explication, vérification, revue et correction de code.
4. **Recherche Web, scientifique et documentaire :** recherche de sources, études, pages officielles, références et informations récentes.
5. **Lecture et extraction de documents :** lecture de PDF, tableaux, documents, présentations et extraction de données.
6. **Tendances, référencement et mots-clés :** veille, recherche de niches, mots-clés, sujets émergents et optimisation.
7. **Audience et intelligence sociale :** analyse de signaux publics, questions récurrentes et commentaires accessibles légalement.
8. **Recherche de médias et d'actifs sous licence :** recherche d'images, vidéos, sons, icônes, ressources et informations de droits.
9. **Génération d'images :** création d'images, illustrations, concepts visuels et variantes.
10. **Édition et compréhension d'images :** retouche, amélioration, restauration, lecture et analyse visuelle.
11. **Génération vidéo :** création de séquences à partir de texte, d'images ou d'autres entrées acceptées.
12. **Animation et motion design :** animation d'images, mouvements, transitions et éléments graphiques animés.
13. **Montage et rendu vidéo :** assemblage, découpage, timeline, transitions, export et contrôle du fichier final.
14. **Transcription et reconnaissance vocale :** transformation de la parole en texte, horodatage et autres fonctions autorisées.
15. **Voix et synthèse vocale :** narration, lecture de texte, variantes de voix et variantes linguistiques autorisées.
16. **Musique et effets sonores :** musique, ambiances, effets et éléments sonores.
17. **Traitement audio :** nettoyage, séparation, normalisation, mixage et amélioration du son.
18. **Traduction, localisation et sous-titres :** traduction, adaptation culturelle, sous-titres et préparation du doublage.
19. **Intégrations de plateformes et distribution :** préparation des contenus, métadonnées, statistiques et connexions autorisées aux plateformes.
20. **Analyses et performances :** mesures, rapports, comparaisons et apprentissage à partir de données réellement obtenues.

L'orchestration des agents, les workflows, le contrôle qualité, la mémoire et le routage sont des fonctions communes à plusieurs familles. Elles ne doivent pas dépendre d'un seul fournisseur.

## 4.2 Capacité demandée : jusqu'à 100 000 identifiants par besoin

L'objectif de conception est de permettre au propriétaire d'enregistrer jusqu'à **100 000 références d'identifiants API pour chacune des vingt capacités**.

Cela représente une cible théorique pouvant atteindre deux millions d'affectations capacité-identifiant lorsque les vingt catégories sont remplies séparément. Une même clé peut être associée à plusieurs capacités si le fournisseur l'autorise, sans devoir copier le secret à chaque fois.

Cette cible signifie que le registre doit être conçu pour un grand volume : recherche, filtres, pages, import par lots, classement, affectation et gestion des états. Le site ne doit jamais essayer de charger toutes les clés en une seule fois. Il doit afficher les résultats par pages et permettre de retrouver rapidement un fournisseur ou une clé.

Cette capacité ne signifie pas que cent mille clés peuvent être utilisées en même temps, que les fournisseurs acceptent autant de comptes, que les quotas deviennent illimités ou que le service est gratuit. Le nombre de références enregistrées, le nombre de clés actives, les appels simultanés, le débit autorisé, les quotas et les dépenses sont des choses différentes.

La cible de cent mille entrées par capacité ne sera considérée comme atteinte qu'après des essais de charge réels, des mesures de stockage, des mesures de rapidité, des tests de sécurité et une vérification des coûts. Elle ne doit pas être présentée comme déjà disponible simplement parce qu'un formulaire ou une table existe.

## 4.3 Ajouter une clé depuis le site

Le parcours attendu est simple :
1. Le propriétaire ouvre l'API Manager.
2. Il choisit l'une des vingt capacités.
3. Il choisit un fournisseur déjà enregistré ou en ajoute un.
4. Il donne un nom interne à la clé pour la reconnaître.
5. Il choisit son environnement : test, développement ou production.
6. Il saisit la clé dans un champ masqué.
7. Il choisit la ou les capacités auxquelles elle peut servir.
8. Il enregistre.
9. Le serveur vérifie que l'action vient bien du propriétaire, protège la clé et conserve seulement les éléments nécessaires.
10. Le site confirme l'enregistrement sans renvoyer la valeur secrète.

Le site doit aussi prévoir une importation par lots sécurisée pour les grandes quantités. Cette fonction doit traiter les fichiers en petites portions, détecter les doublons, signaler les lignes incorrectes et ne jamais conserver un fichier d'import contenant des clés en clair après le traitement. L'importation ne doit pas contourner les contrôles du propriétaire.

## 4.4 Protection des clés

Les clés API sont des secrets. Une personne qui les obtient peut parfois utiliser le compte du propriétaire, consommer ses quotas ou engager des dépenses.

Les règles suivantes sont obligatoires :
- seul le propriétaire autorisé peut ajouter, remplacer, activer ou révoquer les clés ;
- les clés ne sont jamais écrites dans le code du navigateur ;
- elles ne sont jamais stockées dans le stockage local du navigateur ;
- elles ne sont jamais enregistrées en clair dans la base ;
- elles ne sont jamais affichées à nouveau après enregistrement ;
- elles ne sont jamais envoyées dans les journaux ou les rapports ;
- elles sont chiffrées avant leur conservation distante ;
- la clé principale servant à protéger les secrets reste dans un espace serveur protégé, séparé des données ;
- les sauvegardes et les opérations de restauration doivent préserver le chiffrement ;
- les environnements de test et de production sont séparés ;
- les accès et changements importants sont consignés sans enregistrer les secrets.

Le système doit utiliser une méthode de chiffrement reconnue et vérifiée, pas une méthode inventée pour le projet. La rotation de la clé principale, le remplacement d'une clé API et la révocation d'urgence doivent être prévus et testés.

## 4.5 Les écrans obligatoires de l'API Manager

Le tableau de bord doit comporter au minimum :

**Vue générale :** résumé des capacités, fournisseurs, clés enregistrées, clés actives, tests en attente, erreurs, limites et coûts connus.

**Catalogue des capacités :** les vingt besoins, avec leur état, le nombre de fournisseurs et le nombre d'identifiants associés.

**Catalogue des fournisseurs :** ajout, modification des informations, documentation officielle, pays ou régions disponibles, modèles proposés, tarifs, quotas, restrictions et statut de vérification.

**Gestion des clés :** ajout, remplacement, test, activation, suspension, désactivation, révocation, filtres, recherche, étiquettes et pagination.

**Gestion des modèles :** choix du modèle proposé par un fournisseur, version, capacité prise en charge, limites et état.

**Routage et priorité :** choix du fournisseur principal, des solutions de remplacement et des règles de sélection.

**Budgets et quotas :** plafonds par fournisseur, par clé, par capacité et par période, avec alertes et blocage préventif lorsque les informations sont disponibles.

**Tests et santé :** historique des tests, date du dernier contrôle, résultat, erreur, disponibilité et limites constatées.

**Historique administratif :** qui a fait quoi, quand, sur quelle configuration, avec quel résultat, sans jamais révéler une clé.

**Paramètres du site :** activation de fonctions, réglages globaux autorisés, langues, limites et options d'administration.

## 4.6 Fournisseurs interchangeables

Chaque fournisseur doit être ajouté au moyen d'un connecteur compatible avec les règles communes de NLMN.

Le but est que les modules de rédaction, d'image, de vidéo, d'audio ou d'analyse demandent un service à NLMN sans connaître les détails propres à chaque entreprise. NLMN choisit ensuite le fournisseur et lui transmet la demande de la bonne manière.

Lorsqu'un nouveau fournisseur apparaît :
- on vérifie sa documentation officielle ;
- on vérifie les services qu'il propose réellement ;
- on vérifie les pays, les quotas, les prix, les licences et les restrictions ;
- on ajoute ou adapte son connecteur ;
- on exécute les tests prévus ;
- on l'enregistre dans le catalogue ;
- on l'associe aux capacités compatibles ;
- on le laisse en attente tant que les contrôles ne sont pas réussis ;
- le propriétaire peut ensuite l'activer et choisir sa priorité.

Un fournisseur qui respecte déjà les règles communes peut être ajouté sans réécrire les modules métier. Un fournisseur qui utilise une méthode complètement différente peut nécessiter un nouveau connecteur ou une évolution du contrat commun. Il ne faut donc pas promettre qu'absolument tous les fournisseurs pourront être ajoutés sans aucune modification du programme.

## 4.7 Choix automatique du fournisseur

Lorsqu'un module demande une image, une vidéo, une analyse ou un autre service, le routeur doit :
1. comprendre la catégorie de travail demandée ;
2. identifier les fournisseurs qui proposent réellement cette fonction ;
3. exclure les fournisseurs désactivés, non testés, incompatibles ou interdits ;
4. vérifier la région, les droits, les limites, les quotas et le budget autorisé ;
5. respecter les priorités définies par le propriétaire ;
6. sélectionner une clé valide ;
7. exécuter la demande ;
8. enregistrer le résultat et les informations d'usage disponibles ;
9. proposer une solution de remplacement uniquement si elle a été autorisée et si elle est compatible.

Le système peut privilégier un fournisseur gratuit ou moins coûteux si le propriétaire l'a choisi. Il ne doit jamais basculer silencieusement vers un fournisseur payant.

La rotation des clés ne doit jamais servir à contourner une limite, une suspension ou les conditions d'un fournisseur. Si le fournisseur impose une limite, NLMN doit respecter cette limite, attendre la remise à zéro ou bloquer la tâche.

---

# 5. LES 25 GRANDS MODULES PRINCIPAUX

Les vingt-cinq modules suivants constituent l'organisation principale du produit. Chaque module a une mission claire, mais il peut partager des données et des fournisseurs avec les autres.

## M01 — COMMAND CENTER : centre de pilotage

C'est la page d'accueil de travail. Elle présente les projets, les tâches, les alertes, les créations récentes, les opérations en attente et l'état réel des services. L'utilisateur doit pouvoir reprendre un travail interrompu, ouvrir un module et comprendre ce qui nécessite son attention.

L'intelligence artificielle peut résumer l'activité et suggérer la prochaine action à partir des données réelles. Elle ne doit pas inventer des statistiques ou des états de fonctionnement.

## M02 — AI CONTROL CENTER : centre de contrôle de l'intelligence artificielle

C'est l'espace où le propriétaire organise les modèles, fournisseurs, clés, capacités, priorités et règles d'utilisation. Il travaille avec l'API Manager et permet de comparer les solutions disponibles.

Il doit montrer clairement quel fournisseur est réellement connecté, lequel attend un test et lequel n'est pas encore compatible.

## M03 — RESEARCH & INTELLIGENCE ENGINE : recherche et compréhension

Ce module rassemble les recherches documentaires, les sources, les informations utiles, les comparaisons, les synthèses et la vérification des affirmations.

Une recherche doit conserver ses sources et ses dates. Le résultat doit distinguer les faits vérifiés, les hypothèses et les interprétations.

## M04 — DISCOVERY INTELLIGENCE : découverte de sujets

Ce module aide à trouver des sujets, des niches, des sous-niches, des questions, des tendances et des angles encore peu exploités.

L'utilisateur peut explorer par domaine, pays, langue, public et plateforme. Les résultats doivent indiquer leur provenance et la date d'observation.

## M05 — MARKET & AUDIENCE INTELLIGENCE : marché et public

Ce module aide à comprendre à qui s'adresse un contenu, quels problèmes le public cherche à résoudre, quelles questions reviennent et quels besoins semblent insuffisamment couverts.

Il doit distinguer les informations réellement observées des hypothèses sur le public.

## M06 — VIRAL & OPPORTUNITY LAB : laboratoire d'opportunités

Ce module propose des concepts de contenus, des angles, des accroches et des variantes. Il peut comparer plusieurs idées selon des critères explicables : intérêt potentiel, clarté, originalité, faisabilité et adéquation au public.

Il ne doit jamais garantir qu'une vidéo deviendra virale ni présenter un score heuristique comme une prédiction certaine.

## M07 — STRATEGY & PLANNING : stratégie et planification

Ce module transforme les idées retenues en plans concrets : objectifs, calendrier, formats, séries, campagnes, ressources et étapes de production.

Il doit permettre de voir ce qui peut être réalisé avec les ressources réellement disponibles.

## M08 — SCRIPT & STORY STUDIO : écriture et narration

Ce module permet de créer, modifier, organiser et comparer des scripts, dialogues, narrations, structures d'histoires et versions.

Il doit conserver les versions précédentes et permettre de relier les affirmations importantes à leurs sources.

## M09 — CONTENT FACTORY : usine de contenus

Ce module organise la transformation d'une idée en plusieurs contenus cohérents : épisodes, séries, campagnes, variantes et formats adaptés.

Il doit réutiliser les ressources et les informations déjà validées au lieu de recréer inutilement le même travail.

## M10 — VISUAL INTELLIGENCE & IMAGE STUDIO : intelligence visuelle et images

Ce module permet de rechercher des images, créer des visuels, éditer des images, comparer des variantes, préparer des miniatures et conserver les droits et les sources des ressources.

Une image générée, trouvée ou importée doit avoir un statut clair et une provenance lorsque celle-ci est connue.

## M11 — VIDEO GENERATION ENGINE : génération vidéo

Ce module organise la création de séquences vidéo à partir de textes, d'images ou d'autres éléments acceptés par les fournisseurs disponibles.

Il doit gérer les durées, formats, versions, résultats, erreurs et limites. Une demande ne doit être déclarée terminée que lorsqu'un fichier réel a été produit et vérifié.

## M12 — AUDIO & VOICE INTELLIGENCE : audio et voix

Ce module rassemble la transcription, la synthèse vocale, les narrations, la musique, les effets sonores, le nettoyage et les traitements audio.

Les droits d'utilisation des voix, musiques et sons doivent être contrôlés. Les voix de personnes réelles ne doivent pas être utilisées sans autorisation appropriée.

## M13 — MEDIA PRODUCTION FACTORY : atelier de production multimédia

Ce module coordonne les ressources visuelles, sonores et vidéo pour fabriquer un contenu final. Il organise les étapes, les versions, les fichiers, les rendus et les contrôles de qualité.

Il doit pouvoir utiliser les outils locaux disponibles lorsque cela est plus adapté, sans rendre le site dépendant d'un ordinateur toujours allumé.

## M14 — LOCALIZATION & GLOBAL CONTENT : adaptation internationale

Ce module adapte les contenus à plusieurs langues et publics. Il prend en charge la traduction, les sous-titres, les variantes de narration et les adaptations culturelles.

Il doit préserver le sens original et signaler les éléments qui nécessitent une validation humaine.

## M15 — REPURPOSING ENGINE : transformation en plusieurs formats

Ce module transforme un contenu source en formats différents : vidéo longue vers extraits courts, podcast vers citations, article vers vidéo, vidéo vers article, carrousel ou publication visuelle.

Le contenu source doit toujours être conservé. Les variantes doivent être reliées à leur origine.

## M16 — PLATFORM INTELLIGENCE : intelligence des plateformes

Ce module conserve les règles et profils des plateformes : formats, dimensions, durées, métadonnées, titres, descriptions, mots-clés, hashtags et recommandations de préparation.

Les règles doivent être datées et vérifiées. Le module ne doit pas prétendre connaître les algorithmes secrets des plateformes.

## M17 — DISTRIBUTION & PUBLISHING CENTER : préparation de la diffusion

Ce module prépare les fichiers, descriptions, miniatures, sous-titres, métadonnées et listes de contrôle pour chaque plateforme.

Dans la première version, la publication reste manuelle : le site prépare le contenu et l'utilisateur le publie lui-même. Une automatisation future nécessitera une décision distincte et des autorisations officielles.

## M18 — COMMUNITY & ENGAGEMENT INTELLIGENCE : communauté et échanges

Ce module aide à comprendre les commentaires accessibles, classer les retours, repérer les questions fréquentes, préparer des réponses et proposer de nouveaux contenus à partir des échanges.

Les réponses publiques et les actions sensibles doivent rester sous contrôle humain.

## M19 — ANALYTICS & PERFORMANCE INTELLIGENCE : analyse des résultats

Ce module rassemble les statistiques réellement disponibles : vues, interactions, clics, abonnements, durée de visionnage, rétention et autres mesures autorisées.

Chaque donnée doit indiquer si elle vient d'une saisie manuelle, d'un fichier importé ou d'une connexion officielle. Les périodes et définitions doivent être conservées.

## M20 — GROWTH & OPTIMIZATION ENGINE : croissance et amélioration

Ce module étudie les résultats des contenus et propose des améliorations pour les sujets, les formats, les titres, les miniatures et les calendriers.

Il doit apprendre à partir de résultats réels, pas de statistiques imaginées ou de promesses de croissance.

## M21 — BUSINESS & MONETIZATION ENGINE : activités commerciales et revenus

Ce module aide à organiser les possibilités de revenus : prestations, services, affiliation, partenariats, sponsoring, produits numériques, licences et offres commerciales.

Il doit permettre de suivre les prospects, les propositions, les revenus déclarés, les dépenses et la rentabilité. Les moyens de paiement doivent être évalués selon leur disponibilité réelle dans le pays de l'utilisateur. Aucune solution de paiement ne doit être considérée comme obligatoire sans vérification.

## M22 — ASSET & KNOWLEDGE MANAGEMENT : bibliothèque et connaissances

Ce module centralise les projets, documents, images, vidéos, sons, scripts, modèles, prompts, licences et ressources réutilisables.

Il doit permettre la recherche, le classement, le versionnage, la déduplication, l'archivage et la restauration. Les droits d'accès doivent être respectés.

## M23 — WORKFLOW & AI AGENT ORCHESTRATOR : coordination des agents

Ce module décompose une demande en étapes et confie chaque étape au rôle spécialisé approprié : recherche, analyse, rédaction, image, vidéo, audio, localisation, contrôle qualité ou distribution.

Il doit gérer les dépendances, les erreurs, les reprises, les annulations, les validations humaines et les budgets. Un agent ne peut pas acheter, publier, engager un compte ou dépenser sans autorisation.

## M24 — INTEGRATION & EXTENSION HUB : centre des connexions et extensions

Ce module rassemble le catalogue des API, des connecteurs, des outils externes et des extensions. Il permet de vérifier la documentation, les autorisations, les régions, les quotas, les versions et les résultats de tests.

Il doit permettre d'ajouter de nouveaux fournisseurs et de nouvelles capacités sans dupliquer les fonctions existantes.

## M25 — SYSTEM ADMINISTRATION, SECURITY & OPERATIONS : administration et sécurité

Ce module contrôle les utilisateurs, rôles, permissions, sessions, journaux, sauvegardes, restaurations, alertes, incidents, quotas, paramètres et santé du système.

Le propriétaire doit disposer du contrôle administratif exclusif. Les autres utilisateurs ne doivent recevoir que les droits explicitement accordés.

---

# 6. LES 13 SYSTÈMES COMPLÉMENTAIRES M26 À M38

Les systèmes M26 à M38 complètent les vingt-cinq grands modules. Ils ne doivent pas automatiquement devenir treize applications séparées. Ils peuvent apparaître comme des fonctions ou espaces de travail dans les modules principaux.

## M26 — AUDIENCE INTELLIGENCE ENGINE

Approfondit la compréhension du public, des attentes, des questions et des comportements observables. Il doit fournir des analyses datées, avec sources, méthode, limites et niveau de confiance.

## M27 — VIRAL CONTENT ENGINE

Aide à identifier et comparer des opportunités de contenu. Il propose des concepts distincts et explique les critères utilisés. Il ne garantit jamais la viralité.

## M28 — RETENTION ENGINEERING

Analyse la structure d'un script ou d'une vidéo pour repérer les longueurs, répétitions, transitions faibles et promesses narratives non résolues. Les recommandations doivent être reliées à des passages précis ou à des repères temporels lorsque disponibles.

## M29 — SCENE INTELLIGENCE ENGINE

Transforme un script en scènes, plans, intentions visuelles, durées et besoins de ressources. Il maintient la cohérence entre l'histoire, les images, le son et le montage.

## M30 — ANIMATION & MOTION STUDIO

Prépare les animations, mouvements, transitions et éléments de motion design. Les rendus doivent être vérifiés avec les outils et le matériel réellement disponibles.

## M31 — THUMBNAIL & CONTENT PACKAGING STUDIO

Prépare les miniatures, titres, descriptions et variantes de présentation. Le résultat doit correspondre au contenu réel et respecter les règles de chaque plateforme.

## M32 — CONTENT SERIES UNIVERSE

Organise les séries et univers éditoriaux : personnages, épisodes, saisons, thèmes, règles de continuité et ressources communes.

## M33 — AUDIENCE GROWTH ENGINE

Aide à construire une stratégie de croissance à partir d'objectifs, de données de départ, d'un calendrier et de résultats réellement observés. Il ne garantit aucun nombre d'abonnés.

## M34 — CREATIVE EXPERIMENTATION ENGINE

Organise les comparaisons de variantes : accroches, miniatures, titres, formats et structures. Il doit conserver les hypothèses, les conditions et les résultats.

## M35 — CONTENT LEARNING INTELLIGENCE

Transforme les résultats vérifiés en enseignements réutilisables. Il doit expliquer d'où vient chaque conclusion et permettre au propriétaire de l'accepter ou de la refuser.

## M36 — LOCALIZATION & CULTURAL ADAPTATION ENGINE

Approfondit l'adaptation linguistique et culturelle : expressions, références, sous-titres, narration et cohérence du message. Une traduction automatique ne doit pas être considérée comme validée sans contrôle adapté.

## M37 — CREATIVE ASSET INTELLIGENCE

Suit l'origine, les droits, les versions et les utilisations de chaque image, son, vidéo, police, modèle et autre ressource créative.

## M38 — DISTRIBUTION INTELLIGENCE ENGINE

Prépare les lots de diffusion par plateforme, langue et format. Il rassemble les fichiers, métadonnées, checklists et informations de publication manuelle.

---

# 7. COMMENT LES MODULES DOIVENT TRAVAILLER ENSEMBLE

Les modules ne doivent pas fonctionner comme des silos. Ils doivent partager les informations utiles selon les droits et les autorisations.

Exemple : le propriétaire demande « prépare une vidéo de quatre minutes sur un sujet scientifique ».

NLMN doit pouvoir :
1. demander ou clarifier le sujet et le public visé ;
2. rechercher des sources fiables ;
3. vérifier les dates et les affirmations ;
4. analyser les besoins du public ;
5. proposer plusieurs angles ;
6. préparer un plan ;
7. écrire le script ;
8. vérifier les affirmations et leurs sources ;
9. découper le script en scènes ;
10. préparer les besoins d'images et de vidéos ;
11. sélectionner les fournisseurs disponibles pour les images ou les séquences ;
12. préparer la narration et les sous-titres ;
13. organiser le montage ;
14. vérifier le fichier final ;
15. préparer le titre, la miniature et la description ;
16. produire les versions adaptées aux plateformes choisies ;
17. présenter un pack final prêt à publier ;
18. laisser le propriétaire publier manuellement ;
19. permettre ensuite de saisir ou importer les résultats réels ;
20. utiliser ces résultats pour améliorer les productions suivantes.

À chaque étape, NLMN doit expliquer ce qui est prêt, ce qui attend une action, ce qui est impossible et pourquoi. Il doit conserver les fichiers sources et les versions précédentes.

---

# 8. LES RÈGLES DE FONCTIONNEMENT DES FOURNISSEURS

Un fournisseur ne doit être utilisé que s'il est compatible avec le besoin et autorisé.

Pour chaque fournisseur, le registre doit conserver :
- son nom et son site officiel ;
- la documentation officielle ;
- les fonctions réellement proposées ;
- les modèles et versions connus ;
- les méthodes de connexion ;
- les pays et régions disponibles ;
- les quotas et limites ;
- les tarifs et éventuels frais ;
- les conditions d'utilisation ;
- les droits commerciaux et les restrictions ;
- la date de dernière vérification ;
- le résultat du dernier test ;
- les capacités auxquelles il peut être affecté.

Les statuts doivent être compréhensibles :
- **Non renseigné :** aucune information suffisante.
- **À vérifier :** la documentation ou les conditions n'ont pas été examinées.
- **Connecteur à construire :** le fournisseur est connu mais NLMN ne sait pas encore lui parler.
- **Test en attente :** le connecteur existe mais le test n'a pas été effectué.
- **Actif :** le test réel a réussi et les conditions nécessaires sont satisfaites.
- **Dégradé :** le service répond avec des problèmes.
- **Limité :** une limite ou un quota empêche certaines utilisations.
- **Désactivé :** le propriétaire l'a arrêté.
- **Révoqué :** l'accès ou la clé a été retiré.
- **Échec :** le dernier test a échoué.

Un fournisseur présent dans le catalogue n'est pas automatiquement connecté. Une clé enregistrée n'est pas automatiquement utilisable. Un test de connexion réussi ne prouve pas que toutes les fonctions du fournisseur marchent.

---

# 9. SÉCURITÉ ET CONTRÔLE EXCLUSIF DU PROPRIÉTAIRE

Le propriétaire est la seule personne qui peut gérer les clés et les réglages sensibles au départ.

Le rôle propriétaire doit être attribué par une procédure contrôlée. Aucun utilisateur ne doit pouvoir devenir propriétaire en modifiant son profil, en appelant une adresse serveur ou en modifiant une valeur dans son navigateur.

Chaque opération sensible doit être vérifiée côté serveur. Cacher un bouton dans l'interface ne suffit pas à protéger une fonction.

Les protections doivent couvrir :
- connexion et sessions ;
- contrôle des rôles et permissions ;
- confirmation des actions critiques ;
- protection contre les accès non autorisés ;
- protection contre les formulaires malveillants ;
- validation des données reçues ;
- limitation des appels abusifs ;
- protection des fichiers importés ;
- séparation des données de chaque compte ;
- sauvegardes et restauration ;
- journal des actions ;
- révocation rapide des accès ;
- absence de secrets dans les journaux.

Les actions sensibles à confirmer comprennent notamment : activation d'un fournisseur payant, changement de fournisseur de production, augmentation d'un plafond, import massif, rotation de la clé principale, suppression de données, publication externe et déploiement de production.

---

# 10. DONNÉES, FICHIERS ET HISTORIQUE

Les projets, scripts, paramètres, fournisseurs, capacités, références de clés, tâches, résultats, historiques et droits doivent être conservés dans la base distante NLMN.

Les fichiers volumineux — images, sons, vidéos, sous-titres, documents et exports — doivent être conservés dans le stockage distant prévu, avec des informations de propriétaire, de projet, de type, de droits et de version.

Chaque projet doit pouvoir être rouvert. Chaque modification importante doit pouvoir être retracée. Un fichier source ne doit pas être remplacé sans conserver la version précédente lorsque cette conservation est nécessaire.

Les fichiers privés ne doivent pas être rendus publics par défaut. Les liens temporaires doivent expirer lorsque cela est approprié.

Le stockage local peut aider à travailler hors connexion ou à accélérer l'affichage, mais il ne doit pas devenir la seule copie d'un travail important. La synchronisation doit signaler les conflits au lieu d'écraser silencieusement les changements.

---

# 11. QUALITÉ, DROITS ET RESPONSABILITÉ ÉDITORIALE

NLMN doit aider à créer des contenus utiles et de qualité sans tromper le public.

- Les affirmations factuelles doivent être reliées à des sources lorsque cela est nécessaire.
- Les faits, hypothèses, interprétations et éléments fictifs doivent être distingués.
- Les images, vidéos, sons, musiques, voix, polices et autres ressources doivent respecter leurs droits.
- Les titres et miniatures doivent correspondre au contenu réel.
- Les données d'audience doivent provenir de sources autorisées.
- Les mesures manuelles doivent rester identifiées comme manuelles.
- Les contenus générés doivent pouvoir être relus et corrigés.
- Les contenus finaux doivent être validés par le propriétaire avant diffusion.
- Le système ne doit pas créer de faux commentaires, faux abonnements, faux avis ou faux indicateurs.
- Le système ne doit pas utiliser le contournement des limites des fournisseurs comme méthode de fonctionnement.

---

# 12. LES TESTS QUI PROUVENT QUE LE SITE FONCTIONNE

Chaque fonction doit être testée dans son usage réel, pas seulement vérifiée dans le code.

Pour chaque module, les contrôles doivent couvrir :
- ouverture et navigation ;
- création d'un élément ;
- modification ;
- sauvegarde ;
- fermeture et réouverture ;
- recherche et filtres ;
- données absentes ;
- valeurs incorrectes ;
- erreurs de fournisseur ;
- permissions autorisées et refusées ;
- limites de volume ;
- reprise après interruption ;
- absence de perte de données ;
- absence de secret exposé ;
- fonctionnement avec les autres modules.

Pour l'API Manager, il faut notamment prouver :
- qu'un propriétaire peut gérer les clés ;
- qu'un autre compte ne le peut pas ;
- qu'une clé est enregistrée sans être renvoyée au navigateur ;
- qu'une clé chiffrée est conservée dans l'espace privé ;
- qu'une clé peut être remplacée, désactivée et révoquée ;
- qu'un fournisseur peut être associé à plusieurs capacités ;
- que plusieurs fournisseurs peuvent proposer le même besoin ;
- que le routeur choisit uniquement un fournisseur autorisé ;
- qu'un fournisseur payant n'est jamais utilisé sans accord ;
- que les listes de clés sont paginées ;
- que les volumes importants ne bloquent pas l'interface ;
- que la recherche, les filtres et les changements d'état restent corrects ;
- que la cible de 100 000 entrées par capacité est vérifiée par des tests de charge dédiés.

Les tests doivent être exécutés sur des données de test. Les clés réelles ne doivent pas être copiées dans les rapports. Les essais de charge doivent mesurer les ressources, la rapidité, les erreurs et les coûts.

---

# 13. NIVEAU DE DÉTAIL ET NIVEAU DE MATURITÉ

Le présent document est une spécification renforcée : il décrit la mission, les comportements attendus, les écrans, les règles, les limites, les liens entre modules et les preuves nécessaires.

Cela ne signifie pas que les 38 systèmes sont déjà construits.

Pour éviter toute confusion, chaque fonction doit être classée selon son avancement réel :
- **Définie :** le résultat attendu est décrit.
- **Conçue :** les écrans, données, dépendances et règles sont précisés.
- **Construite :** le code et les écrans existent.
- **Testée :** les tests adaptés ont été exécutés avec succès.
- **Intégrée :** la fonction travaille avec les autres modules et les données distantes.
- **Opérationnelle :** son usage réel est vérifié, ses limites sont connues et les preuves sont conservées.

Une fonction ne doit pas passer à l'étape suivante automatiquement. Une page visible ou un bouton ne suffit pas à prouver que la fonction marche.

---

# 14. PLAN DE CONSTRUCTION RECOMMANDÉ

La construction doit suivre un ordre qui évite de développer des fonctions dépendantes d'une fondation encore instable.

## Étape A — Audit et fondations

- Examiner tous les fichiers et dossiers du dépôt.
- Comparer le code présent avec le présent document.
- Identifier ce qui existe, ce qui est partiellement construit, ce qui est ancien et ce qui manque.
- Vérifier les connexions Supabase et Cloudflare de NLMN.
- Confirmer l'authentification, les droits et la protection des données.
- Vérifier les sauvegardes et les environnements de test.
- Conserver la branche principale intacte.

## Étape B — Centre de pilotage et administration

- Stabiliser le tableau de bord général.
- Finaliser le contrôle propriétaire.
- Construire l'API Manager.
- Mettre en place les vingt capacités.
- Mettre en place le registre des fournisseurs, modèles et clés.
- Mettre en place le chiffrement et le journal d'audit.
- Préparer les règles de routage, de quotas et de budgets.

## Étape C — Recherche et stratégie

- Recherche et sources.
- Découverte de sujets.
- Analyse du public.
- Opportunités et idées.
- Stratégie et calendrier.
- Vérification des affirmations.

## Étape D — Création

- Scripts et narration.
- Storyboards et scènes.
- Images et ressources visuelles.
- Voix, musique et sons.
- Génération vidéo.
- Montage et rendu.
- Contrôle de qualité.

## Étape E — Adaptation et distribution

- Traduction et adaptation culturelle.
- Transformation en formats multiples.
- Profils des plateformes.
- Miniatures et packaging.
- Préparation des packs de publication.
- Publication manuelle.

## Étape F — Analyse et amélioration

- Import et saisie des résultats.
- Connexions analytiques officielles lorsqu'elles sont autorisées.
- Expériences et comparaisons.
- Apprentissage à partir des résultats vérifiés.
- Recommandations de croissance.

## Étape G — Extensions et exploitation

- Ajouter de nouveaux fournisseurs.
- Ajouter des capacités.
- Étendre les agents et les workflows.
- Améliorer les outils locaux.
- Préparer l'ouverture à d'autres utilisateurs uniquement après les tests de sécurité et de fiabilité.

Chaque étape doit être validée avant de dépendre de la suivante lorsque les fondations sont nécessaires.

---

# 15. UTILISATION DE GOOGLE AI STUDIO ET CONTRÔLE DU CODE

Google AI Studio peut être utilisé comme outil de construction, mais il ne doit pas décider seul de l'architecture de NLMN.

Avant chaque lot, il faut lui donner une demande claire issue du présent document. Il doit travailler dans le dépôt existant, conserver les fonctions utiles et ne pas créer un deuxième projet parallèle.

Les règles à lui imposer :
- ne jamais ajouter Firebase ;
- utiliser Supabase comme base distante de référence ;
- utiliser Cloudflare pour l'hébergement et l'exécution protégée ;
- ne jamais placer de clé API dans le navigateur ;
- ne pas supprimer les fonctions existantes sans justification ;
- ne pas remplacer un module réel par une maquette ;
- ne pas fabriquer de données de démonstration présentées comme réelles ;
- conserver les tests et les mettre à jour ;
- ne pas fusionner dans la branche principale sans autorisation ;
- ne pas déployer en production sans autorisation.

Après chaque livraison d'AI Studio, le code doit être examiné, testé et comparé au présent document. Les corrections doivent être faites avant de considérer le lot comme accepté.

---

# 16. AUDIT DU DÉPÔT ET DES DOCUMENTS EXISTANTS — POINT DE DÉPART

Un premier contrôle du dépôt GitHub a permis d'identifier plusieurs états de travail distincts. Ils ne doivent pas être confondus.

- La branche principale `main` contient encore une base beaucoup plus réduite que les branches de travail.
- La branche `feature/supabase-cloud-foundation` contient une application React, plusieurs espaces de travail, les premiers éléments du socle cloud, des tests et un composant d'administration API.
- La branche documentaire liée à la PR #8 contient les décisions d'architecture Supabase et la spécification de l'API Manager.
- Les branches de reconstruction M01–M38 contiennent des documents de référence et des travaux antérieurs qui doivent être comparés avant toute reprise.
- La PR #7 suit l'intégration du socle Supabase et reste un chantier distinct.
- La PR #8 porte les décisions documentaires d'architecture et l'API Manager. Elle doit rester non fusionnée tant que sa revue n'est pas terminée.

Le composant d'administration API déjà présent dans la branche de travail montre qu'une première interface existe. Il ne prouve pas à lui seul que toutes les opérations serveur, le stockage chiffré, le routage, les limites de volume ou les tests de charge sont terminés.

Le dépôt doit faire l'objet d'un inventaire complet dossier par dossier et fichier par fichier avant toute reconstruction. Les éléments existants utiles doivent être conservés. Les fichiers anciens qui contiennent des choix remplacés doivent être considérés comme historiques et ne doivent pas redevenir la référence active.

## 16.1 Hiérarchie documentaire

Le présent document devient la référence produit unifiée une fois accepté et ajouté au dépôt.

Les sources suivantes ont servi à sa consolidation :
- le document maître unique de la Bibliothèque ChatGPT ;
- le document maître intégral A à Z ;
- le cahier opérationnel actuel ;
- le blueprint fonctionnel et technique V4 ;
- les spécifications de construction et produit antérieures ;
- le registre des fournisseurs API/MCP daté du 29 novembre 2026 ;
- les catalogues de services gratuits, API, MCP et médias ;
- le fichier de vision finale M01–M25 ;
- l'extension M26–M38 ;
- le protocole obligatoire d'exécution ;
- les fichiers et dossiers présents dans le dépôt GitHub ;
- la décision ADR-0001 qui retient Supabase comme plateforme de données principale ;
- la décision ADR-0002 qui définit l'API Manager propriétaire, les vingt capacités, la cible de 100 000 identifiants par capacité et les fournisseurs interchangeables.

Les fichiers historiques ne sont pas supprimés par cette consolidation. Ils ne doivent simplement plus contredire les décisions actuelles.

---

# 17. RÈGLES DE TRAVAIL ET DE LIVRAISON

Chaque demande doit être transformée en exigences suivies individuellement. Aucune exigence ne doit disparaître parce qu'elle est longue ou difficile.

Pour chaque exigence :
1. comprendre le résultat attendu ;
2. concevoir la solution ;
3. identifier les fichiers et services concernés ;
4. effectuer la modification autorisée ;
5. tester les cas normaux et les erreurs ;
6. analyser les résultats ;
7. corriger les défauts ;
8. relancer les tests ;
9. vérifier l'intégration avec les autres modules ;
10. conserver les preuves et documenter le statut.

La formule obligatoire est :

**CRÉER → TESTER → ANALYSER → CORRIGER → RETESTER → VÉRIFIER → DOCUMENTER.**

Chaque livraison doit préciser :
- les exigences concernées ;
- les fichiers modifiés ;
- les tests réellement exécutés ;
- les tests réussis ;
- les tests échoués ;
- les tests non exécutés ;
- les blocages et leur cause ;
- la référence du changement dans GitHub ;
- les preuves disponibles ;
- les travaux restant à faire.

Un test non exécuté n'est pas un test réussi. Une compilation réussie ne prouve pas le bon fonctionnement de toute l'application. Une fonction partiellement terminée doit rester signalée comme telle.

## 17.1 Protection du dépôt et des autres projets

Le travail doit rester limité au dépôt NLMN et aux ressources explicitement destinées à NLMN.

La branche `main` doit rester intacte pendant les travaux de construction. Les modifications sont réalisées dans des branches de travail et proposées pour revue. Aucune fusion ou mise en production n'est faite sans autorisation explicite.

Les ressources NEXA, les autres projets Supabase et les Workers Cloudflare qui ne sont pas dédiés à NLMN restent hors périmètre.

---

# 18. DÉCISIONS FINALES CONSOLIDÉES

Les décisions suivantes sont la référence à appliquer dans les prochains travaux :

1. Le produit s'appelle NO LIMITS MEDIA NETWORK.
2. Firebase est retiré et interdit.
3. Supabase PostgreSQL, Auth et Storage constituent la plateforme de données principale.
4. Cloudflare Workers et les ressources statiques assurent l'hébergement et l'exécution du site.
5. Le stockage local est seulement un cache, une file hors ligne contrôlée ou une sauvegarde temporaire.
6. Le propriétaire dispose d'un tableau de bord d'administration directement dans le site.
7. L'API Manager gère les fournisseurs, les modèles, les clés, les capacités, les quotas et le routage.
8. Les vingt capacités initiales sont administrables séparément.
9. La cible est de pouvoir enregistrer jusqu'à 100 000 références d'identifiants par capacité, soit jusqu'à deux millions d'affectations théoriques, sous réserve de tests de charge et de coûts.
10. Les secrets sont chiffrés côté serveur et ne sont jamais relus dans le navigateur.
11. Les fournisseurs sont interchangeables au moyen de connecteurs compatibles.
12. Les modules métier ne doivent pas dépendre directement d'une entreprise fournisseur.
13. Les dépenses et fournisseurs payants sont bloqués sans autorisation.
14. La publication sociale reste manuelle dans la première version.
15. Les 25 modules principaux et les 13 systèmes complémentaires forment le périmètre fonctionnel M01–M38.
16. Les modules sont construits progressivement, testés et documentés.
17. Aucune fonction n'est déclarée opérationnelle sans preuve réelle.
18. Les ressources NEXA et les autres projets restent séparés.
19. Les branches de travail ne sont pas fusionnées dans `main` sans autorisation.
20. Ce document est la référence produit à utiliser par Google AI Studio, ChatGPT et les intervenants techniques.

---

# 19. STATUT DE CE DOCUMENT

Ce document est un référentiel de spécification et de construction. Sa création ne signifie pas que tous les modules, les vingt capacités, les deux millions d'affectations, les fournisseurs, les connecteurs ou les parcours de sécurité sont déjà implémentés.

Les décisions produit et les exigences sont consolidées. Les éléments déjà présents dans le dépôt doivent encore être audités et testés selon leur état réel. Les fonctionnalités non prouvées restent à faire, à tester ou bloquées.

**Règle de clôture :** NLMN ne sera considéré comme prêt que lorsque les fonctions annoncées seront réellement disponibles, que les données seront conservées à distance, que les permissions seront vérifiées, que les fournisseurs fonctionneront dans leurs limites autorisées et que les parcours utilisateurs auront été testés avec des preuves.

**FIN DU DOCUMENT MAÎTRE UNIQUE — NO LIMITS MEDIA NETWORK**


---

# 20. INVENTAIRE DES SOURCES NLMN EXAMINÉES POUR CETTE CONSOLIDATION

Cet inventaire permet de retrouver les documents qui ont nourri le présent référentiel. Plusieurs éléments existent en double parce qu'ils ont été enregistrés à différentes étapes. Un doublon n'est pas une nouvelle exigence et ne doit pas être traité comme une version plus récente sans comparaison.

## 20.1 Bibliothèque ChatGPT — documents de référence

- `NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md` — document composite de référence historique, avec annexes et éléments de consolidation antérieurs.
- `NO_LIMITS_MEDIA_NETWORK_MASTER_INTEGRAL_A_Z.docx` — document maître intégral et annexes.
- `NO_LIMITS_MEDIA_NETWORK_VISION_COMPLETE_A_Z.docx` — vision du propriétaire expliquée de A à Z.
- `NO_LIMITS_MEDIA_NETWORK_MASTER_PRODUCT_SPEC_v3.md` — exigences produit, interface, navigation et interactions.
- `NO_LIMITS_MEDIA_NETWORK_MASTER_BUILD_SPEC_v2.md` — ancien brief de construction pour Google AI Studio et architecture de départ.
- `NO_LIMITS_MEDIA_NETWORK_V4_COMPLETE_FUNCTIONAL_BLUEPRINT.md` — blueprint fonctionnel et technique, écrans, données, règles et critères d'acceptation.
- `NO_LIMITS_MEDIA_NETWORK_CAHIER_OPERATIONNEL_ACTUEL.md` — fonctionnement de production locale, organisation des contenus, langues, destinations et continuité.
- `NO_LIMITS_MEDIA_NETWORK_EXECUTION_PROTOCOL.md` — protocole obligatoire de suivi, tests, preuves et sécurité.
- `NO_LIMITS_MEDIA_NETWORK_FREE_API_MCP_CATALOG.md` — catalogue des services, API, MCP et outils gratuits ou à quota.
- `NO_LIMITS_MEDIA_NETWORK_MEDIA_API_MCP_CATALOG_V1.md` — catalogue spécialisé images, vidéo, audio, montage et fournisseurs multimédias.
- `NO_LIMITS_MEDIA_NETWORK_API_MCP_REGISTER_2026-11-29.csv` — registre structuré des fournisseurs, accès, quotas, coûts et conditions.
- `NO_LIMITS_MEDIA_NETWORK_VIRAL_CONTENT_EXTENSION_M26-M38_v1.md` et sa version DOCX — extension des systèmes M26 à M38.
- `Texte collé(9).txt` — vision finale des 25 modules M01 à M25.
- `Texte collé(1).txt` à `Texte collé(8).txt`, ainsi que `Texte collé.txt` — échanges et matériaux successifs ayant nourri l'évolution de la vision.
- `README_OPENPOST_NO_LIMITS_MEDIA_NETWORK.txt` et `NO_LIMITS_MEDIA_NETWORK_INSTALL_OPENPOST.bat` — éléments opérationnels liés à l'ancienne piste de distribution ; ils ne définissent pas l'architecture de données du site.

La Bibliothèque contient également des copies portant le suffixe `(1)` de plusieurs documents. Elles doivent être comparées avant d'être considérées comme des versions différentes. Les deux catalogues API, les protocoles, les documents maître et les registres ont notamment des copies.

## 20.2 Décisions et documents du dépôt GitHub

Le dépôt `Ndombe234/NO-LIMIT-NETWORK` a plusieurs branches de travail. Les éléments suivants ont été repérés et rapprochés :

- `README.md` — point d'entrée du dépôt, mis à jour pour renvoyer vers le présent document maître.
- `CHATGPT_EXECUTION_PROTOCOL.md` — règles d'exécution, de test, de preuve et de compte rendu.
- `NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md` — référence historique antérieure.
- `docs/architecture/ADR-0001-supabase-primary-data-platform.md` ou sa copie canonique — décision Supabase comme plateforme principale de données.
- `docs/product/master-v3-canonical/ADR-0002-OWNER-API-MANAGER-AND-PROVIDER-PLATFORM.md` — décision sur le contrôle propriétaire, les vingt capacités, la cible de 100 000 références par capacité et les fournisseurs interchangeables.
- `docs/product/master-v3-canonical/NO_LIMITS_MEDIA_NETWORK_MASTER_M01-M38_v3.md` — consolidation détaillée antérieure des 38 systèmes.
- `docs/product/master-v3-canonical/AUDIT_REPORT.md` — audit documentaire et résolution des anciennes contradictions.
- `docs/setup/NLMN_API_MANAGER_SETUP.md` — préparation de l'administration des fournisseurs et des secrets.
- `docs/setup/SUPABASE_CLOUD_SETUP.md` et `docs/setup/SUPABASE_TWO_ACCOUNT_ACCEPTANCE.md` — préparation et tests attendus de Supabase.
- `docs/modules/projects.md`, `docs/modules/media-library.md` et `docs/modules/content-calendar.md` — exigences des premiers espaces de travail.
- `src/app/AdminApiWorkspace.jsx` et `src/app/admin-api.css` — première interface d'administration API repérée dans la branche de fondation.
- `src/app/AppShell.jsx`, `DashboardWorkspace.jsx`, `ProjectsWorkspace.jsx`, `MediaLibraryWorkspace.jsx`, `ContentCalendarWorkspace.jsx`, `ScriptStudioWorkspace.jsx`, `StoryboardWorkspace.jsx`, `TrendRadarWorkspace.jsx`, `TopicExplorerWorkspace.jsx`, `ProductionBriefWorkspace.jsx`, `ClaimsSourcesWorkspace.jsx`, `InboxWorkspace.jsx` et leurs fichiers associés — espaces de travail déjà présents dans la branche de fondation.
- `tests/` et `tests/e2e/` — tests des modèles et parcours de l'interface.
- `.github/workflows/` — contrôles automatiques de construction, de validation et de prévisualisation.
- `package.json`, `package-lock.json`, configurations Playwright et fichiers de configuration — environnement de construction et de test.

## 20.3 Contradictions historiques repérées et décision retenue

Les documents les plus anciens proposaient deux bases de données distinctes, puis Firebase pour certaines fonctions, Supabase pour d'autres, ou encore D1/R2 comme plateforme principale. Ces choix ne doivent pas être combinés.

La décision actuelle est unique : Supabase PostgreSQL/Auth/Storage est la source de vérité de NLMN ; Cloudflare Workers et les ressources statiques hébergent et exécutent le site ; le stockage local est secondaire ; Firebase est interdit ; aucune base concurrente ne doit conserver les mêmes données métier.

Les anciens documents peuvent rester dans l'historique pour expliquer l'évolution du projet. Ils ne doivent pas être utilisés comme consignes de construction lorsqu'ils contredisent les décisions actuelles.

## 20.4 Limite de cet inventaire

L'inventaire et le rapprochement documentaire ne remplacent pas l'audit technique complet. Le code de chaque fichier doit encore être contrôlé avant sa modification, et chaque fonction doit être testée dans son environnement réel. Les fichiers binaires, archives, installations locales et anciens scripts opérationnels ne sont pas réputés validés par leur simple présence dans la Bibliothèque.
