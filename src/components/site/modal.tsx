"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Icon } from "@/components/ui/icon";

type Panel = "tickets" | "join" | "participate";

interface ModalOptions {
  panel?: Panel;
  tier?: string;
  mode?: string;
}

const ModalContext = createContext<{ open: (options?: ModalOptions) => void }>({
  open: () => {},
});

export function useModal() {
  return useContext(ModalContext);
}

const tiers = [
  {
    value: "early",
    name: "Early bird",
    note: "Until 31 Mar 2027",
    price: 8,
  },
  {
    value: "standard",
    name: "Standard day pass",
    note: "One day, any day",
    price: 12,
  },
  {
    value: "family",
    name: "Family pass",
    note: "2 adults + 3 kids",
    price: 30,
  },
  {
    value: "free",
    name: "Under 12s",
    note: "Free, no pass needed",
    price: 0,
  },
] as const;

const modeHelp: Record<string, string> = {
  volunteer:
    "Help at the festival, mentor a student or join the helpline rota.",
  stall:
    "Food, craft or community stall at Festival Rantau 2027. 60 stalls are planned for Jalan Makan.",
  affiliate:
    "Campus society or regional group? Join the 42 associations already in the network.",
  partner:
    "Sponsor the festival or a community programme, in the UK or back home.",
};

const kickerCopy: Record<Panel, string> = {
  tickets: "Festival Rantau 2027 · demo checkout",
  join: "Rantau UK · free membership",
  participate: "Rantau UK · get involved",
};

const chapterOptions = [
  "London & South East",
  "Midlands",
  "North West",
  "Yorkshire & North East",
  "Scotland",
  "Wales",
  "South West",
  "Not in the UK yet",
];
const connectionOptions = [
  "Student",
  "Family",
  "Professional",
  "Association member",
  "Just curious",
];

