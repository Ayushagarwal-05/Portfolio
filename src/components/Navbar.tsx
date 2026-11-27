"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { THEME_OPTIONS, useTheme } from "./ThemeProvider";

export function Navbar({ backHref }: { backHref?: string }) {
  const [stuck, setStuck] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { theme, cycleTheme } = useTheme();
  const activeTheme = THEME_OPTIONS.find((t) => t.id === theme) ?? THEME_OPTIONS[0];

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="bar" data-stuck={stuck ? "1" : "0"}>
        <Link className="mark" href={backHref ? "/" : "#top"} aria-label="Ayush Agarwal">
          {PROFILE.initials}
        </Link>

        {backHref ? (
          <Link className="bar__back" href={backHref}>
            <span aria-hidden="true">←</span> Back to portfolio
          </Link>
        ) : (
          <nav aria-label="Primary">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </nav>
        )}

        <button
          type="button"
          className="themepick"
          onClick={cycleTheme}
          title={`Theme: ${activeTheme.label} (click to switch)`}
          aria-label={`Switch theme, current is ${activeTheme.label}`}
        >
          <span className="themepick__swatch" aria-hidden="true" />
          <span className="themepick__label">{activeTheme.short}</span>
        </button>

        <a className="bar__cta" href={PROFILE.resumePath} download>
          <span>Résumé</span>
          <span className="long"> PDF ↓</span>
        </a>

        {!backHref && (
          <button
            type="button"
            className="burger"
            aria-label="Menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        )}
      </header>

      {!backHref && (
        <>
          <button
            type="button"
            className="drawer__scrim"
            data-open={drawerOpen ? "true" : "false"}
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="drawer" data-open={drawerOpen ? "true" : "false"} aria-label="Mobile menu">
            <nav>
              <a href="#about" onClick={() => setDrawerOpen(false)}>
                About
              </a>
              <a href="#skills" onClick={() => setDrawerOpen(false)}>
                Skills
              </a>
              <a href="#experience" onClick={() => setDrawerOpen(false)}>
                Experience
              </a>
              <a href="#work" onClick={() => setDrawerOpen(false)}>
                Work
              </a>
              <a href="#contact" onClick={() => setDrawerOpen(false)}>
                Contact
              </a>
              <Link
                className="drawer__desk"
                href="/canvas"
                onClick={() => setDrawerOpen(false)}
              >
                <span>Open the canvas</span>
                <span className="drawer__badge">fun half</span>
              </Link>
            </nav>
          </aside>
        </>
      )}
    </>
  );
}
