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
