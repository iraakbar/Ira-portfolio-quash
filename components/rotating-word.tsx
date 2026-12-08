"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 650;

// Cycles through words in place: the old word lifts out and the new one rises in with a soft
// overshoot. Screen readers get the first word only; reduced motion keeps it still.
export default function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <span className="relative block overflow-hidden">
      <span className="sr-only">{words[0]}</span>
      {/* Keeps the line height while the words are absolutely positioned. */}
      <span aria-hidden="true" className="invisible">
        {words[0]}
      </span>
      {words.map((word, i) => {
        const offset = (i - index + words.length) % words.length;
        // 0 = showing, last = just left (above), others wait below.
        const state = offset === 0 ? "in" : offset === words.length - 1 ? "out" : "wait";
        return (
          <span
            key={word}
            aria-hidden="true"
            className={`absolute left-0 top-0 whitespace-nowrap ${
              state === "in"
                ? "translate-y-0 opacity-100 transition-[transform,opacity] duration-[520ms] ease-[cubic-bezier(0.34,1.4,0.64,1)]"
                : state === "out"
                  ? "-translate-y-[55%] opacity-0 transition-[transform,opacity] duration-[320ms] ease-in"
                  : "translate-y-[70%] opacity-0"
            }`}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
