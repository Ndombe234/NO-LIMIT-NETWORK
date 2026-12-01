# Module — Media Library

## Fonctionnalités
- Import local ou cloud d'images, vidéos et fichiers audio.
- Limite applicative actuelle de 100 Mo par fichier.
- Aperçu des images, lecture audio/vidéo, recherche et filtres par type.
- Notes descriptives et suppression individuelle avec confirmation.
- Nouveaux imports envoyés, lorsque l'utilisateur est authentifié, dans le bucket privé Supabase `nlmn-media`; métadonnées dans `public.workspace_media_assets`.
- URL d'aperçu cloud signées et temporaires.
- Les anciens blobs IndexedDB restent visibles sur l'appareil jusqu'au lancement explicite de **Migrer les médias locaux vers Supabase**.

## Migration des anciens médias
- L'utilisateur confirme explicitement le transfert.
- L'identifiant IndexedDB d'origine est conservé dans `local_source_id`, unique par propriétaire, afin qu'une reprise après interruption réutilise le média cloud existant au lieu de créer un doublon.
- La copie locale n'est retirée qu'après confirmation de l'objet et de ses métadonnées dans Supabase.
- Les formats rejetés, les échecs d'envoi et les échecs de suppression locale sont signalés; le fichier d'origine est conservé en cas d'échec.
- Migrations concernées : `20261130203708_nlnm_cloud_core` et `20261130222000_nlnm_media_migration_idempotency`.

## Limites explicites
- Les anciens médias restent locaux tant qu'une personne ne déclenche pas la migration.
- La migration cloud et les opérations Storage doivent encore être vérifiées sur un vrai compte Auth avant l'acceptation multi-utilisateur.
- Aucun transcodage, montage ou génération média n'est effectué par ce module.
- Les formats effectivement lisibles dépendent du navigateur.
- Pas de bucket public; les objets utilisateur sont protégés par les politiques Storage.

## Preuves
La PR #7 a réussi le build, les tests unitaires/statistiques et 41 tests E2E. Ces tests automatisés ne constituent pas une preuve d'un transfert réel de média dans le compte Supabase.