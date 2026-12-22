import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./ui";

/*
  Hero centrepiece: a real-time 3D cloud of infrastructure.
  Hand-written canvas renderer (no libraries):
    - a particle cloud hovering over a platform of server racks
    - orbital data-flow rings with comets that sweep behind the headline
    - a Build → Deploy → Scale loop: deploy beams rise into the cloud,
      then new racks grow out of the platform as the system scales
  Floating glass panels (code, throughput, pipeline) are DOM, with parallax.
  Pauses off-screen / in background tabs; a single still frame for
  reduced-motion users.
*/

const STEPS = ["Build", "Deploy", "Scale"];
const STEP_MS = [3400, 3000, 5600];
const CODE = ['const api = build("services");', 'await deploy(api, "prod");', "autoscale({ min: 2, max: 12 });"];

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const BLOBS = [
  [0, 1.2, 0, 1.05],
  [-1.05, 0.9, 0.15, 0.8],
  [1.1, 0.85, 0.05, 0.85],
  [-0.45, 1.8, -0.05, 0.72],
  [0.6, 1.75, -0.1, 0.78],
  [-1.85, 0.6, 0, 0.55],
  [1.95, 0.55, 0, 0.55],
  [0, 0.65, 0.6, 0.75],
  [0, 0.7, -0.6, 0.75],
];

function makeCloud(n) {
  const r = rng(7);
  const pts = [];
  let guard = 0;
  while (pts.length < n && guard < n * 30) {
    guard++;
    const b = BLOBS[Math.floor(r() * BLOBS.length)];
    const u = r() * 2 - 1;
    const t = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const shell = 0.8 + r() * 0.2;
    const x = b[0] + b[3] * shell * s * Math.cos(t);
    const y = b[1] + b[3] * shell * u;
    const z = b[2] + b[3] * shell * s * Math.sin(t);
    if (y < -0.15) continue;
    let inside = false;
    for (const c of BLOBS) {
      if (c === b) continue;
      const dx = x - c[0];
      const dy = y - c[1];
      const dz = z - c[2];
      if (dx * dx + dy * dy + dz * dz < c[3] * c[3] * 0.64) {
        inside = true;
        break;
      }
    }
    if (inside) continue;
    pts.push({ x, y, z, s: 0.6 + r() * 1.4, tw: r() * Math.PI * 2, b: 0.35 + r() * 0.65 });
  }
  return pts;
}

function makeDust(n) {
  const r = rng(23);
  return Array.from({ length: n }, () => ({
    x: (r() - 0.5) * 6.5,
    y: -1 + r() * 4,
    z: (r() - 0.5) * 4,
    v: 0.05 + r() * 0.12,
    s: 0.5 + r(),
  }));
}

const FLOOR = -0.9;

function makeRacks() {
  const r = rng(11);
  const racks = [];
  const xs = [-1.32, -0.88, -0.44, 0, 0.44, 0.88, 1.32];
  const zs = [-0.5, 0, 0.5];
  xs.forEach((x, i) =>
    zs.forEach((z, j) => {
      const centre = 1 - Math.abs(x) / 1.6;
      const h = 0.45 + r() * 0.55 + centre * 0.6;
      const extra = (i + j) % 3 === 1 && r() > 0.25;
      racks.push({ x, z, w: 0.3, d: 0.3, h, extra, ph: r() * 10 });
    })
  );
  return racks;
}
const RACKS = makeRacks();
const BASE = RACKS.filter((r) => !r.extra).length;

function makeSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(205,255,232,1)");
  gr.addColorStop(0.22, "rgba(98,226,170,0.85)");
  gr.addColorStop(1, "rgba(62,180,137,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return c;
}

