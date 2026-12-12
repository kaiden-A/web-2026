import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { glossary } from "@/data/glossary";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  definedTermSetSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Malay and Malaysian glossary — merantau, anak rantau and more",
  description:
    "Plain-English definitions of merantau, anak rantau, kampung, balik kampung, muhibbah, gotong-royong, hormat and other Malay and Malaysian terms used across Rantau UK.",
  path: "/glossary",
  keywords: [
    "merantau meaning",
    "anak rantau meaning",
    "balik kampung meaning",
    "muhibbah meaning",
    "gotong royong meaning",
    "Malay glossary",
    "Malaysian terms",
  ],
});

export default function GlossaryPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Malay and Malaysian glossary",
            description:
              "Definitions of the Malay and Malaysian terms used across the Rantau UK demonstration site.",
            path: "/glossary",
            type: "WebPage",
          }),
          definedTermSetSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Glossary", path: "/glossary" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="Words we use"
          title={
            <>
              A small glossary for a long <em>journey</em>.
            </>
          }
          lede="Merantau, anak rantau, kampung, balik kampung: the Malay and Malaysian words that carry the Rantau UK story, explained in plain English."
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Glossary", path: "/glossary" },
          ]}
          meta={[`${glossary.length} terms`, "English explanations", "No language toggle required"]}
        >
          <Link className="btn btn--primary btn--lg" href="/faq">
            Read the FAQ
          </Link>
          <Link className="btn btn--outline-light btn--lg" href="/#about">
            Back to the story
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label="What does merantau mean?">
              Merantau is the act of leaving home to find your way in the world.
              The people who do it are the anak rantau. In this fictional
              network, the word describes Malaysians who have moved to Britain
              to study, work or build a family life.
            </AnswerBlock>

            <div className="glossary-grid">
              {glossary.map((term) => (
                <article className="glossary-card" id={term.id} key={term.id}>
                  <h2 className="glossary-card__term">{term.term}</h2>
                  <p className="glossary-card__def">{term.definition}</p>
                  <p className="glossary-card__where">
                    <strong>Where it appears:</strong> {term.whereUsed}
                  </p>
                </article>
              ))}
            </div>
            <Updated />
          </div>
        </section>

        <PageCta title="Words are only the start. The network is the rest.">
          <Link className="btn btn--primary btn--lg" href="/chapters">
            Explore the chapters
          </Link>
          <Link className="btn btn--ghost btn--lg" href="/festival-rantau-2027">
            Festival Rantau 2027
          </Link>
        </PageCta>
      </main>
    </>
  );
}
