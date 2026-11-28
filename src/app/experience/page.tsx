import type { Metadata } from "next";
import Link from "next/link";
import { CvRequestCallout } from "@/components/CvRequestCallout";
import { ExperienceCard } from "@/components/ExperienceCard";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { experiences } from "@/data/experiences";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional contexts for Manny Roy—MacMillan Search, Manny Roy Consulting, applied AI education, Organized Chaos Arts and LLM evaluation.",
  alternates: { canonical: "/experience/" },
};

export default function ExperiencePage() {
  const featured = experiences.filter((item) => item.featured);
  const compact = experiences.filter((item) => !item.featured);

  return (
    <>
      <Hero
        eyebrow="Experience"
        headline="Professional experience"
        subtext="Choose a professional chapter. Each hub connects roles to the engagements and artifacts that demonstrate the work—not a résumé dump of every duty."
        primaryHref="/about/#contact"
        primaryText="Get in touch"
        secondaryHref="/work/"
        secondaryText="Browse selected work"
      />

      <section
        className="mrc-section section-light gh-outer"
        aria-labelledby="experience-directory"
      >
        <div className="gh-inner mrc-stack mrc-stack--l">
          <SectionHeader
            heading="Professional contexts"
            headingId="experience-directory"
            intro="MacMillan and consulting get the larger cards; education, co-founder and evaluation work stay compact."
            spacing="tight"
          />
          <div className="mrc-experience-grid mrc-experience-grid--featured">
            {featured.map((experience) => (
              <ExperienceCard key={experience.id} experience={experience} />
            ))}
          </div>
          <div className="mrc-experience-grid">
            {compact.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mrc-section section-surface gh-outer" aria-labelledby="experience-contact">
        <div className="gh-inner mrc-stack mrc-stack--m">
          <SectionHeader
            heading="Next step"
            headingId="experience-contact"
            intro="Interested in a particular role or project? Get in touch. Education credentials live on About."
            spacing="tight"
          />
          <div className="mrc-link-row">
            <Link href="/about/#contact">Get in touch</Link>
            <Link href="/about/">About & education</Link>
          </div>
          <CvRequestCallout headingId="experience-cv-request" />
        </div>
      </section>
    </>
  );
}
