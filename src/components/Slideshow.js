import React, { useEffect, useRef } from "react";
import { profile, projects } from "../data";
import { ArrowUpRight, Close } from "./ui";
import Visual from "./Visuals";

/*
  Case-study drawer: slides in from the right.
  Esc or click outside to close, ← → to move between projects.
*/
function Slideshow({ index, onClose, onChange }) {
  const open = index !== null;
  const panel = useRef(null);
  const closeBtn = useRef(null);
  const lastIndex = useRef(0);
  if (open) lastIndex.current = index;
  const i = lastIndex.current;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const tab = open ? 0 : -1;

  useEffect(() => {
    if (!open) return;
    closeBtn.current && closeBtn.current.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % projects.length);
      if (e.key === "ArrowLeft") onChange((index - 1 + projects.length) % projects.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, onClose, onChange]);

  useEffect(() => {
    if (panel.current) panel.current.scrollTop = 0;
  }, [index]);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div
      className={`drawer ${open ? "is-open" : ""}`}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title} case study`}
    >
      <div className="drawer__scrim" onClick={onClose} data-cursor="Close" />
      <div className="drawer__panel" ref={panel}>
        <div className="drawer__bar">
          <span className="mono muted">
            Case study · {pad(i + 1)} / {pad(projects.length)}
          </span>
          <button className="drawer__close" onClick={onClose} ref={closeBtn} aria-label="Close case study" tabIndex={tab}>
            <Close />
          </button>
        </div>

        <div className="drawer__body" style={{ "--pa": p.accent }}>
          <span className="mono muted">
            {p.kind} · {p.org}
          </span>
          <h3>{p.title}</h3>
          <p className="card__sub">{p.subtitle}</p>
          <p className="muted" style={{ fontSize: 18, maxWidth: 560, margin: 0 }}>
            {p.summary}
          </p>

          {p.metrics && (
            <div className="metrics metrics--lg">
              {p.metrics.map((m) => (
                <div key={m.l}>
                  <b>{m.v}</b>
                  <span>{m.l}</span>
                </div>
              ))}
            </div>
          )}

          <div className={`drawer__cover ${p.visual ? "is-viz" : ""}`}>
            {p.visual ? (
              <Visual name={p.visual} accent={p.accent} />
            ) : p.video ? (
              <video src={p.video} poster={p.cover} controls muted playsInline preload="none" width="1280" height="720" aria-label={`${p.title} video tour`} />
            ) : (
              <img src={p.cover} alt={`${p.title} screenshot`} width="1280" height="720" decoding="async" />
            )}
          </div>

          <div className="drawer__cols">
            <div>
              <span className="eyebrow">
                <b>A</b> · what I built
              </span>
              <ul className="feature-list">
                {p.features.map((f, n) => (
                  <li key={f}>
                    <span>{pad(n + 1)}</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="eyebrow">
                <b>B</b> · built with
              </span>
              <div className="tags" style={{ marginTop: 18 }}>
                {p.tech.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="drawer__actions">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn--solid" tabIndex={tab}>
                    Try the live demo <ArrowUpRight />
                  </a>
                )}
                {p.site && (
                  <a href={p.site} target="_blank" rel="noopener noreferrer" className={`btn ${p.demo ? "btn--ghost" : "btn--solid"}`} tabIndex={tab}>
                    See the product <ArrowUpRight />
                  </a>
                )}
                {p.paper && (
                  <a href={p.paper} target="_blank" rel="noopener noreferrer" className={`btn ${p.demo ? "btn--ghost" : "btn--solid"}`} tabIndex={tab}>
                    Read the IEEE paper <ArrowUpRight />
                  </a>
                )}
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className={`btn ${p.demo || p.paper ? "btn--ghost" : "btn--solid"}`} tabIndex={tab}>
                    View on GitHub <ArrowUpRight />
                  </a>
                )}
              </div>
              {!p.demo && !p.paper && !p.link && (
                <div className="private-note">
                  <p>
                    {p.privateNote ||
                      (p.private
                        ? "Built for a client environment, so the code isn't public. Happy to walk through how it works in an interview."
                        : "Want the details? I'm happy to walk you through how it works.")}
                  </p>
                  <a href={`mailto:${profile.email}?subject=${encodeURIComponent(`About ${p.title}`)}`} className="btn btn--ghost" tabIndex={tab}>
                    Ask me about it <ArrowUpRight />
                  </a>
                </div>
              )}
            </div>
          </div>

          <button
            className="contact__link"
            style={{ width: "100%", marginTop: 48, textAlign: "left" }}
            onClick={() => onChange((i + 1) % projects.length)}
            tabIndex={tab}
          >
            <span>
              <small>Next project</small>
              {next.title}
            </span>
            <ArrowUpRight size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Slideshow;
