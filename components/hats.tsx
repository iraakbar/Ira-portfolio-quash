"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { hats } from "@/content/home";

// The notebook is drawn at its Figma size (970 × 610, from x 160 in the 1280px frame)
// and scaled down to fit narrower screens.
const BOX_W = 970;
const BOX_H = 610;
const RINGS = 8;
// Bottom of the caption line box (box px).
const CAPTION_BOTTOM = 531;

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

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      width="26"
      height="18"
      viewBox="0 0 26 18"
      fill="none"
    >
      <path
        d={
          dir === "left"
            ? "M25 9H2M9 1.5 1.5 9 9 16.5"
            : "M1 9h23M17 1.5 24.5 9 17 16.5"
        }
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

  const flip = (delta: number) => setSpread((s) => (s + delta + count) % count);

  return (
    <section
      aria-labelledby="hats-heading"
      className="d-stage"
      style={{ "--h": 960 } as React.CSSProperties}
    >
      <div className="d-frame">
        <p className="text-center text-[28px] leading-[38px] tracking-[-0.04em] text-zinc-900 lg:absolute lg:inset-x-0 lg:top-[51.2px]">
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
          <div
            className="relative origin-top-left"
            style={{
              width: BOX_W,
              height: BOX_H,
              transform: `scale(${scale})`,
            }}
          >
            {/* Cover: red board with a white inside; only a 6px red rim shows past the pages. */}
            <div className="absolute left-[47px] top-[8px] h-[590px] w-[864px] rounded-[12px] bg-red shadow-[0_2px_8px_rgba(0,0,0,0.12)]" />
            <div className="absolute left-[53px] top-[8px] h-[589.5px] w-[853px] rounded-b-[11px] bg-paper" />

            {/* Sticky-note tabs are tucked between the cover and the pages. */}
            <button
              type="button"
              onClick={() => flip(-1)}
              aria-label="Previous page"
              className="absolute left-[7px] top-[126px] flex h-[43px] w-[58px] items-center justify-start bg-tab-yellow pl-[11px] text-tab-arrow transition-transform hover:-translate-x-1"
            >
              <Arrow dir="left" />
            </button>
            <span
              aria-hidden="true"
              className="absolute left-[894px] top-[274px] h-[43px] w-[68px] bg-tab-coral"
            />
            <button
              type="button"
              onClick={() => flip(1)}
              aria-label="Next page"
              className="absolute left-[894px] top-[336px] flex h-[43px] w-[68px] items-center justify-end bg-tab-yellow pr-[11px] text-tab-arrow transition-transform hover:translate-x-1"
            >
              <Arrow dir="right" />
            </button>

            {/* Pages. */}
            {[
              [65, 412],
              [481, 413],
            ].map(([x, w]) => (
              <div
                key={x}
                className="notebook-page absolute top-0 h-[590.5px] rounded-[12px] shadow-[-2px_3px_9px_rgba(0,0,0,0.16)]"
                style={{ left: x, width: w }}
              />
            ))}
            <div
              aria-hidden="true"
              className="absolute left-[478px] top-0 h-[590.5px] w-[3px] bg-[#bbbbbb]"
            />
            {Array.from({ length: RINGS }, (_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="absolute left-[463px] h-[6px] w-[33px] rounded-full bg-spiral"
                style={{ top: 75 + i * 62 }}
              />
            ))}

            {/* Spread content: one collage per page, captions bottom-aligned at the same line. Both
              spreads are loaded up front and cross-fade, so a click never waits on an image. */}
            {hats.spreads.map((pages, si) => (
              <div
                key={si}
                aria-hidden={si !== spread || undefined}
                className={`transition-opacity duration-[400ms] ease-[cubic-bezier(0.2,0.75,0.15,1)] ${
                  si === spread
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                }`}
              >
                {pages.map((page) => (
                  <div key={page.title}>
                    <Image
                      src={page.image}
                      alt={page.alt}
                      width={Math.round(page.box.width * 2)}
                      height={Math.round(page.box.height * 2)}
                      sizes={`${Math.round(page.box.width)}px`}
                      loading="eager"
                      className="absolute max-w-none"
                      style={page.box}
                    />
                    <p
                      className="absolute flex h-[60px] w-[380px] flex-col justify-end whitespace-pre-line text-center text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-600"
                      style={{
                        left: page.captionX - 190,
                        top: CAPTION_BOTTOM - 60,
                      }}
                    >
                      {page.title}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Page {spread + 1} of {count}
        </p>
      </div>
    </section>
  );
}
