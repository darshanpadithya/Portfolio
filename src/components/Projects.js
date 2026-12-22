import React, { useEffect, useRef, useState } from "react";
import { projects } from "../data";
import { ArrowUpRight, Eyebrow, SwipeDots, prefersReducedMotion } from "./ui";
import Visual from "./Visuals";

const TOUCH = typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(hover: none)").matches;
// Hover previews (and their video downloads) only on devices with a real pointer
const CAN_HOVER = typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* Media: animated illustration, or a thumbnail that crossfades into a demo video. */
export function Media({ project, onOpen, className = "card__media" }) {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = video.current;
    if (!v || prefersReducedMotion()) return;
    v.play()
      .then(() => setPlaying(true))
      .catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    setPlaying(false);
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <div
      className={`${className} ${playing ? "is-playing" : ""} ${project.visual ? "has-viz" : ""}`}
      onMouseEnter={CAN_HOVER ? play : undefined}
      onMouseLeave={CAN_HOVER ? stop : undefined}
      onClick={() => {
        stop();
        onOpen();
      }}
      data-cursor="Open"
      style={{ "--pos": project.pos }}
    >
      {project.visual ? (
        <Visual name={project.visual} accent={project.accent} />
      ) : (
        <>
          <img src={project.thumb} alt={`${project.title} preview`} width="800" height="450" loading="lazy" decoding="async" />
          {project.video && CAN_HOVER && <video ref={video} src={project.video} muted loop playsInline preload="none" />}
        </>
      )}
      <span className="card__open">
        Case study <ArrowUpRight size={14} />
      </span>
    </div>
  );
}

function Projects({ onOpen }) {
  const listRef = useRef(null);
  const moreRef = useRef(null);
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const indexOf = (p) => projects.indexOf(p);

  /* Stacking cards: as the next card slides over, shrink + dim the one beneath. */
  useEffect(() => {
    const list = listRef.current;
    if (!list || prefersReducedMotion()) return;
    const cards = [...list.querySelectorAll(".card")];
    let ticking = false;

    let cleared = false;
    const update = () => {
      ticking = false;
      if (!cards.length) return;
      // Phones/tablets: cards aren't sticky, so there's nothing to animate
      if (getComputedStyle(cards[0]).position !== "sticky") {
        if (!cleared) {
          cards.forEach((c) => {
            c.firstElementChild.style.removeProperty("--scale");
            c.firstElementChild.style.removeProperty("--dim");
          });
          cleared = true;
        }
        return;
      }
      cleared = false;
      const vh = window.innerHeight;
      const tops = cards.map((c) => c.getBoundingClientRect().top); // reads first…
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const t = Math.max(0, Math.min(1, (vh - tops[i + 1]) / (vh - tops[i])));
        const inner = card.firstElementChild; // …then writes
        inner.style.setProperty("--scale", (1 - t * 0.07).toFixed(4));
        inner.style.setProperty("--dim", (1 - t * 0.45).toFixed(3));
      });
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
    <section className="section" id="work">
      <div className="wrap">
        <div className="work__head">
          <div>
            <Eyebrow n="04">selected work</Eyebrow>
            <h2 className="h2" data-reveal>
              Things I've <span className="serif">built.</span>
            </h2>
          </div>
          <p className="muted" data-reveal style={{ "--d": "0.1s" }}>
            Production platforms first, then the side quests. Click any project
            for the full story — what it does, the impact, and the stack.
          </p>
        </div>

        <div className="stack" ref={listRef}>
          {featured.map((p, i) => (
            <article className="card" key={p.id} style={{ "--i": i }}>
              <div className="card__inner" style={{ "--pa": p.accent }}>
                <div className="card__info">
                  <div className="card__meta mono">
                    <span>
                      0{i + 1} / 0{featured.length} · {p.kind}
                    </span>
                    <span>{p.badge}</span>
                  </div>
                  <h3 className="card__title">{p.title}</h3>
                  <p className="card__sub">{p.subtitle}</p>
                  <p className="card__summary">{p.summary}</p>
                  <div className="metrics">
                    {p.metrics.map((m) => (
                      <div key={m.l}>
                        <b>{m.v}</b>
                        <span>{m.l}</span>
                      </div>
                    ))}
                  </div>
                  <div className="tags">
                    {p.tech.slice(0, 5).map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  {(p.demo || p.paper || p.site) && (
                    <div className="card__actions">
                      {p.demo && (
                        <a className="btn btn--solid" href={p.demo} target="_blank" rel="noopener noreferrer" data-cursor="Try it">
                          Try the live demo <ArrowUpRight />
                        </a>
                      )}
                      {p.site && (
                        <a className={`btn ${p.demo ? "btn--ghost" : "btn--solid"}`} href={p.site} target="_blank" rel="noopener noreferrer" data-cursor="Visit">
                          See the product <ArrowUpRight />
                        </a>
                      )}
                      {p.paper && (
                        <a className="btn btn--ghost" href={p.paper} target="_blank" rel="noopener noreferrer">
                          Read the paper <ArrowUpRight />
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <Media project={p} onOpen={() => onOpen(indexOf(p))} />
              </div>
            </article>
          ))}
        </div>

        <div className="more" id="more">
          <div className="more__head" data-reveal>
            <span className="eyebrow">
              <b>+{more.length}</b> · more builds
            </span>
            <p className="muted">AI, computer vision, mobile and web — {TOUCH ? "tap any card for the full story." : "hover to preview."}</p>
          </div>
          <div className="more__grid swipe-row" ref={moreRef}>
            {more.map((p, i) => (
              <article
                className="mini"
                key={p.id}
                data-reveal
                style={{ "--d": `${(i % 3) * 0.08}s`, "--pa": p.accent }}
              >
                <Media project={p} onOpen={() => onOpen(indexOf(p))} className="mini__media" />
                <div className="mini__body">
                  <div className="mini__meta mono">
                    <span>{p.kind}</span>
                    {p.stat && <span className="mini__metric">{p.stat}</span>}
                  </div>
                  <h3>{p.title}</h3>
                  {p.hook && (
                    <span className="mini__hook">
                      <i aria-hidden="true" />
                      {p.hook}
                    </span>
                  )}
                  <p>{p.teaser || p.subtitle}</p>
                  <button className="mini__link" onClick={() => onOpen(indexOf(p))}>
                    Read case study <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <SwipeDots target={moreRef} count={more.length} />
        </div>
      </div>
    </section>
  );
}

export default Projects;
