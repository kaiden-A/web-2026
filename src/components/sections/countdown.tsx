"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";

const target = Date.parse("2027-06-12T10:00:00Z");
const pad = (value: number, length: number) =>
  String(value).padStart(length, "0");

export function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // Client-only initialization; SSR renders static placeholders.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (reduce) setPaused(true);
    setRemaining(Math.max(0, target - Date.now()));
  }, []);

  useEffect(() => {
    if (paused) return;
    const tick = () => setRemaining(Math.max(0, target - Date.now()));
    intervalRef.current = window.setInterval(tick, 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [paused]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        if (intervalRef.current) window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      } else if (!paused) {
        setRemaining(Math.max(0, target - Date.now()));
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [paused]);

  const value = remaining ?? 0;
  const days = Math.floor(value / 86400000);
  const hours = Math.floor((value % 86400000) / 3600000);
  const mins = Math.floor((value % 3600000) / 60000);
  const secs = Math.floor((value % 60000) / 1000);
  const finished = remaining === 0;

  return (
    <div className="countdown-card">
      <div className="countdown-card__top">
        <p className="countdown-card__label">Gates open in</p>
        <button
          className="countdown-card__pause"
          type="button"
          aria-pressed={paused}
          disabled={finished}
          onClick={() => setPaused((value) => !value)}
        >
          <Icon name={paused ? "i-play" : "i-pause"} />
          <span>{finished ? "Open" : paused ? "Resume" : "Pause"}</span>
        </button>
      </div>
      <div className="countdown" aria-hidden="true">
        <div className="countdown__unit">
          <span data-cd="days">{pad(days, 3)}</span>
          <small>days</small>
        </div>
        <div className="countdown__unit">
          <span data-cd="hours">{pad(hours, 2)}</span>
          <small>hours</small>
        </div>
        <div className="countdown__unit">
          <span data-cd="mins">{pad(mins, 2)}</span>
          <small>mins</small>
        </div>
        <div className="countdown__unit">
          <span data-cd="secs">{pad(secs, 2)}</span>
          <small>secs</small>
        </div>
      </div>
      <p className="countdown-card__static">
        Doors open Saturday 12 June 2027 at 11:00 UK time (Europe/London).
      </p>
      <div className="countdown-card__foot">
        <span>Riverside Fields</span>
        <span aria-hidden="true">·</span>
        <span>London</span>
      </div>
    </div>
  );
}
