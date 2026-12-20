import React, { useEffect, useRef, useState } from "react";
import { profile } from "../data";

export const sections = [
  { id: "about", label: "About", n: "01" },
  { id: "expertise", label: "Expertise", n: "02" },
  { id: "experience", label: "Experience", n: "03" },
  { id: "work", label: "Work", n: "04" },
  { id: "why", label: "Why me", n: "06" },
];

function Header() {
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ x: 0, w: 0, show: false });
  const bar = useRef(null);
  const linkRefs = useRef({});

  /* Scroll: progress bar, hide-on-scroll-down, active section.
     All layout reads happen first, then a single write on the bar element —
     never on :root, which would restyle the whole document every frame. */
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const ids = [...sections, { id: "contact" }].map((s) => s.id);

    const update = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const mid = vh * 0.4;
      let current = "";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) current = id;
      });

      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      setHidden(y > lastY && y > 300);
      lastY = y;
      setActive(current);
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

  /* Slide the highlight pill under the active link */
  useEffect(() => {
    const el = linkRefs.current[active];
    if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth, show: true });
    else setPill((p) => ({ ...p, show: false }));
  }, [active]);

  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />

      <nav className={`nav ${hidden && !open ? "is-hidden" : ""}`} aria-label="Primary">
        <a href="#top" className="nav__logo" aria-label="Back to top">
          DA
        </a>
        <span
          className="nav__pill"
          style={{
            transform: `translateX(${pill.x}px)`,
            width: pill.w,
            opacity: pill.show ? 1 : 0,
          }}
          aria-hidden="true"
        />
        {sections.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            ref={(el) => (linkRefs.current[s.id] = el)}
            className={`nav__link ${active === s.id ? "is-active" : ""}`}
            aria-current={active === s.id ? "true" : undefined}
          >
            <small>{s.n}</small>
            {s.label}
          </a>
        ))}
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="nav__cta">
          Résumé ↓
        </a>
        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <i />
          <i />
        </button>
      </nav>

      <div className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        {[...sections.slice(0, 4), { id: "recognition", label: "Recognition", n: "05" }, ...sections.slice(4), { id: "terminal", label: "Terminal", n: "07" }, { id: "contact", label: "Contact", n: "08" }].map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
          >
            <small>{s.n}</small>
            {s.label}
          </a>
        ))}
      </div>
    </>
  );
}

export default Header;
