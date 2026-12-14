const DEFAULT_SITE_URL = "https://rantau-uk-web-2026.vercel.app";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = (configuredSiteUrl || DEFAULT_SITE_URL).replace(
  /\/$/,
  "",
);

export const siteName = "Rantau UK";
export const siteShortName = "Rantau UK";
export const siteLocale = "en_GB";
export const siteLanguage = "en-GB";

export const siteTagline = "Far from home, close at heart.";

export const siteDescription =
  "Rantau UK is a fictional Malaysian diaspora network connecting students, families and 42 community associations across Britain. A Next.js SEO and AI search demonstration.";

export const siteAnswer =
  "Rantau UK is a fictional Malaysian diaspora network created for the WEB '26 hackathon. In the story, it was founded in London in 1998 and now links 42 affiliated associations through seven regional chapters, with 5,800+ registered members across Britain. It is volunteer-run and free to join. Festival Rantau 2027 is its two-day Malaysian festival at the fictional Riverside Fields in London on 12–13 June 2027, with £8 early-bird, £12 day, £30 family and free under-12 tickets.";

export const demoNotice =
  "Demo content — fictional organisation. Rantau UK, its people, history, figures, venues and contact details are invented for the WEB '26 hackathon. Nothing here represents a real organisation.";

export const demoShortNotice = "Demo content — fictional organisation.";

export const contentUpdated = "2026-12-14";
export const contentUpdatedLabel = "14 December 2026";

/**
 * Indexing is opt-in for previews, but defaults on for a production deployment.
 * Vercel exposes VERCEL_ENV, so preview deployments stay out of the index unless
 * ALLOW_INDEXING is explicitly set.
 */
const indexingOverride =
  process.env.ALLOW_INDEXING?.trim() || process.env.SITE_INDEXABLE?.trim();

const productionDeployment = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";

export const isIndexable = indexingOverride
  ? indexingOverride === "true"
  : productionDeployment;

export const socialProfiles = [
  "https://www.instagram.com/rantau_uk_demo",
  "https://www.tiktok.com/@rantau_uk_demo",
  "https://www.facebook.com/rantau-uk-demo",
  "https://www.linkedin.com/company/rantau-uk-demo",
] as const;

export const primaryNav = [
  { href: "/", label: "About", id: "about" },
  { href: "/history", label: "History", id: "history" },
  { href: "/#vision", label: "Vision", id: "vision" },
  { href: "/committee", label: "Committee", id: "committee" },
  { href: "/festival-rantau-2027", label: "Festival 2027", id: "festival" },
  { href: "/#involved", label: "Get involved", id: "involved" },
] as const;

export const topicNav = [
  { href: "/chapters", label: "Chapters" },
  { href: "/tickets", label: "Tickets" },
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
