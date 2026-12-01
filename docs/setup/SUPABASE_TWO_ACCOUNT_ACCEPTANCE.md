# NLMN — deux comptes, isolation RLS et Storage

Ce contrôle est destiné à l'acceptation Auth/RLS/Storage avant de sortir la PR #7 du brouillon. Il utilise deux comptes Supabase Auth indépendants et dédiés aux tests. **Ne lance pas le script avec des comptes contenant des données réelles**, car il crée puis supprime un document temporaire `workspace_settings` par utilisateur et un objet média temporaire.

## 1. Préparer deux comptes

1. Ouvrir l'aperçu de la branche NLMN : https://feature-supabase-cloud-foundation-no-limit-network.otakuworld.workers.dev
2. Dans Supabase Dashboard → Authentication → URL Configuration → Redirect URLs, autoriser l'origine de prévisualisation exacte ci-dessus.
3. Créer deux comptes de test indépendants dans l'écran d'inscription NLMN et confirmer les deux adresses e-mail.
4. Ne pas réutiliser un compte qui contient déjà le document `workspace_settings`. Le test refuse volontairement de modifier un document préexistant.

## 2. Exécuter le test réel

Créer un fichier local `.env.test.local` à la racine (ignoré par Git) avec les variables ci-dessous. Utiliser la clé publique `sb_publishable_...`; jamais une clé `service_role` ou une clé secrète.

```dotenv
NLMN_SUPABASE_URL=https://lhucctcndriwonpxewqa.supabase.co
NLMN_SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_ME
NLMN_TEST_USER_A_EMAIL=dedicated-test-a@example.com
NLMN_TEST_USER_A_PASSWORD=REPLACE_ME
NLMN_TEST_USER_B_EMAIL=dedicated-test-b@example.com
NLMN_TEST_USER_B_PASSWORD=REPLACE_ME
```

Puis lancer avec Node 22 :

```bash
npm run test:security:two-user
```

Le script signe deux clients Auth séparés, crée un document temporaire pour A, vérifie que B ne peut ni le lire, ni le modifier, ni le supprimer, puis crée un document indépendant pour B. Il vérifie aussi que A et B ne peuvent pas lire les documents l'un de l'autre, que B ne peut pas téléverser dans le dossier Storage de A, lire ses métadonnées, télécharger ou supprimer son objet, que A peut lire son propre objet et que les révisions obsolètes sont rejetées avec `40001`.

Le script nettoie ses documents, métadonnées, objets de test et sessions à la fin. Si le processus est interrompu avant la phase de nettoyage, ne relance pas le test avec les mêmes comptes avant d'avoir vérifié les données temporaires dans Supabase.

## 3. Ce que ce test ne couvre pas

- Le script n'est pas exécuté par la CI publique car il exige deux comptes Auth et des mots de passe de test.
- Il n'utilise jamais de clé privilégiée.
- Il ne remplace pas une vérification manuelle de la confirmation e-mail, du cache multi-appareil ou du parcours de migration des médias IndexedDB.
- Le compte propriétaire/administrateur du futur API Manager est distinct des deux comptes utilisateurs testés ici.
