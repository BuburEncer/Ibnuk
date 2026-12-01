# T-011 content folder import Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `npm run import` makes the `projects` and `project_images` tables match `content/projects/<slug>/`. Dry run by default, `--apply` writes in one transaction.

**Architecture:** Three layers, each testable alone.
- `lib/content.ts` reads and validates folders into `ContentProject` values (media already turned into data URLs). It reuses `lib/validate.ts` and `lib/platform.ts`.
- `lib/import-plan.ts` is pure: it compares content with a DB snapshot (`DbProject`, media as md5 hashes from Postgres `md5()`) and returns add / update / remove / unchanged lists.
- `scripts/import.mts` loads the snapshot, prints the plan and, with `--apply`, writes it in `db.transaction`.

Rows with `slug IS NULL` are not managed by import: they are never updated or deleted, only counted. This keeps the current local rows safe until T-012 gives them slugs.

**Tech Stack:** Drizzle 0.45 (migration for `slug`), postgres-js, tsx, Vitest.

**Spec:** `docs/tickets/T-011-content-folder-import.md`; PRD section "Perubahan: halaman admin diganti script import".

## Global Constraints

- Update keeps the row `id`, so `/projects/[id]` URLs stay stable.
- Limits: image 2 MB, video 20 MB, caption 1 to 500 characters. `/admin` keeps its own 4 MB video cap until T-013.
- `source` is derived from the links exactly as the admin does it (moved to `projectSource` in `lib/platform.ts`).
- Project order on `/projects` is `created_at`, so `project.json` may carry `createdAt`; without it the DB default applies on insert and the stored value is kept on update.

## Folder format

```
content/projects/<slug>/
  project.json      title, technologies?, link?, link2?, category, createdAt?, image?, video?, gallery?
  description.md    optional, paragraphs separated by a blank line
  <media files>     referenced by name from project.json
```

`gallery` is an ordered array of `{ "file": "...", "caption": "..." }`. The slug is the folder name and must match `^[a-z0-9]+(-[a-z0-9]+)*$`.

## Tasks

### Task 1: Slug column

- [x] Add `slug: text("slug").unique()` to `projects` in `db/schema.ts`.
- [x] `npm run generate` writes `db/migrations/0006_*.sql` adding the column and unique constraint; `npm run migrate` applies it locally.

### Task 2: `projectSource` shared helper

- [x] Failing test in `tests/platform.test.ts`: `projectSource("https://www.kaggle.com/x", "")` is `kaggle`, falls back to the second link, then to `github`.
- [x] Move `resolveSource` from `app/actions/projects.ts` into `lib/platform.ts` as `projectSource` and use it from the actions.

### Task 3: Content reader

- [x] Failing tests in `tests/content.test.ts` against temp folders: a valid folder parses (description from `description.md`, media as data URLs, gallery in file order); errors name folder and field for: bad slug, missing title, bad category, non-GitHub/Kaggle link, `javascript:` link, missing media file, wrong extension, bytes that do not match the extension, image over 2 MB, video over 20 MB, empty or 501-character caption, bad `createdAt`; duplicate slugs are impossible because they are folder names.
- [x] Implement `readContentDir(root)` in `lib/content.ts`.

### Task 4: Planner

- [x] Failing tests in `tests/import-plan.test.ts`: new slug is added; changed title, link, media or gallery caption/order is an update with the existing id; identical content is unchanged; a slug in the DB but not in content is removed; rows with null slug are never touched and are counted as unmanaged.
- [x] Implement `planImport(content, dbRows)` and `md5` and `galleryHash` helpers in `lib/import-plan.ts`.

### Task 5: CLI

- [x] `scripts/import.mts`: load `.env`, read `content/projects`, load the DB snapshot with `md5()` hashes, print the plan, exit without writing unless `--apply`; with `--apply` run inserts, updates (gallery replaced only when its hash changed) and deletes in one `db.transaction`, then close the client.
- [x] `package.json`: `"import": "tsx scripts/import.mts"` (`.mts` for top-level await; `tsconfig.json` includes `**/*.mts`), `tsx` as a direct devDependency.
- [x] Manual check on the local DB with a scratch `content/projects/t011-check` folder: dry run lists one add; `--apply` adds it; second `--apply` reports no changes; editing the caption reports one update with the same id; deleting the folder and applying removes it and its gallery; existing null-slug rows are untouched throughout. Delete the scratch folder afterwards.

### Task 6: Docs and close

- [x] `docs/design.md`: new section for the import (folder format, matching by slug, dry run, transaction, unmanaged rows, limits).
- [x] `npm run test`, `npx tsc --noEmit`, `npm run build` pass.
- [x] Tick criteria, status done, Riwayat, commit with the last change.
