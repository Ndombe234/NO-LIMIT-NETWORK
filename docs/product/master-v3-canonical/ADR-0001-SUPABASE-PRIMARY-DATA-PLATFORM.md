# ADR-0001 — Supabase comme plateforme de données principale de NLMN

- **Statut :** Accepté par le propriétaire du projet
- **Date de décision :** 30 novembre 2026
- **Portée :** architecture des données, authentification, stockage persistant et synchronisation de NO LIMITS MEDIA NETWORK
- **Projet Supabase :** `NO LIMIT NETWORK`
- **Référence :** `lhucctcndriwonpxewqa`
- **Région :** `eu-west-1`

## 1. Contexte et clarification du périmètre

Le Master v3 initial indiquait que « Supabase NEXA » était un projet indépendant et ne devait pas être utilisé par NLMN. Le propriétaire a explicitement clarifié que le projet Supabase actuellement nommé **NO LIMIT NETWORK** est le backend voulu pour NLMN et que le nom NEXA était une erreur de dénomination. Cette clarification remplace l'hypothèse historique d'un backend Supabase tiers et indépendant.

Le propriétaire a également demandé que NLMN ne reste pas limité au stockage local. Une base distante est donc requise pour assurer la continuité entre appareils, la sécurité par compte et la persistance des contenus.

## 2. Décision

**Supabase devient la plateforme de données principale de NLMN.**

| Couche | Responsabilité retenue |
|---|---|
| React + TypeScript + Vite | Interface NLMN |
| Cloudflare Workers + Static Assets | Hébergement web, API serveur et orchestration des traitements lorsque nécessaire |
| Supabase PostgreSQL | Source de vérité pour les données relationnelles et les documents persistants des modules |
| Supabase Auth | Comptes, sessions et identité des utilisateurs |
| Supabase Storage | Stockage privé des médias et objets utilisateurs |
| Browser localStorage / IndexedDB | Cache, file d'attente hors ligne et migration contrôlée; jamais source de vérité distante |
| Cloudflare Queues / Workflows | Traitements différés uniquement lorsqu'un besoin vérifié le justifie |
| Worker Windows local sécurisé | Traitements lourds optionnels, avec contrat, permissions et preuves distincts |

## 3. Conséquences sur les décisions historiques D1/R2

Cette décision **remplace l'usage prévu de Cloudflare D1 et R2 comme base de données principale et stockage média principal de NLMN**.

- Aucun second registre D1 ne doit être créé pour répliquer les mêmes documents applicatifs que Supabase PostgreSQL.
- Aucun bucket R2 parallèle ne doit être utilisé comme deuxième source de vérité pour les mêmes médias utilisateurs.
- Les usages spécifiques de D1 ou R2 pourront être proposés ultérieurement pour une fonction distincte (par exemple cache analytique, diffusion dérivée ou traitement edge), mais seulement après une décision d'architecture documentée qui définit le propriétaire de chaque donnée, le sens de synchronisation, la rétention et les tests de reprise.
- Les écritures multi-maîtres ou doubles écritures non transactionnelles entre Supabase, D1 et R2 sont interdites.
- Les traitements exécutés par Cloudflare Workers accèdent aux données avec le contexte et les privilèges minimaux nécessaires.

## 4. Source de vérité et cohérence

1. PostgreSQL Supabase est l'autorité pour les documents d'espace de travail.
2. Les objets médias originaux sont conservés dans le bucket privé Supabase; la base conserve leurs métadonnées et leurs chemins.
3. Le cache local ne confirme jamais une sauvegarde distante. L'interface ne l'indique comme synchronisée qu'après accusé de réception Supabase.
4. Une file locale durable conserve les écritures lors d'une panne réseau. Elle est liée à l'identité de compte et vidée après confirmation distante.
5. Une révision attendue protège contre l'écrasement silencieux par une autre session. Un conflit conserve les deux versions et requiert un choix explicite du propriétaire.
6. Les données locales préexistantes sont importées après approbation explicite; les médias locaux sont migrés par un parcours distinct, contrôlé et reprenable.

