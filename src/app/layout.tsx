import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";

import { siteUrl } from "@/data/portfolio";

import "./globals.css";

const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });

const title = "Muhammad Awais, full-stack developer";
const description =
  "Full-stack developer in Karachi. Follow real requests through my projects, from the interface to the database, with links to the code.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={schibsted.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
