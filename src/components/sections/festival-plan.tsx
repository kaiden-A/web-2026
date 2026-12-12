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

export interface ProgrammeDay {
  day: string;
  items: Array<{ time: string; title: string }>;
}

interface PlanItem {
  key: string;
  day: string;
  time: string;
  title: string;
}

interface PlanContextValue {
  plan: Record<string, PlanItem>;
  toggle: (item: PlanItem) => void;
  remove: (key: string) => void;
  clear: () => void;
  count: number;
}

const PlanContext = createContext<PlanContextValue | null>(null);

export function usePlan() {
  const value = useContext(PlanContext);
  if (!value) throw new Error("usePlan must be used inside FestivalPlanProvider");
  return value;
}

export function FestivalPlanProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<Record<string, PlanItem>>({});
  const [dialogOpen, setDialogOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const toggle = useCallback((item: PlanItem) => {
    setPlan((previous) => {
      const next = { ...previous };
      if (next[item.key]) delete next[item.key];
      else next[item.key] = item;
      return next;
    });
  }, []);

  const remove = useCallback((key: string) => {
    setPlan((previous) => {
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }, []);

  const clear = useCallback(() => setPlan({}), []);

  const count = Object.keys(plan).length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogOpen && !dialog.open) dialog.showModal();
    if (!dialogOpen && dialog.open) dialog.close();
  }, [dialogOpen]);

  const openPlan = () => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setDialogOpen(true);
  };

  const closePlan = () => {
    setDialogOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
    triggerRef.current = null;
  };

  const items = Object.values(plan).sort((a, b) => {
    const dayOrder = a.day === b.day ? 0 : a.day < b.day ? -1 : 1;
    return dayOrder || a.time.localeCompare(b.time);
  });

  return (
    <PlanContext.Provider value={{ plan, toggle, remove, clear, count }}>
      {children}
      <div className="plan-bar" id="plan-bar" hidden={count === 0} aria-live="polite">
        <p>
          <strong data-plan-count>{count}</strong> saved for your weekend
        </p>
        <button className="btn btn--primary btn--sm" type="button" onClick={openPlan}>
          View plan
        </button>
      </div>

      <dialog
        className="modal modal--plan"
        id="plan-dialog"
        ref={dialogRef}
        closedby="any"
        aria-labelledby="plan-title"
        onClose={() => {
          setDialogOpen(false);
          triggerRef.current?.focus({ preventScroll: true });
          triggerRef.current = null;
        }}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) setDialogOpen(false);
        }}
        onPointerUp={(event) => {
          if (event.target === event.currentTarget) closePlan();
        }}
      >
        <div className="modal__shell">
          <div className="modal__top">
            <p className="modal__kicker">Your weekend · this visit only</p>
            <button
              className="icon-btn"
              type="button"
              onClick={closePlan}
              aria-label="Close plan"
            >
              <Icon name="i-x" />
            </button>
          </div>
          <h2 className="modal__title" id="plan-title">
            Your festival plan
          </h2>
          <div className="plan-list">
            {items.length === 0 ? (
              <p className="plan-empty">
                Nothing saved yet. Add events from the programme.
              </p>
            ) : (
              items.map((item) => (
                <div className="plan-row" key={item.key}>
                  <p className="plan-row__when">
                    {item.day.replace(" June", "")}
                    <br />
                    {item.time}
                  </p>
                  <p className="plan-row__title">{item.title}</p>
                  <button
                    className="plan-row__remove"
                    type="button"
                    onClick={() => remove(item.key)}
                    aria-label={`Remove ${item.title}`}
                  >
                    <Icon name="i-x" />
                  </button>
                </div>
              ))
            )}
          </div>
          <p className="form-note">
            Saved for this browser tab only. Nothing is stored or sent.
          </p>
          <div className="plan-actions">
            <button className="btn btn--ghost" type="button" onClick={clear}>
              Clear plan
            </button>
            <button className="btn btn--primary" type="button" onClick={closePlan}>
              Done
            </button>
          </div>
        </div>
      </dialog>
    </PlanContext.Provider>
  );
}

