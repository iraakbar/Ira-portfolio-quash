import { type CardQuote, cardQuotes, proof } from "@/content/home";

// Card slots from the Figma frame (relative to the 520px grid band, card 276 × 291).
// Left to right, each card in front of the one before it (Ira's updated layout).
const slots = [
  { left: 616, top: 118, rotate: -5, z: 1 }, // left, at the back (Himanshu)
  { left: 781, top: 106, rotate: 0, z: 2 }, // middle (Ayush)
  { left: 895, top: 120, rotate: 4.6, z: 3 }, // right, in front (Krishna)
];

function Card({ item, slot }: { item: CardQuote; slot: (typeof slots)[number] }) {
  return (
    <a
      href={item.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.name}, ${item.role.join(", ")}: “${item.quote}” (LinkedIn)`}
      className="group absolute z-[var(--z)] block h-[291px] w-[276px] bg-zinc-50 shadow-[0_0_10px_rgba(0,0,0,0.1)] transition duration-200 ease-out hover:z-50 hover:shadow-[0_12px_28px_rgba(0,0,0,0.18)] focus-visible:z-50"
      style={
        {
          right: 1280 - slot.left - 276,
          top: slot.top,
          transform: `rotate(${slot.rotate}deg)`,
          "--z": slot.z,
        } as React.CSSProperties
      }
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
      <span className="absolute left-[23px] right-[23px] top-[59.3px] text-[18px] leading-[24px] tracking-[-0.035em] text-zinc-900">
        {item.quote}
      </span>
      <span className="absolute left-[23px] top-[220px]">
        <span className="block text-[18px] font-medium leading-[18px] tracking-[-0.02em] text-red">
          {item.name}
        </span>
        <span className="mt-[8px] flex items-center gap-[9px] text-[11px] font-medium uppercase leading-[11px] text-zinc-500">
          {item.role[0]}
          <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-zinc-500" />
          {item.role[1]}
        </span>
      </span>
    </a>
  );
}

// Grid band with the testimonial stack, as in the design. Each card links to the person's LinkedIn
// and comes to the front on hover.
export default function Proof() {
  return (
    <section
      aria-label="What people say about me"
      className="grid-band d-stage overflow-hidden"
      style={{ "--h": 520 } as React.CSSProperties}
    >
      <div className="d-frame">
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
                slot={slots[i]}
              />
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
