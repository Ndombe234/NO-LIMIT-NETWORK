# Module — Projects

## Purpose
Provide a real first workspace for organizing content-production projects.

## Available behavior
- Create projects with a name, content format, status, and optional description.
- Edit project metadata.
- Search by project name, format, or description.
- Filter active, archived, or all projects.
- Archive and reactivate projects without permanently deleting them.
- Persist data in browser local storage under `nlmn.projects.v1`.

## Data and privacy boundary
This module is local-first. Project records remain in the browser profile on the current device. There is no account, remote database, cloud synchronization, or cross-device backup in this phase. Clearing browser storage can remove locally stored records; users should export or back up important data before relying on it.

## Validation
- `npm run test:projects` exercises creation, validation, update, archive/restore, search, ordering, and local-storage persistence.
- `npm run test` runs the design-token, navigation, and project-model checks.
- `npm run build` verifies the production bundle.

## Not included
Team collaboration, permissions, file attachments, deadlines, production pipelines, publishing integrations, and server-side persistence are not implemented by this module.
