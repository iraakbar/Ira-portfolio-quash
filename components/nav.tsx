"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { links } from "@/content/site";

const items = [
  { label: "Home", href: "/" },
  // All Work and Explorations get their own pages later; for now they jump to homepage sections.
  { label: "All Work", href: "/#work" },
  { label: "Explorations", href: "/#out-of-office" },
];

// Sticky header: hides while scrolling down, comes back on any scroll up.
export default function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // Ignore tiny wobbles (trackpad and momentum scrolling) so the bar never flickers.
      if (Math.abs(y - last) < 12) return;
      setHidden(y > last && y > 110);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = "transition-colors hover:text-zinc-900";

  return (
    <header
      className={`sticky top-0 z-50 bg-paper lg:h-[calc(110px*var(--s,1))] lg:bg-zinc-50 transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav
        aria-label="Main"
        onFocus={() => setHidden(false)}
        style={{ "--h": 110 } as React.CSSProperties}
        className="relative mx-auto flex h-[75px] max-w-[1280px] items-center justify-between px-[26px] pb-[4px] lg:d-frame lg:block lg:max-w-none lg:px-0 lg:pb-0"
      >
        <Link
          href="/"
          className="font-serif text-[20px] italic leading-[20px] tracking-[-0.04em] text-zinc-900 lg:absolute lg:left-[56px] lg:top-[40px] lg:text-[30px] lg:leading-[30px]"
        >
          Ira.
        </Link>
        <ul className="flex h-[38px] items-center gap-[22.5px] text-[12px] font-medium uppercase leading-none text-zinc-500 lg:absolute lg:right-[56px] lg:top-[36px] lg:gap-8 lg:text-[16px]">
          {items.map((item) => {
            const active = item.href === pathname;
            return (
              <li key={item.label} className="hidden lg:block">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={active ? "text-red" : linkClass}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a href={links.resume} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Resume
            </a>
          </li>
          <li>
            <a
              href={links.email}
              aria-label="Say hello: email helloiraakbar@gmail.com"
              className="group grid h-[31px] items-center rounded-full bg-paper px-[18px] shadow-[0_8px_13px_-3px_rgba(255,122,80,0.95)] transition-colors hover:text-zinc-900 lg:h-[38px] lg:shadow-[0_10px_16px_-4px_rgba(255,122,80,0.95)]"
            >
              {/* Both labels share one grid cell so the pill keeps its width when it swaps. */}
              <span className="col-start-1 row-start-1 group-hover:invisible group-focus-visible:invisible">Say Hello!</span>
              <span className="invisible col-start-1 row-start-1 group-hover:visible group-focus-visible:visible">Say Yello!</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
