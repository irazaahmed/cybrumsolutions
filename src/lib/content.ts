/**
 * All website copy and structured content in one place.
 * Change wording here without touching component markup.
 */

export const hero = {
  eyebrow: "Agentic AI + SEO Company",
  headline: "AI agents that do the work, and SEO that gets you found.",
  sub: "Cybrum Solutions builds AI agents and automation that run real business workflows, and runs SEO and Local SEO with AI agents doing the research and audits while a human checks every change. Built, measured, and owned by you.",
  /** Keyword-rich support line under the hero copy: carries the local + service
   *  search intent (AI agents, SEO services, Local SEO in Karachi / Pakistan)
   *  without disturbing the brand headline. */
  keywordLine:
    "AI agents, SEO services, and Local SEO for businesses in Karachi, across Pakistan, and worldwide.",
} as const;

export const trustStrip = {
  label: "Built with the tools that power modern AI and search",
  tools: [
    "Claude API",
    "LangGraph",
    "CrewAI",
    "n8n",
    "MCP",
    "Google Search Console",
    "Schema.org",
    "Next.js",
    "Python",
  ],
} as const;

export type Stat = { value: string; label: string };

/**
 * Credibility strip shown in About. Every number here is real and defensible,
 * not marketing inflation. Reinforces the "one accountable partner" positioning.
 */
export const stats: Stat[] = [
  {
    value: "33",
    label: "Languages coordinated in a single AI-managed translation system",
  },
  {
    value: "8+ yrs",
    label: "Domain expertise bridging deep research and AI engineering",
  },
  {
    value: "1",
    label: "Accountable partner from architecture to deployment, no vendor juggling",
  },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  /** Dedicated landing page under /services. */
  href: string;
  primary?: boolean;
};

export const services: { heading: string; items: Service[] } = {
  heading: "What Cybrum Solutions Builds",
  items: [
    {
      id: "automation",
      title: "Automation & AI Agents",
      description:
        "Multi-agent systems and automated pipelines that handle real tasks end to end. Repetitive work, decisions, and processes turned into systems that run on their own. This is what we do best.",
      href: "/services/ai-automation",
      primary: true,
    },
    {
      id: "seo",
      title: "SEO Services",
      description:
        "Technical, on-page, and content SEO, plus GEO and AEO so AI search tools can cite you. AI agents handle research, audits, and briefs; a human approves every change.",
      href: "/services/seo",
    },
    {
      id: "local-seo",
      title: "Local SEO",
      description:
        "Google Business Profile, location pages, NAP consistency, citations, and review replies, so customers in your city find you in Maps and the local pack.",
      href: "/services/local-seo",
    },
    {
      id: "chatbots",
      title: "Custom Chatbots & Assistants",
      description:
        "Domain-specific assistants with memory, tools, and real knowledge, built for your business, not generic wrappers.",
      href: "/services/ai-chatbots",
    },
    {
      id: "web",
      title: "Web Development",
      description:
        "Fast, modern websites and web apps built on Next.js. Clean, conversion-focused, and ready to scale.",
      href: "/services/web-development",
    },
  ],
};

export type Differentiator = { title: string; description: string };

export const whyCybrum: { heading: string; items: Differentiator[] } = {
  heading: "Why Cybrum Solutions",
  items: [
    {
      title: "AI-Native, Not AI-Added",
      description:
        "AI is the foundation of how we build, not a feature bolted on at the end.",
    },
    {
      title: "End to End, One Partner",
      description:
        "From architecture to deployment, one accountable builder. No juggling multiple vendors.",
    },
    {
      title: "Systems That Actually Run",
      description:
        "We build automation that works in your real environment, not impressive demos that break in production.",
    },
  ],
};

export type ProcessStep = { number: string; title: string; description: string };

export const process: { heading: string; steps: ProcessStep[] } = {
  heading: "How We Work",
  steps: [
    {
      number: "01",
      title: "Understand",
      description:
        "We map your actual workflow: what takes time, what breaks, what repeats.",
    },
    {
      number: "02",
      title: "Architect",
      description:
        "A clear system design before any code. Tools, data flow, and structure defined upfront.",
    },
    {
      number: "03",
      title: "Build & Deploy",
      description:
        "The system is built, tested, and deployed into your real environment.",
    },
    {
      number: "04",
      title: "Refine",
      description:
        "Real usage data drives improvements. The system gets sharper over time.",
    },
  ],
};

