import type { ExperienceId, ExperienceRecord } from "@/lib/types";

export const experiences: ExperienceRecord[] = [
  {
    id: "macmillan-search",
    title: "MacMillan Search",
    role: "Automation Engineer → SEO Specialist",
    period: "April 2024–June 2025 · Halifax / Remote",
    href: "/experience/macmillan-search/",
    kind: "employment",
    featured: true,
    ctaLabel: "Explore MacMillan Search",
    summary:
      "Agency SEO across concurrent SaaS, marketplace, AI and enterprise accounts—highlighted by B2B SaaS client organic growth, plus technical audits, reusable reporting and implementation QA after promotion into the specialist role.",
    narrative:
      "I joined as an Automation Engineer building reporting and workflow tools, then moved into SEO Specialist delivery: investigating crawl and rendering issues, prioritizing fixes developers could schedule, and keeping measurement honest for client stakeholders. The clearest growth story is B2B SaaS client.",
    progression: [
      {
        title: "Automation Engineer",
        description:
          "Reporting, data tooling and workflow engineering—including the Search Console comparison tooling later open-sourced as SEO Rankings Report.",
      },
      {
        title: "SEO Specialist",
        description:
          "Technical ownership, recommendations, recurring measurement, content collaboration, client-facing reports and implementation QA across concurrent accounts—including B2B SaaS client.",
      },
    ],
    groups: [
      {
        title: "Organic acquisition and content",
        projectSlugs: ["b2b-saas-organic-growth", "editorial-workflow-automation"],
      },
      {
        title: "Technical architecture and QA",
        projectSlugs: [
          "marketplace-rendering-architecture",
          "enterprise-migration-qa",
        ],
      },
      {
        title: "Agency practice and tooling",
        projectSlugs: ["seo-rankings-report", "technical-audit-methodology"],
      },
    ],
    featuredMetricIds: ["saas-226", "saas-cluster", "audits-50", "editorial-3x"],
    relatedExperienceIds: ["manny-roy-consulting", "applied-ai-education"],
  },
  {
    id: "manny-roy-consulting",
    title: "Manny Roy Consulting",
    role: "Founder & Technical Consultant",
    period: "2023–present · Souris, PEI",
    href: "/experience/manny-roy-consulting/",
    kind: "consulting",
    featured: true,
    ctaLabel: "Explore consulting experience",
    summary:
      "End-to-end ownership from discovery and scoping through implementation, experimentation and QA—search, engineering and digital strategy for Atlantic Canadian and remote clients.",
    narrative:
      "Consulting work is less about a single launch and more about listening, scoping trade-offs and leaving systems someone else can run. Flagship delivery includes Good Robot Brewing; ongoing advisory covers three Atlantic brands; the consulting site doubles as a publishing and research lab.",
    groups: [
      {
        title: "Commercial websites and platforms",
        projectSlugs: ["good-robot-brewing", "apec-site", "apec-reservations"],
      },
      {
        title: "Analytics and advisory",
        projectSlugs: ["pcp-economic-dashboard", "multibrand-digital-operations"],
      },
      {
        title: "Publishing and research",
        projectSlugs: ["manny-roy-consulting"],
      },
      {
        title: "Reusable artifacts from Good Robot",
        projectSlugs: ["wordpress-venue-management", "woo-trexity"],
      },
    ],
    featuredMetricIds: ["good-robot-40"],
    relatedExperienceIds: ["macmillan-search", "organized-chaos-arts"],
  },
  {
    id: "applied-ai-education",
    title: "Applied AI education & facilitation",
    role: "Curriculum co-development and training",
    period: "2024–2025",
    href: "/experience/applied-ai-education/",
    kind: "education",
    featured: false,
    ctaLabel: "Explore AI education",
    summary:
      "Professional AI training with Digital Nova Scotia, StFX, CBU World Tourism Institute and Valley REN—prompting, source-based research, factual verification and practical automation.",
    narrative:
      "Teaching made the same point evaluation work did: fluent answers are not enough. Programs emphasized CLEAN prompting, tool evaluation and human judgment with measurable completion and workshop outcomes.",
    groups: [
      {
        title: "Programs",
        projectSlugs: [
          "applied-ai-microcredential",
          "applied-ai-tourism-training",
        ],
      },
    ],
    featuredMetricIds: ["ai-96", "tourism-32"],
    relatedExperienceIds: ["data-annotation-tech", "macmillan-search"],
  },
  {
    id: "organized-chaos-arts",
    title: "Organized Chaos Arts",
    role: "Co-founder / developer",
    period: "2026",
    href: "/work/organized-chaos-arts/",
    kind: "organization",
    featured: false,
    ctaLabel: "Explore the platform",
    summary:
      "Headless publishing and membership-platform architecture for an arts co-operative—public Next.js site live; auth and billing planned into the structure, not claimed as finished.",
    groups: [
      {
        title: "Platform",
        projectSlugs: ["organized-chaos-arts"],
      },
    ],
    relatedExperienceIds: ["manny-roy-consulting"],
  },
  {
    id: "data-annotation-tech",
    title: "Data Annotation Tech",
    role: "Machine Learning Developer",
    period: "2023–2025",
    href: "/work/llm-evaluation-practice/",
    kind: "employment",
    featured: false,
    ctaLabel: "Explore evaluation practice",
    summary:
      "Evaluated LLM outputs for reasoning, factual accuracy, instruction adherence and coding-task quality—judgment later applied to curriculum and human-reviewed editorial automation.",
    groups: [
      {
        title: "Practice",
        projectSlugs: ["llm-evaluation-practice"],
      },
    ],
    relatedExperienceIds: ["applied-ai-education", "macmillan-search"],
  },
];

export function getExperience(id: ExperienceId): ExperienceRecord | undefined {
  return experiences.find((item) => item.id === id);
}

export function getExperienceByHref(href: string): ExperienceRecord | undefined {
  return experiences.find((item) => item.href === href);
}

export const EXPERIENCE_LABELS: Record<ExperienceId, string> = {
  "macmillan-search": "MacMillan Search",
  "manny-roy-consulting": "Manny Roy Consulting",
  "organized-chaos-arts": "Organized Chaos Arts",
  "applied-ai-education": "Applied AI education",
  "data-annotation-tech": "Data Annotation Tech",
  lab: "Lab",
  independent: "Independent",
};
