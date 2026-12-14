import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { CommitteeSection } from "@/components/sections/committee";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { KeyFacts } from "@/components/ui/key-facts";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { committeeMembers, content } from "@/data/content";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  committeeListSchema,
  personSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

const page = pages.committee;

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  markdown: page.markdown,
});

export default function CommitteePage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Rantau UK committee 2025–2027",
            description: page.description,
            path: "/committee",
          }),
          committeeListSchema(),
          ...committeeMembers.map(personSchema),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Committee", path: "/committee" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="The people"
          title={
            <>
              Eight people. One <em>unpaid network</em>.
            </>
          }
          lede={content.committee.intro}
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Committee", path: "/committee" },
          ]}
          meta={[
            "Committee 2025–2027",
            "8 members",
            "100% volunteer-run",
            "Fictional profiles",
          ]}
        >
          <Link className="btn btn--primary btn--lg" href="/chapters">
            See the chapters
          </Link>
          <Link
            className="btn btn--outline-light btn--lg"
            href="/festival-rantau-2027"
          >
            Festival Rantau 2027
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label="Who runs Rantau UK?">
              Rantau UK is run by eight unpaid committee members elected by
              member associations at the 2025 AGM. The fictional committee
              includes a President, Vice President, Secretary-General, Treasurer,
              Students &amp; Youth Director, Welfare Director, Festival Director
              and Partnerships &amp; Comms Director. Each member is based in a
              different UK chapter and brings a different part of the Malaysian
              diaspora experience.
            </AnswerBlock>
            <KeyFacts
              label="Rantau UK committee key facts"
              exclude={["founded in London"]}
            />
          </div>
        </section>

        <CommitteeSection />

        <section className="page-section page-section--paper">
          <div className="wrap">
            <Updated />
            <div className="related-links">
              <Link className="related-link" href="/history">
                Read the full history
              </Link>
              <Link className="related-link" href="/faq">
                Read the FAQ
              </Link>
            </div>
          </div>
        </section>

        <PageCta title="Every role is unpaid. Every chapter is local.">
          <Link className="btn btn--primary btn--lg" href="/chapters">
            Find your chapter
          </Link>
          <Link className="btn btn--ghost btn--lg" href="/history">
            Read the story
          </Link>
        </PageCta>
      </main>
    </>
  );
}
