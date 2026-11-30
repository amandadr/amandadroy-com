import type { Metadata } from "next";
import Link from "next/link";
import { CaseRow } from "@/components/CaseRow";
import { EvidenceStrip } from "@/components/EvidenceStrip";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { getExperience } from "@/data/experiences";
import { getMetrics } from "@/data/metrics";
import { getProject } from "@/data/projects";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = {
  title: "MacMillan Search",
  description:
    "Agency technical SEO experience at MacMillan Search—promotion from Automation Engineer to SEO Specialist, client engagements, audits and reusable reporting.",
  alternates: { canonical: "/experience/macmillan-search/" },
};

export default function MacMillanExperiencePage() {
  const experience = getExperience("macmillan-search");
  if (!experience) return null;

  const metrics = getMetrics(experience.featuredMetricIds ?? []);

  return (
    <>
      <Hero
        eyebrow="Experience · Employment"
        headline="From automation engineering to technical SEO"
        subtext={`${experience.period}. Agency delivery across concurrent SaaS, marketplace, AI and enterprise accounts—investigating problems, prioritizing fixes and keeping measurement honest.`}
        primaryHref="#engagements"
        primaryText="Explore client engagements"
        secondaryHref="#tools"
        secondaryText="Explore agency tools"
      />

      <section className="mrc-section section-light gh-outer" aria-label="Impact">
        <div className="gh-inner">
          <EvidenceStrip metrics={metrics} />
        </div>
      </section>

      {experience.progression?.length ? (
        <section
          className="mrc-section section-light gh-outer"
          aria-labelledby="role-evolution"
        >
          <div className="gh-inner mrc-stack mrc-stack--l">
            <SectionHeader
              heading="Role evolution"
              headingId="role-evolution"
              intro="The promotion increased technical ownership; the tooling work never stopped mattering."
              spacing="tight"
            />
            <div className="mrc-grid mrc-grid--auto mrc-grid--gap-m">
              {experience.progression.map((step) => (
                <article key={step.title} className="mrc-capability">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section
        className="mrc-section section-surface gh-outer"
        aria-labelledby="delivery"
      >
        <div className="gh-inner mrc-prose">
          <SectionHeader
            heading="How agency work was delivered"
            headingId="delivery"
            spacing="tight"
          />
          <Prose
            text={
              "Investigate → prioritize → communicate → implement or coordinate → validate → reassess.\n\nDependencies, developer handoffs and effort tradeoffs shaped what shipped. Paid-versus-organic attribution work was a contribution to tracking conversations—not ownership of a full revenue model. The durable method is documented in Technical audit methodology."
            }
          />
          <p className="mrc-link-row">
            <Link href="/work/technical-audit-methodology/">
              View audit methodology
            </Link>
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
            heading="Client engagements"
            headingId="engagements-heading"
            intro="B2B SaaS client is named. Other accounts stay anonymized. Each card links to the full case study."
            spacing="tight"
          />
          {experience.groups
            .filter((group) => group.title !== "Agency practice and tooling")
            .map((group) => (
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

      <section
        id="tools"
        className="mrc-section section-surface gh-outer"
        aria-labelledby="tools-heading"
      >
        <div className="gh-inner mrc-stack mrc-stack--l">
          <SectionHeader
            heading="Agency practice and tooling"
            headingId="tools-heading"
            intro="Reusable reporting, audit method and editorial automation that supported delivery."
            spacing="tight"
          />
          <div className="mrc-case-list">
            {(
              experience.groups.find(
                (group) => group.title === "Agency practice and tooling",
              )?.projectSlugs ?? []
            ).map((slug) => {
              const project = getProject(slug);
              if (!project) return null;
              return <CaseRow key={slug} project={project} />;
            })}
          </div>
        </div>
      </section>

      <section className="mrc-section section-light gh-outer" aria-labelledby="reflection">
        <div className="gh-inner mrc-prose mrc-stack mrc-stack--l">
          <SectionHeader heading="Reflection" headingId="reflection" spacing="tight" />
          <Prose
            text={
              "Agency work trained a useful habit: prioritize by impact and dependencies, distinguish a finding from a shipped change, and make measurement useful enough that the next sprint is not guesswork.\n\nContent architecture, Webflow delivery, consolidation strategy and The B2B SEO channel were part of the same tenure—summarized on the legacy practice overview until they earn their own evidence depth."
            }
          />
          <div className="mrc-link-row">
            <Link href="/experience/manny-roy-consulting/">
              Explore consulting experience
            </Link>
            <Link href="/experience/">All experiences</Link>
            <Link href="/about/#contact">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
