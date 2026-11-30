# Module — Projects

## Purpose
Provide a real workspace for organizing content-production projects.

## Available behavior
- Create projects with a name, content format, status, and optional description.
- Edit project metadata.
- Search by project name, format, or description.
- Filter active, archived, or all projects.
- Archive and reactivate projects without permanently deleting them.
- Persist the project document under `nlmn.projects.v1`.

## Data and privacy boundary
The Supabase integration is implemented for review in PR #7. When the user is authenticated and the cloud workspace is ready, the project document is loaded from `public.workspace_documents`; the browser keeps a cache and a durable, account-bound write queue for offline or failed writes. A local edit is reported as cloud-synchronized only after Supabase confirms its revision.

Existing local project records are not imported silently. On first sign-in, NLMN displays the modules that contain local data and asks the user to approve the import. Local data is preserved in a backup before a remote document replaces the browser cache. Cross-device use depends on Auth and remote write/read tests that remain pending with two independent accounts.

## Validation
- `npm run test:projects` exercises creation, validation, update, archive/restore, search, ordering, and local persistence.
- `npm run test:cloud-sync` covers the unconfigured local-only state and cloud mapping guards.
- The current PR #7 CI run passed the production build, unit/static tests and 41 Playwright E2E tests.
- Real multi-account positive/negative RLS isolation and an authenticated cross-device round-trip are not yet verified.

## Not included
Team collaboration roles, shared workspaces, external project integrations, deadlines, production pipelines and publishing automation remain outside this module's current acceptance scope.