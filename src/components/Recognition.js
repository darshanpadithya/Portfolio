import React, { useRef } from "react";
import { recognition } from "../data";
import { Eyebrow, SwipeDots } from "./ui";

const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function Recognition() {
  const rowRef = useRef(null);
  return (
    <section className="section" id="recognition" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Eyebrow n="05">recognition</Eyebrow>
        <h2 className="h2" data-reveal>
          Awards, papers &amp; <span className="serif">degrees.</span>
        </h2>

        <div className="awards swipe-row" ref={rowRef}>
          {recognition.map((r, i) => (
            <article
              className="tile award"
              key={r.title}
              onMouseMove={spotlight}
              data-reveal
              style={{ "--d": `${(i % 2) * 0.08}s` }}
            >
              <div className="tile__head mono">
                <span>{r.org}</span>
                <span>{r.when}</span>
              </div>
              <div className="award__big">{r.big}</div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
        <SwipeDots target={rowRef} count={recognition.length} />
      </div>
    </section>
  );
}

export default Recognition;
