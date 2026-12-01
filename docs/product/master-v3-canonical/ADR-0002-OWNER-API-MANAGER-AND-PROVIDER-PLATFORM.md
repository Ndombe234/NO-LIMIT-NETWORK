# ADR-0002 — API Manager propriétaire, registre à grande échelle et fournisseurs interchangeables

- **Statut :** proposition d'architecture à valider par les tests et la revue de sécurité
- **Date :** 1 décembre 2026
- **Projet :** NO LIMITS MEDIA NETWORK
- **Portée :** M01, M02, M19, M23, M24, M25 et les capacités M26–M38
- **Dépend de :** ADR-0001 — Supabase comme plateforme de données principale
- **Issue de suivi :** #6 — Architecture transversale, API Manager et contrôle propriétaire

## 1. Décision produit

NLMN doit fournir, **dans son propre site**, un espace d'administration réservé au propriétaire qui permet de configurer les capacités, fournisseurs, modèles, clés API et paramètres globaux. Cet espace n'est pas un simple écran de statistiques : ses actions doivent appeler les services serveur, persister leurs changements dans la base distante et contrôler réellement le routage des tâches.

Le propriétaire doit pouvoir ajouter plusieurs fournisseurs et plusieurs identifiants pour une même capacité, tester, activer, désactiver, remplacer, faire tourner et révoquer un identifiant sans modifier le code métier.

Les valeurs secrètes sont saisies dans le site, mais ne sont jamais conservées dans le navigateur, renvoyées à l'interface, inscrites dans Git ou visibles dans les journaux. Après leur enregistrement, l'interface ne montre qu'une étiquette, un masque, un état et des métadonnées non sensibles. Un secret est remplacé ou révoqué, jamais relu.

## 2. Les 20 capacités initiales administrables

Le registre démarre avec les 20 catégories suivantes. Cette liste est un point de départ configurable, pas une limite technique définitive. Le registre de capacités doit permettre d'en ajouter sans reconstruire les modules existants.

| ID | Capacité | Exemples de tâches |
|---|---|---|
| CAP-01 | Rédaction et génération de texte | scripts, titres, descriptions, publications, briefs |
| CAP-02 | Raisonnement et analyse | synthèse, comparaison, planification, analyse multi-étapes |
| CAP-03 | Développement logiciel | génération, explication, revue et correction de code |
| CAP-04 | Recherche Web, scientifique et documentaire | recherche de sources, pages, études et références |
| CAP-05 | Lecture et extraction de documents | PDF, tableaux, documents et données structurées |
| CAP-06 | Tendances, SEO et mots-clés | veille, découverte de niches, requêtes et optimisation |
| CAP-07 | Audience et intelligence sociale | signaux publics, commentaires accessibles et questions récurrentes |
| CAP-08 | Recherche de médias et d'actifs sous licence | images, vidéos, sons, icônes et métadonnées de droits |
| CAP-09 | Génération d'images | création d'images, illustrations et variantes |
| CAP-10 | Édition et compréhension d'images | retouche, restauration, vision et analyse visuelle |
| CAP-11 | Génération vidéo | texte-vers-vidéo, image-vers-vidéo ou séquences |
| CAP-12 | Animation et motion design | animation d'images, mouvements, motion graphics |
| CAP-13 | Montage et rendu vidéo | timeline, assemblage, découpage, export et contrôle |
| CAP-14 | Transcription et Speech-to-Text | transcription, diarisation si autorisée, horodatage |
| CAP-15 | Voix et Text-to-Speech | narration, synthèse vocale et variantes linguistiques |
| CAP-16 | Musique et effets sonores | génération de musique, ambiances et effets |
| CAP-17 | Traitement audio | nettoyage, séparation, normalisation et mixage |
| CAP-18 | Traduction, localisation et sous-titres | traduction, adaptation culturelle, SRT/VTT et doublage |
| CAP-19 | Intégrations de plateformes et distribution | comptes, métadonnées, interactions et publication si autorisée |
| CAP-20 | Analytics et performance | métriques, rapports, comparaison et apprentissage à partir de données réelles |

L'orchestration multi-agents, les workflows, le contrôle qualité, la mémoire et le routage sont des capacités transversales du noyau M23, M25 et M26–M38. Elles ne doivent pas être artificiellement enfermées dans un seul fournisseur ni dupliquées comme une vingt-et-unième catégorie d'API.

