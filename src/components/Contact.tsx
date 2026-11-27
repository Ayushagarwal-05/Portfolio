"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export function Contact() {
  const [far, setFar] = useState(false);

  useEffect(() => {
    const onScroll = () => setFar(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.querySelector(".site");
    if (root) {
      root.setAttribute("data-far", far ? "1" : "0");
    }
  }, [far]);

  return (
    <>
      <section className="closer" id="contact">
        <div className="closer__field" aria-hidden="true" />

        <div className="wrap closer__inner">
          <h2>
            <span style={{ display: "block" }}>Let&apos;s build</span>
            <span style={{ display: "block", color: "var(--accent)" }}>
              something.
            </span>
          </h2>

          <p>
            Open for AI engineering roles, internships, and interesting
            full-stack builds. The fastest way to reach me is email — I answer
            all of them.
          </p>

          <a className="closer__mail" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>

          <div className="closer__links">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={PROFILE.resumePath} download>
              Résumé <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="door" id="desk">
            <div className="door__copy">
              <p className="door__title">
                Oh, and this page is the boring half.
              </p>
              <p>
                The main portfolio is finished. The other half is an interactive
                desktop canvas — draggable cards, a working terminal, a quick
                snake game, and theme controls.
              </p>
            </div>

            <div className="door__go">
              <Link href="/canvas">
                Open the canvas <span aria-hidden="true">→</span>
              </Link>
              <p className="door__note">
                Best on desktop · drag cards &amp; pan the grid
              </p>
            </div>
          </div>
        </div>
      </section>

      <a className="totop" href="#top" aria-label="Back to top">
        <span aria-hidden="true">↑</span>
      </a>

      <footer className="foot">
        <div className="wrap">
          <span>
            {PROFILE.fullName} · {PROFILE.location}
          </span>
          <span>Thanks for scrolling all the way down :)</span>
        </div>
      </footer>
    </>
  );
}
