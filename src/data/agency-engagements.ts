import type { Project } from "@/lib/types";

/** Anonymized MacMillan / agency engagements as independently shareable case studies. */
export const agencyEngagements: Project[] = [
  {
    slug: "marketplace-rendering-architecture",
    title: "Marketplace rendering architecture",
    headline: "JavaScript SEO for a large-scale marketplace",
    year: "2024–2025",
    code: "WORK / 010",
    eyebrow: "Agency engagement · Recommendation delivered",
    summary:
      "Investigated how a React secondhand marketplace with thousands of product URLs rendered for crawlers, then recommended a Next.js path with prioritized implementation steps—not a rewrite slogan.",
    overview:
      "The marketplace already ran on React. The question was not whether React can rank; it was which rendering and routing choices blocked discovery at inventory scale.\\n\\nThis engagement produced a recommendation package. Implementation ownership stayed with the client’s engineering team.",
    category: "professional",
    depth: "case-study",
    role: "Technical SEO",
    context: "Agency engagement · Anonymized",
    status: "Recommendation delivered",
    technologies: ["React", "Next.js recommendations", "JavaScript SEO", "Technical SEO"],
    capabilities: ["technical-search", "web-engineering"],
    featured: true,
    featuredRank: 4,
    editorialRank: 4,
    presentation: "flagship",
    engagementType: "agency",
    deliveryStatus: "recommendation",
    visibility: "anonymized",
    relatedProjectSlugs: ["technical-audit-methodology", "enterprise-migration-qa"],
    outcomes: [
      "Documented rendering and discoverability constraints across a large product URL inventory",
      "Recommended Next.js capabilities (SSR/SSG/hybrid) mapped to marketplace templates",
      "Prioritized implementation steps developers could schedule—without claiming unverified traffic lifts",
    ],
    caseStudy: {
      problem:
        "Thousands of product URLs raised crawl, rendering and indexation questions that a page-by-page SEO checklist could not answer.",
      constraints:
        "Agency timelines, an existing React architecture and the need for stakeholder buy-in before engineering investment.",
      responsibility:
        "Investigate JavaScript SEO and rendering implications; recommend a transition path that used Next.js rendering options deliberately; communicate priorities without overselling growth.",
      alternatives:
        "Keep optimizing within client-side rendering alone; recommend a full rewrite without evidence; or wait until ranking declines forced the conversation.",
      choice:
        "Ground the recommendation in rendering and discoverability analysis, then sequence work developers could schedule.",
      implementation:
        "Compared what crawlers received in initial HTML versus after client rendering for product and listing templates. Reviewed routing and internal linking patterns that affected discovery of deep inventory URLs. Assessed metadata and structured-data delivery under the current render path. Mapped those findings to Next.js rendering strategies (server rendering, static generation and hybrid patterns) where they addressed the observed gaps—not because Next.js is “better React,” but because those capabilities change what reaches the crawler before hydration.",
      outcome:
        "A recommendation package that separated investigation findings from implementation sequencing. Buy-in was for architectural change with clear next steps; delivery of the migration itself was out of scope.",
    },
    blocks: [
      {
        type: "table",
        heading: "Investigation focus",
        headers: ["Area", "What I checked", "Why it mattered"],
        rows: [
          ["Initial HTML", "Whether product content appeared before JavaScript execution", "Crawlers that do not fully render never see CSR-only content"],
          ["Routing", "How listing and product URLs were generated and linked", "Orphan or parameter-heavy paths limit discovery at inventory scale"],
          ["Metadata", "Title, canonical and structured-data delivery under the current render path", "Marketplace SERP presentation depends on stable head content"],
          ["Internal linking", "Paths from hubs and filters into deep product URLs", "Large inventories fail when only a fraction of SKUs are reachable"],
          ["Recommendation", "Where SSR, SSG or hybrid rendering would close gaps", "Next.js was proposed for those capabilities—not as a brand preference"],
        ],
      },
      {
        type: "prose",
        heading: "Recommendation vs implementation",
        body:
          "This page documents a delivered recommendation. It does not claim that the marketplace completed a Next.js migration or that organic traffic changed as a result. Those outcomes would require a separate implementation engagement and measurement window.",
      },
    ],
  },
  {
    slug: "b2b-saas-organic-growth",
    title: "B2B SaaS client organic growth",
    headline: "Engineering organic growth for a Canadian B2B SaaS platform",
    year: "2024–2025",
    code: "WORK / 011",
    eyebrow: "MacMillan Search · B2B SaaS client · Delivered",
    summary:
      "Technical SEO and on-page work for B2B SaaS client’s payroll product—226% average organic click growth across 18 pages I wrote or refreshed, with a repeatable Search Console measurement loop.",
    overview:
      "B2B SaaS client, a Canadian HR and payroll software provider, needed stronger organic visibility for payroll in a competitive national market. Domain authority alone was not explaining the gap: competitors with weaker profiles were still winning commercially important searches.\\n\\nAs technical SEO specialist (and Automation Engineer contributor) on the MacMillan Search account from October 2024 through spring 2025, I combined auditing, competitive analysis, on-page implementation, internal-link work and automated reporting into a recurring acquisition process.",
    category: "professional",
    depth: "case-study",
    role: "Technical SEO Specialist & Automation Engineer",
    context: "MacMillan Search · B2B SaaS client",
    status: "Delivered",
    technologies: [
      "Google Search Console",
      "Ahrefs",
      "Screaming Frog",
      "DataForSEO",
      "Python",
      "Looker Studio",
      "GTM",
    ],
    capabilities: ["technical-search", "data-automation"],
    featured: true,
    featuredRank: 1,
    editorialRank: 1,
    presentation: "flagship",
    engagementType: "agency",
    deliveryStatus: "delivered",
    visibility: "public",
    relatedProjectSlugs: ["seo-rankings-report", "technical-audit-methodology"],
    outcomes: [
      "226% average organic click growth across 18 written or refreshed pages over six months",
      "Payroll product page reached first-page Google rankings for target payroll-related searches during the engagement",
      "Supporting 14-page cluster: +100% clicks and +127% impressions month over month in the recorded window",
      "Configurable Python GSC reporting later open-sourced as SEO Rankings Report",
    ],
    caseStudy: {
      problem:
        "B2B SaaS client had an established domain and competitive backlink profile, yet several competitors with weaker authority outperformed its payroll product page for commercially important Canadian searches. Domain authority alone could not explain the gap.",
      constraints:
        "Agency delivery cadence, shared tooling, client CMS constraints and incomplete implementation of every technical recommendation by the final recorded crawl.",
      responsibility:
        "Technical health for the account; contribution to organic growth through auditing, competitive analysis, on-page implementation, internal-link optimization, GTM/structured-data support and automated performance reporting.",
      alternatives:
        "More undifferentiated content volume; rankings dashboards without editorial action; or treating technical findings as an unprioritized issue dump.",
      choice:
        "Prioritize by commercially important pages and acquisition value, then pair on-page work with a repeatable Search Console comparison loop so each month’s next pages were evidence-led.",
      implementation:
        "Mapped legacy payroll URLs and 15 pages linking through redirects into a more direct relationship with the product page. Wrote or refreshed 18 pages using intent, competitive gaps, performance data and client feedback—headings, metadata, organization, contextual links and linked tables of contents. Maintained technical investigation (crawlability, indexation, CMS canonicalization affecting thousands of pages, structured data, page experience). Built a Python GSC winners/losers reporter and contributed to Looker Studio tracking for the product page and supporting cluster.",
      outcome:
        "Average +226% organic clicks across the 18-page measured set over six months. The payroll product page reached first-page rankings for target searches during the engagement (ninth by December 2024 in the recorded window). Cluster clicks and impressions grew sharply month over month. Not all ranking gains held—competitive head terms declined again in March 2025, reinforcing ongoing measurement rather than one-off interventions.",
    },
    blocks: [
      {
        type: "table",
        heading: "What the investigation surfaced",
        headers: ["Finding", "Why it mattered"],
        rows: [
          [
            "Legacy payroll URLs and redirected internal links",
            "Unnecessary indirection between supporting content and the product page",
          ],
          [
            "Existing payroll articles underused",
            "Opportunity to strengthen relevance and paths toward the product",
          ],
          [
            "Competitor landing pages more complete",
            "Features, integrations, pricing and social proof gaps on Rise’s page",
          ],
          [
            "CMS canonicalization issues at scale",
            "Thousands of pages affected; limited structured data coverage",
          ],
          [
            "Broken sales-booking link",
            "Friction on an existing commercial conversion pathway",
          ],
        ],
      },
      {
        type: "table",
        heading: "Recorded outcomes (separate populations)",
        caption: "Do not collapse these into a single sitewide or causal claim",
        headers: ["Measurement", "Recorded outcome"],
        rows: [
          [
            "18 written or refreshed pages",
            "+226% average organic clicks over six months",
          ],
          [
            "Payroll product page (Nov 2024 MoM)",
            "+10% clicks · +53% impressions",
          ],
          [
            "Supporting cluster · 14 pages (MoM)",
            "+100% clicks · +127% impressions",
          ],
          [
            "Payroll product ranking",
            "First page for target payroll-related searches; 9th by Dec 2024",
          ],
          [
            "Supporting article UX",
            "Sitelinks appeared after a linked table of contents",
          ],
        ],
      },
      {
        type: "prose",
        heading: "Limits and continued evaluation",
        body:
          "The 226% figure is average click growth across that specific 18-page set—not median growth, sitewide growth or revenue/lead attribution (unavailable). Outstanding technical recommendations were not all implemented by the final recorded crawl.\\n\\nCompetitive head terms declined again in March 2025, which is why the engagement treated SEO as recurring measurement and implementation rather than a finished project.",
      },
      {
        type: "prose",
        heading: "Supporting artifact",
        body:
          "The Search Console comparison workflow built for this account is public as SEO Rankings Report. Growth numbers live here; software design lives on that page.",
      },
    ],
  },
  {
    slug: "enterprise-migration-qa",
    title: "Enterprise website migration & QA",
    headline: "Migration QA that separates clean results from remaining work",
    year: "2024–2025",
    code: "WORK / 012",
    eyebrow: "Agency engagement · Delivered",
    summary:
      "SEO support for an enterprise migration: URL mapping, launch support, post-launch crawling and technical reporting—with a 224-URL QA set and documented remediations.",
    overview:
      "Migration SEO is validation criteria, not only redirect spreadsheets. After launch I crawled a defined internal URL set, reported what passed and documented what still needed work—so “clean” and “done” were never confused.",
    category: "professional",
    depth: "case-study",
    role: "SEO Specialist",
    context: "Agency engagement · Anonymized",
    status: "Delivered",
    technologies: ["Technical SEO", "Crawl QA", "Redirect mapping", "hreflang"],
    capabilities: ["technical-search", "web-engineering"],
    featured: true,
    featuredRank: 5,
    editorialRank: 5,
    presentation: "flagship",
    engagementType: "agency",
    deliveryStatus: "delivered",
    visibility: "anonymized",
    relatedProjectSlugs: ["technical-audit-methodology"],
    outcomes: [
      "QA across 224 internal URLs with no 4xx/5xx, redirect chains or loops in the measured set",
      "Documented remaining redirect, sitemap and hreflang issues for remediation",
      "Launch support spanning mapping, coordination and post-launch crawling",
    ],
    caseStudy: {
      problem:
        "Enterprise migrations concentrate SEO risk into a short launch window: broken paths, chains, loops and incomplete hreflang can erase equity quickly.",
      constraints:
        "Shared agency tooling, launch schedules, multi-stakeholder ownership and the need for auditable QA evidence.",
      responsibility:
        "URL mapping support, implementation coordination, launch support, post-launch crawling and technical reporting.",
      alternatives:
        "Trust platform defaults; sample a handful of URLs; or treat post-launch fixes as reactive firefighting only.",
      choice:
        "Define validation criteria up front, crawl systematically after launch and report clean results separately from remediation.",
      implementation:
        "Mapped priority URLs before launch, supported cutover, then crawled the agreed internal set. Issues were classified so stakeholders saw both the clean 224-URL result and the follow-ups that remained.",
      outcome:
        "A QA package stakeholders could act on—clean measured results and outstanding remediations in the same report.",
    },
    blocks: [
      {
        type: "table",
        heading: "Migration acceptance matrix (224-URL QA set)",
        caption: "Clean results and follow-ups reported together",
        headers: ["Validation area", "Documented observation"],
        rows: [
          ["Internal 4xx and 5xx responses", "None identified in the 224-URL QA set"],
          ["Redirect chains and loops", "None identified in the QA set"],
          ["Redirect configuration", "Additional remediation documented"],
          ["XML sitemaps", "Follow-up issues documented"],
          ["Hreflang", "Follow-up issues documented"],
        ],
      },
      {
        type: "prose",
        heading: "Why the distinction matters",
        body:
          "A migration can pass a critical URL sample and still leave sitemap or hreflang debt. Reporting both keeps engineering focused and prevents a single clean metric from implying the entire migration is finished.",
      },
    ],
  },
  {
    slug: "editorial-workflow-automation",
    title: "Human-reviewed AI editorial automation",
    headline: "Tripling article capacity without skipping factual review",
    year: "2024–2025",
    code: "WORK / 014",
    eyebrow: "Agency engagement · Delivered",
    summary:
      "Python-assisted workflow from expert podcast material to Squarespace-ready articles—roughly 3× production capacity with humans still responsible for verification.",
    overview:
      "For a Canadian financial-services organization, expert podcasts held publishable insight that manual article production could not keep up with. The workflow covered transcription, structuring, AI-assisted drafting, human factual review and CMS preparation for Squarespace.\\n\\nSeven accuracy-sensitive articles shipped during the engagement. Capacity for the measured workflow roughly tripled. This is applied editorial automation—not a claim about AI-search citation gains.",
    category: "professional",
    depth: "case-study",
    role: "Automation / SEO Specialist",
    context: "Agency engagement · Anonymized",
    status: "Delivered",
    technologies: [
      "Python",
      "Whisper/AssemblyAI",
      "SurferSEO",
      "OpenAI",
      "Squarespace CMS prep",
    ],
    capabilities: ["applied-ai-geo", "data-automation"],
    featured: true,
    featuredRank: 6,
    editorialRank: 6,
    presentation: "flagship",
    engagementType: "agency",
    deliveryStatus: "delivered",
    visibility: "anonymized",
    relatedProjectSlugs: ["technical-audit-methodology", "llm-evaluation-practice"],
    outcomes: [
      "Roughly 3× editorial production capacity with human review retained",
      "Pipeline from podcast audio to Squarespace CMS preparation",
      "Seven accuracy-sensitive articles completed during the engagement",
    ],
    caseStudy: {
      problem:
        "Expert podcast material had to become publishable SEO articles faster than a fully manual process allowed—without skipping factual review in a regulated vertical.",
      constraints:
        "Accuracy requirements in financial services, Squarespace publishing conventions and the need for human judgment on claims.",
      responsibility:
        "Workflow design across transcription, structuring, AI-assisted drafting, factual verification and CMS preparation.",
      alternatives:
        "Fully manual production; unattended auto-publish; or generic summarization that ignored source grounding.",
      choice:
        "Automate preparation up to the CMS edge while keeping people responsible for factual approval.",
      implementation:
        "Podcast audio moved through Whisper/AssemblyAI transcription, SEO structuring (including SurferSEO), OpenAI-assisted first drafts and human factual review before Squarespace-oriented CMS preparation. Nothing published without a person accepting the claims.",
      outcome:
        "Approximately triple production capacity for the measured workflow, with seven accuracy-sensitive articles completed. Publishing was a prepared handoff—not an unattended Squarespace post loop.",
    },
    blocks: [
      {
        type: "steps",
        heading: "Where automation stopped and people took over",
        items: [
          "Source: expert podcast audio (confidential material; not reproduced here).",
          "Automate: transcription and structured editorial outline from the transcript.",
          "Automate: AI-assisted first draft shaped for search intent and on-page structure.",
          "Human: factual verification, unsupported-claim removal and voice corrections.",
          "Automate assist: CMS preparation fields and formatting for Squarespace.",
          "Human: final publish decision on the client CMS.",
        ],
      },
      {
        type: "prose",
        heading: "What this does and does not prove",
        body:
          "The engagement proves an applied AI content-engineering workflow with measurable throughput and retained review. It does not independently prove improved visibility in AI-generated search answers.",
      },
    ],
  },
  {
    slug: "multibrand-digital-operations",
    title: "Multi-brand digital operations",
    year: "2024–Present",
    code: "WORK / 018",
    eyebrow: "Technical advisory · Local search · Ops",
    summary:
      "Ongoing technical advisory across three Atlantic Canadian brands for 2+ years—technical SEO, local search, Google Business Profile, platform strategy, integrations and marketing technology.",
    overview:
      "Long-running advisory is less about a single launch and more about prioritization, troubleshooting and incremental systems improvement. Across three Atlantic Canadian brands this has meant SEO and local search support, Google Business Profile, platform strategy, integrations and marketing technology ownership for more than two years.",
    category: "professional",
    depth: "case-study",
    role: "Technical advisor",
    context: "Manny Roy Consulting · Anonymized brands",
    status: "Ongoing",
    technologies: [
      "Technical SEO",
      "Local SEO",
      "Google Business Profile",
      "Integrations",
      "Marketing technology",
    ],
    capabilities: ["technical-search", "web-engineering"],
    featured: false,
    presentation: "compact",
    engagementType: "consulting",
    deliveryStatus: "live",
    visibility: "anonymized",
    relatedProjectSlugs: ["manny-roy-consulting"],
    outcomes: [
      "2+ years of continuous advisory across three Atlantic Canadian brands",
      "Coverage spanning SEO, local search, GBP, platforms and integrations",
      "Incremental operations ownership rather than one-off website launches",
    ],
    caseStudy: {
      problem:
        "Small multi-brand operators needed steady technical ownership—local visibility, platform choices and integrations—without staffing a full in-house web team.",
      constraints:
        "Budget realism, mixed platforms and work that accumulates over years rather than a single ship date.",
      responsibility:
        "Ongoing technical SEO, local search, Google Business Profile support, platform strategy, integrations troubleshooting and marketing technology guidance.",
      alternatives:
        "One-off redesign projects; fully outsourced retainers with no technical ownership; or leaving each brand on disconnected DIY stacks.",
      choice:
        "Fix the most useful thing next, instead of relaunching every few years.",
      implementation:
        "Supported three Nova Scotian brands concurrently—balancing SEO/local search work with platform and integration decisions as needs emerged.",
      outcome:
        "Durable multi-brand technical ownership spanning SEO, local search, platforms and integrations.",
    },
  },
  {
    slug: "applied-ai-microcredential",
    title: "Applied AI microcredential",
    year: "2024–2025",
    code: "WORK / 019",
    eyebrow: "Curriculum · Responsible AI · Instruction",
    summary:
      "Co-developed the Marketing & Communications stream of an accredited professional AI microcredential—prompt engineering, responsible AI, research and workflow augmentation—with a 96% stream completion rate.",
    overview:
      "With Rob Newcombe (AI First Consulting), co-led the Marketing & Communications stream pilot for Digital Nova Scotia and St. Francis Xavier University's accredited Practical Utilization of AI microcredential.\n\nThe stream reported a **96%** completion rate. The broader initial program reached **127+** learners (~59% above its original target). Over **90%** of participants rated the program great-to-excellent; **70%** reported productivity or career improvement; **100%** of surveyed employers recommended the program. Stream results are distinct from program-wide results.",
    category: "professional",
    depth: "case-study",
    role: "Curriculum co-lead",
    context: "Digital Nova Scotia · StFX · AI First Consulting",
    status: "Delivered",
    technologies: [
      "Prompt engineering",
      "Responsible AI",
      "Curriculum design",
      "Workflow augmentation",
    ],
    capabilities: ["applied-ai-geo"],
    featured: false,
    presentation: "standard",
    engagementType: "educational",
    deliveryStatus: "delivered",
    visibility: "public",
    relatedProjectSlugs: ["applied-ai-tourism-training", "llm-evaluation-practice"],
    outcomes: [
      "Marketing & Communications stream with 96% completion rate",
      "Broader initial program reached 127+ learners (~59% above target)",
      "Strong participant and employer feedback on usefulness and recommendation",
    ],
    caseStudy: {
      problem:
        "Marketing and communications professionals needed an accredited path from AI curiosity to responsible, work-ready practice—not tool demos without judgment.",
      constraints:
        "Accreditation requirements, cohort delivery, collaboration across organizations and honest separation of stream vs program metrics.",
      responsibility:
        "Translate prompt engineering, responsible AI, research, content production, tool evaluation and workflow augmentation into an applied curriculum stream.",
      alternatives:
        "Generic AI literacy with no domain focus; vendor training tied to a single product; or theory without workflow practice.",
      choice:
        "A Marketing & Communications stream that treated prompting, source quality and human review as professional skills.",
      implementation:
        "Co-led stream development and delivery with AI First Consulting for the Digital Nova Scotia / StFX Practical Utilization of AI program.",
      outcome:
        "96% stream completion alongside strong program-level participation and feedback—stream results kept distinct from broader program figures.",
    },
  },
  {
    slug: "applied-ai-tourism-training",
    title: "Applied AI for tourism operations",
    year: "2024–2025",
    code: "WORK / 020",
    eyebrow: "Training · Prompting · Workflow automation",
    summary:
      "Co-developed and delivered professional AI training for tourism operators—including a sold-out workshop for 32 operators and the CLEAN prompting framework with review-data exercises.",
    overview:
      "Through CBU World Tourism Institute and Valley Regional Enterprise Network engagements, translated AI fundamentals, research, content creation, responsible adoption and workflow automation into hands-on training for tourism operators.\n\nOne in-person workshop sold out with **32** tourism operators. Instruction included the **CLEAN** framework (Context, Language, Example, Action, Nurture), tool evaluation and using real review data to demonstrate source-based analysis and prompt refinement—without publishing identifiable participant data.",
    category: "professional",
    depth: "case-study",
    role: "Curriculum co-developer / facilitator",
    context: "CBU World Tourism Institute · Valley REN",
    status: "Delivered",
    technologies: [
      "CLEAN prompting",
      "Tool evaluation",
      "Source-based research",
      "Workshop facilitation",
    ],
    capabilities: ["applied-ai-geo"],
    featured: false,
    presentation: "standard",
    engagementType: "educational",
    deliveryStatus: "delivered",
    visibility: "public",
    relatedProjectSlugs: ["applied-ai-microcredential"],
    outcomes: [
      "Sold-out in-person workshop with 32 tourism operators",
      "CLEAN prompting framework taught as a practical method",
      "Review-data exercises demonstrating source-based analysis and prompt refinement",
    ],
    caseStudy: {
      problem:
        "Tourism operators needed practical AI skills for research, content and operations—not abstract model theory.",
      constraints:
        "In-person workshop timeboxes, mixed digital literacy and the need to keep participant data out of public case writing.",
      responsibility:
        "Co-develop and facilitate training covering AI fundamentals, research, content creation, responsible adoption and workflow automation.",
      alternatives:
        "Slide-only awareness sessions; tool-vendor demos; or leaving operators to figure out prompting alone.",
      choice:
        "Hands-on exercises anchored in CLEAN prompting and real review-data examples operators already understand.",
      implementation:
        "Delivered workshop and training content with partner organizations, emphasizing tool evaluation and source-based prompt refinement.",
      outcome:
        "A sold-out 32-operator workshop and a reusable instructional pattern for tourism AI adoption.",
    },
  },

];
