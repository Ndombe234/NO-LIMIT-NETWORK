# NO LIMITS MEDIA NETWORK — Documentation produit

## Référentiel canonique actuel

La version de référence proposée pour revue est désormais **Master canonique v3 — M01 à M38** :

- [Master unique M01–M38](master-v3-canonical/NO_LIMITS_MEDIA_NETWORK_MASTER_M01-M38_v3.md)
- [README de la reconstruction](master-v3-canonical/README.md)
- [Rapport d’audit documentaire](master-v3-canonical/AUDIT_REPORT.md)
- [Baseline d’exécution propre](master-v3-canonical/BASELINE_EXECUTION_BLUEPRINT_CLEAN.md)
- [Cartographie et architecture](master-v3-canonical/CROSSWALK_AND_ARCHITECTURE.md)

## Taxonomie

- M01–M25 : 25 grands modules principaux issus de la vision finale validée.
- M26–M38 : 13 capacités transversales intégrées aux modules parents.
- Total : 38 identifiants, sans imposer 38 applications indépendantes.

## Décisions non négociables

- Firebase interdit.
- React + TypeScript + Vite; Cloudflare Workers, D1 et R2.
- Publication sociale manuelle en V1.
- Zéro dépense obligatoire au démarrage; aucun fournisseur payant sans autorisation.
- Aucun statut « développé », « testé » ou « actif » sans preuve.

## Historique

La PR #2 contient une consolidation documentaire antérieure qui a révélé du contenu étranger VTX/Unity dans une partie. Elle reste non fusionnée et n’est pas la référence canonique proposée. La reconstruction v3 est isolée dans la branche `phase-1/master-clean-m01-m38-v3` et soumise à revue avant toute fusion.

Aucun code applicatif, schéma D1, connecteur, rendu ni déploiement n’est déclaré terminé par cette livraison documentaire.
