# NO LIMITS MEDIA NETWORK — Référentiel canonique v3

Cette arborescence contient la reconstruction propre du référentiel produit **M01–M38**.

## Fichiers

- [Master unique canonique M01–M38](NO_LIMITS_MEDIA_NETWORK_MASTER_M01-M38_v3.md) — document principal, fiches M01–M25 normalisées en 25 dimensions, spécification complète M26–M38, cartographie corrigée et architecture.
- [Rapport d’audit](AUDIT_REPORT.md) — anomalie de contamination identifiée dans la version GitHub précédente et portée de la correction.
- [Baseline d’exécution propre](BASELINE_EXECUTION_BLUEPRINT_CLEAN.md) — extrait des lignes 1–1 947 du Master source, sans annexes contaminées/historiques.
- [Cartographie et architecture intégrée](CROSSWALK_AND_ARCHITECTURE.md) — correspondance actualisée entre M26–M38 et M01–M25, graphes/dépendances et systèmes communs.

## Règles

- M01–M25 = modules principaux.
- M26–M38 = systèmes transversaux identifiés, intégrés aux modules parents; pas 13 nouvelles applications par défaut.
- Firebase interdit; stack cible React + TypeScript + Vite, Cloudflare Workers, D1, R2 et worker local si nécessaire.
- Publication sociale manuelle en V1.
- Zéro dépense obligatoire au démarrage; pas d’API payante activée sans accord.
- Aucun élément n’est déclaré développé ou actif sans preuve.

## État

Documentation reconstruite et déposée sur une branche isolée pour revue. Aucun code applicatif, schéma D1, connecteur, rendu ou déploiement n’est déclaré terminé par cette livraison documentaire.