export function ModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [panel, setPanel] = useState<Panel>("tickets");
  const [tier, setTier] = useState<string>("early");
  const [qty, setQty] = useState(2);
  const [mode, setMode] = useState("volunteer");
  const [ticketError, setTicketError] = useState("");
  const [joinError, setJoinError] = useState("");
  const [participateError, setParticipateError] = useState("");
  const [ticketSuccess, setTicketSuccess] = useState<string | null>(null);
  const [joinSuccess, setJoinSuccess] = useState<string | null>(null);
  const [participateSuccess, setParticipateSuccess] = useState<string | null>(
    null,
  );

  const open = useCallback((options: ModalOptions = {}) => {
    const nextPanel = options.panel ?? "tickets";
    const nextTier = options.tier ?? "early";
    setPanel(nextPanel);
    setTier(nextTier);
    setMode(options.mode ?? "volunteer");
    setQty(nextTier === "family" ? 1 : 2);
    setTicketError("");
    setJoinError("");
    setParticipateError("");
    setTicketSuccess(null);
    setJoinSuccess(null);
    setParticipateSuccess(null);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const frame = window.requestAnimationFrame(() => {
      const hasSuccess =
        panel === "tickets"
          ? ticketSuccess
          : panel === "join"
            ? joinSuccess
            : participateSuccess;
      if (hasSuccess) {
        successHeadingRef.current?.focus();
        return;
      }
      if (panel !== "tickets") {
        dialogRef.current
          ?.querySelector<HTMLInputElement>("input[type='text']")
          ?.focus();
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen, panel, ticketSuccess, joinSuccess, participateSuccess]);

  const activeTier = tiers.find((item) => item.value === tier) ?? tiers[0];
  const total = activeTier.price * qty;

  function submitTickets(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setTicketError("Please complete the required fields.");
      return;
    }
    setTicketError("");
    const selected = tiers.find((item) => item.value === tier) ?? tiers[0];
    const nextTotal = selected.price * qty;
    const code = `RT27-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketSuccess(
      nextTotal === 0
        ? `${code}. Under 12s are free, so no pass is issued. Nothing was charged or stored.`
        : `${code}. ${qty} × ${selected.name} · £${nextTotal}. No ticket was issued and no payment was taken.`,
    );
  }

  function submitJoin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setJoinError("Please complete the required fields.");
      return;
    }
    setJoinError("");
    const data = new FormData(form);
    const firstName = String(data.get("name") ?? "").trim().split(" ")[0] || "friend";
    const chapter = String(data.get("chapter") ?? "");
    setJoinSuccess(
      `Thanks, ${firstName}. Your demo chapter is ${chapter}. No details were sent or stored.`,
    );
  }

  function submitParticipate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setParticipateError("Please complete the required fields.");
      return;
    }
    setParticipateError("");
    const data = new FormData(form);
    const firstName = String(data.get("name") ?? "").trim().split(" ")[0] || "friend";
    const labels: Record<string, string> = {
      volunteer: "volunteer",
      stall: "stall",
      affiliate: "association",
      partner: "partnership",
    };
    setParticipateSuccess(
      `Thanks, ${firstName}. Your demo ${labels[mode] ?? "get involved"} enquiry was noted. Nothing was sent, and no one will reply.`,
    );
  }

  const activeLabel = `${panel}-title`;

  return (
    <ModalContext.Provider value={{ open }}>
      {children}
      <dialog
        className="modal"
        id="action-dialog"
        ref={dialogRef}
        closedby="any"
        aria-labelledby={activeLabel}
        onClose={() => setIsOpen(false)}
        onPointerDown={(event) => {
          pressedOutside.current = event.target === event.currentTarget;
        }}
        onPointerUp={(event) => {
          if (pressedOutside.current && event.target === event.currentTarget) {
            close();
          }
          pressedOutside.current = false;
        }}
      >
        <div className="modal__shell">
          <div className="modal__top">
            <p className="modal__kicker">{kickerCopy[panel]}</p>
            <button
              className="icon-btn"
              type="button"
              onClick={close}
              aria-label="Close dialog"
            >
              <Icon name="i-x" />
            </button>
          </div>

          <div className="modal__panel" data-panel="tickets" hidden={panel !== "tickets"}>
            <h2 className="modal__title" id="tickets-title">
              Reserve a demo pass
            </h2>
            <p className="modal__lede">
              Choose a pass to see how the total works. No ticket is issued, no
              payment is taken and nothing is stored.
            </p>
            {ticketSuccess ? (
              <div className="form-success">
                <span className="form-success__mark" aria-hidden="true">
                  <Icon name="i-check" />
                </span>
                <h3 ref={successHeadingRef} tabIndex={-1}>
                  Your demo pass is ready
                </h3>
                <p>{ticketSuccess}</p>
                <button className="btn btn--primary btn--full" type="button" onClick={close}>
                  Close
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={submitTickets} noValidate>
                <fieldset className="tier-picker">
                  <legend>Pass type</legend>
                  {tiers.map((item) => (
                    <label className="tier-option" key={item.value}>
                      <input
                        type="radio"
                        name="tier"
                        value={item.value}
                        data-price={item.price}
                        checked={tier === item.value}
                        onChange={() => setTier(item.value)}
                      />
                      <span className="tier-option__name">{item.name}</span>
                      <span className="tier-option__note">{item.note}</span>
                      <span className="tier-option__price">
                        {item.price === 0 ? "Free" : `£${item.price}`}
                      </span>
                    </label>
                  ))}
                </fieldset>

                <div className="qty-row">
                  <label htmlFor="ticket-qty">Passes</label>
                  <div className="stepper">
                    <button
                      className="stepper__btn"
                      type="button"
                      onClick={() => setQty((value) => Math.max(1, value - 1))}
                      aria-label="Remove one pass"
                    >
                      <Icon name="i-minus" />
                    </button>
                    <input
                      id="ticket-qty"
                      name="qty"
                      type="number"
                      value={qty}
                      min={1}
                      max={9}
                      inputMode="numeric"
                      onChange={(event) =>
                        setQty(
                          Math.min(9, Math.max(1, Number(event.target.value) || 1)),
                        )
                      }
                    />
                    <button
                      className="stepper__btn"
                      type="button"
                      onClick={() => setQty((value) => Math.min(9, value + 1))}
                      aria-label="Add one pass"
                    >
                      <Icon name="i-plus" />
                    </button>
                  </div>
                </div>

                <p className="modal__total" aria-live="polite">
                  Demo total <strong>£{total}</strong>
                </p>
                <p className="form-note">
                  Under 12s go free and do not need a pass. This demo does not
                  issue tickets.
                </p>
                <button className="btn btn--primary btn--full" type="submit">
                  Generate demo pass
                </button>
                <p className="form-status" role="status">
                  {ticketError}
                </p>
              </form>
            )}
          </div>

          <div className="modal__panel" data-panel="join" hidden={panel !== "join"}>
            <h2 className="modal__title" id="join-title">
              Join Rantau UK
            </h2>
            <p className="modal__lede">
              Membership is free. This form is a demonstration: nothing is sent
              or stored, and no account is created.
            </p>
            {joinSuccess ? (
              <div className="form-success">
                <span className="form-success__mark" aria-hidden="true">
                  <Icon name="i-check" />
                </span>
                <h3 ref={successHeadingRef} tabIndex={-1}>
                  Welcome to the demo network
                </h3>
                <p>{joinSuccess}</p>
                <button className="btn btn--primary btn--full" type="button" onClick={close}>
                  Close
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={submitJoin} noValidate>
                <div className="field">
                  <label htmlFor="join-name">Your name</label>
                  <input
                    id="join-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="e.g. Aina Rahman"
                  />
                </div>
                <div className="field">
                  <label htmlFor="join-email">Email</label>
                  <input
                    id="join-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="join-chapter">Nearest chapter</label>
                    <select id="join-chapter" name="chapter">
                      {chapterOptions.map((chapter) => (
                        <option key={chapter}>{chapter}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="join-connection">Your connection</label>
                    <select id="join-connection" name="connection">
                      {connectionOptions.map((connection) => (
                        <option key={connection}>{connection}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <p className="form-note">
                  Demo form only. Do not enter real personal data.
                </p>
                <button className="btn btn--primary btn--full" type="submit">
                  Join the network
                </button>
                <p className="form-status" role="status">
                  {joinError}
                </p>
              </form>
            )}
          </div>

          <div
            className="modal__panel"
            data-panel="participate"
            hidden={panel !== "participate"}
          >
            <h2 className="modal__title" id="participate-title">
              Lend a hand
            </h2>
            <p className="modal__lede">
              Tell us how you would like to get involved. This is a demo
              enquiry: nothing is sent or stored.
            </p>
            {participateSuccess ? (
              <div className="form-success">
                <span className="form-success__mark" aria-hidden="true">
                  <Icon name="i-check" />
                </span>
                <h3 ref={successHeadingRef} tabIndex={-1}>
                  Enquiry noted
                </h3>
                <p>{participateSuccess}</p>
                <button className="btn btn--primary btn--full" type="button" onClick={close}>
                  Close
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={submitParticipate} noValidate>
                <fieldset className="mode-picker">
                  <legend>I would like to</legend>
                  {[
                    ["volunteer", "Volunteer"],
                    ["stall", "Apply for a stall"],
                    ["affiliate", "Affiliate an association"],
                    ["partner", "Partner with us"],
                  ].map(([value, label]) => (
                    <label className="mode-option" key={value}>
                      <input
                        type="radio"
                        name="mode"
                        value={value}
                        checked={mode === value}
                        onChange={() => setMode(value)}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </fieldset>
                <p className="mode-help">{modeHelp[mode] ?? modeHelp.volunteer}</p>
                <div className="field">
                  <label htmlFor="part-name">Your name</label>
                  <input
                    id="part-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="e.g. Ravi Kumar"
                  />
                </div>
                <div className="field">
                  <label htmlFor="part-email">Email</label>
                  <input
                    id="part-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="part-note">
                    Anything you would like us to know?
                  </label>
                  <textarea
                    id="part-note"
                    name="note"
                    rows={3}
                    placeholder="A sentence is enough."
                  />
                </div>
                <p className="form-note">
                  Demo form only. Do not enter real personal data.
                </p>
                <button className="btn btn--primary btn--full" type="submit">
                  Send demo enquiry
                </button>
                <p className="form-status" role="status">
                  {participateError}
                </p>
              </form>
            )}
          </div>
        </div>
      </dialog>
    </ModalContext.Provider>
  );
}
