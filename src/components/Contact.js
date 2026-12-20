import React, { useState } from "react";
import emailjs from "emailjs-com";
import { profile } from "../data";
import { ArrowUpRight, Eyebrow, Magnetic } from "./ui";

function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | ok | err

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .send("service_pp3eiet", "template_351kri8", { email, message }, "EYvWo1aS0EI4NTbsi")
      .then(() => {
        setStatus("ok");
        setEmail("");
        setMessage("");
      })
      .catch((err) => {
        console.error("Failed to send email:", err);
        setStatus("err");
      });
  };

  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "GitHub", value: "@darshanpadithya", href: profile.github },
    { label: "LinkedIn", value: "in/darshanpadithya", href: profile.linkedin },
    { label: "Résumé", value: "Download PDF", href: profile.resume },
  ];

  return (
    <section className="section contact" id="contact">
      <div className="hero__glow" style={{ top: "auto", bottom: "-40vmax", left: "-20vmax", right: "auto" }} aria-hidden="true" />
      <div className="wrap" style={{ position: "relative" }}>
        <Eyebrow n="08">contact</Eyebrow>
        <h2 className="contact__big" data-reveal>
          Let's build
          <br />
          <span className="serif">something.</span>
        </h2>

        <div className="contact__grid">
          <div data-reveal>
            <p className="muted" style={{ fontSize: 18, maxWidth: 420, marginTop: 0, marginBottom: 32 }}>
              Hiring for backend, platform or full-stack roles? Or have a
              problem worth solving? Drop a message — I'll get back to you.
            </p>
            <div className="contact__links">
              {links.map((l) => (
                <a
                  key={l.label}
                  className="contact__link"
                  href={l.href}
                  target={l.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  <span>
                    <small>{l.label}</small>
                    {l.value}
                  </span>
                  <ArrowUpRight size={22} />
                </a>
              ))}
            </div>
          </div>

          <form className="form" onSubmit={sendEmail} data-reveal style={{ "--d": "0.1s" }}>
            <div className="field">
              <input
                id="email"
                type="email"
                placeholder=" "
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              <label htmlFor="email">Your email</label>
            </div>
            <div className="field">
              <textarea
                id="message"
                rows="5"
                placeholder=" "
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <label htmlFor="message">Tell me about it</label>
            </div>
            <div className="form__foot">
              <p className={`form__msg ${status === "ok" ? "ok" : status === "err" ? "err" : "muted"}`} role="status">
                {status === "ok" && "Sent — thanks! I'll reply soon."}
                {status === "err" && "Couldn't send. Try again or email me directly."}
                {(status === "idle" || status === "sending") && "Usually replies within a day or two."}
              </p>
              <Magnetic>
                <button type="submit" className="btn btn--solid" disabled={status === "sending"} data-cursor="Send">
                  {status === "sending" ? "Sending…" : "Send message"} <ArrowUpRight />
                </button>
              </Magnetic>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
