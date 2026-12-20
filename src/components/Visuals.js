import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./ui";

/*
  Animated SVG illustrations for work that has no public screenshots
  (enterprise / internal code). Pure SVG + SMIL — no libraries.
  Animations pause when off-screen and for reduced-motion users.
*/

const C = {
  panel: "#151916",
  deep: "#0d100e",
  line: "rgba(237,239,234,0.10)",
  line2: "rgba(237,239,234,0.22)",
  text: "#edefea",
  muted: "#8d938c",
};

function Frame({ children, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg || !svg.pauseAnimations) return;
    if (prefersReducedMotion()) {
      svg.pauseAnimations();
      return;
    }
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) =>
      e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()
    );
    io.observe(svg);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} className="viz" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

const Window = ({ title, a }) => (
  <>
    <rect x="20" y="20" width="600" height="360" rx="16" fill={C.panel} stroke={C.line} />
    <circle cx="44" cy="44" r="5" fill="#ff5f57" />
    <circle cx="62" cy="44" r="5" fill="#febc2e" />
    <circle cx="80" cy="44" r="5" fill="#28c840" />
    <text x="320" y="48" textAnchor="middle" className="vz-mono" fill={C.muted}>
      {title}
    </text>
    <circle cx="590" cy="44" r="4" fill={a}>
      <animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite" />
    </circle>
    <line x1="20" y1="68" x2="620" y2="68" stroke={C.line} />
  </>
);

/* ── SNAP: loans flowing through Docs → Fields → Encompass ── */
function Snap({ a }) {
  const rows = [0, 1, 2, 3, 4];
  return (
    <Frame label="SNAP automation pipeline illustration">
      <Window title="SNAP · loan operations" a={a} />
      <text x="40" y="94" className="vz-mono vz-xs" fill={C.muted}>LOAN</text>
      <text x="150" y="94" className="vz-mono vz-xs" fill={C.muted}>DOCS → FIELDS → ENCOMPASS</text>
      {rows.map((i) => {
        const y = 106 + i * 50;
        const begin = `${i * 0.7}s`;
        return (
          <g key={i}>
            <rect x="36" y={y} width="384" height="38" rx="9" fill={C.deep} stroke={C.line} />
            <text x="52" y={y + 24} className="vz-mono" fill={C.text}>{`LN-1048${i + 2}`}</text>
            <rect x="150" y={y + 16} width="180" height="6" rx="3" fill={C.line} />
            <rect x="150" y={y + 16} width="0" height="6" rx="3" fill={a}>
              <animate attributeName="width" values="0;180;180;0" keyTimes="0;0.45;0.92;1" dur="5s" begin={begin} repeatCount="indefinite" />
            </rect>
            {[0, 1, 2].map((s) => (
              <circle key={s} cx={150 + s * 90} cy={y + 19} r="4.5" fill={C.panel} stroke={C.line2}>
                <animate attributeName="fill" values={`${C.panel};${C.panel};${a};${a};${C.panel}`} keyTimes={`0;${0.02 + s * 0.2};${0.03 + s * 0.2};0.92;1`} dur="5s" begin={begin} repeatCount="indefinite" />
              </circle>
            ))}
            <g opacity="0">
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.44;0.47;0.9;1" dur="5s" begin={begin} repeatCount="indefinite" />
              <rect x="348" y={y + 9} width="60" height="20" rx="10" fill={a} opacity="0.16" />
              <text x="378" y={y + 23} textAnchor="middle" className="vz-mono vz-xs" fill={a}>synced</text>
            </g>
          </g>
        );
      })}
      {/* metrics */}
      <rect x="436" y="86" width="168" height="134" rx="12" fill={C.deep} stroke={C.line} />
      <text x="452" y="112" className="vz-mono vz-xs" fill={C.muted}>MANUAL EFFORT</text>
      <text x="452" y="170" className="vz-big" fill={a}>−80%</text>
      <text x="452" y="200" className="vz-sm" fill={C.muted}>15+ hrs / user / week</text>
      <rect x="436" y="232" width="168" height="124" rx="12" fill={C.deep} stroke={C.line} />
      <text x="452" y="258" className="vz-mono vz-xs" fill={C.muted}>PROCESSING TIME</text>
      <text x="452" y="286" className="vz-sm" fill={C.muted}>before</text>
      <rect x="500" y="277" width="88" height="10" rx="5" fill={C.line2} />
      <text x="452" y="314" className="vz-sm" fill={C.muted}>after</text>
      <rect x="500" y="305" width="0" height="10" rx="5" fill={a}>
        <animate attributeName="width" values="0;53;53" keyTimes="0;0.3;1" dur="5s" repeatCount="indefinite" />
      </rect>
      <text x="452" y="342" className="vz-mono vz-xs" fill={a}>−40% FASTER</text>
    </Frame>
  );
}

