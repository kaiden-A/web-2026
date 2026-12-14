import { chapters } from "@/data/chapters";
import { committeeMembers, content } from "@/data/content";
import { faqsByGroup } from "@/data/faq";
import { glossary } from "@/data/glossary";
import { indexablePages } from "@/data/pages";
import {
  contentUpdatedLabel,
  demoNotice,
  isIndexable,
  siteAnswer,
  siteName,
  siteTagline,
  siteUrl,
} from "@/data/site";
import { searchCrawlers, trainingCrawlers } from "@/data/crawlers";

const canonical = (path: string) =>
  `${siteUrl}${path === "/" ? "" : path}`;

export function siteFactsMarkdown() {
  const facts = content.about.key_facts
    .map((fact) => `- ${fact.label}: ${fact.value}`)
    .join("\n");
  const chapterList = chapters
    .map((chapter) => `- ${chapter.name} (${chapter.city})`)
    .join("\n");

  return `# ${siteName}

> ${siteAnswer}

${siteTagline}

Canonical: ${siteUrl}/

## What is Rantau UK?

${siteAnswer}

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
  const pages = indexablePages
    .map(
      (page) =>
        `- [${page.title}](${canonical(page.path)}): ${page.summary}`,
    )
    .join("\n");

  const policy = isIndexable
    ? `Search and retrieval crawlers are allowed: ${searchCrawlers.join(", ")}.

Training crawlers are disallowed: ${trainingCrawlers.join(", ")}.`
    : "Indexing is disabled for this deployment. robots.txt disallows all crawlers and every HTML page sends noindex, nofollow.";

  return `${siteFactsMarkdown()}
## Pages

${pages}

## Machine-readable files

- [llms.txt](${siteUrl}/llms.txt): this file.
- [llms-full.txt](${siteUrl}/llms-full.txt): the main content in one Markdown file.
- [about.md](${siteUrl}/about.md): the entity facts in Markdown.
- [history.md](${siteUrl}/history.md): the history in Markdown.
- [festival-rantau-2027.md](${siteUrl}/festival-rantau-2027.md): the event in Markdown.
- [tickets.md](${siteUrl}/tickets.md): ticket tiers in Markdown.
- [committee.md](${siteUrl}/committee.md): committee profiles in Markdown.
- [chapters.md](${siteUrl}/chapters.md): chapter summaries in Markdown.
- [faq.md](${siteUrl}/faq.md): the FAQ in Markdown.
- [glossary.md](${siteUrl}/glossary.md): the glossary in Markdown.
- [sitemap.xml](${siteUrl}/sitemap.xml): canonical URLs.
- [robots.txt](${siteUrl}/robots.txt): crawler policy.
- [ai-catalog.json](${siteUrl}/.well-known/ai-catalog.json): machine-readable resource index.

## Crawler policy

${policy}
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

Canonical: ${siteUrl}/

${siteAnswer}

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

export function historyMarkdown() {
  const milestones = content.history.milestones
    .map(
      (milestone) =>
        `### ${milestone.year} — ${milestone.title}\n\n${milestone.body}`,
    )
    .join("\n\n");

  return `# Rantau UK history

Canonical: ${siteUrl}/history

${siteAnswer}

${content.history.intro}

${milestones}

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

Canonical: ${siteUrl}/festival-rantau-2027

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

Canonical: ${siteUrl}/tickets

| Pass | Price |
| --- | --- |
${tickets}

- Early bird prices run until 31 March 2027.
- Under-12s go free and do not need a pass.
- All passes are demo passes. No ticket is issued and no payment is taken.
- Venue: ${event.venue}
- Dates: ${event.dates.display}, ${event.hours}
- Timezone: ${event.dates.timezone}
- Festival page: ${siteUrl}/festival-rantau-2027

**This is a fictional demonstration.** Nothing is sold, charged or stored.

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

Canonical: ${siteUrl}/committee

${content.committee.intro}

${members}

All names and biographies are fictional demo content.

## Last updated

${contentUpdatedLabel}
`;
}

export function chaptersMarkdown() {
  const items = chapters
    .map(
      (chapter) =>
        `### ${chapter.name} (${chapter.city})\n\n${chapter.longDescription}\n\nCanonical: ${siteUrl}/chapters/${chapter.slug}`,
    )
    .join("\n\n");

  return `# Rantau UK chapters

Canonical: ${siteUrl}/chapters

${siteAnswer}

${items}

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

Canonical: ${siteUrl}/faq

${siteAnswer}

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

Canonical: ${siteUrl}/glossary

${terms}

## Last updated

${contentUpdatedLabel}
`;
}

export function llmsFullTxt() {
  return [
    siteFactsMarkdown(),
    aboutMarkdown(),
    historyMarkdown(),
    festivalMarkdown(),
    ticketsMarkdown(),
    committeeMarkdown(),
    chaptersMarkdown(),
    faqMarkdown(),
    glossaryMarkdown(),
  ].join("\n\n---\n\n");
}