export function ProgrammeTabs({ days }: { days: ProgrammeDay[] }) {
  const { plan, toggle } = usePlan();
  const [active, setActive] = useState(0);

  function activate(index: number, focus = false) {
    setActive(index);
    if (focus) {
      document.getElementById(`festival-tab-${index}`)?.focus();
    }
  }

  return (
    <div className="programme" id="programme">
      <div className="programme__head">
        <div>
          <h3 className="programme__title">The programme</h3>
        </div>
        <p className="programme__note">
          All times UK time (Europe/London). Save events to build a weekend
          plan. Nothing is stored once you leave this demo.
        </p>
      </div>

      <div className="tabs">
        <div
          className="tablist"
          role="tablist"
          aria-label="Festival programme by day"
        >
          {days.map((day, index) => {
            const selected = index === active;
            return (
              <button
                key={day.day}
                className={`tab${selected ? " is-selected" : ""}`}
                type="button"
                role="tab"
                id={`festival-tab-${index}`}
                aria-selected={selected}
                aria-controls={`festival-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => activate(index)}
                onKeyDown={(event) => {
                  let next = index;
                  if (event.key === "ArrowRight")
                    next = (index + 1) % days.length;
                  if (event.key === "ArrowLeft")
                    next = (index - 1 + days.length) % days.length;
                  if (event.key === "Home") next = 0;
                  if (event.key === "End") next = days.length - 1;
                  if (next === index && event.key !== "Enter") return;
                  event.preventDefault();
                  activate(next, true);
                }}
              >
                {day.day}
              </button>
            );
          })}
        </div>

        {days.map((day, index) => {
          const selected = index === active;
          return (
            <div
              className="tabpanel"
              id={`festival-panel-${index}`}
              role="tabpanel"
              aria-labelledby={`festival-tab-${index}`}
              hidden={!selected}
              key={day.day}
            >
              <div className="schedule">
                {day.items.map((item) => {
                  const key = `${day.day}__${item.time}`;
                  const saved = Boolean(plan[key]);
                  return (
                    <div className="schedule__row" key={key}>
                      <span className="schedule__time">{item.time}</span>
                      <p className="schedule__event">{item.title}</p>
                      <button
                        className="save-btn"
                        type="button"
                        aria-pressed={saved}
                        onClick={() =>
                          toggle({
                            key,
                            day: day.day,
                            time: item.time,
                            title: item.title,
                          })
                        }
                      >
                        <Icon name={saved ? "i-check" : "i-plus"} />
                        <span>{saved ? "Saved" : "Save"}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProgrammeStatic({ days }: { days: ProgrammeDay[] }) {
  const { plan, toggle } = usePlan();

  return (
    <div className="programme" id="programme">
      <div className="programme__head">
        <div>
          <h3 className="programme__title">The full programme</h3>
        </div>
        <p className="programme__note">
          Both days, all times UK time (Europe/London). Save events to build a
          weekend plan. Nothing is stored once you leave this demo.
        </p>
      </div>
      <div className="programme-days">
        {days.map((day, dayIndex) => (
          <section
            className="programme-day"
            key={day.day}
            aria-labelledby={`programme-day-${dayIndex}`}
          >
            <h4 className="programme-day__title" id={`programme-day-${dayIndex}`}>
              {day.day}
            </h4>
            <div className="schedule">
              {day.items.map((item) => {
                const key = `${day.day}__${item.time}`;
                const saved = Boolean(plan[key]);
                return (
                  <div className="schedule__row" key={key}>
                    <span className="schedule__time">{item.time}</span>
                    <p className="schedule__event">{item.title}</p>
                    <button
                      className="save-btn"
                      type="button"
                      aria-pressed={saved}
                      onClick={() =>
                        toggle({
                          key,
                          day: day.day,
                          time: item.time,
                          title: item.title,
                        })
                      }
                    >
                      <Icon name={saved ? "i-check" : "i-plus"} />
                      <span>{saved ? "Saved" : "Save"}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