La V1 conserve la règle de publication manuelle. La présence de CAP-19 dans le registre ne permet pas d'activer une publication sociale automatique sans décision ultérieure, autorisations officielles et tests propres à la plateforme.

## 3. Capacité de registre : 100 000 identifiants par capacité

### 3.1 Exigence de capacité

Chaque capacité doit pouvoir référencer jusqu'à **100 000 enregistrements d'identifiants fournisseurs**. Avec 20 catégories, l'objectif maximal théorique est donc de **2 000 000 d'affectations capacité-identifiant** si chaque entrée est différente. Un même identifiant de fournisseur peut être associé à plusieurs capacités au moyen d'une relation, sans dupliquer le secret.

Cette exigence définit la capacité de stockage, de recherche, d'administration et de routage du registre. Elle **ne signifie pas** :
- 100 000 appels simultanés ;
- que chaque fournisseur autorise 100 000 clés ou comptes ;
- que chaque clé dispose d'un quota utilisable ;
- que le stockage ou l'exécution seront gratuits ;
- que NLMN peut dépasser les limites contractuelles, techniques, géographiques ou anti-abus du fournisseur.

Le nombre de clés actives, les quotas d'appels, les jobs simultanés et le débit sont des métriques distinctes. Ils doivent être plafonnés et testés séparément.

### 3.2 Modèle de données normalisé

Ne pas créer une table SQL par catégorie et ne pas coder en dur une liste fixe de fournisseurs. Le modèle doit séparer au minimum :

- `capability_registry` — capacités et contrats versionnés ;
- `provider_registry` — fournisseur, documentation, statut et adaptateur ;
- `provider_models` — modèles et versions proposés par un fournisseur ;
- `provider_capabilities` — capacités effectivement supportées par chaque fournisseur/modèle ;
- `provider_credentials` — identifiants, labels, environnement, propriétaire, état, priorités et métadonnées non sensibles ;
- `credential_capability_assignments` — association plusieurs-à-plusieurs entre un identifiant et une ou plusieurs capacités ;
- `provider_credential_secrets` dans un schéma privé — données chiffrées uniquement, non exposées par le Data API ;
- `provider_usage_events` — compteurs d'appels, limites, erreurs et coûts réellement connus ;
- `provider_health_checks` — résultats des tests de connexion et leur date ;
- `provider_routing_policies` — sélection, priorité, fallback et plafonds ;
- `admin_audit_events` — journal append-only des actions administratives, sans secret ni contenu sensible.

Les tables doivent utiliser des identifiants stables, clés étrangères, contraintes, index, filtres par capacité/fournisseur/état/environnement et pagination par curseur. Aucun écran ne doit charger les centaines de milliers d'enregistrements en une seule requête.

### 3.3 Métadonnées affichables

L'interface peut afficher : fournisseur, capacité, modèle, label choisi par le propriétaire, environnement (dev/test/prod), statut, date du dernier test, quota connu, limite de débit, date de réinitialisation connue, priorité, date de dernière utilisation, erreurs filtrées et empreinte non réversible du secret.

Elle ne doit jamais afficher le secret complet, le chiffré, la clé de chiffrement, le token de session ni une réponse brute du fournisseur qui contiendrait des informations sensibles.

## 4. Flux d'enregistrement des clés

1. Le propriétaire ouvre le module d'administration après authentification renforcée.
2. Le formulaire saisit le fournisseur, la capacité, l'environnement, un label et le secret dans un champ masqué.
3. Le navigateur envoie le secret une seule fois au backend NLMN sur HTTPS. Il ne l'écrit ni dans localStorage, ni dans IndexedDB, ni dans le cache, ni dans un journal de télémétrie.
4. Le Worker vérifie l'identité propriétaire et l'autorisation de l'action côté serveur, valide le format et chiffre le secret avant son stockage.
5. PostgreSQL conserve seulement les métadonnées et le ciphertext dans le schéma privé. Le backend renvoie un reçu sans secret et le navigateur efface le champ.
6. Lorsqu'une tâche est exécutée, le backend récupère et déchiffre le secret en mémoire, l'utilise pour appeler l'adaptateur choisi, puis élimine les références temporaires autant que possible.
7. Les erreurs, réponses, traces et rapports sont filtrés pour exclure les secrets, headers d'authentification et données confidentielles.
8. L'interface indique `NOT_CONFIGURED`, `PENDING_TEST`, `ACTIVE`, `DEGRADED`, `RATE_LIMITED`, `RESTRICTED`, `UNAVAILABLE`, `DISABLED` ou `FAILED` selon les preuves disponibles.

