# T-009 upgrade drizzle-orm Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move `drizzle-orm` to 0.45.x (past the 0.45.2 advisory fix) and `drizzle-kit` to 0.31.x with no behavior change.

**Architecture:** Dependency bump only. Release notes 0.37.0 to 0.45.4 list breaking changes in type exports (0.38), array type mapping (0.41), duplicate exports (0.42) and MySQL/SingleStore/SQLite drivers. None touch this schema (`serial`, `text`, `integer`, `timestamp`, one foreign key) or the `postgres-js` driver, so no source change is expected. Type errors or test failures decide otherwise.

**Tech Stack:** drizzle-orm 0.45, drizzle-kit 0.31, postgres-js, Next.js 15, Vitest.

**Spec:** `docs/tickets/T-009-upgrade-drizzle-orm.md`.

## Global Constraints

- No schema change and no new migration.
- Local DB only (`DATABASE_URL` points at `localhost/ibnuk`). Never run migrations against the production DB.

## Tasks

### Task 1: Bump the packages

- [x] `npm install drizzle-orm@^0.45.4 drizzle-kit@^0.31.11`.
- [x] `npm ls drizzle-orm drizzle-kit` shows 0.45.x and 0.31.x.
- [x] `npm audit --omit=dev` reports no vulnerabilities.

### Task 2: Check schema and migrations stay in sync

- [x] `npm run generate` reports no schema changes and writes no file under `db/migrations`.
- [x] If drizzle-kit asks for a snapshot format upgrade, run `npx drizzle-kit up` and commit that separately.
- [x] `npm run migrate` against the local DB finishes without error.

### Task 3: Verify the app

- [x] `npm run test`, `npx tsc --noEmit` and `npm run build` pass.
- [x] On a local production build, `/projects`, `/projects/1`, `/admin` and one gallery image route return 200. Skipped: main media route, no local project has a main image or video.

### Task 4: Close the ticket

- [x] Tick the acceptance criteria, set status done in the ticket and `INDEX.md`, fill Riwayat, and commit with the dependency change.
