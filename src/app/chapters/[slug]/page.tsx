import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { ModalButton } from "@/components/site/modal-button";
import { AnswerBlock, Updated } from "@/components/ui/answer-block";
import { PageCta } from "@/components/ui/page-cta";
import { PageHero } from "@/components/ui/page-hero";
import { ProfileCard } from "@/components/ui/profile-card";
import { chapters, getChapter } from "@/data/chapters";
import { committeeMembers } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  chapterPlaceSchema,
  personSchema,
  schemaGraph,
  webPageSchema,
} from "@/lib/schema";

interface ChapterPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({
  params,
}: ChapterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return {};

  return pageMetadata({
    title: `${chapter.name} chapter — Malaysians in ${chapter.city}`,
    description: `The ${chapter.name} chapter of Rantau UK, a fictional Malaysian diaspora network based around ${chapter.city}. Meet the committee and explore the chapter.`,
    path: `/chapters/${chapter.slug}`,
    keywords: [
      `${chapter.name} Rantau UK`,
      `Malaysians in ${chapter.city}`,
      `Malaysian community ${chapter.city}`,
      "anak rantau",
      "fictional demonstration",
    ],
  });
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();

  const members = committeeMembers.filter((member) =>
    chapter.memberSlugs.includes(member.slug),
  );

  return (
    <>
      <JsonLd
        data={schemaGraph([
          webPageSchema({
            name: `${chapter.name} chapter`,
            description: chapter.longDescription,
            path: `/chapters/${chapter.slug}`,
            type: "WebPage",
          }),
          chapterPlaceSchema(chapter),
          ...members.map(personSchema),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Chapters", path: "/chapters" },
            { name: chapter.name, path: `/chapters/${chapter.slug}` },
          ]),
        ])}
      />
      <main id="main">
        <PageHero
          label={`Chapter · ${chapter.city}`}
          title={chapter.name}
          lede={chapter.longDescription}
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Chapters", path: "/chapters" },
            { name: chapter.name, path: `/chapters/${chapter.slug}` },
          ]}
          meta={[
            chapter.city,
            chapter.region,
            "Volunteer-run",
            "Part of a fictional network",
          ]}
        >
          <ModalButton className="btn btn--primary btn--lg" panel="join">
            Join this chapter — it&apos;s free
          </ModalButton>
          <Link className="btn btn--outline-light btn--lg" href="/chapters">
            All seven chapters
          </Link>
        </PageHero>

        <section className="page-section page-section--paper">
          <div className="wrap">
            <AnswerBlock label={`What is the ${chapter.name} chapter?`}>
              {`${chapter.name} is one of seven Rantau UK chapters, based around ${chapter.city}. It connects local Malaysian students, families and professionals to the network's 42 affiliated associations and national programmes. Every chapter is volunteer-run and free to join.`}
            </AnswerBlock>

            <h2 className="section-heading" style={{ marginTop: "48px" }}>
              Who you&apos;ll find here.
            </h2>
            <p className="section-deck">
              Committee members based in {chapter.city} and the surrounding
              region. Every role is unpaid.
            </p>
            <div className="profile-grid">
              {members.map((member) => (
                <ProfileCard member={member} key={member.slug} />
              ))}
            </div>
            <Updated />
          </div>
        </section>

        <section className="page-section page-section--paper-2">
          <div className="wrap">
            <h2 className="section-heading">What the chapter connects.</h2>
            <div className="prose" style={{ marginTop: "24px" }}>
              <p>
                The {chapter.name} chapter links local campus societies,
                regional associations, students and families to the national
                network. Members can join the Arrival Buddy scheme, volunteer on
                the welfare helpline rota, or help at Festival Rantau.
              </p>
              <p>
                There is no office and no paid staff in this fictional network:
                every chapter is run by volunteers. The demo join form does not
                send or store anything, so use it only to see how the
                introduction would work.
              </p>
            </div>
            <div className="related-links">
              <Link className="related-link" href="/chapters">
                All chapters
              </Link>
              <Link className="related-link" href="/#involved">
                Get involved
              </Link>
              <Link className="related-link" href="/festival-rantau-2027">
                Festival Rantau 2027
              </Link>
              <Link className="related-link" href="/faq">
                Read the FAQ
              </Link>
            </div>
          </div>
        </section>

        <PageCta title={`There is a place for you in ${chapter.city}.`}>
          <ModalButton className="btn btn--primary btn--lg" panel="join">
            Join Rantau UK — it&apos;s free
          </ModalButton>
          <Link className="btn btn--ghost btn--lg" href="/chapters">
            Explore another chapter
          </Link>
        </PageCta>
      </main>
    </>
  );
}
