import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { TicketsGrid } from "@/components/sections/festival-section";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { faqs } from "@/data/faq";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  eventSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

const page = pages.tickets;
const ticketFaqs = faqs.filter(
  (item) => item.group === "Festival Rantau 2027",
);

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  markdown: page.markdown,
});

export default function TicketsPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Festival Rantau 2027 tickets",
            description: page.description,
            path: "/tickets",
          }),
          eventSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Festival Rantau 2027", path: "/festival-rantau-2027" },
            { name: "Tickets", path: "/tickets" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="Tickets"
          title={
            <>
              Four passes. One <em>fictional</em> weekend.
            </>
          }
          lede="Festival Rantau 2027 runs 11:00–21:00 on Saturday 12 and Sunday 13 June 2027 at Riverside Fields, London. These are demo prices only: no ticket is issued and no payment is taken."
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Festival Rantau 2027", path: "/festival-rantau-2027" },
            { name: "Tickets", path: "/tickets" },
          ]}
          meta={[
            "Early bird £8 until 31 March 2027",
            "Day pass £12",
            "Family pass £30",
            "Under-12s free",
          ]}
        >
          <Link
            className="btn btn--outline-light btn--lg"
            href="/festival-rantau-2027"
          >
            Back to Festival Rantau 2027
          </Link>
          <Link className="btn btn--primary btn--lg" href="/faq">
            Read the ticket FAQ
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label="How much are Festival Rantau 2027 tickets?">
              The fictional ticket tiers are £8 early bird (until 31 March
              2027), £12 standard day pass, £30 family pass (2 adults + 3 kids),
              and free for under-12s. All passes are demo passes; the checkout
              calculates a total but issues no ticket and takes no payment.
            </AnswerBlock>
          </div>
        </section>

        <section
          className="festival section"
          aria-labelledby="ticket-prices-title"
        >
          <div className="wrap">
            <h2
              className="section-heading section-heading--cream"
              id="ticket-prices-title"
            >
              Ticket tiers and prices.
            </h2>
            <p className="section-deck section-deck--cream">
              Every price is plain text and repeated in the event structured
              data. Nothing here is a real offer.
            </p>
            <TicketsGrid />
          </div>
        </section>

        <section className="page-section page-section--paper-2" aria-labelledby="ticket-faq-title">
          <div className="wrap">
            <h2 className="section-heading" id="ticket-faq-title">
              Ticket questions, answered.
            </h2>
            <FaqAccordion items={ticketFaqs} />
            <Updated />
          </div>
        </section>

        <PageCta title="See the full weekend before you choose.">
          <Link className="btn btn--primary btn--lg" href="/festival-rantau-2027">
            Programme, venue and FAQ
          </Link>
          <Link className="btn btn--ghost btn--lg" href="/chapters">
            Explore the chapters
          </Link>
        </PageCta>
      </main>
    </>
  );
}
