alter table public.workspace_media_assets
  add column if not exists local_source_id text;

create unique index if not exists workspace_media_assets_owner_local_source_uidx
  on public.workspace_media_assets (owner_id, local_source_id)
  where local_source_id is not null;

comment on column public.workspace_media_assets.local_source_id is
  'Original browser IndexedDB asset id used for idempotent NLMN media migration. Unique per owner when present.';
