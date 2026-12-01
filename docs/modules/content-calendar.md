# Module — Content Calendar

## Fonctionnalités
- Créer, modifier et supprimer des entrées de publication.
- Définir titre, date, heure, plateforme, état et notes.
- Filtrer par état, plateforme, plage de dates et recherche textuelle.
- Trier les entrées par date puis heure.
- Persister le document éditorial sous `nlmn.content-calendar.v1`.
- Dans la branche d'intégration PR #7, le document est chargé depuis `public.workspace_documents` après authentification; le cache navigateur et la file d'attente locale permettent une reprise après panne réseau.

## Limites explicites
- C'est un calendrier de planification éditoriale, pas un outil de publication automatique ni un moteur d'ordonnancement d'exécution.
- Les publications restent manuelles sur les plateformes.
- L'état cloud d'un changement n'est confirmé qu'après accusé de réception Supabase.
- Le parcours Auth, les écritures réelles et l'isolation multi-comptes restent à vérifier avant acceptation finale.
- Aucun compte social n'est connecté par ce module.

## Validation
- Les tests de modèle et les tests E2E vérifient création, modification, filtres et persistance navigateur.
- La CI de la PR #7 valide build et 41 tests E2E; cela ne remplace pas le test authentifié de synchronisation inter-appareils.