import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, extname, join } from "node:path";
import { projectSource, platformKey } from "./platform";
import {
  hasAllowedImageMagic,
  hasAllowedVideoMagic,
  isValidProjectCategory,
  MAX_CAPTION,
  MAX_IMAGE_BYTES,
} from "./validate";

// Import runs on the owner's machine, not through Vercel's 4.5 MB request cap.
export const MAX_IMPORT_VIDEO_BYTES = 20 * 1024 * 1024;

export type ContentProject = {
  slug: string;
  title: string;
  description: string | null;
  technologies: string | null;
  link: string | null;
  link2: string | null;
  source: string;
  category: string;
  createdAt: Date | null;
  image: string | null;
  video: string | null;
  gallery: { caption: string; image: string }[];
};

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const FIELDS = new Set(["title", "technologies", "link", "link2", "category", "createdAt", "image", "video", "gallery"]);
const MEDIA = {
  image: {
    types: { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif" },
    max: MAX_IMAGE_BYTES,
    magic: hasAllowedImageMagic,
  },
  video: {
    types: { ".mp4": "video/mp4", ".webm": "video/webm" },
    max: MAX_IMPORT_VIDEO_BYTES,
    magic: hasAllowedVideoMagic,
  },
} as const;

class FieldError extends Error {
  constructor(readonly field: string, message: string) {
    super(message);
  }
}

function optionalString(data: Record<string, unknown>, field: string): string | null {
  const value = data[field];
  if (value === undefined || value === null) return null;
  if (typeof value !== "string") throw new FieldError(field, "must be a string");
  return value.trim() || null;
}

function readLink(data: Record<string, unknown>, field: string): string | null {
  const link = optionalString(data, field);
  if (link && !platformKey(link)) throw new FieldError(field, "must be an http(s) GitHub or Kaggle URL");
  return link;
}

function readMedia(dir: string, file: unknown, kind: keyof typeof MEDIA, field: string): string {
  if (typeof file !== "string" || basename(file) !== file || !existsSync(join(dir, file)) || !statSync(join(dir, file)).isFile()) {
    throw new FieldError(field, `file ${JSON.stringify(file)} not found in the folder`);
  }
  const { types, max, magic } = MEDIA[kind];
  const type = (types as Record<string, string>)[extname(file).toLowerCase()];
  if (!type) throw new FieldError(field, `unsupported extension, use ${Object.keys(types).join(" ")}`);
  const bytes = readFileSync(join(dir, file));
  if (bytes.length > max) throw new FieldError(field, `${file} is over ${max / 1024 / 1024} MB`);
  if (!magic(new Uint8Array(bytes), type)) throw new FieldError(field, `${file} content is not ${type}`);
  return `data:${type};base64,${bytes.toString("base64")}`;
}

function readProject(dir: string, slug: string): ContentProject {
  if (!SLUG.test(slug)) throw new FieldError("slug", "folder name must be lowercase letters, digits and single dashes");
  let data: Record<string, unknown>;
  try {
    // Strip a BOM: Windows editors and PowerShell often write one.
    data = JSON.parse(readFileSync(join(dir, "project.json"), "utf8").replace(/^﻿/, ""));
  } catch (e) {
    throw new FieldError("project.json", `missing or invalid JSON (${(e as Error).message})`);
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new FieldError("project.json", "must be a JSON object");
  }
  for (const key of Object.keys(data)) {
    if (!FIELDS.has(key)) throw new FieldError(key, "unknown field");
  }

  const title = optionalString(data, "title");
  if (!title) throw new FieldError("title", "is required");
  const category = data.category;
  if (typeof category !== "string" || !isValidProjectCategory(category)) {
    throw new FieldError("category", 'must be "ai" or "software"');
  }
  const link = readLink(data, "link");
  const link2 = readLink(data, "link2");

  let createdAt: Date | null = null;
  if (data.createdAt !== undefined) {
    createdAt = typeof data.createdAt === "string" ? new Date(data.createdAt) : new Date(NaN);
    if (Number.isNaN(createdAt.getTime())) throw new FieldError("createdAt", "must be an ISO date string");
  }

  const gallery = data.gallery ?? [];
  if (!Array.isArray(gallery)) throw new FieldError("gallery", "must be an array of { file, caption }");

  const descriptionFile = join(dir, "description.md");
  const description = existsSync(descriptionFile)
    ? readFileSync(descriptionFile, "utf8").replace(/\r\n/g, "\n").trim() || null
    : null;

  return {
    slug,
    title,
    description,
    technologies: optionalString(data, "technologies"),
    link,
    link2,
    source: projectSource(link ?? "", link2 ?? ""),
    category,
    createdAt,
    image: data.image == null ? null : readMedia(dir, data.image, "image", "image"),
    video: data.video == null ? null : readMedia(dir, data.video, "video", "video"),
    gallery: gallery.map((item: unknown, i: number) => {
      const entry = (item ?? {}) as Record<string, unknown>;
      for (const key of Object.keys(entry)) {
        if (key !== "file" && key !== "caption") throw new FieldError(`gallery[${i}].${key}`, "unknown field");
      }
      const caption = typeof entry.caption === "string" ? entry.caption.trim() : "";
      if (!caption || caption.length > MAX_CAPTION) {
        throw new FieldError(`gallery[${i}].caption`, `is required, at most ${MAX_CAPTION} characters`);
      }
      return { caption, image: readMedia(dir, entry.file, "image", `gallery[${i}].file`) };
    }),
  };
}

// Reads content/projects/<slug>/ folders. Throws one error listing every invalid folder.
export function readContentDir(root: string): ContentProject[] {
  if (!existsSync(root)) throw new Error(`Content folder ${root} not found`);
  const projects: ContentProject[] = [];
  const errors: string[] = [];
  for (const slug of readdirSync(root).sort()) {
    const dir = join(root, slug);
    if (!statSync(dir).isDirectory()) continue;
    try {
      projects.push(readProject(dir, slug));
    } catch (e) {
      if (!(e instanceof FieldError)) throw e;
      errors.push(`${slug}: ${e.field}: ${e.message}`);
    }
  }
  if (errors.length) throw new Error(`Invalid content:\n${errors.join("\n")}`);
  return projects;
}
