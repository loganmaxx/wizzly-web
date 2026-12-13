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
      "macOS-style Auto-Adaptive Liquid Glass Dock (Left, Bottom, or Right) with Direct3D11 VSync Genie Effect, Per-App Quiet Mode & Fullscreen Exceptions, macOS-style Minimize-to-Tray Restore/Quit, Generic MDI Multi-Window Support, Auto-Fit Reserve Dock Space, Last-Active Focus (MRU), Full App Context Menu & Real-Time Internet Speed Indicator",
      "5 Native Win32 Direct2D Desktop Widgets: Depth Clock, Vinyl Turntable, Unified Calendar v2 (Multi-ICS, 16-Country National Holidays, Offline Hijri Dates & Event Editor), Sticky Memo To-Do & Offline Desktop Prayer Times Widget with Magnetic Snap",
      "Dynamic Island Notch with Real-Time WASAPI Loopback 5-Band FFT Equalizer, Custom Tab Order, Mini Calendar Side Panel & Up Next Pill, Media Player & Floating Karaoke Lyrics, Prayer Times with Built-in/Custom Adhan Audio Player, Wellness Reminders, Pomodoro Cycles + Auto-DND, Caps/Num Lock & Mic Mute OSD, Interactive Volume/Brightness OSD Sliders, File Shelf & Clipboard History",
      "Upgraded Alt + Space Spotlight Launcher with On-Demand Local File Search, Quick System Actions (2-Step Confirmation), Smart Unit/Timezone/Color/Currency Converters & Quick Capture to Memo/Pomodoro, plus Control Center with Native Multi-Monitor Brightness (WMI + DDC/CI), Quick Energy Saver & Native Wi-Fi Radio Toggle",
      "11 Built-in Languages (EN, ID, MS, TR, 简体中文, 繁體中文, ES, PT-BR, UK, PL, VI) + Community Locales (locales/*.json), Dedicated Compact & Fullscreen Launchpad, Multi-Monitor Stability Optimizations, 120Hz–240Hz Dock Magnification & Major Low-RAM/CPU Idle Optimizations",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
