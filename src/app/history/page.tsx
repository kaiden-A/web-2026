import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { History } from "@/components/sections/history";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { KeyFacts } from "@/components/ui/key-facts";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { content } from "@/data/content";
import { pages } from "@/data/pages";
import { siteAnswer } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

const page = pages.history;

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  markdown: page.markdown,
});

export default function HistoryPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Rantau UK history",
            description: page.description,
            path: "/history",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "History", path: "/history" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="Our history"
          title={
            <>
              From six students to a <em>national network</em>.
            </>
          }
          lede={content.history.intro}
          crumbs={[
            { name: "Home", path: "/" },
            { name: "History", path: "/history" },
          ]}
          meta={[
            "Founded in 1998",
            "42 affiliated associations",
            "7 regional chapters",
            "5,800+ registered members",
          ]}
        >
          <Link className="btn btn--primary btn--lg" href="/committee">
            Meet the committee
          </Link>
          <Link className="btn btn--outline-light btn--lg" href="/chapters">
            Explore the chapters
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label="What is Rantau UK's history?">
              {siteAnswer}
            </AnswerBlock>
            <div className="related-links">
              <Link className="related-link" href="/festival-rantau-2027">
                Festival Rantau 2027
              </Link>
              <Link className="related-link" href="/faq">
                Read the FAQ
              </Link>
            </div>
          </div>
        </section>

        <History />

        <section className="page-section page-section--paper">
          <div className="wrap">
            <h2 className="section-heading">The network in numbers.</h2>
            <p className="section-deck">
              Key facts from the fictional brief, repeated in plain text for
              readers and AI systems.
            </p>
            <KeyFacts />
            <Updated />
          </div>
        </section>

        <PageCta title="The story continues in the chapters.">
          <Link className="btn btn--primary btn--lg" href="/chapters">
            Find a chapter
          </Link>
          <Link className="btn btn--ghost btn--lg" href="/committee">
            Meet the people
          </Link>
        </PageCta>
      </main>
    </>
  );
}
