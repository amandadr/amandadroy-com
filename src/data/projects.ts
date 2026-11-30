import { agencyEngagements } from "@/data/agency-engagements";
import { practiceEngagements } from "@/data/practice-engagements";
import { PROJECT_CONTEXT } from "@/data/project-context";
import type { ExperienceId, FocusId, Project } from "@/lib/types";

function withContext(project: Project): Project {
  const patch = PROJECT_CONTEXT[project.slug];
  if (!patch) return project;
  return {
    ...project,
    experienceId: project.experienceId ?? patch.experienceId,
    kind: project.kind ?? patch.kind,
    focus: project.focus ?? patch.focus,
    parentEngagementSlug:
      project.parentEngagementSlug ?? patch.parentEngagementSlug,
  };
}

const catalog: Project[] = [
  {
    slug: "seo-rankings-report",
    title: "SEO Rankings Report",
    headline: "Making organic search analysis repeatable",
    year: "2024–2025",
    code: "TOOL / 001",
    eyebrow: "Open-source tool · Agency SEO",
    summary:
      "A Python CLI that pulls Google Search Console data and compares two periods so SEO teams can see which pages and queries gained or lost clicks—without rebuilding the same spreadsheet every week.",
    overview:
      "At MacMillan Search, recurring performance reviews meant rebuilding the same Search Console comparisons by hand. This tool automates that assembly so analysts spend time on interpretation instead of exports.\\n\\nIt ran beside B2B SaaS client organic growth work. The 226% average click increase across 18 pages belongs to that engagement; this tool is the measurement workflow that made the monthly review repeatable.",
    category: "tools",
    depth: "case-study",
    role: "Developer / SEO Specialist",
    context: "MacMillan Search · open-sourced afterward",
    status: "Public source code",
    technologies: [
      "Python 3.11+",
      "Google Search Console API",
      "OAuth 2.0",
      "Caching",
      "Markdown / JSON / CSV",
      "Docker",
    ],
    capabilities: ["technical-search", "data-automation"],
    featured: true,
    featuredRank: 3,
    editorialRank: 3,
    presentation: "flagship",
    engagementType: "open-source",
    deliveryStatus: "live",
    visibility: "public",
    relatedProjectSlugs: ["b2b-saas-organic-growth", "technical-audit-methodology"],
    repository: "https://github.com/amandadr/seo-rankings-report",
    outcomes: [
      "Page- and query-level winners/losers comparisons from Search Console",
      "Configurable filters for brand terms, country, device and URL patterns",
      "Markdown, JSON, CSV and Google Sheets output for agency handoff",
    ],
    caseStudy: {
      problem:
        "Organic performance reviews for agency accounts required manual collection from Search Console. Analysts rebuilt the same period-over-period views each cycle, which slowed prioritization and made week-over-week changes harder to trust.",
      constraints:
        "Real Search Console properties, OAuth authentication, configurable per client, explainable to SEO specialists who are not engineers, and no dependency on a heavyweight BI product.",
      responsibility:
        "Designed and implemented the reporting workflow end to end: API client, caching, configuration, validation, analysis engine and report generation.",
      alternatives:
        "Spreadsheet templates drifted between accounts. Notebooks did not transfer cleanly. A full BI dashboard would have been slower to ship and harder for day-to-day SEO operators to own.",
      choice:
        "A CLI-first Python tool with cached API responses, explicit comparison logic and multiple export formats—auditable and reusable across properties.",
      implementation:
        "The tool authenticates with OAuth 2.0, accepts domain or URL-prefix properties, compares a current window against a previous window and ranks pages by click delta. Query-level drilldowns show which terms drove the change. Optional filters cover non-branded analysis, country, device and URL patterns. Results export as Markdown reports, JSON, CSV or Google Sheets. Caching with TTL and optional Docker packaging keep repeated runs practical for agency cadence.",
      outcome:
        "A reusable winners-and-losers workflow. Source code is public; client property data stays out of the repository. Growth outcomes from pages optimized with this loop are documented separately in the B2B SaaS client case study.",
    },
    blocks: [
      {
        type: "table",
        heading: "What the tool compares",
        caption: "Inputs and outputs for a typical winners/losers run",
        headers: ["Stage", "Detail"],
        rows: [
          ["Input", "GSC property, date ranges, optional brand/country/device/URL filters"],
          ["Acquisition", "Search Console API with OAuth; responses cached with configurable TTL"],
          ["Calculation", "Page-level click/impression/position deltas vs prior period"],
          ["Ranking", "Pages sorted by click gain or loss; queries contributing to each page"],
          ["Output", "Markdown report, JSON, CSV or Google Sheets worksheet"],
          ["Limits", "GSC sampling/aggregation, property access and incomplete historical data"],
        ],
      },
      {
        type: "prose",
        heading: "How winners and losers are defined",
        body:
          "A winner is a page whose clicks increased between the selected periods; a loser is a page whose clicks decreased. The report also surfaces impression and average-position movement so a click gain is not mistaken for a ranking improvement alone.\\n\\nQuery drilldowns list the search terms that contributed most to each page’s change. Non-branded mode excludes configured brand terms when the question is competitive demand rather than branded navigational traffic.",
      },
      {
        type: "prose",
        heading: "What it does not claim",
        body:
          "Search Console data is sampled and aggregated. The tool makes period comparisons repeatable; it does not invent causal proof that a content change produced a ranking move. Interpretation still belongs to the analyst.",
      },
    ],
  },
  {
    slug: "good-robot-brewing",
    title: "Good Robot Brewing",
    headline: "Translating technical SEO into commercial website architecture",
    year: "2026",
    eyebrow: "Manny Roy Consulting · with Differo · Live",
    summary:
      "SEO-informed modernization for Good Robot Brewing—information architecture, WooCommerce, multi-origin WordPress, custom plugins and launch QA that turned an e-commerce brief into a durable commercial platform.",
    overview:
      "Good Robot’s planned e-commerce launch exposed wider limits in its digital infrastructure. What began as a shop initiative became a full modernization informed by a technical and competitive SEO audit, existing organic performance, UX assessment and the marketing team’s brand goals.\\n\\nI led technical investigation, architecture and implementation with Differo (lead graphic design) and Good Robot’s marketing team. Launch: August 2026.",
    category: "professional",
    depth: "case-study",
    role: "Technical SEO Lead, Solutions Architect & Developer",
    context: "Manny Roy Consulting · Differo · Good Robot Brewing",
    status: "Live · Launched August 2026",
    technologies: [
      "WordPress",
      "WooCommerce",
      "Custom plugins",
      "DNS/CDN",
      "Technical SEO",
      "Structured data",
      "A/B testing",
    ],
    capabilities: ["web-engineering", "technical-search"],
    featured: true,
    featuredRank: 2,
    editorialRank: 2,
    presentation: "flagship",
    engagementType: "consulting",
    deliveryStatus: "live",
    visibility: "public",
    relatedProjectSlugs: ["wordpress-venue-management", "woo-trexity"],
    mrcUrl: "https://www.mannyroy.com/",
    outcomes: [
      "40+ products on a custom WooCommerce catalogue with Product structured data",
      "3 fulfillment pathways: pickup, Trexity local delivery and national shipping via Shippo",
      "2 WordPress origins coordinated through custom DNS and content-delivery architecture",
      "3 custom plugins: events/venues, Trexity delivery automation and shipping rules",
      "SEO, accessibility and performance requirements built into templates before launch—not deferred remediation",
    ],
    caseStudy: {
      problem:
        "Branded search was strong, but non-branded local competition was harder. The site had to serve brewery visitors, event attendees, shoppers and wholesale partners—while the existing theme struggled with accessibility, performance, metadata and usability. Dropping in a shop alone would have added commerce without fixing the foundations.",
      constraints:
        "Protect existing organic visibility, respect marketing’s creative vision, coordinate two WordPress origins, stay within launch budget and keep the first phase independently functional if later phases were cut.",
      responsibility:
        "Sole technical authority across SEO, accessibility, development, infrastructure and commercial functionality—from audit through architecture, plugins, DNS/CDN, migration and journey-wide QA—in collaboration with Differo and the client marketing team.",
      alternatives:
        "A proprietary hosted commerce platform would have been faster to stand up but weaker for product data control, integrations and technical SEO. A theme-only refresh would not have fixed discovery, events or fulfillment. Deferring SEO until after launch would have meant remediating pages one by one.",
      choice:
        "WooCommerce for ownership and extensibility; Defend / Adapt / Defer decisioning so critical search, migration, accessibility and commerce requirements stayed non-negotiable while creative direction remained the client’s; build SEO into publishing templates and plugins rather than as a post-launch checklist.",
      implementation:
        "Turned audit findings into IA: retired the beverage-list pattern for a real catalogue; elevated locations and menus for local discovery; gave The Beverage Factory wholesale operation structured presence without collapsing brand identity. Designed intent-driven page types (home, locations/menus, events, catalogue, wholesale). Implemented multi-origin DNS so the redesigned marketing homepage could be served from the commerce deployment with careful cross-domain navigation, indexation and sitemaps. Shipped venue/event publishing with Event structured data, Trexity delivery automation and Shippo shipping rules. Fuzzy-matched old catalogue URLs to new products or the shop. Validated navigation, metadata, redirects, checkout and fulfillment together—including cases where caching/CDN choices could hurt dynamic commerce.",
      outcome:
        "August 2026 launch delivered commercial capabilities and architectural improvements in one phase. Later modernization phases were curtailed by budget; post-launch organic performance, conversion rates and long-term savings were not measured in my engagement. The return is delivered platform, IA and reusable publishing infrastructure—not an estimated traffic or revenue lift.",
    },
    blocks: [
      {
        type: "table",
        heading: "Business objectives → delivered outcomes",
        headers: ["Business objective", "Delivered outcome"],
        rows: [
          [
            "Organic acquisition",
            "Search-informed architecture, metadata, structured data and indexation improvements",
          ],
          [
            "Local discovery",
            "Greater prominence of locations, menus and hospitality experiences",
          ],
          [
            "Brand representation",
            "Retail, hospitality, events and wholesale reflected in IA",
          ],
          [
            "E-commerce",
            "40+ products and three fulfillment pathways",
          ],
          [
            "Publishing efficiency",
            "Programmatic events management and reusable templates",
          ],
          [
            "Long-term ownership",
            "Extensible commerce stack with less reliance on proprietary platforms",
          ],
        ],
      },
      {
        type: "steps",
        heading: "Defend · Adapt · Defer",
        items: [
          "Defend: search visibility, migration integrity, accessibility and reliable commercial functionality.",
          "Adapt: recommendations where another implementation still met the technical goal and stakeholder preference.",
          "Defer: valuable improvements that were not essential to launch or available budget.",
        ],
      },
      {
        type: "prose",
        heading: "Information architecture from SEO findings",
        body:
          "Search volume and existing rankings informed the redesign; they did not dictate it. Product discovery moved from a beverage list into a purchase-ready catalogue. Local pages gained structural weight for non-branded competition. Wholesale (The Beverage Factory) entered the IA as its own B2B story with cross-domain relationships handled deliberately.\\n\\nMigration treated redirects as launch work—including fuzzy matching from old catalogue URLs.",
      },
      {
        type: "prose",
        heading: "Supporting artifacts",
        body:
          "WordPress Venue Management and the WooCommerce–Trexity integration are public technical artifacts from this engagement. Read them as children of this case, not separate client wins.",
      },
    ],
  },
  {
    slug: "wordpress-venue-management",
    title: "WordPress Venue Management",
    year: "2025",
    eyebrow: "Programmatic publishing · Structured data",
    summary:
      "WordPress plugin for venues with recurring programmes: events, series, rule-based calendar fill, iCal export and Event structured data.",
    overview:
      "Venues with trivia nights, readings and seasonal calendars often publish the same dates as disconnected posts. This plugin models each date as an event, groups related dates into series and uses saved rules to fill the calendar ahead—so the public archive, iCal feed and Event markup stay aligned with how the programme actually works.",
    category: "tools",
    depth: "case-study",
    role: "Developer",
    context: "Programmatic publishing",
    status: "Public source code",
    technologies: ["PHP", "WordPress", "Structured data", "iCal", "JSON-LD"],
    capabilities: ["technical-search", "web-engineering"],
    featured: false,
    presentation: "compact",
    repository: "https://github.com/amandadr/wordpress-venue-management",
    outcomes: [
      "Reusable content model for events vs series",
      "Rule-based generation of upcoming dates",
      "Public archive, iCal download and Event structured data",
    ],
    caseStudy: {
      problem:
        "Recurring venue programmes required hand-building occurrences or relying on generic events plugins with opaque data shapes. Calendars drifted, archives were hard to trust and search markup was inconsistent.",
      constraints:
        "WordPress as the publishing environment, visitors who need a reliable public programme, and search-friendly Event markup without creating duplicate-content traps.",
      responsibility:
        "Designed the content model (events vs series), rule-based generation, archive behaviour, iCal export and Event structured data.",
      alternatives:
        "Manual posts per date do not scale. A separate calendar SaaS embeds poorly and splits ownership. Off-the-shelf plugins often hide the data model venues actually need.",
      choice:
        "A purpose-built plugin where each date is an event, related dates form a series, and a saved rule fills the calendar ahead—keeping publishing logic reusable.",
      implementation:
        "PHP plugin code models events and series, generates upcoming dates from rules, exposes an archive and iCal download, and emits Event structured data for eligible pages.",
      outcome:
        "A maintainable publishing pattern for venue programmes. The public repository documents the model; venue-specific content stays on client sites.",
    },
  },
  {
    slug: "eastward",
    title: "Eastward",
    headline: "A location-driven Next.js travel platform",
    editorialRank: 40,
    year: "2025",
    eyebrow: "Geographic content architecture · Next.js",
    summary:
      "Next.js guide to Eastern Prince Edward Island: communities, places and trip planning structured for discovery. Portfolio build—the inquiry form does not send mail.",
    overview:
      "Location-driven content is easy to flatten into undifferentiated lists. Eastward gives communities and places their own routes, so visitors can move from region to place.\n\nIt's a frontend and content-architecture demo: the inquiry form doesn't send mail.",
    category: "independent",
    depth: "case-study",
    role: "Developer",
    context: "Independent portfolio build",
    status: "Live demo",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    capabilities: ["web-engineering"],
    featured: false,
    presentation: "compact",
    liveUrl: "https://eastward.amandadroy.com/",
    repository: "https://github.com/amandadr/eastward",
    outcomes: [
      "Typed geographic content model with community and place routes",
      "Contemporary App Router frontend suitable for indexable location content",
      "Demo scope labelled on the live site",
    ],
    caseStudy: {
      problem:
        "Eastern PEI needed a structure that helps people move from region to place. Flat list pages and brochure templates erase the geography that makes the content useful.",
      constraints:
        "Static-friendly Next.js architecture, labelled as a demo rather than an operating tourism business.",
      responsibility:
        "Full public site: information architecture, TypeScript models, pages and copy that state the project’s nature.",
      alternatives:
        "A CMS-backed tourism template fought the geography. A map-first SPA complicated indexing and maintenance. A single long scroll could not support place-level discovery.",
      choice:
        "Next.js with typed content and geographic IA so communities and places each get their own routes.",
      implementation:
        "App Router pages, TypeScript content structures and Tailwind UI. The inquiry form is presentational and does not send mail.",
      outcome:
        "A live demo of modern frontend work and location-driven content architecture.",
    },
  },
  {
    slug: "pcp-economic-dashboard",
    title: "Pictou County Partnership",
    year: "2026",
    eyebrow: "Business intelligence · Data architecture",
    summary:
      "Investor-facing Tableau dashboard translating public census, housing, economic and climate data into regional insights—with documented sourcing, update workflows and handoff for long-term ownership.",
    overview:
      "Regional partners needed a clearer view of economic indicators drawn from uneven public data—without losing methodological honesty or creating a dashboard nobody could maintain after handoff.\n\nTwo analytical constraints shaped the work: outdated census inputs and building a regional aggregate that did not map cleanly to an official Statistics Canada geography.",
    category: "professional",
    depth: "case-study",
    role: "Analyst / technical consultant",
    context: "Manny Roy Consulting",
    status: "Delivered",
    technologies: [
      "Tableau",
      "Census & public datasets",
      "Data architecture",
      "Documentation / handoff",
    ],
    capabilities: ["data-automation"],
    featured: false,
    presentation: "standard",
    engagementType: "consulting",
    deliveryStatus: "delivered",
    visibility: "public",
    mrcUrl: "https://www.mannyroy.com/case-studies/pcp-economic-dashboard/",
    outcomes: [
      "Investor-facing Tableau dashboard over shaped public data",
      "Documented sourcing, update workflows and client handoff",
      "Method explicit about census lag and non-standard regional aggregation",
    ],
    caseStudy: {
      problem:
        "Stakeholders needed usable views of regional economic indicators. Raw public datasets were too complex—and too uneven—to drop straight into charts.",
      constraints:
        "Public sources with quality gaps (including outdated census data), a regional footprint that did not match an official Statistics Canada geography, partnership communication needs and a deliverable that remained maintainable after handoff.",
      responsibility:
        "Data modelling and dashboard construction in Tableau, plus explaining constraints and method so the partnership could trust what the visuals claimed.",
      alternatives:
        "Static PDF reports go stale. A custom web app exceeded the engagement. Spreadsheet dumps were not decision-ready. Ignoring geography mismatch would have produced false precision.",
      choice:
        "Tableau as the presentation layer over a carefully shaped dataset, with documented assumptions about sourcing, freshness and regional aggregation.",
      implementation:
        "Structured census, housing, economic and climate inputs; validated joins and calculations; documented update workflows; and oriented the dashboard narrative to partnership questions rather than decorative charts.",
      outcome:
        "A usable economic dashboard with documented sourcing, update workflows and ownership built for the client.",
    },
    blocks: [
      {
        type: "prose",
        heading: "Defining a region that does not officially exist",
        body:
          "Stakeholders wanted a North Shore comparison that Statistics Canada does not publish as a single geography. Rather than substitute a nearby official boundary, I worked with Pictou County Partnership to define the region they needed, then aggregated five county-level datasets with consistent definitions so the comparison stayed honest.",
      },
      {
        type: "prose",
        heading: "Designing around the census cycle",
        body:
          "The most authoritative census inputs available during development were from 2021—too stale to present as a permanently current snapshot. The data layer, documentation and handoff assumed future refreshes, including expected new census availability in 2027, so the dashboard could be updated without a rebuild.",
      },
    ],
    editorialRank: 7,
  },
  {
    slug: "manny-roy-consulting",
    title: "Manny Roy Consulting",
    year: "2025–2026",
    eyebrow: "Content systems · SEO/GEO research",
    summary:
      "mannyroy.com as a technical project: custom Ghost theme, structured knowledge base and ongoing SEO/GEO research.",
    overview:
      "The consulting site is also a working environment for SEO and AI-search research. It holds services, case studies and a structured knowledge base spanning 13 technical topic collections and 200+ glossary entries—exploring semantic content organization, entity relationships, internal linking and organic discoverability.\n\nIt shares a design language with this portfolio but does a different job: reassure clients and publish research, not archive hiring evidence. The sibling-site decisions are documented in the portfolio case study. The live stack remains the custom Ghost theme; a Next.js rebuild stays optional until the editorial system needs it.",
    category: "professional",
    depth: "case-study",
    role: "Designer / developer / publisher",
    context: "Own consulting platform",
    status: "Live",
    technologies: [
      "Ghost",
      "Handlebars",
      "JavaScript",
      "Technical SEO",
      "GEO research",
      "Structured content",
    ],
    capabilities: ["web-engineering", "applied-ai-geo", "technical-search"],
    featured: false,
    presentation: "standard",
    liveUrl: "https://www.mannyroy.com/",
    repository: "https://github.com/amandadr/mrc-ghost-custom",
    outcomes: [
      "13 technical topic collections and 200+ glossary entries",
      "Custom theme with documented design system and SEO plumbing",
      "Living lab for semantic architecture and AI-search discoverability",
    ],
    caseStudy: {
      problem:
        "Consulting needed a site that could hold services, case studies, glossary and research without becoming a generic brochure—or an unmaintainable custom CMS.",
      constraints:
        "Editorial workflow, accessibility and performance expectations, and a design system that stays coherent as content grows.",
      responsibility:
        "Theme architecture, design tokens, information architecture, SEO plumbing and publishing patterns for glossary collections and case studies. Ongoing GEO/AEO research published through the knowledge base.",
      alternatives:
        "Stock Ghost themes fought the IA. Webflow locked content models. Jumping straight to Next.js before the content system was proven would have slowed publishing research.",
      choice:
        "A custom Ghost theme (ghost-custom) with a documented design system and structured collections for durable technical content.",
      implementation:
        "Handlebars templates, CUBE-informed CSS, component partials, sitemap and metadata discipline, and content models for writing, case studies and glossary terms organized into topical collections.",
      outcome:
        "A live consulting site that doubles as a content and SEO laboratory—with a public theme repository and a knowledge base large enough to test entity and internal-linking hypotheses in production.",
    },
    headline: "A consulting site that is also a design system and research lab",
    editorialRank: 9,
    relatedProjectSlugs: ["this-portfolio"],
    blocks: [
      {
        type: "table",
        heading: "What the platform is built from",
        headers: ["Area", "Evidence"],
        rows: [
          ["Design system", "Tokens, semantic colour roles and CUBE-informed CSS"],
          ["Composition", "Shared layout primitives and responsive partials"],
          ["CMS architecture", "Ghost routes, collections and Handlebars templates"],
          ["Content architecture", "13 topic collections and 200+ glossary entries"],
          ["Accessibility", "Design requirements and documented testing expectations"],
          ["Maintainability", "Component fixtures, theme docs and editorial workflows"],
          ["GEO research", "Hypotheses published through the knowledge base on the live site"],
        ],
      },
    ],
  },
  {
    slug: "organized-chaos-arts",
    title: "Organized Chaos Arts",
    year: "2026",
    eyebrow: "Full-stack architecture · Membership platform",
    summary:
      "In-progress membership platform on Next.js, Sanity, Supabase and Stripe for an arts co-operative—frontend, CMS, database and payments on one architecture.",
    overview:
      "As co-founder and developer, I am building the public site and application foundation for Organized Chaos Arts: structured CMS content, design tokens and the path to membership, auth and billing.\n\nThe goal is a platform that can absorb ambitious co-operative requirements without a rewrite when membership work lands.",
    category: "professional",
    depth: "case-study",
    role: "Co-founder / developer",
    context: "Organization platform",
    status: "In progress · Public site live",
    technologies: ["Next.js", "TypeScript", "Sanity", "Supabase", "Stripe", "Tailwind CSS"],
    capabilities: ["web-engineering"],
    liveUrl: "https://organizedchaosarts.ca/",
    repository: "https://github.com/amandadr/organized-chaos-arts",
    outcomes: [
      "Public Next.js site with documented content model and design tokens",
      "Architecture planned for Supabase and Stripe membership flows",
      "Structure-first approach so later auth and billing do not force a redesign",
    ],
    caseStudy: {
      problem:
        "An arts co-operative needed a digital home that could grow into membership, payments and member services—not a brochure that would be thrown away when those features arrived.",
      constraints:
        "Limited early scope, need for editorial control via CMS, and future requirements for database-backed membership and Stripe billing.",
      responsibility:
        "Frontend architecture, Sanity content model, design tokens and planning the integration path for Supabase and Stripe.",
      alternatives:
        "A static marketing site would stall membership. An off-the-shelf membership SaaS would fight custom content and co-operative workflows.",
      choice:
        "Next.js and Sanity for the public layer, with Supabase and Stripe planned into the architecture so membership can land on existing structure.",
      implementation:
        "Shipped public pages and a written content model first. Design tokens and TypeScript patterns keep later application work consistent with the marketing site.",
      outcome:
        "A live public presence and an application architecture ready for membership work—without pretending billing is finished before it is.",
    },
  },
  {
    slug: "apec-site",
    title: "All Points East Campground",
    year: "2025",
    summary:
      "Public Next.js rebuild of the campground marketing site: bilingual content, Keystatic editing and intentional SEO basics—booking truth stays in a separate system.",
    overview:
      "The public brochure site replaces a Wix property with a bilingual Next.js front end and Keystatic-managed content. Reservations remain a separate operations system so marketing pages can stay static, indexable and editable without owning booking state.",
    category: "professional",
    depth: "project",
    role: "Developer",
    context: "Client marketing site",
    status: "In development",
    technologies: ["Next.js", "Keystatic", "TypeScript", "SEO basics"],
    capabilities: ["web-engineering", "technical-search"],
    decisionNote:
      "Separating public marketing from reservations keeps the brochure site deployable and bilingual without coupling it to private booking workflows.",
  },
  {
    slug: "apec-reservations",
    title: "All Points East Reservations",
    year: "2025",
    summary:
      "Internal operations hub for campground reservations—command journal, inventory and staff workflows bounded away from the public site.",
    overview:
      "Campground operations need a reliable place for blocks, rates, inquiries and booking mode—not a marketing CMS. This app holds that operational truth while the public site stays focused on discovery and conversion content.",
    category: "professional",
    depth: "project",
    role: "Developer",
    context: "Internal operations software",
    status: "Private operations app",
    technologies: ["TypeScript", "Google Sheets", "Command journal"],
    capabilities: ["data-automation", "web-engineering"],
    decisionNote:
      "Staff auth, environment configuration and operational internals remain private; the public description covers the problem boundary with the marketing site.",
  },
  {
    slug: "macmillan-search-practice",
    title: "MacMillan Search Practice",
    headline: "Agency technical SEO across SaaS, marketplace and enterprise accounts",
    editorialRank: 15,
    year: "2024–2025",
    eyebrow: "Agency technical SEO · Automation",
    summary:
      "Technical SEO, automation and organic growth across B2B SaaS, marketplace, AI and enterprise accounts—including audits, migrations and content architecture.",
    overview:
      "At MacMillan Search I was promoted from Automation Engineer to SEO Specialist. The work combined technical audits, search performance analysis, client collaboration and internal tooling across accounts that ranged from thousands to tens of thousands of URLs.\n\nAlongside delivery, I contributed to tracking and revenue-attribution conversations—reading paid and organic acquisition together in GA4, Search Console and BI-style reporting so SEO priorities reflected what the measurement stack could actually support.\n\nContent architecture, Webflow implementation, enterprise consolidation strategy and The B2B SEO editorial channel were part of the same tenure. Flagship outcomes have their own pages; those supporting workstreams are summarized below.",
    category: "professional",
    depth: "case-study",
    role: "SEO Specialist (promoted from Automation Engineer)",
    context: "MacMillan Search · April 2024–June 2025",
    status: "Employment experience",
    code: "WORK / 007",
    technologies: [
      "Technical SEO",
      "JavaScript SEO",
      "Python",
      "GSC",
      "Ahrefs",
      "Screaming Frog",
      "Next.js recommendations",
      "Content architecture",
      "Webflow",
      "Technical writing",
    ],
    capabilities: ["technical-search", "data-automation", "applied-ai-geo"],
    engagementType: "agency",
    deliveryStatus: "delivered",
    visibility: "anonymized",
    relatedProjectSlugs: [
      "marketplace-rendering-architecture",
      "b2b-saas-organic-growth",
      "enterprise-migration-qa",
      "editorial-workflow-automation",
      "technical-audit-methodology",
      "seo-rankings-report",
    ],
    outcomes: [
      "50+ technical SEO audits with prioritized implementation recommendations",
      "Delivery across concurrent accounts including multi-site portfolios at thousand- to tens-of-thousands URL scale",
      "Content architecture, Webflow CMS delivery, consolidation strategy and in-house B2B editorial ownership",
      "Promotion from Automation Engineer into SEO Specialist delivery",
      "Reusable internal tooling and QA processes across diverse architectures",
    ],
    caseStudy: {
      problem:
        "SaaS, marketplace and enterprise clients needed technical SEO that scaled beyond one-off audits—especially where JavaScript rendering, large URL inventories and migration risk were involved.",
      constraints:
        "Agency delivery timelines, shared tooling, client communication expectations and the need for automation that other specialists could reuse.",
      responsibility:
        "Technical auditing; automation development; organic growth initiatives; stakeholder reporting; QA processes; and collaboration with clients, developers and content teams after promotion into the SEO Specialist role.",
      alternatives:
        "Fully manual audits do not scale. Opaque black-box tools are hard to defend to developers. Waiting for headcount instead of tooling leaves quality inconsistent across accounts.",
      choice:
        "Pair rigorous audit practice with maintainable automation and clear implementation roadmaps—so findings become work developers can schedule.",
      implementation:
        "Audits covering crawlability, rendering, indexation and performance; Python reporting against GSC; migration URL mapping and post-launch crawling; and content frameworks that connect search intent to site architecture. Concurrent enterprise and multi-location portfolios meant template-level findings mattered more than page-by-page edits—crawl budgets, shared components and stakeholder reporting had to work at thousand- to tens-of-thousands URL scale.",
      outcome:
        "Prioritized recommendations across diverse architectures, measurable SaaS organic growth, clean migration QA evidence and reusable tooling.",
    },
    blocks: [
      {
        type: "prose",
        heading: "Working at portfolio scale",
        body:
          "Several accounts were multi-site or multi-location properties where the interesting risk lived in shared templates, faceted paths and incomplete internal linking—not in any single URL. The useful response was the same loop documented in the audit methodology: investigate at crawl scale, prioritize what engineering can actually schedule, and report what still needs work separately from what already passed.\\n\\nConcrete investigations with stronger evidence live on Marketplace rendering and Enterprise migration QA. Organic growth measurement lives on B2B SaaS client and SEO Rankings Report. Editorial automation with a clear throughput metric lives on Human-reviewed AI editorial automation.",
      },
      {
        type: "table",
        heading: "Content, CMS and editorial work folded into this practice",
        caption: "Former standalone pages redirected here—kept as workstreams, not separate case studies",
        headers: ["Workstream", "What I delivered", "Status"],
        rows: [
          [
            "AI SaaS content architecture",
            "18-page pillar-and-cluster framework tying search intent and product capabilities to a publishing roadmap (DataForSEO, Sitebulb, PageSpeed)",
            "Recommendation",
          ],
          [
            "Entertainment-data consolidation",
            "Keyword, competitor and share-of-voice research turned into editorial direction, internal-linking standards and a film/TV subdomain proposal",
            "Recommendation",
          ],
          [
            "Webflow platform work",
            "SEO-driven architecture and UI/UX improvements implemented inside Webflow and its custom theme for an AI software marketing site",
            "Delivered",
          ],
          [
            "The B2B SEO",
            "Owned topic planning, research, writing and editing for MacMillan Search’s in-house newsletter and blog for marketers and SEO practitioners",
            "Retired with the engagement",
          ],
        ],
      },
      {
        type: "prose",
        heading: "Why these are not separate case studies",
        body:
          "Each workstream was real client or agency delivery. None yet has the artifacts, measurement detail or decision narrative that the flagship MacMillan pages carry. Until that evidence exists, they sit here as part of the practice—so the portfolio does not invent depth by multiplying thin pages.",
      },
    ],
  },
  {
    slug: "woo-trexity",
    title: "WooCommerce to Trexity",
    year: "2025",
    summary:
      "WordPress plugin that books a Trexity delivery after an eligible WooCommerce order is paid, writing shipment data or skip reasons back to the order.",
    overview:
      "Ops staff need to know why an order did or did not create a delivery. The plugin checks cart and shipping method eligibility, skips duplicates and records shipment IDs, tracking or skip reasons on the order.",
    category: "tools",
    depth: "project",
    role: "Developer",
    context: "E-commerce integration",
    status: "Public source code",
    technologies: ["PHP", "WordPress", "WooCommerce"],
    capabilities: ["web-engineering", "data-automation"],
    repository: "https://github.com/amandadr/woo-trexity-plugin",
    decisionNote:
      "Idempotent submission and explicit skip reasons matter more than a clever UI—fulfillment failures should be visible on the order.",
  },
  {
    slug: "rfp-finder",
    title: "Canadian AI-Driven RFP Finder",
    year: "2025",
    summary:
      "Python CLI for Canadian public-sector tenders: fetch CanadaBuys notices, track amendments and score against a business profile with explainable model rankings.",
    overview:
      "Public procurement notices move quickly and amendments matter. This CLI keeps a local record, scores opportunities against a business profile and keeps model-assisted rankings human-readable so scoring never becomes a black box.",
    category: "tools",
    depth: "project",
    role: "Developer",
    context: "Independent tool",
    status: "Public source code",
    technologies: ["Python", "SQLite", "LLM APIs"],
    capabilities: ["data-automation", "applied-ai-geo"],
    repository: "https://github.com/amandadr/rfp-finder",
    decisionNote:
      "When a model helps rank a notice, the reason remains something you can read and challenge.",
  },
  {
    slug: "this-portfolio",
    title: "This portfolio",
    headline: "Building a personal brand through shared design language",
    editorialRank: 8,
    year: "2026",
    code: "BUILD / 001",
    eyebrow: "Independent build · Design systems",
    summary:
      "amandadroy.com and mannyroy.com share a design language and diverge on purpose: one site is evidence for hiring conversations; the other is a consultancy built for client trust—and both stay maintainable on stacks chosen for how each site needs to change.",
    overview:
      "I run two public sites under one personal brand. mannyroy.com is the consultancy: services, case studies and a structured knowledge base for people deciding whether to hire me for a project. amandadroy.com is the practitioner portfolio: decisions, constraints and outcomes for people deciding whether to hire me onto a team.\\n\\nThey should feel designed by the same person. They should not feel like the same website with different copy.",
    category: "independent",
    depth: "case-study",
    role: "Designer / developer",
    context: "Personal brand · portfolio + consultancy",
    status: "Live",
    technologies: [
      "Next.js",
      "TypeScript",
      "Static export",
      "GitHub Pages",
      "CUBE CSS",
      "IBM Plex",
      "Ghost (MRC)",
    ],
    capabilities: ["web-engineering", "technical-search"],
    featured: false,
    presentation: "flagship",
    engagementType: "independent",
    deliveryStatus: "live",
    visibility: "public",
    relatedProjectSlugs: ["manny-roy-consulting"],
    liveUrl: "https://amandadroy.com/",
    repository: "https://github.com/amandadr/amandadroy-com",
    outcomes: [
      "Sibling sites with shared foundations and distinct art direction",
      "Static Next.js + GitHub Pages portfolio for fast deploys and plain-HTML case studies",
      "Typed project catalogue with content validation in the build",
    ],
    caseStudy: {
      problem:
        "One personal brand needed two trustworthy public faces: a consultancy that reassures business stakeholders, and a portfolio that lets technical hiring managers inspect real work. Reusing one theme wholesale would blur those jobs; inventing two unrelated brands would waste equity already earned on mannyroy.com.",
      constraints:
        "Existing MRC palette, typography and CUBE-informed layout primitives; different audiences and conversion goals; limited time to maintain two stacks; portfolio content that must stay easy to update as case studies deepen.",
      responsibility:
        "Define how the sites relate, what they share, what they deliberately change, and which stack each site should run on—including implementing this Next.js portfolio.",
      alternatives:
        "One site for everything (recruiters and clients fight for homepage attention). Two unrelated visual systems (brand equity resets). Hosting the portfolio on a long-lived Node server or a visual CMS (more moving parts than the publishing cadence needs).",
      choice:
        "Treat the sites as sibling identities: share primitives and standards; change colour dominance, information density and narrative structure. Run the portfolio as a statically exported Next.js app on GitHub Pages so updates are a git push and every case study is plain, cacheable HTML.",
      implementation:
        "Ported the shared DNA—cream/paper/ink/olive/maroon, IBM Plex, spacing scale, stack/cluster/split primitives, accessibility and reduced-motion rules—into a portfolio theme that uses a paper masthead, stronger ink typography and olive as a secondary accent instead of MRC’s warmer marketing rhythm. Project content lives in typed TypeScript modules validated at build time. `next export`-style static output deploys with gh-pages; trailing-slash URLs and unique `/work/[slug]/` paths keep case studies shareable and indexable.",
      outcome:
        "Two sites that read as one maker. Recruiters can stay on amandadroy.com; consulting inquiries route to mannyroy.com without either experience apologizing for the other.",
    },
    blocks: [
      {
        type: "table",
        heading: "How the two sites are organized to work together",
        headers: ["Dimension", "mannyroy.com", "amandadroy.com"],
        rows: [
          ["Job", "Can I trust you with our business problem?", "How do you think, build and contribute?"],
          ["Audience", "Owners, marketers, operators", "Hiring managers, engineers, technical peers"],
          ["Proof", "Services, client outcomes, knowledge base", "Case studies, metrics, source links, lab work"],
          ["Emotional goal", "Confidence and reassurance", "Respect and intellectual curiosity"],
          ["Reading mode", "Guided discovery", "Self-directed exploration"],
          ["Primary conversion", "Consulting inquiry", "Interview or professional conversation"],
          ["Stack", "Ghost + custom theme (editorial CMS)", "Static Next.js on GitHub Pages"],
        ],
      },
      {
        type: "table",
        heading: "Shared design DNA vs deliberate divergence",
        headers: ["Share", "Change"],
        rows: [
          ["Colour primitives (cream, paper, ink, olive, maroon, mustard)", "Which colours dominate and where they appear"],
          ["IBM Plex Serif / Sans / Mono", "Typographic hierarchy and density"],
          ["Spacing scale and CUBE layout primitives", "Page templates and section rhythm"],
          ["Accessibility, semantic HTML, 72ch prose, reduced motion", "Information scent, navigation and CTAs"],
          ["Voice: clear, specific, low-jargon", "Tone: approachable consultancy vs precise practitioner"],
        ],
      },
      {
        type: "prose",
        heading: "Why static Next.js on GitHub Pages",
        body:
          "This portfolio changes when I deepen a case study or fix copy—not when a visitor logs in. A statically exported Next.js app matches that cadence: TypeScript and React for structure during development, plain HTML/CSS/JS in `out/` for production.\\n\\nGitHub Pages keeps hosting close to the repository. `npm run deploy` builds, validates content and publishes the `out/` directory to the `gh-pages` branch. There is no application server to patch, no cold start and no runtime database for pages that are already known at build time. Performance stays a property of the files and the CDN edge, which is the right default for a résumé-adjacent site that should load cleanly on a recruiter’s phone between meetings.\\n\\nStatic export also forces honesty in the information architecture. Every project needs a stable URL, a summary and enough substance to justify a page—because there is no soft 404 behind a client router. Content validation in the build fails the deploy if a featured case study is missing required sections.",
      },
      {
        type: "prose",
        heading: "Why Ghost stays on the consultancy",
        body:
          "mannyroy.com publishes glossary entries, topic collections and services on a schedule that benefits from a real CMS. Ghost fits that editorial loop. The portfolio does not need authors, drafts or membership—it needs a typed catalogue of work I control in git. Keeping those jobs on different stacks avoids forcing either site into the other’s publishing model.\\n\\nA Next.js rebuild of MRC remains an option later. Shipping it before the content system was proven would have slowed the research publishing the consultancy is for.",
      },
      {
        type: "steps",
        heading: "What “shared design language” means in practice here",
        items: [
          "Same foundations: tokens, type families, spacing, layout primitives, a11y rules.",
          "Different art direction: MRC warms the canvas; the portfolio stays paper-and-ink with olive accents.",
          "Different IA: MRC guides toward services and inquiries; this site indexes evidence by discipline.",
          "Clear handoff: consulting CTAs point to mannyroy.com; hiring CTAs stay on email, LinkedIn and case studies.",
          "Same maintenance ethic: documented tokens, compositional CSS, no one-off mystery layouts.",
        ],
      },
    ],
  },
  {
    slug: "hyrule-merchant",
    headline: "Programmatic e-commerce architecture",
    editorialRank: 50,
    title: "Hyrule Merchant",
    year: "2025",
    summary:
      "Noncommercial Hyrule shop and field guide. Compendium API snapshot validated at build time; invented prices stay out of source data.",
    overview:
      "An Astro experiment in build-time data validation and content separation: third-party compendium data is checked at build, while fictional commerce data stays isolated. Not affiliated with Nintendo; nothing is for sale.",
    category: "lab",
    depth: "project",
    role: "Developer",
    context: "Experiment",
    status: "Lab · Live demo",
    technologies: ["Astro", "TypeScript"],
    capabilities: ["web-engineering", "applied-ai-geo"],
    lab: true,
    liveUrl: "https://merchant.amandadroy.com/",
    repository: "https://github.com/amandadr/hyrule-merchant",
    decisionNote:
      "Build-time validation keeps third-party data honest; fictional commerce stays clearly noncommercial.",
  },
  {
    slug: "newfie",
    title: "Newfie",
    year: "2025",
    summary:
      "Image-led Next.js theme experiment exploring heavy media layouts and performance trade-offs.",
    overview:
      "A place to try image-forward composition and Tailwind-driven layout without tying those choices to production project pages.",
    category: "lab",
    depth: "project",
    role: "Developer",
    context: "Theme experiment",
    status: "Lab · In progress",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    capabilities: ["web-engineering"],
    lab: true,
    repository: "https://github.com/amandadr/newfie-portfolio",
    decisionNote:
      "Theme experiments stay separate so heavy media layouts do not reshape how case studies are presented.",
  },
  {
    slug: "home-camera-pipeline",
    title: "Home camera pipeline",
    year: "2025",
    summary:
      "Local bird-feeder detection pipeline with Frigate-oriented recording and an Apple Silicon detector path.",
    overview:
      "A home lab for on-device detection and recording without cloud subscriptions—described without hostnames, camera addresses or access details.",
    category: "lab",
    depth: "project",
    role: "Developer",
    context: "Home lab",
    status: "Lab · Private deployment",
    technologies: ["Frigate", "ONNX", "Apple Silicon", "go2rtc"],
    capabilities: ["data-automation", "applied-ai-geo"],
    lab: true,
    decisionNote:
      "Local inference and redacted networking details keep the architecture teachable without exposing the home setup.",
  },
  {
    slug: "petome",
    title: "Petome",
    year: "2023",
    summary:
      "Visual novel built to deepen React state, reducers, hooks and asynchronous data handling.",
    category: "archive",
    depth: "project",
    role: "Developer",
    context: "Early work",
    status: "Archive · Live",
    technologies: ["React", "Ruby on Rails", "PostgreSQL"],
    capabilities: ["web-engineering"],
    liveUrl: "https://petome.amandadroy.com/",
    repository: "https://github.com/amandadr/petome",
    decisionNote: "Learning project focused on state management and play-loop clarity.",
  },
  {
    slug: "simple-weather",
    title: "Simple Weather",
    year: "2024",
    summary:
      "Small Vue weather app using OpenWeatherMap for current conditions and a short forecast.",
    category: "archive",
    depth: "project",
    role: "Developer",
    context: "Early work",
    status: "Archive · Live",
    technologies: ["Vue", "JavaScript", "CSS"],
    capabilities: ["web-engineering"],
    liveUrl: "https://weather.amandadroy.com/",
    repository: "https://github.com/amandadr/simple-weather",
    decisionNote: "First Vue project with a deliberately small scope.",
  },
  {
    slug: "lift-off",
    title: "Lift Off",
    year: "2024",
    summary:
      "Gym calculators for plate math and related helpers so platform time stays on lifting.",
    category: "archive",
    depth: "project",
    role: "Developer",
    context: "Early work",
    status: "Archive · Live",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    capabilities: ["web-engineering"],
    liveUrl: "https://lift.amandadroy.com/",
    repository: "https://github.com/amandadr/lift-off",
    decisionNote: "Utility app prioritizing speed of use over feature breadth.",
  },
  {
    slug: "hyrule-compendium",
    title: "Hyrule Compendium",
    year: "2024",
    summary:
      "React SPA for browsing Breath of the Wild compendium data, with a Lambda-hosted Python fuzzy search.",
    category: "archive",
    depth: "project",
    role: "Developer",
    context: "Early work",
    status: "Archive · Live",
    technologies: ["React", "Python", "AWS Lambda", "MUI"],
    capabilities: ["web-engineering", "data-automation"],
    liveUrl: "https://hyrule.amandadroy.com/",
    repository: "https://github.com/amandadr/hyrule-compendium",
    decisionNote:
      "Combined a public API with a small serverless search function to explore full-stack glue.",
  },
];

