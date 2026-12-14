import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import {
  FestivalPlanProvider,
  ProgrammeStatic,
} from "@/components/sections/festival-plan";
import {
  FestivalStats,
  TicketsGrid,
} from "@/components/sections/festival-section";
import { Countdown } from "@/components/sections/countdown";
import { FestivalGallery } from "@/components/sections/festival-gallery";
import { VenueExperience } from "@/components/sections/venue-experience";
import { ModalButton } from "@/components/site/modal-button";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { content } from "@/data/content";
import { faqs } from "@/data/faq";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  eventSchema,
  faqSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

const event = content.flagship_event;
const festivalFaqs = faqs.filter(
  (item) => item.group === "Festival Rantau 2027",
);

const festivalDescription =
  "Festival Rantau 2027 is the 27th edition of a fictional two-day Malaysian festival at Riverside Fields, London. It runs Saturday 12 and Sunday 13 June 2027, 11:00–21:00 UK time, with food stalls, performances, a kids' zone, talks and a pasar malam. The venue is invented for the WEB '26 hackathon.";

export const metadata: Metadata = pageMetadata({
  title: "Festival Rantau 2027 — dates, tickets and programme",
  description:
    "Festival Rantau 2027 is a fictional two-day Malaysian festival at Riverside Fields, London, on 12–13 June 2027. See the programme, ticket tiers, venue plan and FAQ.",
  path: "/festival-rantau-2027",
  keywords: [
    "Festival Rantau 2027",
    "Malaysian festival London",
    "Riverside Fields",
    "Malaysian food festival",
    "pasar malam London",
    "fictional festival demo",
  ],
  markdown: "/festival-rantau-2027.md",
});

export default function FestivalPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Festival Rantau 2027",
            description: festivalDescription,
            path: "/festival-rantau-2027",
            type: "WebPage",
          }),
          eventSchema(),
          faqSchema(festivalFaqs, "/festival-rantau-2027"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Festival Rantau 2027", path: "/festival-rantau-2027" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="Festival Rantau 2027"
          title={
            <>
              A taste of all 13 states, in one <em>London</em> field.
            </>
          }
          lede={event.description}
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Festival Rantau 2027", path: "/festival-rantau-2027" },
          ]}
          meta={[
            "27th edition",
            event.dates.display,
            event.hours,
            "Riverside Fields, London (fictional venue)",
            "All times UK time (Europe/London)",
          ]}
        >
          <ModalButton className="btn btn--primary btn--lg" panel="tickets" tier="early">
            Get early-bird tickets
          </ModalButton>
          <ModalButton
            className="btn btn--outline-light btn--lg"
            panel="participate"
            mode="volunteer"
          >
            Volunteer at the festival
          </ModalButton>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <div className="event-intro-grid">
              <div>
                <AnswerBlock label="What is Festival Rantau 2027?">
                  {festivalDescription}
                </AnswerBlock>
                <div className="fact-grid">
                  <div className="fact-grid__item">
                    <p className="fact-grid__value">27th</p>
                    <p className="fact-grid__label">Edition</p>
                  </div>
                  <div className="fact-grid__item">
                    <p className="fact-grid__value">12–13</p>
                    <p className="fact-grid__label">June 2027</p>
                  </div>
                  <div className="fact-grid__item">
                    <p className="fact-grid__value">11–21</p>
                    <p className="fact-grid__label">Both days, UK time</p>
                  </div>
                  <div className="fact-grid__item">
                    <p className="fact-grid__value">£8</p>
                    <p className="fact-grid__label">Early bird, until 31 Mar</p>
                  </div>
                </div>
                <Updated />
              </div>
              <Countdown />
            </div>
          </div>
        </section>

        <section
          className="festival section festival-detail"
          aria-labelledby="festival-details-title"
        >
          <div className="wrap">
            <h2
              className="section-heading section-heading--cream"
              id="festival-details-title"
            >
              The field, the programme, the passes.
            </h2>
            <p className="section-deck section-deck--cream">
              A fictional venue plan, two full days of programming and four demo
              ticket tiers. Every fact on this page is invented for the WEB
              &apos;26 hackathon.
            </p>
            <FestivalStats />
            <FestivalGallery />
            <VenueExperience />
            <FestivalPlanProvider>
              <ProgrammeStatic days={event.programme} />
            </FestivalPlanProvider>
            <TicketsGrid />
          </div>
        </section>

        <section
          className="page-section page-section--paper"
          aria-labelledby="festival-faq-title"
        >
          <div className="wrap">
            <h2 className="section-heading" id="festival-faq-title">
              Festival questions, answered.
            </h2>
            <p className="section-deck">
              Dates, tickets, the venue and the demo rules. Each answer is
              written to stand on its own.
            </p>
            <FaqAccordion items={festivalFaqs} />
            <Updated />
          </div>
        </section>

        <PageCta title="Make a weekend of it. Or make it your first Rantau event.">
          <ModalButton className="btn btn--primary btn--lg" panel="tickets" tier="early">
            Get Festival Rantau tickets
          </ModalButton>
          <Link className="btn btn--ghost btn--lg" href="/chapters">
            Explore the chapters
          </Link>
        </PageCta>
      </main>
    </>
  );
}
