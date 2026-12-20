import React from "react";
import { Spark } from "./ui";

const words = [
  "system design",
  "full-stack",
  "React",
  "Node.js",
  "architecture",
  "real-time",
  "C# / .NET",
  "automation",
  "AI",
  "SQL",
];

function Marquee() {
  // Rendered twice so the -50% loop is seamless.
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((w, i) => (
          <span className="marquee__item" key={i}>
            {w} <Spark />
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;
