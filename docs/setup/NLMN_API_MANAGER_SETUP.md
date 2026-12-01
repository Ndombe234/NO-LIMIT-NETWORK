# NLMN — Préparation sécurisée de l’API Manager

## État

Le panneau d’administration et ses routes Worker sont en cours d’intégration. La migration SQL est versionnée, mais **elle n'est pas encore appliquée au projet Supabase distant**. Le Worker refuse les opérations tant que ses secrets serveur ne sont pas provisionnés. Aucune clé fournisseur ne doit être collée dans le chat, un ticket ou Git.

## Variables serveur Cloudflare

Les paramètres suivants appartiennent au Worker NLMN et ne doivent jamais être préfixés par `VITE_` :

- `SUPABASE_URL` : URL du projet Supabase NLMN.
- `SUPABASE_PUBLISHABLE_KEY` : clé publique utilisée uniquement pour vérifier le JWT utilisateur.
- `SUPABASE_SERVICE_ROLE_KEY` : clé privilégiée serveur, jamais exposée au navigateur.
- `NLMN_OWNER_USER_ID` : UUID du compte propriétaire déjà provisionné. L'auto-inscription ne donne jamais le rôle propriétaire.
- `NLMN_CREDENTIAL_KEK_V1` : clé racine cryptographique de 32 octets encodée en Base64. Elle est conservée exclusivement dans les secrets du Worker.

Pour la production, configurer ces secrets avec la procédure sécurisée Cloudflare/Wrangler de l'environnement cible. Ne pas les écrire dans `wrangler.jsonc`, `.env`, GitHub, les journaux ou le frontend. La clé racine doit être générée par un gestionnaire de secrets sécurisé, sauvegardée selon une politique séparée, et sa rotation doit être préparée avant tout usage réel.

Pour le développement local, placer des valeurs de test non réelles dans `.dev.vars` (ce fichier est ignoré par Git). N'utilisez jamais de clé fournisseur réelle sur une machine partagée ou un environnement local non contrôlé.

## Ordre de mise en service

1. Revoir et appliquer la migration `20261201180000_nlnm_api_manager_core.sql` au projet cloud NLMN depuis un environnement de migration approuvé.
2. Vérifier les tables, les grants, RLS et l'impossibilité pour `anon` et `authenticated` de lire les métadonnées d'administration ou les secrets chiffrés.
3. Provisionner le compte propriétaire hors de l'inscription publique, puis enregistrer son UUID uniquement comme secret Worker.
4. Configurer les secrets serveur et la clé racine sur l'environnement **Preview** isolé.
5. Tester l'authentification propriétaire et non-propriétaire, les limites de requête, le chiffrement, le refus cross-origin, l'absence de secrets dans les réponses, le navigateur et les logs.
6. Effectuer une revue cryptographique indépendante et une rotation/restauration contrôlée avant d'utiliser de vraies clés de production.

## Contrat d'un adaptateur

Une clé enregistrée n'est pas immédiatement utilisable. Les fournisseurs créés par l'interface restent `NOT_IMPLEMENTED` / `NOT_REVIEWED`, leurs capacités restent `PENDING_ADAPTER`, et les clés restent `PENDING_ADAPTER`. Il faut ajouter un adaptateur versionné au Worker, vérifier ses conditions d'utilisation et sa région, exécuter les tests de contrat, puis faire approuver son activation. Il n'existe volontairement aucun bouton « Tester » ou « Activer » qui simule une connexion réussie.

Un adaptateur doit fournir un manifeste avec : clé stable, version, capacités, modèles, schémas d'entrée/sortie, authentification, health check non destructif, exécution synchrone/asynchrone, annulation/récupération lorsque supportée, unités et quotas, coûts connus, régions, licences, erreurs normalisées et politique de réessai.

## Capacité

La cible de catalogue est 100 000 références par capacité sur les 20 capacités initiales, soit jusqu'à 2 000 000 d'affectations capacité-identifiant. Ce chiffre ne décrit ni les appels simultanés ni les limites acceptées par les fournisseurs. La capacité doit être validée par des tests de charge progressifs; le plan gratuit et les quotas des API ne sont pas présumés suffisants.

## Contrôles importants

- Les secrets sont chiffrés côté Worker avec AES-256-GCM; une DEK distincte est créée par identifiant et enveloppée par la KEK.
- Le navigateur ne reçoit jamais le secret sauvegardé. Il ne peut que remplacer ou révoquer une clé; le secret existant n'est jamais relu.
- La table des secrets chiffrés est dans le schéma privé Supabase. Seule une RPC réservée au rôle serveur peut l'écrire.
- Les compteurs de quota, coûts et tests ne sont affichés que lorsqu'une mesure réelle existe.
- Aucun basculement vers un service payant ne peut être activé implicitement.
- Ce code de fondation n'est pas une certification de charge, une revue cryptographique finale ni une preuve d'activation en production.
