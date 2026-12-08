"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 2400;

// Cycles through words in place. All words share one grid cell so the line never reflows.
// The old word drifts up and fades out first; only then does the new one rise in, so the two
// never overlap. Screen readers get the first word; reduced motion keeps it still.
export default function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <span className="inline-grid justify-items-start">
      <span className="sr-only">{words[0]}</span>
      {words.map((word, i) => {
        const active = i === index;
        const leaving = i === (index - 1 + words.length) % words.length;
        return (
          <span
            key={word}
            aria-hidden="true"
            className={`whitespace-nowrap [grid-area:1/1] ${
              active
                ? "translate-y-0 opacity-100 transition-[opacity,transform] delay-[280ms] duration-[600ms] ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                : leaving
                  ? "-translate-y-[0.25em] opacity-0 transition-[opacity,transform] duration-[280ms] ease-in"
                  : "translate-y-[0.25em] opacity-0"
            }`}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
