// Copy for the homepage built from Ira's Figma design (design/figma-draft.pdf).
// Placeholders in the design are filled from the existing site copy.

import { links } from "@/content/site";

export const hero = {
  lead: "Ira’s designing",
  // Cycles every 2.4 seconds; the first word is what the design shows and what screen readers hear.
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

// Left to right on the page; each card sits on top of the one before it (Krishna in front).
export const cardQuotes: CardQuote[] = [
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
  {
    name: "Krishna Khandelwal",
    role: ["Founder", "Hunar.ai"],
    quote: "Ira has a gift for turning a founder’s vision into something real: clear, compelling and ready to ship.",
    linkedin: "https://www.linkedin.com/in/krishna-khandelwal/",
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
  // Where the screenshot sits in the 345px-wide card on phones, from Ira's mobile frame.
  mobileImage: { left: number; top: number; width: number };
};

export const selectedWork: SelectedProject[] = [
  {
    meta: ["Voice AI / B2B", "Lead Designer", "2026"],
    title: "Hunar Voice AI",
    description: "A self-serve voice AI platform used by 1000+ Companies, as monthly calls grew from 3.1M to 11M.",
    linkLabel: "View Platform",
    href: "https://hunar.ai/sign-up",
    external: true,
    image: "/home/work/hunar-voice.webp",
    mobileImage: { left: 12.1, top: 204, width: 347.1 },
    imageAlt: "Hunar Voice campaign setup screen with the calling agent and campaign forecast",
    imageBox: { left: 494, top: 62, width: 674, height: 545 },
  },
  {
    meta: ["Fintech", "UX Designer", "2023"],
    title: "Kotak Neo App",
    description: "A chat assistant for stock and mutual fund investing that informed the beta launch.",
    linkLabel: "View Platform",
    href: "https://neo.kotaksecurities.com/",
    external: true,
    image: "/home/work/kotak-neo.webp",
    mobileImage: { left: 27.9, top: 219.4, width: 282.2 },
    imageAlt: "Kotak Neo SIP calculator and stock basket screens",
    imageBox: { left: 556, top: 63, width: 570, height: 529 },
  },
  {
    meta: ["Ecommerce / B2C", "Jr Designer", "2022"],
    title: "BLR Pulse",
    description:
      "After COVID, unplanned purchases at Bengaluru Airport fell from 25% to 14%. We brought the airport’s offers to flyers’ phones.",
    linkLabel: "View Case Study",
    href: "/case-studies/bial-pulse.pdf",
    external: true,
    image: "/home/work/blr-pulse.webp",
    mobileImage: { left: 64.3, top: 225, width: 216.8 },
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
    mobileImage: { left: 14.9, top: 246.2, width: 331.2 },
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
    mobileImage: { left: 21.8, top: 227.4, width: 354 },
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
  // Phones break the same copy into these lines (from Ira's mobile frame).
  mobileLines: [
    "Apart from design",
    "I’ve crafted *marketing* narratives, *fundraise*",
    "pitches, and even worked with *APIs* to deploy",
    "solutions for *enterprise* clients.",
  ],
  label: "The multiple hats I wear",
  // Two spreads, flipped with the arrows. Each page is one collage exported from Ira's Figma
  // (photos, tilts and shadows included), placed at its position in her reference (box px).
  spreads: [
    [
      {
        title: "Product Comms & Content",
        image: "/home/hats/product-comms.webp",
        alt: "Last Week with Neha newsletter: The Empty Classroom",
        box: { left: 80, top: 18.7, width: 369.5, height: 452.5 },
        captionX: 274,
      },
      {
        title: "Product Marketing & Events",
        image: "/home/hats/product-marketing.webp",
        alt: "Ira speaking at an event, a Hunar LinkedIn video, and the Autonomous AI HRs campaign",
        box: { left: 534, top: 56.6, width: 347.5, height: 418.5 },
        captionX: 685.5,
      },
    ],
    [
      {
        title: "Fundraise Narratives, Sales\nCollaterals and Demos",
        image: "/home/hats/fundraise-sales.webp",
        alt: "Sales slide on frontline workforce over a chart of growth in training and L&D budgets",
        box: { left: 112, top: 30.4, width: 325, height: 425 },
        captionX: 263.5,
      },
      {
        title: "API Workflows for Quick\nCommerce Ecosystem",
        image: "/home/hats/api-workflows.webp",
        alt: "Quick-commerce workflow flowchart with a dark store photo and a payouts app screen",
        box: { left: 526, top: 43, width: 332.5, height: 410.5 },
        captionX: 685,
      },
    ],
  ] as {
    title: string;
    image: string;
    alt: string;
    box: { left: number; top: number; width: number; height: number };
    captionX: number;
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
    // Words in *asterisks* turn red while the paragraph is highlighted.
    { lines: ["Disha was my attempt at democratising career", "guidance for *India’s frontline workforce.*"] },
    {
      lines: [
        "Before building it, I lived it.",
        "*Personally counselled* job seekers and validated",
        "the idea through a concierge MVP.",
      ],
    },
    {
      lines: ["Then I designed, coded and shipped a", "live product *using AI.*", "And took it to the world."],
      aside: "(Dont judge)",
    },
    {
      lines: ["Experimented with *marketing and distribution* to", "reach real users and that was realllly tough! 🤯"],
    },
  ],
  // Phones: the first three paragraphs with the line breaks from Ira's mobile frame (*red*).
  mobileParagraphs: [
    ["Disha was my attempt at", "democratising career guidance for", "*India's frontline workforce.*"],
    ["Before building it, I lived it.", "Personally counselled job seekers", "and validated the idea through a", "concierge MVP."],
    ["Then I *designed, coded and*", "*shipped* a live product using AI.", "And took it to the world."],
  ],
  cta: { label: "Try Disha", href: "https://disha.hunar.ai/" },
  // One page per scroll step for the paper stack. Blank until Ira redoes the images.
  pages: [
    { image: "/home/disha/page-1.webp", alt: "Notebook page: Disha's north star, matching job seekers with recruiters' ready jobs" },
    { image: "/home/disha/page-2.webp", alt: "Notebook page: How Might We sticky notes grouped by job seekers' problems" },
    { image: "/home/disha/page-3.webp", alt: "Disha's app giving CV feedback and taking a voice answer" },
    // The poster on this page sticks out 32px above the sheet.
    { image: "/home/disha/page-4.webp", alt: "Disha's LinkedIn poster and thank-you messages from the first candidates placed", bleedTop: 32 },
  ] as { image: string | null; alt: string; bleedTop?: number }[],
};
