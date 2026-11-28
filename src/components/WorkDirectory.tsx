"use client";

import { useMemo, useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CaseRow } from "@/components/CaseRow";
import { EXPERIENCE_LABELS } from "@/data/experiences";
import { FOCUS_LABELS } from "@/data/project-context";
import type { ExperienceId, FocusId, Project } from "@/lib/types";

const FOCUS_FILTERS: { id: FocusId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  ...Object.entries(FOCUS_LABELS).map(([id, label]) => ({
    id: id as FocusId,
    label,
  })),
];

const EXPERIENCE_FILTERS: { id: ExperienceId | "all"; label: string }[] = [
  { id: "all", label: "All experiences" },
  { id: "macmillan-search", label: EXPERIENCE_LABELS["macmillan-search"] },
  {
    id: "manny-roy-consulting",
    label: EXPERIENCE_LABELS["manny-roy-consulting"],
  },
  {
    id: "organized-chaos-arts",
    label: EXPERIENCE_LABELS["organized-chaos-arts"],
  },
  {
    id: "applied-ai-education",
    label: EXPERIENCE_LABELS["applied-ai-education"],
  },
  {
    id: "data-annotation-tech",
    label: EXPERIENCE_LABELS["data-annotation-tech"],
  },
  { id: "independent", label: EXPERIENCE_LABELS.independent },
];

type WorkDirectoryProps = {
  projects: Project[];
};

export function WorkDirectory({ projects }: WorkDirectoryProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const focusParam = searchParams.get("focus");
  const experienceParam = searchParams.get("experience");

  const [focus, setFocus] = useState<FocusId | "all">(
    (focusParam as FocusId) || "all",
  );
  const [experience, setExperience] = useState<ExperienceId | "all">(
    (experienceParam as ExperienceId) || "all",
  );

  useEffect(() => {
    setFocus((focusParam as FocusId) || "all");
    setExperience((experienceParam as ExperienceId) || "all");
  }, [focusParam, experienceParam]);

  const updateUrl = useCallback(
    (nextFocus: FocusId | "all", nextExperience: ExperienceId | "all") => {
      const params = new URLSearchParams();
      if (nextFocus !== "all") params.set("focus", nextFocus);
      if (nextExperience !== "all") params.set("experience", nextExperience);
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router],
  );

  const visible = useMemo(() => {
    return projects.filter((project) => {
      if (focus !== "all" && !project.focus?.includes(focus)) return false;
      if (experience !== "all" && project.experienceId !== experience) {
        return false;
      }
      return true;
    });
  }, [projects, focus, experience]);

  const clearFilters = () => {
    setFocus("all");
    setExperience("all");
    updateUrl("all", "all");
  };

  const hasFilters = focus !== "all" || experience !== "all";

  return (
    <div className="mrc-stack mrc-stack--l">
      <div className="mrc-work-filter-panel">
        <nav className="mrc-work-filters" aria-label="Filter by focus">
          <p className="mrc-work-filters__legend">Focus</p>
          <ul>
            {FOCUS_FILTERS.map((filter) => {
              const isActive = focus === filter.id;
              return (
                <li key={filter.id}>
                  <button
                    type="button"
                    className={isActive ? "is-active" : undefined}
                    aria-pressed={isActive}
                    onClick={() => {
                      setFocus(filter.id);
                      updateUrl(filter.id, experience);
                    }}
                  >
                    {filter.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <nav className="mrc-work-filters" aria-label="Filter by experience">
          <p className="mrc-work-filters__legend">Experience</p>
          <ul>
            {EXPERIENCE_FILTERS.map((filter) => {
              const isActive = experience === filter.id;
              return (
                <li key={filter.id}>
                  <button
                    type="button"
                    className={isActive ? "is-active" : undefined}
                    aria-pressed={isActive}
                    onClick={() => {
                      setExperience(filter.id);
                      updateUrl(focus, filter.id);
                    }}
                  >
                    {filter.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <p className="mrc-work-filters__count" aria-live="polite">
          {visible.length} project{visible.length === 1 ? "" : "s"}
          {hasFilters ? (
            <>
              {" · "}
              <button
                type="button"
                className="mrc-work-filters__clear"
                onClick={clearFilters}
              >
                Clear filters
              </button>
            </>
          ) : null}
        </p>
      </div>

      {visible.length ? (
        <div className="mrc-case-list">
          {visible.map((project) => (
            <CaseRow key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="mrc-work-empty">
          No matching work. Try a different focus or{" "}
          <button type="button" className="mrc-work-filters__clear" onClick={clearFilters}>
            clear your filters
          </button>
          .
        </p>
      )}
    </div>
  );
}
