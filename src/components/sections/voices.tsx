import { PhotoButton } from "@/components/site/photo-dialog";
import { storyPhotos } from "@/data/images";

export function Voices() {
  return (
    <section className="voices section edge-top" aria-labelledby="voices-title">
      <div className="wrap">
        <header className="section-masthead">
          <p className="section-masthead__label" aria-hidden="true">
            <span>OUR</span> STORIES
          </p>
          <div className="section-masthead__aside">
            <h2 className="section-title" id="voices-title">
              What it feels like to land.
            </h2>
            <p className="section-body">
              Two members, two chapters, one familiar feeling: someone was
              already there.
            </p>
          </div>
        </header>
        <div className="voice-grid">
          <figure className="voice voice--feature" data-reveal>
            <div className="voice__inner">
              <div className="voice__portrait">
                <PhotoButton
                  {...storyPhotos.aina}
                  sizes="(max-width: 860px) 100vw, 30vw"
                  loading="lazy"
                />
              </div>
              <div className="voice__content">
                <span className="voice__mark" aria-hidden="true">
                  “
                </span>
                <blockquote>
                  I landed in Leeds knowing nobody. Within a week my buddy had
                  shown me the halal butcher and the best mamak in town.
                </blockquote>
                <figcaption>
                  <span>
                    <strong>Aina, 19</strong>
                    <small>First-year student, Leeds (fictional)</small>
                  </span>
                </figcaption>
              </div>
            </div>
          </figure>
          <figure className="voice voice--aside" data-reveal>
            <div className="voice__portrait voice__portrait--aside">
              <PhotoButton
                {...storyPhotos.ravi}
                sizes="(max-width: 860px) 100vw, 28vw"
                loading="lazy"
              />
            </div>
            <div className="voice__content">
              <span className="voice__mark" aria-hidden="true">
                “
              </span>
              <blockquote>
                Festival Rantau is the one weekend a year my kids hear Bahasa
                all day. It feels like balik kampung.
              </blockquote>
              <figcaption>
                <span>
                  <strong>Ravi, 42</strong>
                  <small>Parent, Manchester (fictional)</small>
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
