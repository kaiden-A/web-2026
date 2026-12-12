"use client";

import { useState, type CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/site/modal-button";
import { venueDetailArtInner, venueMapInner } from "@/data/svg";

const zones = [
  {
    id: "makan",
    title: "Jalan Makan",
    meta: "Food street · 11:00 to 21:00",
    body: "60 stalls planned for 2027: nasi kandar, laksa Sarawak, satay Kajang, cendol and more.",
    x: "27.5%",
    y: "30.5%",
    icon: "i-bowl",
  },
  {
    id: "stage",
    title: "Pentas Utama",
    meta: "Main stage · performances across both days",
    body: "Dikir barat, sape music, Chinese orchestra, bharatanatyam and Malaysian bands.",
    x: "73.5%",
    y: "32%",
    icon: "i-mic",
  },
  {
    id: "kids",
    title: "Kampung Kids",
    meta: "Kids' zone · weekend programme",
    body: "Wau making, congkak and batik painting for under 12s.",
    x: "21%",
    y: "69%",
    icon: "wau",
  },
  {
    id: "talks",
    title: "Rantau Talks",
    meta: "Talks tent · Saturday 14:00",
    body: "Careers, homecoming and founder stories in the talks tent.",
    x: "45%",
    y: "60%",
    icon: "i-users",
  },
  {
    id: "pasar",
    title: "Pasar Malam",
    meta: "Night market · from 18:00",
    body: "From 18:00 the stalls light up for a night market under string lights.",
    x: "75%",
    y: "70%",
    icon: "i-moon",
  },
] as const;

export function VenueExperience() {
  const [zoneId, setZoneId] = useState("makan");
  const [light, setLight] = useState<"day" | "night">("day");
  const zone = zones.find((item) => item.id === zoneId) ?? zones[0];

  function selectZone(next: (typeof zones)[number]) {
    setZoneId(next.id);
    if (next.id === "pasar") setLight("night");
  }

  return (
    <div className="venue-block" data-light={light} id="venue">
      <div className="venue">
        <div className="venue__toolbar">
          <div>
            <h3 className="venue__title">Riverside Fields, London</h3>
          </div>
          <div
            className="light-toggle"
            role="group"
            aria-label="Preview the site in daylight or after 18:00"
          >
            <button
              className={`light-toggle__btn${light === "day" ? " is-active" : ""}`}
              type="button"
              aria-pressed={light === "day"}
              onClick={() => setLight("day")}
            >
              <Icon name="i-sun" />
              11:00
            </button>
            <button
              className={`light-toggle__btn${light === "night" ? " is-active" : ""}`}
              type="button"
              aria-pressed={light === "night"}
              onClick={() => setLight("night")}
            >
              <Icon name="i-moon" />
              18:00 Pasar Malam
            </button>
          </div>
        </div>

        <div className="venue__stage">
          <svg
            className="venue__svg"
            viewBox="0 0 1200 620"
            role="img"
            aria-label="Illustrated plan of a fictional festival field with a food street, main stage, kids zone, talks tent, night market, entrance gate and river"
            dangerouslySetInnerHTML={{ __html: venueMapInner }}
          />

          {zones.map((item) => {
            const active = item.id === zoneId;
            return (
              <button
                key={item.id}
                className={`zone${active ? " is-active" : ""}`}
                type="button"
                style={{ "--x": item.x, "--y": item.y } as CSSProperties}
                onClick={() => selectZone(item)}
                aria-pressed={active}
              >
                <Icon
                  name={item.icon}
                  className={item.icon === "wau" ? "icon icon--wau" : "icon"}
                />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        <p className="venue__note">
          Illustration of a fictional venue. This is not a real map, and there is
          no real Riverside Fields in London.{" "}
          <ModalButton
            className="text-link text-link--gold"
            panel="tickets"
            tier="early"
          >
            Get early-bird tickets
          </ModalButton>
        </p>
      </div>

      <div
        className="venue__detail"
        role="group"
        aria-live="polite"
        aria-labelledby="zone-title"
      >
        <h3 className="venue__detail-title" id="zone-title">
          {zone.title}
        </h3>
        <p className="venue__detail-meta" id="zone-meta">
          {zone.meta}
        </p>
        <p className="venue__detail-body" id="zone-body">
          {zone.body}
        </p>
        <a className="text-link text-link--gold venue__detail-link" href="#programme">
          See it on the programme <Icon name="i-arrow-right" />
        </a>
        <div className="venue__detail-art" aria-hidden="true">
          <svg
            viewBox="0 0 240 160"
            dangerouslySetInnerHTML={{ __html: venueDetailArtInner }}
          />
        </div>
        <div className="venue__light-note" aria-live="polite">
          <Icon name={light === "night" ? "i-moon" : "i-sun"} />
          <span>
            {light === "night"
              ? "Pasar Malam preview. Stalls, lanterns and string lights are on."
              : "Daylight preview. Switch to 18:00 to see the pasar malam light up."}
          </span>
        </div>
      </div>
    </div>
  );
}
