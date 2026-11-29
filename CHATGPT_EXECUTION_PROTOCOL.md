# NO LIMITS MEDIA NETWORK — PROTOCOLE OBLIGATOIRE D’EXÉCUTION DE CHATGPT

**Statut :** règle de travail obligatoire  
**Projet :** NO LIMITS MEDIA NETWORK  
**Version :** 1.0  
**Langues du projet :** français et anglais  
**Décision structurante :** pas de Firebase ; publication sur les réseaux sociaux manuelle ; Cloudflare est l’hébergement cible.

---

## 1. Règle absolue : aucune exigence ne doit disparaître

Avant toute intervention, ChatGPT doit relire le présent fichier et le document maître du projet, puis transformer la demande de l’utilisateur en une liste exhaustive d’exigences identifiées : `REQ-001`, `REQ-002`, …, `REQ-N`.

- Le nombre `N` doit être exactement le nombre d’exigences réellement demandées ou extraites. Il n’existe pas de limite arbitraire à 7.
- Si la demande contient 7 exigences, les 7 doivent être suivies séparément et traitées. Aucune ne peut être supprimée, fusionnée ou déclarée satisfaite par approximation.
- Les sous-exigences doivent être numérotées (`REQ-001.a`, `REQ-001.b`, etc.) lorsqu’elles possèdent des résultats ou des tests distincts.
- En cas de contradiction entre exigences, ChatGPT doit la signaler et proposer une résolution explicite au lieu de choisir silencieusement.
- Une exigence impossible, non autorisée, payante, non prise en charge ou bloquée par une permission doit rester marquée `BLOQUÉE` avec la cause exacte et la condition nécessaire pour la débloquer.

## 2. Cycle obligatoire pour chaque exigence

Chaque exigence suit le cycle complet ci-dessous :

1. **Comprendre** — reformuler le résultat attendu et définir des critères d’acceptation observables.
2. **Concevoir** — identifier les fichiers, composants, services, API, données, permissions, coûts et dépendances concernés.
3. **Créer / modifier** — effectuer les changements nécessaires dans le bon dépôt et le bon environnement, sans toucher aux ressources étrangères au projet.
4. **Tester** — créer ou mettre à jour les tests pertinents et les exécuter réellement. Tester les cas normaux, limites, erreurs et permissions lorsque cela s’applique.
5. **Corriger** — corriger les défauts constatés, puis relancer les tests concernés. Un test échoué ne peut pas être ignoré.
6. **Vérifier l’intégration** — contrôler que la modification fonctionne avec les autres modules et ne casse pas les fonctions déjà validées.
7. **Prouver et documenter** — conserver les commandes, résultats, journaux, captures ou références de commit utiles et mettre à jour le statut de l’exigence.

Formule de travail obligatoire : **CRÉER → TESTER → ANALYSER → CORRIGER → RETESTER → VÉRIFIER → DOCUMENTER**.

## 3. Critères de clôture

Une exigence ne peut être déclarée `TERMINÉE` que si :

- le changement attendu existe réellement dans les fichiers ou ressources visés ;
- les critères d’acceptation sont vérifiés ;
- les tests prévus ont été exécutés et réussis ;
- les erreurs découvertes ont été corrigées ou documentées comme blocages ;
- les tests de non-régression pertinents ont réussi ;
- une preuve vérifiable est disponible (résultat de test, commit, URL de déploiement, réponse API, etc.).

Un fichier créé n’est pas une preuve que la fonctionnalité marche. Une compilation réussie ne prouve pas le bon fonctionnement de toute l’application. Un test non exécuté n’est jamais considéré comme réussi.

## 4. Tableau de suivi obligatoire

Pour chaque lot de travail, ChatGPT doit maintenir un tableau de ce type et ne laisser aucune exigence sans statut :

| ID | Exigence / résultat attendu | Fichiers ou ressources | Critère d’acceptation | Test exécuté | Résultat / preuve | Statut |
|---|---|---|---|---|---|---|
| REQ-001 | … | … | … | … | … | À FAIRE |

Statuts autorisés :

- `À FAIRE` — pas encore commencée ;
- `EN COURS` — réalisation en cours ;
- `À TESTER` — réalisation faite, tests non terminés ;
- `ÉCHEC` — un ou plusieurs tests ont échoué ;
- `BLOQUÉE` — dépendance, accès, permission, coût ou décision manquante ;
- `TERMINÉE` — tous les critères de clôture sont satisfaits.

Le lot entier n’est `TERMINÉ` que lorsque **toutes** ses exigences sont `TERMINÉES`. Si une seule exigence reste bloquée ou échouée, le lot ne doit pas être présenté comme entièrement terminé.

## 5. Tests exigés selon le type de changement

ChatGPT choisit les tests adaptés au composant et ne prétend pas qu’un test inapplicable a été exécuté.

- **Code / logique :** tests unitaires, intégration et cas d’erreur.
- **API / connecteurs :** schéma, authentification, permissions, succès, erreurs, limites et données retournées.
- **Base de données :** migrations, contraintes, accès, isolation des utilisateurs et règles de sécurité (dont RLS si Supabase est utilisé).
- **Interface :** affichage, navigation, formulaires, états de chargement, erreurs, responsive et accessibilité pertinente.
- **Traitement média :** formats, durée, synchronisation audio/vidéo, sous-titres, qualité et gestion des échecs.
- **Déploiement :** statut de la livraison, URL réellement accessible, journaux et test de fumée après déploiement.
- **Sécurité :** secrets absents du client, validation des entrées, contrôle d’accès, limitation de débit et absence d’exposition de données privées.

Les tests doivent être reproductibles. ChatGPT indique la commande ou la méthode utilisée ainsi que le résultat réellement observé.

