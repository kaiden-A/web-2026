import { ModalButton } from "@/components/site/modal-button";
import { PhotoButton } from "@/components/site/photo-dialog";
import { Icon } from "@/components/ui/icon";
import { involvedPhotos } from "@/data/images";

export function Involved() {
  return (
    <section
      className="involved section edge-top"
      id="involved"
      aria-labelledby="involved-title"
    >
      <div className="wrap">
        <header className="section-masthead">
          <p className="section-masthead__label" aria-hidden="true">
            <span>GET</span> INVOLVED
          </p>
          <div className="section-masthead__aside">
            <h2 className="section-title" id="involved-title">
              There is a place for you here.
            </h2>
            <p className="section-body">
              Membership is free. Volunteering is flexible. And if you run an
              association, a campus society or a business, there is a way in for
              you too.
            </p>
          </div>
        </header>

        <div className="involved-grid">
          <article className="involve-card">
            <div className="involve-card__media">
              <PhotoButton
                {...involvedPhotos.member}
                sizes="(max-width: 720px) 100vw, 42vw"
                loading="lazy"
              />
              <span className="involve-card__icon" aria-hidden="true">
                <Icon name="i-users" />
              </span>
            </div>
            <h3>Become a member</h3>
            <p>Free. Event updates and access to the welfare helpline.</p>
            <ModalButton className="text-link" panel="join">
              Join the network <Icon name="i-arrow-right" />
            </ModalButton>
          </article>
          <article className="involve-card">
            <div className="involve-card__media">
              <PhotoButton
                {...involvedPhotos.volunteer}
                sizes="(max-width: 720px) 100vw, 42vw"
                loading="lazy"
              />
              <span className="involve-card__icon" aria-hidden="true">
                <Icon name="i-hand-heart" />
              </span>
            </div>
            <h3>Volunteer</h3>
            <p>
              Help at the festival, mentor a student or join the helpline rota.
            </p>
            <ModalButton
              className="text-link"
              panel="participate"
              mode="volunteer"
            >
              Offer your time <Icon name="i-arrow-right" />
            </ModalButton>
          </article>
          <article className="involve-card">
            <div className="involve-card__media">
              <PhotoButton
                {...involvedPhotos.affiliate}
                sizes="(max-width: 720px) 100vw, 42vw"
                loading="lazy"
              />
              <span className="involve-card__icon" aria-hidden="true">
                <Icon name="i-link" />
              </span>
            </div>
            <h3>Affiliate your association</h3>
            <p>Campus or regional group? Join the network.</p>
            <ModalButton
              className="text-link"
              panel="participate"
              mode="affiliate"
            >
              Bring your group in <Icon name="i-arrow-right" />
            </ModalButton>
          </article>
          <article className="involve-card">
            <div className="involve-card__media">
              <PhotoButton
                {...involvedPhotos.partner}
                sizes="(max-width: 720px) 100vw, 42vw"
                loading="lazy"
              />
              <span className="involve-card__icon" aria-hidden="true">
                <Icon name="i-sparkle" />
              </span>
            </div>
            <h3>Partner with us</h3>
            <p>Sponsor the festival or a community programme.</p>
            <ModalButton
              className="text-link"
              panel="participate"
              mode="partner"
            >
              Start a conversation <Icon name="i-arrow-right" />
            </ModalButton>
          </article>
        </div>

        <div className="involved__strip">
          <p>
            Not sure where you fit?{" "}
            <ModalButton className="text-link" panel="join">
              Join free
            </ModalButton>{" "}
            and we will point you to the nearest chapter.
          </p>
          <p className="involved__strip-meta">
            No data is collected on this demo site.
          </p>
        </div>
      </div>
    </section>
  );
}
