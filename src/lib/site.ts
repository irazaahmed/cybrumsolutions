/**
 * Central site configuration: links, contact channels, nav, brand constants.
 * Edit values here; components read from this single source of truth.
 */

export const site = {
  name: "Cybrum Solutions",
  shortName: "Cybrum",
  tagline: "One element. Every solution.",
  domain: "www.cybrumsolutions.dev", // live production domain
  /** Canonical absolute origin. Single source of truth for every SEO/JSON-LD
   *  URL so the base is never recomputed inline across pages. */
  url: "https://www.cybrumsolutions.dev",
  description:
    "Cybrum Solutions is an agentic AI and SEO company in Karachi, Pakistan: AI agents, automation, chatbots, SEO, and Local SEO for clients in Pakistan and worldwide.",
  founder: "Ahmed Raza",
  founderRole: "Founder & CEO",
  /** Primary city for local SEO (schema, copy, Google Business Profile NAP). */
  city: "Karachi",
  region: "Sindh",
  country: "Pakistan",
} as const;

export const contact = {
  /** Mnemonic display string shown to viewers; the last 6 digits spell CYBRUM. */
  phoneDisplay: "0337-0(292786) CYBRUM",
  /** E.164 international format for tel: links and structured data (JSON-LD). */
  phoneRaw: "+923370292786",
  /** Click-to-call href. */
  callLink: "tel:+923370292786",
  whatsappLink: "https://wa.me/923370292786",
  email: "info@cybrumsolutions.dev",
  /** Canonical website URL and the bare label shown to viewers. */
  website: "https://cybrumsolutions.dev",
  websiteLabel: "cybrumsolutions.dev",
  /** Company page: use wherever Cybrum (the company) is referenced. */
  linkedinCompany: "https://www.linkedin.com/company/cybrumsolutions",
  /** Founder's personal profile: use wherever Ahmed (the founder) is referenced. */
  linkedinFounder: "https://www.linkedin.com/in/irazaahmed",
  github: "https://github.com/irazaahmed",
  portfolio: "https://irazaahmed.me",
  /** Official company social profiles. */
  facebook: "https://facebook.com/cybrumsolution",
  instagram: "https://instagram.com/cybrumsolutions",
  tiktok: "https://tiktok.com/@cybrumsolutions",
} as const;

/**
 * CS Academy is paused: every /academy route (including old /login, /signup,
 * /dashboard, /courses/:slug redirects) sends visitors to the homepage — see
 * next.config.ts — and nothing on the live site links to it. Flip this back
 * to true to bring the whole section back online; no other file needs to
 * change.
 */
export const ACADEMY_LIVE = false;

/** Primary site navigation: every entry is a dedicated route. */
export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products/chatbot" },
  ...(ACADEMY_LIVE ? [{ label: "Academy", href: "/academy" }] : []),
  { label: "Work", href: "/work" },
  { label: "Skills", href: "/skills" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const primaryCta = {
  label: "Book a Free AI Audit",
  href: "/contact",
} as const;

export const secondaryCta = {
  label: "See What We Build",
  href: "/services",
} as const;
