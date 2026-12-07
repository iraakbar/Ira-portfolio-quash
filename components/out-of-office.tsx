import Image from "next/image";
import { outOfOffice } from "@/content/home";

// The polaroid collage is one image cut from Ira's Figma export (its captions use Figma Hand,
// which isn't available on the web). Its grid band carries on past the 1280px frame.
export default function OutOfOffice() {
  return (
    <section aria-labelledby="ooo-heading" className="relative pt-20 lg:pt-0">
      <div
        aria-hidden="true"
        className="grid-band grid-band-ooo absolute inset-x-0 bottom-0 top-[452.5px] hidden min-[1281px]:block"
      />
      <div className="relative mx-auto max-w-[1280px]">
        <div className="px-4 text-center lg:h-[110px] lg:px-0">
          <h2
            id="ooo-heading"
            className="text-[16px] font-medium uppercase leading-[16px] text-zinc-500 lg:absolute lg:left-[calc(50%-29px)] lg:top-[42.4px] lg:-translate-x-1/2"
          >
            {outOfOffice.label}
          </h2>
          <p className="mt-4 text-[22px] leading-[28px] tracking-[-0.04em] text-zinc-900 tab:text-[28px] lg:absolute lg:left-[calc(50%-17.5px)] lg:top-[76.2px] lg:mt-0 lg:-translate-x-1/2 lg:whitespace-nowrap">
            {outOfOffice.title}
          </p>
        </div>
        <Image
          src="/home/out-of-office.webp"
          alt={outOfOffice.collageAlt}
          width={3840}
          height={2292}
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="mt-6 block h-auto w-full lg:mt-0"
        />
      </div>
    </section>
  );
}
