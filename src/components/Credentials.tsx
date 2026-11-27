import React from "react";
import { AWARDS, CERTIFICATIONS, EDUCATION } from "@/data/portfolio";

export function Credentials() {
  return (
    <section>
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">The rest of it</p>
          <h2>Education, hackathons &amp; certifications</h2>
        </div>

        <div className="creds">
          <div className="cred">
            <h3>Education</h3>
            <ul>
              {EDUCATION.map((ed) => (
                <li key={ed.degree}>
                  <b>{ed.degree}</b>
                  <span>{ed.school}</span>
                  <span>{ed.meta}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cred">
            <h3>Hackathons &amp; Impact</h3>
            <ul>
              {AWARDS.map((aw) => (
                <li key={aw.title}>
                  <b>{aw.title}</b>
                  <span>{aw.org}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cred">
            <h3>Certifications</h3>
            <ul>
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title}>
                  <b>{cert.title}</b>
                  <span>{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
