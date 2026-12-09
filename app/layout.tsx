import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Playfair_Display } from "next/font/google";
import { googleSiteVerification, links, seo, siteBanner, siteUrl } from "@/content/site";
import "./globals.css";

// Display serif (italic) for the logo, "experiences" and project titles.
const serif = Playfair_Display({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Ira Akbar",
    title: seo.title,
    description: seo.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  verification: googleSiteVerification
    ? { google: googleSiteVerification }
    : undefined,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ira Akbar",
  jobTitle: "Senior Product Designer",
  description: seo.description,
  url: siteUrl,
  image: `${siteUrl}/avatar-ira.webp`,
  email: "mailto:helloiraakbar@gmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "National Institute of Fashion Technology, Gandhinagar",
  },
  knowsAbout: ["Product design", "Conversational design", "Voice AI", "AI workflow design", "UX design"],
  worksFor: {
    "@type": "Organization",
    name: "Hunar AI",
    url: links.hunar,
  },
  sameAs: [links.linkedin, links.instagram, links.youtube],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* One scale for the whole layout, set before the first paint so nothing jumps on load:
            --s scales the 1280px desktop frame by whichever runs out first, the window's width or its
            height (the tallest pinned frame is 886px), so every section is the same size and always
            fits; --m scales the 393px phone frame (up to 560px wide); --vh is the window height. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;function f(){var w=d.clientWidth,h=d.clientHeight;d.style.setProperty("--s",String(Math.min(2,Math.max(0.6,Math.min(Math.max(w,1024)/1280,h/886)))));d.style.setProperty("--m",String(Math.min(w,560)/393));d.style.setProperty("--vh",String(h))}f();addEventListener("resize",f)})();`,
          }}
        />
      </head>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {siteBanner && (
          <p className="bg-ink px-4 py-3 text-center text-sm font-medium text-paper md:text-[15px]">{siteBanner}</p>
        )}
        {children}
      </body>
    </html>
  );
}