/* ── M-Suite: request flow through the service architecture ── */
function MSuite({ a }) {
  const node = (x, y, w, h, t1, t2, accent) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={C.deep} stroke={accent ? a : C.line2} />
      <text x={x + w / 2} y={y + h / 2 - (t2 ? 3 : -4)} textAnchor="middle" className="vz-md" fill={C.text}>{t1}</text>
      {t2 && <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" className="vz-mono vz-xs" fill={C.muted}>{t2}</text>}
    </g>
  );
  const paths = [
    "M140 200 L200 200",
    "M310 200 L360 200",
    "M480 200 C510 200 505 112 530 112",
    "M480 200 L530 200",
    "M480 200 C510 200 505 288 530 288",
  ];
  return (
    <Frame label="M-Suite backend architecture illustration">
      <rect x="20" y="20" width="600" height="360" rx="16" fill={C.panel} stroke={C.line} />
      <text x="40" y="52" className="vz-mono vz-xs" fill={C.muted}>M-SUITE · LOAN ORIGINATION · ARCHITECTURE</text>
      {/* docker boundary */}
      <rect x="186" y="118" width="310" height="164" rx="16" fill="none" stroke={C.line2} strokeDasharray="5 6" />
      <text x="200" y="138" className="vz-mono vz-xs" fill={C.muted}>docker</text>
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={C.line2} strokeWidth="1.5" strokeDasharray="4 5">
          <animate attributeName="stroke-dashoffset" values="18;0" dur="0.9s" repeatCount="indefinite" />
        </path>
      ))}
      {node(36, 170, 104, 60, "Loan UI", "client")}
      {node(200, 164, 110, 72, "API", "ASP.NET Core", true)}
      {node(360, 156, 120, 88, ".NET 8", "services", true)}
      {/* worker bars inside services */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={384 + i * 26} y="226" width="18" height="6" rx="3" fill={a}>
          <animate attributeName="opacity" values="0.25;1;0.25" dur="1.2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </rect>
      ))}
      {node(530, 84, 76, 56, "Redis", "cache")}
      {node(530, 172, 76, 56, "SQL", "Server")}
      {node(530, 260, 76, 56, "Azure", "AI")}
      {/* packets */}
      {paths.map((d, i) => (
        <circle key={`p${i}`} r="4" fill={a}>
          <animateMotion path={d} dur={i < 2 ? "1.4s" : "1.8s"} begin={`${i * 0.25}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <rect x="36" y="318" width="250" height="40" rx="10" fill={C.deep} stroke={C.line} />
      <circle cx="56" cy="338" r="4" fill={a}>
        <animate attributeName="opacity" values="1;0.3;1" dur="1.4s" repeatCount="indefinite" />
      </circle>
      <text x="70" y="342" className="vz-mono vz-xs" fill={C.text}>high-throughput · production</text>
    </Frame>
  );
}

/* ── QuickHop: live map, rider + driver matched over WebSocket ── */
function QuickHop({ a }) {
  const route = "M70 320 C150 320 160 230 250 230 S360 140 430 140 S540 90 580 90";
  const driver = "M600 320 C520 320 470 260 430 230 S330 230 250 230";
  return (
    <Frame label="QuickHop real-time ride matching illustration">
      <rect x="20" y="20" width="600" height="360" rx="16" fill={C.deep} stroke={C.line} />
      {/* streets */}
      {[80, 150, 220, 290].map((y) => (
        <line key={y} x1="20" y1={y} x2="620" y2={y + 20} stroke={C.line} strokeWidth="8" />
      ))}
      {[120, 250, 380, 510].map((x) => (
        <line key={x} x1={x} y1="20" x2={x - 30} y2="380" stroke={C.line} strokeWidth="8" />
      ))}
      <path d={route} fill="none" stroke={a} strokeWidth="3" strokeDasharray="6 7" opacity="0.8">
        <animate attributeName="stroke-dashoffset" values="26;0" dur="0.8s" repeatCount="indefinite" />
      </path>
      {/* pickup pulse */}
      <circle cx="250" cy="230" r="10" fill="none" stroke={a} strokeWidth="2">
        <animate attributeName="r" values="8;34" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;0" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="250" cy="230" r="7" fill={a} />
      {/* driver */}
      <g>
        <circle r="9" fill={C.text} />
        <circle r="4" fill={C.deep} />
        <animateMotion path={driver} dur="4s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.7;1" calcMode="linear" />
      </g>
      {/* rider destination */}
      <rect x="572" y="78" width="16" height="16" rx="4" fill={a} />
      {/* websocket server */}
      <rect x="40" y="40" width="210" height="64" rx="12" fill={C.panel} stroke={C.line2} />
      <text x="58" y="66" className="vz-mono vz-xs" fill={C.muted}>WEBSOCKET · LIVE</text>
      <text x="58" y="90" className="vz-md" fill={C.text}>Match found · 2 min</text>
      <circle cx="228" cy="62" r="5" fill={a}>
        <animate attributeName="opacity" values="1;0.2;1" dur="0.9s" repeatCount="indefinite" />
      </circle>
      {/* metrics */}
      <g>
        <rect x="380" y="292" width="104" height="64" rx="12" fill={C.panel} stroke={C.line2} />
        <text x="396" y="324" className="vz-lg" fill={a}>−35%</text>
        <text x="396" y="344" className="vz-mono vz-xs" fill={C.muted}>WAIT TIME</text>
        <rect x="494" y="292" width="110" height="64" rx="12" fill={C.panel} stroke={C.line2} />
        <text x="510" y="324" className="vz-lg" fill={a}>+40%</text>
        <text x="510" y="344" className="vz-mono vz-xs" fill={C.muted}>ACCEPTANCE</text>
      </g>
      <rect x="40" y="330" width="96" height="26" rx="13" fill={a} opacity="0.16" />
      <text x="88" y="347" textAnchor="middle" className="vz-mono vz-xs" fill={a}>IEEE 2025</text>
    </Frame>
  );
}

/* ── Offline GenAI: classified docs → local model → summary ── */
function GenAI({ a }) {
  return (
    <Frame label="Offline generative AI summariser illustration">
      <rect x="20" y="20" width="600" height="360" rx="16" fill={C.panel} stroke={C.line} />
      {/* offline badge */}
      <rect x="470" y="36" width="134" height="30" rx="15" fill={C.deep} stroke={C.line2} />
      <path d="M488 56 a14 14 0 0 1 20 0 M492 52 a20 20 0 0 1 12 0" fill="none" stroke={C.muted} strokeWidth="1.6" />
      <line x1="486" y1="44" x2="510" y2="60" stroke="#ff7a6b" strokeWidth="1.8" />
      <text x="520" y="56" className="vz-mono vz-xs" fill={C.text}>OFFLINE</text>
      {/* doc stack */}
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${56 + i * 10} ${100 - i * 10})`}>
          <rect width="150" height="200" rx="10" fill={C.deep} stroke={C.line2} />
          {i === 0 &&
            [0, 1, 2, 3, 4, 5, 6, 7].map((l) => (
              <rect key={l} x="18" y={44 + l * 18} width={l % 3 === 2 ? 70 : 114} height="6" rx="3" fill={C.line2} />
            ))}
          {i === 0 && (
            <g transform="rotate(-12 75 20)">
              <rect x="24" y="8" width="102" height="24" rx="4" fill="none" stroke="#ff7a6b" strokeWidth="1.6" />
              <text x="75" y="25" textAnchor="middle" className="vz-mono vz-xs" fill="#ff7a6b">CLASSIFIED</text>
            </g>
          )}
        </g>
      ))}
      {/* flow into model */}
      {[0, 1, 2].map((i) => (
        <circle key={i} r="3.5" fill={a}>
          <animateMotion path="M216 200 L300 200" dur="1.2s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <rect x="300" y="160" width="90" height="80" rx="16" fill={C.deep} stroke={a} />
      <path d="M345 182 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5z" fill={a}>
        <animateTransform attributeName="transform" type="rotate" from="0 345 200" to="360 345 200" dur="6s" repeatCount="indefinite" />
      </path>
      <text x="345" y="260" textAnchor="middle" className="vz-mono vz-xs" fill={C.muted}>LOCAL MODEL</text>
      {[0, 1, 2].map((i) => (
        <circle key={`o${i}`} r="3.5" fill={a}>
          <animateMotion path="M390 200 L430 200" dur="1.2s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* summary */}
      <rect x="430" y="110" width="176" height="180" rx="12" fill={C.deep} stroke={C.line2} />
      <text x="446" y="138" className="vz-mono vz-xs" fill={a}>SUMMARY</text>
      {[0, 1, 2, 3, 4].map((l) => (
        <rect key={l} x="446" y={156 + l * 22} width="0" height="7" rx="3.5" fill={C.text} opacity="0.7">
          <animate attributeName="width" values={`0;0;${l === 4 ? 80 : 144};${l === 4 ? 80 : 144};0`} keyTimes={`0;${0.1 + l * 0.12};${0.2 + l * 0.12};0.92;1`} dur="5s" repeatCount="indefinite" />
        </rect>
      ))}
      <text x="40" y="356" className="vz-mono vz-xs" fill={C.muted}>NO NETWORK · NO DATA LEAVES THE MACHINE</text>
    </Frame>
  );
}

/* ── Face-ID: scan, landmarks, verified ── */
function Face({ a }) {
  const pts = [[290, 170], [350, 170], [320, 205], [300, 232], [340, 232], [270, 150], [370, 150]];
  return (
    <Frame label="Face recognition attendance illustration">
      <rect x="20" y="20" width="600" height="360" rx="16" fill={C.deep} stroke={C.line} />
      {/* head + shoulders */}
      <ellipse cx="320" cy="190" rx="70" ry="88" fill={C.panel} stroke={C.line2} />
      <path d="M190 380 C200 300 250 282 320 282 S440 300 450 380" fill={C.panel} stroke={C.line2} />
      {/* brackets */}
      {[[220, 80, 1, 1], [420, 80, -1, 1], [220, 300, 1, -1], [420, 300, -1, -1]].map(([x, y, sx, sy], i) => (
        <path key={i} d={`M${x} ${y + 26 * sy} L${x} ${y} L${x + 26 * sx} ${y}`} fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" />
      ))}
      {/* mesh */}
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={a} strokeOpacity="0.35" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill={a}>
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.6s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* scan line */}
      <rect x="222" y="80" width="196" height="2" fill={a}>
        <animate attributeName="y" values="84;296;84" dur="2.6s" repeatCount="indefinite" />
      </rect>
      {/* result */}
      <rect x="452" y="140" width="152" height="112" rx="12" fill={C.panel} stroke={C.line2} />
      <text x="468" y="166" className="vz-mono vz-xs" fill={C.muted}>VERIFIED</text>
      <text x="468" y="208" className="vz-big" fill={a}>98%</text>
      <text x="468" y="236" className="vz-mono vz-xs" fill={C.text}>{"< 2 s · present ✓"}</text>
      <rect x="36" y="40" width="150" height="28" rx="14" fill={C.panel} stroke={C.line2} />
      <circle cx="54" cy="54" r="5" fill="#ff5f57">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" />
      </circle>
      <text x="68" y="58" className="vz-mono vz-xs" fill={C.text}>LIVE · CAM 01</text>
    </Frame>
  );
}


/* ── Nimble: keyword → expert prompt → fan-out to multiple AIs ── */
function Nimble({ a }) {
  const ais = [
    ["Gemini", 92, 0],
    ["GPT", 182, 1],
    ["+ more", 272, 2],
  ];
  return (
    <Frame label="Nimble multi-AI prompt app illustration">
      <rect x="20" y="20" width="600" height="360" rx="16" fill={C.deep} stroke={C.line} />
      {/* phone */}
      <rect x="44" y="34" width="176" height="332" rx="26" fill={C.panel} stroke={C.line2} />
      <rect x="102" y="44" width="60" height="8" rx="4" fill={C.deep} />
      <circle cx="70" cy="80" r="11" fill={a} />
      <text x="70" y="84" textAnchor="middle" className="vz-mono vz-xs" fill={C.deep}>N</text>
      <text x="88" y="84" className="vz-md" fill={C.text}>Nimble</text>
      {["Overview", "Pros and Cons", "In-Depth Analysis", "Study Guide"].map((t, i) => {
        const hot = i === 2;
        const y = 104 + i * 30;
        return (
          <g key={t}>
            <rect x="58" y={y} width={hot ? 146 : 116} height="22" rx="11" fill={hot ? a : "none"} fillOpacity={hot ? 0.18 : 0} stroke={hot ? a : C.line2}>
              {hot && <animate attributeName="fill-opacity" values="0.18;0.45;0.18" dur="1.6s" repeatCount="indefinite" />}
            </rect>
            <text x="70" y={y + 15} className="vz-mono vz-xs" fill={hot ? a : C.muted}>{t}</text>
          </g>
        );
      })}
      <rect x="58" y="232" width="146" height="54" rx="12" fill={C.deep} stroke={C.line} />
      <text x="70" y="250" className="vz-mono vz-xs" fill={a}>EXPERT PROMPT · 7 PARTS</text>
      {[0, 1].map((l) => (
        <rect key={l} x="70" y={260 + l * 12} width={l ? 80 : 120} height="5" rx="2.5" fill={C.line2} />
      ))}
      <rect x="58" y="298" width="146" height="30" rx="15" fill={a} />
      <text x="131" y="317" textAnchor="middle" className="vz-mono vz-xs" fill={C.deep}>ASK ALL MODELS</text>
      {/* fan-out */}
      {ais.map(([, y], i) => (
        <g key={`l${i}`}>
          <path d={`M204 313 C260 313 250 ${y + 34} 300 ${y + 34}`} fill="none" stroke={C.line2} strokeWidth="1.5" strokeDasharray="4 5">
            <animate attributeName="stroke-dashoffset" values="18;0" dur="0.9s" repeatCount="indefinite" />
          </path>
          <circle r="4" fill={a}>
            <animateMotion path={`M204 313 C260 313 250 ${y + 34} 300 ${y + 34}`} dur="1.6s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      {/* model answer cards */}
      {ais.map(([name, y, i]) => (
        <g key={name}>
          <rect x="300" y={y} width="300" height="68" rx="12" fill={C.panel} stroke={i === 0 ? a : C.line2} />
          <path d={`M322 ${y + 18} l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z`} fill={i === 0 ? a : C.text} opacity={i === 2 ? 0.4 : 1} />
          <text x="340" y={y + 30} className="vz-md" fill={C.text}>{name}</text>
          {[0, 1].map((l) => (
            <rect key={l} x="316" y={y + 42 + l * 12} width="0" height="6" rx="3" fill={C.text} opacity="0.55">
              <animate attributeName="width" values={`0;0;${l ? 150 : 250};${l ? 150 : 250};0`} keyTimes={`0;${0.15 + i * 0.12};${0.35 + i * 0.12};0.94;1`} dur="5s" repeatCount="indefinite" />
            </rect>
          ))}
        </g>
      ))}
      <text x="300" y="58" className="vz-mono vz-xs" fill={C.muted}>ONE QUESTION · EVERY AI · SIDE BY SIDE</text>
    </Frame>
  );
}

/* ── Built Mate: material categories → cart → live order ── */
function BuildMate({ a }) {
  const cats = ["Wood", "Fence", "Siding", "Ladder", "Bricks", "Cement", "Roofing", "Hardware", "Glass"];
  return (
    <Frame label="Built Mate construction materials app illustration">
      <rect x="20" y="20" width="600" height="360" rx="16" fill={C.deep} stroke={C.line} />
      {/* phone */}
      <rect x="64" y="30" width="196" height="340" rx="26" fill={C.panel} stroke={C.line2} />
      <rect x="132" y="40" width="60" height="8" rx="4" fill={C.deep} />
      <text x="84" y="80" className="vz-md" fill={C.text}>MATERIALS</text>
      {cats.map((c, i) => {
        const x = 82 + (i % 3) * 56;
        const y = 94 + Math.floor(i / 3) * 62;
        const hot = i === 5;
        return (
          <g key={c}>
            <rect x={x} y={y} width="48" height="48" rx="12" fill={a} fillOpacity={hot ? 0.5 : 0.12 + (i % 3) * 0.05} stroke={hot ? a : "none"}>
              {hot && <animate attributeName="fill-opacity" values="0.2;0.6;0.2" dur="1.6s" repeatCount="indefinite" />}
            </rect>
            <text x={x + 24} y={y + 58} textAnchor="middle" className="vz-mono" style={{ fontSize: 8 }} fill={C.muted}>{c.toUpperCase()}</text>
          </g>
        );
      })}
      {/* tab bar */}
      <rect x="80" y="314" width="164" height="38" rx="14" fill={C.deep} stroke={C.line} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={112 + i * 50} cy="333" r="7" fill={i === 1 ? a : C.line2} />
      ))}
      {/* item flying to cart */}
      <rect width="22" height="22" rx="6" fill={a}>
        <animateMotion path="M210 210 C300 150 380 150 440 110" dur="3s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.15;0.5;1" calcMode="linear" />
        <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.15;0.48;0.52;1" dur="3s" repeatCount="indefinite" />
      </rect>
      {/* cart */}
      <rect x="320" y="60" width="284" height="130" rx="14" fill={C.panel} stroke={C.line2} />
      <text x="338" y="88" className="vz-mono vz-xs" fill={a}>CART</text>
      {["Cement · 20 bags", "Bricks · 500 pcs", "Roofing · 12 sheets"].map((t, i) => (
        <g key={t}>
          <text x="338" y={114 + i * 24} className="vz-sm" fill={C.text}>{t}</text>
          <rect x="540" y={105 + i * 24} width="44" height="12" rx="6" fill={C.line2} />
        </g>
      ))}
      {/* firebase order */}
      <rect x="320" y="206" width="284" height="150" rx="14" fill={C.panel} stroke={C.line2} />
      <text x="338" y="234" className="vz-mono vz-xs" fill={C.muted}>ORDER · FIREBASE REALTIME DB</text>
      {["Placed", "Confirmed", "Out for delivery"].map((t, i) => (
        <g key={t}>
          <circle cx="346" cy={262 + i * 30} r="7" fill={C.deep} stroke={C.line2}>
            <animate attributeName="fill" values={`${C.deep};${C.deep};${a};${a};${C.deep}`} keyTimes={`0;${0.2 + i * 0.2};${0.22 + i * 0.2};0.94;1`} dur="5s" repeatCount="indefinite" />
          </circle>
          <text x="364" y={267 + i * 30} className="vz-sm" fill={C.text}>{t}</text>
        </g>
      ))}
      <line x1="346" y1="269" x2="346" y2="315" stroke={C.line2} />
    </Frame>
  );
}

/* ── OptiCapture: 24 h of CCTV → motion clips → one daily reel ── */
function OptiCapture({ a }) {
  const blips = [60, 140, 190, 330, 420, 480];
  return (
    <Frame label="OptiCapture smart CCTV illustration">
      <rect x="20" y="20" width="600" height="360" rx="16" fill={C.deep} stroke={C.line} />
      {/* camera feed */}
      <rect x="40" y="40" width="300" height="190" rx="12" fill={C.panel} stroke={C.line2} />
      <rect x="40" y="170" width="300" height="60" fill={C.deep} opacity="0.5" />
      <line x1="40" y1="170" x2="340" y2="170" stroke={C.line2} />
      {/* doorway */}
      <rect x="230" y="78" width="60" height="92" rx="4" fill="none" stroke={C.line2} />
      {/* moving figure */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="-40 0;160 0;160 0" keyTimes="0;0.6;1" dur="4s" repeatCount="indefinite" />
        <circle cx="90" cy="112" r="11" fill={C.text} opacity="0.85" />
        <rect x="78" y="126" width="24" height="44" rx="10" fill={C.text} opacity="0.85" />
        <rect x="66" y="96" width="48" height="80" rx="6" fill="none" stroke={a} strokeWidth="2" strokeDasharray="5 4" />
        <text x="66" y="90" className="vz-mono vz-xs" fill={a}>MOTION</text>
      </g>
      <rect x="54" y="52" width="66" height="22" rx="11" fill={C.deep} />
      <circle cx="68" cy="63" r="5" fill="#ff5f57">
        <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite" />
      </circle>
      <text x="80" y="67" className="vz-mono vz-xs" fill={C.text}>REC</text>
      <text x="40" y="254" className="vz-mono vz-xs" fill={C.muted}>CAM 01 · RECORDS ONLY ON MOTION</text>
      {/* 24h timeline */}
      <text x="40" y="292" className="vz-mono vz-xs" fill={C.muted}>00:00</text>
      <text x="560" y="292" className="vz-mono vz-xs" fill={C.muted}>23:59</text>
      <rect x="40" y="300" width="560" height="18" rx="9" fill={C.panel} stroke={C.line} />
      {blips.map((x, i) => (
        <rect key={i} x={46 + x} y="303" width={14 + (i % 3) * 8} height="12" rx="6" fill={a}>
          <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
        </rect>
      ))}
      {/* sweep */}
      <rect x="40" y="296" width="2" height="26" fill={C.text}>
        <animate attributeName="x" values="40;598" dur="4s" repeatCount="indefinite" />
      </rect>
      {/* daily reel */}
      <rect x="364" y="40" width="236" height="190" rx="12" fill={C.panel} stroke={a} />
      <text x="382" y="66" className="vz-mono vz-xs" fill={a}>TODAY'S REEL · AUTO-COMBINED</text>
      {blips.map((_, i) => (
        <rect key={i} x={382 + (i % 3) * 70} y={82 + Math.floor(i / 3) * 52} width="62" height="42" rx="6" fill={a} fillOpacity={0.1 + (i % 3) * 0.06} stroke={C.line2} />
      ))}
      <text x="382" y="210" className="vz-sm" fill={C.text}>6 clips · review in minutes</text>
      <text x="40" y="352" className="vz-mono vz-xs" fill={C.muted}>24 H OF FOOTAGE → ONLY THE MOMENTS THAT MATTER</text>
    </Frame>
  );
}

const MAP = { snap: Snap, msuite: MSuite, quickhop: QuickHop, genai: GenAI, face: Face, nimble: Nimble, buildmate: BuildMate, opticapture: OptiCapture };

export default function Visual({ name, accent }) {
  const V = MAP[name];
  return V ? <V a={accent || "#3eb489"} /> : null;
}
