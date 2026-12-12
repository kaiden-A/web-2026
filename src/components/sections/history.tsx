import { Fragment } from "react";
import { PhotoButton } from "@/components/site/photo-dialog";
import { HistorySection } from "@/components/sections/history-section";
import { content } from "@/data/content";
import { networkDiagramInner } from "@/data/svg";

const historyImages: Record<
  number,
  {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }
> = {
  1998: {
    src: "/assets/images/history-1998-bloomsbury.jpg",
    alt: "A group of Malaysian postgraduate students around a desktop computer in a 1990s London student kitchen.",
    caption:
      "A group of Malaysian postgraduate students around a desktop computer in a 1990s London student kitchen.",
    width: 1600,
    height: 1067,
  },
  2001: {
    src: "/assets/images/history-2001-festival.jpg",
    alt: "A packed north London church hall in 2001 with a Malaysian community feast.",
    caption:
      "A packed north London church hall in 2001 with a Malaysian community feast.",
    width: 1600,
    height: 1067,
  },
  2006: {
    src: "/assets/images/history-2006-network.jpg",
    alt: "Malaysian community organisers planning around a map in a British community hall.",
    caption:
      "Malaysian community organisers planning around a map in a British community hall.",
    width: 1600,
    height: 1067,
  },
  2012: {
    src: "/assets/images/history-2012-welfare.jpg",
    alt: "A volunteer taking a helpline call at a community desk.",
    caption: "A volunteer taking a helpline call at a community desk.",
    width: 1600,
    height: 1067,
  },
  2017: {
    src: "/assets/images/history-2017-arrival.jpg",
    alt: "A new Malaysian student with a suitcase being met at a UK train station.",
    caption:
      "A new Malaysian student with a suitcase being met at a UK train station.",
    width: 1600,
    height: 1067,
  },
  2020: {
    src: "/assets/images/history-2020-home.jpg",
    alt: "A cosy living room with a laptop showing a virtual Malaysian gathering.",
    caption:
      "A cosy living room with a laptop showing a virtual Malaysian gathering.",
    width: 1600,
    height: 1067,
  },
  2023: {
    src: "/assets/images/history-2023-field.jpg",
    alt: "A crowded Malaysian food festival under string lights in a London park.",
    caption:
      "A crowded Malaysian food festival under string lights in a London park.",
    width: 1600,
    height: 1067,
  },
};

export function History() {
  const milestones = content.history.milestones;

  return (
    <HistorySection
      years={milestones.map((milestone) => ({
        year: milestone.year,
        title: milestone.title,
      }))}
    >
      {milestones.map((milestone) => {
        const image = historyImages[milestone.year];
        return (
          <Fragment key={milestone.year}>
            <article
              className="milestone"
              id={`year-${milestone.year}`}
              data-milestone={milestone.year}
              data-reveal
            >
              <div className="milestone__art-wrap">
                {milestone.year === 2026 ? (
                  <div
                    className="milestone__art art art--linen"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 360 220"
                      dangerouslySetInnerHTML={{ __html: networkDiagramInner }}
                    />
                  </div>
                ) : image ? (
                  <div className="milestone__art art">
                    <PhotoButton
                      {...image}
                      sizes="(max-width: 980px) 100vw, 46vw"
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
        Images are AI-generated depictions of fictional people and events. The
        2026 network diagram is an illustration. All names, places and details
        are invented.
      </p>
    </HistorySection>
  );
}
