import { committeeMembers, content } from "@/data/content";
import { chapters } from "@/data/chapters";
import { faqsByGroup } from "@/data/faq";
import { glossary } from "@/data/glossary";
import {
  contentUpdatedLabel,
  demoNotice,
  siteDescription,
  siteName,
  siteTagline,
  siteUrl,
} from "@/data/site";

const pageList = [
  {
    path: "/",
    title: "Rantau UK home",
    description:
      "The full one-page story: what Rantau UK is, its history, vision, committee and Festival Rantau 2027.",
  },
  {
    path: "/festival-rantau-2027",
    title: "Festival Rantau 2027",
    description:
      "Dates, venue, programme, ticket tiers and frequently asked questions for the fictional festival.",
  },
  {
    path: "/chapters",
    title: "Regional chapters",
    description:
      "The seven Rantau UK chapters across Britain, with links to each chapter page.",
  },
  {
    path: "/faq",
    title: "Frequently asked questions",
    description:
      "Direct answers about Rantau UK, membership, the festival and the demonstration.",
  },
  {
    path: "/glossary",
    title: "Malay and Malaysian glossary",
    description:
      "Plain-English definitions of merantau, anak rantau, kampung and other terms used on the site.",
  },
  {
    path: "/contact",
    title: "Contact",
    description:
      "Sample contact details and a clear explanation that nothing is monitored.",
  },
];

export function siteFactsMarkdown() {
  const facts = content.about.key_facts
    .map((fact) => `- ${fact.label}: ${fact.value}`)
    .join("\n");
  const chapterList = chapters.map((chapter) => `- ${chapter.name} (${chapter.city})`).join("\n");

  return `# ${siteName}

> ${siteDescription}

${siteTagline}

## Important

${demoNotice}

- This is a demonstration for the WEB '26 hackathon, not a real organisation.
- There is no backend, no analytics, no cookies and no data storage.
- Forms validate in the browser only. Nothing is sent. No one will reply.
- Riverside Fields is a fictional venue. The site plan is an illustration, not a real map.
- Dates and times are UK time (Europe/London).

## Key facts

${facts}
- Based in: ${content.about.based_in}
- Chapters: ${content.about.chapters.join(", ")}
- Malay name: ${content.about.full_name_malay}

## Chapters

${chapterList}

## Contact (sample only)

- General: ${content.contact.email}
- Festival: ${content.contact.festival_email}
- Helpline: ${content.contact.helpline}
- Address: ${content.contact.address}

## Last updated

${contentUpdatedLabel}
`;
}

export function llmsTxt() {
  const pages = pageList
    .map(
      (page) =>
        `- [${page.title}](${siteUrl}${page.path}): ${page.description}`,
    )
    .join("\n");

  return `${siteFactsMarkdown()}
## Pages

${pages}

## Machine-readable files

- [llms.txt](${siteUrl}/llms.txt): this file.
- [llms-full.txt](${siteUrl}/llms-full.txt): the main content in one Markdown file.
- [about.md](${siteUrl}/about.md): the entity facts in Markdown.
- [festival-rantau-2027.md](${siteUrl}/festival-rantau-2027.md): the event in Markdown.
- [tickets.md](${siteUrl}/tickets.md): ticket tiers in Markdown.
- [faq.md](${siteUrl}/faq.md): the FAQ in Markdown.
- [glossary.md](${siteUrl}/glossary.md): the glossary in Markdown.
- [sitemap.xml](${siteUrl}/sitemap.xml): canonical URLs.
- [robots.txt](${siteUrl}/robots.txt): crawler policy.

## Crawler policy

Search and retrieval crawlers are welcome. Training crawlers are opted out by default. See robots.txt for the exact groups.
`;
}

