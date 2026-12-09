import { contact } from "@/content/site";

// Dark footer from the Figma design (empty there), filled with the contact details.
export default function Footer() {
  return (
    <footer id="contact" className="bg-zinc-900 text-zinc-50">
      <div className="lg:d-stage" style={{ "--h": 406 } as React.CSSProperties}>
      <div className="mx-auto max-w-[1280px] px-[26px] pb-12 pt-16 lg:d-frame lg:max-w-none lg:px-[98px] lg:pb-12 lg:pt-[88px]">
        <h2 className="font-serif text-[30px] italic leading-[36px] tracking-[-0.04em] lg:text-[40px] lg:leading-[44px]">{contact.heading}</h2>
        <p className="mt-2 text-[14px] leading-[19px] tracking-[-0.04em] text-zinc-400 lg:mt-3 lg:text-[20px] lg:leading-[27px]">{contact.subline}</p>
        <a
          href={`mailto:${contact.email}`}
          className="mt-6 inline-block break-all border-b border-zinc-600 text-[16px] leading-[24px] tracking-[-0.03em] transition-colors hover:border-red hover:text-red lg:mt-8 lg:text-[24px] lg:leading-[34px]"
        >
          {contact.email}
        </a>
        <div className="mt-10 flex flex-col gap-5 text-[12px] leading-[17px] text-zinc-400 lg:mt-14 lg:flex-row lg:items-end lg:justify-between lg:gap-6 lg:text-[14px] lg:leading-normal">
          <div className="space-y-1">
            <p>{contact.signOff}</p>
            <p>{contact.copyright}</p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-3 font-medium uppercase">
            {contact.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-zinc-50"
                >
                  {social.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </div>
    </footer>
  );
}
