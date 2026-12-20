import React, { useEffect, useRef, useState } from "react";
import { experience, profile, projects, reasons, recognition, skills } from "../data";
import { confetti, prefersReducedMotion } from "./ui";

const TOUCH = typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(hover: none)").matches;

const PROMPT = "visitor@darshan:~$";
const CHIPS = ["help", "whoami", "experience", "projects", "skills", "awards", "resume", "sudo hire darshan"];
const COMMANDS = ["help", "whoami", "experience", "education", "awards", "skills", "projects", "open", "why", "contact", "hire", "resume", "ls", "cat", "clear", "date", "sudo"];

const A = ({ href, children }) => (
  <a className="t-link" href={href} target={/^http|\.pdf$/.test(href) ? "_blank" : undefined} rel="noopener noreferrer">
    {children}
  </a>
);

function run(raw, { onOpenProject, clear }) {
  const input = raw.trim();
  const [cmd, ...args] = input.split(/\s+/);
  const arg = args.join(" ").toLowerCase();

  switch ((cmd || "").toLowerCase()) {
    case "":
      return null;
    case "help":
      return (
        <div className="t-grid">
          {[
            ["whoami", "the short version"],
            ["experience", "where I've worked"],
            ["projects", "things I've shipped"],
            ["skills", "what I work with"],
            ["awards", "recognition & publications"],
            ["education", "degree"],
            ["open <n>", "open a case study"],
            ["why", "why you should hire me"],
            ["contact", "how to reach me"],
            ["resume", "get my résumé"],
            ["ls / cat", "poke around"],
            ["clear", "clean the screen"],
          ].map(([c, d]) => (
            <React.Fragment key={c}>
              <span className="t-acc">{c}</span>
              <span className="t-dim">{d}</span>
            </React.Fragment>
          ))}
        </div>
      );
    case "whoami":
      return (
        <>
          <div>
            <span className="t-acc">{profile.name}</span> — {profile.role}, {profile.focus}
          </div>
          <div className="t-dim">
            {profile.role} @ {profile.company} · {profile.location}
          </div>
          <div>Made mortgage workflows 90% faster. Built SNAP solo: −80% manual effort.</div>
          <div className="t-dim">Status: open to opportunities ●</div>
        </>
      );
    case "experience":
    case "exp":
      return (
        <>
          <div className="t-grid">
            {experience.map((j) => (
              <React.Fragment key={j.company}>
                <span className="t-acc">{j.roles[0].when}</span>
                <span>
                  {j.roles[0].title} · {j.company}
                </span>
              </React.Fragment>
            ))}
          </div>
          <div className="t-dim">Details in the Experience section ↑</div>
        </>
      );
    case "education":
      return (
        <>
          <div>
            <span className="t-acc">B.E. Information Science & Engineering</span> · SJB Institute of Technology
          </div>
          <div className="t-dim">Bengaluru · graduated Sep 2025 · CGPA 8.96 / 10</div>
        </>
      );
    case "awards":
      return (
        <>
          <div className="t-grid">
            {recognition.map((r) => (
              <React.Fragment key={r.title}>
                <span className="t-acc">{r.big}</span>
                <span>
                  {r.title} — {r.org}
                </span>
              </React.Fragment>
            ))}
          </div>
        </>
      );
    case "skills":
      return (
        <>
          <div className="t-grid">
            {skills.map((g) => (
              <React.Fragment key={g.label}>
                <span className="t-acc">{g.label}</span>
                <span>{g.items.join(" · ")}</span>
              </React.Fragment>
            ))}
          </div>
        </>
      );
    case "projects":
    case "ls":
      if (cmd === "ls" && arg) return <div className="t-dim">ls: just type `ls` — it's a small house.</div>;
      if (cmd === "ls")
        return (
          <div className="t-row">
            <span className="t-acc">projects/</span>
            <span>about.txt</span>
            <span>why-me.md</span>
            <span>contact.vcf</span>
            <span className="t-acc">resume.pdf</span>
          </div>
        );
      return (
        <>
          <div className="t-grid">
            {projects.map((p, i) => (
              <React.Fragment key={p.id}>
                <span>
                  <span className="t-acc">[{i + 1}]</span> {p.title}
                </span>
                <span className="t-dim">{p.kind}</span>
              </React.Fragment>
            ))}
          </div>
          <div className="t-dim">Type `open 1` to read a case study.</div>
        </>
      );
    case "open": {
      const n = parseInt(arg, 10);
      if (!n || n < 1 || n > projects.length) return <div className="t-err">usage: open 1–{projects.length}</div>;
      setTimeout(() => onOpenProject(n - 1), 350);
      return <div>Opening <span className="t-acc">{projects[n - 1].title}</span>…</div>;
    }
    case "cat":
      if (arg === "about.txt") return run("whoami", { onOpenProject, clear });
      if (arg === "why-me.md") return run("why", { onOpenProject, clear });
      if (arg === "contact.vcf") return run("contact", { onOpenProject, clear });
      return <div className="t-err">cat: {arg || "?"}: try about.txt, why-me.md or contact.vcf</div>;
    case "why":
      return (
        <>
          {reasons.map((r, i) => (
            <div key={r.title}>
              <span className="t-acc">{i + 1}.</span> {r.title}
            </div>
          ))}
          <div className="t-dim">Full answers with proof are right above ↑</div>
        </>
      );
    case "contact":
      return (
        <>
          <div>email    <A href={`mailto:${profile.email}`}>{profile.email}</A></div>
          <div>github   <A href={profile.github}>github.com/darshanpadithya</A></div>
          <div>linkedin <A href={profile.linkedin}>linkedin.com/in/darshanpadithya</A></div>
        </>
      );
    case "resume":
    case "cv":
      return (
        <div>
          📄 <A href={profile.resume}>Darshan_P_Adithya_Resume.pdf</A> <span className="t-dim">— opens in a new tab</span>
        </div>
      );
    case "hire":
      return <div>Permission denied. Try <span className="t-acc">sudo hire darshan</span> 😉</div>;
    case "sudo":
      if (arg.startsWith("hire")) {
        if (!prefersReducedMotion()) confetti();
        return (
          <>
            <div className="t-acc">[sudo] access granted ✓</div>
            <div>Excellent decision. Let's make it official → <A href={`mailto:${profile.email}?subject=Let's%20talk`}>{profile.email}</A></div>
          </>
        );
      }
      return <div className="t-err">nice try. `sudo hire darshan` is the only sudo here.</div>;
    case "date":
      return <div>{new Date().toString()}</div>;
    case "clear":
      clear();
      return null;
    default:
      return <div className="t-err">command not found: {cmd}. Type `help`.</div>;
  }
}

function Terminal({ onOpenProject }) {
  const [lines, setLines] = useState([]);
  const [value, setValue] = useState("");
  const [typing, setTyping] = useState(false);
  const history = useRef([]);
  const hIndex = useRef(-1);
  const body = useRef(null);
  const input = useRef(null);
  const root = useRef(null);
  const booted = useRef(false);

  const exec = (raw) => {
    let cleared = false;
    const out = run(raw, { onOpenProject, clear: () => (cleared = true) });
    if (raw.trim()) history.current.unshift(raw);
    hIndex.current = -1;
    if (cleared) setLines([]);
    else setLines((l) => [...l, { cmd: raw, out }]);
  };

  /* Keep the newest output in view — scroll the terminal, never the page */
  useEffect(() => {
    if (body.current) body.current.scrollTop = body.current.scrollHeight;
  }, [lines, value]);

  /* First time it scrolls into view: type `whoami` by itself */
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const timers = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || booted.current) return;
        booted.current = true;
        io.disconnect();
        const word = "whoami";
        setTyping(true);
        [...word].forEach((_, i) =>
          timers.push(setTimeout(() => setValue(word.slice(0, i + 1)), 400 + i * 90))
        );
        timers.push(
          setTimeout(() => {
            exec(word);
            setValue("");
            setTyping(false);
          }, 400 + word.length * 90 + 300)
        );
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKey = (e) => {
    if (e.key === "Enter") {
      exec(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (hIndex.current < history.current.length - 1) {
        hIndex.current += 1;
        setValue(history.current[hIndex.current]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIndex.current = Math.max(-1, hIndex.current - 1);
      setValue(hIndex.current === -1 ? "" : history.current[hIndex.current]);
    } else if (e.key === "Tab") {
      const match = COMMANDS.find((c) => value && c.startsWith(value.toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match + " ");
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div className="term" ref={root} data-reveal>
      <div className="term__bar">
        <i />
        <i />
        <i />
        <span className="mono">darshan — zsh — 80×24</span>
      </div>
      <div
        className="term__body"
        ref={body}
        onClick={() => input.current && input.current.focus({ preventScroll: true })}
      >
        <div className="t-dim">
          {TOUCH
            ? "Welcome! Tap a command below, or type your own (try `help`)."
            : "Welcome! Type `help` to see what I can do. ↑↓ history · Tab completes."}
        </div>
        {lines.map((l, i) => (
          <div className="t-block" key={i}>
            <div>
              <span className="t-prompt">{PROMPT}</span> {l.cmd}
            </div>
            {l.out && <div className="t-out">{l.out}</div>}
          </div>
        ))}
        <label className="t-input">
          <span className="t-prompt">{PROMPT}</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => !typing && setValue(e.target.value)}
            onKeyDown={onKey}
            spellCheck="false"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            enterKeyHint="go"
            aria-label="Terminal input"
          />
        </label>
      </div>
      <div className="term__chips">
        {CHIPS.map((c) => (
          <button key={c} className="tag" onClick={() => exec(c)} disabled={typing}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Terminal;
