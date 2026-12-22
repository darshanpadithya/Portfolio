import React from "react";
import HeroScene from "./HeroScene";
import { profile } from "../data";
import { ArrowUpRight, Magnetic, useMedia } from "./ui";

/* A line of text that slides up out of a mask once the page is ready. */
const Line = ({ children, d }) => (
  <span className="line">
    <span style={{ "--d": `${d}s` }}>{children}</span>
  </span>
);

/* Upright phones & tablets: headline first, the 3D scene as the centrepiece, buttons in thumb reach */
const STACKED = "(max-width: 860px) and (orientation: portrait)";

function Hero({ onRecruiter }) {
  const stacked = useMedia(STACKED);
  return (
    <header className="hero" id="top">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      {!stacked && <HeroScene />}

      <div className="wrap hero__top">
        <span className="status">
          <i aria-hidden="true" /> Open to new opportunities
        </span>
        <span className="mono muted hero__where">
          {profile.role} @ {profile.company} · {profile.location}
        </span>
      </div>

      <div className="wrap">
        <div className="hero__body">
          <h1 className="hero__title">
            <Line d={0.05}>{profile.first}</Line>
            <Line d={0.15}>builds systems</Line>
            <Line d={0.25}>
              that <span className="serif">scale.</span>
            </Line>
          </h1>
        </div>

        <div className="hero__foot">
          <p className="hero__lede" data-reveal style={{ "--d": "0.5s" }}>
            <span className="muted">Full-stack engineer —</span> I architect
            and build <b>end-to-end systems</b>: backend, frontend and the
            automation between. Lately: made enterprise workflows{" "}
            <b>90% faster</b>.
          </p>

          {stacked && <HeroScene inline />}

          <div className="hero__ctas" data-reveal style={{ "--d": "0.6s" }}>
            <Magnetic>
              <a href="#work" className="btn btn--solid" data-cursor="Go">
                See the work <ArrowUpRight />
              </a>
            </Magnetic>
            <Magnetic>
              <button className="btn btn--ghost" onClick={onRecruiter}>
                <span className="hide-xs">Hiring?</span>30-sec view
              </button>
            </Magnetic>
          </div>

          <a href="#about" className="scroll-cue mono muted" data-reveal style={{ "--d": "0.7s" }}>
            <span className="scroll-cue__track" aria-hidden="true" />
            Scroll
          </a>
        </div>
      </div>
    </header>
  );
}

export default Hero;
