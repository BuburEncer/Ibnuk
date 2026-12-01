import { describe, expect, it } from "vitest";
import type { ContentProject } from "../lib/content";
import { galleryHash, md5, planImport, type DbProject } from "../lib/import-plan";

const IMG = "data:image/png;base64,iVBORw0KGgo=";
const IMG2 = "data:image/png;base64,iVBORw0KGgoAAAA=";

function content(slug: string, overrides: Partial<ContentProject> = {}): ContentProject {
  return {
    slug,
    title: "Demo",
    description: "Text",
    technologies: "Python",
    link: "https://github.com/x/y",
    link2: null,
    source: "github",
    category: "ai",
    createdAt: null,
    image: IMG,
    video: null,
    gallery: [{ caption: "One", image: IMG }],
    ...overrides,
  };
}

// The DB row that importing content(slug) would produce.
function row(id: number, slug: string | null, overrides: Partial<DbProject> = {}): DbProject {
  return {
    id,
    slug,
    title: "Demo",
    description: "Text",
    technologies: "Python",
    link: "https://github.com/x/y",
    link2: null,
    source: "github",
    category: "ai",
    createdAt: new Date("2026-10-27T00:00:00Z"),
    imageHash: md5(IMG),
    videoHash: null,
    galleryHash: galleryHash([{ caption: "One", imageHash: md5(IMG) }]),
    ...overrides,
  };
}

describe("planImport", () => {
  it("leaves matching rows unchanged", () => {
    const plan = planImport([content("a")], [row(1, "a")]);
    expect(plan).toEqual({ add: [], update: [], remove: [], unchanged: ["a"], unmanaged: 0 });
  });

  it("adds slugs that are not in the DB", () => {
    const plan = planImport([content("new")], [row(1, "a")]);
    expect(plan.add.map((p) => p.slug)).toEqual(["new"]);
    expect(plan.remove).toEqual([{ id: 1, slug: "a" }]);
  });

  it.each([
    ["title", { title: "Other" }],
    ["link2", { link2: "https://www.kaggle.com/x" }],
    ["description", { description: null }],
    ["image", { image: IMG2 }],
    ["video", { video: "data:video/mp4;base64,AAAA" }],
    ["createdAt", { createdAt: new Date("2026-10-28T00:00:00Z") }],
    ["gallery", { gallery: [{ caption: "Changed", image: IMG }] }],
    ["gallery", { gallery: [{ caption: "One", image: IMG2 }] }],
    ["gallery", { gallery: [{ caption: "One", image: IMG }, { caption: "Two", image: IMG }] }],
  ] as const)("updates the existing id when %s changes", (field, overrides) => {
    const plan = planImport([content("a", overrides as Partial<ContentProject>)], [row(7, "a")]);
    expect(plan.update).toHaveLength(1);
    expect(plan.update[0].id).toBe(7);
    expect(plan.update[0].changes).toEqual([field]);
  });

  it("detects a reordered gallery", () => {
    const db = row(1, "a", {
      galleryHash: galleryHash([
        { caption: "One", imageHash: md5(IMG) },
        { caption: "Two", imageHash: md5(IMG2) },
      ]),
    });
    const swapped = content("a", {
      gallery: [
        { caption: "Two", image: IMG2 },
        { caption: "One", image: IMG },
      ],
    });
    expect(planImport([swapped], [db]).update[0].changes).toEqual(["gallery"]);
  });

  it("treats an equal createdAt as unchanged", () => {
    const plan = planImport([content("a", { createdAt: new Date("2026-10-27T00:00:00Z") })], [row(1, "a")]);
    expect(plan.unchanged).toEqual(["a"]);
  });

  it("keeps the stored createdAt when content has none", () => {
    expect(planImport([content("a", { createdAt: null })], [row(1, "a")]).unchanged).toEqual(["a"]);
  });

  it("never touches rows without a slug and counts them", () => {
    const plan = planImport([], [row(1, null), row(2, null), row(3, "gone")]);
    expect(plan.remove).toEqual([{ id: 3, slug: "gone" }]);
    expect(plan.unmanaged).toBe(2);
  });
});
