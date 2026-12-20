import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./ui";

/*
  Custom cursor: a dot that tracks exactly, and a ring that eases behind it.
  - Hovering a link/button grows the ring.
  - Hovering an element with data-cursor="Label" shows that label inside it.
  Only enabled for fine pointers (mouse / trackpad).
*/
function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || prefersReducedMotion()) return;
    setEnabled(true);
    document.body.classList.add("has-cursor");

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let raf;

    const move = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setHidden(false);
      if (dot.current) {
        dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
    };
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    const over = (e) => {
      const labelled = e.target.closest("[data-cursor]");
      const interactive = e.target.closest("a, button, input, textarea, label");
      setLabel(labelled ? labelled.getAttribute("data-cursor") : "");
      setHover(!!interactive);
    };
    const leaveWindow = () => setHidden(true);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leaveWindow);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leaveWindow);
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  const ringClass = [
    "cursor",
    label ? "is-label" : hover ? "is-hover" : "",
    hidden ? "is-hidden" : "",
  ].join(" ");

  return (
    <>
      <div ref={ring} className={ringClass} aria-hidden="true">
        <span>{label}</span>
      </div>
      <div ref={dot} className={`cursor-dot ${hidden || label ? "is-hidden" : ""}`} aria-hidden="true" />
    </>
  );
}

export default Cursor;