### 4.1 Chiffrement et coffre

Le stockage brut en clair dans une table applicative est interdit. Le choix de référence à implémenter et tester est un chiffrement applicatif de type envelope encryption :
- une clé de chiffrement racine (KEK) versionnée est conservée exclusivement dans un secret serveur Cloudflare, jamais dans Supabase ou le navigateur ;
- chaque identifiant reçoit une clé de données aléatoire (DEK) distincte ;
- le secret API est chiffré avec un algorithme AEAD éprouvé (par exemple AES-256-GCM avec nonce aléatoire unique) ;
- la DEK est elle-même chiffrée par la KEK ; les deux ciphertexts, nonces et versions de clé sont stockés dans le schéma privé ;
- l'identifiant du fournisseur, de l'entrée et de l'environnement est associé comme données authentifiées afin de prévenir les substitutions ;
- la rotation des clés racines, la révocation, la récupération et les sauvegardes doivent être testées et documentées.

Le chiffrement doit être implémenté avec une bibliothèque/primitive cryptographique maintenue, relu et testé. Aucun algorithme maison. La clé racine et les secrets de base de données restent séparés par environnement et par fonction.

**Limites des produits de coffre observées au 1 décembre 2026 :** les secrets Worker attachés directement à un Worker sont des bindings d'environnement et ne conviennent pas à un catalogue de centaines de milliers d'identifiants. Cloudflare Secrets Store est en bêta ouverte et sa documentation actuelle annonce un maximum de 100 secrets par compte. Supabase Vault est documenté comme stockage chiffré dans PostgreSQL, mais sa fiche produit signale encore un statut Public Alpha. Ces offres peuvent être réévaluées, mais ne doivent pas être présumées capables de fournir seules la capacité cible avant vérification de disponibilité, maturité, limites, contrôle d'accès et récupération sur le projet réel.

## 5. API Manager et Visual Admin

L'espace d'administration propriétaire doit inclure :

- **Vue d'ensemble** : nombre d'identifiants par capacité, fournisseurs actifs/inactifs, derniers tests, quotas connus, incidents, appels observés et dépenses connues.
- **Catalogue des 20 capacités** : ouvrir une capacité, voir ses fournisseurs, modèles, clés associées, politiques et tests.
- **Gestion des fournisseurs** : ajouter une intégration compatible, modifier ses métadonnées, voir ses capacités, documentation, région, tarifs, quotas, restrictions et statut.
- **Gestion des identifiants** : ajouter, tester, activer, suspendre, remplacer, faire tourner ou révoquer ; recherche, filtres et pagination.
- **Routage et priorités** : choisir le fournisseur principal, les alternatives et les règles par capacité ou tâche.
- **Budgets et quotas** : plafonds par clé, fournisseur, capacité et période ; alertes et blocage avant dépassement lorsque les données le permettent.
- **Paramètres du site** : activation/désactivation de modules, limites, fonctionnalités, langues et paramètres autorisés.
- **Audit et sécurité** : événements, sessions, état MFA, actions refusées, rotation des secrets et révocation d'urgence.
- **État des tâches** : files, jobs asynchrones, progression, erreurs et reprise.

Chaque changement sensible passe par validation, aperçu, confirmation explicite et audit. Le retour arrière n'est proposé que lorsqu'il est techniquement sûr. Les statuts et compteurs doivent provenir de données réelles, jamais de valeurs décoratives.

## 6. Fournisseurs interchangeables — contrat d'adaptateur

Chaque connecteur implémente une interface versionnée et testable. Le contrat commun doit couvrir, selon la catégorie :
- identifiant stable, nom et version de l'adaptateur ;
- capacités prises en charge et formats d'entrée/sortie ;
- modèles et versions compatibles ;
- méthode d'authentification, scopes et validation de l'identifiant ;
- contrôle de santé et test non destructif ;
- exécution synchrone ou création de job asynchrone ;
- récupération d'état, annulation lorsque supportée et téléchargement sécurisé du résultat ;
- unités de quota, limites de débit, coûts connus et en-têtes `Retry-After` ;
- disponibilité géographique, restrictions d'âge et licences pertinentes ;
- normalisation des erreurs et métadonnées de provenance.

