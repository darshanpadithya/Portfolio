import React, { useEffect, useRef, useState } from "react";
import { experience, profile } from "../data";
import { ArrowUpRight, Eyebrow, prefersReducedMotion } from "./ui";

function Experience() {
  const listRef = useRef(null);
  const [open, setOpen] = useState({});

  /* The timeline rail fills as you scroll; dots light up as they pass the middle. */
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const dots = [...list.querySelectorAll(".xp__dot")];
    if (prefersReducedMotion()) {
      list.style.setProperty("--fill", 1);
      dots.forEach((d) => d.classList.add("is-on"));
      return;
    }
    let ticking = false;
    const update = () => {
      const r = list.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const tops = dots.map((d) => d.getBoundingClientRect().top); // reads first
      const t = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      list.style.setProperty("--fill", t.toFixed(4)); // then writes
      dots.forEach((d, i) => d.classList.toggle("is-on", tops[i] < mid));
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="section xp" id="experience">
      <div className="wrap">
        <div className="work__head">
          <div>
            <Eyebrow n="03">experience</Eyebrow>
            <h2 className="h2" data-reveal>
              Where I've <span className="serif">shipped.</span>
            </h2>
          </div>
          <a className="btn btn--ghost" href={profile.resume} target="_blank" rel="noopener noreferrer" data-reveal>
            Full résumé (PDF) <ArrowUpRight />
          </a>
        </div>

        <ol className="xp__list" ref={listRef}>
          <span className="xp__rail" aria-hidden="true" />
          {experience.map((job) => (
            <li className="xp__item" key={job.company} data-reveal>
              <span className="xp__dot" aria-hidden="true" />
              <div className="xp__when">
                {job.roles.map((r) => (
                  <div key={r.title}>
                    <span className="mono">{r.when}</span>
                    <b>{r.title}</b>
                  </div>
                ))}
              </div>
              <div className="xp__body">
                <div className="xp__company">
                  <h3>{job.company}</h3>
                  {job.current && <span className="xp__now">Current</span>}
                  <span className="mono muted">{job.place}</span>
                </div>
                <ul className={`xp__points ${open[job.company] ? "is-open" : ""}`}>
                  {job.points.map(([a, strong, b], n) => (
                    <li key={n}>
                      {a}
                      <strong>{strong}</strong>
                      {b}
                    </li>
                  ))}
                </ul>
                {job.points.length > 2 && (
                  <button
                    className="xp__more mono"
                    aria-expanded={!!open[job.company]}
                    onClick={() => setOpen((o) => ({ ...o, [job.company]: !o[job.company] }))}
                  >
                    {open[job.company] ? "Show less" : `+ ${job.points.length - 2} more`}
                  </button>
                )}
                <div className="tags">
                  {job.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
