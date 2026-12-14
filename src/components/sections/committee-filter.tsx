"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface MemberMeta {
  name: string;
  chapter: string;
}

interface CommitteeFilterProps {
  members: MemberMeta[];
  chapterNames: string[];
  children: ReactNode;
  showPageLink?: boolean;
}

export function CommitteeFilter({
  members,
  chapterNames,
  children,
  showPageLink = false,
}: CommitteeFilterProps) {
  const [filter, setFilter] = useState("all");
  const gridRef = useRef<HTMLDivElement>(null);
  const visibleCount =
    filter === "all"
      ? members.length
      : members.filter((member) => member.chapter === filter).length;

  useEffect(() => {
    const cards =
      gridRef.current?.querySelectorAll<HTMLElement>("[data-chapter]");
    cards?.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.chapter !== filter;
    });
  }, [filter]);

  return (
    <>
      <header className="section-masthead">
        <p className="section-masthead__label" aria-hidden="true">
          <span>THE</span> PEOPLE
        </p>
        <div className="section-masthead__aside">
          <h2 className="section-title" id="committee-title">
            Eight people. Forty two associations. Every role unpaid.
          </h2>
          <p className="section-body">
            Committee 2025–2027. Elected by member associations at the 2025 AGM.
            Each one arrived in Britain as an anak rantau, and each one stayed
            to make the landing easier for somebody else.
          </p>
          <p className="committee__count" id="committee-count" aria-live="polite">
            {filter === "all"
              ? `Showing all ${members.length} members`
              : `Showing ${visibleCount} member${visibleCount === 1 ? "" : "s"} in ${filter}`}
          </p>
        </div>
      </header>

      <div
        className="filter-bar"
        role="group"
        aria-label="Filter committee by chapter"
      >
        <button
          className={`chip${filter === "all" ? " is-active" : ""}`}
          type="button"
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
        >
          All {members.length}
        </button>
        {chapterNames.map((chapter) => (
          <button
            key={chapter}
            className={`chip${filter === chapter ? " is-active" : ""}`}
            type="button"
            onClick={() => setFilter(chapter)}
            aria-pressed={filter === chapter}
          >
            {chapter}
          </button>
        ))}
      </div>

      <div className="committee-grid" id="committee-grid" ref={gridRef}>
        {children}
      </div>
      <p className="committee__note">
        Portraits are AI-generated images of fictional people. All names and
        biographies are fictional demo content.{" "}
        {showPageLink ? (
          <Link className="text-link" href="/committee">
            Read the full committee page
          </Link>
        ) : null}
      </p>
    </>
  );
}