Le code métier d'une capacité appelle un contrat interne stable. Il ne dépend pas des SDK ou noms de champs propres à un fournisseur. Pour ajouter un fournisseur conforme, on ajoute un adaptateur, son inscription au registre, ses tests de contrat et sa documentation. Les modules métier ne doivent pas être réécrits.

Une catégorie totalement nouvelle peut demander une version du contrat ou un nouveau type de tâche ; ce cas doit être documenté et versionné, pas présenté comme « zéro changement de code » dans tous les cas.

## 7. Provider Router et sélection des clés

Pour chaque tâche, le routeur :
1. identifie la capacité et le contrat d'entrée ;
2. exclut les fournisseurs/identifiants non configurés, désactivés, non testés, restreints ou incompatibles ;
3. applique permissions, région, licence, politique de données et autorisations utilisateur ;
4. vérifie quotas, rate limits, budgets et coûts autorisés ;
5. classe les options selon priorité du propriétaire, qualité mesurée, santé, délai, disponibilité et limites ;
6. sélectionne une clé active et respecte le pool/rotation autorisé ;
7. gère `429`, `Retry-After`, erreurs temporaires et indisponibilités sans boucle infinie ;
8. n'utilise un fallback que s'il est explicitement activé et compatible ;
9. bloque tout basculement vers un fournisseur payant sans accord et budget explicites ;
10. enregistre un événement d'usage sans révéler la clé ni le prompt confidentiel.

La rotation des clés ne doit pas contourner les quotas, conditions d'utilisation ou limites d'un fournisseur. Aucun pool de clés ne peut servir à contourner une suspension ou un plafond contractuel.

## 8. Contrôle exclusif du propriétaire

- Provisionner le propriétaire par procédure contrôlée, hors auto-inscription et hors possibilité d'auto-promotion.
- Rôles et permissions deny-by-default ; aucun utilisateur, agent ou membre d'équipe ne peut s'attribuer un rôle propriétaire.
- MFA/passkey si disponible, sessions `HttpOnly/Secure/SameSite`, expiration, révocation et réauthentification pour actions critiques.
- Vérifier les droits sur chaque route Worker et chaque opération de base de données ; un bouton masqué n'est pas une barrière de sécurité.
- Protéger les formulaires et routes contre CSRF, XSS, injection, brute force et abus ; validation stricte, rate limiting et origines autorisées.
- Journal append-only des connexions, tests, changements, rotations, révocations, changements de routage et modifications globales ; jamais de secret ni header d'autorisation.
- Prévoir alertes, sauvegardes chiffrées, restauration et révocation d'urgence.

## 9. Coûts et capacité réelle

Le projet garde le principe « aucune dépense obligatoire sans validation ». L'objectif de deux millions d'affectations de secrets est un objectif de conception à grande échelle, pas une capacité déjà disponible sur le projet gratuit actuel.

La documentation tarifaire Supabase consultée indique 500 MB de base de données inclus dans Free et 8 GB inclus dans Pro à partir de 25 USD/mois. Le stockage de deux millions de lignes, leurs index, historiques, tests, usages et sauvegardes doit donc être mesuré avec des données de charge représentatives. Les coûts de fournisseurs IA sont distincts du coût d'hébergement et peuvent être facturés à l'appel.

Avant d'annoncer que la capacité de 100 000 entrées par catégorie est validée, exécuter :
- test de charge de 100 000 entrées par catégorie ;
- test de volume global représentatif jusqu'à 2 000 000 d'affectations ;
- recherche paginée, filtres, index et temps de réponse ;
- test d'activation/désactivation et de sélection simultanée ;
- test de débit, pool de connexions, reprise et concurrence ;
- test de chiffrement, rotation KEK/DEK, restauration et révocation ;
- mesure DB, CPU, stockage, egress, logs et coûts.

Aucune de ces capacités de charge n'est réputée testée à la création de ce document.

## 10. Critères d'acceptation

