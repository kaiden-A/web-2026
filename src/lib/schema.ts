import { committeeMembers, content } from "@/data/content";
import { chapters } from "@/data/chapters";
import { faqs, type FaqItem } from "@/data/faq";
import { glossary } from "@/data/glossary";
import {
  contentUpdated,
  demoNotice,
  siteDescription,
  siteLanguage,
  siteName,
  siteUrl,
} from "@/data/site";

const orgId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

export const organizationSchema = () => ({
  "@type": "Organization",
  "@id": orgId,
  name: siteName,
  alternateName: "Rangkaian Anak Rantau Malaysia UK",
  url: siteUrl,
  logo: `${siteUrl}/assets/favicon.svg`,
  image: `${siteUrl}/assets/og.png`,
  description: `${siteDescription} ${demoNotice}`,
  disambiguatingDescription:
    "Fictional demonstration organisation created for the WEB '26 hackathon; not a real Malaysian diaspora network.",
  foundingDate: String(content.about.founded),
  foundingLocation: {
    "@type": "Place",
    name: "London, United Kingdom",
  },
  areaServed: {
    "@type": "Country",
    name: "United Kingdom",
  },
  email: content.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "12 Example Street",
    addressLocality: "London",
    postalCode: "WC1A 0AA",
    addressCountry: "GB",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "general enquiries",
      email: content.contact.email,
      availableLanguage: ["English", "Malay"],
    },
    {
      "@type": "ContactPoint",
      contactType: "festival enquiries",
      email: content.contact.festival_email,
      availableLanguage: ["English", "Malay"],
    },
  ],
  knowsAbout: [
    "Malaysian diaspora",
    "community associations",
    "student support",
    "Festival Rantau",
  ],
});

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": websiteId,
  url: siteUrl,
  name: siteName,
  description: siteDescription,
  inLanguage: siteLanguage,
  publisher: { "@id": orgId },
});

export const webPageSchema = (options: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "FAQPage" | "CollectionPage";
  dateModified?: string;
}) => ({
  "@type": options.type ?? "WebPage",
  "@id": `${siteUrl}${options.path === "/" ? "" : options.path}#webpage`,
  url: `${siteUrl}${options.path === "/" ? "" : options.path}`,
  name: options.name,
  description: options.description,
  isPartOf: { "@id": websiteId },
  about: { "@id": orgId },
  inLanguage: siteLanguage,
  dateModified: options.dateModified ?? contentUpdated,
  isAccessibleForFree: true,
  publisher: { "@id": orgId },
});

export const breadcrumbSchema = (
  items: Array<{ name: string; path: string }>,
) => ({
  "@type": "BreadcrumbList",
  "@id": `${siteUrl}${items[items.length - 1]?.path ?? "/"}#breadcrumb`,
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
  })),
});

export const itemListSchema = (options: {
  name: string;
  description?: string;
  path: string;
  items: Array<{ name: string; path: string }>;
}) => ({
  "@type": "ItemList",
  "@id": `${siteUrl}${options.path}#itemlist`,
  name: options.name,
  description: options.description,
  numberOfItems: options.items.length,
  itemListElement: options.items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    url: `${siteUrl}${item.path}`,
  })),
});

export const chapterItemListSchema = () =>
  itemListSchema({
    name: "Rantau UK regional chapters",
    description:
      "The seven regional chapters of the fictional Rantau UK Malaysian diaspora network.",
    path: "/chapters",
    items: chapters.map((chapter) => ({
      name: `${chapter.name} chapter`,
      path: `/chapters/${chapter.slug}`,
    })),
  });

export const personSchema = (member: (typeof committeeMembers)[number]) => ({
  "@type": "Person",
  "@id": `${siteUrl}/#person-${member.slug}`,
  name: member.name,
  jobTitle: member.role,
  description: member.bio,
  worksFor: { "@id": orgId },
  workLocation: {
    "@type": "Place",
    name: `${member.uk_base}, United Kingdom`,
  },
  knowsAbout: ["Malaysian diaspora", "community organising"],
});

export const committeeListSchema = () =>
  itemListSchema({
    name: "Rantau UK committee 2025–2027",
    description:
      "The eight unpaid committee members of the fictional Rantau UK network.",
    path: "/#committee",
    items: committeeMembers.map((member) => ({
      name: `${member.name} — ${member.role}`,
      path: `/#member-${member.slug}`,
    })),
  });

export const eventSchema = () => {
  const event = content.flagship_event;
  const url = `${siteUrl}/festival-rantau-2027`;

  return {
    "@type": "Event",
    "@id": `${url}#event`,
    name: "Festival Rantau 2027 (fictional demo event)",
    description: `${event.description} This is a fictional event created for the WEB '26 hackathon; Riverside Fields and all details are invented.`,
    startDate: "2027-06-12T10:00:00Z",
    endDate: "2027-06-13T20:00:00Z",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Riverside Fields (fictional venue)",
      address: {
        "@type": "PostalAddress",
        addressLocality: "London",
        addressCountry: "GB",
      },
    },
    image: [`${siteUrl}/assets/og.png`],
    url,
    organizer: { "@id": orgId },
    isAccessibleForFree: false,
    typicalAgeRange: "All ages",
    offers: event.tickets.map((ticket) => ({
      "@type": "Offer",
      name: ticket.type,
      price:
        ticket.price === "Free"
          ? 0
          : Number(ticket.price.replace("£", "")),
      priceCurrency: "GBP",
      availability: "https://schema.org/InStock",
      url: `${url}#tickets`,
      validFrom: "2026-12-12",
      ...(ticket.price === "£8" ? { validThrough: "2027-03-31" } : {}),
    })),
  };
};

export const faqSchema = (items: FaqItem[] = faqs, path = "/faq") => ({
  "@type": "FAQPage",
  "@id": `${siteUrl}${path}#faq`,
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
});

export const definedTermSetSchema = () => ({
  "@type": "DefinedTermSet",
  "@id": `${siteUrl}/glossary#terms`,
  name: "Rantau UK Malay and Malaysian glossary",
  description:
    "Malay and Malaysian terms used across the Rantau UK demonstration site, with plain-English definitions.",
  hasDefinedTerm: glossary.map((term) => ({
    "@type": "DefinedTerm",
    "@id": `${siteUrl}/glossary#${term.id}`,
    name: term.term,
    description: term.definition,
    inDefinedTermSet: `${siteUrl}/glossary`,
  })),
});

export const chapterPlaceSchema = (chapter: (typeof chapters)[number]) => ({
  "@type": "Place",
  "@id": `${siteUrl}/chapters/${chapter.slug}#place`,
  name: `${chapter.name} chapter area`,
  description: chapter.longDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: chapter.city,
    addressCountry: "GB",
  },
  containedInPlace: {
    "@type": "Country",
    name: "United Kingdom",
  },
});

export function schemaGraph(nodes: Array<Record<string, unknown>>) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