/** Which stylized preview the project card renders (see ProjectVisual). */
export type ProjectVisualKind =
  | "chat"
  | "pipeline"
  | "graph"
  | "store"
  | "dashboard"
  | "profile"
  | "blog"
  | "bank"
  | "serp"
  | "map";

/** Filter groups on /work. A project can sit in more than one. */
export type ProjectTag = "AI" | "SEO" | "Web";

export const projectTags: { id: ProjectTag; label: string }[] = [
  { id: "AI", label: "AI Agents & Automation" },
  { id: "SEO", label: "SEO & Local SEO" },
  { id: "Web", label: "Web & Apps" },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  stack: string[];
  /** GitHub repository. */
  link?: string;
  /** Deployed, browsable URL. */
  live?: string;
  /** Button text for `live` when "Live Site" does not fit (a chat, a listing). */
  liveLabel?: string;
  visual: ProjectVisualKind;
  tags: ProjectTag[];
  /** Short status note when the project is not public yet, e.g. "Pre-launch". */
  status?: string;
};

/**
 * Curated capabilities showcase: strongest, most relevant projects first.
 * Framed as "What I've Built", not client case studies. The homepage shows
 * the first three; /work lists them all.
 */
export const work: { heading: string; intro: string; projects: Project[] } = {
  heading: "What I've Built",
  intro:
    "Real systems shipped across AI agents, SEO, and web, not slide decks. Each one was built end to end and deployed to run.",
  projects: [
    {
      title: "Translation Management System",
      category: "AI-Managed Pipeline",
      description:
        "One real-time dashboard running two translation workflows: Quranic translation across 25+ languages with weekly meeting scheduling, and an 8-stage English production pipeline for books, speeches, and articles.",
      stack: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
      link: "https://github.com/irazaahmed/translation-management-system",
      live: "https://tms-dawateislami.vercel.app/",
      visual: "pipeline",
      tags: ["AI", "Web"],
    },
    {
      title: "Orvessira.net",
      category: "SEO Tool Site",
      description:
        "A tool-led content site built to rank in the US: free planners, calculators, and printables that link to the Orvessira Etsy shop. Shipped with FAQ schema, a clean sitemap, IndexNow pings, and Search Console from day one.",
      stack: ["Next.js", "Static export", "Tailwind", "Schema.org"],
      live: "https://orvessira.net/",
      visual: "serp",
      tags: ["SEO", "Web"],
    },
    {
      title: "Random Object Generator",
      category: "SEO Tool Site",
      description:
        "myrandomobject.com: a generator with 370 hand-checked objects, each with its own drawing, plus keyword-researched posts for drawing ideas. Planned around keyword clusters and launched with canonicals, schema, and Search Console.",
      stack: ["Astro", "TypeScript", "Schema.org", "Hostinger"],
      live: "https://myrandomobject.com/",
      visual: "graph",
      tags: ["SEO", "Web"],
    },
    {
      title: "CS WhatsApp Assistant",
      category: "AI Agent",
      description:
        "The Cybrum Solutions WhatsApp assistant: an always-on AI agent that answers inquiries, qualifies leads, and hands off to a human. Its persona lives in a Git repo, and the server picks up every change on its own.",
      stack: ["OpenClaw", "LLM", "WhatsApp", "VPS"],
      link: "https://github.com/irazaahmed/cs-whatsapp-bot",
      live: "https://wa.me/923370292786",
      liveLabel: "Try on WhatsApp",
      visual: "chat",
      tags: ["AI"],
    },
    {
      title: "AskSEO Knowledge System",
      category: "MCP Knowledge Base",
      description:
        "A governed SEO knowledge record served over MCP, so Claude or ChatGPT answer only from approved course material and say so when a topic is not covered. Covers technical, on-page, off-page, and Local SEO.",
      stack: ["MCP", "Node.js", "Docker", "Embeddings"],
      link: "https://github.com/irazaahmed/seo-ksor",
      live: "https://askseo.cybrumsolutions.dev/docs/",
      liveLabel: "Read the docs",
      visual: "blog",
      tags: ["AI", "SEO"],
    },
    {
      title: "Willamette Tree Co",
      category: "Local SEO Build",
      description:
        "A local service site for a tree company in Eugene, Oregon: 6 service pages, 8 service-area pages, 10 local guides, a quote form, and LocalBusiness schema, structured the way local search ranks.",
      stack: ["Static HTML", "Python build", "LocalBusiness schema"],
      visual: "map",
      tags: ["SEO", "Web"],
      status: "Pre-launch",
    },
    {
      title: "Ramadan Planner App",
      category: "Offline PWA",
      description:
        "An offline-first planner sold on Etsy: prayer times with Sehri and Iftar by city, trackers, a Quran reader with a khatam planner, and an Eid planner. All data stays on the device.",
      stack: ["Vite", "TypeScript", "PWA", "Cloudflare Pages"],
      live: "https://www.etsy.com/listing/4611009645/ramadan-planner-app-2027-digital-muslim",
      liveLabel: "View on Etsy",
      visual: "dashboard",
      tags: ["Web"],
    },
    {
      title: "QuickMart Retail & Wholesale Portal",
      category: "Business Portal",
      description:
        "A portal for a store selling retail and wholesale from one shared stock: fast retail entry, bulk purchases and sales on cash or credit, and supplier and customer ledgers that stay exact.",
      stack: ["Next.js", "TypeScript", "Cloudflare D1"],
      visual: "store",
      tags: ["Web"],
      status: "Prototype",
    },
    {
      title: "SiteVault",
      category: "Operations App",
      description:
        "One vault for running a portfolio of websites: each site and its status, an encrypted credential store, the SEO work done per site (tasks, articles, backlinks), the team, and the money.",
      stack: ["Next.js", "PostgreSQL", "Drizzle", "Vitest"],
      visual: "bank",
      tags: ["SEO", "Web"],
      status: "Internal tool",
    },
    {
      title: "Personal Professional Portfolio",
      category: "Web Development",
      description:
        "Personal brand site with an animated UI, project showcase, and content hub, designed, built, and deployed end to end.",
      stack: ["Next.js", "TypeScript", "Tailwind"],
      link: "https://github.com/irazaahmed/iraza-portfolio",
      live: "https://www.irazaahmed.me/",
      visual: "profile",
      tags: ["Web"],
    },
    {
      title: "Lodhi Cooperative Housing Society",
      category: "Client Portal",
      description:
        "Secure client document portal for a 360-plot housing society. Each client signs in to view and download only their own legal documents, with admin-controlled verification, private storage, and short-lived signed links.",
      stack: ["Next.js", "Prisma", "PostgreSQL", "Cloudinary"],
      link: "https://github.com/irazaahmed/builder-costumer-data",
      live: "https://lodhisociety.com/",
      visual: "dashboard",
      tags: ["Web"],
    },
    {
      title: "Hafeez Communication",
      category: "Shop Management System",
      description:
        "Full-stack management panel for a mobile shop: stock, fast sales with credit (udhaar) tracking, printable invoices, and JazzCash and EasyPaisa cash operations, all tied to one live cash ledger that keeps the balance exact.",
      stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind"],
      link: "https://github.com/irazaahmed/hafeez-communication",
      live: "https://hafeez-communication.vercel.app/",
      visual: "store",
      tags: ["Web"],
    },
    {
      title: "AR Bank Limited Banking Management System",
      category: "Full-Stack Web App",
      description:
        "A full-stack banking simulator: instant peer-to-peer transfers, live transaction history, and an admin panel tracking every account and rupee in the system, backed by a real Postgres database.",
      stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind"],
      link: "https://github.com/irazaahmed/bank-management-system",
      live: "https://ar-bank-management-system.vercel.app/",
      visual: "bank",
      tags: ["Web"],
    },
    {
      title: "LinkedIn Autonomous Agent",
      category: "AI Agent",
      description:
        "Autonomous Playwright agent that reacts and comments on LinkedIn posts using an LLM, with built-in relevance filtering.",
      stack: ["Playwright", "Python", "Groq"],
      link: "https://github.com/irazaahmed/linkedin-autonomous-agent",
      live: "https://raw.githubusercontent.com/irazaahmed/linkedin-autonomous-agent/main/demo/agent_demo.webm",
      visual: "dashboard",
      tags: ["AI"],
    },
    {
      title: "Physical AI & Humanoid Robotics",
      category: "AI / ML",
      description:
        "Intelligent control and real-time decision-making applied to robotic systems, where AI reasoning meets the physical world.",
      stack: ["Python", "AI/ML", "Robotics"],
      link: "https://github.com/irazaahmed/physical-ai-humanoid-robotics",
      live: "https://physical-ai-humanoid-robotics-ar.netlify.app/",
      visual: "graph",
      tags: ["AI"],
    },
    {
      title: "Nike E-Commerce Platform",
      category: "Web Development",
      description:
        "Full storefront with product management, cart, and checkout flow.",
      stack: ["Next.js", "TypeScript", "Sanity CMS", "Tailwind"],
      link: "https://github.com/irazaahmed/NextJSQ2-hackathon",
      live: "https://nike-ecommerce-project.vercel.app/",
      visual: "store",
      tags: ["Web"],
    },
    {
      title: "Saylani Impact Portal",
      category: "Web Development",
      description:
        "Dashboard platform tracking and visualizing social impact metrics.",
      stack: ["Next.js", "TypeScript", "Tailwind"],
      link: "https://github.com/irazaahmed/saylami-impact-portal",
      live: "https://impact-portal-saylani.netlify.app/",
      visual: "dashboard",
      tags: ["Web"],
    },
    {
      title: "InfoNest Blogs",
      category: "Blog Platform",
      description:
        "Blog platform where I write and publish my own articles, with a clean, fast reading experience.",
      stack: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/irazaahmed/InfoNest-Blogs",
      live: "https://infonest-blogs.vercel.app/",
      visual: "blog",
      tags: ["Web"],
    },
  ],
};

