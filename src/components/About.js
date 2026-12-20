import React, { useEffect, useRef } from "react";
import { impact, profile } from "../data";
import { CountUp, Eyebrow, prefersReducedMotion } from "./ui";

// Words wrapped in *asterisks* light up in the accent serif.
const STATEMENT =
  "I'm Darshan — a full-stack engineer in Bengaluru who designs systems *end-to-end:* architecture, backend, frontend and the automation that ties them together. I care about one thing: software with *measurable* impact.";

function About() {
  const textRef = useRef(null);

  /* Light up each word as the paragraph scrolls through the viewport */
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const words = el.querySelectorAll(".w");
    if (prefersReducedMotion()) {
      words.forEach((w) => w.classList.add("is-lit"));
      return;
    }
    let ticking = false;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top reaches 85% of the viewport, 1 when the bottom reaches 45%
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = (start - r.top) / (start - end + r.height);
      const lit = Math.floor(Math.max(0, Math.min(1, progress)) * words.length * 1.05);
      words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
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

  const words = STATEMENT.split(" ").map((raw, i) => {
    const accent = raw.startsWith("*");
    const word = raw.replace(/\*/g, "");
    return (
      <React.Fragment key={i}>
        <span className={`w ${accent ? "is-accent" : ""}`}>{word}</span>{" "}
      </React.Fragment>
    );
  });

  return (
    <section className="section" id="about">
      <div className="wrap">
        <Eyebrow n="01">about</Eyebrow>

        <div className="about__grid">
          <aside className="about__side" data-reveal>
            <p className="mono">
              {profile.role} · {profile.company}
            </p>
            <p>
              By day I build enterprise mortgage platforms. Outside work I
              ship products real people use — from AI apps to client
              software.
            </p>
            <p className="mono muted">{profile.location}</p>
          </aside>
          <p className="statement" ref={textRef}>
            {words}
          </p>
        </div>

        <div className="stats">
          {impact.map((m, i) => (
            <div className="stat" key={m.label} data-reveal style={{ "--d": `${i * 0.08}s` }}>
              <div className="stat__num">
                {m.prefix && <small>{m.prefix}</small>}
                <CountUp to={m.value} from={m.from || 0} delay={250 + i * 160} duration={m.from ? 2400 : 2000} />
                <sup>{m.suffix}</sup>
              </div>
              <p>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
