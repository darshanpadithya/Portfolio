import React, { useEffect, useRef, useState } from "react";
import { profile, projects } from "../data";
import Visual from "./Visuals";
import { Close } from "./ui";

/*
  "Hiring? 30-sec view" — a floating button that opens a one-screen summary
  built for recruiters: who, what, proof, and how to reach me.
*/
function Recruiter({ open, onOpen, onClose, onOpenProject }) {
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const closeBtn = useRef(null);

  // Button appears once the visitor scrolls past the hero. On phones it tucks
  // away while scrolling down (so it never sits on what you're reading) and
  // comes back on scroll up.
  useEffect(() => {
    const small = window.matchMedia ? window.matchMedia("(max-width: 860px)") : { matches: false };
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setVisible(y > window.innerHeight * 0.6);
      if (!small.matches) setTucked(false);
      else if (Math.abs(y - last) > 8) {
        setTucked(y > last);
        last = y;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hide it once Contact / the footer is on screen — they already offer every way to reach me
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const els = [document.getElementById("contact"), document.querySelector(".footer")].filter(Boolean);
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setAtEnd(seen.size > 0);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const showFab = visible && !open && !tucked && !atEnd;

  useEffect(() => {
    if (!open) return;
    closeBtn.current && closeBtn.current.focus({ preventScroll: true });
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch (e) {
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stack = ["System design", "React", "Next.js", "React Native", "Node.js", "C# / .NET", "SQL Server", "PostgreSQL", "Redis", "Azure", "Docker"];
  const facts = [
    ["Now", `${profile.role} @ ${profile.company}`],
    ["Before", "Intern @ BEL (defence GenAI) · AICTE × Microsoft & SAP"],
    ["Degree", "B.E. Information Science · SJBIT · CGPA 8.96"],
    ["Notable", "IEEE ETCC 2025 paper · Sopra Steria national finalist"],
    ["Based", profile.location],
  ];
  const featured = projects.map((p, i) => ({ p, i })).filter(({ p }) => p.featured);

  return (
    <>
      <button
        className={`hire-fab ${showFab ? "is-visible" : ""}`}
        onClick={onOpen}
        aria-label="Open the 30-second recruiter summary"
        tabIndex={showFab ? 0 : -1}
      >
        <i aria-hidden="true" />
        Hiring? <span>30-sec view</span>
      </button>

      <div className={`rq ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="rq__scrim" onClick={onClose} />
        <aside className="rq__panel" role="dialog" aria-modal="true" aria-label="Recruiter summary">
          <div className="rq__head">
            <span className="rq__mono" aria-hidden="true">DA</span>
            <div>
              <strong>{profile.name}</strong>
              <span className="muted">{`${profile.role} · Full\u2011stack`}</span>
            </div>
            <button className="drawer__close" onClick={onClose} ref={closeBtn} aria-label="Close summary" tabIndex={open ? 0 : -1}>
              <Close />
            </button>
          </div>

          <span className="status" style={{ marginTop: 18 }}>
            <i aria-hidden="true" /> Open to new opportunities
          </span>

          <p className="rq__pitch">
            Full-stack engineer who architects end-to-end systems — and makes them{" "}
            <span className="serif accent">measurably faster.</span>
          </p>

          <div className="rq__actions">
            <a className="btn btn--solid" href={profile.resume} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              Download résumé ↓
            </a>
            <button className="btn btn--ghost" onClick={copy} tabIndex={open ? 0 : -1}>
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </div>

          <div className="rq__impact">
            {[
              ["90%", "faster mortgage workflows"],
              ["80%", "less manual work (SNAP)"],
              ["15+", "hrs saved / user / week"],
            ].map(([v, l]) => (
              <div key={l}>
                <b>{v}</b>
                <span>{l}</span>
              </div>
            ))}
          </div>

          <div className="rq__label mono">At a glance</div>
          <dl className="rq__facts">
            {facts.map(([k, v]) => (
              <React.Fragment key={k}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </React.Fragment>
            ))}
          </dl>
          <div className="rq__label mono">Stack</div>
          <div className="tags">
            {stack.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>

          <div className="rq__label mono">Proof</div>
          <div className="rq__proofs">
            {featured.map(({ p, i }) => (
              <button
                key={p.id}
                onClick={() => {
                  onClose();
                  setTimeout(() => onOpenProject(i), 250);
                }}
                tabIndex={open ? 0 : -1}
              >
                <span className="rq__thumb">
                  <Visual name={p.visual} accent={p.accent} />
                </span>
                <span>{p.title}</span>
              </button>
            ))}
          </div>

          <div className="rq__socials mono">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              GitHub ↗
            </a>
            <span className="muted">Esc to close</span>
          </div>
        </aside>
      </div>
    </>
  );
}

export default Recruiter;
