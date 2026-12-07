"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { hats } from "@/content/home";

// The notebook is drawn at its Figma size (970 × 597, from x 160 in the 1280px frame)
// and scaled down to fit narrower screens.
const BOX_W = 970;
const BOX_H = 597;
const RINGS = 8;

function RedWords({ line }: { line: string }) {
  return (
    <>
      {line.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith("*") ? (
          <span key={i} className="text-red">
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Sheet({
  image,
  title,
  className,
  style,
}: {
  image: string | null;
  title: string;
  className: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`absolute h-[378px] w-[307px] overflow-hidden bg-paper shadow-[0_1px_3px_rgba(0,0,0,0.1)] ${className}`}
      style={style}
    >
      {image && <Image src={image} alt={title} fill sizes="307px" className="object-cover" />}
    </div>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg aria-hidden="true" width="26" height="18" viewBox="0 0 26 18" fill="none">
      <path
        d={dir === "left" ? "M25 9H2M9 1.5 1.5 9 9 16.5" : "M1 9h23M17 1.5 24.5 9 17 16.5"}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export default function Hats() {
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [spread, setSpread] = useState(0);
  const [turning, setTurning] = useState(false);
  const count = hats.spreads.length;

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / BOX_W));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const flip = (delta: number) => {
    setTurning(true);
    window.setTimeout(() => {
      setSpread((s) => (s + delta + count) % count);
      setTurning(false);
    }, 180);
  };

  const [left, right] = hats.spreads[spread];

  return (
    <section aria-labelledby="hats-heading" className="relative mx-auto max-w-[1280px] px-4 pt-20 lg:h-[960px] lg:p-0">
      <p className="text-center text-[22px] leading-[30px] tracking-[-0.04em] text-zinc-900 tab:text-[28px] tab:leading-[38px] lg:absolute lg:inset-x-0 lg:top-[51.2px]">
        {hats.leadIn}
        <br />
        {hats.body.map((line, i) => (
          <span key={i}>
            <RedWords line={line} />
            {i < hats.body.length - 1 && <br className="hidden tab:inline" />}
            {i < hats.body.length - 1 && " "}
          </span>
        ))}
      </p>
      <h2
        id="hats-heading"
        className="mt-12 text-center text-[16px] font-medium uppercase leading-[16px] text-zinc-500 lg:absolute lg:inset-x-0 lg:top-[229.4px] lg:mt-0"
      >
        {hats.label}
      </h2>

      <div
        ref={holder}
        className="mt-8 lg:absolute lg:left-[160px] lg:right-0 lg:top-[284px] lg:mt-0"
        style={{ height: BOX_H * scale }}
      >
        <div className="relative origin-top-left" style={{ width: BOX_W, height: BOX_H, transform: `scale(${scale})` }}>
          {/* Sticky-note tabs sit under the pages. */}
          <button
            type="button"
            onClick={() => flip(-1)}
            aria-label="Previous page"
            className="absolute left-[7px] top-[126px] flex h-[43px] w-[58px] items-center justify-start bg-tab-yellow pl-[11px] text-tab-arrow transition-transform hover:-translate-x-1"
          >
            <Arrow dir="left" />
          </button>
          <span aria-hidden="true" className="absolute left-[894px] top-[274px] h-[43px] w-[68px] bg-tab-coral" />
          <button
            type="button"
            onClick={() => flip(1)}
            aria-label="Next page"
            className="absolute left-[894px] top-[336px] flex h-[43px] w-[68px] items-center justify-end bg-tab-yellow pr-[11px] text-tab-arrow transition-transform hover:translate-x-1"
          >
            <Arrow dir="right" />
          </button>

          {/* Red cover: only a thin rim shows at the sides, with a faint edge along the bottom. */}
          <div className="absolute left-[47px] top-[7px] h-[590px] w-[864px] rounded-[12px] bg-red" />
          <div className="absolute left-[54px] top-[7px] h-[590px] w-[850px] rounded-b-[10px] bg-zinc-50" />
          <div className="absolute bottom-0 left-[60px] h-[3px] w-[838px] rounded-full bg-[#ffd4d4]" />

          {/* Pages. */}
          {[65, 481].map((x) => (
            <div
              key={x}
              className="notebook-page absolute top-0 h-[591px] w-[413px] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
              style={{ left: x }}
            />
          ))}
          <div aria-hidden="true" className="absolute left-[477px] top-0 h-[591px] w-[4px] bg-gradient-to-r from-zinc-400 via-[#c4c4c8] to-zinc-400" />
          {Array.from({ length: RINGS }, (_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute left-[463px] h-[6px] w-[33px] rounded-full bg-spiral shadow-[0_1px_1px_rgba(0,0,0,0.2)]"
              style={{ top: 75 + i * 62 }}
            />
          ))}

          {/* Spread content. */}
          <div className={`transition-opacity duration-200 ${turning ? "opacity-0" : "opacity-100"}`}>
            <Sheet image={null} title="" className="bg-zinc-100" style={{ left: 114, top: 80.75, transform: "rotate(-2.5deg)" }} />
            <Sheet image={left.image} title={left.title} className="" style={{ left: 124, top: 65 }} />
            <Sheet image={right.image} title={right.title} className="" style={{ left: 534, top: 75, transform: "rotate(1.4deg)" }} />
            <p className="absolute left-[85px] top-[485.5px] w-[350px] text-center text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-600">
              {left.title}
            </p>
            <p className="absolute left-[532px] top-[485.5px] w-[300px] text-center text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-600">
              {right.title}
            </p>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Page {spread + 1} of {count}
      </p>
    </section>
  );
}
