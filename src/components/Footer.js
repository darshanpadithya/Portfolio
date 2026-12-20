import React from "react";
import { profile } from "../data";
import { ArrowUp } from "./ui";

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__row mono muted">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Designed &amp; built by me</span>
          <a href="#top" className="to-top">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
        <div className="footer__name" aria-hidden="true">
          Darshan.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
