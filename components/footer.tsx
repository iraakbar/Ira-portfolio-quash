import { contact } from "@/content/site";

// Dark footer from the Figma design (empty there), filled with the contact details.
export default function Footer() {
  return (
    <footer id="contact" className="bg-zinc-900 text-zinc-50">
      <div className="mx-auto max-w-[1280px] px-4 pb-12 pt-20 lg:min-h-[406px] lg:px-[98px] lg:pt-[88px]">
        <h2 className="font-serif text-[40px] italic leading-[44px] tracking-[-0.035em]">{contact.heading}</h2>
        <p className="mt-3 text-[20px] leading-[27px] tracking-[-0.04em] text-zinc-400">{contact.subline}</p>
        <a
          href={`mailto:${contact.email}`}
          className="mt-8 inline-block break-all border-b border-zinc-600 text-[24px] leading-[34px] tracking-[-0.03em] transition-colors hover:border-red hover:text-red tab:text-[28px]"
        >
          {contact.email}
        </a>
        <div className="mt-14 flex flex-col gap-6 text-[14px] text-zinc-400 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <p>{contact.signOff}</p>
            <p>{contact.copyright}</p>
          </div>
          <ul className="flex flex-wrap gap-5 font-medium uppercase">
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
    </footer>
  );
}
