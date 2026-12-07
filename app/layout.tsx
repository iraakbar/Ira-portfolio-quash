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
    <html lang="en" className={`${GeistSans.variable} ${serif.variable}`}>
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
