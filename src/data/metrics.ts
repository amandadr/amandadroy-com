import type { PublicMetric, SiteMetric } from "@/lib/types";

/** Qualified public metrics — scope belongs with every number (spec §6). */
export const PUBLIC_METRICS: PublicMetric[] = [
  {
    id: "saas-226",
    projectSlug: "b2b-saas-organic-growth",
    value: "226%",
    label: "Average organic click growth · B2B SaaS client",
    scope: "18 written or refreshed pages",
    period: "Six months · Oct 2024–spring 2025",
    evidenceType: "measured",
    limitation: "Mean across the measured set—not median, sitewide, revenue or causal proof",
    href: "/work/b2b-saas-organic-growth/",
  },
  {
    id: "saas-cluster",
    projectSlug: "b2b-saas-organic-growth",
    value: "+100%",
    label: "Supporting cluster click growth",
    scope: "14-page MoM comparison · separate from the 18-page set",
    evidenceType: "measured",
    href: "/work/b2b-saas-organic-growth/",
  },
  {
    id: "rankings-12h",
    projectSlug: "seo-rankings-report",
    value: "Up to 12 hrs",
    label: "Saved per SEO report",
    scope: "User-reported maximum vs manual GSC comparisons",
    evidenceType: "estimated",
    limitation: "Maximum reported by operators; not a controlled time study",
    href: "/work/seo-rankings-report/",
  },
  {
    id: "audits-50",
    projectSlug: "technical-audit-methodology",
    value: "50+",
    label: "Technical SEO audits",
    scope: "Across agency and consulting engagements",
    evidenceType: "delivered",
    href: "/work/technical-audit-methodology/",
  },
  {
    id: "editorial-3x",
    projectSlug: "editorial-workflow-automation",
    value: "~3×",
    label: "Editorial production capacity",
    scope: "Measured podcast-to-article workflow",
    evidenceType: "estimated",
    limitation: "Approximate capacity for the measured workflow, with human review retained",
    href: "/work/editorial-workflow-automation/",
  },
  {
    id: "migration-224",
    projectSlug: "enterprise-migration-qa",
    value: "224",
    label: "Internal URLs in migration QA set",
    scope: "No 4xx/5xx, chains or loops in that set",
    evidenceType: "observed",
    href: "/work/enterprise-migration-qa/",
  },
  {
    id: "good-robot-40",
    projectSlug: "good-robot-brewing",
    value: "40+",
    label: "Products on launch",
    scope: "Good Robot · 2 WordPress origins · 3 fulfillment paths",
    evidenceType: "delivered",
    href: "/work/good-robot-brewing/",
  },
  {
    id: "ai-96",
    projectSlug: "applied-ai-microcredential",
    value: "96%",
    label: "Stream completion rate",
    scope: "Marketing & Communications microcredential stream",
    evidenceType: "observed",
    href: "/work/applied-ai-microcredential/",
  },
  {
    id: "tourism-32",
    projectSlug: "applied-ai-tourism-training",
    value: "32",
    label: "Tourism operators in sold-out workshop",
    scope: "In-person AI training session",
    evidenceType: "observed",
    href: "/work/applied-ai-tourism-training/",
  },
];

export function getMetric(id: string): PublicMetric | undefined {
  return PUBLIC_METRICS.find((metric) => metric.id === id);
}

export function getMetrics(ids: string[]): PublicMetric[] {
  return ids
    .map((id) => getMetric(id))
    .filter((metric): metric is PublicMetric => Boolean(metric));
}

/** Homepage selected-impact tiles (spec §4.1). */
export const HOME_METRICS: SiteMetric[] = [
  {
    value: "226%",
    label: "Avg. click growth · B2B SaaS client · 18 pages · 6 months",
    href: "/work/b2b-saas-organic-growth/",
  },
  {
    value: "40+",
    label: "Products live · Good Robot · 3 fulfillment paths",
    href: "/work/good-robot-brewing/",
  },
  {
    value: "Up to 12 hrs",
    label: "Saved per SEO report · vs manual GSC work",
    href: "/work/seo-rankings-report/",
  },
  {
    value: "50+",
    label: "Technical SEO audits · agency & consulting",
    href: "/work/technical-audit-methodology/",
  },
];
