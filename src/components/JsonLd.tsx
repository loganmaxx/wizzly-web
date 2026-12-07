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
      "Wizzly brings a macOS-style Dock with GPU Genie Effect & Spaces Switcher, Dynamic Island Notch with Media, Floating Karaoke Lyrics, Prayer Times, Live Mic/Camera Privacy Indicators, File Shelf, Clipboard History & Pomodoro, 4 Native Direct2D Desktop Widgets (Clock, Vinyl, Calendar, Memo), plus Alt+Space Spotlight to Windows 10 and Windows 11.",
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
      "macOS-style Auto-Adaptive Dock (Left, Bottom, or Right) with Direct3D11 VSync Genie Effect, Real-Time Internet Speed Indicator, Multi-Profile Browser Separation, Spaces Virtual Desktops Switcher (Win+D), Start Quick Link (Win+X), Smooth Slide Auto-Hide & Click-to-Minimize",
      "4 Native Win32 Direct2D Desktop Widgets: Depth Clock, Vinyl Turntable, Calendar with iCal (.ics) sync & Sticky Memo To-Do with Magnetic Snap",
      "Dynamic Island Notch with Custom Tab Order, Media Player (incl. Winamp, Spotify & Amazon Music), Manual Lyrics Picker, Floating Karaoke Lyrics Window, Prayer Times & Adhan Reminders, Live Mic Mute OSD & Camera/Mic Privacy Indicators, File Shelf, Clipboard History & Pomodoro Timer",
      "Alt + Space Spotlight Launcher, Control Center with Native Multi-Monitor Brightness (WMI + DDC/CI), Quick Energy Saver Toggle & Native Wi-Fi Radio Toggle, Dedicated Alerts & OSD Per-Category Toggles, optional Win-Key Launchpad trigger, Per-App Volume Mixer & Real-Time Do Not Disturb Sync",
      "11 Built-in Languages (EN, ID, MS, TR, 简体中文, 繁體中文, ES, PT-BR, UK, PL, VI) + Community Locales (locales/*.json), Dedicated Compact & Fullscreen Launchpad, Multi-Monitor Desktop Widgets, Notch & Dock Screen Space Reservation (AppBar), 120Hz–240Hz Dock Magnification & Win+1..0 Shortcuts",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
