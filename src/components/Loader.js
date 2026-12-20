import React, { useEffect, useState } from "react";
import { prefersReducedMotion } from "./ui";

/* Full-screen counter 0 → 100, then slides away. */
function Loader({ onDone }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("seenLoader") === "1";
      sessionStorage.setItem("seenLoader", "1");
    } catch (e) {
      seen = false;
    }
    if (prefersReducedMotion() || seen) {
      setGone(true);
      onDone();
      return;
    }
    let raf;
    const duration = 1000;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onDone();
        }, 150);
        setTimeout(() => setGone(true), 1200);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div className={`loader ${done ? "is-done" : ""}`} aria-hidden="true">
      <div className="loader__top mono">
        <span>Darshan P Adithya</span>
        <span>Portfolio — {new Date().getFullYear()}</span>
      </div>
      <div>
        <div className="loader__count">{count}%</div>
        <div className="loader__bar">
          <span style={{ transform: `scaleX(${count / 100})` }} />
        </div>
      </div>
    </div>
  );
}

export default Loader;
