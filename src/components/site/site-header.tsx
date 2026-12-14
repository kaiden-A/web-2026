"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/site/modal-button";
import { primaryNav } from "@/data/site";

const sectionIds = ["about", "history", "vision", "committee", "involved"];

export function SiteHeader() {
  const pathname = usePathname();
  const [sectionActive, setSectionActive] = useState<string | null>("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  const pathActive = pathname.startsWith("/festival-rantau-2027") ||
    pathname.startsWith("/tickets")
    ? "festival"
    : pathname.startsWith("/chapters")
      ? "chapters"
      : pathname === "/history"
        ? "history"
        : pathname === "/committee"
          ? "committee"
          : null;
  const activeId = pathname === "/" ? sectionActive : pathActive;

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSectionActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const dialog = menuRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="site-header" id="top">
        <div className="header-inner wrap">
          <Link className="brand" href="/">
            <svg className="brand__mark" viewBox="0 0 40 40" aria-hidden="true">
              <use href="#logo-mark" />
            </svg>
            <span className="brand__word">
              Rantau <span className="brand__uk">UK</span>
            </span>
            <span className="brand__sub">Malaysian Diaspora Network</span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            <ul className="nav-list">
              {primaryNav.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={isActive ? "is-active" : undefined}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <ModalButton className="header-join" panel="join">
              Join free
              <Icon name="i-arrow-up-right" />
            </ModalButton>
            <ModalButton
              className="btn btn--primary btn--sm"
              panel="tickets"
              tier="early"
            >
              <Icon name="i-ticket" />
              Festival tickets
            </ModalButton>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className="menu-toggle__lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        className="mobile-menu"
        id="mobile-menu"
        ref={menuRef}
        aria-labelledby="mobile-menu-title"
        onClose={() => setMenuOpen(false)}
      >
        <div className="mobile-menu__top">
          <span className="mobile-menu__label" id="mobile-menu-title">
            Menu
          </span>
          <button
            className="icon-btn"
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <Icon name="i-x" />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="mobile-nav">
            <li style={{ "--i": 0 } as CSSProperties}>
              <Link href="/#about" onClick={closeMenu}>
                About <span>01</span>
              </Link>
            </li>
            <li style={{ "--i": 1 } as CSSProperties}>
              <Link href="/history" onClick={closeMenu}>
                History <span>02</span>
              </Link>
            </li>
            <li style={{ "--i": 2 } as CSSProperties}>
              <Link href="/#vision" onClick={closeMenu}>
                Vision &amp; mission <span>03</span>
              </Link>
            </li>
            <li style={{ "--i": 3 } as CSSProperties}>
              <Link href="/committee" onClick={closeMenu}>
                Committee <span>04</span>
              </Link>
            </li>
            <li style={{ "--i": 4 } as CSSProperties}>
              <Link href="/festival-rantau-2027" onClick={closeMenu}>
                Festival Rantau 2027 <span>05</span>
              </Link>
            </li>
            <li style={{ "--i": 5 } as CSSProperties}>
              <Link href="/#involved" onClick={closeMenu}>
                Get involved <span>06</span>
              </Link>
            </li>
          </ul>
        </nav>
        <div className="mobile-menu__foot">
          <ModalButton className="btn btn--outline-light btn--full" panel="join" onClick={closeMenu}>
            Join Rantau UK — it&apos;s free
          </ModalButton>
          <ModalButton
            className="btn btn--primary btn--full"
            panel="tickets"
            tier="early"
            onClick={closeMenu}
          >
            Get Festival Rantau tickets
          </ModalButton>
          <p>Demo content — fictional organisation</p>
        </div>
      </dialog>
    </>
  );
}
