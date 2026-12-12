"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { chapters } from "@/data/chapters";
import { ukMapInner } from "@/data/svg";

export function ChapterExplorer() {
  const [selectedSlug, setSelectedSlug] = useState("london-south-east");
  const selected =
    chapters.find((chapter) => chapter.slug === selectedSlug) ?? chapters[0];

  return (
    <div className="map-card">
      <div className="map-card__head">
        <div>
          <p className="map-card__kicker">The network · 1998—2027</p>
          <h2 className="map-card__title" id="map-title">
            Seven chapters. One field in London.
          </h2>
        </div>
        <span className="map-card__coord">
          51.5072° N
          <br />
          0.1276° W
        </span>
      </div>

      <div className="uk-map">
        <svg
          className="uk-map__svg"
          viewBox="0 0 420 460"
          role="img"
          aria-label="Stylised map of Great Britain showing seven Rantau UK chapter locations"
          dangerouslySetInnerHTML={{ __html: ukMapInner }}
        />

        <p className="uk-map__hint">Select a chapter</p>
        {chapters.map((chapter) => {
          const active = chapter.slug === selectedSlug;
          return (
            <button
              key={chapter.slug}
              className={`map-node${active ? " is-active" : ""}`}
              type="button"
              style={{ "--x": chapter.x, "--y": chapter.y } as CSSProperties}
              onClick={() => setSelectedSlug(chapter.slug)}
              aria-pressed={active}
              aria-label={`Select ${chapter.name} chapter`}
            >
              <span />
              <b>{chapter.mapLabel}</b>
            </button>
          );
        })}
      </div>

      <div className="chapter-readout" aria-live="polite">
        <p className="chapter-readout__label">Selected chapter</p>
        <p className="chapter-readout__name" id="chapter-name">
          {selected.name}
        </p>
        <p className="chapter-readout__body" id="chapter-body">
          {selected.description}
        </p>
      </div>

      <div className="chapter-list" role="group" aria-label="Choose a regional chapter">
        {chapters.map((chapter) => {
          const active = chapter.slug === selectedSlug;
          return (
            <button
              key={chapter.slug}
              className={`chip${active ? " is-active" : ""}`}
              type="button"
              onClick={() => setSelectedSlug(chapter.slug)}
              aria-pressed={active}
            >
              {chapter.name}
            </button>
          );
        })}
      </div>
      <p className="map-card__note">
        Illustration, not a real map. All places and people on this site are
        fictional. <Link href="/#demo-note">Demo note</Link>.
      </p>
    </div>
  );
}