export const about = {
  heading: "About Cybrum Solutions",
  body: [
    "Cybrum Solutions is an AI-native company based in Karachi, Pakistan, founded and led by Ahmed Raza, an AI Solutions Expert. We build intelligent automation, AI agents, chatbots, and web systems for businesses that want to move faster with less manual work, locally and worldwide.",
    "One founder directing an agentic AI workforce, delivering team-level output with direct and accountable ownership from architecture to deployment.",
  ],
  nameStory: {
    heading: 'Why "Cybrum"?',
    formula: "Cyber + um = Cybrum",
    paragraphs: [
      'The name Cybrum is built from "Cyber" joined with the suffix "-um", the same ending found in words like quantum, spectrum, and forum.',
      "That suffix turns a word into a single, foundational element. Cybrum names exactly that: the core building block of the intelligent digital world.",
      "For your business, Cybrum Solutions is that element. The substance that turns scattered tools, tasks, and processes into one intelligent system that runs on its own.",
    ],
    closing: "Cybrum Solutions: one element, every solution.",
  },
} as const;

/**
 * Locked brand foundation (10 August 2026): vision is the ten-year picture,
 * mission is the daily work. Both are quoted verbatim wherever they appear;
 * never paraphrase or scale the vision down to a market or company size.
 */
export const visionMission = {
  eyebrow: "Vision & Mission",
  heading: "Where we're going, and the work that gets us there",
  vision: {
    label: "Vision",
    text: "To become the one element that powers every business on earth.",
  },
  mission: {
    label: "Mission",
    text: "We build AI agents, chatbots, and automation systems that let businesses run smarter, faster, and without limits.",
  },
} as const;

