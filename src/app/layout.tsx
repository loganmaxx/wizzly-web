import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { WIZZLY_META } from "@/data/wizzlyData";

const jakarta = Plus_Jakarta_Sans({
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
    "Download Wizzly v0.1.6 (6.4 MB, recommended web installer) for Windows 10 & 11. Brings a Dynamic Island Notch with customizable tabs, Mic Mute OSD & Prayer Times, Left/Bottom/Right Liquid Dock with 120Hz–240Hz Genie Effect & Internet Speed indicator, Multi-Monitor Brightness (WMI + DDC/CI), Dedicated Launchpad, 4 Multi-Monitor Direct2D Desktop Widgets, 11 built-in languages, and Alt+Space Spotlight.",
  keywords: [
    "Wizzly",
    "Wizzly v0.1.6",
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
    title: "Wizzly v0.1.6 — Notch, Liquid Dock & Desktop Widgets for Windows",
    description:
      "Transform your Windows 10/11 desktop with Dynamic Island Notch, Left/Bottom/Right Liquid Glass Dock + 120Hz–240Hz Genie Effect, Live Internet Speed, Multi-Monitor Brightness, Dedicated Launchpad, 4 Multi-Monitor Direct2D Widgets, 11 languages & Alt+Space Spotlight (6.4 MB).",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Wizzly v0.1.6 — Notch, Liquid Dock, Desktop Widgets & Spotlight for Windows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wizzly v0.1.6 — Notch, Liquid Dock & Desktop Widgets for Windows",
    description:
      "Left/Bottom/Right macOS-style Dock with Genie Effect & Internet Speed, Dynamic Island Notch, Multi-Monitor Brightness, Dedicated Launchpad, 4 Direct2D Widgets, 11 languages & Spotlight Alt+Space for Windows 10/11 (6.4 MB).",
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
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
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
