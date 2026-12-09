"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { type SelectedProject, selectedWork } from "@/content/home";

// Scroll distance (px) spent on each project while the card is pinned (desktop).
const STEP = 520;
const FRAME = 800; // section height in the 1280px Figma frame
// Extra scroll held on the last project before the page moves on.
const END_HOLD = 360;

function ProjectLink({ project, className }: { project: SelectedProject; className: string }) {
  const content = (
    <>
      {project.linkLabel}
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="ml-[7px] inline-block">
        <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </>
  );
  if (project.external) {
    return (
      <a href={project.href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }
  return (
    <Link href={project.href} className={className}>
      {content}
    </Link>
  );
}

function CardBody({ project, priority }: { project: SelectedProject; priority?: boolean }) {
  return (
    <>
      <p className="flex flex-wrap items-center gap-x-[9px] gap-y-1 text-[16px] font-medium uppercase leading-[16px] tracking-[-0.0075em] text-zinc-500 lg:absolute lg:left-[42px] lg:top-[76px]">
        {project.meta.map((part, i) => (
          <span key={part} className="flex items-center gap-[9px]">
            {i > 0 && <span aria-hidden="true" className="h-[6px] w-[6px] rounded-full bg-zinc-500" />}
            {part}
          </span>
        ))}
      </p>
      <div className="mt-6 lg:absolute lg:left-[42px] lg:top-[218.6px] lg:mt-0 lg:max-w-[440px]">
        <h3 className="whitespace-pre-line font-serif text-[34px] italic leading-[44px] tracking-[-0.04em] text-zinc-900 lg:text-[40px] lg:leading-[53px]">
          {project.title}
        </h3>
        <p className="mt-[3px] text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-600 lg:max-w-[400px]">
          {project.description}
        </p>
      </div>
      <ProjectLink
        project={project}
        className="mt-8 inline-flex items-center text-[20px] leading-[20px] tracking-[-0.03em] text-zinc-600 transition-colors hover:text-red lg:absolute lg:left-[42px] lg:top-[520px] lg:mt-0"
      />
      {/* Phones and tablets: the screenshot in a box below the copy. */}
      <div className="relative mt-8 h-[260px] overflow-hidden tab:h-[400px] lg:hidden">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="100vw"
          className="object-contain object-left-top"
        />
      </div>
      {/* Desktop: placed at its natural size as in the design; the card clips the overflow. */}
      <Image
        src={project.image}
        alt={project.imageAlt}
        width={project.imageBox.width}
        height={project.imageBox.height}
        priority={priority}
        className="absolute hidden max-w-none lg:block"
        style={{
          left: project.imageBox.left,
          top: project.imageBox.top,
          width: project.imageBox.width,
          height: project.imageBox.height,
        }}
      />
    </>
  );
}

// Folder tabs, right-aligned above the card (Figma: bottoms from x 790, every 76.7px, 100px wide,
// y 1200–1232). The active project's tab is red and sits in front; the others stack towards it.
const TAB_PITCH = 76.7;
const TAB_W = 100;

// Trapezoid: long slant on the left, short slant on the right, 6px rounded top corners.
const TAB_PATH =
  "M0 32 L22.5 3.2 Q25 0 29 0 H83 Q87 0 88 3.6 L100 32 V40 H0 Z";

function Tabs({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const count = selectedWork.length;
  return (
    <div
      className="absolute top-[95px] h-[40px]"
      style={{ right: 1280 - (790 + TAB_PITCH * (count - 1) + TAB_W), width: TAB_PITCH * (count - 1) + TAB_W }}
      role="tablist"
      aria-label="Selected projects"
    >
      {selectedWork.map((project, i) => {
        const on = i === active;
        return (
          <button
            key={project.title}
            type="button"
            role="tab"
            aria-selected={on}
            aria-label={project.title.replace("\n", " ")}
            onClick={() => onSelect(i)}
            className="group absolute top-0 h-[40px] w-[100px] [filter:drop-shadow(0_0_5px_rgba(0,0,0,0.13))]"
            style={{ left: i * TAB_PITCH, zIndex: count - Math.abs(i - active) }}
          >
            <svg width={TAB_W} height="40" viewBox="0 0 100 40" aria-hidden="true" className="block">
              <path
                d={TAB_PATH}
                className={`transition-colors duration-300 ${on ? "fill-red" : "fill-paper group-hover:fill-zinc-100"}`}
              />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

// The pinned frame fits the window below the menu bar both ways: scaled with the page (--s) but never taller than the
// window, and centred in it. Everything below is CSS, so the browser pins it without a jump.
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

export default function SelectedWork() {
  const outer = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const sticky = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = outer.current;
      const pin = sticky.current;
      if (!el || !pin || window.innerWidth < 1024) return;
      // How far the page has scrolled past the point where the card pinned.
      const passed = pin.getBoundingClientRect().top - el.getBoundingClientRect().top;
      setActive(Math.min(selectedWork.length - 1, Math.max(0, Math.floor(passed / STEP))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const select = (i: number) => {
    const el = outer.current;
    const pin = sticky.current;
    if (!el || !pin) return;
    const top = el.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(pin).top);
    window.scrollTo({ top: top + i * STEP + 1, behavior: "smooth" });
  };

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-0">
      {/* Desktop: pinned card, scroll switches projects. */}
      <div
        ref={outer}
        className="relative hidden lg:block"
        style={PIN_STYLE}
      >
        <div ref={sticky} className="sticky" style={STICKY_STYLE}>
          <div
            className="absolute left-1/2 top-0 h-[800px] w-[1280px] origin-top"
            style={{ transform: "translateX(-50%) scale(var(--sp))" }}
          >
          <h2
            id="work-heading"
            className="absolute left-[66px] top-[93.4px] text-[16px] font-medium uppercase leading-[16px] text-zinc-500"
          >
            Selected Work
          </h2>
          <Tabs active={active} onSelect={select} />
          <article className="card-dots absolute left-[56px] right-[56px] top-[127px] z-10 h-[591px] overflow-hidden rounded-t-[12px] border-t-[6px] border-red bg-paper shadow-[0_0_10px_rgba(0,0,0,0.1)]">
            {selectedWork.map((project, i) => (
              <div
                key={project.title}
                aria-hidden={i !== active || undefined}
                inert={i !== active || undefined}
                className={`absolute inset-0 -top-[6px] transition-opacity duration-300 ${
                  i === active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <CardBody project={project} priority={i === 0} />
              </div>
            ))}
          </article>
          </div>
        </div>
      </div>

      {/* Phones and tablets: the projects stacked. */}
      <div className="mx-auto max-w-[1280px] px-4 pt-16 lg:hidden">
        <p className="text-[16px] font-medium uppercase leading-[16px] text-zinc-500">Selected Work</p>
        <div className="mt-6 space-y-8">
          {selectedWork.map((project) => (
            <article
              key={project.title}
              className="card-dots overflow-hidden rounded-t-[12px] border-t-[6px] border-red bg-paper p-5 pb-0 shadow-[0_0_10px_rgba(0,0,0,0.1)]"
            >
              <CardBody project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
