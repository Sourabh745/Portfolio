import { client } from "@/lib/sanity";
import { PROJECT_BY_SLUG_QUERY, ALL_PROJECTS_QUERY } from "@/lib/queries";
import ProjectDetailClient from "./ProjectDetailClient";

export const revalidate = 60;

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;

  const project = await client.fetch(PROJECT_BY_SLUG_QUERY, {
    slug: id,
  });

  const allProjects = await client.fetch(ALL_PROJECTS_QUERY);

  return (
    <ProjectDetailClient project={project} allProjects={allProjects} />
  );
}