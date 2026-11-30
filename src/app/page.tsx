import Link from "next/link";
import { CaseRow } from "@/components/CaseRow";
import { ExperienceCard } from "@/components/ExperienceCard";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeader } from "@/components/SectionHeader";
import { experiences } from "@/data/experiences";
import { HOME_METRICS } from "@/data/metrics";
import { getHomeSelectedWork } from "@/data/projects";
import {
  PERSON_ID,
  SITE_NAME,
  SITE_URL,
  SOCIAL,
} from "@/data/site";

export default function HomePage() {
  const selected = getHomeSelectedWork();
  const featuredExperiences = experiences.filter((item) => item.featured);
  const compactExperiences = experiences.filter((item) => !item.featured);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: SITE_NAME,
          url: SITE_URL,
          mainEntity: {
            "@type": "Person",
            "@id": PERSON_ID,
            name: SITE_NAME,
            url: SITE_URL,
          },
        }}
      />

      <Hero
        eyebrow="Technical SEO · Web engineering · Search intelligence"
        headline="Building systems that are easier to find, use and maintain."
        subtext="I diagnose search and technology problems, implement practical improvements and build reusable workflows. Based in Prince Edward Island, Canada · remote opportunities · 3+ years combined agency and consulting experience."
        primaryHref="/experience/"
        primaryText="Explore my experience"
        secondaryHref="/work/"
        secondaryText="Browse selected work"
      />

      <section className="section-light gh-outer" aria-label="Selected impact">
        <div className="gh-inner">
          <div className="mrc-metrics">
            {HOME_METRICS.map((metric) => (
              <div key={metric.label} className="mrc-metric">
                {metric.href ? (
                  <Link href={metric.href} className="mrc-metric__link">
                    <p className="mrc-metric__value">{metric.value}</p>
                    <p className="mrc-metric__label">{metric.label}</p>
                  </Link>
                ) : (
                  <>
                    <p className="mrc-metric__value">{metric.value}</p>
                    <p className="mrc-metric__label">{metric.label}</p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="mrc-section section-light gh-outer"
        aria-labelledby="home-experience"
      >
        <div className="gh-inner mrc-stack mrc-stack--l">
          <SectionHeader
            heading="Professional experience"
            headingId="home-experience"
            intro="Contexts first—then the engagements inside them."
            layout="split"
            linkHref="/experience/"
            linkText="All experiences"
            spacing="tight"
          />
          <div className="mrc-experience-grid mrc-experience-grid--featured">
            {featuredExperiences.map((experience) => (
              <ExperienceCard key={experience.id} experience={experience} />
            ))}
          </div>
          <div className="mrc-experience-grid">
            {compactExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="mrc-section section-surface gh-outer"
        aria-labelledby="home-selected-work"
      >
        <div className="gh-inner">
          <SectionHeader
            heading="Selected work"
            headingId="home-selected-work"
            intro="Start with Good Robot Brewing and B2B SaaS organic growth—the two cases I send leads to first."
            layout="split"
            linkHref="/work/"
            linkText="Browse all work"
            spacing="tight"
          />
          <div className="mrc-case-list">
            {selected.map((project) => (
              <CaseRow key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="mrc-closing section-light gh-outer"
        aria-labelledby="home-closing"
      >
        <div className="gh-inner mrc-stack mrc-stack--l">
          <SectionHeader
            heading="Curiosity, clarity and useful systems"
            headingId="home-closing"
            intro="I care about puzzles, accessible knowledge, autonomy and making other people's work easier."
            spacing="tight"
          />
          <div className="mrc-cluster">
            <Link className="button mrc-btn-primary" href="/about/">
              More about me
            </Link>
            <Link className="button mrc-btn-secondary" href="/about/#contact">
              Get in touch
            </Link>
            <a className="button mrc-btn-secondary" href={SOCIAL.email}>
              Email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
