"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { outOfOffice, polaroids } from "@/content/home";
import Snake, { SNAKE_HEIGHT, SNAKE_TOP } from "@/components/snake";

// Collage drawn at its Figma size (1280 × 764) and scaled down to fit narrower screens.
const STAGE_W = 1280;
const STAGE_H = 764;
const FRAME_W = 219;
const FRAME_H = 311.2;

export default function OutOfOffice() {
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / STAGE_W));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="out-of-office" aria-labelledby="ooo-heading" className="d-stage overflow-hidden" style={{ "--h": 891 } as React.CSSProperties}>
      {/* The grid band runs edge to edge behind the scaled frame. */}
      <div
        aria-hidden="true"
        className="grid-band grid-band-ooo absolute inset-x-0 bottom-0"
        style={{ top: "calc(469px * var(--s, 1))" }}
      />
      <div className="d-frame">
        <div className="px-4 text-center lg:h-[127px] lg:px-0">
          <h2
            id="ooo-heading"
            className="text-[16px] font-medium uppercase leading-[16px] text-zinc-500 lg:absolute lg:left-[calc(50%-29px)] lg:top-[59px] lg:-translate-x-1/2"
          >
            {outOfOffice.label}
          </h2>
          <p className="mt-4 text-[28px] leading-[34px] tracking-[-0.04em] text-zinc-900 lg:absolute lg:left-[calc(50%-17.5px)] lg:top-[93.2px] lg:mt-0 lg:-translate-x-1/2 lg:whitespace-nowrap">
            {outOfOffice.title}
          </p>
        </div>

        <div ref={holder} className="mt-6 lg:mt-0" style={{ height: STAGE_H * scale }}>
          <ul
            className="relative origin-top-left"
            style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
          >
            <li aria-hidden="true" className="grid-band grid-band-inner absolute bottom-0 left-0 top-[342px] w-[1280px] !bg-[position:33px_0]" />
            {/* Snake game in the free grid under the polaroids (desktop for now). */}
            <li className="absolute left-0 hidden w-[1280px] lg:block" style={{ top: SNAKE_TOP, height: SNAKE_HEIGHT }}>
              <Snake />
            </li>
            {polaroids.map((p, i) => (
              <li
                key={p.image}
                className="absolute z-[var(--z)] hover:z-50 focus-within:z-50"
                style={{ left: p.left, top: p.top, "--z": i + 1, transformOrigin: "0 0", transform: `rotate(${p.rotate}deg)` } as React.CSSProperties}
              >
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block shadow-[0_1px_6px_rgba(0,0,0,0.14)] transition duration-200 ease-out hover:-translate-y-2 hover:scale-[1.06] hover:shadow-[0_12px_28px_rgba(0,0,0,0.22)] focus-visible:-translate-y-2 focus-visible:scale-[1.06]"
                  style={{ width: FRAME_W, height: FRAME_H }}
                >
                  <Image
                    src={p.image}
                    alt={p.alt}
                    width={657}
                    height={934}
                    sizes="(min-width: 1280px) 219px, 18vw"
                    className="h-full w-full"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
