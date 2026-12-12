import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { CommitteeSection } from "@/components/sections/committee";
import { DoorBand } from "@/components/sections/door-band";
import { FestivalSection } from "@/components/sections/festival-section";
import { Hero } from "@/components/sections/hero";
import { History } from "@/components/sections/history";
import { Involved } from "@/components/sections/involved";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { StatsBand } from "@/components/sections/stats-band";
import { Tagline } from "@/components/sections/tagline";
import { Vision } from "@/components/sections/vision";
import { Voices } from "@/components/sections/voices";
import { committeeMembers } from "@/data/content";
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

export const metadata: Metadata = pageMetadata({
  title: "Rantau UK — Malaysian diaspora network (fictional demo)",
  description: siteDescription,
  path: "/",
  keywords: [
    "Rantau UK",
    "Malaysian diaspora UK",
    "Malaysian community Britain",
    "anak rantau",
    "Festival Rantau 2027",
    "fictional demonstration",
  ],
  markdown: "/about.md",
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
        <StatsBand />
        <Tagline />
        <History />
        <Vision />
        <CommitteeSection />
        <FestivalSection />
        <Voices />
        <Involved />
        <DoorBand />
        <NewsletterForm />
      </main>
    </>
  );
}
