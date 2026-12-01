import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const page = readFileSync(new URL("../app/projects/page.tsx", import.meta.url), "utf8");

describe("accessible metadata color", () => {
  it("does not use #777 for body text", () => {
    expect(css).not.toMatch(/color:\s*#777/);
  });
});

describe("project link labels", () => {
  it("renders one labelled link per stored URL", () => {
    expect(page).toContain("<PlatformLink");
    expect(page).toMatch(/\[project\.link, project\.link2\]/);
  });

  it("shows a logo with the platform name as accessible label", () => {
    const link = readFileSync(new URL("../app/projects/platform-link.tsx", import.meta.url), "utf8");
    // Icon-only link still needs a name for screen readers.
    expect(link).toMatch(/aria-label=\{[^}]*label/);
    expect(link).toContain("skillIcon(");
  });
});

describe("gallery failure states", () => {
  it("tells visitors when the gallery could not load", () => {
    const detail = readFileSync(new URL("../app/projects/[id]/page.tsx", import.meta.url), "utf8");
    expect(detail).toContain("Could not load the gallery. Please try again later.");
  });
});

describe("not found page", () => {
  it("uses the subpage layout and links back to the site", () => {
    const notFound = readFileSync(new URL("../app/not-found.tsx", import.meta.url), "utf8");
    expect(notFound).toContain('className="subpage"');
    expect(notFound).toMatch(/className="title\b/);
    expect(notFound).toMatch(/<h1[^>]*>Page not found<\/h1>/);
    expect(notFound).toMatch(/href="\/">home</);
  });
});

describe("error page", () => {
  it("matches the site layout, retries with reset and links home", () => {
    const error = readFileSync(new URL("../app/error.tsx", import.meta.url), "utf8");
    expect(error).toMatch(/^["']use client["']/);
    expect(error).toContain('className="subpage"');
    expect(error).toMatch(/<h1[^>]*>Something went wrong<\/h1>/);
    // Server render errors only recover when the payload is refetched before the boundary resets.
    expect(error).toMatch(/router\.refresh\(\);\s*reset\(\);/);
    expect(error).toMatch(/href="\/">home</);
  });
});
