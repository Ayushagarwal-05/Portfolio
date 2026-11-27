import React from "react";
import Link from "next/link";
import { PROJECTS } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";

export function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">Selected work</p>
          <h2>Five things worth opening</h2>
          <p>
            Each of these has a full write-up — highlights, architecture notes,
            and stack details.
          </p>
        </div>

        <div className="cases">
          {PROJECTS.map((project) => (
            <article className="case" key={project.slug}>
              <Link
                className="case__shot"
                href={`/work/${project.slug}`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <ProjectVisual kind={project.visualKind} />
              </Link>

              <div className="case__body">
                <p className="case__no">
                  {project.no} / {project.year} · {project.category}
                </p>
                <h3>{project.title}</h3>
                <p className="case__tag">{project.tagline}</p>
                <p className="case__lede">{project.lede}</p>

                {project.award && (
                  <p className="case__award">
                    <span aria-hidden="true">🏆</span> {project.award}
                  </p>
                )}

                <div className="s-chips">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="s-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <Link className="case__go" href={`/work/${project.slug}`}>
                  Read the write-up <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
