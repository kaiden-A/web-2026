export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://rantau-uk.example"
).replace(/\/$/, "");

export const siteName = "Rantau UK";
export const siteShortName = "Rantau UK";
export const siteLocale = "en_GB";
export const siteLanguage = "en-GB";

export const siteTagline = "Far from home, close at heart.";

export const siteDescription =
  "Rantau UK is a fictional Malaysian diaspora network connecting students, families and 42 community associations across Britain. A Next.js SEO and AI search demonstration.";

export const demoNotice =
  "Demo content — fictional organisation. Rantau UK, its people, history, figures, venues and contact details are invented for the WEB '26 hackathon. Nothing here represents a real organisation.";

export const demoShortNotice = "Demo content — fictional organisation.";

export const contentUpdated = "2026-12-12";
export const contentUpdatedLabel = "12 December 2026";

/**
 * Indexing is deliberately opt-in. Preview deployments should stay noindex.
 * Set SITE_INDEXABLE=true in production to publish the showcase.
 */
export const isIndexable = process.env.SITE_INDEXABLE === "true";

export const primaryNav = [
  { href: "/#about", label: "About", id: "about" },
  { href: "/#history", label: "History", id: "history" },
  { href: "/#vision", label: "Vision", id: "vision" },
  { href: "/#committee", label: "Committee", id: "committee" },
  { href: "/festival-rantau-2027", label: "Festival 2027", id: "festival" },
  { href: "/#involved", label: "Get involved", id: "involved" },
] as const;

export const topicNav = [
  { href: "/chapters", label: "Chapters" },
  { href: "/faq", label: "FAQ" },
  { href: "/glossary", label: "Glossary" },
  { href: "/contact", label: "Contact" },
] as const;

export const socialLinks = [
  {
    label: "Instagram (@rantau_uk_demo)",
    text: "@rantau_uk_demo",
    icon: "i-instagram",
  },
  {
    label: "TikTok (@rantau_uk_demo)",
    text: "@rantau_uk_demo",
    icon: "i-tiktok",
  },
  {
    label: "Facebook (Rantau UK, demo)",
    text: "Rantau UK (demo)",
    icon: "i-facebook",
  },
  {
    label: "LinkedIn (rantau-uk-demo)",
    text: "rantau-uk-demo",
    icon: "i-linkedin",
  },
] as const;
