// Copy for the homepage built from Ira's Figma design (design/figma-draft.pdf).
// Placeholders in the design are filled from the existing site copy.

import { links } from "@/content/site";

export const hero = {
  lead: "Ira’s designing",
  // Cycles every 2 seconds; the first word is what the design shows and what screen readers hear.
  words: ["experiences", "conversations", "products", "interfaces", "stories", "interactions", "workflows"],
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
  // Where the screenshot sits in the 1168 × 591 card on desktop, from Ira's frames
  // (natural size; the card clips anything past its edges).
  imageBox: { left: number; top: number; width: number; height: number };
};

export const selectedWork: SelectedProject[] = [
  {
    meta: ["Voice AI / B2B", "Lead Designer", "2026"],
    title: "Hunar Voice AI",
    description: "A self-serve voice AI platform used by 200+ users, as monthly calls grew from 3.1M to 11M.",
    linkLabel: "View Platform",
    href: "https://hunar.ai/sign-up",
    external: true,
    image: "/home/work/hunar-voice.webp",
    imageAlt: "Hunar Voice campaign setup screen with the calling agent and campaign forecast",
    imageBox: { left: 507, top: 59, width: 674, height: 545 },
  },
  {
    meta: ["Fintech", "UX Designer", "2023"],
    title: "Kotak Neo App",
    description: "A chat assistant for stock and mutual fund investing that informed the beta launch.",
    linkLabel: "Download App",
    href: "https://neo.kotaksecurities.com/",
    external: true,
    image: "/home/work/kotak-neo.webp",
    imageAlt: "Kotak Neo SIP calculator and stock basket screens",
    imageBox: { left: 556, top: 63, width: 570, height: 529 },
  },
  {
    meta: ["E-commerce / B2B", "Jr Designer", "2022"],
    title: "BLR Pulse App",
    description:
      "After COVID, unplanned purchases at Bengaluru Airport fell from 25% to 14%. We brought the airport’s offers to flyers’ phones.",
    linkLabel: "View Case Study",
    href: "/case-studies/bial-pulse.pdf",
    external: true,
    image: "/home/work/blr-pulse.webp",
    imageAlt: "BLR Pulse app home screen with flight status and rewards",
    imageBox: { left: 669, top: 6, width: 438, height: 586 },
  },
  {
    meta: ["Judiciary", "Sr Designer", "2023"],
    // Line break as in the design.
    title: "Judges Intelligence\nVirtual Assistant",
    description:
      "Judges at the Karnataka High Court had minutes per hearing. I designed an assistant that finds the exact section and the right version, fast.",
    linkLabel: "View Case Study",
    href: "/case-studies/jiva.pdf",
    external: true,
    image: "/home/work/jiva.webp",
    imageAlt: "JIVA legal research assistant showing an Act with its amendment history",
    imageBox: { left: 491, top: 35, width: 690, height: 555 },
  },
  {
    meta: ["Analytics / B2B", "Sr Designer", "2023"],
    title: "Apperture AI",
    description: "A spreadsheet-style way to query data that shaped the product’s next phase.",
    linkLabel: "View Case Study",
    href: "/case-studies/apperture.pdf",
    external: true,
    image: "/home/work/apperture.webp",
    imageAlt: "Apperture SQL editor with a spreadsheet view and an AI query prompt",
    imageBox: { left: 460, top: 15, width: 708, height: 585 },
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
  // Each spread is two notebook pages; the arrows flip between spreads. The first spread uses
  // sheets (story over a blank back sheet, flowchart with a photo); the rest are exports placed
  // as-is from Ira's reference.
  spreads: [
    [
      {
        title: "Neha’s Weekly Short Stories",
        image: "/home/hats/neha-empty-classroom.webp",
        alt: "Last Week with Neha: The Empty Classroom, a short story about a teaching job platform",
        backSheet: true,
      },
      {
        title: "API Workflows for Quick Commerce Ecosystem",
        image: "/home/hats/api-workflow.webp",
        alt: "Flowchart of voice agent calls for a quick-commerce trucking workflow",
        photo: { src: "/home/hats/blowhorn-truck.webp", alt: "A delivery truck with its lock and seal" },
      },
    ],
    [
      {
        title: "Demo Videos for Users",
        image: "/home/hats/demo-videos.webp",
        alt: "Hunar Voice tutorials playlist on YouTube",
        placed: true,
      },
      {
        title: "Release Comms",
        image: "/home/hats/release-comms.webp",
        alt: "On the Plate release email: Manage your team directly from dashboard",
        placed: true,
      },
    ],
    [
      {
        title: "Marketing Videos",
        image: "/home/hats/marketing-videos.webp",
        alt: "Hunar.AI LinkedIn video of Ira talking about conversations revealing signals",
        placed: true,
      },
      {
        title: "Sales Demos",
        image: "/home/hats/sales-demos.webp",
        alt: "A sales demo call with a shared spreadsheet",
        placed: true,
      },
    ],
    [
      {
        title: "Sales Pitches",
        image: "/home/hats/sales-pitches.webp",
        alt: "Sales pitch slide: Frontline workforce is business critical, with news clippings",
        placed: true,
      },
      {
        title: "Fundraise Narratives",
        image: "/home/hats/fundraise-narratives.webp",
        alt: "Fundraise slide charting growth in training and L&D budgets",
        placed: true,
      },
    ],
  ] as {
    title: string;
    image: string;
    alt: string;
    backSheet?: boolean;
    placed?: boolean;
    photo?: { src: string; alt: string };
  }[][],
};

export type Polaroid = {
  image: string;
  alt: string;
  href: string;
  // Frame position in the 1280 × 764 collage, from the Figma frame.
  left: number;
  top: number;
  rotate: number;
};

// In paint order (last is on top), as in the design.
export const polaroids: Polaroid[] = [
  {
    image: "/home/polaroids/mini-series.webp",
    alt: "Watch my mini-series: a still of Ira in a red top",
    href: "https://www.instagram.com/jhatpatmicrofilms/",
    left: 291.9,
    top: 43.4,
    rotate: 1.2,
  },
  {
    image: "/home/polaroids/ai-summit.webp",
    alt: "Recently at the AI Summit: Ira speaking on stage",
    href: "https://lnkd.in/p/g_XQPnjX",
    left: 499,
    top: 103.1,
    rotate: -2.72,
  },
  {
    image: "/home/polaroids/karaoke.webp",
    alt: "At my favourite karaoke bar: Ira singing",
    href: "https://www.instagram.com/so_iratated/",
    left: 70,
    top: 127.5,
    rotate: -5.29,
  },
  {
    image: "/home/polaroids/sketchbook.webp",
    alt: "My 55th hobby: a sketchbook page of headpiece drawings",
    href: links.instagram,
    left: 726.3,
    top: 140.5,
    rotate: 0,
  },
  {
    image: "/home/polaroids/pizza.webp",
    alt: "Hosting my 148th party: homemade pizzas on the table",
    // Chef Ranveer Brar's YouTube channel.
    href: "https://www.youtube.com/@ranveerbrar",
    left: 936.7,
    top: 37,
    rotate: 4.77,
  },
];

export const outOfOffice = {
  label: "Out of office",
  title: "Outside of work I am a freakin’ maniac!",
};

export const disha = {
  label: "Design? Product? Tech? GTM?",
  title: "My own little experiment in going from idea to market.",
  question: "What if everyone had a career counsellor?",
  // One entry per scroll step; each line is a line break as in the design.
  steps: [
    { lines: ["Disha was my attempt at democratising career", "guidance for India’s frontline workforce."] },
    {
      lines: [
        "Before building it, I lived it.",
        "Personally counselled job seekers and validated",
        "the idea through a concierge MVP.",
      ],
    },
    {
      lines: ["Then I designed, coded and shipped a live product", "using AI. And took it to the world."],
      aside: "(Dont judge)",
    },
    {
      lines: ["Experimented with marketing and distribution to", "reach real users and that was realllly tough! 🤯"],
    },
  ],
  cta: { label: "Try Disha", href: "https://disha.hunar.ai/" },
  // One page per scroll step for the paper stack.
  pages: [
    { image: "/home/disha/page-1.webp", alt: "Disha ad with a QR code, and thank-you messages from job seekers Ira counselled" },
    { image: "/home/disha/page-2.webp", alt: "How Might We board grouping job seeker problems into Disha features" },
    { image: "/home/disha/page-3.webp", alt: "Disha north star and 3-month plan diagrams" },
    { image: "/home/disha/page-4.webp", alt: "Disha app screen giving CV feedback with a voice reply" },
  ] as { image: string | null; alt: string }[],
};
