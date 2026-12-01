# CLAUDE.md

Personal portfolio for Ibnu Qayyim. Minimalist hero, curated projects list, project detail pages with a gallery. The site only reads the DB.

## Stack

- Next.js 15 (App Router, React 19), TypeScript
- PostgreSQL (Vercel Postgres / Neon), Drizzle ORM
- Vitest for unit tests

## Commands

- `npm run dev` — dev server
- `npm run build` — production build
- `npm run test` — unit tests
- `npm run generate` — Drizzle migration generate
- `npm run migrate` — apply migrations
- `npm run import` — dry run of syncing `content/projects` into the DB; `-- --apply` writes it

## Folder structure

```
app/
  page.tsx            # hero
  projects/page.tsx   # curated project list
  projects/[id]/      # detail page, gallery image and media routes
lib/                  # db.ts, project queries, validation, content reader, import planner
content/projects/     # one folder per project: project.json, description.md, media
scripts/import.mts    # npm run import
db/
  schema.ts           # projects and project_images tables
  migrations/
```

## Conventions

- Server Components query DB directly. No client fetch layer.
- No admin page, login or Server Actions. Projects are written only by `npm run import` from the owner's machine.
- `content/projects` is the source of truth. Projects are matched to DB rows by `slug`; updates keep the row `id`.
- Validation lives in `lib/validate.ts` and `lib/platform.ts`: non-empty title, category `ai`/`software`, http(s) GitHub/Kaggle links, media type and size, caption length.
- Project listing is curated manually. No GitHub API.
- DB failure shows friendly message, never raw error.

## Rules

- `.env` gitignored. Provide `.env.example`. Secrets only via env.
- Summary/review on full diff before finishing branch.
