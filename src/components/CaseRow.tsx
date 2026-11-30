import Link from "next/link";
import { HighlightText } from "@/components/HighlightText";
import { EXPERIENCE_LABELS, getExperience } from "@/data/experiences";
import { FOCUS_LABELS } from "@/data/project-context";
import type { Project } from "@/lib/types";

type CaseRowProps = {
  project: Project;
};

export function CaseRow({ project }: CaseRowProps) {
  const presentation =
    project.presentation ?? (project.featured ? "standard" : "compact");
  const isFlagship = presentation === "flagship";
  const displayTitle = project.headline ?? project.title;
  const experience =
    project.experienceId && project.experienceId !== "lab"
      ? getExperience(project.experienceId)
      : undefined;
  const experienceLabel = project.experienceId
    ? EXPERIENCE_LABELS[project.experienceId]
    : null;
  const strongest =
    project.outcomes?.[0] ??
    (project.deliveryStatus === "recommendation"
      ? "Recommendation delivered"
      : project.status);

  return (
    <article
      className={`mrc-case-row mrc-case-row--${presentation}`}
      data-presentation={presentation}
    >
      <div className="mrc-case-row__body">
        <p className="mrc-case-row__tag">
          {experience?.href && experienceLabel ? (
            <>
              <Link href={experience.href}>{experienceLabel}</Link>
              {" · "}
            </>
          ) : experienceLabel ? (
            <>
              {experienceLabel}
              {" · "}
            </>
          ) : null}
          {project.year}
          <span className="mrc-case-row__status"> · {project.status}</span>
        </p>
        <h3 className="mrc-case-row__title">
          <Link href={`/work/${project.slug}/`}>{displayTitle}</Link>
        </h3>
        {project.headline && project.headline !== project.title ? (
          <p className="mrc-case-row__product">{project.title}</p>
        ) : null}
        <p className="mrc-case-row__excerpt">{project.summary}</p>
        {strongest ? (
          <p className="mrc-case-row__outcome">
            <HighlightText text={strongest} />
          </p>
        ) : null}
        {project.focus?.length ? (
          <ul className="mrc-case-row__focus" aria-label="Focus areas">
            {project.focus.slice(0, 4).map((id) => (
              <li key={id}>{FOCUS_LABELS[id]}</li>
            ))}
          </ul>
        ) : null}
        {isFlagship ? (
          <p className="mrc-case-row__cta">
            <Link href={`/work/${project.slug}/`}>Read case study</Link>
          </p>
        ) : null}
      </div>
    </article>
  );
}
