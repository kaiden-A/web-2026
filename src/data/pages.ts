import { contentUpdated } from "@/data/site";

export interface SitePage {
  path: string;
  title: string;
  description: string;
  summary: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  lastModified: string;
  markdown?: string;
}

export const pages: Record<string, SitePage> = {
  home: {
    path: "/",
    title: "Rantau UK | Malaysian Community Network in Britain (Demo)",
    description:
      "Rantau UK is a fictional Malaysian diaspora network with 42 associations, 7 chapters and 5,800+ members. Meet the community and Festival Rantau 2027.",
    summary:
      "The homepage: what Rantau UK is, its history, committee, chapters and Festival Rantau 2027.",
    priority: 1,
    changeFrequency: "weekly",
    lastModified: contentUpdated,
    markdown: "/about.md",
  },
  history: {
    path: "/history",
    title: "Rantau UK History | From 1998 to Today (Demo)",
    description:
      "Rantau UK's fictional history: from six students in Bloomsbury in 1998 to 42 associations, seven chapters and 5,800+ members today.",
    summary:
      "The full fictional history, from a 1998 Bloomsbury kitchen table to a national network.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: contentUpdated,
    markdown: "/history.md",
  },
  festival: {
    path: "/festival-rantau-2027",
    title: "Festival Rantau 2027 | Dates, Tickets & Lineup (Demo)",
    description:
      "Festival Rantau 2027 is a fictional two-day Malaysian festival in London on 12–13 June 2027. See the programme, tickets and venue.",
    summary:
      "Festival Rantau 2027: dates, fictional venue, programme, ticket tiers and FAQ.",
    priority: 0.9,
    changeFrequency: "weekly",
    lastModified: contentUpdated,
    markdown: "/festival-rantau-2027.md",
  },
  tickets: {
    path: "/tickets",
    title: "Festival Rantau 2027 Tickets | Prices & Passes (Demo)",
    description:
      "Festival Rantau 2027 demo ticket prices: £8 early bird, £12 day pass, £30 family pass and free under-12s. No real tickets or payments.",
    summary:
      "Festival Rantau 2027 ticket tiers, prices and demo payment rules.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: contentUpdated,
    markdown: "/tickets.md",
  },
  chapters: {
    path: "/chapters",
    title: "Rantau UK Chapters | Malaysians Across Britain (Demo)",
    description:
      "Rantau UK has seven fictional chapters across Britain, linking 42 Malaysian associations and 5,800+ members. Find your nearest chapter.",
    summary:
      "The seven fictional regional chapters and the associations they connect.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: contentUpdated,
    markdown: "/chapters.md",
  },
  committee: {
    path: "/committee",
    title: "Rantau UK Committee | 2025–2027 Team (Demo)",
    description:
      "Meet the eight unpaid, fictional Rantau UK committee members for 2025–2027, based across Britain and elected by member associations.",
    summary:
      "The eight fictional committee members, their roles and the chapters they are based in.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: contentUpdated,
    markdown: "/committee.md",
  },
  faq: {
    path: "/faq",
    title: "Rantau UK FAQ | Membership, Chapters & Tickets (Demo)",
    description:
      "Direct answers about Rantau UK: what it is, who it is for, membership, chapters, Festival Rantau 2027 tickets and the fictional demo.",
    summary:
      "Direct answers about Rantau UK, membership, chapters, tickets and the demo.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: contentUpdated,
    markdown: "/faq.md",
  },
  glossary: {
    path: "/glossary",
    title: "Malay & Malaysian Glossary | Rantau UK (Demo)",
    description:
      "Plain-English meanings of merantau, anak rantau, kampung, balik kampung and other Malay terms used across the Rantau UK demo.",
    summary:
      "Malay and Malaysian terms used on the site, with plain-English definitions.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: contentUpdated,
    markdown: "/glossary.md",
  },
  contact: {
    path: "/contact",
    title: "Contact Rantau UK | Sample Details Only (Demo)",
    description:
      "Sample contact details for the fictional Rantau UK demo. Nothing is monitored, no form sends data and no one will reply.",
    summary:
      "Sample contact details and a clear explanation that nothing is monitored.",
    priority: 0.5,
    changeFrequency: "yearly",
    lastModified: contentUpdated,
  },
  accessibility: {
    path: "/accessibility",
    title: "Accessibility | Rantau UK Demo",
    description:
      "Rantau UK targets WCAG 2.2 AA with keyboard access, visible focus, native dialogs and reduced-motion support. Read the demo statement.",
    summary:
      "The accessibility statement for the fictional Rantau UK demonstration.",
    priority: 0.4,
    changeFrequency: "yearly",
    lastModified: contentUpdated,
  },
  privacy: {
    path: "/privacy",
    title: "Privacy | Rantau UK Demo",
    description:
      "Privacy for the fictional Rantau UK demo: no backend, analytics, cookies or data storage. Forms validate in the browser and send nothing.",
    summary: "The privacy statement for the fictional Rantau UK demonstration.",
    priority: 0.3,
    changeFrequency: "yearly",
    lastModified: contentUpdated,
  },
  terms: {
    path: "/terms",
    title: "Terms | Rantau UK Demo",
    description:
      "Terms for the fictional Rantau UK demo: no real tickets, payments, services or advice. The organisation and people are invented.",
    summary: "The terms for the fictional Rantau UK demonstration.",
    priority: 0.3,
    changeFrequency: "yearly",
    lastModified: contentUpdated,
  },
};

export const indexablePages = Object.values(pages);

export const pageByPath = (path: string) =>
  indexablePages.find((page) => page.path === path);
