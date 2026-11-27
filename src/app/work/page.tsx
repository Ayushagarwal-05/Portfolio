import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export default function WorkIndexPage() {
  return (
    <main className="site">
      <Navbar backHref="/" />

      <div className="doc">
        <p className="doc__meta">Selected Work · {PROJECTS.length} Case Studies</p>
        <h1>Projects &amp; Systems</h1>
        <p className="doc__lede">
          Applied AI, computer vision pipelines, and full-stack web builds by{" "}
          {PROFILE.fullName}.
        </p>

        <div className="doc__list">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="doc__row"
            >
              <span className="doc__rowno">{project.no}</span>
              <div>
                <h2>{project.title}</h2>
                <p>
                  {project.tagline} — {project.year}
                </p>
              </div>
              <span className="doc__rowgo" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
