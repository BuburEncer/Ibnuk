import { expect, test } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Projects are written only by `npm run import`; the deployed site must never accept writes.
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) ? [path] : [];
  });
}

test("the app has no admin route and no server actions", () => {
  expect(existsSync("app/admin")).toBe(false);
  const withActions = sourceFiles("app").filter((file) => /["']use server["']/.test(readFileSync(file, "utf8")));
  expect(withActions).toEqual([]);
});

test("no code reads an admin password", () => {
  const files = [...sourceFiles("app"), ...sourceFiles("lib"), ...sourceFiles("scripts")];
  expect(files.filter((file) => readFileSync(file, "utf8").includes("ADMIN_PASSWORD"))).toEqual([]);
});