/**
 * Extended founder profile for the /about page. The homepage carries only a
 * short teaser; the full story lives here.
 */
export const founderProfile = {
  heading: "The founder behind Cybrum",
  paragraphs: [
    "Ahmed Raza is an AI Solutions Expert and the Founder and CEO of Cybrum Solutions. He operates as the orchestrator of an agentic AI workforce: one accountable builder directing AI agents that plan, build, test, and ship, delivering team-level output on every project.",
    "Before founding Cybrum, Ahmed spent more than 8 years as an Islamic scholar and Assistant Shariah Advisor. He leads translation at Dawat-e-Islami, coordinating Quran translation across 33 languages, work that demands precision, coordination at scale, and systems that cannot afford to fail. That same discipline now drives how he engineers AI systems.",
    "He bridges deep scholarship with modern AI engineering and works in Urdu, Arabic, and English with clients in Pakistan and worldwide.",
  ],
  motto: "Execution Over Words.",
} as const;

export const contentHub = {
  heading: "Insights",
  intro:
    "Practical breakdowns of how AI agents, automation, and real systems are built. No theory, only execution.",
  ctaLabel: "Read on LinkedIn",
} as const;

export const contactSection = {
  heading: "Let's build something that actually works.",
  sub: "Tell us about the workflow you want automated or the AI system you want built. You get a free audit with a clear, honest answer on what is worth building and how.",
  formNote: "Tell us what you need. Serious inquiries get a free AI audit, usually a reply within 24 hours.",
  auditHeading: "Your free AI audit includes:",
  auditIncludes: [
    "A map of your current workflow: what takes time, what repeats, what breaks",
    "A shortlist of automation and AI agent opportunities, ranked by impact",
    "An honest build-or-not recommendation with rough cost and timeline",
  ],
} as const;

