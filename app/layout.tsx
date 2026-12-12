import type { Metadata, Viewport } from "next";
import { Caveat, Newsreader, Schibsted_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Three faces, each with one job:
 *   Schibsted Grotesk: headings and the name. Sturdy, a little newsy.
 *   Newsreader:        everything you read at length. A serif made for screens.
 *   Caveat:            the handwritten margin notes, and nothing else.
 */
const display = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

const body = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-body",
});

const hand = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-hand",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
  authors: [{ name: site.name }],
  creator: site.name,
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#1d3a2e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
