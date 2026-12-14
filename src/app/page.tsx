import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { CommitteeSection } from "@/components/sections/committee";
import { DoorBand } from "@/components/sections/door-band";
import { FestivalSection } from "@/components/sections/festival-section";
import { Hero } from "@/components/sections/hero";
import { History } from "@/components/sections/history";
import { Involved } from "@/components/sections/involved";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { SiteSummary } from "@/components/sections/site-summary";
import { StatsBand } from "@/components/sections/stats-band";
import { Tagline } from "@/components/sections/tagline";
import { Vision } from "@/components/sections/vision";
import { Voices } from "@/components/sections/voices";
import { committeeMembers } from "@/data/content";
import { pages } from "@/data/pages";
import { contentUpdated, siteDescription } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  chapterItemListSchema,
  committeeListSchema,
  eventSchema,
  personSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

const page = pages.home;

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  markdown: page.markdown,
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Rantau UK — Malaysian diaspora network",
            description: siteDescription,
            path: "/",
            dateModified: contentUpdated,
          }),
          eventSchema(),
          chapterItemListSchema(),
          committeeListSchema(),
          ...committeeMembers.map(personSchema),
        ])}
      />
      <main id="main">
        <Hero />
        <SiteSummary />
        <StatsBand />
        <Tagline />
        <History showPageLink />
        <Vision />
        <CommitteeSection showPageLink />
        <FestivalSection />
        <Voices />
        <Involved />
        <DoorBand />
        <NewsletterForm />
      </main>
    </>
  );
}
