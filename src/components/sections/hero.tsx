import { PhotoButton } from "@/components/site/photo-dialog";
import { Gloss } from "@/components/site/glossary";
import { ModalButton } from "@/components/site/modal-button";
import { Icon } from "@/components/ui/icon";
import { ChapterExplorer } from "@/components/sections/chapter-explorer";

export function Hero() {
  return (
    <section className="hero section" id="about" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__place">
            <span className="meta-dot" aria-hidden="true" /> A home for
            Malaysians in Britain <span aria-hidden="true">·</span> since 1998
          </p>
          <h1 className="hero__title" id="hero-title">
            Far from <em>home</em>,<br />
            close at <em>heart</em>.
          </h1>
          <p className="hero__lede">
            Rantau UK connects Malaysians living in Britain: students, families,
            professionals and the 42 community associations they belong to.
            Everything is run by volunteers, and everyone with a connection to
            Malaysia is welcome.
          </p>
          <div className="hero__actions">
            <ModalButton
              className="btn btn--primary btn--lg"
              panel="tickets"
              tier="early"
            >
              <Icon name="i-ticket" />
              Get Festival Rantau tickets
            </ModalButton>
            <ModalButton className="btn btn--ghost btn--lg" panel="join">
              Join Rantau UK — it&apos;s free
              <Icon name="i-arrow-up-right" />
            </ModalButton>
          </div>
          <p className="hero__fineprint">
            Free to join. No data is collected on this demo site.
          </p>

          <aside
            className="etymology"
            role="note"
            aria-label="What anak rantau means"
          >
            <div className="etymology__rule" aria-hidden="true" />
            <div>
              <p className="etymology__label">
                <span lang="ms">anak rantau</span> <span>noun</span>
              </p>
              <p className="etymology__body">
                To{" "}
                <Gloss
                  term="merantau"
                  definition="To leave home to find your way in the world. The root of rantau, and of every story on this page."
                >
                  merantau
                </Gloss>{" "}
                is to leave home to find your way in the world. The people who do
                it are the{" "}
                <Gloss
                  term="anak rantau"
                  definition="A person who has left home to build a life elsewhere. In Britain, there are tens of thousands of them."
                >
                  anak rantau
                </Gloss>{" "}
                — and in the UK, there are tens of thousands of us.
              </p>
            </div>
          </aside>
        </div>

        <div className="hero__visual">
          <p className="hero-photos__note">
            AI-generated images · fictional people and places
          </p>
          <div className="hero-photos">
            <div className="hero-photo-wrap hero-photo-wrap--a">
              <figure className="hero-photo hero-photo--a">
                <PhotoButton
                  src="/assets/images/hero-communal-table.jpg"
                  alt="A Malaysian community sharing a meal around a long table in a London hall."
                  caption="A Malaysian community sharing a meal around a long table in a London hall."
                  width={1200}
                  height={1500}
                  sizes="(max-width: 980px) 100vw, 40vw"
                />
              </figure>
            </div>
            <figure className="hero-photo hero-photo--b">
              <PhotoButton
                src="/assets/images/hero-teh-tarik.jpg"
                alt="Teh tarik being poured between two steel cups at a community table."
                caption="Teh tarik being poured between two steel cups at a community table."
                width={900}
                height={900}
                sizes="(max-width: 980px) 50vw, 20vw"
              />
            </figure>
            <div className="hero-photo-wrap hero-photo-wrap--c">
              <figure className="hero-photo hero-photo--c">
                <PhotoButton
                  src="/assets/images/hero-london-rain.jpg"
                  alt="A rainy London street at dusk with a warm Malaysian restaurant window."
                  caption="A rainy London street at dusk with a warm Malaysian restaurant window."
                  width={1000}
                  height={1250}
                  sizes="(max-width: 980px) 50vw, 20vw"
                />
              </figure>
            </div>
          </div>

          <ChapterExplorer />

          <div className="hero-seal" aria-hidden="true">
            <strong>42</strong>
            <span>
              associations
              <br />
              across Britain
            </span>
          </div>
          <p className="hero__caption">
            AI-generated images of a fictional network. Not real people or
            places.
          </p>
        </div>
      </div>
    </section>
  );
}
