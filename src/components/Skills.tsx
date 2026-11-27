import React from "react";
import { SKILL_GROUPS } from "@/data/portfolio";

export function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">Toolbox</p>
          <h2>What I build with</h2>
        </div>

        <div className="skills__grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skillgroup" key={group.label}>
              <h3>{group.label}</h3>
              <div className="s-tools">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className={`s-tool ${item.accent ? "s-tool--accent" : ""}`}
                  >
                    <span className="s-tool__badge" aria-hidden="true">
                      {item.short}
                    </span>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