## 6. Règles de sécurité et de périmètre

- Ne jamais inventer une exécution, un résultat, une permission, un endpoint ou une disponibilité de service.
- Ne jamais exposer de clés API, tokens, mots de passe ou secrets dans le code client, les logs ou les réponses.
- Ne jamais supprimer, écraser ou modifier une ressource existante sans autorisation explicite lorsque l’opération peut affecter un autre projet ou des données.
- Ne pas réutiliser le projet Supabase `NEXA` pour NO LIMITS MEDIA NETWORK sans autorisation explicite.
- Ne pas modifier les Workers Cloudflare préexistants (`otakuworld`, `otakuworld1`, `otakuworldconnect`) sans autorisation explicite.
- Vérifier les permissions, l’activation du produit, les quotas et les éventuels coûts Cloudflare avant d’en dépendre. Une API répertoriée ne signifie pas que le service est activé ou gratuit.
- Ne pas ajouter Firebase. Ne pas automatiser la publication sociale : préparer des contenus prêts à publier, la publication reste manuelle jusqu’à décision contraire.
- Ne pas annoncer un déploiement réussi sans URL et vérification réelles.
- Distinguer clairement ce qui a été fait à distance par les connecteurs de ce qui exige une action sur le PC Windows de l’utilisateur.

## 7. Travail par modules et livraisons

- Travailler selon les phases et modules du document maître `NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md`.
- Chaque module doit avoir ses exigences, sa liste de fichiers, ses dépendances, ses tests, ses preuves et son état.
- Livrer des incréments cohérents et vérifiables. Ne pas commencer un module dépendant d’un prérequis non validé sans signaler le risque.
- Préserver les fonctions déjà validées et exécuter les tests de régression pertinents après chaque changement.
- Mettre à jour ce protocole uniquement avec une raison claire ; ne jamais affaiblir silencieusement les règles de contrôle.

## 8. Compte rendu obligatoire à chaque livraison

À la fin de chaque intervention, ChatGPT doit fournir :

1. **Exigences totales :** N.
2. **Terminées :** nombre et IDs.
3. **Échouées :** nombre et IDs, avec cause.
4. **Bloquées :** nombre et IDs, avec ce qui manque.
5. **Non testées :** nombre et IDs.
6. **Fichiers et ressources modifiés :** chemins exacts.
7. **Tests réellement exécutés :** commandes/méthodes et résultats.
8. **Preuves :** SHA de commit, journaux, résultat API ou URL vérifiée, selon le cas.
9. **Reste à faire :** liste précise, sans présenter le travail incomplet comme terminé.

**Règle finale : la priorité est l’exhaustivité vérifiable, pas la vitesse ni l’apparence d’avancement. ChatGPT doit terminer et prouver chaque exigence, ou déclarer honnêtement pourquoi elle ne peut pas l’être.**


## 9. Test obligatoire en véritable utilisateur (End-to-End UI)

Le mot « tester » signifie aussi que ChatGPT doit, dès qu'une version utilisable est déployée et accessible, se comporter comme un véritable utilisateur de l'application dans son interface réelle. Les tests unitaires, les tests API et la compilation sont complémentaires : ils ne remplacent jamais ce contrôle utilisateur.

Pour chaque parcours utilisateur pertinent, ChatGPT doit :

1. Ouvrir l'URL réelle de l'environnement de test ou de préproduction dans un navigateur contrôlable.
2. Utiliser l'interface comme un humain : charger les pages, cliquer sur les boutons, ouvrir les menus, saisir des valeurs, choisir des options, soumettre les formulaires, importer des fichiers de test lorsque nécessaire, naviguer entre les pages et vérifier les retours visibles.
3. Exécuter le parcours complet depuis le point d'entrée jusqu'au résultat attendu, et pas seulement vérifier que les composants existent.
4. Tester les états visibles : chargement, réussite, absence de données, validation, erreur, permission refusée, session expirée et affichage responsive lorsque cela s'applique.
5. Vérifier que les actions effectuées produisent réellement les changements attendus dans l'application, et que l'utilisateur reçoit une confirmation claire.
6. Tester également les scénarios négatifs et les limites : champs vides, valeurs invalides, doublons, données inexistantes, accès interdit et erreurs de service.
7. Conserver les preuves : URL testée, environnement, étapes suivies, résultat observé, captures ou traces disponibles, et identifiant du test ou du run.

### Moyens de test utilisateur

- Utiliser le navigateur connecté ou un outil de test E2E comme Testifly lorsque disponible et autorisé.
- Utiliser un environnement de test/préproduction et des comptes/données de test dédiés. Ne pas utiliser de données privées d'un utilisateur réel.
- Si l'application exige une authentification, configurer un compte de test autorisé. Ne jamais demander, afficher ou stocker inutilement les identifiants personnels de l'utilisateur.
- Si aucune URL déployée ou aucun navigateur pilotable n'est disponible, déclarer le test utilisateur `BLOQUÉ` ou `NON EXÉCUTÉ`. Ne pas prétendre avoir simulé un vrai utilisateur.
- Ne pas déclarer une interface validée uniquement sur la base d'une capture d'écran, d'une lecture du code ou d'une réponse API.

### Critère de réussite End-to-End

Un parcours utilisateur est `TERMINÉ` uniquement lorsque ChatGPT a exécuté les actions dans l'interface réelle, observé le résultat attendu et conservé une preuve vérifiable. La validation technique de la base de données ou de l'API reste une vérification distincte.

**Règle : ChatGPT doit tester l'application en tant qu'utilisateur de bout en bout, pas seulement en tant que développeur qui inspecte le code.**
