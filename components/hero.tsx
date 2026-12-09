import RotatingWord from "@/components/rotating-word";
import { hero } from "@/content/home";

// Positions are from the 1280px Figma frame (below the 110px nav), from 1024px up.
export default function Hero() {
  return (
    <section className="d-stage" style={{ "--h": 460 } as React.CSSProperties}>
      <div className="d-frame">
      <h1 className="lg:absolute lg:left-[98px] lg:top-[228px]">
        <span className="block text-[20px] leading-[20px] tracking-[-0.04em] text-zinc-900">{hero.lead}</span>
        <span className="mt-[11px] block font-serif text-[52px] italic leading-[64px] tracking-[-0.04em] text-zinc-900 lg:text-[64px]">
          <RotatingWord words={hero.words} />
        </span>
      </h1>
      <p className="mt-[11px] text-[20px] leading-[20px] tracking-[-0.04em] text-zinc-900 lg:absolute lg:left-[98px] lg:top-[346px] lg:mt-0">
        {hero.sub}
      </p>

      <div className="mt-12 lg:absolute lg:right-[102.5px] lg:top-[285px] lg:mt-0">
        <p className="text-[16px] leading-[16px] tracking-[-0.04em] text-zinc-600">{hero.previously}</p>
        <p className="mt-[14.5px] text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-950">
          {hero.roleBefore}
          <a
            href={hero.roleHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red transition-opacity hover:opacity-70"
          >
            {hero.roleCompany}
          </a>
          <br />
          {hero.focus}
        </p>
      </div>
      </div>
    </section>
  );
}
