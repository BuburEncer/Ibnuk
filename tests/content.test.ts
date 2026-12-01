import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readContentDir } from "../lib/content";

const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MP4 = Buffer.from([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x6d, 0x70, 0x34, 0x32]);

let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "content-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

function project(slug: string, data: Record<string, unknown>, files: Record<string, Buffer | string> = {}) {
  const dir = join(root, slug);
  mkdirSync(dir);
  writeFileSync(join(dir, "project.json"), JSON.stringify(data));
  for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body);
}

const base = { title: "Demo", category: "ai", link: "https://github.com/BuburEncer/demo" };

function errorOf(fn: () => unknown): string {
  try {
    fn();
  } catch (e) {
    return (e as Error).message;
  }
  throw new Error("expected readContentDir to throw");
}

describe("readContentDir", () => {
  it("parses a full project folder", () => {
    project(
      "fake-face",
      {
        ...base,
        technologies: " Python, PyTorch ",
        link2: "https://www.kaggle.com/code/x/y",
        createdAt: "2026-10-27T13:54:03.302Z",
        image: "cover.png",
        video: "demo.mp4",
        gallery: [
          { file: "b.png", caption: " Second upload, shown first " },
          { file: "a.png", caption: "Shown second" },
        ],
      },
      {
        "description.md": "First paragraph.\r\n\r\nSecond paragraph.\r\n",
        "cover.png": PNG,
        "demo.mp4": MP4,
        "a.png": PNG,
        "b.png": PNG,
      },
    );
    const png = `data:image/png;base64,${PNG.toString("base64")}`;
    expect(readContentDir(root)).toEqual([
      {
        slug: "fake-face",
        title: "Demo",
        description: "First paragraph.\n\nSecond paragraph.",
        technologies: "Python, PyTorch",
        link: "https://github.com/BuburEncer/demo",
        link2: "https://www.kaggle.com/code/x/y",
        source: "github",
        category: "ai",
        createdAt: new Date("2026-10-27T13:54:03.302Z"),
        image: png,
        video: `data:video/mp4;base64,${MP4.toString("base64")}`,
        gallery: [
          { caption: "Second upload, shown first", image: png },
          { caption: "Shown second", image: png },
        ],
      },
    ]);
  });

  it("fills optional fields with null and derives the source from the links", () => {
    project("min", { title: "Min", category: "software", link: "https://www.kaggle.com/code/x" });
    const [p] = readContentDir(root);
    expect(p).toMatchObject({
      description: null,
      technologies: null,
      link2: null,
      source: "kaggle",
      createdAt: null,
      image: null,
      video: null,
      gallery: [],
    });
  });

  it("returns projects sorted by slug and ignores loose files", () => {
    project("b-proj", base);
    project("a-proj", base);
    writeFileSync(join(root, "README.md"), "notes");
    expect(readContentDir(root).map((p) => p.slug)).toEqual(["a-proj", "b-proj"]);
  });

  it("refuses a missing root so a typo never looks like an empty catalog", () => {
    expect(errorOf(() => readContentDir(join(root, "nope")))).toMatch(/not found/);
  });

  it.each([
    ["Bad_Slug", base, {}, "Bad_Slug: slug"],
    ["p", { ...base, title: "  " }, {}, "p: title"],
    ["p", { ...base, category: "web" }, {}, "p: category"],
    ["p", { ...base, link: "https://gitlab.com/x" }, {}, "p: link"],
    ["p", { ...base, link2: "javascript://github.com/%0aalert(1)" }, {}, "p: link2"],
    ["p", { ...base, titel: "typo" }, {}, "p: titel"],
    ["p", { ...base, createdAt: "yesterday" }, {}, "p: createdAt"],
    ["p", { ...base, image: "missing.png" }, {}, "p: image"],
    ["p", { ...base, image: "../escape.png" }, {}, "p: image"],
    ["p", { ...base, image: "cover.svg" }, { "cover.svg": "<svg/>" }, "p: image"],
    ["p", { ...base, image: "cover.png" }, { "cover.png": "<svg/>" }, "p: image"],
    ["p", { ...base, video: "demo.mp4" }, { "demo.mp4": PNG }, "p: video"],
    ["p", { ...base, gallery: [{ file: "a.png", caption: "" }] }, { "a.png": PNG }, "p: gallery[0].caption"],
    ["p", { ...base, gallery: [{ file: "a.png", caption: "x".repeat(501) }] }, { "a.png": PNG }, "p: gallery[0].caption"],
    ["p", { ...base, gallery: [{ file: "nope.png", caption: "c" }] }, {}, "p: gallery[0].file"],
    ["p", { ...base, gallery: "a.png" }, {}, "p: gallery"],
    ["p", { ...base, gallery: [{ file: "a.png", caption: "c", alt: "x" }] }, { "a.png": PNG }, "p: gallery[0].alt"],
  ] as const)("rejects %s with an error naming %s", (slug, data, files, expected) => {
    project(slug, data, files as Record<string, Buffer | string>);
    expect(errorOf(() => readContentDir(root))).toContain(expected);
  });

  it("rejects an image over 2 MB and accepts a 20 MB video", () => {
    const bigPng = Buffer.alloc(2 * 1024 * 1024 + 1);
    PNG.copy(bigPng);
    const video = Buffer.alloc(20 * 1024 * 1024);
    MP4.copy(video);
    project("ok", { ...base, video: "v.mp4" }, { "v.mp4": video });
    expect(readContentDir(root)[0].video).toMatch(/^data:video\/mp4;base64,/);
    project("big", { ...base, image: "c.png" }, { "c.png": bigPng });
    expect(errorOf(() => readContentDir(root))).toContain("big: image");
  });

  it("rejects a video over 20 MB", () => {
    const video = Buffer.alloc(20 * 1024 * 1024 + 1);
    MP4.copy(video);
    project("p", { ...base, video: "v.mp4" }, { "v.mp4": video });
    expect(errorOf(() => readContentDir(root))).toContain("p: video");
  });

  it("treats null media as absent and accepts a BOM in project.json", () => {
    const dir = join(root, "bom");
    mkdirSync(dir);
    writeFileSync(join(dir, "project.json"), "﻿" + JSON.stringify({ ...base, image: null, video: null }));
    expect(readContentDir(root)[0]).toMatchObject({ image: null, video: null });
  });

  it("reports a media name that points at a folder like any other bad file", () => {
    project("p", { ...base, image: "x.png" });
    mkdirSync(join(root, "p", "x.png"));
    project("q", { ...base, category: "web" });
    const message = errorOf(() => readContentDir(root));
    expect(message).toContain("p: image");
    expect(message).toContain("q: category");
  });

  it("rejects broken JSON and reports every invalid folder at once", () => {
    mkdirSync(join(root, "broken"));
    writeFileSync(join(root, "broken", "project.json"), "{ nope");
    project("p", { ...base, category: "web" });
    const message = errorOf(() => readContentDir(root));
    expect(message).toContain("broken: project.json");
    expect(message).toContain("p: category");
  });
});
