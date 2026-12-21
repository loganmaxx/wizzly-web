import { WIZZLY_META } from "@/data/wizzlyData";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: WIZZLY_META.name,
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "UtilitiesApplication",
    softwareVersion: WIZZLY_META.version,
    fileSize: WIZZLY_META.installerSize,
    description:
      "Wizzly v1.0.1 brings a macOS-style Liquid Glass Dock with GPU Genie Effect, Show Desktop Edge Pill & Spaces Switcher, Dynamic Island Notch with Word-by-Word Lyrics, Direct2D Corner Toast, Wizzly Drop LAN transfer, 10 Native Direct2D Desktop Widgets (including Wizzly Workspace), Customizable iOS-Style Control Center, Alt+Space Spotlight, and optional Wizzly Pro with a 7-Day Free Trial (no credit card required, no charge when expired) to Windows 10 and Windows 11.",
    url: WIZZLY_META.siteUrl,
    downloadUrl: WIZZLY_META.downloadUrl,
    sameAs: [WIZZLY_META.githubUrl, WIZZLY_META.msStoreUrl],
    image: `${WIZZLY_META.siteUrl}/images/wizzly-icon.png`,
    author: {
      "@type": "Person",
      name: "Adrian",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "macOS-style Auto-Adaptive Liquid Glass Dock (Left, Bottom, or Right) with Direct3D11 VSync Genie Effect, Per-App Quiet Mode & Fullscreen Exceptions, Keyboard Layout Switcher, Generic MDI Multi-Window Support, Auto-Fit Reserve Dock Space & Real-Time Internet Speed Indicator",
      "10 Native Win32 Direct2D Desktop Widgets (0 WebView2): Wizzly Workspace (Lite Free & Full Pro with Kanban Board), iOS Tall & Samsung One UI Adaptive Depth Clock with Floating Live Customizer, Clock Card (3 layouts), Vinyl Turntable, Unified Calendar v2, Notes/Memo v2, Offline Prayer Times, System Monitor, Offline World Clock & Weather",
      "Dynamic Island Notch & Native Direct2D Corner Toast Notifications with Word-by-Word Synced Lyrics (LyricsPlus + LRCLIB, Smooth Sweep & Word Pop), 3-Slot Idle Notch Customizer & Empty Notch Mode, WASAPI 5-Band FFT Audio Equalizer, Wizzly Drop Local Wi-Fi File Transfer, File Shelf, Clipboard History & Pomodoro",
      "Upgraded Alt + Space Spotlight Launcher with On-Demand Local File Search, Quick System Actions, Smart Converters & Quick Capture, plus Instant TrySuspend Launchpad & Control Center with Multi-Monitor Brightness",
      "Wizzly Pro with 7-Day Free Trial (No Credit Card Required, No Auto-Charge When Expired): Simultaneous Multi-Monitor Dock & Dynamic Island, macOS-Style Top Menu Bar, Window Tiling Manager, 1-Click Workspaces, Dock App Folders, Offline Notch Quick Convert & Pro Theme Studio",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
