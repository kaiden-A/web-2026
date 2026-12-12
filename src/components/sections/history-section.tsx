"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface HistorySectionProps {
  years: Array<{ year: number; title: string }>;
  children: ReactNode;
}

export function HistorySection({ years, children }: HistorySectionProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(
      list.querySelectorAll<HTMLElement>("[data-milestone]"),
    );
    if (!items.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = items.indexOf(entry.target as HTMLElement);
          if (index >= 0) setActiveIndex(index);
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="history section"
      id="history"
      aria-labelledby="history-title"
    >
      <div className="wrap">
        <header className="section-masthead">
          <p className="section-masthead__label" aria-hidden="true">
            <span>OUR</span> STORY
          </p>
          <div className="section-masthead__aside">
            <h2 className="section-title" id="history-title">
              From a mailing list to a nationwide network, in 28 years.
            </h2>
            <p className="section-body">
              Eight moments that carried six students in Bloomsbury to 42
              associations from Aberdeen to Plymouth.
            </p>
          </div>
        </header>
        <div className="history__grid">
          <div className="history__rail">
            <div className="history__rail-inner">
              <p className="history__rail-label">Jump to a year</p>
              <nav className="year-rail" aria-label="Jump to a year">
                {years.map((item, index) => (
                  <a
                    key={item.year}
                    href={`#year-${item.year}`}
                    className={`year-link${index === activeIndex ? " is-active" : ""}`}
                    aria-current={index === activeIndex ? "location" : undefined}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span>{item.year}</span> {item.title}
                  </a>
                ))}
              </nav>
              <div className="rail-progress" aria-hidden="true">
                <span
                  data-rail-progress
                  style={{
                    width: `${((activeIndex + 1) / years.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="history__list" ref={listRef}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
