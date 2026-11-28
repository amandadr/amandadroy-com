import Link from "next/link";
import type { ExperienceRecord } from "@/lib/types";

type ExperienceCardProps = {
  experience: ExperienceRecord;
  compact?: boolean;
};

export function ExperienceCard({ experience, compact = false }: ExperienceCardProps) {
  return (
    <article
      className={`mrc-experience-card${compact ? " mrc-experience-card--compact" : ""}${
        experience.featured ? " mrc-experience-card--featured" : ""
      }`}
    >
      <p className="mrc-experience-card__meta">
        {experience.period}
      </p>
      <h3 className="mrc-experience-card__title">
        <Link href={experience.href}>{experience.title}</Link>
      </h3>
      <p className="mrc-experience-card__role">{experience.role}</p>
      <p className="mrc-experience-card__summary">{experience.summary}</p>
      <p className="mrc-experience-card__cta">
        <Link href={experience.href}>{experience.ctaLabel} →</Link>
      </p>
    </article>
  );
}