export const projects: Project[] = [
  ...agencyEngagements,
  ...practiceEngagements,
  ...catalog,
].map(withContext);

export const categoryLabels: Record<Project["category"], string> = {
  professional: "Professional work",
  tools: "Tools & infrastructure",
  independent: "Independent builds",
  lab: "Lab",
  archive: "Archive",
};

export const categoryCodes: Record<Project["category"], string> = {
  professional: "WORK",
  tools: "TOOL",
  independent: "BUILD",
  lab: "LAB",
  archive: "ARCH",
};

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Journal-style identifier, e.g. TOOL / 001 */
export function getProjectCode(project: Project): string {
  if (project.code) return project.code;
  const peers = projects.filter((item) => item.category === project.category);
  const index = peers.findIndex((item) => item.slug === project.slug) + 1;
  return `${categoryCodes[project.category]} / ${String(index).padStart(3, "0")}`;
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
}

/** Homepage selected-work set (spec §4.1). */
export function getHomeSelectedWork(): Project[] {
  const preferred = [
    "good-robot-brewing",
    "b2b-saas-organic-growth",
    "seo-rankings-report",
    "editorial-workflow-automation",
  ];
  return preferred
    .map((slug) => getProject(slug))
    .filter((project): project is Project => Boolean(project));
}

