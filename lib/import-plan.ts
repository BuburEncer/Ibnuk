import { createHash } from "node:crypto";
import type { ContentProject } from "./content";

// Media columns are compared by hash so the DB snapshot never loads the base64 payloads.
// Matches Postgres md5(text), which the import script selects for the stored values.
export const md5 = (text: string) => createHash("md5").update(text).digest("hex");

export const galleryHash = (items: { caption: string; imageHash: string }[]) =>
  md5(JSON.stringify(items.map((item) => [item.caption, item.imageHash])));

export type DbProject = {
  id: number;
  slug: string | null;
  title: string;
  description: string | null;
  technologies: string | null;
  link: string | null;
  link2: string | null;
  source: string | null;
  category: string | null;
  createdAt: Date;
  imageHash: string | null;
  videoHash: string | null;
  galleryHash: string;
};

export type ImportPlan = {
  add: ContentProject[];
  update: { id: number; project: ContentProject; changes: string[] }[];
  remove: { id: number; slug: string }[];
  unchanged: string[];
  // Rows without a slug predate the import; they are left alone.
  unmanaged: number;
};

const TEXT_FIELDS = ["title", "description", "technologies", "link", "link2", "source", "category"] as const;

function changedFields(project: ContentProject, row: DbProject): string[] {
  const changes: string[] = TEXT_FIELDS.filter((field) => project[field] !== row[field]);
  if (project.createdAt && project.createdAt.getTime() !== row.createdAt.getTime()) changes.push("createdAt");
  if ((project.image && md5(project.image)) !== row.imageHash) changes.push("image");
  if ((project.video && md5(project.video)) !== row.videoHash) changes.push("video");
  const gallery = galleryHash(project.gallery.map((g) => ({ caption: g.caption, imageHash: md5(g.image) })));
  if (gallery !== row.galleryHash) changes.push("gallery");
  return changes;
}

export function planImport(content: ContentProject[], rows: DbProject[]): ImportPlan {
  const bySlug = new Map(rows.filter((r) => r.slug !== null).map((r) => [r.slug, r]));
  const plan: ImportPlan = {
    add: [],
    update: [],
    remove: [],
    unchanged: [],
    unmanaged: rows.length - bySlug.size,
  };
  for (const project of content) {
    const row = bySlug.get(project.slug);
    bySlug.delete(project.slug);
    if (!row) {
      plan.add.push(project);
      continue;
    }
    const changes = changedFields(project, row);
    if (changes.length) plan.update.push({ id: row.id, project, changes });
    else plan.unchanged.push(project.slug);
  }
  for (const row of bySlug.values()) plan.remove.push({ id: row.id, slug: row.slug as string });
  return plan;
}
