import type { ExperienceId, FocusId, ProjectKind } from "@/lib/types";

type ContextPatch = {
  experienceId: ExperienceId;
  kind: ProjectKind;
  focus: FocusId[];
  parentEngagementSlug?: string;
};

/** Primary context for each public project (spec §2 / §7). */
export const PROJECT_CONTEXT: Record<string, ContextPatch> = {
  "b2b-saas-organic-growth": {
    experienceId: "macmillan-search",
    kind: "engagement",
    focus: ["search-growth", "technical-seo-qa"],
  },
  "marketplace-rendering-architecture": {
    experienceId: "macmillan-search",
    kind: "engagement",
    focus: ["technical-seo-qa", "web-cms"],
  },
  "enterprise-migration-qa": {
    experienceId: "macmillan-search",
    kind: "engagement",
    focus: ["technical-seo-qa"],
  },
  "editorial-workflow-automation": {
    experienceId: "macmillan-search",
    kind: "engagement",
    focus: ["applied-ai-education", "data-automation", "search-growth"],
  },
  "seo-rankings-report": {
    experienceId: "macmillan-search",
    kind: "artifact",
    focus: ["data-automation", "search-growth"],
  },
  "technical-audit-methodology": {
    experienceId: "macmillan-search",
    kind: "practice",
    focus: ["technical-seo-qa"],
  },
  "macmillan-search-practice": {
    experienceId: "macmillan-search",
    kind: "practice",
    focus: ["technical-seo-qa", "search-growth"],
  },
  "good-robot-brewing": {
    experienceId: "manny-roy-consulting",
    kind: "engagement",
    focus: ["web-cms", "technical-seo-qa"],
  },
  "wordpress-venue-management": {
    experienceId: "manny-roy-consulting",
    kind: "artifact",
    focus: ["web-cms"],
    parentEngagementSlug: "good-robot-brewing",
  },
  "woo-trexity": {
    experienceId: "manny-roy-consulting",
    kind: "artifact",
    focus: ["web-cms", "data-automation"],
    parentEngagementSlug: "good-robot-brewing",
  },
  "pcp-economic-dashboard": {
    experienceId: "manny-roy-consulting",
    kind: "engagement",
    focus: ["data-automation"],
  },
  "multibrand-digital-operations": {
    experienceId: "manny-roy-consulting",
    kind: "engagement",
    focus: ["technical-seo-qa", "web-cms"],
  },
  "manny-roy-consulting": {
    experienceId: "manny-roy-consulting",
    kind: "research",
    focus: ["web-cms", "applied-ai-education"],
  },
  "apec-site": {
    experienceId: "manny-roy-consulting",
    kind: "engagement",
    focus: ["web-cms"],
  },
  "apec-reservations": {
    experienceId: "manny-roy-consulting",
    kind: "artifact",
    focus: ["web-cms", "data-automation"],
    parentEngagementSlug: "apec-site",
  },
  "organized-chaos-arts": {
    experienceId: "organized-chaos-arts",
    kind: "engagement",
    focus: ["web-cms"],
  },
  "applied-ai-microcredential": {
    experienceId: "applied-ai-education",
    kind: "engagement",
    focus: ["applied-ai-education"],
  },
  "applied-ai-tourism-training": {
    experienceId: "applied-ai-education",
    kind: "engagement",
    focus: ["applied-ai-education"],
  },
  "llm-evaluation-practice": {
    experienceId: "data-annotation-tech",
    kind: "practice",
    focus: ["applied-ai-education"],
  },
  eastward: {
    experienceId: "lab",
    kind: "experiment",
    focus: ["web-cms"],
  },
  "rfp-finder": {
    experienceId: "lab",
    kind: "experiment",
    focus: ["data-automation", "applied-ai-education"],
  },
  "this-portfolio": {
    experienceId: "independent",
    kind: "research",
    focus: ["web-cms"],
  },
  "hyrule-merchant": {
    experienceId: "lab",
    kind: "experiment",
    focus: ["web-cms"],
  },
  newfie: {
    experienceId: "lab",
    kind: "experiment",
    focus: ["web-cms"],
  },
  "home-camera-pipeline": {
    experienceId: "lab",
    kind: "experiment",
    focus: ["data-automation"],
  },
  petome: {
    experienceId: "lab",
    kind: "experiment",
    focus: ["web-cms"],
  },
  "simple-weather": {
    experienceId: "lab",
    kind: "experiment",
    focus: ["web-cms"],
  },
  "lift-off": {
    experienceId: "lab",
    kind: "experiment",
    focus: ["web-cms"],
  },
  "hyrule-compendium": {
    experienceId: "lab",
    kind: "experiment",
    focus: ["web-cms"],
  },
};

export const FOCUS_LABELS: Record<FocusId, string> = {
  "search-growth": "Search & growth",
  "technical-seo-qa": "Technical SEO & QA",
  "web-cms": "Web & CMS",
  "data-automation": "Data & automation",
  "applied-ai-education": "Applied AI & education",
};
