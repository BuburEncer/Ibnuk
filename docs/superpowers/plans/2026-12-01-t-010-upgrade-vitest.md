# T-010 upgrade vitest Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move `vitest` from 2.1.9 to 5.x to clear the dev-only advisories in its chain, with every existing test still passing.

**Architecture:** Dependency bump only. Vitest 5 makes `vite` a peer dependency (`^6.4.0 || ^7.0.0 || ^8.0.0`), so `vite` is installed explicitly as a devDependency. No config file exists, so Vitest defaults apply. Test changes happen only if the suite fails.

**Tech Stack:** vitest 5, vite 8, Node 24.

**Spec:** `docs/tickets/T-010-upgrade-vitest.md`.

## Global Constraints

- No test deleted or skipped.
- The `drizzle-kit` > `@esbuild-kit` > `esbuild` advisory stays out of scope.

## Tasks

### Task 1: Bump the packages

- [x] `npm install -D vitest@^5.1.2 vite@^8.4.0` (vite is required as a peer).
- [x] `npm ls vitest vite` shows vitest 5.x and vite 8.x.
- [x] `npm audit` lists only `drizzle-kit`, `@esbuild-kit/*` and `esbuild`.

### Task 2: Verify the suite

- [x] `npm run test`: 14 files, 168 tests pass, none skipped.
- [x] Temporarily remove the scheme check in `lib/platform.ts`, confirm the T-006 tests fail (8 failed), then restore the file.
- [x] `npx tsc --noEmit` and `npm run build` pass.

### Task 3: Close the ticket

- [x] Tick the acceptance criteria, set status done in the ticket and `INDEX.md`, fill Riwayat, and commit with the dependency change.
