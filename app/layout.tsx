import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { ArrowUp } from "@/components/icons";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Newsreader at display sizes for headings (its optical sizing gives the
 * higher-contrast cut the mockup's serif has), Inter for everything else.
 */
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, title: site.title, description: site.description, siteName: site.name },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
  authors: [{ name: site.name }],
  creator: site.name,
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: "#0d1727",
};

// Runs before first paint so a visitor who chose light never sees a dark flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <footer className="footer">
          <div className="container footer__inner">
            <p className="footer__name">
              <span>{site.name}</span>
              <small>&copy; 2026. All rights reserved.</small>
            </p>
            <ul className="footer__links">
              <li>
                <a href={site.github}>GitHub</a>
              </li>
              <li>
                <a href={site.linkedin}>LinkedIn</a>
              </li>
              <li>
                <a href={site.resume}>Resume</a>
              </li>
            </ul>
            <a className="to-top" href="#top" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
