import React, { useRef } from "react";
import { projectIndex, reasons } from "../data";
import { ArrowUpRight, Eyebrow, Magnetic, SwipeDots } from "./ui";
import Terminal from "./Terminal";

function WhyMe({ onOpenProject, onRecruiter }) {
  const rowRef = useRef(null);
  return (
    <section className="section why" id="why">
      <div className="wrap">
        <div className="why__grid">
          <div className="why__intro">
            <Eyebrow n="06">why me</Eyebrow>
            <h2 className="h2" data-reveal>
              Why <span className="serif">hire</span> me?
            </h2>
            <p className="muted" data-reveal style={{ "--d": "0.1s" }}>
              Six reasons — and none of them is a buzzword. Every claim links
              to the proof.
            </p>
            <div data-reveal style={{ "--d": "0.2s", marginTop: 28 }}>
              <Magnetic>
                <button className="btn btn--ghost" onClick={onRecruiter}>
                  The 30-second version <ArrowUpRight />
                </button>
              </Magnetic>
            </div>
          </div>

          <div className="why__list">
          <ol className="reasons swipe-row" ref={rowRef}>
            {reasons.map((r, i) => (
              <li className="reason" key={r.title} data-reveal style={{ "--d": `${(i % 2) * 0.08}s` }}>
                <span className="reason__n">0{i + 1}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                {r.proof.project !== undefined ? (
                  <button className="proof" onClick={() => onOpenProject(projectIndex(r.proof.project))}>
                    Proof: {r.proof.label} <ArrowUpRight size={12} />
                  </button>
                ) : (
                  <a
                    className="proof"
                    href={r.proof.href}
                    target={r.proof.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    Proof: {r.proof.label} <ArrowUpRight size={12} />
                  </a>
                )}
              </li>
            ))}
          </ol>
          <SwipeDots target={rowRef} count={reasons.length} />
          </div>
        </div>

        <div className="term-wrap" id="terminal">
          <div className="term-wrap__head" data-reveal>
            <span className="eyebrow">
              <b>07</b> · try me
            </span>
            <h2 className="h2">
              Still curious? <span className="serif">Ask the terminal.</span>
            </h2>
          </div>
          <Terminal onOpenProject={onOpenProject} />
        </div>
      </div>
    </section>
  );
}

export default WhyMe;
