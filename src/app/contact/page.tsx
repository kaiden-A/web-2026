import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { content } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Contact Rantau UK (demo details)",
  description:
    "Sample contact details for the fictional Rantau UK network. Nothing is monitored, no form sends data, and no one will reply. The real answer is that this is a demonstration.",
  path: "/contact",
  keywords: [
    "Rantau UK contact",
    "Malaysian diaspora network contact",
    "fictional organisation demo",
  ],
});

const contactCards = [
  {
    label: "General enquiries",
    value: content.contact.email,
    note: "Sample address only. Not monitored.",
  },
  {
    label: "Festival enquiries",
    value: content.contact.festival_email,
    note: "Sample address only. Not monitored.",
  },
  {
    label: "Helpline",
    value: content.contact.helpline,
    note: "Sample number. Not a real support line.",
  },
  {
    label: "Address",
    value: content.contact.address,
    note: "Sample address. The organisation is fictional.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Contact Rantau UK",
            description:
              "Sample contact details for the fictional Rantau UK demonstration.",
            path: "/contact",
            type: "ContactPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="Contact"
          title={
            <>
              A real-looking contact page for a <em>fictional</em> network.
            </>
          }
          lede="These details are samples from the WEB '26 brief. Nothing is monitored, no one will reply, and the site does not send or store anything you type."
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]}
          meta={["Sample details", "No backend", "No data collection"]}
        >
          <Link className="btn btn--primary btn--lg" href="/faq">
            Read the FAQ first
          </Link>
          <Link className="btn btn--outline-light btn--lg" href="/#involved">
            See how to get involved
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label="How do I contact Rantau UK?">
              You cannot contact the real organisation, because there is no real
              organisation. The email addresses, phone number and address on
              this page are fictional samples. Use the demo forms to see how an
              enquiry would look, but nothing is sent and no one will reply.
            </AnswerBlock>

            <div className="fact-grid">
              {contactCards.map((card) => (
                <div className="fact-grid__item" key={card.label}>
                  <p className="fact-grid__label">{card.label}</p>
                  <p className="fact-grid__value" style={{ fontSize: "1.1rem", lineHeight: 1.4 }}>
                    {card.value}
                  </p>
                  <p className="fact-grid__label" style={{ textTransform: "none" }}>
                    {card.note}
                  </p>
                </div>
              ))}
            </div>
            <Updated />

            <div className="prose" style={{ marginTop: "40px" }}>
              <h2>What this demo does not do</h2>
              <ul>
                <li>It does not send email or create a support ticket.</li>
                <li>It does not store names, email addresses or messages.</li>
                <li>It does not offer real welfare, legal or immigration advice.</li>
                <li>It does not sell tickets or take payments.</li>
                <li>It does not represent a real Malaysian community organisation.</li>
              </ul>
              <p>
                If you need real support in the UK, contact a real community
                organisation, your university welfare service or a qualified
                adviser. This page cannot help with a real enquiry.
              </p>
            </div>

            <div className="related-links">
              <Link className="related-link" href="/faq">
                FAQ
              </Link>
              <Link className="related-link" href="/chapters">
                Chapters
              </Link>
              <Link className="related-link" href="/privacy">
                Privacy (demo)
              </Link>
              <Link className="related-link" href="/accessibility">
                Accessibility
              </Link>
            </div>
          </div>
        </section>

        <PageCta title="Try the demo. Then read the honest small print.">
          <Link className="btn btn--primary btn--lg" href="/privacy">
            Privacy (demo)
          </Link>
          <Link className="btn btn--ghost btn--lg" href="/terms">
            Terms (demo)
          </Link>
        </PageCta>
      </main>
    </>
  );
}
