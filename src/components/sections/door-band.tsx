import { ModalButton } from "@/components/site/modal-button";
import { Icon } from "@/components/ui/icon";

export function DoorBand() {
  return (
    <section className="door-band" aria-labelledby="door-title">
      <h2 className="visually-hidden" id="door-title">
        Two ways to join in
      </h2>
      <div className="wrap door-band__grid">
        <div className="door-wrap">
          <article className="door door--coral">
            <p className="door__label">
              For you, and anyone at your table
            </p>
            <h3 className="door__title">
              Join the network<span aria-hidden="true">.</span>
            </h3>
            <p className="door__body">
              Free to join, always. Tell us where you are and we will point you
              to the nearest chapter, buddy or helpline.
            </p>
            <ModalButton className="door__action" panel="join">
              Join Rantau UK — it&apos;s free{" "}
              <Icon name="i-arrow-up-right" />
            </ModalButton>
          </article>
        </div>
        <div className="door-wrap">
          <article className="door door--navy">
            <p className="door__label">For two days in June</p>
            <h3 className="door__title">
              Come to the festival<span aria-hidden="true">.</span>
            </h3>
            <p className="door__body">
              Thirteen states, one London field, and a pasar malam that runs
              until the lights go down. Everyone is welcome.
            </p>
            <ModalButton
              className="door__action"
              panel="tickets"
              tier="early"
            >
              Get Festival Rantau tickets{" "}
              <Icon name="i-arrow-up-right" />
            </ModalButton>
          </article>
        </div>
      </div>
    </section>
  );
}