| ID | Critère | Preuve requise |
|---|---|---|
| API-001 | Seul le propriétaire provisionné peut ouvrir l'administration | Test positif propriétaire + test négatif non-propriétaire |
| API-002 | Les clés peuvent être ajoutées depuis le site | Test UI/API avec clé de test non sensible |
| API-003 | Aucun secret n'est conservé dans le navigateur ou retourné après sauvegarde | Inspection du bundle, stockage navigateur, réponses réseau et logs |
| API-004 | Les secrets sont chiffrés avant persistance dans un schéma privé | Inspection de schéma + test cryptographique |
| API-005 | Remplacement, rotation et révocation fonctionnent | Tests réels avec credentials de test révocables |
| API-006 | Les 20 capacités ont un registre et une configuration indépendants | Tests de configuration par capacité |
| API-007 | Plusieurs clés peuvent être associées à une capacité | Tests CRUD, filtres et pagination |
| API-008 | Le routeur sélectionne la clé/fournisseur compatible | Tests de contrat et de sélection |
| API-009 | Aucun fallback payant n'est déclenché sans autorisation | Test négatif budget et fournisseur payant |
| API-010 | Ajouter un adaptateur ne modifie pas le code métier existant | Démonstration avec test de contrat |
| API-011 | Les compteurs, coûts et quotas reflètent des mesures observées | Comparaison journaux/fournisseur |
| API-012 | L'audit est append-only et sans secrets | Tests de lecture/refus de modification et inspection des logs |
| API-013 | La cible 100k par capacité et 2M d'affectations est supportée | Rapport de test de charge et mesures de ressources |
| API-014 | Les modules peuvent être activés/désactivés sans casser leurs dépendances | Tests d'intégration et de non-régression |

## 11. Dépendances et portée M01–M38

- **M01 Command Center :** vue de santé, alertes, files de jobs et statut des fournisseurs.
- **M02 AI Control Center :** modèles, fournisseurs, clés, quotas, comparaisons et routage multimodèle.
- **M03–M08 :** recherche, tendances, audience, opportunités, stratégie et rédaction via capacités compatibles.
- **M09–M18 :** production, images, vidéo, audio, localisation, repurposing, plateformes, distribution et communauté.
- **M19–M20 :** métriques, coût, performance et apprentissage.
- **M21–M22 :** règles commerciales, droits, provenance et bibliothèque.
- **M23 :** orchestration et workflows multi-agents.
- **M24 :** registre d'intégrations, SDK, adaptateurs et extensions.
- **M25 :** propriétaire, permissions, sécurité, audit, sauvegarde et opérations.
- **M26–M38 :** capacités transversales raccordées à leurs modules parents selon le crosswalk canonique ; ne pas construire 13 applications isolées.

## 12. Statut au moment de cette ADR

Ce document enregistre la cible d'architecture et les tests nécessaires. Il ne déclare pas l'API Manager, le coffre, les 20 catégories, le routeur, les adaptateurs, le support à deux millions d'affectations ni le contrôle propriétaire comme implémentés ou validés.

La réalisation est progressive. Le socle M01/Auth/Storage déjà en cours n'est pas considéré comme preuve que l'Issue #6 est terminée. Aucun secret réel n'est demandé dans une conversation ou un ticket ; le propriétaire saisira ses propres secrets directement dans l'interface sécurisée lorsqu'elle existera.

## 13. Éligibilité des fournisseurs et restrictions d'âge

L'adaptateur d'un fournisseur doit conserver les conditions d'éligibilité, régions, restrictions d'âge, types d'application, permissions et droits commerciaux dans son dossier de conformité. Un connecteur ne peut être activé sur la seule base de la présence d'une clé.

**Google AI Studio / Gemini API : statut RESTRICTED dans le contexte de ce projet.** Les conditions supplémentaires Google en vigueur le 23 mars 2026 exigent que l'utilisateur des API ait au moins 18 ans et interdisent l'utilisation de ces services comme partie d'une application destinée aux moins de 18 ans ou susceptible d'être utilisée par eux. NLMN ne doit donc pas contourner cette restriction, ni traiter une clé valide comme preuve d'éligibilité. Tant que le périmètre et les conditions applicables ne permettent pas clairement cet usage, les adaptateurs Gemini restent désactivés et non requis par les workflows.

Chaque fournisseur ajouté doit passer une revue d'éligibilité indépendante, notamment pour l'âge, la région Cameroun, le type de compte, les quotas, la licence commerciale et les règles applicables aux contenus générés. Les conditions peuvent évoluer et doivent être revérifiées à la date d'activation.
