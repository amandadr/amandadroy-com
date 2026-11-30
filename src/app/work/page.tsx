import type { Metadata } from "next";
import { Suspense } from "react";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { WorkDirectory } from "@/components/WorkDirectory";
import { getLabProjects, getProfessionalWorkProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Cross-context directory of professional engagements and artifacts by Manny Roy—filter by focus or experience.",
  alternates: { canonical: "/work/" },
};

export default function WorkIndexPage() {
  const directory = getProfessionalWorkProjects().map((project) => ({
    ...project,
    overview: undefined,
    caseStudy: undefined,
    sections: undefined,
    blocks: undefined,
    decisionNote: undefined,
  }));

  return (
    <>
      <Hero
        eyebrow="Work"
        headline="Work"
        subtext="Start with Good Robot Brewing and B2B SaaS organic growth—the highlight cases for leads. Everything else is experience-owned and filterable by focus. Archive and lab experiments stay on Lab by default."
      />

      <section
        className="mrc-section section-light gh-outer"
        aria-labelledby="work-directory"
      >
        <div className="gh-inner mrc-stack mrc-stack--l">
          <SectionHeader
            heading="Directory"
            headingId="work-directory"
            intro={`${directory.length} professional projects. Filter by focus or experience; shareable URL state.`}
            spacing="tight"
          />
          <Suspense fallback={<p>Loading directory…</p>}>
            <WorkDirectory projects={directory} />
          </Suspense>
        </div>
      </section>

      <section className="mrc-section section-surface gh-outer" aria-labelledby="lab-note">
        <div className="gh-inner">
          <SectionHeader
            heading="Lab"
            headingId="lab-note"
            intro={`${getLabProjects().length} experiments and prototypes—kept separate from professional delivery.`}
            layout="split"
            linkHref="/lab/"
            linkText="Explore the Lab"
          />
        </div>
      </section>
    </>
  );
}
