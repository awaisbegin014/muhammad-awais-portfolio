import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";

import { Sidebar } from "@/components/Sidebar";
import { SiteFooter } from "@/components/SiteFooter";
import { themeScript } from "@/data/theme";
import { owner, siteUrl, socialImage } from "@/data/portfolio";

import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const title = "Muhammad Awais, software developer & researcher";
const description =
  "Software developer in Karachi building full-stack products and applied AI systems, with current research in computer vision.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Muhammad Awais" },
  description,
  authors: [{ name: owner.name, url: siteUrl }],
  creator: owner.name,
  keywords: ["software developer", "full-stack developer", "applied AI", "computer vision", "Next.js", "Karachi"],
  openGraph: { title, description, url: "/", siteName: "Muhammad Awais", type: "website", locale: "en_US", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage.url] },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: owner.name,
  url: siteUrl,
  image: `${siteUrl}/profile.jpg`,
  jobTitle: "Software Developer",
  sameAs: [owner.github, owner.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "FAST-NUCES" },
  knowsAbout: ["Full-stack web development", "Applied artificial intelligence", "Computer vision", "Software engineering"],
};

// Lets the menu on phones sit clear of the home indicator.
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}
      data-scroll-behavior="smooth"
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-light"
        >
          Skip to content
        </a>
        <div className="lg:flex">
          <Sidebar />
          <main id="main-content" className="min-w-0 flex-1">
            {children}
          </main>
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
