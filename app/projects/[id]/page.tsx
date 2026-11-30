import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import { collectSkills, getProject, listGallery, parseProjectId, splitParagraphs } from "../../../lib/projects";
import { orderedLinks } from "../../../lib/platform";
import { siteOpenGraph } from "../../../lib/site";
import PlatformLink from "../platform-link";
import GalleryCarousel from "../gallery-carousel";
import ProjectImage from "../project-image";
import SkillIcon from "../skill-icon";

export const dynamic = "force-dynamic";

// Metadata and page share one DB query per request.
const loadProject = cache(getProject);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const id = parseProjectId((await params).id);
  const project = id === null ? null : (await loadProject(id)).project;
  if (!project) return { title: "Projects" };
  const description = splitParagraphs(project.description)[0]?.slice(0, 200);
  return {
    title: project.title,
    description,
    openGraph: { ...siteOpenGraph, title: `${project.title} | Ibnu Qayyim`, description },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parseProjectId((await params).id);
  if (id === null) notFound();
  const [{ project, failed }, gallery] = await Promise.all([loadProject(id), listGallery(id)]);

  return (
    <main className="subpage projects-page">
      <Link className="back" href="/projects">
        Projects
      </Link>
      {failed ? (
        <p className="error" role="status">Could not load projects. Please try again later.</p>
      ) : !project ? (
        notFound()
      ) : (
        <article>
          <h1 className="title">{project.title}</h1>
          {project.technologies && (
            <p className="index-tech detail-tech">
              {collectSkills([project]).map((skill) => (
                <span key={skill} className="index-tech-item">
                  <SkillIcon skill={skill} />
                  {skill}
                </span>
              ))}
            </p>
          )}
          {project.hasVideo && (
            <video
              className="index-video"
              controls
              preload="metadata"
              src={`/projects/${project.id}/media/video`}
            />
          )}
          {project.hasImage && (
            <ProjectImage
              src={`/projects/${project.id}/media/image`}
              alt={`${project.title} project screenshot`}
            />
          )}
          {splitParagraphs(project.description).map((text, i) => (
            <p key={i} className="desc detail-desc">{text}</p>
          ))}
          <p className="detail-links">
            {orderedLinks([project.link, project.link2]).map((href) => (
              <PlatformLink key={href} href={href} />
            ))}
          </p>
          {(gallery.failed || gallery.images.length > 0) && (
            <section className="project-section" aria-labelledby="gallery">
              <h2 className="project-section-title" id="gallery">Gallery</h2>
              {gallery.failed && (
                <p className="error" role="status">Could not load the gallery. Please try again later.</p>
              )}
              {gallery.images.length > 0 && (
                <GalleryCarousel projectId={project.id} images={gallery.images} />
              )}
            </section>
          )}
        </article>
      )}
    </main>
  );
}
