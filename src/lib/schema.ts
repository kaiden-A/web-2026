import { chapters } from "@/data/chapters";
import { committeeMembers, content } from "@/data/content";
import { faqs, type FaqItem } from "@/data/faq";
import { glossary } from "@/data/glossary";
import { committeePhotos } from "@/data/images";
import {
  contentUpdated,
  demoNotice,
  siteAnswer,
  siteDescription,
  siteLanguage,
  siteName,
  siteTagline,
  siteUrl,
  socialProfiles,
} from "@/data/site";

const orgId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

const absolutePath = (path: string) =>
  `${siteUrl}${path === "/" ? "" : path}`;

export const organizationSchema = () => ({
  "@type": "Organization",
  "@id": orgId,
  name: siteName,
  alternateName: "Rangkaian Anak Rantau Malaysia UK",
  url: siteUrl,
  logo: `${siteUrl}/assets/favicon.svg`,
  image: `${siteUrl}/assets/og.png`,
  slogan: siteTagline,
  description: `${siteAnswer} ${demoNotice}`,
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
  knowsLanguage: ["en-GB", "ms"],
  sameAs: [...socialProfiles],
  additionalProperty: [
    {
      "@type": "PropertyValue",
      name: "Registered members",
      value: 5800,
    },
    {
      "@type": "PropertyValue",
      name: "Affiliated associations",
      value: 42,
    },
    {
      "@type": "PropertyValue",
      name: "Regional chapters",
      value: 7,
    },
  ],
});

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": websiteId,
  url: siteUrl,
  name: siteName,
  alternateName: "Rangkaian Anak Rantau Malaysia UK",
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
  "@id": `${absolutePath(options.path)}#webpage`,
  url: absolutePath(options.path),
  name: options.name,
  description: options.description,
  isPartOf: { "@id": websiteId },
  about: { "@id": orgId },
  inLanguage: siteLanguage,
  datePublished: contentUpdated,
  dateModified: options.dateModified ?? contentUpdated,
  isAccessibleForFree: true,
  publisher: { "@id": orgId },
});

export const breadcrumbSchema = (
  items: Array<{ name: string; path: string }>,
) => ({
  "@type": "BreadcrumbList",
  "@id": `${absolutePath(items[items.length - 1]?.path ?? "/")}#breadcrumb`,
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolutePath(item.path),
  })),
});

export const itemListSchema = (options: {
  name: string;
  description?: string;
  path: string;
  items: Array<{ name: string; path: string }>;
}) => ({
  "@type": "ItemList",
  "@id": `${absolutePath(options.path)}#itemlist`,
  url: absolutePath(options.path),
  name: options.name,
  description: options.description,
  numberOfItems: options.items.length,
  itemListElement: options.items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    url: absolutePath(item.path),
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
  "@id": `${siteUrl}/committee#member-${member.slug}`,
  name: member.name,
  jobTitle: member.role,
  description: member.bio,
  image: committeePhotos[member.name]
    ? `${siteUrl}${committeePhotos[member.name].src}`
    : undefined,
  url: `${siteUrl}/committee#member-${member.slug}`,
  worksFor: { "@id": orgId },
  memberOf: { "@id": orgId },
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
    path: "/committee",
    items: committeeMembers.map((member) => ({
      name: `${member.name} — ${member.role}`,
      path: `/committee#member-${member.slug}`,
    })),
  });

export const eventSchema = () => {
  const event = content.flagship_event;
  const url = `${siteUrl}/festival-rantau-2027`;

  return {
    "@type": "Event",
    "@id": `${url}#event`,
    name: "Festival Rantau 2027 (fictional demo event)",
    description: `${event.description} Festival Rantau 2027 is a fictional demo event created for the WEB '26 hackathon; Riverside Fields, the programme and every figure are invented.`,
    startDate: "2027-06-12T11:00:00+01:00",
    endDate: "2027-06-13T21:00:00+01:00",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Riverside Fields (fictional venue)",
      description:
        "A fictional London festival field created for the WEB '26 hackathon demo.",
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
    offers: event.tickets.map((ticket) => {
      const price =
        ticket.price === "Free"
          ? 0
          : Number(ticket.price.replace("£", ""));

      return {
        "@type": "Offer",
        name: ticket.type,
        price,
        priceCurrency: "GBP",
        availability: "https://schema.org/InStock",
        url: `${siteUrl}/tickets`,
        validFrom: contentUpdated,
        ...(ticket.price === "£8" ? { validThrough: "2027-03-31" } : {}),
      };
    }),
  };
};

export const faqSchema = (items: FaqItem[] = faqs, path = "/faq") => ({
  "@type": "FAQPage",
  "@id": `${absolutePath(path)}#faq`,
  url: absolutePath(path),
  inLanguage: siteLanguage,
  isPartOf: { "@id": websiteId },
  about: { "@id": orgId },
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
  url: `${siteUrl}/glossary`,
  name: "Rantau UK Malay and Malaysian glossary",
  description:
    "Malay and Malaysian terms used across the Rantau UK demonstration site, with plain-English definitions.",
  inLanguage: siteLanguage,
  isPartOf: { "@id": websiteId },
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
