"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// A little snake game in the empty grid under the polaroids. It's drawn inside the Out of Office
// stage (1280 × 764), so the snake runs along the band's own grid lines (40 × 32.4, starting at
// x 33) and eats the red dots sitting on the crossings.
const LEFT = 33;
const COL = 40;
const ROW = 32.4;
// The layer covers the stage from y 440 down; the first usable grid row is at stage y 471.6.
export const SNAKE_TOP = 440;
export const SNAKE_HEIGHT = 324;
const FIRST_ROW = 471.6 - SNAKE_TOP;
const COLS = 31;
const ROWS = 9;
const START_ROW = 5;
const START_LEN = 5;
const START_SPEED = 150; // ms per step
const FASTEST = 85;
const CORNER = 6;

type Point = { c: number; r: number };
type Dir = { c: number; r: number };
type Status = "idle" | "playing" | "over";

const x = (c: number) => LEFT + c * COL;
const y = (r: number) => FIRST_ROW + r * ROW;
const same = (a: Point, b: Point) => a.c === b.c && a.r === b.r;

const KEYS: Record<string, Dir> = {
  ArrowUp: { c: 0, r: -1 },
  ArrowDown: { c: 0, r: 1 },
  ArrowLeft: { c: -1, r: 0 },
  ArrowRight: { c: 1, r: 0 },
  w: { c: 0, r: -1 },
  s: { c: 0, r: 1 },
  a: { c: -1, r: 0 },
  d: { c: 1, r: 0 },
};

function startSnake(): Point[] {
  // Head first, lying under the "Tap anywhere to start" line.
  const headC = 17;
  return Array.from({ length: START_LEN }, (_, i) => ({ c: headC - i, r: START_ROW }));
}

function randomFood(snake: Point[]): Point {
  for (;;) {
    const p = { c: Math.floor(Math.random() * COLS), r: Math.floor(Math.random() * ROWS) };
    if (!snake.some((s) => same(s, p))) return p;
  }
}

