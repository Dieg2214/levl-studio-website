"use client";

import { useEffect, useState } from "react";

// ─────────────────────────────────────────────────────────────
//  Nav — barre de navigation fixe.
//  Devient opaque au scroll, menu burger sur mobile.
// ─────────────────────────────────────────────────────────────
const LINKS = [
  { label: "Portfolio", href: "#work" },
  { label: "Studio", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <a
          href="#top"
          className="nav__logo"
          onClick={() => setOpen(false)}
          aria-label="LEVL Studio"
        >
          <img
            src="/logo-levl.svg"
            alt="LEVL Studio"
            className="nav__logo-img"
          />
        </a>

        <nav className={`nav__links ${open ? "is-open" : ""}`}>
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav__link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="mailto:hello@levl-studio.com"
            className="nav__cta"
            onClick={() => setOpen(false)}
          >
            Démarrer un projet
          </a>
        </nav>

        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
