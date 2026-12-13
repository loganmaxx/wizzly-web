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
    "Download Wizzly v0.1.8 (7.4 MB, recommended web installer) for Windows 10 & 11. Brings a Dynamic Island Notch with WASAPI 5-Band Audio Equalizer, Unified Calendar v2, Adhan Audio & Wellness Reminders, Left/Bottom/Right Liquid Glass Dock with Quiet Mode & Fullscreen Exceptions, 5 Native Direct2D Desktop Widgets (incl. Offline Prayer Times), Dedicated Launchpad, 11 languages, and upgraded Alt+Space Spotlight.",
  keywords: [
    "Wizzly",
    "Wizzly v0.1.8",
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
    title: "Wizzly v0.1.8 — Notch, Liquid Dock & Desktop Widgets for Windows",
    description:
      "Transform your Windows 10/11 desktop with Dynamic Island Notch + WASAPI 5-Band FFT Equalizer, Quiet Mode & Fullscreen Exceptions, Left/Bottom/Right Liquid Glass Dock, 5 Native Direct2D Widgets (incl. Offline Prayer Times), 11 languages & upgraded Alt+Space Spotlight (7.4 MB).",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Wizzly v0.1.8 — Notch, Liquid Dock, Desktop Widgets & Spotlight for Windows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wizzly v0.1.8 — Notch, Liquid Dock & Desktop Widgets for Windows",
    description:
      "Left/Bottom/Right Liquid Glass Dock with Quiet Mode & Genie Effect, Dynamic Island Notch + WASAPI Equalizer, 5 Direct2D Widgets (incl. Prayer Times), 11 languages & upgraded Alt+Space Spotlight for Windows 10/11 (7.4 MB).",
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
