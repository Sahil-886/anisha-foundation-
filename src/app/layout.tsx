import type { Metadata } from "next";
import { Newsreader, Mukta } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileStickyDonate from "@/components/MobileStickyDonate";
import { siteConfig } from "../../content/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "500"],
  variable: "--font-newsreader",
});

const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-mukta",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL("https://anishafoundation.org"),
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${mukta.variable}`}>
      <body className="flex flex-col min-h-screen relative">
        {/* Global Paper Grain Overlay */}
        <div className="fixed inset-0 pointer-events-none z-1 mix-blend-multiply opacity-[0.025]" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <filter id="paper-grain-filter">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#paper-grain-filter)" />
          </svg>
        </div>

        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <MobileStickyDonate />

        {/* Subtle Running Studio Watermark */}
        <div 
          className="fixed right-2 bottom-56 origin-bottom-right rotate-270 select-none pointer-events-none z-50 font-mono text-[9px] uppercase tracking-widest text-rose/30 hidden md:block"
          aria-hidden="true"
        >
          Studio Draft &copy; Sahil Devendra Makhamale
        </div>
      </body>
    </html>
  );
}
