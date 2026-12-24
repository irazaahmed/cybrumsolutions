/**
 * Content for the dedicated service landing pages under /services/[slug].
 * Each page targets its own search intent (the homepage stays the brand page),
 * so titles, descriptions, and body copy here carry the keywords.
 */

export type ServiceFaq = { question: string; answer: string };

export type ServicePage = {
  slug: string;
  /** Browser tab / SERP title, kept under ~60 chars. */
  metaTitle: string;
  /** SERP description, kept under ~160 chars. */
  metaDescription: string;
  name: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** What this service covers, rendered as titled bullets. */
  offerings: { title: string; description: string }[];
  /** Concrete situations this service solves, rendered as a checklist. */
  useCases: string[];
  /** Short paragraph block under "How delivery works". */
  delivery: string[];
  faqs: ServiceFaq[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "ai-automation",
    metaTitle: "AI Automation Agency in Pakistan | AI Agents",
    metaDescription:
      "AI automation agency in Pakistan building AI agents and automated workflows that run real business processes end to end, for clients in Pakistan and worldwide.",
    name: "Automation & AI Agents",
    eyebrow: "Primary service",
    h1: "AI automation agency in Pakistan: AI agents that run your workflows",
    intro:
      "Cybrum Solutions is an AI automation agency that builds AI agents and automated pipelines around your actual workflow. Repetitive tasks, handovers, follow-ups, and decisions become systems that run on their own, in your environment, on accounts you own.",
    offerings: [
      {
        title: "Multi-agent systems",
        description:
          "Teams of specialized AI agents built on LangGraph and CrewAI that plan, use tools, and complete multi-step business processes without a human driving every step.",
      },
      {
        title: "Workflow automation with n8n",
        description:
          "Automated pipelines connecting your existing tools: email, WhatsApp, sheets, CRMs, and databases. Triggers, branching logic, and AI reasoning in one flow.",
      },
      {
        title: "Document and data processing",
        description:
          "Invoices, applications, reports, and inbound messages classified, extracted, and routed automatically with an audit trail you can inspect.",
      },
      {
        title: "Lead handling and follow-up",
        description:
          "Inquiries captured from forms, chat, and WhatsApp, qualified against your criteria, and pushed into your pipeline with notifications you control.",
      },
    ],
    useCases: [
      "A back-office task your team repeats every day that follows known rules",
      "Inquiries that go cold because follow-up depends on someone remembering",
      "Data moved by hand between two tools that both have APIs",
      "Reports assembled manually from the same sources every week",
      "A process that breaks whenever the one person who knows it is away",
    ],
    delivery: [
      "Every engagement starts with a free AI audit: we map the workflow, rank the automation opportunities by impact, and give an honest answer on what is worth building. Then the system is architected, built, and deployed into your environment, with documentation and a handover so you own everything.",
      "A focused single workflow usually ships in 1 to 2 weeks. Larger multi-agent systems run 4 to 8 weeks depending on integrations.",
    ],
    faqs: [
      {
        question: "What is AI workflow automation?",
        answer:
          "AI workflow automation combines triggers and integrations with AI reasoning, so a process like handling an inquiry, processing a document, or producing a report runs automatically instead of depending on someone doing it by hand. Unlike simple rule-based automation, AI steps can read, classify, and decide.",
      },
      {
        question: "Do I need AI agents or simple automation?",
        answer:
          "If the process follows fixed rules, simple automation with a tool like n8n is cheaper and more reliable. If steps need judgment, reading documents, or choosing between actions, an AI agent fits. The free audit tells you which one your workflow actually needs.",
      },
      {
        question: "What does AI automation cost?",
        answer:
          "A single automated workflow usually lands at a few hundred dollars. Multi-agent systems covering complete processes are quoted per project, typically in the low thousands. You get an exact scope and price from the free audit before committing.",
      },
    ],
  },
  {
    slug: "seo",
    metaTitle: "SEO Services in Pakistan & Karachi",
    metaDescription:
      "SEO services in Pakistan and Karachi: technical SEO, on-page, content, GEO and AEO. AI agents do the research and audits, and a human approves every change.",
    name: "SEO Services",
    eyebrow: "SEO · Agentic SEO",
    h1: "SEO services in Pakistan, run by AI agents and checked by a human",
    intro:
      "Cybrum Solutions is a Karachi-based SEO agency running SEO for businesses across Pakistan and abroad. AI agents handle the slow parts: keyword research and clustering, site crawls, content briefs, internal links, and schema checks. A person reviews every change before it goes live, and you see the results in your own Google Search Console.",
    offerings: [
      {
        title: "Technical SEO",
        description:
          "Crawling and indexing fixes, sitemaps and robots.txt, canonical tags, Core Web Vitals, redirects, and structured data, so Google can find, read, and trust every important page.",
      },
      {
        title: "Keyword research and content planning",
        description:
          "Keywords grouped into clusters by search intent, mapped to one page each so pages do not compete with each other, and turned into a content plan you can run month after month.",
      },
      {
        title: "On-page SEO and content",
        description:
          "Titles, headings, FAQs, internal links, and content briefs written for people first. AI drafts are edited by a human so nothing reads like mass-produced filler.",
      },
      {
        title: "GEO and AEO for AI search",
        description:
          "Clear answers, entity-rich pages, schema, and llms.txt so Google AI Overviews, ChatGPT search, and other AI tools can understand your business and cite it as a source.",
      },
    ],
    useCases: [
      "A website that gets almost no impressions in Google Search Console",
      "Pages that are live but not indexed, or indexed but ranking nowhere",
      "A blog with many posts and no clear keyword plan behind them",
      "A redesign or domain move that must not lose existing rankings",
      "Competitors showing up in AI answers while your business does not",
    ],
    delivery: [
      "Every engagement starts with a free audit of your site and Search Console data: what is broken, what is missing, and which keywords are realistic for you now. You get a written plan with priorities before any commitment.",
      "Technical fixes usually land in the first 2 to 4 weeks. Rankings take longer: for most sites the first clear movement shows in 3 to 6 months, and competitive keywords can take more. We report impressions, clicks, and indexed pages every month so the progress is visible either way.",
    ],
    faqs: [
      {
        question: "What do your SEO services include?",
        answer:
          "Technical SEO, keyword research and clustering, on-page optimization, content planning and writing, internal linking, schema markup, and GEO and AEO so AI search tools can cite you. The audit decides which of these your site needs first.",
      },
      {
        question: "How do AI agents make SEO better?",
        answer:
          "Agents are fast and consistent at research and checks: grouping thousands of keywords, crawling every page, and flagging schema or canonical problems. They are not trusted to publish on their own. A human reviews every change, because a wrong edit on a live site can cost rankings.",
      },
      {
        question: "How long does SEO take to show results?",
        answer:
          "Technical fixes can show in indexing within weeks. Ranking and traffic gains usually take 3 to 6 months and depend on your niche, competition, and starting point. Anyone promising guaranteed first-page rankings is not being honest.",
      },
      {
        question: "Do you build backlinks?",
        answer:
          "We earn links through useful content, real local and industry mentions, and outreach. We do not buy cheap or spammy links, because they risk a Google manual action that can wipe out your rankings.",
      },
    ],
  },
  {
    slug: "local-seo",
    metaTitle: "Local SEO Services in Pakistan | Google Maps",
    metaDescription:
      "Local SEO services and a local SEO agency for businesses in Karachi and across Pakistan: Google Business Profile, citations, reviews, and location pages.",
    name: "Local SEO",
    eyebrow: "Local SEO · Karachi",
    h1: "Local SEO services that help nearby customers find you on Google Maps",
    intro:
      "When someone nearby searches for what you sell, Google shows a map and three businesses. Local SEO is the work that gets you into that list. As a local SEO agency based in Karachi, Cybrum Solutions sets up and runs the pieces that matter: your Google Business Profile, consistent business details across the web, location pages on your site, local schema, and a steady flow of reviews you actually reply to.",
    offerings: [
      {
        title: "Google Business Profile setup and care",
        description:
          "Correct categories, services, hours, photos, and posts, with the profile linked to the right page on your site. We also embed your map listing so customers and Google see the same details everywhere.",
      },
      {
        title: "NAP consistency and citations",
        description:
          "Your business name, address, and phone number made identical across your site, directories, and social profiles, and listed on the local directories that matter for your industry.",
      },
      {
        title: "Location and service pages",
        description:
          "One strong page for your main city on the homepage and service pages, plus one page per extra city you serve, each with its own content instead of copied templates.",
      },
      {
        title: "Reviews and reputation",
        description:
          "A simple system for asking happy customers for Google reviews, and replies to every review, good or bad, written in your voice. No fake reviews, ever.",
      },
    ],
    useCases: [
      "Your business does not show in Google Maps for your own service in your area",
      "Competitors with worse service outrank you in the local pack",
      "Your phone number or address is different on different websites",
      "You have reviews but never reply to them, or have very few",
      "You serve several cities but your website only talks about one",
    ],
    delivery: [
      "We start with a free local audit: your Google Business Profile, how you appear in Maps for your main searches, your citations, your reviews, and your website's local pages. You get a ranked list of fixes and a plan.",
      "Profile and citation fixes usually take 2 to 4 weeks. Movement in the local pack depends on your distance to the searcher, your competition, and your reviews, so we track it every month and adjust instead of promising a fixed position.",
    ],
    faqs: [
      {
        question: "What is Local SEO?",
        answer:
          "Local SEO is the work that helps a business appear when people nearby search for its services, mainly in Google Maps and the local pack. It covers the Google Business Profile, consistent business details across the web, local pages on the website, local schema, and reviews.",
      },
      {
        question: "Do I need a website for Local SEO?",
        answer:
          "A Google Business Profile can rank without one, but a website with a strong page for each service and location gives Google far more to trust and gives customers a reason to call you instead of the next listing. Cybrum Solutions can build or fix that website as part of the work.",
      },
      {
        question: "Can you get my business to number one on Google Maps?",
        answer:
          "Nobody can promise a fixed Maps position, because the searcher's distance from you changes the results. What we can do is make your profile, website, citations, and reviews as strong as possible, then show you the results in monthly reports.",
      },
      {
        question: "Do you work with businesses outside Karachi?",
        answer:
          "Yes. Local SEO works the same way in any city in Pakistan, and for businesses abroad. We have built local service sites for markets outside Pakistan too, with service-area pages for each nearby town.",
      },
    ],
  },
  {
    slug: "ai-chatbots",
    metaTitle: "Custom AI Chatbot & Assistant Development",
    metaDescription:
      "Custom AI chatbots and assistants with memory, tools, and your real business knowledge. Website, WhatsApp, and internal assistants built end to end.",
    name: "Custom Chatbots & Assistants",
    eyebrow: "Service",
    h1: "Custom AI chatbots and assistants built on your real knowledge",
    intro:
      "Generic chatbot wrappers answer generically and fail on anything specific. Cybrum Solutions builds domain-specific AI assistants with memory, tool access, and your actual business knowledge, so they answer accurately, capture leads, and hand over to a human at the right moment.",
    offerings: [
      {
        title: "Website assistants that sell",
        description:
          "An assistant trained on your services, pricing logic, and FAQs that qualifies visitors and books the next step instead of just chatting.",
      },
      {
        title: "WhatsApp business assistants",
        description:
          "Assistants on the channel your customers in Pakistan and worldwide already use, handling inquiries, order status, and follow-ups around the clock.",
      },
      {
        title: "Internal knowledge assistants",
        description:
          "Retrieval-augmented (RAG) assistants over your documents, SOPs, and policies, so your team gets sourced answers instead of searching folders.",
      },
      {
        title: "Assistants with tools and memory",
        description:
          "Built on the Claude API with function calling: the assistant can look up live data, create records, and remember context across a conversation.",
      },
    ],
    useCases: [
      "The same customer questions answered manually many times a day",
      "Leads arriving at night and going cold before anyone replies",
      "Support that cannot scale without hiring another person",
      "Institutional knowledge locked in documents nobody can search",
      "A first chatbot attempt that gave generic or wrong answers",
    ],
    delivery: [
      "We start from your real conversations and documents, define what the assistant must answer and what it must never claim, and wire in escalation to a human. The assistant ships with guardrails, analytics on what users ask, and full handover of code and accounts.",
      "A production assistant typically takes 2 to 4 weeks, including knowledge preparation and testing against real questions.",
    ],
    faqs: [
      {
        question: "How is a custom chatbot different from a ChatGPT wrapper?",
        answer:
          "A wrapper forwards questions to a general model with no knowledge of your business, so answers are generic and sometimes wrong. A custom assistant is grounded in your documents and data, has defined boundaries, and can take actions like creating a lead or checking an order. It answers like a trained employee, not a search engine.",
      },
      {
        question: "Can the chatbot work on WhatsApp?",
        answer:
          "Yes. Assistants can run on your website, on WhatsApp through the Business API, or both with shared knowledge. For businesses in Pakistan, WhatsApp is usually the channel where an assistant pays for itself fastest.",
      },
      {
        question: "What happens when the chatbot does not know an answer?",
        answer:
          "It says so and escalates. Every assistant we ship has explicit boundaries: topics it must not guess on, and a handover path to a human with the conversation context attached. Wrong answers cost trust, so refusing gracefully is part of the design.",
      },
    ],
  },
  {
    slug: "web-development",
    metaTitle: "Web Development Company in Pakistan | Next.js",
    metaDescription:
      "Modern web development on Next.js: fast, SEO-ready websites and web apps built end to end, designed to convert visitors into inquiries.",
    name: "Web Development",
    eyebrow: "Service",
    h1: "Fast, modern websites and web apps built on Next.js",
    intro:
      "Your website is the first system clients judge you by. Cybrum Solutions builds fast, modern, conversion-focused websites and web applications on Next.js, with technical SEO, analytics, and a clear path from visitor to inquiry built in from day one.",
    offerings: [
      {
        title: "Company and marketing sites",
        description:
          "Premium, animated, SEO-ready sites that load fast and present your business seriously to local and international clients alike.",
      },
      {
        title: "Web applications and dashboards",
        description:
          "Custom portals, admin panels, and dashboards on Next.js, TypeScript, and Supabase, built to handle real data and real users.",
      },
      {
        title: "E-commerce storefronts",
        description:
          "Product catalogs, carts, and checkout flows with CMS-managed content, so your team updates the store without touching code.",
      },
      {
        title: "AI-ready by default",
        description:
          "Sites built so assistants, lead automation, and analytics plug in cleanly, because we build those systems too.",
      },
    ],
    useCases: [
      "A website that looks dated next to competitors you lose deals to",
      "Pages that load slowly and rank nowhere on Google",
      "A site that gets traffic but produces no inquiries",
      "A manual business process that should be a customer-facing portal",
      "A store or catalog the team cannot update without a developer",
    ],
    delivery: [
      "Every build covers the full path: architecture, design system, content structure, technical SEO (metadata, structured data, sitemaps), analytics, and deployment on Vercel. You get the repository, the accounts, and documentation, with no dependency on us to keep it running.",
      "A focused marketing site ships in 2 to 3 weeks; web applications are scoped per project after the free audit.",
    ],
    faqs: [
      {
        question: "Why Next.js instead of WordPress?",
        answer:
          "Next.js sites are faster, more secure, and rank better because performance and structured data are first-class. There are no plugins to patch and no theme lock-in. WordPress still fits content-heavy sites with non-technical editors, and the audit will say so honestly if that is your case.",
      },
      {
        question: "Is SEO included in web development?",
        answer:
          "Technical SEO is always included: metadata, Open Graph, structured data, sitemaps, performance, and clean semantics. Ongoing content SEO like writing articles is a separate engagement, but the site ships ready for it.",
      },
      {
        question: "Can you redesign an existing website?",
        answer:
          "Yes. Redesigns start the same way as new builds: an audit of what works, what loses visitors, and what the new site must do. Content and rankings you already have are preserved through redirects and matched page structure.",
      },
    ],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((s) => s.slug === slug);
}
