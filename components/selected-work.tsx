"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { type SelectedProject, selectedWork } from "@/content/home";

// Scroll distance (px) spent on each project while the card is pinned (desktop).
const STEP = 520;
const FRAME = 800; // section height in the 1280px Figma frame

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
      <h3 className="mt-6 font-serif text-[34px] italic leading-[40px] tracking-[-0.04em] text-zinc-900 lg:absolute lg:left-[42px] lg:top-[225px] lg:mt-0 lg:max-w-[420px] lg:text-[40px]">
        {project.title}
      </h3>
      <p className="mt-3 text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-600 lg:absolute lg:left-[42px] lg:top-[275.5px] lg:mt-0 lg:max-w-[400px]">
        {project.description}
      </p>
      <ProjectLink
        project={project}
        className="mt-8 inline-flex items-center text-[20px] leading-[20px] tracking-[-0.03em] text-zinc-600 transition-colors hover:text-red lg:absolute lg:left-[42px] lg:top-[520px] lg:mt-0"
      />
      <div className="relative mt-8 h-[260px] overflow-hidden rounded-tl-[8px] tab:h-[400px] lg:absolute lg:bottom-0 lg:left-[510px] lg:right-0 lg:top-[61px] lg:mt-0 lg:h-auto">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 660px, 100vw"
          className="object-cover object-left-top"
        />
      </div>
    </>
  );
}

// Folder tabs, right-aligned above the card (Figma: x 895–1204, y 1200–1232). Each divider is tucked
// behind the one to its left and behind the card; the active project's tab is red.
// Geometry: [left edge at the bottom, right edge] in px from x 895; the first tab has the long slant.
const TAB_SHAPES = [
  { left: 0, right: 97, slant: 33.5 },
  { left: 84.8, right: 167.4, slant: 20 },
  { left: 155.2, right: 238, slant: 20 },
  { left: 225.8, right: 308.6, slant: 20 },
];

function tabPath(slant: number, width: number) {
  // Slanted left side with a softened top-left corner, 6px radius top-right; runs 8px under the card.
  return `M0 32 L${slant} 2.6 Q${slant + 3} 0 ${slant + 7} 0 H${width - 6} A6 6 0 0 1 ${width} 6 V40 H0 Z`;
}

function Tabs({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  return (
    <div
      className="absolute right-[76.4px] top-[110px] h-[40px] w-[308.6px]"
      role="tablist"
      aria-label="Selected projects"
    >
      {selectedWork.map((project, i) => {
        const shape = TAB_SHAPES[i];
        const width = shape.right - shape.left;
        const on = i === active;
        return (
          <button
            key={project.title}
            type="button"
            role="tab"
            aria-selected={on}
            aria-label={project.title}
            onClick={() => onSelect(i)}
            className="group absolute top-0 h-[40px] [filter:drop-shadow(0_0_5px_rgba(0,0,0,0.13))]"
            style={{ left: shape.left, width, zIndex: selectedWork.length - i }}
          >
            <svg width={width} height="40" viewBox={`0 0 ${width} 40`} aria-hidden="true" className="block">
              <path
                d={tabPath(shape.slant, width)}
                className={`transition-colors duration-300 ${on ? "fill-red" : "fill-paper group-hover:fill-zinc-100"}`}
              />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

export default function SelectedWork() {
  const outer = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = outer.current;
      if (!el || window.innerWidth < 1024) return;
      const passed = -el.getBoundingClientRect().top;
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
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + i * STEP + 1, behavior: "smooth" });
  };

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-0">
      {/* Desktop: pinned card, scroll switches projects. */}
      <div
        ref={outer}
        className="relative hidden lg:block"
        style={{ height: FRAME + STEP * (selectedWork.length - 1) }}
      >
        <div className="sticky top-0 mx-auto h-[800px] max-w-[1280px]">
          <h2
            id="work-heading"
            className="absolute left-[66px] top-[108.4px] text-[16px] font-medium uppercase leading-[16px] text-zinc-500"
          >
            Selected Work
          </h2>
          <Tabs active={active} onSelect={select} />
          <article className="card-dots absolute left-[56px] right-[56px] top-[142px] z-10 h-[591px] overflow-hidden rounded-t-[12px] border-t-[6px] border-red bg-paper shadow-[0_0_10px_rgba(0,0,0,0.1)]">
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

      {/* Phones and tablets: the projects stacked. */}
      <div className="mx-auto max-w-[1280px] px-4 pt-16 lg:hidden">
        <p className="text-[14px] font-medium uppercase text-zinc-500">Selected Work</p>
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
