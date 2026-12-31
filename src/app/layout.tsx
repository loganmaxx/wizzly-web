import type { Metadata } from "next";
import { Figtree, Gabarito, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { WIZZLY_META } from "@/data/wizzlyData";
import { homeMetadata } from "@/lib/homeMetadata";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
  display: "swap",
});

const gabarito = Gabarito({
  subsets: ["latin", "latin-ext"],
  variable: "--font-gabarito",
  display: "swap",
});

/** Only for Vietnamese and Ukrainian, see globals.css. */
const inter = Inter({
  subsets: ["latin", "cyrillic", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

/** The home page in English. Every other page sets its own title and description. */
const HOME = homeMetadata("en");

export const metadata: Metadata = {
  metadataBase: new URL(WIZZLY_META.siteUrl),
  title: {
    default: "Wizzly",
    template: "%s | Wizzly",
  },
  description: HOME.description,
  keywords: [
    "Wizzly",
    "Wizzly Pro",
    "Wizzly Microsoft Store",
    "Wizzly download",
    "Windows Dynamic Island",
    "Notch for Windows",
    "macOS Dock for Windows",
    "Windows Desktop Widgets",
    "Genie Effect Windows",
    "Windows 11 Dock",
    "Spotlight Windows",
    "Rust Windows app",
  ],
  authors: [{ name: "Adrian" }],
  creator: "Adrian",
  openGraph: HOME.openGraph,
  twitter: HOME.twitter,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: `/favicon.ico?v=${WIZZLY_META.version}`,
    apple: `/images/wizzly-icon.png?v=${WIZZLY_META.version}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${figtree.variable} ${gabarito.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("wizzly_theme");if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased selection:bg-[#1557E6]/25">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
