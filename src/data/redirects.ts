/**
 * Merged or retired project URLs → canonical destination.
 * Values may be a project slug (→ /work/{slug}/) or an absolute path.
 * Static export serves a redirect page at the old /work/[slug]/ path.
 */
export const PROJECT_REDIRECTS: Record<string, string> = {
  "squarespace-publishing-automation": "editorial-workflow-automation",
  "ux-experimentation-practice": "good-robot-brewing",
  "paid-organic-attribution": "/experience/macmillan-search/",
  "multisite-technical-seo": "/experience/macmillan-search/",
  "ai-saas-content-architecture": "/experience/macmillan-search/",
  "enterprise-content-consolidation": "/experience/macmillan-search/",
  "webflow-platform-optimization": "/experience/macmillan-search/",
  "b2b-technical-editorial": "/experience/macmillan-search/",
  "macmillan-search-practice": "/experience/macmillan-search/",
};

export function getRedirectTarget(slug: string): string | undefined {
  return PROJECT_REDIRECTS[slug];
}

export function resolveRedirectHref(target: string): string {
  if (target.startsWith("/")) return target;
  return `/work/${target}/`;
}
