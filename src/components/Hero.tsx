"use client";

import React, { useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [lightOn, setLightOn] = useState(false);
  const [coords, setCoords] = useState({ x: "50%", y: "42%" });

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({
      x: `${e.clientX - rect.left}px`,
      y: `${e.clientY - rect.top}px`,
    });
    if (!lightOn) setLightOn(true);
  };

  const scrollToDesk = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const door = document.getElementById("desk");
    if (!door) return;
    door.scrollIntoView({ behavior: "smooth", block: "center" });
    door.setAttribute("data-flash", "1");
    setTimeout(() => door.removeAttribute("data-flash"), 2100);
  };

  return (
    <section
      className="hero"
      ref={heroRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setLightOn(false)}
    >
      <div className="hero__grid" aria-hidden="true">
        <div className="hero__lines" />
        <div className="hero__glow" />
      </div>

      <div
        className="hero__light"
        data-on={lightOn ? "1" : "0"}
        aria-hidden="true"
        style={
          {
            "--sx": coords.x,
            "--sy": coords.y,
          } as React.CSSProperties
        }
      />

      <div className="wrap hero__inner">
        <p className="eyebrow hero__eyebrow">{PROFILE.eyebrow}</p>

        <h1 className="name">
          <span className="name__line">
            <span>{PROFILE.firstName}</span>
          </span>
          <span className="name__line">
            <span>{PROFILE.lastName}</span>
          </span>
        </h1>

        <p className="headline">
          {PROFILE.headlineBefore} <b>{PROFILE.headlineBold}</b>{" "}
          {PROFILE.headlineAfter}
        </p>

        <div className="hero__actions">
          <a className="cta" href="#work">
            <span className="cta__fill" aria-hidden="true" />
            <span className="cta__text">See the work</span>
            <span className="cta__icon" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </a>

          <a className="ghost" href="#desk" onClick={scrollToDesk}>
            <span className="ghost__dot" aria-hidden="true" />
            There&apos;s a far more fun version of this
            <span className="ghost__badge">highly recommended</span>
          </a>
        </div>

        <ul className="s-stats" aria-label="Highlights">
          {PROFILE.stats.map((stat) => (
            <li key={stat.label}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