export type FaqItem = { question: string; answer: string };

/**
 * Homepage FAQ. Doubles as FAQPage structured data, so keep answers
 * plain-text, honest, and keyword-rich without stuffing.
 */
export const faq: { heading: string; intro: string; items: FaqItem[] } = {
  heading: "Frequently Asked Questions",
  intro:
    "Straight answers about AI agents, SEO, Local SEO, cost, and timelines.",
  items: [
    {
      question: "What is the difference between an AI agent and a chatbot?",
      answer:
        "A chatbot answers questions in a conversation. An AI agent goes further: it reasons about a goal, uses tools, and completes real tasks like updating systems, sending emails, or processing orders. Most businesses that ask for a chatbot actually need an agent that does the work, not just talks about it.",
    },
    {
      question: "Does Cybrum Solutions offer SEO and Local SEO services in Karachi?",
      answer:
        "Yes. Cybrum Solutions offers technical SEO, on-page SEO, content SEO, and Local SEO for businesses in Karachi, across Pakistan, and abroad. Local SEO covers your Google Business Profile, location pages, citations, and reviews, so customers nearby find you in Google Maps and the local pack.",
    },
    {
      question: "How do AI agents help with SEO?",
      answer:
        "AI agents do the slow, repeatable parts: grouping keywords by intent, crawling the site for technical issues, drafting content briefs, suggesting internal links, and checking schema. A human reviews every change before it goes live, because an agent that is wrong on a live site costs rankings.",
    },
    {
      question: "Can you guarantee first-page rankings on Google?",
      answer:
        "No, and nobody honest can. Google decides rankings. What we commit to is the work and the reporting: fixed technical issues, published pages, and monthly numbers from Google Search Console for impressions, clicks, and indexed pages, so you can see whether it is working.",
    },
    {
      question: "How much does AI automation or an AI agent cost?",
      answer:
        "It depends on scope. A single automated workflow is usually a few hundred dollars. Custom chatbots and assistants typically run into the low thousands. Multi-agent systems that handle complete business processes are quoted per project. The free AI audit gives you an exact scope and price before any commitment.",
    },
    {
      question: "How long does it take to build and deploy?",
      answer:
        "A focused automation workflow usually ships in 1 to 2 weeks. A custom chatbot or assistant takes 2 to 4 weeks. Larger multi-agent systems run 4 to 8 weeks depending on integrations. You see working progress during the build, not just at the end.",
    },
    {
      question: "Which tools and platforms does Cybrum Solutions build with?",
      answer:
        "Claude API, LangGraph, CrewAI, and n8n for agents and automation, plus Next.js and Python for web systems and backends. Every build uses the stack that fits your workflow, and you own all of the code and infrastructure.",
    },
    {
      question: "What is included in the free AI audit?",
      answer:
        "A map of your current workflow, a shortlist of automation and AI opportunities ranked by impact, and an honest recommendation on what is worth building with rough cost and timeline. If automation is not the right answer for your case, the audit says so.",
    },
    {
      question: "Do you work with businesses in Karachi and across Pakistan?",
      answer:
        "Yes. Cybrum Solutions is based in Karachi and works with businesses across Pakistan, on WhatsApp, on call, or in person for local clients. The free AI audit is the same for everyone: we map your workflow and give an honest answer on what is worth automating.",
    },
    {
      question: "Do you work with international clients?",
      answer:
        "Yes. Cybrum Solutions is based in Karachi, Pakistan, and serves clients worldwide. Everything is delivered remotely with direct communication over WhatsApp, LinkedIn, or email, and systems are deployed into your own environment and accounts.",
    },
  ],
};

