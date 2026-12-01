create table if not exists public.workspace_documents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  module_key text not null check (module_key in (
    'projects',
    'inbox',
    'scripts',
    'calendar',
    'notifications',
    'storyboards',
    'production_briefs',
    'campaigns',
    'claims_sources',
    'trend_radar',
    'topic_explorer',
    'workspace_settings',
    'operations'
  )),
  payload jsonb not null default '[]'::jsonb
    check (jsonb_typeof(payload) in ('array', 'object')),
  revision integer not null default 1 check (revision > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_id, module_key)
);

create index if not exists workspace_documents_owner_updated_idx
  on public.workspace_documents (owner_id, updated_at desc);

alter table public.workspace_documents enable row level security;

drop policy if exists "NLMN users read their own workspace documents" on public.workspace_documents;
create policy "NLMN users read their own workspace documents"
  on public.workspace_documents for select to authenticated
  using ((select auth.uid()) is not null and owner_id = (select auth.uid()));

drop policy if exists "NLMN users insert their own workspace documents" on public.workspace_documents;
create policy "NLMN users insert their own workspace documents"
  on public.workspace_documents for insert to authenticated
  with check ((select auth.uid()) is not null and owner_id = (select auth.uid()));

drop policy if exists "NLMN users update their own workspace documents" on public.workspace_documents;
create policy "NLMN users update their own workspace documents"
  on public.workspace_documents for update to authenticated
  using ((select auth.uid()) is not null and owner_id = (select auth.uid()))
  with check ((select auth.uid()) is not null and owner_id = (select auth.uid()));

drop policy if exists "NLMN users delete their own workspace documents" on public.workspace_documents;
create policy "NLMN users delete their own workspace documents"
  on public.workspace_documents for delete to authenticated
  using ((select auth.uid()) is not null and owner_id = (select auth.uid()));

grant select, insert, update, delete on public.workspace_documents to authenticated;
grant all on public.workspace_documents to service_role;

create table if not exists public.workspace_media_assets (
  id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  object_path text not null,
  file_name text not null,
  mime_type text not null,
  byte_size bigint not null check (byte_size > 0),
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (owner_id, id),
  unique (object_path)
);

create index if not exists workspace_media_assets_owner_created_idx
  on public.workspace_media_assets (owner_id, created_at desc);

alter table public.workspace_media_assets enable row level security;

drop policy if exists "NLMN users read their own media metadata" on public.workspace_media_assets;
create policy "NLMN users read their own media metadata"
  on public.workspace_media_assets for select to authenticated
  using ((select auth.uid()) is not null and owner_id = (select auth.uid()));

drop policy if exists "NLMN users insert their own media metadata" on public.workspace_media_assets;
create policy "NLMN users insert their own media metadata"
  on public.workspace_media_assets for insert to authenticated
  with check ((select auth.uid()) is not null and owner_id = (select auth.uid()));

drop policy if exists "NLMN users update their own media metadata" on public.workspace_media_assets;
create policy "NLMN users update their own media metadata"
  on public.workspace_media_assets for update to authenticated
  using ((select auth.uid()) is not null and owner_id = (select auth.uid()))
  with check ((select auth.uid()) is not null and owner_id = (select auth.uid()));

drop policy if exists "NLMN users delete their own media metadata" on public.workspace_media_assets;
create policy "NLMN users delete their own media metadata"
  on public.workspace_media_assets for delete to authenticated
  using ((select auth.uid()) is not null and owner_id = (select auth.uid()));

grant select, insert, update, delete on public.workspace_media_assets to authenticated;
grant all on public.workspace_media_assets to service_role;

create or replace function public.save_nlnm_workspace_document(
  p_module_key text,
  p_payload jsonb,
  p_expected_revision integer
)
returns table (
  module_key text,
  payload jsonb,
  revision integer,
  updated_at timestamptz
)
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
declare
  current_document public.workspace_documents%rowtype;
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required' using errcode = '28000';
  end if;

  if p_payload is null or jsonb_typeof(p_payload) not in ('array', 'object') then
    raise exception 'Workspace payload must be a JSON array or object' using errcode = '22023';
  end if;

  select *
    into current_document
    from public.workspace_documents
   where owner_id = (select auth.uid())
     and workspace_documents.module_key = p_module_key
   for update;

  if not found then
    if coalesce(p_expected_revision, 0) <> 0 then
      raise exception 'NLMN_SYNC_CONFLICT: document was created on another client' using errcode = '40001';
    end if;

    insert into public.workspace_documents (owner_id, module_key, payload, revision)
    values ((select auth.uid()), p_module_key, p_payload, 1)
    returning * into current_document;
  else
    if p_expected_revision is null or current_document.revision <> p_expected_revision then
      raise exception 'NLMN_SYNC_CONFLICT: expected revision %, current revision %',
        p_expected_revision, current_document.revision using errcode = '40001';
    end if;

    update public.workspace_documents
       set payload = p_payload,
           revision = current_document.revision + 1,
           updated_at = now()
     where id = current_document.id
    returning * into current_document;
  end if;

  return query
    select current_document.module_key, current_document.payload,
           current_document.revision, current_document.updated_at;
end;
$$;

revoke all on function public.save_nlnm_workspace_document(text, jsonb, integer) from public, anon;
grant execute on function public.save_nlnm_workspace_document(text, jsonb, integer) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('nlmn-media', 'NLMN Media', false, 104857600, array['image/*', 'video/*', 'audio/*'])
on conflict (id) do nothing;

drop policy if exists "NLMN users read their own media objects" on storage.objects;
create policy "NLMN users read their own media objects"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'nlmn-media'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

drop policy if exists "NLMN users upload their own media objects" on storage.objects;
create policy "NLMN users upload their own media objects"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'nlmn-media'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

drop policy if exists "NLMN users update their own media objects" on storage.objects;
create policy "NLMN users update their own media objects"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'nlmn-media'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  )
  with check (
    bucket_id = 'nlmn-media'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

drop policy if exists "NLMN users delete their own media objects" on storage.objects;
create policy "NLMN users delete their own media objects"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'nlmn-media'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );
