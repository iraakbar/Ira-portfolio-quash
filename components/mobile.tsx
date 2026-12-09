"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import RotatingWord from "@/components/rotating-word";
import {
  cardQuotes,
  disha,
  hats,
  hero,
  outOfOffice,
  polaroids,
  proof,
  selectedWork,
  type CardQuote,
  type SelectedProject,
} from "@/content/home";

// Phone layout from Ira's mobile frame (393px wide). Each section is drawn at the frame's size
// and positions, then scaled to the screen's width (capped so tablets don't get giant type).
// Grid bands sit outside the scaled stage so they always run edge to edge.
const FRAME_W = 393;
const MAX_W = 560;

const ScaleContext = createContext(1);

function Stage({
  height,
  children,
  bands,
  label,
  labelledBy,
  id,
}: {
  height: number;
  children: React.ReactNode;
  bands?: React.ReactNode;
  label?: string;
  labelledBy?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(Math.min(el.clientWidth, MAX_W) / FRAME_W);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ScaleContext.Provider value={scale}>
      <section
        ref={ref}
        id={id}
        aria-label={label}
        aria-labelledby={labelledBy}
        className="relative overflow-hidden lg:hidden"
        style={{ height: height * scale }}
      >
        {bands}
        <div
          className="absolute left-1/2 top-0 origin-top"
          style={{ width: FRAME_W, height, transform: `translateX(-50%) scale(${scale})` }}
        >
          {children}
        </div>
      </section>
    </ScaleContext.Provider>
  );
}

// Full-width grid band. top/height and the squares are in frame px; firstLine is the x of a
// vertical line in the frame, so the grid lines up with the design.
function Band({ top, height, cell, firstLine, light }: { top: number; height: number; cell: [number, number]; firstLine: number; light?: boolean }) {
  const s = useContext(ScaleContext);
  const [w, h] = cell;
  return (
    <div
      aria-hidden="true"
      className={`${light ? "mobile-grid-light" : "mobile-grid"} absolute inset-x-0`}
      style={{
        top: top * s,
        height: height * s,
        backgroundSize: `${w * s}px ${h * s}px`,
        // 50% of (band − tile) + this = the frame's left edge + firstLine.
        backgroundPosition: `calc(50% - ${(FRAME_W / 2 - firstLine) * s - (w * s) / 2}px) 0`,
      }}
    />
  );
}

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

// Single-line labels sit 2px lower in the line box than the browser puts them (checked against Ira's frame).
const label12 = "translate-y-[2px] text-[12px] font-medium uppercase leading-[12px] text-zinc-500";

/* ---------------------------------------------------------------- Hero (frame y 75–393.5) */

export function MobileHero() {
  return (
    <Stage height={318.5}>
      <h1>
        <span className="absolute left-[26px] top-[79.5px] whitespace-nowrap text-[13px] leading-[13px] tracking-[-0.04em] text-zinc-900">
          {hero.lead}
        </span>
        <span className="absolute left-[26px] top-[90.7px] font-serif text-[46px] italic leading-[46px] tracking-[-0.04em] text-zinc-900">
          <RotatingWord words={hero.words} />
        </span>
      </h1>
      <p className="absolute left-[26px] top-[157.7px] whitespace-nowrap text-[13px] leading-[13px] tracking-[-0.04em] text-zinc-900">
        {hero.sub}
      </p>
      <p className="absolute left-[26px] top-[239px] text-[12px] leading-[12px] tracking-[-0.04em] text-zinc-600">
        {hero.previously}
      </p>
      <p className="absolute left-[26px] top-[258px] whitespace-nowrap text-[13px] leading-[18px] tracking-[-0.04em] text-zinc-900">
        {hero.roleBefore}
        <a href={hero.roleHref} target="_blank" rel="noopener noreferrer" className="text-red">
          {hero.roleCompany}
        </a>
        <br />
        {hero.focus}
      </p>
    </Stage>
  );
}

/* ------------------------------------------------------- Testimonials (frame y 393.5–820) */

