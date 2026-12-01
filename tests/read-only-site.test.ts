import { expect, test } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Projects are written only by `npm run import`; the deployed site must never accept writes.
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.[cm]?[jt]sx?$/.test(entry.name) ? [path] : [];
  });
}

const read = (file: string) => readFileSync(file, "utf8");

test("the app has no admin route and no server actions", () => {
  expect(existsSync("app/admin")).toBe(false);
  const withActions = [...sourceFiles("app"), ...sourceFiles("lib")].filter((file) =>
    /["']use server["']/.test(read(file)),
  );
  expect(withActions).toEqual([]);
});

test("route handlers only answer reads", () => {
  const routes = sourceFiles("app").filter((file) => /[\\/]route\.[cm]?[jt]sx?$/.test(file));
  expect(routes.length).toBeGreaterThan(0);
  const writing = routes.filter((file) =>
    /export\s+(async\s+)?(function|const)\s+(POST|PUT|PATCH|DELETE)\b/.test(read(file)),
  );
  expect(writing).toEqual([]);
});

test("no code reads an admin password", () => {
  const files = [...sourceFiles("app"), ...sourceFiles("lib"), ...sourceFiles("scripts")];
  expect(files.filter((file) => read(file).includes("ADMIN_PASSWORD"))).toEqual([]);
});
