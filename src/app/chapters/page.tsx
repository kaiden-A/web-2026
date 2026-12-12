import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { ModalButton } from "@/components/site/modal-button";
import { Updated } from "@/components/ui/answer-block";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { chapters } from "@/data/chapters";
import { content } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  chapterItemListSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Rantau UK chapters — Malaysians across Britain",
  description:
    "Rantau UK's seven fictional chapters across Britain: London & South East, Midlands, North West, Yorkshire & North East, Scotland, Wales and South West. Find your nearest chapter.",
  path: "/chapters",
  keywords: [
    "Rantau UK chapters",
    "Malaysian community London",
    "Malaysian society Midlands",
    "Malaysian community Manchester",
    "Malaysian community Scotland",
    "Malaysian community Wales",
  ],
});

const chapterDescription =
  "Rantau UK has seven fictional regional chapters: London & South East, Midlands, North West, Yorkshire & North East, Scotland, Wales and South West. They link 42 affiliated associations and 5,800+ registered members across Britain, from Aberdeen to Plymouth. Each chapter is volunteer-run.";

export default function ChaptersPage() {
  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: "Rantau UK chapters",
            description: chapterDescription,
            path: "/chapters",
            type: "CollectionPage",
          }),
          chapterItemListSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Chapters", path: "/chapters" },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label="The network"
          title={
            <>
              Seven chapters. One thread across <em>Britain</em>.
            </>
          }
          lede="From London & South East to Scotland, each chapter is a local door into the same fictional network. Choose one to meet the people based there."
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Chapters", path: "/chapters" },
          ]}
          meta={[
            "7 regional chapters",
            "42 affiliated associations",
            "5,800+ registered members",
            "100% volunteer-run",
          ]}
        >
          <ModalButton className="btn btn--primary btn--lg" panel="join">
            Join the network — it&apos;s free
          </ModalButton>
          <Link className="btn btn--outline-light btn--lg" href="/festival-rantau-2027">
            Festival Rantau 2027
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <div className="answer-block">
              <p className="answer-block__label">What are the Rantau UK chapters?</p>
              <p>{chapterDescription}</p>
            </div>

            <div className="chapter-grid">
              {chapters.map((chapter) => (
                <Link
                  className="chapter-card"
                  href={`/chapters/${chapter.slug}`}
                  key={chapter.slug}
                >
                  <span className="chapter-card__city">{chapter.city}</span>
                  <span className="chapter-card__name">{chapter.name}</span>
                  <span className="chapter-card__body">{chapter.description}</span>
                  <span className="chapter-card__arrow">Open chapter →</span>
                </Link>
              ))}
            </div>

            <div className="fact-grid">
              {content.about.key_facts
                .filter((fact) => fact.label !== "founded in London")
                .map((fact) => (
                  <div className="fact-grid__item" key={fact.label}>
                    <p className="fact-grid__value">{fact.value}</p>
                    <p className="fact-grid__label">{fact.label}</p>
                  </div>
                ))}
            </div>
            <Updated />
          </div>
        </section>

        <section className="page-section page-section--paper-2">
          <div className="wrap">
            <h2 className="section-heading">How the network fits together.</h2>
            <div className="prose" style={{ marginTop: "24px" }}>
              <p>
                Rantau UK is a network of associations rather than a single club.
                Campus societies and regional groups affiliate to the national
                body, and each of the seven chapters connects members to the
                nearest local activity. The committee is elected by member
                associations and every role is unpaid.
              </p>
              <p>
                The network began with six Malaysian postgraduate students in
                Bloomsbury in 1998. It now links 42 associations, runs a welfare
                helpline, matches new arrivals with buddies and organises
                Festival Rantau. All of these facts belong to a fictional
                organisation created for the WEB &apos;26 hackathon.
              </p>
            </div>
            <div className="related-links">
              <Link className="related-link" href="/#history">
                Read the history
              </Link>
              <Link className="related-link" href="/#committee">
                Meet the committee
              </Link>
              <Link className="related-link" href="/faq">
                Read the FAQ
              </Link>
            </div>
          </div>
        </section>

        <PageCta title="Find your chapter. Then find your people.">
          <ModalButton className="btn btn--primary btn--lg" panel="join">
            Join Rantau UK — it&apos;s free
          </ModalButton>
          <Link className="btn btn--ghost btn--lg" href="/festival-rantau-2027">
            Come to the festival
          </Link>
        </PageCta>
      </main>
    </>
  );
}
