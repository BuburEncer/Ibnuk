# T-007 patch dependency advisories Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Clear the `next` and `postcss` advisories reported by `npm audit --omit=dev` without a major upgrade.

**Architecture:** No code change. `npm audit fix` (never `--force`) updates `package-lock.json`. `next` 15 pins `postcss` 8.4.31 exactly, so `package.json` gets an `overrides` entry for `next` > `postcss` (`^8.5.23`). The `drizzle-orm` advisory needs a major upgrade and stays out of scope.

**Tech Stack:** npm, Next.js 15, Vitest.

**Spec:** `docs/tickets/T-007-patch-dependency-advisories.md`.

## Global Constraints

- No `--force`, no major version bumps.
- Only `package.json` and `package-lock.json` change, plus the ticket files.

## Tasks

### Task 1: Record the baseline

- [x] Run `npm audit --omit=dev` and note the `next`, `postcss` and `drizzle-orm` entries.
- [x] Run `npm ls next postcss` and note the installed versions.

### Task 2: Apply the non-breaking fixes

- [x] Run `npm audit fix` (no `--force`).
- [x] Run `git diff --stat` and confirm only `package.json` and `package-lock.json` changed.
- [x] Run `npm ls next postcss` and confirm `next` moved up within 15.x.
- [x] If `postcss` under `next` is still 8.4.x, add `"overrides": { "next": { "postcss": "^8.5.23" } }` to `package.json` and run `npm install`.
- [x] Run `npm audit --omit=dev` and confirm `next` and `postcss` are gone; only `drizzle-orm` may remain.

### Task 3: Verify the app

- [x] `npm run test`: all tests pass.
- [x] `npx tsc --noEmit`: no errors.
- [x] `npm run build`: build succeeds.
- [x] Start the production build and the dev server, and load `/`, `/projects`, `/projects/1` and `/admin` in a headless browser: each renders with no console errors.

### Task 4: Close the ticket

- [x] Tick the acceptance criteria, set status done in the ticket and `INDEX.md`, list the commit subject under Riwayat, and commit together with the lockfile change.
