import type { Metadata } from "next";
import "./globals.css";
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL } from "@/lib/site";
import { themeInitScript } from "@/lib/seasonalTheme";
import SeasonalOverlays from "@/components/seasonalOverlays";

// Tailwind exposes these as --font-display / --font-sans / --font-mono.
const display = Bricolage_Grotesque({
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

const sans = IBM_Plex_Sans({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-sans",
});

const mono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-mono",
});

const description =
  "I'm Lesedi Molemi, a software engineer living in Pretoria and working in Sandton. I build across the back end and front end of Capitec's Business Banking app, and write about what I build on the side.";

// Preview images come from opengraph-image.png / twitter-image.png in this folder.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Lesedi Molemi",
  description,
  openGraph: {
    title: "Lesedi Molemi",
    description,
    siteName: "Lesedi Molemi",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lesedi Molemi",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-theme is set by the inline script before first paint, so the server HTML
    // and the client attribute differ on purpose.
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-bg font-sans text-text">
        <SeasonalOverlays />
        <div className="relative z-10">{children}</div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
