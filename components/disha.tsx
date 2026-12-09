"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { disha } from "@/content/home";

// Pinned section from Ira's updated frame (1280 × 886). It starts with no paragraph highlighted; each of
// the 4 scroll steps highlights the next one and flips the paper stack to that step's page.
const FRAME = 886;
const STEP = 420;
const END_HOLD = 240;
// Paragraph tops in the frame (the text column sits 18px higher than the Figma frame, per Ira).
// Paragraph 3 is three lines, so paragraph 4 and the button sit one line lower than the frame.
const STEP_TOPS = [298.8, 368.6, 465.2, 592.3];
// The top page: 456 × 591 (the images' 1024 × 1328 shape), tilted 2.6°.
const PAGE_W = 456;

// The paper stack from the design: the top sheet, then two sheets peeking out behind it. Every
// sheet is a real page, so the ones behind are the pages still to come. When the step moves on,
// the top sheet lifts and fades away (like the polaroids and testimonials), the pages behind
// each move up one place, and the stack gets thinner until only the last page is left.
const SLOTS = [
  { x: 0, y: 0, rotate: -2.6 },
  { x: 5.1, y: -18.6, rotate: -0.57 },
  { x: 12, y: -15, rotate: 0 },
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
      className="absolute inset-0 origin-top-left bg-paper shadow-[0_2px_8px_rgba(0,0,0,0.13)] transition-[transform,opacity] duration-[600ms] ease-[cubic-bezier(0.2,0.75,0.15,1)] [will-change:transform,opacity]"
      style={{ zIndex: disha.pages.length - index, transform, opacity: turned || hidden ? 0 : 1 }}
    >
      {item.image && (
        <Image
          src={item.image}
          alt={item.alt}
          width={1024}
          height={1328 + (item.bleedTop ?? 0) * 2}
          sizes="512px"
          loading="eager"
          className="absolute left-0 w-full max-w-none"
          style={{ top: -((item.bleedTop ?? 0) * PAGE_W) / 512 }}
        />
      )}
    </div>
  );
}

// The pinned frame fits the window below the menu bar both ways (scaled with the page, never taller than the window)
// and sits in the middle of it. All CSS, so the browser pins it without a jump.
const PIN_STYLE = {
  // Space under the menu bar (110px at the page scale), so the bar never covers the frame.
  "--nav": "calc(110 * var(--s, 1))",
  "--sp": `min(var(--s, 1), calc((var(--vh, ${FRAME + 110}) - var(--nav)) / ${FRAME}))`,
  height: `calc(${FRAME}px * var(--sp) + ${STEP * 4 + END_HOLD}px)`,
} as React.CSSProperties;
const STICKY_STYLE = {
  top: `calc(var(--nav) * 1px + ((var(--vh, ${FRAME + 110}) - var(--nav)) * 1px - ${FRAME}px * var(--sp)) / 2)`,
  height: `calc(${FRAME}px * var(--sp))`,
} as React.CSSProperties;

export default function Disha() {
  const outer = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  // -1 = nothing highlighted yet.
  const [step, setStep] = useState(-1);
  const page = Math.min(Math.max(step, 0), disha.pages.length - 1);

  useEffect(() => {
    const onScroll = () => {
      const el = outer.current;
      const pin = sticky.current;
      if (!el || !pin || window.innerWidth < 1024) return;
      // How far the page has scrolled past the point where the frame pinned.
      const passed = pin.getBoundingClientRect().top - el.getBoundingClientRect().top;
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

  // Active text is black and a touch heavier; the rest is faded. The extra weight is a hairline
  // stroke rather than a font-weight change, so the text never reflows while it animates.
  // The question is active until the first scroll step.
  const activeClass = (on: boolean) =>
    `text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-900 transition-opacity duration-[400ms] ease-[cubic-bezier(0.2,0.75,0.15,1)] ${
      on ? "opacity-100 [-webkit-text-stroke:0.4px_currentColor]" : "opacity-40"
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
        style={PIN_STYLE}
      >
        <div ref={sticky} className="sticky overflow-hidden" style={STICKY_STYLE}>
          {/* Grid band (46.25 × 35.5 squares), edge to edge. It ends under the button, with the
              paper stack hanging over its bottom edge as in the design. */}
          <div
            aria-hidden="true"
            className="disha-band absolute inset-x-0"
            style={{ "--k": "var(--sp)", top: "calc(222px * var(--sp))", height: "calc(522px * var(--sp))" } as React.CSSProperties}
          />
          <div
            className="absolute left-1/2 top-0 h-[886px] w-[1280px] origin-top"
            style={{ transform: "translateX(-50%) scale(var(--sp))" }}
          >
            <p className="absolute inset-x-0 top-[86px] text-center text-[16px] font-medium uppercase leading-[16px] text-zinc-500">
              {disha.label}
            </p>
            <h2
              id="disha-heading"
              className="absolute inset-x-0 top-[113.9px] text-center text-[28px] leading-[28px] tracking-[-0.04em] text-zinc-900"
            >
              {disha.title}
            </h2>

            {/* Paper stack. */}
            <div className="absolute left-[121.1px] top-[210.3px] h-[591px] w-[456px]">
              {disha.pages.map((_, i) => (
                <Page key={i} index={i} page={page} />
              ))}
            </div>

            <p className={`absolute left-[692.5px] top-[256.1px] ${activeClass(step === -1)}`}>
              {disha.question}
            </p>
            {disha.steps.map((s, i) => (
              <p key={i} className={`absolute left-[692.5px] ${activeClass(i === step)}`} style={{ top: STEP_TOPS[i] }}>
                {s.lines.map((line, j) => (
                  <span key={j} className="block whitespace-nowrap">
                    {withRed(line, i === step)}
                  </span>
                ))}
                {s.aside && (
                  // Stays faded even when its paragraph is highlighted, as in the design.
                  <span className={`mt-[10px] block pl-[3.5px] text-[16px] font-medium uppercase leading-[16px] ${i === step ? "opacity-40" : ""}`}>
                    {s.aside}
                  </span>
                )}
              </p>
            ))}
            <a
              href={disha.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute left-[693px] top-[663.3px] flex h-[38px] items-center rounded-full bg-paper px-[18px] text-[16px] font-medium uppercase leading-none text-zinc-500 shadow-[0_10px_16px_-4px_rgba(255,122,80,0.95)] transition-colors hover:text-zinc-900"
            >
              {disha.cta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Phones and tablets: everything in one column, all paragraphs shown. */}
      <div className="mx-auto max-w-[1280px] px-4 pt-20 lg:hidden">
        <p className="text-center text-[16px] font-medium uppercase leading-[16px] text-zinc-500">{disha.label}</p>
        <p className="mt-3 text-center text-[28px] leading-[34px] tracking-[-0.04em] text-zinc-900">
          {disha.title}
        </p>
        <div className="relative mx-auto mt-10 aspect-[512/664] max-w-[420px] -rotate-2 bg-paper shadow-[0_2px_8px_rgba(0,0,0,0.14)]">
          {disha.pages[0].image && (
            <Image src={disha.pages[0].image} alt={disha.pages[0].alt} fill sizes="420px" className="object-cover" />
          )}
        </div>
        <div className="mt-10 space-y-5 text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-900">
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
