import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { WIZZLY_META } from "@/data/wizzlyData";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(WIZZLY_META.siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Wizzly — Dynamic Island Notch, macOS-style Dock, Widgets & Spotlight for Windows",
    template: "%s | Wizzly",
  },
  description:
    "Download Wizzly v1.0.1 (7.6 MB, recommended web installer) for Windows 10 & 11. Brings a Dynamic Island Notch, Native Direct2D Corner Toast, Word-by-Word Synced Lyrics, Left/Bottom/Right Liquid Glass Dock with Genie Effect & Show Desktop Edge Pill, 10 Native Direct2D Desktop Widgets (incl. Wizzly Workspace), Customizable iOS-Style Control Center, Wizzly Drop LAN transfer, 11 languages, Spotlight — plus Wizzly Pro with a 7-Day Free Trial (no credit card required, no charge when it ends).",
  keywords: [
    "Wizzly",
    "Wizzly v1.0.1",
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
    "Tauri Windows utility",
  ],
  authors: [{ name: "Adrian" }],
  creator: "Adrian",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: WIZZLY_META.siteUrl,
    siteName: "Wizzly",
    title: "Wizzly v1.0.1 — Notch, Liquid Dock, 10 Native Widgets & Wizzly Pro for Windows",
    description:
      "Transform your Windows 10/11 desktop with Dynamic Island Notch, Direct2D Corner Toast, Word-by-Word Lyrics, Liquid Glass Dock, 10 Native Direct2D Widgets incl. Wizzly Workspace, Customizable Control Center, Wizzly Drop & Wizzly Pro 7-Day Free Trial — no credit card required, zero charge when it ends (7.6 MB).",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Wizzly v1.0.1 — Notch, Liquid Dock, Desktop Widgets & Wizzly Pro for Windows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wizzly v1.0.1 — Notch, Liquid Dock, 10 Native Widgets & Wizzly Pro for Windows",
    description:
      "Dynamic Island Notch, Corner Toast, Word-by-Word Lyrics, Liquid Glass Dock, 10 Direct2D Widgets incl. Wizzly Workspace, Customizable Control Center, Wizzly Drop & Wizzly Pro 7-Day Free Trial (no card, no charge when expired) for Windows 10/11 (7.6 MB).",
    images: ["/images/og-cover.png"],
  },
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
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("wizzly_theme");if(t==="dark"){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased selection:bg-[#2878FF]/20 selection:text-[#101D36] dark:selection:bg-[#31C8FF]/25 dark:selection:text-[#F5F8FF]">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
