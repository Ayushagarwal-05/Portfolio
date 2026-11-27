"use client";

import React, { useEffect, useState } from "react";
import { EXPERIENCES } from "@/data/portfolio";
import { RichText } from "./RichText";

export function Experience() {
  const [activeSlug, setActiveSlug] = useState(EXPERIENCES[0]?.slug ?? "");

  useEffect(() => {
    const els = EXPERIENCES.map((e) =>
      document.getElementById(`job-${e.slug}`)
    ).filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const slug = visible[0].target.id.replace("job-", "");
          setActiveSlug(slug);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.2, 0.5, 0.8] }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="experience">
      <div className="wrap xp__grid">
        <aside className="xp__index">
          <div className="section__head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">Experience</p>
            <h2>Where I&apos;ve been</h2>
          </div>

          <ol className="xp__list" aria-label="Roles">
            {EXPERIENCES.map((exp) => (
              <li key={exp.slug}>
                <a
                  className="xp__item"
                  href={`#job-${exp.slug}`}
                  data-on={activeSlug === exp.slug ? "1" : "0"}
                  onClick={() => setActiveSlug(exp.slug)}
                >
                  <span className="xp__bullet" aria-hidden="true" />
                  <span>
                    <b>{exp.company}</b>
                    <span>
                      {exp.role} · {exp.period}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="xp__detail">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.slug}
              id={`job-${exp.slug}`}
              className="job"
            >
              <div className="job__when">
                <b>{exp.period}</b>
                <span>{exp.place}</span>
              </div>
              <h3>
                {exp.role} <span>— {exp.company}</span>
              </h3>
              <p className="job__lede">{exp.lede}</p>

              <ul className="job__points">
                {exp.highlights.map((item, idx) => (
                  <li key={idx}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>

              <div className="s-chips">
                {exp.stack.map((tech) => (
                  <span key={tech} className="s-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
