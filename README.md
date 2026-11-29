[NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md](https://github.com/user-attachments/files/35580655/NO_LIMITS_MEDIA_NETWORK_MASTER_UNIQUE_A_Z.md)
# NO LIMITS MEDIA NETWORK

Modular content-production workspace for research, planning, creation, editing, localization, export and performance analysis.

## Product principles
- Build in independently testable modules with clear boundaries.
- Keep publishing manual: prepare platform-ready packages; do not connect or auto-publish to social accounts in the initial release.
- French and English interface first; content workflows must be designed for multilingual output.
- Prefer free, open-source and local integrations; clearly label quotas, paid services and unavailable providers.
- Never expose provider secrets in browser code. AI/media providers will be called through secure server-side functions.
- No existing Supabase project or Cloudflare Worker will be repurposed without explicit approval.

## Module sequence
1. **Foundation & Workspace** — application shell, navigation, project context, settings and reusable UI.
2. **Research & Trends** — sources, trend monitoring, fact-checking and creator/channel analysis.
3. **Strategy & Ideas** — audience, positioning, content pillars, ideas, hooks and SEO.
4. **Scripts & Storyboards** — structured scripts, scenes, shot lists and production briefs.
5. **Media Library** — asset search, upload, licensing notes, attribution and project organization.
6. **AI Studio** — provider registry, text/image/audio/video generation and usage/quota tracking.
7. **Editing & Audio** — timeline-oriented editing workflow, narration, music, SFX and subtitles.
8. **Localization & Repurposing** — translation, dubbing plans, captions and platform-specific variants.
9. **Export & Publishing Packs** — export presets and ready-to-publish packages for manual posting.
10. **Analytics & Learning** — performance tracking, experiments and feedback into future planning.

## Initial technical direction
- React + Vite frontend, designed for Cloudflare Pages.
- Modular feature folders; shared UI and domain services separated.
- Backend and database integration will be added only after the target Supabase project is explicitly selected.
- Every module must include acceptance criteria and tests before being considered complete.

## Development status
- Module 0: repository and modular architecture baseline.
- Module 1: application workspace shell — in progress.
- No production deployment has been performed yet.
