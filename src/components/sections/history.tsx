import { Fragment } from "react";
import Link from "next/link";
import { PhotoButton } from "@/components/site/photo-dialog";
import { HistorySection } from "@/components/sections/history-section";
import { content } from "@/data/content";
import { historyPhotos } from "@/data/images";

export function History({ showPageLink = false }: { showPageLink?: boolean }) {
  const milestones = content.history.milestones;

  return (
    <HistorySection
      years={milestones.map((milestone) => ({
        year: milestone.year,
        title: milestone.title,
      }))}
    >
      {milestones.map((milestone) => {
        const image = historyPhotos[milestone.year];
        return (
          <Fragment key={milestone.year}>
            <article
              className="milestone"
              id={`year-${milestone.year}`}
              data-milestone={milestone.year}
              data-reveal
            >
              <div className="milestone__art-wrap">
                {image ? (
                  <div className="milestone__art art">
                    <PhotoButton
                      {...image}
                      sizes="(max-width: 980px) 100vw, 46vw"
                      loading="lazy"
                    />
                  </div>
                ) : null}
              </div>
              <div className="milestone__body">
                <p className="milestone__year">{milestone.year}</p>
                <h3 className="milestone__title">{milestone.title}</h3>
                <p>{milestone.body}</p>
              </div>
            </article>

            {milestone.year === 2012 ? (
              <aside className="history-quote" data-reveal>
                <span className="history-quote__mark" aria-hidden="true">
                  “
                </span>
                <p className="history-quote__text">
                  {content.vision_mission.mission}
                </p>
                <p className="history-quote__credit">The Rantau UK mission</p>
              </aside>
            ) : null}
          </Fragment>
        );
      })}
      <p className="history__note">
        Images are AI-generated depictions of fictional people and events. All
        names, places and details are invented.{" "}
        {showPageLink ? (
          <Link className="text-link" href="/history">
            Read the full Rantau UK history
          </Link>
        ) : null}
      </p>
    </HistorySection>
  );
}
