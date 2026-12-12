import { ModalButton } from "@/components/site/modal-button";
import { Icon } from "@/components/ui/icon";

const commitments = [
  {
    icon: "i-link",
    title: "Connect",
    body: "Link every campus society and regional association into one network.",
  },
  {
    icon: "i-hand-heart",
    title: "Support",
    body: "Make sure no Malaysian in the UK faces a crisis alone.",
  },
  {
    icon: "wau",
    title: "Celebrate",
    body: "Keep every festival, language and tradition of Malaysia alive here.",
  },
  {
    icon: "i-plant",
    title: "Give back",
    body: "Help members build careers and contribute in the UK and back home.",
  },
] as const;

export function Vision() {
  return (
    <section
      className="vision section edge-top"
      id="vision"
      aria-labelledby="vision-title"
    >
      <div className="wrap">
        <header className="section-masthead">
          <p className="section-masthead__label" aria-hidden="true">
            <span>WHY</span> RANTAU
          </p>
          <div className="section-masthead__aside">
            <h2 className="section-title" id="vision-title">
              A Britain where every Malaysian feels at home.
            </h2>
            <p className="section-body">
              The vision is the horizon. The mission is the work: connect,
              support and celebrate, so no one has to find their way alone.
            </p>
          </div>
        </header>

        <div className="vision__grid">
          <div className="vision__statement">
            <p className="statement__label">Our vision</p>
            <p className="statement__text">
              “A Britain where every Malaysian feels at home, and every home has
              a little Malaysia in it.”
            </p>
            <div className="statement__rule" aria-hidden="true" />
            <p className="statement__label">Our mission</p>
            <p className="statement__mission">
              To connect, support and celebrate Malaysians across the UK, so no
              one has to find their way alone.
            </p>
            <div className="statement__thread" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="commitments">
            {commitments.map((item) => (
              <article className="commitment" data-reveal key={item.title}>
                <span className="commitment__icon">
                  <Icon
                    name={item.icon}
                    className={item.icon === "wau" ? "icon icon--wau" : "icon"}
                  />
                </span>
                <div>
                  <h3 className="commitment__title">{item.title}</h3>
                  <p>{item.body}</p>
                  {item.title === "Support" ? (
                    <ModalButton
                      className="text-link"
                      panel="participate"
                      mode="volunteer"
                    >
                      Join the helpline rota <Icon name="i-arrow-right" />
                    </ModalButton>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="values">
          <p className="values__label">The values we carry</p>
          <div className="values__grid">
            <article className="value">
              <h3 className="value__name">Muhibbah</h3>
              <p className="value__meaning">
                Goodwill across every race, faith and state.
              </p>
              <span className="value__motif" aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <path d="M24 4l5.5 14.5L44 24l-14.5 5.5L24 44l-5.5-14.5L4 24l14.5-5.5Z" />
                </svg>
              </span>
            </article>
            <article className="value">
              <h3 className="value__name">Gotong-royong</h3>
              <p className="value__meaning">
                We get things done together, as volunteers.
              </p>
              <span className="value__motif" aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <path d="M8 24c0-8.8 7.2-16 16-16s16 7.2 16 16M8 24v14h10V24M30 24v14h10V24" />
                </svg>
              </span>
            </article>
            <article className="value">
              <h3 className="value__name">Hormat</h3>
              <p className="value__meaning">
                Respect for each other and for our host country.
              </p>
              <span className="value__motif" aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <path d="M24 40s-14-8.4-14-18a8 8 0 0 1 14-5.3A8 8 0 0 1 38 22c0 9.6-14 18-14 18Z" />
                </svg>
              </span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
