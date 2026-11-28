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
import { SOCIAL } from "@/data/site";

export const metadata: Metadata = {
  title: "Manny Roy Consulting",
  description:
    "Consulting experience—end-to-end ownership across search, engineering and digital strategy, from Good Robot Brewing to multi-brand advisory and publishing architecture.",
  alternates: { canonical: "/experience/manny-roy-consulting/" },
};

export default function MrcExperiencePage() {
  const experience = getExperience("manny-roy-consulting");
  if (!experience) return null;
  const metrics = getMetrics(experience.featuredMetricIds ?? []);

  return (
    <>
      <Hero
        eyebrow="Experience · Consulting"
        headline="From discovery to sustainable implementation"
        subtext={`${experience.period}. Founder & Technical Consultant—combining search, engineering and digital strategy without turning this portfolio into a sales site.`}
        primaryHref="#engagements"
        primaryText="Explore client work"
        secondaryHref={SOCIAL.mrc}
        secondaryText="Consulting inquiries → mannyroy.com"
      />

      <section className="mrc-section section-light gh-outer" aria-label="Impact">
        <div className="gh-inner">
          <EvidenceStrip metrics={metrics} />
          <p className="mrc-profile-cv-note">
            Scope figures refer to Good Robot launch and ongoing three-brand
            advisory—not aggregated client growth.
          </p>
        </div>
      </section>

      <section
        className="mrc-section section-surface gh-outer"
        aria-labelledby="ownership"
      >
        <div className="gh-inner mrc-prose">
          <SectionHeader heading="Ownership" headingId="ownership" spacing="tight" />
          <Prose
            text={
              "Discovery, business objectives, requirements, scoping, options and trade-offs, stakeholder approval, implementation, testing and handoff. Some engagements involve agency or design partners—Good Robot was delivered with Differo while I remained technical lead.\n\nThe useful question is rarely “what stack is fashionable?” It is what the client can operate after launch."
            }
          />
          <p className="mrc-link-row">
            <Link href="/work/good-robot-brewing/">View Good Robot case study</Link>
          </p>
        </div>
      </section>

      <section
        id="engagements"
        className="mrc-section section-light gh-outer"
        aria-labelledby="engagements-heading"
      >
        <div className="gh-inner mrc-stack mrc-stack--xl">
          <SectionHeader
            heading="Client work"
            headingId="engagements-heading"
            spacing="tight"
          />
          {experience.groups.map((group) => (
            <div key={group.title} className="mrc-stack mrc-stack--m">
              <h3 className="mrc-group-heading">{group.title}</h3>
              <div className="mrc-case-list">
                {group.projectSlugs.map((slug) => {
                  const project = getProject(slug);
                  if (!project) return null;
                  return <CaseRow key={slug} project={project} />;
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mrc-section section-surface gh-outer" aria-labelledby="reflection">
        <div className="gh-inner mrc-prose mrc-stack mrc-stack--l">
          <SectionHeader heading="Reflection" headingId="reflection" spacing="tight" />
          <Prose
            text={
              "Consulting rewards ownership, listening and knowing when a simpler system is the better choice. Organized Chaos Arts is a related co-founder experience—not a consulting client—with comparable platform skills."
            }
          />
          <div className="mrc-link-row">
            <Link href="/experience/">All experiences</Link>
            <Link href="/work/">Browse work</Link>
            <Link href="/about/#contact">Contact</Link>
          </div>
        </div>
      </section>
    </>
  );
}
