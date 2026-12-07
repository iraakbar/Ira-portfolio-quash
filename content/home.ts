// Copy for the homepage built from Ira's Figma design (design/figma-draft.pdf).
// Placeholders in the design are filled from the existing site copy.

import { links } from "@/content/site";

export const hero = {
  lead: "Ira’s designing",
  word: "experiences",
  sub: "Across languages, literacy levels and mediums.",
  previously: "previously,",
  roleBefore: "Founding Product Designer @ ",
  roleCompany: "Hunar.ai",
  roleHref: links.hunar,
  focus: "Building Conversational AI at Scale",
};

export const proof = {
  lead: "Over the last 5 years",
  // "0-1 products" is set in red.
  line1: "I’ve designed, built and shipped",
  line2Before: "(and even sold) ",
  line2Red: "0-1 products",
  line2After: ".",
  kind: "People have really kind words to say about me! :)",
};

// Short verbatim excerpts so each quote fits on a card.
export type CardQuote = { name: string; role: string[]; quote: string; linkedin: string };

export const cardQuotes: CardQuote[] = [
  {
    name: "Krishna Khandelwal",
    role: ["Founder", "Hunar.ai"],
    quote: "Ira has a gift for finding the story in all of it and making it clear and compelling.",
    linkedin: "https://www.linkedin.com/in/krishna-khandelwal/",
  },
  {
    name: "Himanshu Kalra",
    role: ["Co-founder", "Parallel"],
    quote:
      "You can trust her to care about the product as a whole and do what it takes to move it forward.",
    linkedin: "https://www.linkedin.com/in/hkalra1/",
  },
  {
    name: "Ayush Srivastava",
    role: ["Founder", "Quash"],
    quote: "She’s observant, asks sharp questions, and picks up on details that are easy to overlook.",
    linkedin: "https://www.linkedin.com/in/ayushshrivastavaa/",
  },
];

export type SelectedProject = {
  meta: string[];
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  // External links open in a new tab.
  external: boolean;
  image: string;
  imageAlt: string;
};

export const selectedWork: SelectedProject[] = [
  {
    meta: ["Voice AI / B2B", "Lead Designer", "2026"],
    title: "Hunar Voice AI",
    description: "A self-serve voice AI platform used by 200+ users, as monthly calls grew from 3.1M to 11M.",
    linkLabel: "View Platform",
    href: "https://hunar.ai/sign-up",
    external: true,
    image: "/home/hunar-voice-ui.webp",
    imageAlt: "Hunar Voice campaign setup screen with the calling agent and campaign forecast",
  },
  {
    meta: ["Conversational AI", "Forward Deployed Designer", "2026"],
    title: "Voice AI for Construction Workers",
    description: "When apps are a barrier, conversation becomes the interface.",
    linkLabel: "Case Study",
    href: "/coming-soon",
    external: false,
    image: "/work/conversational-design.webp",
    imageAlt: "Voice recruiter conversation flow for construction workers",
  },
  {
    meta: ["AI Hiring / B2B", "Lead Designer", "2025"],
    title: "Hunar Connect",
    description: "Making complex hiring workflows easier to run, used by 50+ clients.",
    linkLabel: "Case Study",
    href: "/coming-soon",
    external: false,
    image: "/work/hunar-connect.webp",
    imageAlt: "Hunar Connect hiring CRM",
  },
  {
    meta: ["Legal AI", "Product Designer", "2023"],
    title: "JIVA",
    description: "Designing for a courtroom where every minute counts.",
    linkLabel: "Case Study",
    href: "/case-study/jiva",
    external: true,
    image: "/work/jiva.webp",
    imageAlt: "JIVA legal research assistant interface",
  },
];

export const hats = {
  leadIn: "Apart from design",
  // Words in red are wrapped in *asterisks*.
  body: [
    "I’ve crafted *marketing* narratives, *fundraise* pitches, and even",
    "worked with *APIs* to deploy solutions for *enterprise* clients.",
  ],
  label: "The multiple hats I wear",
  // Each spread is two notebook pages. Images are still to come from Ira.
  spreads: [
    [
      { title: "Neha’s Weekly Short Stories", image: null as string | null },
      { title: "API Workflows for Quick Commerce Ecosystem", image: null as string | null },
    ],
  ],
};

export const outOfOffice = {
  label: "Out of office",
  title: "Outside of work I am a freakin’ maniac!",
  collageAlt:
    "Polaroids: singing at my favourite karaoke bar, a still from my mini-series, speaking at the AI Summit, a page from my sketchbook (my 55th hobby), and the food from my 148th party.",
};
