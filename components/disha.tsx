"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { disha } from "@/content/home";

// Pinned section from the Figma frame (1280 × 926). It starts with no paragraph highlighted; each of
// the 4 scroll steps highlights the next one and flips the paper stack to that step's page.
const FRAME = 926;
const STEP = 420;
const END_HOLD = 240;
// Paragraph tops in the frame (the text column sits 18px higher than the Figma frame, per Ira).
// Paragraph 3 is three lines, so paragraph 4 and the button sit one line lower than the frame.
const STEP_TOPS = [303.5, 381.5, 486.5, 621.5];

// The paper stack from the design: the top sheet, then two sheets peeking out behind it. Every
// sheet is a real page, so the ones behind are the pages still to come. When the step moves on,
// the top sheet lifts and fades away (like the polaroids and testimonials), the pages behind
// each move up one place, and the stack gets thinner until only the last page is left.
const SLOTS = [
  { x: 0, y: 0, rotate: -3.87, shadow: "0 2px 8px rgba(0,0,0,0.14)" },
  { x: 9.3, y: -24.8, rotate: -0.57, shadow: "0 1px 4px rgba(0,0,0,0.12)" },
  { x: 26.1, y: -16.3, rotate: 0, shadow: "0 1px 4px rgba(0,0,0,0.12)" },
];

function Page({ index, page }: { index: number; page: number }) {
  const item = disha.pages[index];
  const slot = index - page;
  const turned = slot < 0;
  const hidden = slot >= SLOTS.length;
  const at = SLOTS[Math.min(Math.max(slot, 0), SLOTS.length - 1)];
  const transform = turned
    ? `translate(-8px, -12px) rotate(${at.rotate - 1}deg)`
    : `translate(${at.x}px, ${at.y}px) rotate(${at.rotate}deg)`;
  return (
    <div
      aria-hidden={index !== page || undefined}
      className="absolute inset-0 origin-top-left bg-paper transition-[transform,opacity,box-shadow] duration-[600ms] ease-[cubic-bezier(0.2,0.7,0.2,1)]"
      style={{ zIndex: disha.pages.length - index, transform, boxShadow: at.shadow, opacity: turned || hidden ? 0 : 1 }}
    >
      {item.image && (
        <Image
          src={item.image}
          alt={item.alt}
          width={1024}
          height={1328 + (item.bleedTop ?? 0) * 2}
          sizes="512px"
          className="absolute left-0 w-full max-w-none"
          style={{ top: -(item.bleedTop ?? 0) }}
        />
      )}
    </div>
  );
}

