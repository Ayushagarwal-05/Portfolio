"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function About() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">About</p>
          <h2>Hi there!</h2>
        </div>

        <div className="about__grid">
          <div className="portrait">
            <div
              className="portrait__card"
              role="button"
              tabIndex={0}
              aria-label="Flip developer ID card"
              data-flipped={flipped ? "1" : "0"}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
            >
              {/* Front Face */}
              <div className="portrait__face">
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wider"
                      style={{
                        background: "var(--accent)",
                        color: "var(--accent-ink)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      ID · 2023–27
                    </span>
                    <span
                      className="text-xs uppercase tracking-widest"
                      style={{
                        color: "var(--ink-subtle)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      Click to flip ↻
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center text-center">
                    <div
                      className="grid h-24 w-24 place-items-center rounded-2xl text-3xl font-bold tracking-tight"
                      style={{
                        background: "var(--surface-alt)",
                        border: "2px solid var(--accent)",
                        boxShadow: "4px 4px 0 0 var(--accent)",
                        color: "var(--accent)",
                      }}
                    >
                      {PROFILE.initials}
                    </div>
                    <p
                      className="mt-5 text-xl font-bold"
                      style={{ color: "var(--ink)" }}
                    >
                      {PROFILE.fullName}
                    </p>
                    <p
                      className="mt-1 text-sm"
                      style={{ color: "var(--ink-muted)" }}
                    >
                      {PROFILE.role}
                    </p>
                  </div>

                  <div
                    className="flex items-center justify-between pt-3 text-xs"
                    style={{
                      borderTop: "1.5px solid var(--border)",
                      color: "var(--ink-subtle)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    <span>MIET · CSE (AI & ML)</span>
                    <span>SIH &apos;24 Top 10</span>
                  </div>
                </div>
                <div className="portrait__caption">
                  Applied AI · CV · Full-Stack
                </div>
              </div>

              {/* Back Face */}
              <div className="portrait__face portrait__face--back">
                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{
                      color: "var(--accent)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    Spec Sheet
                  </p>
                  <h3 className="mt-2 text-2xl font-bold">
                    Currently Shipping
                  </h3>
                  <ul
                    className="mt-5 grid gap-3 text-sm"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    <li>
                      <strong style={{ color: "var(--ink)" }}>Focus:</strong>{" "}
                      GenAI pipelines, YOLOv8 / ArcFace vision, low-latency REST
                      APIs
                    </li>
                    <li>
                      <strong style={{ color: "var(--ink)" }}>
                        Flagship Build:
                      </strong>{" "}
                      Muzzle-Net 512-d FAISS cattle biometric matcher
                    </li>
                    <li>
                      <strong style={{ color: "var(--ink)" }}>
                        Hackathons:
                      </strong>{" "}
                      SIH 2024 Top 10, Hack2Skill 2K26, daily.dev 2026
                    </li>
                    <li>
                      <strong style={{ color: "var(--ink)" }}>Based in:</strong>{" "}
                      {PROFILE.location}
                    </li>
                  </ul>
                </div>

                <div
                  className="flex items-center justify-between pt-3 text-xs"
                  style={{
                    borderTop: "1.5px solid var(--border)",
                    color: "var(--ink-subtle)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  <span>Tap anywhere to flip back</span>
                  <span style={{ color: "var(--accent)" }}>↻</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="about__lede">{PROFILE.aboutLede}</p>
            <div className="about__notes">
              {PROFILE.aboutNotes.map((note, idx) => (
                <p key={idx}>{note}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