export function aboutMarkdown() {
  const facts = content.about.key_facts
    .map((fact) => `- **${fact.label}:** ${fact.value}`)
    .join("\n");
  const values = content.vision_mission.values
    .map((value) => `- **${value.name}:** ${value.meaning}`)
    .join("\n");
  const commitments = content.vision_mission.commitments
    .map((item) => `- **${item.title}:** ${item.body}`)
    .join("\n");

  return `# About Rantau UK

${content.about.summary}

${content.about.description}

## Key facts

${facts}

## Name

${content.about.name_meaning}

## Vision

${content.vision_mission.vision}

## Mission

${content.vision_mission.mission}

## Commitments

${commitments}

## Values

${values}

## Is Rantau UK real?

No. ${demoNotice}

## Last updated

${contentUpdatedLabel}
`;
}

export function festivalMarkdown() {
  const event = content.flagship_event;
  const highlights = event.highlights
    .map((item) => `- **${item.title}:** ${item.body}`)
    .join("\n");
  const programme = event.programme
    .map(
      (day) =>
        `### ${day.day}\n\n${day.items
          .map((item) => `- ${item.time} — ${item.title}`)
          .join("\n")}`,
    )
    .join("\n\n");

  return `# Festival Rantau 2027

${event.description}

## Key facts

- Edition: ${event.edition} (27th edition)
- Dates: ${event.dates.display}
- Hours: ${event.hours}
- Venue: ${event.venue}
- Timezone: ${event.dates.timezone}
- Website: ${siteUrl}/festival-rantau-2027

**Riverside Fields is fictional.** The venue, site plan and all event details are invented for the WEB '26 hackathon.

## Highlights

${highlights}

## Programme

${programme}

## Last updated

${contentUpdatedLabel}
`;
}

export function ticketsMarkdown() {
  const event = content.flagship_event;
  const tickets = event.tickets
    .map((ticket) => `| ${ticket.type} | ${ticket.price} |`)
    .join("\n");

  return `# Festival Rantau 2027 tickets

| Pass | Price |
| --- | --- |
${tickets}

- Early bird prices run until 31 March 2027.
- Under-12s go free and do not need a pass.
- All passes are demo passes. No ticket is issued and no payment is taken.
- Venue: ${event.venue}
- Dates: ${event.dates.display}, ${event.hours}
- Timezone: ${event.dates.timezone}

**This is a fictional demonstration.** Nothing is sold, charged or stored.

## Last updated

${contentUpdatedLabel}
`;
}

export function faqMarkdown() {
  const groups = faqsByGroup
    .map(
      (group) =>
        `## ${group.group}\n\n${group.items
          .map((item) => `### ${item.question}\n\n${item.answer}`)
          .join("\n\n")}`,
    )
    .join("\n\n");

  return `# Rantau UK frequently asked questions

${groups}

## Last updated

${contentUpdatedLabel}
`;
}

export function glossaryMarkdown() {
  const terms = glossary
    .map(
      (term) =>
        `### ${term.term}\n\n${term.definition}\n\nWhere it appears: ${term.whereUsed}`,
    )
    .join("\n\n");

  return `# Malay and Malaysian glossary

${terms}

## Last updated

${contentUpdatedLabel}
`;
}

export function committeeMarkdown() {
  const members = committeeMembers
    .map(
      (member) =>
        `### ${member.name} — ${member.role}\n\n- Hometown: ${member.hometown}\n- UK base: ${member.uk_base}\n- Bio: ${member.bio}\n- Quote: “${member.quote}”`,
    )
    .join("\n\n");

  return `# Rantau UK committee 2025–2027

${content.committee.intro}

${members}

All names and biographies are fictional demo content.

## Last updated

${contentUpdatedLabel}
`;
}

export function llmsFullTxt() {
  return [
    siteFactsMarkdown(),
    aboutMarkdown(),
    festivalMarkdown(),
    ticketsMarkdown(),
    committeeMarkdown(),
    faqMarkdown(),
    glossaryMarkdown(),
    `## Chapters\n\n${chapters
      .map(
        (chapter) =>
          `### ${chapter.name} (${chapter.city})\n\n${chapter.longDescription}\n\nMore: ${siteUrl}/chapters/${chapter.slug}`,
      )
      .join("\n\n")}`,
  ].join("\n\n---\n\n");
}
