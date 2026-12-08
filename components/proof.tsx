"use client";

import { useEffect, useRef, useState } from "react";
import { type CardQuote, cardQuotes, proof } from "@/content/home";

// Card slots from the Figma frame (relative to the 520px grid band, card 276 × 291).
const slots = [
  { left: 781, top: 106, rotate: 0, z: 3 }, // front
  { left: 616, top: 118, rotate: -5, z: 1 }, // back left
  { left: 895, top: 120, rotate: 4.6, z: 2 }, // back right
];

function Card({
  item,
  slot,
  onPause,
}: {
  item: CardQuote;
  slot: (typeof slots)[number];
  onPause: (paused: boolean) => void;
}) {
  const front = slot.z === 3;
  return (
    <figure
      aria-hidden={!front || undefined}
      onMouseEnter={() => onPause(true)}
      onMouseLeave={() => onPause(false)}
      onFocus={() => onPause(true)}
      onBlur={() => onPause(false)}
      className="absolute h-[291px] w-[276px] bg-zinc-50 shadow-[0_0_10px_rgba(0,0,0,0.1)] transition-all duration-500 ease-out"
      style={{
        right: 1280 - slot.left - 276,
        top: slot.top,
        transform: `rotate(${slot.rotate}deg)`,
        zIndex: slot.z,
      }}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        className="absolute left-[23.5px] top-[22px] fill-[#9c9ba2]"
      >
        <path d="M0 20V11.5C0 5.5 2.8 1.6 8.2 0L9.1 2.2C6.2 3.5 4.8 5.6 4.6 8.6H9V20H0ZM11 20V11.5C11 5.5 13.8 1.6 19.2 0L20 2.2C17.2 3.5 15.8 5.6 15.6 8.6H20V20H11Z" />
      </svg>
      <blockquote className="absolute left-[23px] right-[23px] top-[59.3px] text-[18px] leading-[24px] tracking-[-0.035em] text-zinc-900">
        {item.quote}
      </blockquote>
      <figcaption className="absolute left-[23px] top-[220px]">
        <a
          href={item.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={front ? undefined : -1}
          className="block text-[18px] font-medium leading-[18px] tracking-[-0.02em] text-red hover:opacity-70"
        >
          {item.name}
        </a>
        <span className="mt-[8px] flex items-center gap-[9px] text-[11px] font-medium uppercase leading-[11px] text-zinc-500">
          {item.role[0]}
          <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-zinc-500" />
          {item.role[1]}
        </span>
      </figcaption>
    </figure>
  );
}

// Grid band with the testimonial stack. The cards shuffle every 2 seconds while the band is on
// screen, and pause while someone hovers over (or tabs into) a card.
const SHUFFLE_MS = 2000;

export default function Proof() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setStep((s) => (s + 1) % cardQuotes.length), SHUFFLE_MS);
    return () => window.clearInterval(timer);
  }, [paused, visible]);

  return (
    <section ref={ref} aria-label="What people say about me" className="grid-band overflow-hidden">
      <div className="relative mx-auto max-w-[1280px] px-4 py-16 lg:h-[520px] lg:p-0">
        <p className="text-[20px] leading-[20px] tracking-[-0.04em] text-zinc-900 lg:absolute lg:left-[98px] lg:top-[145px]">
          {proof.lead}
        </p>
        <p className="mt-[29px] text-[28px] leading-[37.5px] tracking-[-0.04em] text-zinc-900 lg:absolute lg:left-[98px] lg:top-[187px] lg:mt-0">
          {proof.line1}
          <br />
          {proof.line2Before}
          <span className="text-red">{proof.line2Red}</span>
          {proof.line2After}
        </p>
        <p className="mt-[38px] text-[20px] leading-[20px] tracking-[-0.04em] text-zinc-600 lg:absolute lg:left-[98px] lg:top-[296px] lg:mt-0">
          {proof.kind}
        </p>

        {/* The stack keeps its Figma geometry and scales down to fit smaller screens. */}
        <div className="relative mt-8 h-[260px] min-[420px]:h-[315px] tab:h-[430px] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto">
          <div className="absolute left-1/2 top-0 h-[420px] w-[560px] origin-top -translate-x-1/2 scale-[0.6] min-[420px]:scale-[0.73] tab:scale-100 lg:inset-0 lg:h-auto lg:w-auto lg:translate-x-0 lg:scale-100">
          <div className="absolute right-[-105px] top-[-100px] h-full w-full lg:right-0 lg:top-0">
            {cardQuotes.map((item, i) => (
              <Card
                key={item.name}
                item={item}
                slot={slots[(i - step + cardQuotes.length) % cardQuotes.length]}
                onPause={setPaused}
              />
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
