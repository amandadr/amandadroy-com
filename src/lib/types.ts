export type ProjectCategory =
  | "professional"
  | "tools"
  | "independent"
  | "lab"
  | "archive";

export type ProjectDepth = "case-study" | "project";

export type CapabilityId =
  | "technical-search"
  | "web-engineering"
  | "data-automation"
  | "applied-ai-geo";

/**
 * Multi-paragraph bodies use blank-line breaks (`\n\n`).
 * `**text**` renders as <strong>.
 */
export type CaseStudySections = {
  problem: string;
  constraints?: string;
  responsibility: string;
  alternatives?: string;
  choice?: string;
  implementation: string;
  outcome: string;
};

export type CaseStudyKey = keyof CaseStudySections;

export type ProjectSection = {
  heading: string;
  body: string;
};

/** Rich case-study blocks beyond blank-line prose. */
export type ContentBlock =
  | { type: "prose"; heading?: string; body: string }
  | {
      type: "table";
      heading?: string;
      caption?: string;
      headers: string[];
      rows: string[][];
    }
  | { type: "steps"; heading?: string; items: string[] };

export type ProjectPresentation = "flagship" | "standard" | "compact";

export type EngagementType =
  | "agency"
  | "consulting"
  | "independent"
  | "open-source"
  | "educational";

export type DeliveryStatus =
  | "delivered"
  | "live"
  | "recommendation"
  | "in-progress"
  | "prototype"
  | "retired";

export type ProjectVisibility = "public" | "anonymized";

/** Work-index focus filters (spec §4.8). */
export type FocusId =
  | "search-growth"
  | "technical-seo-qa"
  | "web-cms"
  | "data-automation"
  | "applied-ai-education";

export type ProjectKind =
  | "engagement"
  | "artifact"
  | "practice"
  | "research"
  | "experiment";

export type ExperienceId =
  | "macmillan-search"
  | "manny-roy-consulting"
  | "organized-chaos-arts"
  | "applied-ai-education"
  | "data-annotation-tech"
  | "lab"
  | "independent";

export type ExperienceKind =
  | "employment"
  | "consulting"
  | "organization"
  | "education"
  | "independent";

export type ExperienceGroup = {
  title: string;
  projectSlugs: string[];
};

export type ExperienceRecord = {
  id: ExperienceId;
  title: string;
  role: string;
  period: string;
  href: string;
  kind: ExperienceKind;
  summary: string;
  narrative?: string;
  /** Larger cards on Experience directory / Home */
  featured?: boolean;
  ctaLabel: string;
  progression?: { title: string; period?: string; description: string }[];
  groups: ExperienceGroup[];
  featuredMetricIds?: string[];
  relatedExperienceIds?: ExperienceId[];
};

export type EvidenceType = "measured" | "observed" | "estimated" | "delivered";

export type PublicMetric = {
  id: string;
  projectSlug: string;
  value: string;
  label: string;
  scope: string;
  period?: string;
  evidenceType: EvidenceType;
  limitation?: string;
  href?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Editorial headline on the case-study page (falls back to title). */
  headline?: string;
  year: string;
  /** Short index-card summary */
  summary: string;
  /** Longer lede on the project page (optional) */
  overview?: string;
  category: ProjectCategory;
  depth: ProjectDepth;
  role: string;
  context: string;
  status: string;
  technologies: string[];
  capabilities: CapabilityId[];
  /** Primary professional context (spec §7). */
  experienceId?: ExperienceId;
  /** Parent engagement when this record is an artifact. */
  parentEngagementSlug?: string;
  kind?: ProjectKind;
  focus?: FocusId[];
  /** Immutable journal ID, e.g. WORK / 004 */
  code?: string;
  featured?: boolean;
  /** Lower sorts first among featured homepage projects */
  featuredRank?: number;
  /** Lower sorts first in the Work directory (editorial sequence). */
  editorialRank?: number;
  presentation?: ProjectPresentation;
  engagementType?: EngagementType;
  deliveryStatus?: DeliveryStatus;
  visibility?: ProjectVisibility;
  relatedProjectSlugs?: string[];
  lab?: boolean;
  repository?: string;
  liveUrl?: string;
  mrcUrl?: string;
  eyebrow?: string;
  caseStudy?: CaseStudySections;
  /** Per-project heading overrides for case-study sections. */
  caseStudyLabels?: Partial<Record<CaseStudyKey, string>>;
  /** PUBLIC_METRICS ids shown as stat tiles under the lede. */
  highlightMetricIds?: string[];
  /** Extra narrative blocks after the core case-study template */
  sections?: ProjectSection[];
  /** Structured figures, tables and annotated steps */
  blocks?: ContentBlock[];
  /** Bullet outcomes shown near the top of the page */
  outcomes?: string[];
  decisionNote?: string;
};

export type ExperienceHighlight = {
  /** Supports `**metric**` markers rendered as <strong>. */
  text: string;
  /** Project URL; only `linkText` is hyperlinked, not the whole bullet. */
  href?: string;
  /** Phrase inside `text` (without `**`) wrapped as the link. */
  linkText?: string;
};

export type ExperienceItem = {
  company: string;
  title: string;
  /** Official org URL when stable and public */
  companyUrl?: string;
  years: string;
  summary: string;
  highlights?: ExperienceHighlight[];
  kind: "work" | "education";
};

export type Capability = {
  id: CapabilityId;
  title: string;
  description: string;
  tools: string[];
  projectSlugs: string[];
};

export type SiteMetric = {
  value: string;
  label: string;
  href?: string;
};
