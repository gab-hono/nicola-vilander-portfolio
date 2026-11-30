import type { Metadata } from "next";
import { Rosarivo, Schibsted_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Rosarivo (Google Fonts, OFL): headings, work titles and the name in text form.
 * Chosen on 30 Nov to replace Enby Gertrude (Bye Bye Binary) with the closest open font
 * that needs no credit line. Regular only: do not add bold utilities to font-serif text.
 */
const rosarivo = Rosarivo({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-rosarivo",
  display: "swap",
});

/** Schibsted Grotesk: navigation, body text and labels. Chosen over Work Sans (30 Nov) to move away from the generic look. */
const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  // Real italics for the work titles set in _underscores_ inside body text (RichText).
  style: ["normal", "italic"],
  variable: "--font-schibsted-grotesk",
  display: "swap",
});

const TITLE = `${site.name} · Transdisciplinary Artist`;
const DESCRIPTION =
  "Chilean transdisciplinary artist, actress, director and researcher working across opera, theatre and artistic research.";

/**
 * The Open Graph image is app/opengraph-image.jpg (1200×630: the hero portrait, the hero's shade
 * and the name and roles, made with Rosarivo and Schibsted Grotesk on 30 Nov)
 * with its alt text in opengraph-image.alt.txt; Next.js adds the og:image tags from those files.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${rosarivo.variable} ${schibstedGrotesk.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}