// Draws the body as one line with small rounded corners. While it moves, the line fades from
// the head towards the tail.
function Body({ points, fade }: { points: { x: number; y: number }[]; fade: boolean }) {
  const pts = points.filter((p, i) => i === 0 || Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y) > 0.01);
  if (pts.length < 2) return null;
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [p, v, q] = [pts[i - 1], pts[i], pts[i + 1]];
    const l1 = Math.hypot(v.x - p.x, v.y - p.y);
    const l2 = Math.hypot(q.x - v.x, q.y - v.y);
    const r = Math.min(CORNER, l1 / 2, l2 / 2);
    d += `L${v.x - ((v.x - p.x) / l1) * r} ${v.y - ((v.y - p.y) / l1) * r}`;
    d += `Q${v.x} ${v.y} ${v.x + ((q.x - v.x) / l2) * r} ${v.y + ((q.y - v.y) / l2) * r}`;
  }
  const end = pts[pts.length - 1];
  d += `L${end.x} ${end.y}`;
  const head = pts[0];
  return (
    <>
      <defs>
        <linearGradient id="snake-fade" gradientUnits="userSpaceOnUse" x1={head.x} y1={head.y} x2={end.x} y2={end.y}>
          <stop offset="0" stopColor="var(--red)" stopOpacity={0.5} />
          <stop offset="1" stopColor="var(--red)" stopOpacity={0.1} />
        </linearGradient>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={fade ? "url(#snake-fade)" : "var(--red)"}
        strokeOpacity={fade ? 1 : 0.45}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

export default function Snake() {
  const [status, setStatus] = useState<Status>("idle");
  const [score, setScore] = useState(0);
  const [, force] = useState(0);
  const layer = useRef<HTMLDivElement>(null);
  const game = useRef({
    snake: startSnake(),
    dir: { c: 1, r: 0 } as Dir,
    queue: [] as Dir[],
    food: { c: 18, r: START_ROW - 1 } as Point,
    speed: START_SPEED,
    last: 0,
    visible: true,
  });

  const start = useCallback(() => {
    const g = game.current;
    g.snake = startSnake();
    g.dir = { c: 1, r: 0 };
    g.queue = [];
    g.food = status === "idle" ? g.food : randomFood(g.snake);
    g.speed = START_SPEED;
    g.last = performance.now();
    setScore(0);
    setStatus("playing");
  }, [status]);

  const turn = useCallback((d: Dir) => {
    const g = game.current;
    const prev = g.queue[g.queue.length - 1] ?? g.dir;
    if (prev.c === d.c && prev.r === d.r) return;
    if (prev.c === -d.c && prev.r === -d.r) return;
    if (g.queue.length < 3) g.queue.push(d);
  }, []);

  // Pause while the game is off screen.
  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      game.current.visible = e.isIntersecting;
      game.current.last = performance.now();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Arrow keys / WASD steer while playing; they start a game too while the band is in view.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const d = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (!d || !game.current.visible) return;
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (status !== "playing") return;
      e.preventDefault();
      turn(d);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [status, turn]);

  // Game loop: one step every `speed` ms, drawn smoothly in between.
  useEffect(() => {
    if (status !== "playing") return;
    let raf = 0;
    const loop = (now: number) => {
      const g = game.current;
      if (!g.visible) g.last = now;
      while (g.visible && now - g.last >= g.speed) {
        g.last += g.speed;
        if (g.queue.length) g.dir = g.queue.shift()!;
        const head = { c: g.snake[0].c + g.dir.c, r: g.snake[0].r + g.dir.r };
        const eats = same(head, g.food);
        const body = eats ? g.snake : g.snake.slice(0, -1);
        if (head.c < 0 || head.c >= COLS || head.r < 0 || head.r >= ROWS || body.some((s) => same(s, head))) {
          setStatus("over");
          force((n) => n + 1);
          return;
        }
        g.snake = [head, ...body];
        if (eats) {
          g.food = randomFood(g.snake);
          g.speed = Math.max(FASTEST, g.speed - 4);
          setScore((s) => s + 1);
        }
      }
      force((n) => n + 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [status]);

  // Swipes steer on touch screens.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (status !== "playing") {
      start();
      return;
    }
    touch.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const t = touch.current;
    if (!t) return;
    const dx = e.clientX - t.x;
    const dy = e.clientY - t.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    turn(Math.abs(dx) > Math.abs(dy) ? { c: Math.sign(dx), r: 0 } : { c: 0, r: Math.sign(dy) });
    touch.current = { x: e.clientX, y: e.clientY };
  };

  // Points for drawing, with the head eased towards its next cell and the tail after it.
  const g = game.current;
  const t = status === "playing" ? Math.min(1, (performance.now() - g.last) / g.speed) : 0;
  const next = g.queue[0] ?? g.dir;
  const pts = g.snake.map((p) => ({ x: x(p.c), y: y(p.r) }));
  if (t > 0 && status === "playing") {
    const h = g.snake[0];
    pts.unshift({ x: x(h.c + next.c * t), y: y(h.r + next.r * t) });
    const last = pts[pts.length - 1];
    const before = pts[pts.length - 2];
    pts[pts.length - 1] = { x: last.x + (before.x - last.x) * t, y: last.y + (before.y - last.y) * t };
  }

  const message =
    status === "idle" ? "Tap anywhere to start" : status === "over" ? `${score} dots! Tap to play again` : null;
  // The message sits centred just above the snake's starting line.
  const startMid = (x(startSnake()[0].c) + x(startSnake()[START_LEN - 1].c)) / 2;

  return (
    <div
      ref={layer}
      role="button"
      tabIndex={0}
      aria-label={status === "playing" ? `Snake game, score ${score}` : "Play snake: use the arrow keys to steer"}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => (touch.current = null)}
      onKeyDown={(e) => {
        if (status !== "playing" && (e.key === "Enter" || e.key === " " || KEYS[e.key])) {
          e.preventDefault();
          start();
        }
      }}
      className={`absolute inset-0 cursor-pointer select-none outline-none ${status === "playing" ? "touch-none" : ""}`}
    >
      <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <g className={`transition-opacity duration-500 ${status === "over" ? "opacity-40" : ""}`}>
          <Body points={pts} fade={status === "playing"} />
        </g>
        <circle cx={x(g.food.c)} cy={y(g.food.r)} r={6.5} fill="var(--red)" />
      </svg>
      {message && (
        <p
          className="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap text-[16px] leading-[16px] tracking-[-0.04em] text-zinc-900"
          style={
            status === "idle"
              ? { left: startMid, top: y(START_ROW - 1) - 8 }
              : { left: startMid, top: y(START_ROW - 1) - 8 }
          }
        >
          {message}
        </p>
      )}
      {status === "playing" && (
        <p className="pointer-events-none absolute right-[40px] top-[22px] text-[14px] font-medium uppercase leading-[14px] text-zinc-500">
          {score}
        </p>
      )}
    </div>
  );
}
