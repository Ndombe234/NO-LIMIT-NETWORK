# NO LIMITS MEDIA NETWORK — Référentiel canonique v3

Cette arborescence contient la reconstruction propre du référentiel produit **M01–M38**.

## Fichiers

- [Master unique canonique M01–M38](NO_LIMITS_MEDIA_NETWORK_MASTER_M01-M38_v3.md) — document principal, fiches M01–M25 normalisées en 25 dimensions, spécification complète M26–M38, cartographie corrigée et architecture.
- [Rapport d’audit](AUDIT_REPORT.md) — anomalie de contamination identifiée dans la version GitHub précédente et portée de la correction.
- [Baseline d’exécution propre](BASELINE_EXECUTION_BLUEPRINT_CLEAN.md) — extrait des lignes 1–1 947 du Master source, sans annexes contaminées/historiques.
- [Cartographie et architecture intégrée](CROSSWALK_AND_ARCHITECTURE.md) — correspondance actualisée entre M26–M38 et M01–M25, graphes/dépendances et systèmes communs.
- [ADR-0001 — Supabase comme plateforme de données principale](ADR-0001-SUPABASE-PRIMARY-DATA-PLATFORM.md) — amendement approuvé le 30 novembre 2026.
- [ADR-0002 — API Manager propriétaire et fournisseurs interchangeables](ADR-0002-OWNER-API-MANAGER-AND-PROVIDER-PLATFORM.md) — cible d'administration intégrée au site, 20 capacités initiales, sécurité des clés, routage fournisseur et objectif de capacité 100 000 entrées par capacité.

## Règles

- M01–M25 = modules principaux.
- M26–M38 = systèmes transversaux identifiés, intégrés aux modules parents; pas 13 nouvelles applications par défaut.
- Firebase interdit. Stack cible : React + TypeScript + Vite; Cloudflare Workers + Static Assets; Supabase PostgreSQL/Auth/Storage comme plateforme de données principale; worker local si nécessaire. D1/R2 ne sont pas des sources de vérité parallèles.
- Publication sociale manuelle en V1.
- Zéro dépense obligatoire au démarrage; pas d’API payante activée sans accord.
- Aucun élément n’est déclaré développé ou actif sans preuve.
- ADR-0002 définit les exigences du futur API Manager; sa création documentaire ne signifie pas que le tableau de bord, le coffre, les connecteurs ou la capacité de charge sont déjà implémentés.

## État

Documentation reconstruite et déposée sur une branche isolée pour revue. Cette livraison documentaire ne déclare aucun nouveau module applicatif, connecteur, rendu ou déploiement comme terminé. L’intégration M01 Supabase est suivie séparément dans la PR #7.
