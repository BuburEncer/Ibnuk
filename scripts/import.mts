// Makes the projects and project_images tables match content/projects/<slug>/.
// Dry run by default; pass --apply to write. Usage: npm run import [-- --apply]
import { existsSync } from "node:fs";
import { readContentDir, type ContentProject } from "../lib/content";
import { galleryHash, planImport, type DbProject, type ImportPlan } from "../lib/import-plan";

const CONTENT_DIR = "content/projects";

if (!process.env.DATABASE_URL && existsSync(".env")) process.loadEnvFile(".env");
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}
// lib/db reads DATABASE_URL when it loads, so import it after the env is in place.
const { db } = await import("../lib/db");
const { projectImages, projects } = await import("../db/schema");
const { asc, eq, inArray, sql } = await import("drizzle-orm");

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

async function loadSnapshot(): Promise<DbProject[]> {
  const rows = await db
    .select({
      id: projects.id,
      slug: projects.slug,
      title: projects.title,
      description: projects.description,
      technologies: projects.technologies,
      link: projects.link,
      link2: projects.link2,
      source: projects.source,
      category: projects.category,
      createdAt: projects.createdAt,
      imageHash: sql<string | null>`md5(${projects.image})`,
      videoHash: sql<string | null>`md5(${projects.video})`,
    })
    .from(projects);
  const images = await db
    .select({
      projectId: projectImages.projectId,
      caption: projectImages.caption,
      imageHash: sql<string>`md5(${projectImages.image})`,
    })
    .from(projectImages)
    .orderBy(asc(projectImages.id));
  return rows.map((row) => ({
    ...row,
    galleryHash: galleryHash(images.filter((img) => img.projectId === row.id)),
  }));
}

function columns(project: ContentProject) {
  return {
    slug: project.slug,
    title: project.title,
    description: project.description,
    technologies: project.technologies,
    link: project.link,
    link2: project.link2,
    source: project.source,
    category: project.category,
    image: project.image,
    video: project.video,
    ...(project.createdAt ? { createdAt: project.createdAt } : {}),
  };
}

// One insert per image so serial ids, and with them the gallery order, follow the file order.
async function writeGallery(tx: Tx, projectId: number, project: ContentProject) {
  await tx.delete(projectImages).where(eq(projectImages.projectId, projectId));
  for (const item of project.gallery) {
    await tx.insert(projectImages).values({ projectId, caption: item.caption, image: item.image });
  }
}

async function apply(plan: ImportPlan) {
  await db.transaction(async (tx) => {
    if (plan.remove.length) {
      await tx.delete(projects).where(inArray(projects.id, plan.remove.map((r) => r.id)));
    }
    for (const { id, project, changes } of plan.update) {
      await tx.update(projects).set(columns(project)).where(eq(projects.id, id));
      if (changes.includes("gallery")) await writeGallery(tx, id, project);
    }
    // now() is fixed for the whole transaction, so new projects without createdAt get distinct, increasing stamps
    // to keep their /projects order (sorted by created_at) equal to the folder order.
    const start = Date.now();
    for (const [i, project] of plan.add.entries()) {
      const values = { createdAt: new Date(start + i), ...columns(project) };
      const [{ id }] = await tx.insert(projects).values(values).returning({ id: projects.id });
      await writeGallery(tx, id, project);
    }
  });
}

function printPlan(plan: ImportPlan, total: number) {
  console.log(`${total} project folder(s) in ${CONTENT_DIR}.`);
  for (const p of plan.add) console.log(`+ add     ${p.slug}`);
  for (const u of plan.update) console.log(`~ update  ${u.project.slug} (#${u.id}): ${u.changes.join(", ")}`);
  for (const r of plan.remove) console.log(`- remove  ${r.slug} (#${r.id}) and its gallery`);
  console.log(`= unchanged: ${plan.unchanged.length}`);
  if (plan.unmanaged) console.log(`Left alone: ${plan.unmanaged} row(s) without a slug.`);
}

try {
  let content: ContentProject[];
  try {
    content = readContentDir(CONTENT_DIR);
  } catch (e) {
    console.error((e as Error).message);
    process.exitCode = 1;
    throw e;
  }
  const plan = planImport(content, await loadSnapshot());
  printPlan(plan, content.length);
  const changes = plan.add.length + plan.update.length + plan.remove.length;
  if (!changes) console.log("Nothing to do.");
  else if (!process.argv.includes("--apply")) console.log("Dry run. Run `npm run import -- --apply` to write these changes.");
  else {
    await apply(plan);
    console.log(`Applied ${changes} change(s).`);
  }
} catch (e) {
  if (!process.exitCode) {
    console.error("Import failed, nothing was written:", (e as Error).message);
    process.exitCode = 1;
  }
} finally {
  await db.$client.end();
}
