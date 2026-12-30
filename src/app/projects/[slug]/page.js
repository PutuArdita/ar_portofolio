import { notFound } from "next/navigation";
import { projects } from "@/app/data/projects";
import ProjectDetailClient from "@/app/components/ProjectDetailClient";

export default async function ProjectDetail({ params }) {
  const { slug } = await params;

  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
