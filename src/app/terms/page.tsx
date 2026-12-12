import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Terms (demo) — Rantau UK",
  description:
    "Terms for the fictional Rantau UK demonstration: no real tickets, payments, services or advice. The organisation, venue and people are invented for the WEB '26 hackathon.",
  path: "/terms",
  keywords: ["Rantau UK terms", "demo terms", "fictional organisation"],
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Terms (demo)",
            description: "Terms for the fictional Rantau UK demonstration.",
            path: "/terms",
            type: "WebPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms", path: "/terms" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="Terms (demo)"
          title={
            <>
              A demonstration, not a <em>service</em>.
            </>
          }
          lede="Rantau UK is invented. The festival, venue, people, prices and contact details are fictional. Nothing here is a real offer, ticket, payment or support service."
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Terms", path: "/terms" },
          ]}
          meta={["Fictional content", "No payments", "No advice"]}
        >
          <Link className="btn btn--primary btn--lg" href="/privacy">
            Privacy (demo)
          </Link>
          <Link className="btn btn--outline-light btn--lg" href="/contact">
            Contact (demo)
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label="What are these terms?">
              These terms explain the limits of a fictional demonstration. Rantau
              UK, its people, history, figures, venues and contact details are
              invented for the WEB &apos;26 hackathon. The site issues no
              tickets, takes no payments, provides no welfare or legal advice and
              represents no real organisation.
            </AnswerBlock>

            <div className="prose" style={{ marginTop: "36px" }}>
              <h2>Fictional content</h2>
              <p>
                Every person, role, quote, number, venue and contact detail on
                this site is fictional demo content. The site is labelled “Demo
                content — fictional organisation” in the footer, the mobile menu
                and every form.
              </p>

              <h2>No tickets or payments</h2>
              <p>
                The ticket calculator is a demonstration. It issues a demo
                reference, not a ticket, and takes no payment. Festival Rantau
                2027, Riverside Fields and all prices are invented. Do not travel
                to a venue based on this site.
              </p>

              <h2>No advice or real support</h2>
              <p>
                Nothing on this site is welfare, legal, immigration, financial or
                medical advice. The helpline number is a sample. If you need real
                support, contact a real community organisation, your university
                welfare service or a qualified adviser.
              </p>

              <h2>No real organisation</h2>
              <p>
                Rantau UK does not exist. The site does not represent a real
                Malaysian diaspora network and does not use any official crest,
                seal or real organisation&apos;s branding.
              </p>

              <h2>Content and attribution</h2>
              <p>
                The written content is fictional. AI-generated photographs depict
                fictional people and places and are labelled as such. The UK
                outline is derived from Natural Earth public-domain geometry.
                Icons are Phosphor Icons (MIT). The site&apos;s code is a
                demonstration built for the WEB &apos;26 hackathon.
              </p>

              <h2>Changes</h2>
              <p>
                This is a demonstration, so content may change without notice.
                The site does not create accounts, store data or offer a service
                level.
              </p>
            </div>
            <Updated />
          </div>
        </section>

        <PageCta title="Read the honest version of the small print.">
          <Link className="btn btn--primary btn--lg" href="/privacy">
            Privacy (demo)
          </Link>
          <Link className="btn btn--ghost btn--lg" href="/accessibility">
            Accessibility
          </Link>
        </PageCta>
      </main>
    </>
  );
}
