import React, { useState } from "react";
import { projectIndex, projects, skills, specialities } from "../data";
import { ArrowUpRight, Eyebrow } from "./ui";
import Visual from "./Visuals";

/* Spotlight follows the pointer inside each pillar */
const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function Skills({ onOpenProject }) {
  const [tab, setTab] = useState(0);
  return (
    <section className="section" id="expertise">
      <div className="wrap">
        <div className="work__head">
          <div>
            <Eyebrow n="02">expertise</Eyebrow>
            <h2 className="h2" data-reveal>
              What I do <span className="serif">best.</span>
            </h2>
          </div>
          <p className="muted" data-reveal style={{ "--d": "0.1s" }}>
            Three specialities — each one backed by real work you can open
            right now.
          </p>
        </div>

        <div className="pillars">
          {specialities.map((s, i) => {
            const idx = projectIndex(s.proof);
            const proof = projects[idx];
            return (
              <div
                className="tile pillar"
                key={s.title}
                onMouseMove={spotlight}
                data-reveal
                style={{ "--d": `${i * 0.08}s`, "--pa": proof.accent }}
              >
                <div className="tile__head mono">
                  <span>Speciality</span>
                  <span>0{i + 1}</span>
                </div>
                <h3 className="pillar__title">{s.title}</h3>
                <p className="pillar__line">{s.line}</p>
                <div className="tags">
                  {s.skills.map((k) => (
                    <span className="tag" key={k}>
                      {k}
                    </span>
                  ))}
                </div>
                <button className="pillar__proof" onClick={() => onOpenProject(idx)} data-cursor="Proof">
                  <span className="pillar__thumb">
                    {proof.visual ? <Visual name={proof.visual} accent={proof.accent} /> : <img src={proof.thumb} alt="" />}
                  </span>
                  <span>
                    <small className="mono">Proof</small>
                    {proof.title}
                  </span>
                  <ArrowUpRight />
                </button>
              </div>
            );
          })}
        </div>

        {/* Phones: one group at a time behind these tabs, instead of a wall of words */}
        <div className="matrix__tabs" role="tablist" aria-label="Skill groups">
          {skills.map((g, i) => (
            <button
              key={g.label}
              role="tab"
              aria-selected={i === tab}
              className={i === tab ? "is-on" : ""}
              onClick={() => setTab(i)}
            >
              {g.label}
            </button>
          ))}
        </div>
        <div className="matrix" data-reveal>
          {skills.map((g, i) => (
            <div className={`matrix__row ${i === tab ? "is-active" : ""}`} key={g.label}>
              <span className="mono">{g.label}</span>
              <div>
                {g.items.map((k) => (
                  <span key={k} className="matrix__item">
                    {k}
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

export default Skills;
