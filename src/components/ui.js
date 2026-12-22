import React, { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Icons ── */
export const ArrowUpRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowUp = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 13V3M8 3L3.5 7.5M8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Close = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const Spark = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
  </svg>
);

/* ── Section eyebrow: "01 · about" ── */
export const Eyebrow = ({ n, children }) => (
  <span className="eyebrow" data-reveal>
    <b>{n}</b> · {children}
  </span>
);

/* ── Magnetic wrapper: child drifts toward the pointer ── */
export function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const leave = () => {
      el.style.transform = "";
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [strength]);

  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  );
}

/* ── Adds .is-in to every [data-reveal] element when it scrolls into view ── */
export function useRevealAll(ready) {
  useEffect(() => {
    if (!ready) return;
    const els = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ready]);
}

/* ── Count up from 0 when visible ── */
/*
  Counts from `from` to `to` each time it scrolls into view (and resets when
  it leaves, so it replays). Writes progress 0→1 to --p on the closest
  .stat so a bar can fill in sync.
*/
export function CountUp({ to, from = 0, duration = 2000, delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const host = el.closest(".stat");
    const paint = (p) => {
      el.textContent = Math.round(from + (to - from) * p);
      if (host) host.style.setProperty("--p", p.toFixed(3));
    };
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      paint(1);
      return;
    }
    let raf = 0;
    let timer = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        paint(1 - Math.pow(1 - t, 4));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        clearTimeout(timer);
        if (entry.isIntersecting) timer = setTimeout(run, delay);
        else paint(0);
      },
      { threshold: 0.5 }
    );
    paint(0);
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [to, from, duration, delay]);

  return <span ref={ref}>{from}</span>;
}

/* ── Tiny DOM confetti burst (no library) ── */
export function confetti() {
  const colors = ["#3eb489", "#edefea", "#e3b35b", "#5bb8e3"];
  const layer = document.createElement("div");
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:400;overflow:hidden";
  document.body.appendChild(layer);
  const W = window.innerWidth;
  const H = window.innerHeight;
  for (let i = 0; i < 120; i++) {
    const p = document.createElement("i");
    const size = 6 + Math.random() * 8;
    p.style.cssText = `position:absolute;left:${W / 2}px;top:${H * 0.6}px;width:${size}px;height:${size * 0.45}px;background:${colors[i % colors.length]};border-radius:2px`;
    layer.appendChild(p);
    const angle = Math.random() * Math.PI * 2;
    const power = 200 + Math.random() * 420;
    const dx = Math.cos(angle) * power;
    const dy = Math.sin(angle) * power - 260;
    p.animate(
      [
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${Math.random() * 720}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx * 1.2}px, ${dy + 520}px) rotate(${Math.random() * 1080}deg)`, opacity: 0 },
      ],
      { duration: 1800 + Math.random() * 900, easing: "cubic-bezier(.2,.8,.3,1)", fill: "forwards" }
    );
  }
  setTimeout(() => layer.remove(), 3000);
}

/* Position dots under a swipeable row of cards (phones only; hidden by CSS elsewhere). */
export function SwipeDots({ target, count }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const kids = el.children;
        if (kids.length < 2) return;
        const step = kids[1].offsetLeft - kids[0].offsetLeft;
        let i = step ? Math.round(el.scrollLeft / step) : 0;
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 4) i = kids.length - 1;
        setActive(Math.max(0, Math.min(kids.length - 1, i)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [target]);
  return (
    <div className="swipe" aria-hidden="true">
      <span className="swipe__dots">
        {Array.from({ length: count }, (_, i) => (
          <i key={i} className={i === active ? "is-on" : ""} />
        ))}
      </span>
      <span className="swipe__hint mono">
        {active + 1} / {count} · swipe
      </span>
    </div>
  );
}

/* Live media-query match (re-renders when it flips, e.g. on rotation). */
export function useMedia(query) {
  const get = () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(query).matches;
  const [match, setMatch] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    if (mq.addEventListener) mq.addEventListener("change", on);
    else if (mq.addListener) mq.addListener(on);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", on);
      else if (mq.removeListener) mq.removeListener(on);
    };
  }, [query]);
  return match;
}