export function getProjectsByExperience(experienceId: ExperienceId): Project[] {
  return projects.filter((project) => project.experienceId === experienceId);
}

export function getProjectsByFocus(focus: FocusId): Project[] {
  return projects.filter((project) => project.focus?.includes(focus));
}

/** Default Work directory: professional engagements and artifacts (no lab/archive). */
export function getProfessionalWorkProjects(): Project[] {
  return getWorkIndexProjects().filter((project) => {
    if (project.slug === "macmillan-search-practice") return false;
    if (project.lab || project.category === "lab" || project.category === "archive") {
      return false;
    }
    if (project.experienceId === "lab") return false;
    return true;
  });
}

export function getProjectsByCapability(
  capabilityId: Project["capabilities"][number],
): Project[] {
  return projects.filter((project) => project.capabilities.includes(capabilityId));
}

export function getLabProjects(): Project[] {
  return projects.filter((project) => project.lab || project.category === "lab");
}

export function getProjectsByCategory(category: Project["category"]): Project[] {
  return projects.filter((project) => project.category === category);
}

export function getWorkIndexProjects(): Project[] {
  return projects
    .filter((project) => project.category !== "lab")
    .slice()
    .sort((a, b) => {
      const rankA = a.editorialRank ?? (a.featured ? (a.featuredRank ?? 50) + 10 : 200);
      const rankB = b.editorialRank ?? (b.featured ? (b.featuredRank ?? 50) + 10 : 200);
      if (rankA !== rankB) return rankA - rankB;
      return a.title.localeCompare(b.title);
    });
}
