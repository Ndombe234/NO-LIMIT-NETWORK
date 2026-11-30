# NLMN — Supabase cloud workspace

Architecture decision: [ADR-0001 — Supabase as NLMN's primary data platform](../architecture/ADR-0001-supabase-primary-data-platform.md).

## Project

- Supabase project: `NO LIMIT NETWORK`
- Project reference: `lhucctcndriwonpxewqa`
- Region: `eu-west-1`
- Database: PostgreSQL
- Bucket: `nlmn-media` (private)

The browser client uses only the project's public `sb_publishable_...` key. Production Vite builds have the approved NLMN project URL and publishable key as public defaults, so Cloudflare preview builds can connect without private credentials. `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` override those defaults when supplied. The publishable key is designed for public clients; RLS protects rows and Storage objects. Never put a Supabase secret key or `service_role` key in Vite variables, source code, GitHub, or the browser.

## Local setup

1. Copy `.env.example` to `.env.local` only when you want local development to connect to Supabase. Production Vite builds already use the approved public project configuration.
2. Keep the project URL and paste the project's active `sb_publishable_...` key into `VITE_SUPABASE_PUBLISHABLE_KEY`.
3. Install dependencies and run `npm run dev`.
4. Create or sign in to a Supabase Auth account. If email confirmation is enabled, confirm the address first.
5. On the first sign-in, NLMN checks for existing local records. It displays the modules that contain data and imports them only after the user explicitly chooses **Importer ces données dans mon compte**.

Without the two Vite variables, the app remains in clearly labelled local-development mode. It does not pretend that local changes have reached Supabase.

## Cloudflare build configuration

Production Vite builds already have the current public Supabase defaults. Set these variables only to override them (for example, when rotating the publishable key):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Vite replaces these variables at build time. A runtime Worker secret alone does not inject a value into a prebuilt Vite bundle. The sign-up flow redirects email confirmation to the current origin. For the current feature preview, add `https://feature-supabase-cloud-foundation-no-limit-network.otakuworld.workers.dev` to Supabase Dashboard → Authentication → URL Configuration → Redirect URLs. Add the final production domain separately before production release. The publishable key is designed for public clients; database and Storage security must therefore remain enforced by RLS. Never add a service-role key.

Do not deploy a production build until the preview has been tested with two separate Auth users and the isolation checks below pass.

## Data model

- `public.workspace_documents`: one JSON document per user and module. The module whitelist is enforced by a database CHECK constraint.
- `public.workspace_media_assets`: media metadata, including the private Storage object path and optional `local_source_id` for safe, idempotent migration of legacy browser assets.
- `storage.buckets.nlmn-media`: private media objects.
- `public.save_nlnm_workspace_document(...)`: an authenticated, SECURITY INVOKER function that uses an expected revision. A revision mismatch is returned as a conflict; the client does not silently overwrite the other device's document.
- `nlmn.cloud-outbox.v1`: a local, account-bound write queue. A write is removed from the outbox only after Supabase confirms the new revision. A transient network failure survives reload and can be retried. A stale revision preserves both the pending local payload and a local copy of the remote version; neither is silently selected.
- The conflict panel now lets the owner explicitly **use the cloud version** or **keep the local version** for each conflicted module. Choosing local rebases the pending write onto the latest remote revision; it is sent again and removed from the outbox only after confirmation. Choosing cloud restores the remote document and clears that module's pending local write. A local, account-bound resolution history retains the two versions and the selected action.

Every exposed table has RLS enabled. Read, insert, update, and delete policies bind rows to `auth.uid()`. The Storage policies require the first folder in every object path to equal the authenticated user's UUID.

## Existing media

Existing files in IndexedDB are intentionally not uploaded automatically. Their contents may be large, and an automatic upload would consume storage and bandwidth. New imports use the private Supabase bucket when the cloud session is ready. The Media Library provides an explicit **Migrer les médias locaux vers Supabase** action when legacy IndexedDB files exist. Each local copy is removed only after its upload and metadata record have been confirmed. The original IndexedDB id is stored as `local_source_id`, unique per owner, so a retry reuses an existing cloud copy rather than uploading a duplicate. Files rejected by size/type limits or failed uploads remain local and are reported.

## Acceptance and security checks

The executable two-account isolation script and instructions are in [SUPABASE_TWO_ACCOUNT_ACCEPTANCE.md](./SUPABASE_TWO_ACCOUNT_ACCEPTANCE.md). It requires two dedicated, independently confirmed Auth users and is intentionally not run in public CI.

Before marking the cloud foundation fully validated:

1. Create two independent Auth users.
2. Verify each user can create, read, update, and delete their own workspace documents.
3. Verify user A cannot read, update, or delete user B's document by guessing its ID or module name.
4. Repeat the isolation test for media metadata and private Storage objects.
5. Reload in the same browser and sign in on a second device; verify projects, tasks, scripts, calendar, notifications, and other persisted modules load from Supabase.
6. Simulate a temporary network failure during save, reload, and verify the durable outbox retries without losing local edits.
7. Simulate a stale revision from a second client, verify the two versions are shown separately, and test both explicit resolution choices: use cloud and keep local.
8. Interrupt legacy media migration after the upload confirmation but before IndexedDB deletion; retry and verify that the existing cloud object is reused, not duplicated.
9. Verify a signed media URL expires and that an unauthenticated request cannot read a private object.

The browser code intentionally does not create administrator roles. API Manager, owner bootstrap, and privileged API-key controls remain separate transversal-security work tracked by issue #6.