## 5. Sécurité obligatoire

- Chaque table exposée via le Data API doit avoir les privilèges minimaux et RLS activé.
- Les politiques doivent isoler chaque ligne par `auth.uid()` ou par une relation d'appartenance à un workspace validée côté serveur.
- Chaque bucket utilisateur reste privé par défaut; les politiques Storage doivent vérifier l'identité et le chemin objet.
- La clé `sb_publishable_...` est publique et peut être utilisée par le client uniquement avec Auth/RLS en place.
- Les clés secrètes Supabase et `service_role` ne doivent jamais être intégrées à Vite, au navigateur, au dépôt Git, aux logs ou aux exports.
- Les privilèges administratifs et clés de fournisseurs sont gérés côté serveur, dans le gestionnaire de secrets prévu (Cloudflare Worker Secrets ou un gestionnaire dédié), avec audit et moindre privilège.
- Avant acceptation multi-utilisateur, des tests positifs **et négatifs** avec deux comptes distincts sont requis pour les documents, les métadonnées et les objets Storage.

## 6. Migration et compatibilité

La migration est incrémentale et versionnée. Elle ne supprime pas les anciennes données avant vérification d'une copie distante. Chaque transfert doit être traçable, reprendre après une erreur et ne retirer une copie locale qu'après confirmation distante.

Toute évolution du schéma doit comporter une migration SQL versionnée, une revue des règles RLS/Storage, des tests et un plan de retour lorsque cela est possible. Aucune migration de données de production ou suppression de ressource n'est implicite dans cette décision.

## 7. Coûts et disponibilité

L'objectif du projet reste de privilégier les options gratuites et de ne pas activer de dépenses sans autorisation. La disponibilité, les limites de stockage/transfert, la région, la politique de sauvegarde, la rétention, les conditions commerciales et les éventuels frais Supabase/Cloudflare doivent être vérifiés avant une mise en service commerciale ou une montée en charge. Cette ADR ne promet aucun quota gratuit ou prix constant.

## 8. Mise en œuvre initiale vérifiée

Le premier socle a été appliqué sur le projet Supabase identifié ci-dessus :
- migration `20261130203708_nlnm_cloud_core`;
- tables `public.workspace_documents` et `public.workspace_media_assets`;
- RLS et politiques Storage par utilisateur;
- bucket privé `nlmn-media`;
- RPC `public.save_nlnm_workspace_document` en `SECURITY INVOKER`, avec contrôle de révision;
- migration additive enregistrée sous les versions `20261130212502` et `20261130212553` (même nom et même SQL idempotent), ajoutant `local_source_id` et un index unique par propriétaire afin qu'une migration média interrompue puisse reprendre sans créer de doublon. La seconde entrée provient d'une réapplication identique; `IF NOT EXISTS` garantit qu'elle n'a pas créé de changement de schéma supplémentaire.

La validation CI de l'intégration M01 a réussi (tests unitaires/statistiques, build Vite et 41 tests E2E). Cela ne constitue pas encore une preuve de parcours Auth réel, d'isolation multi-compte ni de transfert réel de médias. Ces essais restent requis avant de déclarer le socle accepté.

## 9. Autorité documentaire

Cette ADR est une décision d'architecture acceptée après le Master v3 initial. Elle **supersède les paragraphes historiques de ce Master qui interdisent le projet Supabase sous le nom NEXA et qui imposent D1/R2 comme source de vérité de NLMN**, uniquement pour les choix de plateforme de données, d'identité et de stockage décrits ici. Les autres exigences du Master v3 (taxonomie M01–M38, sécurité, preuves, budget et workflows) restent applicables.

Toute modification ultérieure de cette décision exige une nouvelle ADR qui décrit la migration, la propriété des données et les tests de non-régression.
