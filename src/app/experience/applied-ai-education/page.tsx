import type { Metadata } from "next";
import Link from "next/link";
import { CaseRow } from "@/components/CaseRow";
import { EvidenceStrip } from "@/components/EvidenceStrip";
import { Hero } from "@/components/Hero";
import { Prose } from "@/components/Prose";
import { SectionHeader } from "@/components/SectionHeader";
import { getExperience } from "@/data/experiences";
import { getMetrics } from "@/data/metrics";
import { getProject } from "@/data/projects";

export const metadata: Metadata = {
  title: "Applied AI education",
  description:
    "Curriculum co-development and AI training with Digital Nova Scotia, StFX, CBU and Valley REN—completion metrics, tourism workshops and responsible tooling practice.",
  alternates: { canonical: "/experience/applied-ai-education/" },
};

export default function AppliedAiEducationPage() {
  const experience = getExperience("applied-ai-education");
  if (!experience) return null;
  const metrics = getMetrics(experience.featuredMetricIds ?? []);

  return (
    <>
      <Hero
        eyebrow="Experience · Education & facilitation"
        headline="Making emerging technology useful and understandable"
        subtext={`${experience.period}. Curriculum co-development and facilitation with DNS, StFX, CBU World Tourism Institute and Valley REN—not continuous employment across every partner.`}
        primaryHref="#programs"
        primaryText="Explore training projects"
      />

      <section className="mrc-section section-light gh-outer" aria-label="Outcomes">
        <div className="gh-inner">
          <EvidenceStrip metrics={metrics} />
        </div>
      </section>

      <section
        id="programs"
        className="mrc-section section-light gh-outer"
        aria-labelledby="programs-heading"
      >
        <div className="gh-inner mrc-stack mrc-stack--l">
          <SectionHeader
            heading="Programs"
            headingId="programs-heading"
            intro="Accredited microcredential work and hands-on tourism training."
            spacing="tight"
          />
          <div className="mrc-case-list">
            {experience.groups[0]?.projectSlugs.map((slug) => {
              const project = getProject(slug);
              if (!project) return null;
              return <CaseRow key={slug} project={project} />;
            })}
          </div>
        </div>
      </section>

      <section
        className="mrc-section section-surface gh-outer"
        aria-labelledby="approach"
      >
        <div className="gh-inner mrc-prose mrc-stack mrc-stack--l">
          <SectionHeader
            heading="Teaching approach"
            headingId="approach"
            spacing="tight"
          />
          <Prose
            text={
              "CLEAN prompting (Context, Language, Example, Action, Nurture), source-based research, factual verification, tool evaluation and practical exercises. Fluent model answers are not evidence—the same lesson as LLM evaluation practice.\n\nRelated: human-reviewed financial editorial automation at MacMillan Search."
            }
          />
          <div className="mrc-link-row">
            <Link href="/work/llm-evaluation-practice/">Explore AI evaluation</Link>
            <Link href="/work/editorial-workflow-automation/">
              Explore editorial automation
            </Link>
            <Link href="/experience/">All experiences</Link>
            <Link href="/about/#contact">Contact</Link>
          </div>
        </div>
      </section>
    </>
  );
}
