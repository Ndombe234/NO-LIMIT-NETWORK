-- NLMN API Manager foundation.
-- The browser never receives or stores provider secrets. Only the Cloudflare Worker
-- may call the service-role-only RPC after verifying the provisioned owner identity.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;

create table if not exists public.nlmn_capabilities (
  id text primary key,
  slug text not null unique,
  name text not null,
  description text not null default '',
  sort_order smallint not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  check (id ~ '^CAP-[0-9]{2}$'),
  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

insert into public.nlmn_capabilities (id, slug, name, description, sort_order) values
('CAP-01','text-generation','Rédaction et génération de texte','Scripts, titres, descriptions, publications et briefs.',1),
('CAP-02','reasoning-analysis','Raisonnement et analyse','Synthèse, comparaison, planification et analyse multi-étapes.',2),
('CAP-03','software-development','Développement logiciel','Génération, explication, revue et correction de code.',3),
('CAP-04','web-research','Recherche Web et documentaire','Recherche de sources, pages, études et références.',4),
('CAP-05','document-extraction','Lecture et extraction de documents','PDF, tableaux, documents et données structurées.',5),
('CAP-06','trends-seo','Tendances, SEO et mots-clés','Veille, découverte de sujets et optimisation.',6),
('CAP-07','audience-intelligence','Audience et intelligence sociale','Signaux publics, commentaires accessibles et questions récurrentes.',7),
('CAP-08','licensed-media-search','Recherche de médias sous licence','Images, vidéos, sons, icônes et métadonnées de droits.',8),
('CAP-09','image-generation','Génération d’images','Création, illustration et variantes visuelles.',9),
('CAP-10','image-editing-vision','Édition et compréhension d’images','Retouche, restauration et analyse visuelle.',10),
('CAP-11','video-generation','Génération vidéo','Texte-vers-vidéo, image-vers-vidéo et séquences.',11),
('CAP-12','animation-motion','Animation et motion design','Animation d’images, mouvements et motion graphics.',12),
('CAP-13','video-editing-render','Montage et rendu vidéo','Timeline, assemblage, découpage et export.',13),
('CAP-14','speech-to-text','Transcription et Speech-to-Text','Transcription audio et horodatage.',14),
('CAP-15','voice-tts','Voix et Text-to-Speech','Narration et synthèse vocale.',15),
('CAP-16','music-sound-effects','Musique et effets sonores','Musique, ambiances et effets sonores.',16),
('CAP-17','audio-processing','Traitement audio','Nettoyage, séparation, normalisation et mixage.',17),
('CAP-18','localization-subtitles','Traduction et sous-titres','Localisation, adaptation linguistique et sous-titres.',18),
('CAP-19','platform-integrations','Intégrations et distribution','Connexions de plateformes et distribution autorisée.',19),
('CAP-20','analytics-performance','Analytics et performance','Métriques, rapports et comparaison de performances.',20)
on conflict (id) do update set
  slug = excluded.slug,
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order;

create table if not exists public.nlmn_provider_registry (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  display_name text not null,
  docs_url text,
  adapter_key text,
  adapter_version text,
  adapter_status text not null default 'NOT_IMPLEMENTED'
    check (adapter_status in ('NOT_IMPLEMENTED','IN_REVIEW','ACTIVE','DISABLED')),
  compliance_status text not null default 'NOT_REVIEWED'
    check (compliance_status in ('NOT_REVIEWED','APPROVED','RESTRICTED')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (slug ~ '^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$'),
  check (length(display_name) between 2 and 80),
  check (docs_url is null or docs_url ~ '^https://')
);

create table if not exists public.nlmn_provider_capabilities (
  provider_id uuid not null references public.nlmn_provider_registry(id) on delete cascade,
  capability_id text not null references public.nlmn_capabilities(id) on delete restrict,
  support_status text not null default 'PENDING_ADAPTER'
    check (support_status in ('PENDING_ADAPTER','VERIFIED','UNSUPPORTED')),
  created_at timestamptz not null default now(),
  primary key (provider_id, capability_id)
);

create table if not exists public.nlmn_api_credentials (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.nlmn_provider_registry(id) on delete restrict,
  label text not null,
  environment text not null default 'test' check (environment in ('development','test','production')),
  status text not null default 'PENDING_ADAPTER'
    check (status in ('PENDING_ADAPTER','PENDING_TEST','ACTIVE','DEGRADED','RATE_LIMITED','DISABLED','REVOKED')),
  key_fingerprint text not null,
  created_by uuid references auth.users(id) on delete set null,
  last_tested_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  revoked_at timestamptz,
  unique (id, provider_id),
  check (length(label) between 1 and 80),
  check (key_fingerprint ~ '^[a-f0-9]{12}$')
);

create table if not exists public.nlmn_api_credential_assignments (
  credential_id uuid not null,
  provider_id uuid not null,
  capability_id text not null,
  priority integer not null default 100 check (priority between 1 and 1000000),
  enabled boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (credential_id, capability_id),
  foreign key (credential_id, provider_id)
    references public.nlmn_api_credentials(id, provider_id) on delete cascade,
  foreign key (provider_id, capability_id)
    references public.nlmn_provider_capabilities(provider_id, capability_id) on delete restrict
);

create index if not exists nlmn_api_credentials_provider_status_created_idx
  on public.nlmn_api_credentials (provider_id, status, created_at desc);
create index if not exists nlmn_api_credential_assignments_capability_priority_idx
  on public.nlmn_api_credential_assignments (capability_id, enabled, priority, credential_id);
create index if not exists nlmn_provider_registry_status_created_idx
  on public.nlmn_provider_registry (adapter_status, compliance_status, created_at desc);

create table if not exists private.nlmn_provider_credential_secrets (
  credential_id uuid primary key
    references public.nlmn_api_credentials(id) on delete cascade,
  encrypted_secret text not null,
  secret_nonce text not null,
  wrapped_dek text not null,
  wrapped_dek_nonce text not null,
  key_version text not null,
  updated_at timestamptz not null default now()
);
revoke all on table private.nlmn_provider_credential_secrets from public, anon, authenticated, service_role;
grant select, insert, update, delete on table private.nlmn_provider_credential_secrets to service_role;

create or replace function public.nlnm_store_provider_credential_secret(
  p_credential_id uuid,
  p_encrypted_secret text,
  p_secret_nonce text,
  p_wrapped_dek text,
  p_wrapped_dek_nonce text,
  p_key_version text
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, private
as $$
begin
  if coalesce((select auth.jwt() ->> 'role'), current_setting('request.jwt.claim.role', true)) is distinct from 'service_role' then
    raise exception 'Not authorized' using errcode = '42501';
  end if;

  if p_credential_id is null
     or length(p_encrypted_secret) not between 16 and 12000
     or length(p_secret_nonce) not between 12 and 64
     or length(p_wrapped_dek) not between 16 and 512
     or length(p_wrapped_dek_nonce) not between 12 and 64
     or p_key_version !~ '^[A-Za-z0-9_-]{1,32}$' then
    raise exception 'Invalid encrypted credential payload' using errcode = '22023';
  end if;

  insert into private.nlmn_provider_credential_secrets (
    credential_id, encrypted_secret, secret_nonce, wrapped_dek, wrapped_dek_nonce, key_version
  ) values (
    p_credential_id, p_encrypted_secret, p_secret_nonce, p_wrapped_dek, p_wrapped_dek_nonce, p_key_version
  )
  on conflict (credential_id) do update set
    encrypted_secret = excluded.encrypted_secret,
    secret_nonce = excluded.secret_nonce,
    wrapped_dek = excluded.wrapped_dek,
    wrapped_dek_nonce = excluded.wrapped_dek_nonce,
    key_version = excluded.key_version,
    updated_at = now();
end;
$$;

create or replace function public.nlnm_delete_provider_credential_secret(p_credential_id uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, private
as $$
begin
  if coalesce((select auth.jwt() ->> 'role'), current_setting('request.jwt.claim.role', true)) is distinct from 'service_role' then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  delete from private.nlmn_provider_credential_secrets where credential_id = p_credential_id;
end;
$$;

revoke all on function public.nlnm_store_provider_credential_secret(uuid,text,text,text,text,text) from public, anon, authenticated;
revoke all on function public.nlnm_delete_provider_credential_secret(uuid) from public, anon, authenticated;
grant execute on function public.nlnm_store_provider_credential_secret(uuid,text,text,text,text,text) to service_role;
grant execute on function public.nlnm_delete_provider_credential_secret(uuid) to service_role;

create table if not exists public.nlmn_admin_audit_events (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  check (length(action) between 1 and 80),
  check (length(entity_type) between 1 and 80),
  check (jsonb_typeof(details) = 'object')
);
create index if not exists nlmn_admin_audit_events_created_idx
  on public.nlmn_admin_audit_events (created_at desc);
revoke all on public.nlmn_admin_audit_events from public, anon, authenticated;
grant select, insert on public.nlmn_admin_audit_events to service_role;

create table if not exists public.nlmn_provider_health_checks (
  id bigint generated always as identity primary key,
  provider_id uuid not null references public.nlmn_provider_registry(id) on delete cascade,
  credential_id uuid references public.nlmn_api_credentials(id) on delete set null,
  capability_id text references public.nlmn_capabilities(id) on delete set null,
  status text not null check (status in ('PASS','FAIL','SKIPPED','UNSUPPORTED')),
  latency_ms integer check (latency_ms is null or latency_ms >= 0),
  error_code text,
  checked_at timestamptz not null default now()
);
create index if not exists nlmn_provider_health_checks_provider_checked_idx
  on public.nlmn_provider_health_checks (provider_id, checked_at desc);

create table if not exists public.nlmn_provider_usage_events (
  id bigint generated always as identity primary key,
  provider_id uuid not null references public.nlmn_provider_registry(id) on delete cascade,
  credential_id uuid references public.nlmn_api_credentials(id) on delete set null,
  capability_id text references public.nlmn_capabilities(id) on delete set null,
  task_id text,
  outcome text not null check (outcome in ('SUCCEEDED','FAILED','REJECTED','RATE_LIMITED')),
  latency_ms integer check (latency_ms is null or latency_ms >= 0),
  units numeric(20,6),
  cost_amount numeric(20,8),
  cost_currency text,
  created_at timestamptz not null default now()
);
create index if not exists nlmn_provider_usage_events_capability_created_idx
  on public.nlmn_provider_usage_events (capability_id, created_at desc);
create index if not exists nlmn_provider_usage_events_provider_created_idx
  on public.nlmn_provider_usage_events (provider_id, created_at desc);

-- All API-manager tables are inaccessible to anon/authenticated roles.
-- Only the authenticated owner-facing Worker uses the service_role key.
do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'nlmn_capabilities',
    'nlmn_provider_registry',
    'nlmn_provider_capabilities',
    'nlmn_api_credentials',
    'nlmn_api_credential_assignments',
    'nlmn_admin_audit_events',
    'nlmn_provider_health_checks',
    'nlmn_provider_usage_events'
  ] loop
    execute format('alter table public.%I enable row level security', table_name);
    execute format('revoke all on public.%I from public, anon, authenticated', table_name);
  end loop;
end;
$$;

grant select on public.nlmn_capabilities to service_role;
grant select, insert, update, delete on public.nlmn_provider_registry to service_role;
grant select, insert, update, delete on public.nlmn_provider_capabilities to service_role;
grant select, insert, update, delete on public.nlmn_api_credentials to service_role;
grant select, insert, update, delete on public.nlmn_api_credential_assignments to service_role;
grant select, insert on public.nlmn_admin_audit_events to service_role;
grant select, insert on public.nlmn_provider_health_checks to service_role;
grant select, insert on public.nlmn_provider_usage_events to service_role;

comment on table public.nlmn_api_credentials is
  'Non-secret metadata only. Secret material is encrypted in private.nlmn_provider_credential_secrets.';
comment on table private.nlmn_provider_credential_secrets is
  'Server-only encrypted provider credentials; no plaintext values or browser access.';
