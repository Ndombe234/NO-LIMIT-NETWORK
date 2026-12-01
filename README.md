# NO LIMITS MEDIA NETWORK

NO LIMITS MEDIA NETWORK (NLMN) est une plateforme modulaire de recherche, de stratégie, de création, de production multimédia, d'adaptation, d'export et d'analyse.

## Référence officielle du produit

Le document de référence unique est :

**[NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_RENFORCE_NIVEAU_3.md](docs/product/NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_RENFORCE_NIVEAU_3.md)**

Il consolide la vision, les 25 modules principaux M01–M25, les systèmes complémentaires M26–M38, les vingt capacités de services, l'API Manager, l'administration visuelle, la sécurité, les fournisseurs interchangeables, les règles de construction et les critères de validation.

Les anciens documents restent des sources historiques ou des éléments de travail. En cas de contradiction, le document maître unique et les décisions d'architecture approuvées priment.

## Principes du produit

- Construire une véritable application fonctionnelle, pas une maquette ou un simple chatbot.
- Travailler par modules indépendants, avec des tests et des preuves.
- Interface française et anglaise, avec création de contenus multilingues.
- Privilégier les outils gratuits, libres et locaux lorsque cela est réellement possible.
- Identifier clairement les limites, quotas, coûts, conditions et restrictions des fournisseurs.
- Garder les clés et secrets fournisseurs hors du navigateur, de Git et des journaux.
- Laisser la publication sociale manuelle dans la première version.
- Préserver les données, les droits, les historiques et les versions.
- Ne déclarer aucune fonction active sans test réel réussi.

## Architecture approuvée

- **Interface :** React, TypeScript et Vite.
- **Hébergement et exécution :** Cloudflare Workers et ressources statiques.
- **Données principales :** Supabase PostgreSQL.
- **Comptes et sessions :** Supabase Auth.
- **Fichiers et médias :** Supabase Storage.
- **Code source :** GitHub.
- **Stockage local :** cache, travail hors ligne contrôlé et sauvegarde temporaire uniquement.
- **Firebase :** interdit dans NLMN.

## Développement

Le travail se poursuit dans des branches isolées. La branche `main` reste protégée jusqu'à autorisation explicite de fusion. Aucun déploiement de production n'est autorisé sans validation explicite.

Chaque lot suit le cycle :

**CRÉER → TESTER → ANALYSER → CORRIGER → RETESTER → VÉRIFIER → DOCUMENTER.**

La présence d'un écran ou d'un bouton ne prouve pas que la fonction est opérationnelle. Les résultats doivent être vérifiés et documentés.
