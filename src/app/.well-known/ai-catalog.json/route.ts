import { contentUpdated, siteUrl } from "@/data/site";

export const dynamic = "force-static";

const resources = [
  {
    name: "llms.txt",
    path: "/llms.txt",
    type: "text/plain",
    description: "A short, curated overview of the site for AI systems.",
  },
  {
    name: "llms-full.txt",
    path: "/llms-full.txt",
    type: "text/plain",
    description: "The main site content in one Markdown file.",
  },
  {
    name: "About Markdown",
    path: "/about.md",
    type: "text/markdown",
    description: "Entity facts, vision, mission and values.",
  },
  {
    name: "History Markdown",
    path: "/history.md",
    type: "text/markdown",
    description: "The fictional history from 1998 to today.",
  },
  {
    name: "Festival Markdown",
    path: "/festival-rantau-2027.md",
    type: "text/markdown",
    description: "Festival dates, venue, programme and notes.",
  },
  {
    name: "Tickets Markdown",
    path: "/tickets.md",
    type: "text/markdown",
    description: "Ticket tiers and demo rules.",
  },
  {
    name: "Committee Markdown",
    path: "/committee.md",
    type: "text/markdown",
    description: "The eight committee profiles.",
  },
  {
    name: "Chapters Markdown",
    path: "/chapters.md",
    type: "text/markdown",
    description: "The seven regional chapter summaries.",
  },
  {
    name: "FAQ Markdown",
    path: "/faq.md",
    type: "text/markdown",
    description: "Direct answers about the network and the demonstration.",
  },
  {
    name: "Glossary Markdown",
    path: "/glossary.md",
    type: "text/markdown",
    description: "Malay and Malaysian terms with definitions.",
  },
  {
    name: "Sitemap",
    path: "/sitemap.xml",
    type: "application/xml",
    description: "Canonical indexable URLs.",
  },
  {
    name: "Robots",
    path: "/robots.txt",
    type: "text/plain",
    description:
      "Crawler policy: search and retrieval allowed, training opted out.",
  },
];

export function GET() {
  const catalog = {
    version: "1.0",
    name: "Rantau UK — fictional Malaysian diaspora network demonstration",
    description:
      "A Next.js demonstration of SEO, structured data and AI-search-readable content. Rantau UK, its people, history, venue and contact details are fictional.",
    url: siteUrl,
    updated: contentUpdated,
    resources: resources.map((resource) => ({
      name: resource.name,
      url: `${siteUrl}${resource.path}`,
      type: resource.type,
      description: resource.description,
    })),
  };

  return new Response(JSON.stringify(catalog, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
