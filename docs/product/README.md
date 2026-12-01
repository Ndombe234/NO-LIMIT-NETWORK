# NO LIMITS MEDIA NETWORK — Documentation produit

## Référentiel canonique actuel

La version de référence proposée pour revue est désormais **Master canonique v3 — M01 à M38** :

- [Master unique M01–M38](master-v3-canonical/NO_LIMITS_MEDIA_NETWORK_MASTER_M01-M38_v3.md)
- [README de la reconstruction](master-v3-canonical/README.md)
- [Rapport d’audit documentaire](master-v3-canonical/AUDIT_REPORT.md)
- [Baseline d’exécution propre](master-v3-canonical/BASELINE_EXECUTION_BLUEPRINT_CLEAN.md)
- [Cartographie et architecture](master-v3-canonical/CROSSWALK_AND_ARCHITECTURE.md)
- [ADR-0001 — Supabase comme plateforme de données principale](master-v3-canonical/ADR-0001-SUPABASE-PRIMARY-DATA-PLATFORM.md)
- [ADR-0002 — API Manager propriétaire et fournisseurs interchangeables](master-v3-canonical/ADR-0002-OWNER-API-MANAGER-AND-PROVIDER-PLATFORM.md)

## Taxonomie

- M01–M25 : 25 grands modules principaux issus de la vision finale validée.
- M26–M38 : 13 capacités transversales intégrées aux modules parents.
- Total : 38 identifiants, sans imposer 38 applications indépendantes.

## Décisions non négociables

- Firebase interdit.
- React + TypeScript + Vite; Cloudflare Workers + Static Assets; Supabase PostgreSQL/Auth/Storage comme plateforme de données principale; D1/R2 uniquement pour des rôles distincts approuvés.
- Publication sociale manuelle en V1.
- Zéro dépense obligatoire au démarrage; aucun fournisseur payant sans autorisation.
- Aucun statut « développé », « testé » ou « actif » sans preuve.
- La clarification du propriétaire sur le projet Supabase `NO LIMIT NETWORK` est documentée dans l'ADR-0001 du Master v3.
- L'API Manager, le contrôle propriétaire et le registre d'identifiants à grande échelle sont spécifiés dans l'ADR-0002 et suivis par l'issue #6. Ils restent à construire et à tester.

## Historique

La PR #2 contient une consolidation documentaire antérieure qui a révélé du contenu étranger VTX/Unity dans une partie. Elle reste non fusionnée et n’est pas la référence canonique proposée. La reconstruction v3 est isolée dans la branche `phase-1/master-clean-m01-m38-v3` et soumise à revue avant toute fusion.

Cette livraison documentaire ne déclare aucun nouveau module applicatif, connecteur, rendu ou déploiement comme terminé. L'intégration M01 est suivie séparément dans la PR #7.