export default function Disha() {
  const outer = useRef<HTMLDivElement>(null);
  // -1 = nothing highlighted yet.
  const [step, setStep] = useState(-1);
  // On screens shorter than the frame, the whole frame scales down so nothing is cut off.
  const [fit, setFit] = useState(1);
  const page = Math.min(Math.max(step, 0), disha.pages.length - 1);

  useEffect(() => {
    const onScroll = () => {
      const el = outer.current;
      if (!el || window.innerWidth < 1024) return;
      setFit(Math.min(1, window.innerHeight / FRAME));
      const passed = -el.getBoundingClientRect().top;
      setStep(Math.min(disha.steps.length - 1, Math.max(-1, Math.floor(passed / STEP) - 1)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Active text is black and medium weight; the rest is faded. The question is active until the
  // first scroll step.
  const activeClass = (on: boolean) =>
    `text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-900 transition-[opacity,font-weight] duration-300 ${
      on ? "font-medium opacity-100" : "opacity-40"
    }`;

  const withRed = (line: string, on: boolean) =>
    line.split(/(\*[^*]+\*)/).map((part, k) =>
      part.startsWith("*") ? (
        <span key={k} className={`transition-colors duration-300 ${on ? "text-red" : ""}`}>
          {part.slice(1, -1)}
        </span>
      ) : (
        part
      ),
    );

  return (
    <section aria-labelledby="disha-heading">
      {/* Desktop: pinned while the steps play out. */}
      <div
        ref={outer}
        className="relative hidden lg:block"
        style={{ height: FRAME * fit + STEP * disha.steps.length + END_HOLD }}
      >
        <div className="sticky top-0 overflow-hidden" style={{ height: FRAME * fit }}>
          {/* Grid band (46.25 × 35.5 squares), edge to edge. It ends under the button, with the
              paper stack hanging over its bottom edge as in the design. */}
          <div aria-hidden="true" className="disha-band absolute inset-x-0" style={{ top: 211 * fit, height: (780 - 211) * fit }} />
          <div
            className="absolute left-1/2 top-0 h-[926px] w-[1280px] origin-top"
            style={{ transform: `translateX(-50%) scale(${fit})` }}
          >
            <p className="absolute inset-x-0 top-[50.4px] text-center text-[16px] font-medium uppercase leading-[16px] text-zinc-500">
              {disha.label}
            </p>
            <h2
              id="disha-heading"
              className="absolute inset-x-0 top-[79.2px] text-center text-[28px] leading-[28px] tracking-[-0.04em] text-zinc-900"
            >
              {disha.title}
            </h2>

            {/* Paper stack. */}
            <div className="absolute left-[93px] top-[200.6px] h-[663.8px] w-[512.1px]">
              {disha.pages.map((_, i) => (
                <Page key={i} index={i} page={page} />
              ))}
            </div>

            <p className={`absolute left-[733.5px] top-[252.5px] ${activeClass(step === -1)}`}>
              {disha.question}
            </p>
            {disha.steps.map((s, i) => (
              <p key={i} className={`absolute left-[733.5px] ${activeClass(i === step)}`} style={{ top: STEP_TOPS[i] }}>
                {s.lines.map((line, j) => (
                  <span key={j} className="block whitespace-nowrap">
                    {withRed(line, i === step)}
                  </span>
                ))}
                {s.aside && (
                  // Stays faded even when its paragraph is highlighted, as in the design.
                  <span className={`mt-[11px] block pl-[3.5px] text-[14px] font-medium uppercase leading-[14px] tracking-[0.05em] ${i === step ? "opacity-40" : ""}`}>
                    {s.aside}
                  </span>
                )}
              </p>
            ))}
            <a
              href={disha.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute left-[734px] top-[708px] flex h-[38px] items-center rounded-full bg-paper px-[18px] text-[16px] font-medium uppercase leading-none text-zinc-500 shadow-[0_10px_16px_-4px_rgba(255,122,80,0.95)] transition-colors hover:text-zinc-900"
            >
              {disha.cta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Phones and tablets: everything in one column, all paragraphs shown. */}
      <div className="mx-auto max-w-[1280px] px-4 pt-20 lg:hidden">
        <p className="text-center text-[14px] font-medium uppercase text-zinc-500">{disha.label}</p>
        <p className="mt-3 text-center text-[22px] leading-[28px] tracking-[-0.04em] text-zinc-900 tab:text-[28px]">
          {disha.title}
        </p>
        <div className="relative mx-auto mt-10 aspect-[512/664] max-w-[420px] -rotate-2 bg-paper shadow-[0_2px_8px_rgba(0,0,0,0.14)]">
          {disha.pages[0].image && (
            <Image src={disha.pages[0].image} alt={disha.pages[0].alt} fill sizes="420px" className="object-cover" />
          )}
        </div>
        <div className="mt-10 space-y-5 text-[18px] leading-[26px] tracking-[-0.03em] text-zinc-900">
          <p className="font-medium">{disha.question}</p>
          {disha.steps.map((s, i) => (
            <p key={i} className="text-zinc-600">
              {s.lines.join(" ").replace(/\*/g, "")}
              {s.aside && <span className="mt-1 block text-[13px] font-medium uppercase">{s.aside}</span>}
            </p>
          ))}
          <a
            href={disha.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[38px] items-center rounded-full bg-paper px-[18px] text-[14px] font-medium uppercase text-zinc-500 shadow-[0_10px_16px_-4px_rgba(255,122,80,0.95)]"
          >
            {disha.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
