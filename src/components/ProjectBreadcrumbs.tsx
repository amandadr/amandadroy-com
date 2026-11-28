import Link from "next/link";
import { EXPERIENCE_LABELS, getExperience } from "@/data/experiences";
import { getProject } from "@/data/projects";
import type { Project } from "@/lib/types";

type ProjectBreadcrumbsProps = {
  project: Project;
};

export function ProjectBreadcrumbs({ project }: ProjectBreadcrumbsProps) {
  const experience =
    project.experienceId && project.experienceId !== "lab"
      ? getExperience(project.experienceId)
      : undefined;
  const parent = project.parentEngagementSlug
    ? getProject(project.parentEngagementSlug)
    : undefined;

  return (
    <nav className="mrc-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/experience/">Experience</Link>
        </li>
        {experience ? (
          <li>
            <Link href={experience.href}>{experience.title}</Link>
          </li>
        ) : project.experienceId === "lab" ? (
          <li>
            <Link href="/lab/">Lab</Link>
          </li>
        ) : null}
        {parent ? (
          <li>
            <Link href={`/work/${parent.slug}/`}>{parent.title}</Link>
          </li>
        ) : null}
        <li aria-current="page">{project.title}</li>
      </ol>
    </nav>
  );
}

export function experienceLabelFor(project: Project): string | null {
  if (!project.experienceId) return null;
  return EXPERIENCE_LABELS[project.experienceId];
}
