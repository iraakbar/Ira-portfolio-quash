"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { disha } from "@/content/home";

// Pinned section from the Figma frame (1280 × 926). It starts with no paragraph highlighted; each of
// the 4 scroll steps highlights the next one and flips the paper stack to that step's page.
const FRAME = 926;
const STEP = 420;
const END_HOLD = 240;
// Paragraph tops in the frame.
// Paragraph 3 is three lines, so paragraph 4 and the button sit one line lower than the frame.
const STEP_TOPS = [321.5, 399.5, 504.5, 639.5];

// One sheet in the stack, with the current one on top. When the step moves on, the top sheet
// lifts slightly and fades away to reveal the next one, like the polaroids and testimonials.
function Page({ index, page }: { index: number; page: number }) {
  const item = disha.pages[index];
  const turned = index < page;
  return (
    <div
      aria-hidden={index !== page || undefined}
      className={`absolute inset-0 bg-paper shadow-[0_2px_8px_rgba(0,0,0,0.14)] transition duration-[450ms] ease-out ${
        turned ? "-translate-x-2 -translate-y-3 -rotate-1 opacity-0" : "opacity-100"
      }`}
      style={{ zIndex: disha.pages.length - index }}
    >
      {item.image && <Image src={item.image} alt={item.alt} fill sizes="512px" className="object-cover" />}
    </div>
  );
}

export default function Disha() {
  const outer = useRef<HTMLDivElement>(null);
  // -1 = nothing highlighted yet.
  const [step, setStep] = useState(-1);
  const page = Math.min(Math.max(step, 0), disha.pages.length - 1);

  useEffect(() => {
    const onScroll = () => {
      const el = outer.current;
      if (!el || window.innerWidth < 1024) return;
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
        style={{ height: FRAME + STEP * disha.steps.length + END_HOLD }}
      >
        <div className="sticky top-[min(0px,calc(100vh-926px))] h-[926px] overflow-hidden">
          {/* Grid band (46.25 × 35.5 squares), full width. */}
          <div aria-hidden="true" className="disha-band absolute bottom-[146px] left-[max(0px,calc(50%-633px))] right-0 top-[211px]" />
          <div className="relative mx-auto h-full max-w-[1280px]">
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
            <div aria-hidden="true" className="absolute left-[119.1px] top-[184.3px] h-[666.1px] w-[522.8px] bg-paper shadow-[0_1px_4px_rgba(0,0,0,0.12)]" />
            <div
              aria-hidden="true"
              className="absolute left-[102.3px] top-[175.8px] h-[663.5px] w-[523.9px] origin-top-left -rotate-[0.57deg] bg-paper shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
            />
            <div className="absolute left-[93px] top-[200.6px] h-[663.8px] w-[512.1px] origin-top-left -rotate-[3.87deg]">
              {disha.pages.map((_, i) => (
                <Page key={i} index={i} page={page} />
              ))}
            </div>

            <p className={`absolute left-[733.5px] top-[270.5px] ${activeClass(step === -1)}`}>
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
              className="absolute left-[734px] top-[726px] flex h-[38px] items-center rounded-full bg-paper px-[18px] text-[16px] font-medium uppercase leading-none text-zinc-500 shadow-[0_10px_16px_-4px_rgba(255,122,80,0.95)] transition-colors hover:text-zinc-900"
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