// Desktop cards (276 × 291) drawn at 0.569, fanned as in the frame: [left, top, rotate] of the
// unrotated card, rotated about its centre.
const CARD_SCALE = 0.569;
const CARD_SLOTS = [
  { left: 133.5, top: 210.1, rotate: 0 }, // front (Krishna)
  { left: 38.4, top: 217.1, rotate: -5 }, // left (Himanshu)
  { left: 199.5, top: 218.3, rotate: 4.6 }, // right (Ayush)
];

function QuoteCard({ item, slot, z, onTap }: { item: CardQuote; slot: (typeof CARD_SLOTS)[number]; z: number; onTap: () => void }) {
  return (
    <div
      onClick={onTap}
      className="absolute cursor-pointer transition-shadow duration-200"
      style={{
        left: slot.left,
        top: slot.top,
        width: 276 * CARD_SCALE,
        height: 291 * CARD_SCALE,
        zIndex: z,
        transform: `rotate(${slot.rotate}deg)`,
      }}
    >
      <div
        className="relative h-[291px] w-[276px] origin-top-left bg-zinc-50 shadow-[0_0_10px_rgba(0,0,0,0.1)]"
        style={{ transform: `scale(${CARD_SCALE})` }}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className="absolute left-[23.5px] top-[22px] fill-[#9c9ba2]">
          <path d="M0 20V11.5C0 5.5 2.8 1.6 8.2 0L9.1 2.2C6.2 3.5 4.8 5.6 4.6 8.6H9V20H0ZM11 20V11.5C11 5.5 13.8 1.6 19.2 0L20 2.2C17.2 3.5 15.8 5.6 15.6 8.6H20V20H11Z" />
        </svg>
        <p className="absolute left-[23px] right-[23px] top-[59.3px] text-[18px] leading-[24px] tracking-[-0.035em] text-zinc-900">
          {item.quote}
        </p>
        <div className="absolute left-[23px] top-[220px]">
          {/* Only the name opens LinkedIn; tapping anywhere else brings the card to the front. */}
          <a
            href={item.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="block text-[18px] font-medium leading-[18px] tracking-[-0.02em] text-red"
          >
            {item.name}
          </a>
          <span className="mt-[8px] flex items-center gap-[9px] text-[11px] font-medium uppercase leading-[11px] text-zinc-500">
            {item.role[0]}
            <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-zinc-500" />
            {item.role[1]}
          </span>
        </div>
      </div>
    </div>
  );
}

export function MobileProof() {
  const [front, setFront] = useState(0);
  // Back cards keep their order (right above left); the tapped card comes to the front.
  const zFor = (i: number) => (i === front ? 3 : i === 2 ? 2 : 1);
  return (
    <Stage height={449.5} label="What people say about me" bands={<Band top={0} height={288} cell={[16, 18]} firstLine={7} />}>
      <p className="absolute inset-x-0 top-[55.5px] text-center text-[13px] leading-[13px] tracking-[-0.04em] text-zinc-900">
        {proof.lead}
      </p>
      <p className="absolute inset-x-0 top-[79.5px] text-center text-[16px] leading-[22px] tracking-[-0.04em] text-zinc-900">
        {proof.line1}
        <br />
        {proof.line2Before}
        <span className="text-red">{proof.line2Red}</span>
        {proof.line2After}
      </p>
      <p className="absolute inset-x-0 top-[162.5px] text-center text-[12px] leading-[12px] tracking-[-0.04em] text-zinc-600">
        {proof.kind}
      </p>
      {cardQuotes.map((item, i) => (
        <QuoteCard key={item.name} item={item} slot={CARD_SLOTS[i]} z={zFor(i)} onTap={() => setFront(i)} />
      ))}
    </Stage>
  );
}

/* ------------------------------------------------------------------ Selected work */

// One folder card pinned on screen; scrolling moves through the projects and the side tabs
// follow, as in Ira's updated mobile frame. Frame px: label at the top, card 325.5 × 500 below.
const WORK_FRAME_H = 538;
const WORK_CARD = { left: 28, top: 38, width: 325.5, height: 500 };
const WORK_STEP = 420; // scroll px per project
const WORK_END_HOLD = 200;
// Side tabs: wedges on the card's right edge, every 49px from 20.9px down.
const SIDE_TAB = { top: 20.9, pitch: 49, width: 23.5, height: 67.3, slant: 17.9 };

// The phone versions of the screenshots, exported from Ira's mobile frame (bezels and shadows
// included) at 4x; sizes in px at 1x. Each sits on the card's bottom edge.
const MOBILE_SHOTS: Record<string, { src: string; width: number; height: number; left?: number; top?: number }> = {
  "/home/work/hunar-voice.webp": { src: "/home/work/mobile/hunar-voice.webp", width: 332, height: 251.5 },
  "/home/work/kotak-neo.webp": { src: "/home/work/mobile/kotak-neo.webp", width: 289.5, height: 235.5 },
  "/home/work/jiva.webp": { src: "/home/work/mobile/jiva.webp", width: 332, height: 209 },
  "/home/work/blr-pulse.webp": { src: "/home/work/mobile/blr-pulse.webp", width: 216, height: 234.5, left: 43, top: 260 },
  "/home/work/apperture.webp": { src: "/home/work/mobile/apperture.webp", width: 323, height: 227 },
};

const hasCaseStudy = (project: SelectedProject) => project.linkLabel === "View Case Study";
const CARD_CLASS =
  "mobile-card-dots relative z-10 block h-full overflow-hidden rounded-[12px] border-r-[4.5px] border-red bg-paper shadow-[0_0_10px_rgba(0,0,0,0.1)]";

function CardBody({ project, on }: { project: SelectedProject; on: boolean }) {
  const shot = MOBILE_SHOTS[project.image];
  const img = project.mobileImage;
  return (
    <div
      aria-hidden={!on || undefined}
      className={`absolute inset-0 transition-[opacity,transform] duration-[450ms] ease-out ${
        on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[8px] opacity-0"
      }`}
    >
      <p className={`absolute left-[22px] top-[26px] flex items-center gap-[9px] whitespace-nowrap ${label12}`}>
        {project.meta.map((part, i) => (
          <span key={part} className="flex items-center gap-[9px]">
            {i > 0 && <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-zinc-500" />}
            {part}
          </span>
        ))}
      </p>
      <div className="absolute left-[22px] top-[70px] w-[256px]">
        <h3 className="-translate-y-[2px] whitespace-pre-line font-serif text-[30px] italic leading-[41px] tracking-[-0.04em] text-zinc-900">
          {project.title}
        </h3>
        <p className="text-[14px] leading-[19px] tracking-[-0.04em] text-zinc-600">{project.description}</p>
        {hasCaseStudy(project) && (
          <p className="mt-[16px] text-[14px] leading-[19px] tracking-[-0.04em] text-zinc-900 underline decoration-1 underline-offset-[2px]">
            {project.linkLabel}
          </p>
        )}
      </div>
      {shot && (
        <Image
          src={shot.src}
          alt={project.imageAlt}
          width={Math.round(shot.width * 4)}
          height={Math.round(shot.height * 4)}
          sizes="340px"
          className="absolute max-w-none"
          style={{ left: shot.left ?? img.left, top: shot.top ?? WORK_CARD.height - shot.height, width: shot.width, height: shot.height }}
        />
      )}
    </div>
  );
}

export function MobileWork() {
  const outer = useRef<HTMLElement>(null);
  const [scale, setScale] = useState(1);
  const [active, setActive] = useState(0);
  const count = selectedWork.length;

  // Where the pinned frame sits: centred in the viewport.
  const pinTop = () => Math.max(12, (window.innerHeight - WORK_FRAME_H * scale) / 2);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const fit = () => setScale(Math.min(el.clientWidth, MAX_W) / FRAME_W);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = outer.current;
      if (!el || window.innerWidth >= 1024) return;
      const passed = pinTop() - el.getBoundingClientRect().top;
      setActive(Math.min(count - 1, Math.max(0, Math.floor(passed / WORK_STEP))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  });

  // Tapping a tab scrolls to that project's stretch.
  const goTo = (i: number) => {
    const el = outer.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - pinTop() + i * WORK_STEP + WORK_STEP / 2;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const project = selectedWork[active];
  const frameH = WORK_FRAME_H * scale;
  const cardBodies = selectedWork.map((p, i) => <CardBody key={p.title} project={p} on={i === active} />);

  return (
    <section
      ref={outer}
      aria-labelledby="work-heading-m"
      className="relative lg:hidden"
      // 65px after the card + the Disha label's 29px = the 94px gap in Ira's final frame.
      style={{ height: frameH + WORK_STEP * (count - 1) + WORK_END_HOLD, marginBottom: 65 * scale }}
    >
      <div className="sticky overflow-hidden" style={{ top: `max(12px, calc((100vh - ${frameH}px) / 2))`, height: frameH }}>
        <div
          className="absolute left-1/2 top-0 origin-top"
          style={{ width: FRAME_W, height: WORK_FRAME_H, transform: `translateX(-50%) scale(${scale})` }}
        >
          <h2 id="work-heading-m" className={`absolute inset-x-0 top-0 text-center ${label12}`}>
            Selected work
          </h2>
          <div className="absolute" style={WORK_CARD}>
            {/* Side tabs, tucked behind the card's right edge; the active one is red and in front. */}
            <div role="tablist" aria-label="Selected projects" className="absolute left-full top-0">
              {selectedWork.map((p, i) => {
                const on = i === active;
                const { top, pitch, width, height, slant } = SIDE_TAB;
                return (
                  <button
                    key={p.title}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-label={p.title.replace("\n", " ")}
                    onClick={() => goTo(i)}
                    className="absolute left-[-2px] [filter:drop-shadow(0_0_4px_rgba(0,0,0,0.12))]"
                    style={{ top: top + i * pitch, width: width + 2, height, zIndex: count - Math.abs(i - active) }}
                  >
                    <svg width={width + 2} height={height} viewBox={`0 0 ${width + 2} ${height}`} aria-hidden="true" className="block">
                      <path
                        d={`M0 0 L${width - 1} ${slant - 1} Q${width + 2} ${slant} ${width + 2} ${slant + 3} V${height - slant - 3} Q${width + 2} ${height - slant} ${width - 1} ${height - slant + 1} L0 ${height} Z`}
                        className={`transition-colors duration-300 ${on ? "fill-red" : "fill-[#ffb3b3]"}`}
                      />
                    </svg>
                  </button>
                );
              })}
            </div>
            {/* Only the case-study projects link anywhere on phones; Hunar Voice and Kotak are plain cards. */}
            {hasCaseStudy(project) ? (
              <a
                href={project.href}
                target={project.external ? "_blank" : undefined}
                rel={project.external ? "noopener noreferrer" : undefined}
                aria-label={`${project.title.replace("\n", " ")}: ${project.linkLabel}`}
                className={CARD_CLASS}
              >
                {cardBodies}
              </a>
            ) : (
              <div className={CARD_CLASS}>{cardBodies}</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------- Disha */

// Two big pages on the right, bleeding off the edge (from Ira's updated mobile frame), rotated
// about their top-left corners; the How Might We page lies on top.
const DISHA_PAGES = [
  { page: 0, left: 220.8, top: 73.7, width: 185, rotate: -8.5 },
  { page: 1, left: 236.4, top: 245.3, width: 200, rotate: 5 },
];

export function MobileDisha() {
  return (
    <Stage
      height={545}
      labelledBy="disha-heading-m"
      bands={<Band top={139.5} height={336} cell={[22, 21]} firstLine={10} light />}
    >
      <p className={`absolute left-[32px] top-[29px] ${label12}`}>{disha.label}</p>
      <h2
        id="disha-heading-m"
        className="absolute left-[32px] top-[48px] z-10 text-[16px] leading-[22px] tracking-[-0.04em] text-zinc-900"
      >
        My own little experiment in going
        <br />
        from idea to market.
      </h2>
      {DISHA_PAGES.map((f, i) => {
        const item = disha.pages[f.page];
        if (!item.image) return null;
        return (
          <div
            key={f.page}
            className="absolute origin-top-left bg-paper shadow-[0_1px_6px_rgba(0,0,0,0.14)]"
            style={{
              left: f.left,
              top: f.top,
              width: f.width,
              height: (f.width * 1328) / 1024,
              transform: `rotate(${f.rotate}deg)`,
              zIndex: i + 1,
            }}
          >
            <Image src={item.image} alt={item.alt} fill sizes="210px" className="object-cover" />
          </div>
        );
      })}
      <div className="absolute left-[33px] top-[169px] space-y-[15px] text-[13px] leading-[18px] tracking-[-0.04em] text-zinc-900">
        {disha.mobileParagraphs.map((lines, i) => (
          <p key={i}>
            {lines.map((line, j) => (
              <span key={j} className="block whitespace-nowrap">
                <RedWords line={line} />
              </span>
            ))}
          </p>
        ))}
      </div>
      <a
        href={disha.cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-[32.8px] top-[393.8px] flex h-[31px] w-[97px] items-center justify-center rounded-full bg-paper text-[12px] font-medium uppercase leading-none text-zinc-500 shadow-[0_8px_13px_-3px_rgba(255,122,80,0.95)]"
      >
        {disha.cta.label}
      </a>
    </Stage>
  );
}

/* ------------------------------------------------------------- Hats (frame y 3990–4680) */

// The notebook is the desktop's right-hand page at 0.75 scale, showing one collage at a time.
const NB = 0.75;
const PAGE_LEFT = [65, 481]; // desktop x of the left and right pages in a spread
const hatPages = hats.spreads.flatMap((spread) => spread.map((page, i) => ({ ...page, pageLeft: PAGE_LEFT[i] })));

function TabArrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg aria-hidden="true" width="19.5" height="13.5" viewBox="0 0 26 18" fill="none">
      <path d={dir === "left" ? "M25 9H2M9 1.5 1.5 9 9 16.5" : "M1 9h23M17 1.5 24.5 9 17 16.5"} stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function MobileHats() {
  // Opens on the first page, Product Comms & Content, as in the final frame.
  const [index, setIndex] = useState(0);
  const [turning, setTurning] = useState(false);
  const page = hatPages[index];

  const flip = (delta: number) => {
    setTurning(true);
    window.setTimeout(() => {
      setIndex((i) => (i + delta + hatPages.length) % hatPages.length);
      setTurning(false);
    }, 180);
  };

  return (
    <Stage height={709} labelledBy="hats-heading-m">
      <p className="absolute inset-x-0 top-[26px] text-center text-[14px] leading-[19px] tracking-[-0.04em] text-zinc-900">
        {hats.mobileLines.map((line, i) => (
          <span key={i} className="block whitespace-nowrap">
            <RedWords line={line} />
          </span>
        ))}
      </p>
      <h2 id="hats-heading-m" className={`absolute inset-x-0 top-[141px] text-center ${label12}`}>
        {hats.label}
      </h2>

      {/* Desktop geometry, relative to the right page's top-left, scaled to 0.75. */}
      <div className="absolute left-[0.6px] top-[187.5px] h-[590.5px] w-[413px] origin-top-left" style={{ transform: `scale(${NB})` }}>
        <div className="absolute left-[-434px] top-[8px] h-[590px] w-[864px] rounded-[12px] bg-red shadow-[0_2px_8px_rgba(0,0,0,0.12)]" />
        <div className="absolute left-[-428px] top-[8px] h-[589.5px] w-[853px] rounded-b-[11px] bg-paper" />
        <div className="notebook-page absolute inset-0 z-10 rounded-[12px] shadow-[-2px_3px_9px_rgba(0,0,0,0.16)]" />
        <div aria-hidden="true" className="absolute left-[-3px] top-0 z-10 h-[590.5px] w-[3px] bg-[#bbbbbb]" />
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} aria-hidden="true" className="absolute left-[-18px] z-10 h-[6px] w-[33px] rounded-full bg-spiral" style={{ top: 75 + i * 62 }} />
        ))}
        <div className={`absolute inset-0 z-10 transition-opacity duration-200 ${turning ? "opacity-0" : "opacity-100"}`}>
          <Image
            src={page.image}
            alt={page.alt}
            width={Math.round(page.box.width * 2)}
            height={Math.round(page.box.height * 2)}
            sizes="270px"
            className="absolute max-w-none"
            style={{ left: page.box.left - page.pageLeft, top: page.box.top, width: page.box.width, height: page.box.height }}
          />

        </div>
      </div>

      {/* Caption at the final frame's spot and size (13.9px, centred at x 164.75). */}
      <p
        className={`absolute left-[14.75px] top-[551.8px] z-10 w-[300px] whitespace-pre-line text-center text-[13.9px] leading-[19px] tracking-[-0.04em] text-zinc-600 transition-opacity duration-200 ${
          turning ? "opacity-0" : "opacity-100"
        }`}
      >
        {page.title}
      </p>
      {/* Sticky-note tabs, tucked between the cover and the page. */}
      <button
        type="button"
        onClick={() => flip(1)}
        aria-label="Next page"
        className="absolute left-[312px] top-[393.5px] z-[5] flex h-[32px] w-[51px] items-center justify-end bg-tab-yellow pr-[8px] text-[#5d4a1b]"
      >
        <TabArrow dir="right" />
      </button>
      <button
        type="button"
        onClick={() => flip(-1)}
        aria-label="Previous page"
        className="absolute left-[312px] top-[452px] z-[5] flex h-[32px] w-[51px] items-center justify-end bg-tab-coral pr-[10px] text-[#5d4a1b]"
      >
        <TabArrow dir="left" />
      </button>
      <p className="sr-only" aria-live="polite">
        Page {index + 1} of {hatPages.length}
      </p>
    </Stage>
  );
}

/* ------------------------------------- Out of office (frame y 4715–5460, 67px below the notebook) */

// Polaroids at 139 × 197.5, rotated about the top-left corner; stacking order from the frame.
const POLAROID_W = 139;
const POLAROID_H = 197.5;
const POLAROID_SPOTS: Record<string, { left: number; top: number; rotate: number; z: number }> = {
  "/home/polaroids/mini-series.webp": { left: 216, top: 265, rotate: 0.5, z: 1 },
  "/home/polaroids/sketchbook.webp": { left: 66.5, top: 344.5, rotate: 0, z: 2 },
  "/home/polaroids/karaoke.webp": { left: 19.9, top: 168.1, rotate: -5.29, z: 3 },
  "/home/polaroids/ai-summit.webp": { left: 145.4, top: 96.9, rotate: -2.72, z: 4 },
  "/home/polaroids/pizza.webp": { left: 187.7, top: 474.3, rotate: 4.77, z: 5 },
};

export function MobileOutOfOffice() {
  return (
    <Stage height={813} labelledBy="ooo-heading-m">
      <h2 id="ooo-heading-m" className={`absolute inset-x-0 top-[13px] text-center ${label12}`}>
        {outOfOffice.label}
      </h2>
      <p className="absolute inset-x-0 top-[35px] text-center text-[14px] leading-[14px] tracking-[-0.04em] text-zinc-900">
        {outOfOffice.title}
      </p>
      <ul>
        {polaroids.map((p) => {
          const spot = POLAROID_SPOTS[p.image];
          if (!spot) return null;
          return (
            <li
              key={p.image}
              className="absolute origin-top-left"
              style={{ left: spot.left, top: spot.top, zIndex: spot.z, transform: `rotate(${spot.rotate}deg)` }}
            >
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block shadow-[0_1px_6px_rgba(0,0,0,0.14)] transition duration-200 ease-out active:scale-[1.04]"
                style={{ width: POLAROID_W, height: POLAROID_H }}
              >
                <Image src={p.image} alt={p.alt} width={657} height={934} sizes="160px" className="h-full w-full" />
              </a>
            </li>
          );
        })}
      </ul>
    </Stage>
  );
}