/**
 * Homepage "Agentic SEO" section: how AI agents and a human reviewer split the
 * SEO work. Honest by design: no ranking promises, only the work and the
 * numbers we report.
 */
export const agenticSeo = {
  eyebrow: "Agentic SEO",
  heading: "SEO run by AI agents, checked by a human",
  intro:
    "Most SEO time goes into research, audits, and repetitive fixes. Our agents do that part fast, and a human approves every change before it touches your site.",
  steps: [
    {
      number: "01",
      title: "Research agent",
      description:
        "Pulls keyword data, groups keywords into clusters by search intent, and checks what already ranks for each one.",
    },
    {
      number: "02",
      title: "Audit agent",
      description:
        "Crawls the site for indexing, speed, Core Web Vitals, broken links, canonicals, and schema problems, and ranks the fixes by impact.",
    },
    {
      number: "03",
      title: "Content and on-page",
      description:
        "Drafts briefs, titles, headings, FAQs, and internal links. Writers and the agent work from the same brief, so every page has one clear job.",
    },
    {
      number: "04",
      title: "Human review",
      description:
        "Nothing goes live without a person checking it. Wrong facts, thin pages, and risky changes stop here.",
    },
    {
      number: "05",
      title: "Measure",
      description:
        "Monthly numbers from Google Search Console: impressions, clicks, and indexed pages. The next round of work follows the data.",
    },
  ],
  promise:
    "No guaranteed rankings and no cheap backlinks. You get real work, clear reports, and a site you own.",
} as const;

/**
 * Honest trust signals shown before Contact. No invented clients or numbers;
 * each point is defensible and reinforces the one-accountable-builder model.
 */
export const proof: { heading: string; items: Differentiator[] } = {
  heading: "What working with us looks like",
  items: [
    {
      title: "Direct line to the builder",
      description:
        "You talk to the person building your system. No account managers, no handoffs, no lost context.",
    },
    {
      title: "Proven in production",
      description:
        "The systems behind this site run real work, including a translation management platform coordinating 33 languages in daily use.",
    },
    {
      title: "You own everything",
      description:
        "Code, infrastructure, accounts, and documentation are handed over fully. No lock-in, no dependency on us to keep running.",
    },
  ],
};

export type Testimonial = {
  /** Client's words. May be English or Roman Urdu (mixed on purpose: real
   *  local and organizational clients). */
  quote: string;
  /** Display name, or a title when the client is referenced by role only. */
  name: string;
  /** Role plus organization, shown muted under the name. */
  role: string;
  /** What we built for them, shown as a small chip on the card. */
  project: string;
  /** Avatar initials. */
  initials: string;
};

/**
 * Real client testimonials from delivered projects. Honest by design: every
 * quote maps to a system actually built and running (see the Work section).
 */
export const testimonials: { heading: string; intro: string; items: Testimonial[] } = {
  heading: "Trusted by the people we build for",
  intro:
    "Real systems, delivered to real clients and still running. Here is what they had to say.",
  items: [
    {
      quote:
        "We needed one system to coordinate Quran translation across dozens of languages, something our teams could actually work in every day. Ahmed built exactly that. The translation management system brought order to a process that used to be scattered across files and people, and it has run reliably ever since.",
      name: "Director, Translation Department",
      role: "Dawat-e-Islami",
      project: "Translation Management System",
      initials: "DI",
    },
    {
      quote:
        "Lodhi Cooperative Housing Society ke liye humein aisa system chahiye tha jo hamare saare clients ek jagah sambhal sake. Ahmed ne pura client management system bana kar diya jo aaj 350 se zyada clients handle karta hai. Record dhoondhna, follow up, sab kuch ab minutes ka kaam hai. Bilkul professional aur waqt par delivery.",
      name: "Obaidullah",
      role: "Builder, Lodhi Cooperative Housing Society",
      project: "Client Portal",
      initials: "OB",
    },
    {
      quote:
        "Ahmed built our website end to end and made the whole process effortless. It is fast, clean, and represents Softwavez exactly the way we wanted. Communication stayed clear throughout and everything was delivered on time. Highly recommended.",
      name: "Nada Khaleel",
      role: "CEO, Softwavez",
      project: "Website Development",
      initials: "NK",
    },
  ],
};
