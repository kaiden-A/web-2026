import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { ModalButton } from "@/components/site/modal-button";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { faqs } from "@/data/faq";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  faqSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Rantau UK FAQ — membership, chapters and Festival Rantau 2027",
  description:
    "Direct answers about Rantau UK: what it is, whether it is real, membership, chapters, Festival Rantau 2027 tickets and what this demo does with data.",
  path: "/faq",
  keywords: [
    "Rantau UK FAQ",
    "Malaysian diaspora network",
    "anak rantau meaning",
    "Festival Rantau tickets",
    "Rantau UK membership",
    "fictional organisation demo",
  ],
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Rantau UK frequently asked questions",
            description:
              "Direct answers about the fictional Rantau UK network, membership, chapters, Festival Rantau 2027 and the demonstration.",
            path: "/faq",
            type: "WebPage",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="Questions"
          title={
            <>
              The short answers, without the <em>runaround</em>.
            </>
          }
          lede="What Rantau UK is, whether it is real, how membership and chapters work, and what to expect from Festival Rantau 2027. Every answer is written to stand on its own."
          crumbs={[
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]}
          meta={["18 answers", "4 groups", "Updated 12 December 2026"]}
        >
          <Link className="btn btn--primary btn--lg" href="/chapters">
            Explore the chapters
          </Link>
          <ModalButton className="btn btn--outline-light btn--lg" panel="join">
            Join the demo network
          </ModalButton>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label="What is Rantau UK in one answer?">
              {faqs[0].answer}
            </AnswerBlock>
            <FaqAccordion items={faqs} grouped />
            <Updated />
          </div>
        </section>

        <PageCta title="Still curious? The rest of the site goes deeper.">
          <Link className="btn btn--primary btn--lg" href="/glossary">
            Read the glossary
          </Link>
          <Link className="btn btn--ghost btn--lg" href="/festival-rantau-2027">
            Festival Rantau 2027
          </Link>
        </PageCta>
      </main>
    </>
  );
}
