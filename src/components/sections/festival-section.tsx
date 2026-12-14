import Link from "next/link";
import { Countdown } from "@/components/sections/countdown";
import { FestivalGallery } from "@/components/sections/festival-gallery";
import {
  FestivalPlanProvider,
  ProgrammeTabs,
} from "@/components/sections/festival-plan";
import { VenueExperience } from "@/components/sections/venue-experience";
import { ModalButton } from "@/components/site/modal-button";
import { Icon } from "@/components/ui/icon";
import { content } from "@/data/content";

const event = content.flagship_event;

export function FestivalStats() {
  return (
    <dl className="festival-stats" aria-label="Festival Rantau 2026 in numbers">
      {event.last_year.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FestivalHead() {
  return (
    <div className="festival__head">
      <div className="festival__titleblock">
        <p className="festival__label" aria-hidden="true">
          <span>Festival</span> Rantau <em>2027</em>
        </p>
        <h2 className="festival__title" id="festival-title">
          A taste of all 13 states, in one London field.
        </h2>
        <p className="festival__lede">{event.description}</p>
        <p className="festival__meta">
          <span>
            Festival Rantau 2027 · {event.edition}
          </span>
          <span>
            {event.dates.display} · {event.hours}
          </span>
          <span>{event.venue}</span>
          <span>All times UK time (Europe/London)</span>
        </p>
      </div>
      <Countdown />
    </div>
  );
}

export function TicketsGrid({ showPageLink = false }: { showPageLink?: boolean }) {
  const [early, standard, family, free] = event.tickets;

  return (
    <div className="tickets" id="tickets">
      <div className="tickets__head">
        <div>
          <h3 className="tickets__title">
            Pick a pass. The field does the rest.
          </h3>
        </div>
        <p className="tickets__note">
          Early bird prices run until 31 March 2027. Under 12s go free. All
          passes are demo passes; no payment is taken.{" "}
          {showPageLink ? (
            <Link className="text-link" href="/tickets">
              See all ticket tiers and prices
            </Link>
          ) : null}
        </p>
      </div>
      <div className="ticket-grid">
        <article className="ticket-card">
          <h4 className="ticket-card__tag">Early bird</h4>
          <p className="ticket-card__price">{early.price}</p>
          <p className="ticket-card__label">Until 31 Mar 2027</p>
          <ModalButton
            className="btn btn--gold btn--full"
            panel="tickets"
            tier="early"
          >
            Choose early bird
          </ModalButton>
        </article>
        <article className="ticket-card">
          <h4 className="ticket-card__tag">Day pass</h4>
          <p className="ticket-card__price">{standard.price}</p>
          <p className="ticket-card__label">Standard day pass</p>
          <ModalButton
            className="btn btn--outline-light btn--full"
            panel="tickets"
            tier="standard"
          >
            Choose day pass
          </ModalButton>
        </article>
        <article className="ticket-card ticket-card--feature">
          <h4 className="ticket-card__tag">Family</h4>
          <p className="ticket-card__price">{family.price}</p>
          <p className="ticket-card__label">2 adults + 3 kids</p>
          <ModalButton
            className="btn btn--gold btn--full"
            panel="tickets"
            tier="family"
          >
            Choose family pass
          </ModalButton>
        </article>
        <article className="ticket-card">
          <h4 className="ticket-card__tag">Under 12s</h4>
          <p className="ticket-card__price">{free.price}</p>
          <p className="ticket-card__label">No pass needed</p>
          <ModalButton
            className="btn btn--outline-light btn--full"
            panel="tickets"
            tier="free"
          >
            See what&apos;s included
          </ModalButton>
        </article>
      </div>
      <div className="festival__actions">
        <ModalButton
          className="btn btn--gold btn--lg"
          panel="tickets"
          tier="early"
        >
          <Icon name="i-ticket" />
          Get early-bird tickets
        </ModalButton>
        <ModalButton
          className="btn btn--outline-light btn--lg"
          panel="participate"
          mode="volunteer"
        >
          Volunteer at the festival
        </ModalButton>
        <ModalButton
          className="btn btn--outline-light btn--lg"
          panel="participate"
          mode="stall"
        >
          Apply for a stall
        </ModalButton>
      </div>
    </div>
  );
}

export function FestivalSection() {
  return (
    <section
      className="festival section edge-top"
      id="festival"
      aria-labelledby="festival-title"
    >
      <div className="wrap">
        <FestivalHead />
        <FestivalStats />
        <FestivalGallery />
        <VenueExperience />
        <FestivalPlanProvider>
          <ProgrammeTabs days={content.flagship_event.programme} />
        </FestivalPlanProvider>
        <TicketsGrid showPageLink />
      </div>
    </section>
  );
}
