import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Three families, three jobs, and no serif anywhere:
 *   Bricolage Grotesque -- display. Name, project titles, beat statements.
 *   Manrope             -- body copy.
 *   IBM Plex Mono       -- dates, stacks, table headers, system labels only.
 *
 * next/font self-hosts these and inlines the @font-face rules, so there is no
 * render-blocking request to fonts.googleapis.com on a page whose first frame
 * is the point.
 */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-body",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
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
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  authors: [{ name: site.name }],
  creator: site.name,
};

export const viewport: Viewport = {
  // Dark only. The scenes are lit for a black ground and there is no light
  // variant of the artwork, so offering one would be a promise the design
  // cannot keep.
  colorScheme: "dark",
  themeColor: "#08090b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