function HeroScene({ inline = false }) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const stepRef = useRef({ i: 0, at: 0 });
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [inView, setInView] = useState(true);
  const [rps, setRps] = useState(1.2);
  const [bars, setBars] = useState(() => Array.from({ length: 16 }, (_, i) => 0.22 + 0.08 * Math.sin(i)));
  const still = useRef(prefersReducedMotion());

  /* Build → Deploy → Scale loop */
  useEffect(() => {
    if (still.current) {
      setStep(2);
      return;
    }
    if (!inView) return;
    const t = setTimeout(() => {
      setStep((s) => {
        const n = (s + 1) % STEPS.length;
        if (n === 0) setCycle((c) => c + 1);
        return n;
      });
    }, STEP_MS[step]);
    return () => clearTimeout(t);
  }, [step, inView]);

  useEffect(() => {
    stepRef.current = { i: step, at: performance.now() };
  }, [step]);

  /* Throughput panel (panels are hidden on phones, so skip the work there) */
  const panels = useRef(typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(min-width: 861px)").matches);
  useEffect(() => {
    if (still.current || !inView || !panels.current) return;
    const target = step === 2 ? 4.1 : step === 1 ? 1.7 : 1.2;
    const iv = setInterval(() => {
      setRps((v) => Math.max(0.9, v + (target - v) * 0.35 + (Math.random() - 0.5) * 0.12));
      setBars((b) => [...b.slice(1), Math.min(1, target / 4.6 + Math.random() * 0.12)]);
    }, 450);
    return () => clearInterval(iv);
  }, [step, inView]);

  /* Canvas renderer */
  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    let ctx = null;
    try {
      ctx = canvas.getContext("2d");
    } catch (e) {
      ctx = null;
    }
    if (!ctx) return;

    const small = window.matchMedia("(max-width: 860px)").matches;
    const cloud = makeCloud(small ? 700 : 2600);
    const dust = makeDust(small ? 35 : 170);
    const cur = RACKS.map((r) => (r.extra ? 0 : r.h));
    const sprite = makeSprite();
    const N = cloud.length;
    const PX = new Float32Array(N);
    const PY = new Float32Array(N);
    const PZ = new Float32Array(N);
    const PK = new Float32Array(N);

    let w = 0;
    let h = 0;
    // Upright phones show the scene as its own band above the headline, with the pipeline pill under it
    const bandQuery = window.matchMedia("(max-width: 860px) and (orientation: portrait)");
    let band = bandQuery.matches;
    const resize = () => {
      band = bandQuery.matches;
      const r = canvas.getBoundingClientRect();
      // Phones are 2.5-3x screens: rendering below that gets stretched and looks pixelated
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 2.5 : 2);
      w = r.width;
      h = r.height;
      const W = Math.max(1, Math.round(w * dpr));
      const H = Math.max(1, Math.round(h * dpr));
      // Mobile URL bars fire resize while scrolling; only reallocate when the size really changed
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return; // touch drags spin the scene instead
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
      host.style.setProperty("--px", mouse.tx.toFixed(3));
      host.style.setProperty("--py", mouse.ty.toFixed(3));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    /* Drag to spin (the scene only takes pointer events where CSS allows it: the phone layout).
       touch-action: pan-y keeps vertical page scrolling; sideways drags rotate, with a little inertia. */
    const drag = { on: false, x: 0, y: 0, spin: 0, vel: 0, tilt: 0 };
    const onDown = (e) => {
      drag.on = true;
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.vel = 0;
      host.classList.add("is-touched");
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (err) {}
    };
    const onDrag = (e) => {
      if (!drag.on) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.vel = dx * 0.011;
      drag.spin += drag.vel;
      drag.tilt = Math.max(-0.22, Math.min(0.32, drag.tilt + dy * 0.004));
      if (still.current) draw(6);
    };
    const onUp = () => {
      drag.on = false;
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onDrag);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    let boost = 0;
    let beam = 0;

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const st = stepRef.current.i;
      boost += ((st === 2 ? 1 : 0) - boost) * 0.03;
      beam += ((st === 1 ? 1 : st === 2 ? 0.35 : 0) - beam) * 0.05;

      if (!drag.on) {
        drag.spin += drag.vel;
        drag.vel *= 0.94;
        drag.tilt *= 0.97;
      }
      const yaw = Math.sin(t * 0.13) * 0.26 + mouse.x * 0.5 - 0.18 + drag.spin;
      const pitch = 0.3 + mouse.y * 0.12 + drag.tilt;
      const cyw = Math.cos(yaw);
      const syw = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const S = band ? Math.min(w * 0.21, h * 0.24) : Math.min(w * (small ? 0.19 : 0.155), h * 0.205);
      const cx = w * (small ? 0.5 : 0.55);
      const cy = h * (band ? 0.5 : small ? 0.5 : 0.47);
      const D = 8;

      const rot = (x, y, z) => {
        const X = x * cyw + z * syw;
        const Z = -x * syw + z * cyw;
        const Y = y - 0.7;
        return [X, Y * cp - Z * sp, Y * sp + Z * cp];
      };
      const proj = (x, y, z) => {
        const [X, Y, Z] = rot(x, y, z);
        const k = D / (D - Z);
        return [cx + X * k * S, cy - Y * k * S, Z, k];
      };
      const rotN = (x, y, z) => {
        const X = x * cyw + z * syw;
        const Z = -x * syw + z * cyw;
        return [X, y * cp - Z * sp, y * sp + Z * cp];
      };
      const glow = (x, y, size, a) => {
        ctx.globalAlpha = a;
        ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
      };

      /* ambient glow behind the cloud */
      const [gx, gy, , gk] = proj(0, 1.1, 0);
      const gr = ctx.createRadialGradient(gx, gy, 0, gx, gy, 2.8 * S * gk);
      gr.addColorStop(0, `rgba(62,180,137,${0.2 + 0.08 * boost})`);
      gr.addColorStop(0.55, "rgba(62,180,137,0.06)");
      gr.addColorStop(1, "rgba(62,180,137,0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, w, h);

      /* orbit rings */
      const rings = [
        { R: 3.15, ax: 0.22, az: 0.3, sp: 0.5, a: 1 },
        { R: 2.45, ax: 0.42, az: -0.22, sp: -0.7, a: 0.6 },
      ];
      const ringPt = (rg, a) => {
        const x1 = rg.R * Math.cos(a);
        const z1 = rg.R * Math.sin(a);
        const y2 = -z1 * Math.sin(rg.ax);
        const z2 = z1 * Math.cos(rg.ax);
        const x3 = x1 * Math.cos(rg.az) - y2 * Math.sin(rg.az);
        const y3 = x1 * Math.sin(rg.az) + y2 * Math.cos(rg.az);
        return proj(x3, y3 + 0.75, z2);
      };
      const drawRings = (front) => {
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        rings.forEach((rg) => {
          const SEG = small ? 90 : 140;
          ctx.globalAlpha = (front ? 0.3 : 0.1) * rg.a;
          ctx.strokeStyle = "#3eb489";
          ctx.lineWidth = 1;
          ctx.beginPath(); // one path per ring per depth pass
          let prev = ringPt(rg, 0);
          for (let i = 1; i <= SEG; i++) {
            const p = ringPt(rg, (i / SEG) * Math.PI * 2);
            if ((p[2] >= 0) === front) {
              ctx.moveTo(prev[0], prev[1]);
              ctx.lineTo(p[0], p[1]);
            }
            prev = p;
          }
          ctx.stroke();
          const head = t * rg.sp;
          const dir = Math.sign(rg.sp);
          let pp = ringPt(rg, head);
          for (let j = 1; j < 46; j++) {
            const p = ringPt(rg, head - dir * j * 0.018);
            if ((p[2] >= 0) === front) {
              const f = 1 - j / 46;
              ctx.globalAlpha = f * (front ? 0.95 : 0.4) * rg.a;
              ctx.strokeStyle = "#7ef5c4";
              ctx.lineWidth = 0.6 + f * 2.4;
              ctx.beginPath();
              ctx.moveTo(pp[0], pp[1]);
              ctx.lineTo(p[0], p[1]);
              ctx.stroke();
            }
            pp = p;
          }
          const hp = ringPt(rg, head);
          if ((hp[2] >= 0) === front) glow(hp[0], hp[1], 22 * hp[3], 0.9 * rg.a);
        });
        ctx.globalCompositeOperation = "source-over";
      };

      /* platform */
      const ellipse = (R, y) => {
        ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
          const a = (i / 72) * Math.PI * 2;
          const p = proj(R * Math.cos(a), y, R * Math.sin(a));
          i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
        }
      };
      const drawPlatform = () => {
        ellipse(2.35, FLOOR);
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgba(62,180,137,0.05)";
        ctx.fill();
        ctx.globalCompositeOperation = "lighter";
        [
          [1.75, 0.3],
          [2.35, 0.22],
          [2.95, 0.1],
        ].forEach(([R, a]) => {
          ellipse(R, FLOOR);
          ctx.globalAlpha = a;
          ctx.strokeStyle = "#3eb489";
          ctx.lineWidth = 1;
          ctx.stroke();
        });
        const f = (t * 0.35) % 1;
        ellipse(1.6 + f * 1.8, FLOOR);
        ctx.globalAlpha = (1 - f) * 0.45;
        ctx.strokeStyle = "#7ef5c4";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.globalCompositeOperation = "source-over";
      };

      /* server racks */
      const drawRacks = () => {
        const order = RACKS.map((r, i) => [i, rot(r.x, 0, r.z)[2]]).sort((a, b) => a[1] - b[1]);
        for (const [i] of order) {
          const r = RACKS[i];
          const target = r.extra && st !== 2 ? 0 : r.h;
          cur[i] += (target - cur[i]) * (target > cur[i] ? 0.035 : 0.06);
          const hh = cur[i];
          if (hh < 0.02) continue;
          const x0 = r.x - r.w / 2;
          const x1 = r.x + r.w / 2;
          const z0 = r.z - r.d / 2;
          const z1 = r.z + r.d / 2;
          const y0 = FLOOR;
          const y1 = FLOOR + hh;
          const faces = [
            { n: [0, 0, 1], q: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]] },
            { n: [0, 0, -1], q: [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]] },
            { n: [1, 0, 0], q: [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]] },
            { n: [-1, 0, 0], q: [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]] },
            { n: [0, 1, 0], q: [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], top: true },
          ];
          for (const f of faces) {
            const c = f.q.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4, a[2] + p[2] / 4], [0, 0, 0]);
            const rc = rot(c[0], c[1], c[2]);
            const rn = rotN(f.n[0], f.n[1], f.n[2]);
            if (rn[0] * -rc[0] + rn[1] * -rc[1] + rn[2] * (D - rc[2]) <= 0) continue;
            const pts = f.q.map((p) => proj(p[0], p[1], p[2]));
            ctx.beginPath();
            pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
            ctx.closePath();
            ctx.globalAlpha = 1;
            if (f.top) {
              ctx.fillStyle = `rgba(30,70,54,${0.95})`;
              ctx.fill();
              ctx.strokeStyle = `rgba(126,245,196,${0.55 + 0.3 * boost})`;
            } else {
              const sh = 0.45 + 0.55 * Math.abs(rn[2]);
              ctx.fillStyle = `rgb(${Math.round(9 + 9 * sh)},${Math.round(16 + 16 * sh)},${Math.round(13 + 12 * sh)})`;
              ctx.fill();
              ctx.strokeStyle = "rgba(62,180,137,0.45)";
            }
            ctx.lineWidth = 1;
            ctx.stroke();
            if (f.top) continue;

            /* rack slots + blinking LEDs */
            const [a0, b0] = [f.q[0], f.q[1]];
            const lerp = (u, y) => [a0[0] + (b0[0] - a0[0]) * u, y, a0[2] + (b0[2] - a0[2]) * u];
            ctx.beginPath();
            let row = 0;
            const leds = [];
            for (let y = y0 + 0.07; y < y1 - 0.05; y += 0.075, row++) {
              const p = proj(...lerp(0.1, y));
              const q = proj(...lerp(0.9, y));
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
              const on = Math.sin(t * (2.2 + (row % 3)) + r.ph + row * 1.7) > (st === 2 ? -0.2 : 0.35);
              if (on) leds.push(proj(...lerp(0.2 + (row % 2) * 0.12, y + 0.022)));
            }
            ctx.globalAlpha = 0.16 + 0.1 * Math.abs(rn[2]);
            ctx.strokeStyle = "#3eb489";
            ctx.stroke();
            ctx.globalCompositeOperation = "lighter";
            for (const p of leds) glow(p[0], p[1], 7 * p[3], 0.8);
            ctx.globalCompositeOperation = "source-over";
          }

          /* deploy beams */
          if (beam > 0.02 && i % 3 === 0) {
            const top = proj(r.x, y1, r.z);
            const end = proj(r.x, 1.65, r.z);
            const lg = ctx.createLinearGradient(top[0], top[1], end[0], end[1]);
            lg.addColorStop(0, `rgba(126,245,196,${0.55 * beam})`);
            lg.addColorStop(1, "rgba(126,245,196,0)");
            ctx.globalCompositeOperation = "lighter";
            ctx.globalAlpha = 1;
            ctx.strokeStyle = lg;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(top[0], top[1]);
            ctx.lineTo(end[0], end[1]);
            ctx.stroke();
            for (let j = 0; j < 3; j++) {
              const u = (t * 0.8 + j / 3 + r.ph) % 1;
              const p = proj(r.x, y1 + u * (1.65 - y1), r.z);
              glow(p[0], p[1], 12 * p[3], beam * (1 - u));
            }
            ctx.globalCompositeOperation = "source-over";
          }
        }
      };

      /* cloud particles (projected once, drawn in two depth passes) */
      for (let i = 0; i < N; i++) {
        const c = cloud[i];
        const p = proj(c.x, c.y + Math.sin(t * 0.6 + c.x * 1.3) * 0.03, c.z);
        PX[i] = p[0];
        PY[i] = p[1];
        PZ[i] = p[2];
        PK[i] = p[3];
      }
      const drawFog = (a) => {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 1;
        for (const b of BLOBS) {
          const [fx, fy, , fk] = proj(b[0], b[1], b[2]);
          const R = b[3] * 1.15 * S * fk;
          const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, R);
          fg.addColorStop(0, `rgba(62,180,137,${a * (1 + 0.4 * boost)})`);
          fg.addColorStop(0.7, `rgba(62,180,137,${a * 0.45})`);
          fg.addColorStop(1, "rgba(62,180,137,0)");
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(fx, fy, R, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
      };
      const drawCloud = (front) => {
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < N; i++) {
          if ((PZ[i] >= -0.1) !== front) continue;
          const c = cloud[i];
          const depth = Math.min(1, Math.max(0, (PZ[i] + 2.4) / 4.8));
          const a = c.b * (0.3 + 0.6 * depth) * (0.7 + 0.3 * Math.sin(t * 1.4 + c.tw)) * (0.85 + 0.35 * boost);
          glow(PX[i], PY[i], (2.6 + c.s * 2.6) * PK[i], a);
        }
        ctx.globalCompositeOperation = "source-over";
      };

      drawRings(false);
      drawPlatform();
      drawFog(0.07);
      drawCloud(false);
      drawRacks();
      drawFog(0.035);
      drawCloud(true);

      /* drifting dust */
      ctx.globalCompositeOperation = "lighter";
      for (const d of dust) {
        const y = ((d.y + 1 + t * d.v) % 4) - 1;
        const p = proj(d.x, y, d.z);
        glow(p[0], p[1], 3.2 * d.s * p[3], 0.35);
      }
      ctx.globalCompositeOperation = "source-over";
      drawRings(true);
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let running = false;
    let visible = true;
    const t0 = performance.now();
    let lastFrame = 0;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (small && !drag.on && now - lastFrame < 32) return; // ~30 fps on phones, full rate while dragging
      lastFrame = now;
      draw((now - t0) / 1000);
    };
    const start = () => {
      if (running || still.current || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const stillFrame = () => {
      stepRef.current = { i: 2, at: 0 };
      boost = 1;
      RACKS.forEach((r, i) => (cur[i] = r.h));
      draw(6);
    };

    const onResize = () => {
      resize();
      if (still.current) stillFrame();
    };
    window.addEventListener("resize", onResize);
    // On phones the scene is a flexible band, so its box can change without a window resize
    let ro = null;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(onResize);
      ro.observe(canvas);
    }
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        setInView(e.isIntersecting);
        visible ? start() : stop();
      });
      io.observe(host);
    }

    if (still.current) stillFrame();
    else start();

    return () => {
      stop();
      io && io.disconnect();
      ro && ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onDrag);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className={`scene ${inline ? "scene--inline" : ""}`} ref={hostRef} aria-hidden="true">
      <canvas ref={canvasRef} className="scene__canvas" />
      {inline && <span className="scene__hint mono">Drag to spin</span>}

      <div className="scene__panel scene__code" style={{ "--d": 1.4 }}>
        <div className="scene__bar">
          <i />
          <i />
          <i />
          <span>deploy.ts</span>
        </div>
        <div className="scene__src">
          {CODE.map((line, i) => (
            <div
              key={i === step ? `${i}-${cycle}-on` : i}
              className={`scene__line ${i < step ? "is-done" : i === step ? "is-typing" : ""}`}
              style={{ "--n": line.length }}
            >
              <span>{line}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="scene__panel scene__stats" style={{ "--d": 1 }}>
        <div className="scene__row">
          <span>throughput</span>
          <b>
            {rps.toFixed(1)}k<small> req/s</small>
          </b>
        </div>
        <div className="scene__bars">
          {bars.map((v, i) => (
            <i key={i} style={{ height: `${Math.round(v * 100)}%` }} />
          ))}
        </div>
        <div className="scene__row scene__row--sub">
          <span>instances</span>
          <b className={step === 2 ? "is-up" : ""}>{step === 2 ? RACKS.length : BASE}</b>
        </div>
      </div>

      <div className="scene__panel scene__pipe" style={{ "--d": 1.8 }}>
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            {i > 0 && <span className="scene__arrow">↓</span>}
            <div className={`scene__step ${i === step ? "is-on" : i < step ? "is-done" : ""}`}>{s}</div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default HeroScene;
