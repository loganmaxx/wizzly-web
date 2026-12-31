import type { Lang, LocalizedString } from "@/lib/i18n";
export type { Lang };

/**
 * Before publishing 1.1.0: upload the final installer to GitHub Releases, then
 * update releaseDate, installerSize and sha256 here from that exact file.
 */
export const WIZZLY_META = {
  name: "Wizzly",
  version: "1.1.0",
  releaseDate: "2026-12-29",
  installerFile: "Wizzly_1.1.0_x64-setup.exe",
  installerSize: "9.0 MB",
  binarySize: "23.1 MB",
  sha256: "51c7b010b08fa230f097758df4eb4759aefdea5bb1dbe8cb216a489267cf0d77",
  osSupport: "Windows 10 (1903+) & Windows 11 (64-bit)",
  engine: "Rust + Direct2D",
  downloadUrl:
    "https://github.com/loganmaxx/wizzly/releases/download/v1.1.0/Wizzly_1.1.0_x64-setup.exe",
  msStoreUrl:
    "https://apps.microsoft.com/detail/9P55JHTK8K8K?hl=en-us&gl=ID&ocid=pdpshare",
  msStoreProductId: "9P55JHTK8K8K",
  releaseUrl: "https://github.com/loganmaxx/wizzly/releases/tag/v1.1.0",
  githubUrl: "https://github.com/loganmaxx/wizzly",
  siteUrl: "https://wizzly.web.id",
  donation: {
    paypalUrl: "https://paypal.me/adrn87",
    binancePayId: "977044132",
    qrisImage: "/images/qris.png",
    codeSigningGoal: {
      raisedUsd: 12,
      targetUsd: 200,
    },
    contact: {
      telegramHandle: "@ntpsbl",
      telegramUrl: "https://t.me/ntpsbl",
      threadsHandle: "@adrianageng7",
      threadsUrl: "https://www.threads.com/@adrianageng7",
      email: "support@wizzly.web.id",
      discordUsername: "funblue",
      formSubmitEndpoint: "https://formsubmit.co/ajax/support@wizzly.web.id",
      formSubmitStandardEndpoint: "https://formsubmit.co/support@wizzly.web.id",
    },
  },
};

export interface CoffeeTier {
  id: string;
  cups: number;
  label: LocalizedString;
  idrText: string;
  usdText: string;
  tagline: LocalizedString;
  recommended?: boolean;
}

export type DonationChannel = "qris" | "paypal" | "binance" | "feedback";
export type SupporterFeatureStatus = "reviewing" | "planned" | "in-progress" | "shipped";

export interface SupporterWallItem {
  id: string;
  name: string;
  tierLabel: LocalizedString;
  amountText?: string;
  channel: DonationChannel;
  date: string;
  message: string;
  featureRequest?: string;
  featureArea?: string;
  featureStatus?: SupporterFeatureStatus;
  devReply?: {
    author: string;
    date: string;
    message: string;
  };
}

/**
 * Verified Supporter Wall & Feature Requests.
 * Add verified donor messages, feature requests, and your developer replies here
 * after receiving confirmation via Email, Telegram (@ntpsbl), or Discord (funblue).
 */
export const SUPPORTER_WALL_ITEMS: SupporterWallItem[] = [
  {
    id: "seed-jamal",
    name: "Jamal",
    tierLabel: { id: "2 Kopi", en: "2 Coffees" },
    amountText: "$5",
    channel: "paypal",
    date: "2026-12-01",
    message: "Supported via PayPal",
  },
  {
    id: "seed-raka",
    name: "Raka",
    tierLabel: { id: "2 Kopi", en: "2 Coffees" },
    amountText: "$5",
    channel: "paypal",
    date: "2026-12-01",
    message: "Supported via PayPal",
  },
  {
    id: "seed-anon-1",
    name: "Anonymous",
    tierLabel: { id: "1 Kopi", en: "1 Coffee" },
    amountText: "Rp 15rb",
    channel: "qris",
    date: "2026-12-01",
    message: "Supported via QRIS",
  },
  {
    id: "seed-anon-2",
    name: "Anonymous",
    tierLabel: { id: "1 Kopi", en: "1 Coffee" },
    amountText: "Rp 15rb",
    channel: "qris",
    date: "2026-12-01",
    message: "Supported via QRIS",
  },
];

export const COFFEE_TIERS: CoffeeTier[] = [
  {
    id: "one-coffee",
    cups: 1,
    label: {
      id: "1 Kopi",
      en: "1 Coffee",
      ms: "1 Kopi",
      tr: "1 Kahve",
      "zh-cn": "1 杯咖啡",
      "zh-hant": "1 杯咖啡",
      es: "1 Café",
      "pt-br": "1 Café",
      uk: "1 кава",
      pl: "1 Kawa",
      vi: "1 Ly cà phê",
    },
    idrText: "Rp 15rb",
    usdText: "$3",
    tagline: {
      id: "Bensin ngoding malam",
      en: "Fuel a coding session",
      ms: "Tenaga sesi koding",
      tr: "Kodlama seansına destek",
      "zh-cn": "助力深夜编码",
      "zh-hant": "助力深夜編碼",
      es: "Impulsa una sesión de código",
      "pt-br": "Energia para programar",
      uk: "Заряд для нічного кодингу",
      pl: "Paliwo na sesję kodowania",
      vi: "Tiếp sức phiên viết code",
    },
  },
  {
    id: "two-coffees",
    cups: 2,
    label: {
      id: "2 Kopi",
      en: "2 Coffees",
      ms: "2 Kopi",
      tr: "2 Kahve",
      "zh-cn": "2 杯咖啡",
      "zh-hant": "2 杯咖啡",
      es: "2 Cafés",
      "pt-br": "2 Cafés",
      uk: "2 кави",
      pl: "2 Kawy",
      vi: "2 Ly cà phê",
    },
    idrText: "Rp 30rb",
    usdText: "$5",
    tagline: {
      id: "Bantu fix bug & fitur baru",
      en: "Help ship fixes & features",
      ms: "Bantu baiki pepijat & ciri baharu",
      tr: "Hata düzeltme ve yeni özelliklere destek",
      "zh-cn": "助力修复 Bug 与开发新功能",
      "zh-hant": "助力修復 Bug 與開發新功能",
      es: "Ayuda a lanzar mejoras",
      "pt-br": "Ajude a lançar melhorias",
      uk: "Допомога з фіксами та фічами",
      pl: "Pomóż wydawać poprawki i funkcje",
      vi: "Giúp sửa lỗi & ra tính năng mới",
    },
    recommended: true,
  },
  {
    id: "big-support",
    cups: 5,
    label: {
      id: "Dukungan Penuh",
      en: "Big Support",
      ms: "Sokongan Penuh",
      tr: "Büyük Destek",
      "zh-cn": "大力支持",
      "zh-hant": "大力支持",
      es: "Gran Apoyo",
      "pt-br": "Grande Apoio",
      uk: "Велика підтримка",
      pl: "Duże Wsparcie",
      vi: "Ủng hộ lớn",
    },
    idrText: "Rp 100rb",
    usdText: "$15",
    tagline: {
      id: "Dukung penuh solo dev",
      en: "Keep Wizzly updated",
      ms: "Pastikan Wizzly terus dikemas kini",
      tr: "Wizzly'nin güncel kalmasını sağla",
      "zh-cn": "支持独立开发者持续更新",
      "zh-hant": "支持獨立開發者持續更新",
      es: "Mantén Wizzly actualizado",
      "pt-br": "Mantenha o Wizzly atualizado",
      uk: "Підтримка регулярних оновлень",
      pl: "Wspieraj regularne aktualizacje",
      vi: "Giữ Wizzly luôn được cập nhật",
    },
  },
];

export interface ReleaseNoteItem {
  title: LocalizedString;
  detail: LocalizedString;
}

export interface ReleaseNotes {
  version: string;
  date: string;
  withdrawn?: boolean;
  notice?: {
    tone: "warning" | "info";
    title: LocalizedString;
    detail: LocalizedString;
  };
  summary: LocalizedString;
  added: ReleaseNoteItem[];
  changed: ReleaseNoteItem[];
  fixed: ReleaseNoteItem[];
}

export const RELEASE_NOTES_V110: ReleaseNotes = {
  version: "1.1.0",
  date: WIZZLY_META.releaseDate,
  summary: {
    id: "Semua jendela Wizzly kini digambar dengan Rust dan Direct2D, tanpa WebView2.",
    en: "Every Wizzly window is now drawn with Rust and Direct2D, without WebView2.",
  },
  added: [
    {
      title: { id: "Tampilan native di semua jendela", en: "Every window is native" },
      detail: {
        id: "Dock, Notch, bilah atas, Pengaturan, Spotlight, dan Launchpad kini digambar dengan Rust dan Direct2D. WebView2 tidak dipakai lagi. Pengaturan dan susunan menunya tetap sama.",
        en: "The Dock, Notch, top bar, Settings, Spotlight, and Launchpad are now drawn with Rust and Direct2D. WebView2 is gone. Your settings and the menu layout stay the same.",
      },
    },
    {
      title: { id: "Control Center yang bisa disusun", en: "A Control Center you can arrange" },
      detail: {
        id: "Geser kotaknya untuk memindahkan dan tarik sisinya untuk mengubah ukuran. Isinya menyesuaikan dengan ukuran kotak.",
        en: "Drag a tile to move it and pull its edge to resize it. What it shows adapts to its size.",
      },
    },
    {
      title: { id: "Widget Kebiasaan", en: "Habit widget" },
      detail: {
        id: "Hewan piksel yang menetas dan tumbuh selama kebiasaanmu dijaga. Gratis untuk 3 kebiasaan, dan sampai 12 dengan Pro.",
        en: "A pixel pet that hatches and grows while you keep your habits. Free for 3 habits, and up to 12 with Pro.",
      },
    },
    {
      title: { id: "Widget Foto", en: "Photo widget" },
      detail: {
        id: "Foto di desktop yang berganti saat diklik, tiap jam, atau tiap hari. Gaya Kartu dan Tumpukan gratis, sedangkan Kamera instan dan Photobooth untuk Pro.",
        en: "Photos on your desktop that change on click, every hour, or every day. Card and Pile are free, Instant camera and Photobooth are for Pro.",
      },
    },
    {
      title: { id: "Widget Agenda Kerja (Pro)", en: "Work Agenda widget (Pro)" },
      detail: {
        id: "Acara berikutnya, garis waktu hari ini, atau seminggu kerja, lengkap dengan tombol Gabung untuk Zoom, Meet, dan Teams.",
        en: "The next event, today's timeline, or the work week, with a Join button for Zoom, Meet, and Teams.",
      },
    },
    {
      title: { id: "Dock Pro (Pro)", en: "Dock Pro (Pro)" },
      detail: {
        id: "Dock kedua yang terbagi menjadi beberapa pulau dan bisa kamu susun sendiri, dengan modul musik, jam, agenda, dan timer.",
        en: "A second Dock made of islands you arrange yourself, with music, clock, agenda, and timer modules.",
      },
    },
    {
      title: { id: "Lirik layar penuh", en: "Full-screen lyrics" },
      detail: {
        id: "Gaya Sampul gratis menampilkan sampul dan lirik. Gaya Poster untuk Pro menggerakkan tiap kata.",
        en: "The free Cover style shows the album art and lyrics. The Poster style for Pro animates every word.",
      },
    },
    {
      title: { id: "Salin teks dari layar", en: "Copy text from the screen" },
      detail: {
        id: "Tekan Alt + Shift + T, lalu pilih area di gambar, video, atau PDF. Teksnya dibaca di PC-mu tanpa internet.",
        en: "Press Alt + Shift + T and select an area of an image, video, or PDF. The text is read on your PC, without internet.",
      },
    },
    {
      title: { id: "Gaya Alt + Tab dari Wizzly", en: "Wizzly styles for Alt + Tab" },
      detail: {
        id: "Pilih gaya Busur atau Lengkung di Pengaturan. Bawaan Windows tetap dipakai sampai kamu menggantinya.",
        en: "Choose Arc or Curve in Settings. The Windows switcher stays until you change it.",
      },
    },
    {
      title: { id: "Hot Corners (Pro)", en: "Hot Corners (Pro)" },
      detail: {
        id: "Arahkan mouse ke sudut layar untuk membuka Spotlight, mengunci PC, menampilkan desktop, dan aksi lain.",
        en: "Move the mouse to a screen corner to open Spotlight, lock the PC, show the desktop, and more.",
      },
    },
    {
      title: { id: "Pintasan bisa diganti", en: "Shortcuts you can change" },
      detail: {
        id: "Sembilan pintasan global bisa dimatikan atau direkam ulang satu per satu, dengan peringatan kalau bentrok.",
        en: "Nine global shortcuts can be turned off or recorded again one by one, with a warning when two clash.",
      },
    },
  ],
  changed: [
    {
      title: { id: "Ukuran widget bebas", en: "Widgets resize freely" },
      detail: {
        id: "Tarik sisi atau sudut widget berkartu. Isinya menyesuaikan, dan garis bantu memudahkan menyejajarkannya.",
        en: "Pull the side or corner of any card widget. Its content adapts, and a guide helps you line widgets up.",
      },
    },
    {
      title: { id: "Wizzly Drop lebih tahan putus", en: "Wizzly Drop recovers from dropouts" },
      detail: {
        id: "Kiriman bisa dijeda dan dicoba lagi. Kalau Wi-Fi putus, kiriman lanjut dari titik terakhir.",
        en: "Transfers can be paused and retried. If Wi-Fi drops, they continue from where they stopped.",
      },
    },
    {
      title: { id: "Kalender dan notifikasi dirombak", en: "Calendar and notifications reworked" },
      detail: {
        id: "Notifikasi bisa diklik untuk membuka chat atau aplikasinya, dan pesan dari aplikasi yang sama ditumpuk.",
        en: "Click a notification to open its chat or app. Messages from the same app are stacked.",
      },
    },
    {
      title: { id: "Pemakaian RAM dikurangi", en: "Lower memory use" },
      detail: {
        id: "Widget, bilah atas, menu, Spotlight, dan Launchpad berbagi satu perangkat grafis. Dulu tiap jendela punya sendiri.",
        en: "Widgets, the top bar, menus, Spotlight, and Launchpad share one graphics device. Each window used to have its own.",
      },
    },
  ],
  fixed: [
    {
      title: { id: "Notifikasi di Notch lebih cepat", en: "Faster notifications in the Notch" },
      detail: {
        id: "Dulu bisa terlambat sampai 10 detik. Notifikasi yang datang bersamaan kini tampil bergantian.",
        en: "They could arrive up to 10 seconds late. Notifications that arrive together now take turns.",
      },
    },
    {
      title: { id: "Banner Windows tidak ikut muncul", en: "Windows banners stay hidden" },
      detail: {
        id: "Banner aslinya kadang tetap tampil walau sudah disembunyikan. Sekarang tidak lagi.",
        en: "The original banners sometimes appeared even when hidden. They no longer do.",
      },
    },
    {
      title: { id: "Dock dan taskbar tidak bertumpuk saat PC menyala", en: "Dock and taskbar no longer overlap at startup" },
      detail: {
        id: "Dock menunggu sampai taskbar benar-benar hilang, lalu keduanya bertukar sekali.",
        en: "The Dock waits until the taskbar is gone, then they swap once.",
      },
    },
    {
      title: { id: "Lirik lebih pas dengan lagunya", en: "Lyrics match the song better" },
      detail: {
        id: "Wizzly membandingkan beberapa sumber dan memilih waktu yang cocok dengan rekaman yang diputar.",
        en: "Wizzly compares several sources and picks the timing that fits the recording you are playing.",
      },
    },
    {
      title: { id: "Terjemahan dilengkapi", en: "More complete translations" },
      detail: {
        id: "Teks yang masih berbahasa Inggris di sembilan bahasa sudah diterjemahkan.",
        en: "Text that was still in English in nine languages has been translated.",
      },
    },
  ],
};

export const RELEASE_NOTES_V101: ReleaseNotes = {
  version: "1.0.1",
  date: "2026-12-21",
  summary: {
    id: "Wizzly v1.0.1 menghadirkan Widget Desktop baru Wizzly Workspace (Lite Gratis & Full Pro dengan Mini Kanban Board), Control Center kustomisasi ala iOS (Editable Quick Tiles + Mobile Hotspot & Night Light), tombol Show Desktop 1-klik di ujung Dock, tab sidebar Kesehatan khusus, Backup & Impor pengaturan lengkap untuk migrasi Microsoft Store ↔ Web, tampilan Device ID + Aktivasi via Browser, serta berbagai peningkatan reliabilitas lisensi, Snipping Tool, lirik YouTube Music, & kompatibilitas jendela GPUI/Electron.",
    en: "Wizzly v1.0.1 introduces the new Wizzly Workspace desktop widget (Lite Free & Full Pro with Mini Kanban Board), a customizable iOS-style Control Center (Editable Quick Tiles + Mobile Hotspot & Night Light), a 1-click Show Desktop edge pill on the Dock, a dedicated Health sidebar tab, full Settings Backup & Import for Microsoft Store ↔ Web migration, Device ID copy row + Activate via Browser fallback, and major reliability fixes for licensing, Snipping Tool, YouTube Music lyrics, and GPUI/Electron windows.",
  },
  added: [
    {
      title: {
        id: "Widget Desktop Baru Wizzly Workspace (Workspace Lite Gratis & Workspace Full Pro)",
        en: "New Wizzly Workspace Desktop Widget (Workspace Lite Free & Workspace Full Pro)",
      },
      detail: {
        id: "Widget desktop native Direct2D split-pane untuk tugas & catatan dalam 3 tema (Glass, Obsidian, Paper) dan 3 ukuran (Compact, Default, Wide). Gratis (Lite) mendapat tampilan modern setara Pro (Tasks + Notes + 2 folder + ekspor .md), sedangkan Wizzly Pro membuka ∞ folder proyek, label Prioritas (Urgent / High / Normal), Deadline & indikator Overdue, tab Board (Mini Kanban To Do → In Progress → Done), serta ekspor .csv — tersinkronisasi live dengan editor Workspace Studio.",
        en: "Native Direct2D split-pane business tasks & notes widget in 3 themes (Glass, Obsidian, Paper) and 3 sizes (Compact, Default, Wide). Free (Lite) gets the modern Pro-grade UI (Tasks + Notes + 2 project folders + .md export), while Wizzly Pro unlocks unlimited project folders, Priority badges (Urgent / High / Normal), Due dates & Overdue highlights, an interactive desktop Board (Mini Kanban To Do → In Progress → Done), and .csv export — synced live with the dedicated Workspace Studio editor.",
      },
    },
    {
      title: {
        id: "Control Center Kustomisasi ala iOS/HP (Editable Quick Tiles + Mobile Hotspot, Night Light, & Focus/DND, 100% Free)",
        en: "Customizable iOS-Style Control Center (Editable Quick Tiles + Mobile Hotspot, Night Light, & Focus/DND, 100% Free)",
      },
      detail: {
        id: "Menambahkan toggle Mobile Hotspot native Windows (dengan jumlah perangkat tersambung, otomatis tersembunyi di PC desktop LAN-only), toggle Night Light native, serta aksi 1-klik Screenshot, Clipboard, Show Desktop, dan Lock PC. Kartu Energy Saver tunggal diganti grid 2 kolom adaptif dengan tombol Atur Kontrol untuk menghapus, mengurutkan, menambah dari 8 kontrol tersedia, atau reset default — sinkron antara Dock bawah dan Top Menu Bar Pro.",
        en: "Adds native Windows Mobile Hotspot toggle with live connected-device count (auto-hidden on LAN-only desktop PCs), native Night Light toggle, plus 1-click Screenshot, Clipboard, Show Desktop, and Lock PC actions. Replaces the single Energy Saver card with an adaptive 2-column quick-tile grid and an interactive Edit Controls mode to remove, reorder, add from 8 available controls, or reset to defaults — persisted and synced across both the bottom Dock and Pro Top Menu Bar.",
      },
    },
    {
      title: {
        id: "Tombol Show Desktop 1-Klik di Ujung Dock (100% Free)",
        en: "1-Click Show Desktop Edge Pill on Dock (100% Free)",
      },
      detail: {
        id: "Garis tipis kaca minimalis di ujung kanan Dock (mendatar di Dock vertikal) untuk Win + D dengan fallback UIPI agar tetap bekerja meski jendela Administrator sedang aktif, lengkap dengan toggle opsional di Settings → Dock → Extras.",
        en: "Minimalist glass vertical edge strip on the right end of the Dock (horizontal on vertical Docks) that triggers Win + D with UIPI fallback so it works even when an elevated Administrator window is focused, with an optional toggle under Settings → Dock → Extras.",
      },
    },
    {
      title: {
        id: "Tab Sidebar Khusus Kesehatan / Health untuk Pengingat Kesehatan",
        en: "Dedicated Health Sidebar Tab for Wellness Reminders",
      },
      detail: {
        id: "Memisahkan pengaturan pengingat Berdiri/Peregangan, Minum Air, dan Istirahat Mata 20-20-20 ke tab sidebar Kesehatan tersendiri (terindeks di pencarian Ctrl+F) dengan pintasan cepat dari Settings → Notch → Content.",
        en: "Moved Stand / Stretch, Drink Water, and 20-20-20 Eye Break reminders into their own Health tab in Settings (fully indexed in Ctrl+F search) with a quick link from Settings → Notch → Content.",
      },
    },
    {
      title: {
        id: "Backup & Impor Pengaturan Lengkap untuk Migrasi Microsoft Store ↔ Web (100% Free)",
        en: "Full Settings Backup & Import for Microsoft Store ↔ Web Migration (100% Free)",
      },
      detail: {
        id: "Memperbarui Settings → System → Backup & Impor Pengaturan memakai dialog Simpan/Buka File native Windows (wizzly-backup-YYYY-MM-DD.json, kompatibel dengan file backup lama) yang menyimpan seluruh pengaturan, ikon & folder Dock, tema, widget, catatan, sekaligus data Wizzly Workspace — ditambah auto-migrasi data Workspace saat berpindah dari Microsoft Store ke versi Web.",
        en: "Upgraded Settings → System → Backup & Restore Settings to use native Windows Save/Open dialogs (wizzly-backup-YYYY-MM-DD.json, backwards-compatible with legacy backup files) that back up and restore all settings, pinned Dock apps & folders, themes, widgets, notes, and Wizzly Workspace data — plus automatic Workspace migration when moving from Microsoft Store to the Web build.",
      },
    },
    {
      title: {
        id: "Tampilan Device ID + Tombol Salin & Bantuan Aktivasi via Browser (Wizzly Pro)",
        en: "Device ID Copy Row & Activate via Browser Fallback (Wizzly Pro)",
      },
      detail: {
        id: "Menampilkan ID Perangkat + tombol Salin di Settings → Wizzly Pro, serta kartu bantuan Aktivasi via Browser ↗ (wizzly.web.id/pro/activate) otomatis jika koneksi langsung aplikasi terblokir firewall, proxy, atau antivirus.",
        en: "Displays your Device ID with a 1-click Copy button in Settings → Wizzly Pro, and automatically offers an Activate via Browser ↗ helper (wizzly.web.id/pro/activate) whenever direct app activation is blocked by a local firewall, proxy, or antivirus.",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Reliabilitas Aktivasi & Sinkronisasi Lisensi Wizzly Pro",
        en: "Wizzly Pro Licensing Reliability & Automatic Sync",
      },
      detail: {
        id: "Hardening klien WinHTTP Rust (TLS 1.2/1.3 eksplisit, fallback no-proxy otomatis, timeout lebih lega, dan kode error diagnostik) disertai fallback jaringan WebView2 otomatis. Sinkronisasi status lisensi ringan di latar belakang (0% beban idle) saat aplikasi dibuka maupun saat kembali online setelah aktivasi offline tanpa mengganggu penggunaan offline.",
        en: "Hardened the native Rust WinHTTP client (explicit TLS 1.2/1.3, automatic direct no-proxy fallback, extended ISP/DNS timeouts, and diagnostic error codes) with automatic WebView2 network fallback. Improved lightweight background license status synchronization (0% idle CPU) on launch and when returning online after offline activation without interrupting offline usage.",
      },
    },
    {
      title: {
        id: "Notifikasi Pil Notch Aplikasi Administrator & Elevasi Run as Administrator",
        en: "Elevated Admin App Notch Pill & Run as Administrator Support",
      },
      detail: {
        id: "Pil peringatan amber khusus untuk jendela Administrator (UIPI) dengan panduan minimize/restore (Alt+Tab), serta dukungan Run as Administrator otomatis untuk aplikasi Win32 shell:AppsFolder.",
        en: "Upgraded UIPI notifications for Administrator windows into a dedicated amber warning pill with minimize/restore (Alt+Tab) guidance, and expanded Run as Administrator to resolve Win32 shell:AppsFolder apps automatically.",
      },
    },
    {
      title: {
        id: "Proporsi Pil Dynamic Island / Notch di Top Menu Bar Pro",
        en: "Dynamic Island / Notch Proportions Inside Pro Top Menu Bar",
      },
      detail: {
        id: "Menyelaraskan tinggi, padding, dan lebar dinamis (26px) pil Notch saat Top Menu Bar Pro aktif agar ikon media, jam/tanggal, dan badge aktif tampil rapi tanpa bertumpuk.",
        en: "Aligned compact pill height, padding, and dynamic active width (26px) inside Top Menu Bar Pro so media icons, clock/date, and active badges never overlap or clip.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Status Lisensi Wizzly Pro & Notifikasi Setelah Refresh / Lepas Perangkat",
        en: "Wizzly Pro Status & Toast Notification After Refresh / Device Reset",
      },
      detail: {
        id: "Memperbaiki masalah pada PC yang sebelumnya pernah memakai trial 7 hari di mana klik Refresh setelah perangkat dilepas/di-reset memunculkan notifikasi trial berakhir dan membuat status Pro tertahan aktif.",
        en: "Fixed an issue on PCs that previously used the 7-day trial where clicking Refresh after a device was unlinked/reset could display the trial-ended notification and leave Pro status stuck active.",
      },
    },
    {
      title: {
        id: "Popup Kustomisasi Jam (Customize Clock) Auto-Close, Z-Order, & Tombol Settings",
        en: "Customize Clock Popup Auto-Close, Z-Order, & Settings Button",
      },
      detail: {
        id: "Menambahkan auto-tutup saat fokus pindah (aman saat geser/stretch jam di desktop atau buka Color Picker / Depth Image), auto-simpan saat blur, dan memperbaiki tombol Settings agar selalu membuka Settings → Widgets → Clock.",
        en: "Added auto-dismiss on focus loss (while staying open during on-desktop clock dragging/stretching or Color Picker / Depth Image dialogs), auto-flushing changes on blur, and fixed the Settings button to always open Settings → Widgets → Clock.",
      },
    },
    {
      title: {
        id: "Mode Lirik Notch Mati Sendiri Saat Ganti Lagu di YouTube / YouTube Music",
        en: "Notch Lyrics Mode Turning Off Between YouTube / YouTube Music Tracks",
      },
      detail: {
        id: "Menambahkan bridging transisi SMTC browser/PWA plus grace period 1,8 detik dan auto-restore 30 detik agar mode lirik tetap menyala mulus antar-lagu.",
        en: "Added browser/PWA SMTC transition bridging plus a 1.8 s grace period and 30 s auto-restore so Lyrics mode stays active seamlessly across track changes.",
      },
    },
    {
      title: {
        id: "Tombol Windows / Start Tidak Merespons & Kompatibilitas Aplikasi GPUI / DirectComposition (Arke, Zed)",
        en: "Start / Windows Key Unresponsiveness & DirectComposition / GPUI App Compatibility (Arke, Zed)",
      },
      detail: {
        id: "Mengecualikan jendela DirectComposition/GPUI dari mutasi layered Genie & PrintWindow, memperketat deteksi popup Dock, menambahkan fallback Start Menu UIPI, memperbaiki shared-renderer TrySuspend pada overlay tersembunyi, dan menambahkan watchdog --win-key-hook.",
        en: "Excluded DirectComposition/GPUI windows (WS_EX_NOREDIRECTIONBITMAP, arke.exe, zed.exe) from layered Genie mutations and PrintWindow capture, tightened Dock popup detection to prevent click-through lockups, added UIPI fallback for the Start button, replaced shared-renderer TrySuspend on hidden overlays, and added a watchdog for --win-key-hook.",
      },
    },
    {
      title: {
        id: "Notch & Top Menu Bar Menutupi Overlay Windows Snipping Tool (Win + Shift + S)",
        en: "Notch & Top Menu Bar Covering Windows Snipping Tool (Win + Shift + S)",
      },
      detail: {
        id: "Menambahkan deteksi overlay screen capture dengan Z-order yielding & click-through otomatis agar area tangkapan dan toolbar Snipping Tool tidak terhalang.",
        en: "Added screen-capture overlay detection with automatic Z-order yielding and click-through so Snipping Tool toolbars and capture regions stay unobstructed.",
      },
    },
    {
      title: {
        id: "Restore Jendela Minimized / Tray, Penyelamatan Jendela Off-Screen, & Duplikasi Ikon Electron",
        en: "Minimized / Tray Window Restore, Off-Screen Window Rescue, & Duplicate Electron Icons",
      },
      detail: {
        id: "Memperbaiki restore/fokus jendela Electron, Chromium, dan EcoQoS Windows 11 (termasuk penyelamatan jendela off-screen setelah cabut monitor kedua), perbaikan restore single-instance di Spotlight, normalisasi jalur auto-update Squirrel (Update.exe) agar tidak menduplikasi ikon Dock, serta deduplikasi indeks Spotlight & Launchpad.",
        en: "Improved restore/focus reliability for Electron, Chromium, and Windows 11 EcoQoS windows (plus automatic off-screen rescue after unplugging a monitor), fixed Spotlight single-instance restore, normalized Squirrel auto-update paths (Update.exe / \\app-1.0.xxxx\\) to prevent duplicate Dock icons, and deduplicated Start Menu vs AppsFolder entries in Spotlight & Launchpad.",
      },
    },
  ],
};

export const RELEASE_NOTES_V100: ReleaseNotes = {
  version: "1.0.0",
  date: "2026-12-19",
  summary: {
    id: "Peluncuran Wizzly v1.0.0 & Wizzly Pro dengan Trial Gratis 7 Hari (tanpa kartu kredit & tanpa tagihan otomatis saat habis), Corner Toast Direct2D, Lirik Per-Kata (Smooth Sweep & Word Pop + LyricsPlus), 3-Slot Idle Notch Customizer + Empty Notch, 3 Widget Native baru (Clock Card, System Monitor, World Clock), iOS Tall & Samsung One UI Clock + Floating Live Customizer, Wizzly Drop (AirDrop LAN Wi-Fi), Notes/Memo v2, Keyboard Layout Switcher, plus fitur Pro (Quick Convert, Workspaces, Top Menu Bar & Multi-Monitor) dan 9 perbaikan stabilitas krusial.",
    en: "Wizzly v1.0.0 milestone launch introducing Wizzly Pro with a 7-Day Free Trial (no credit card required, no auto-charge when it ends), Native Direct2D Corner Toast notifications, Word-by-Word Synced Lyrics (Smooth Sweep & Word Pop + LyricsPlus), 3-Slot Idle Notch Customizer & Empty Notch, 3 new Native Direct2D Widgets (Clock Card, System Monitor, World Clock), iOS Tall & Samsung One UI Adaptive Clock + Floating Live Customizer, Wizzly Drop LAN transfer, Notes/Memo v2, Keyboard Layout Switcher, Pro Workspaces & Quick Convert, and 9 major stability fixes.",
  },
  added: [
    {
      title: {
        id: "Coba Wizzly Pro Gratis 7 Hari (Tanpa Kartu Kredit · Tanpa Tagihan Saat Habis)",
        en: "7-Day Free Wizzly Pro Trial (No Credit Card · No Auto-Charge When Expired)",
      },
      detail: {
        id: "Klaim trial Wizzly Pro 7 hari dalam 1 klik langsung dari Settings → Wizzly Pro — tanpa kartu kredit, tanpa perpanjangan otomatis, dan otomatis kembali ke versi Core 100% Gratis setelah selesai. Mendukung lisensi Lifetime 2 PC via wizzly.web.id/pro/ (Midtrans/QRIS & Ko-fi) maupun Microsoft Store Add-on.",
        en: "Try all Wizzly Pro features free for 7 days in 1 click directly inside Settings → Wizzly Pro — no credit card required, no automatic billing, and it cleanly returns to the 100% Free Core when the trial ends. Supports Lifetime 2-PC keys via wizzly.web.id/pro/ and Microsoft Store Add-on.",
      },
    },
    {
      title: {
        id: "Pilihan Posisi Notifikasi Aplikasi — Notch vs Corner Toast Native Direct2D (100% Gratis)",
        en: "App Notification Position Picker — Dynamic Island vs Native Direct2D Corner Toast (100% Free)",
      },
      detail: {
        id: "Pilih notifikasi aplikasi tampil di Dynamic Island atau sebagai kartu Corner Toast native Direct2D (Frosted Adaptive & Obsidian Glass, 0 WebView2) di pojok kanan bawah dengan stacking 3 kartu, animasi spring 60 FPS, hover-to-pause, klik kiri fokus, klik kanan dismiss, tombol Hapus Semua, serta otomatis menghindari Taskbar/Dock.",
        en: "Choose whether app notifications appear in Dynamic Island or as native Direct2D Corner Toast cards (Frosted Adaptive & Obsidian Glass, 0 WebView2) in the bottom-right corner with 3-card stacking, 60 FPS spring animations, hover-to-pause, left-click focus, right-click dismiss, Clear All, and smart Taskbar/Dock avoidance.",
      },
    },
    {
      title: {
        id: "Lirik Berjalan Per-Kata (Smooth Sweep & Word Pop) + LyricsPlus & Tab Lyrics (100% Gratis)",
        en: "Word-by-Word Synced Lyrics (Smooth Sweep & Word Pop) + LyricsPlus & Lyrics Tab (100% Free)",
      },
      detail: {
        id: "Menambahkan sumber LyricsPlus (Apple Music, Musixmatch, Spotify, QQ Music) & Enhanced LRC (<mm:ss.xx>) dengan fallback otomatis ke LRCLIB, renderer 60 FPS bergaya Classic, Smooth Sweep ala Apple Music, dan Word Pop di Notch, Live Lyric Pill, dan Karaoke Window.",
        en: "Added LyricsPlus (Apple Music, Musixmatch, Spotify, QQ Music) & Enhanced LRC (<mm:ss.xx>) word-level timing with automatic fallback to LRCLIB, plus a 60 FPS renderer supporting Classic, Apple Music-style Smooth Sweep, and Word Pop across Notch, Live Lyric Pill, and Floating Karaoke.",
      },
    },
    {
      title: {
        id: "Kustomisasi Notch Idle 3-Slot (Kiri / Tengah / Kanan) + Mode Empty Notch (100% Gratis)",
        en: "3-Slot Idle Notch Customizer (Left / Center / Right) + Empty Notch Mode (100% Free)",
      },
      detail: {
        id: "Atur isi pil Notch saat idle dengan 12 pilihan item (Kosong, Ikon Langit, Cuaca + Suhu, Jam, Tanggal, Baterai, Volume, CPU/RAM, Net Speed, Kamera, Logo Wizzly) atau pilih mode Empty Notch hitam polos minimalis lengkap dengan Live Preview interaktif.",
        en: "Customize the idle Notch pill across 3 symmetric slots with 12 item choices (None, Sky, Weather + Temp, Clock, Date, Battery, Volume, CPU/RAM, Net Speed, Camera Dot, Wizzly Logo) or switch to minimalist Empty Notch with interactive Live Preview.",
      },
    },
    {
      title: {
        id: "Widget Desktop Clock Card Native Direct2D — 3 Layout (100% Gratis & 0 WebView2)",
        en: "Native Direct2D Desktop Clock Card Widget — 3 Layouts (100% Free & 0 WebView2)",
      },
      detail: {
        id: "Widget jam kartu kaca frosted dengan 3 layout — Pill Weather (336×88 dengan cuaca Open-Meteo), Flip Card (318×104), dan Analog Hybrid (318×104) — dalam gaya Auto Glass, Frosted Light, dan Frosted Dark, lengkap dengan snap, resize 65%–250%, & multi-monitor.",
        en: "Draggable frosted glass clock card widget with 3 layouts — Pill Weather (336×88 with live Open-Meteo weather), Flip Card (318×104), and Analog Hybrid (318×104) — in Auto Glass, Frosted Light, and Frosted Dark styles with snapping, 65%–250% resize, and multi-monitor support.",
      },
    },
    {
      title: {
        id: "Upgrade Besar Desktop Clock — iOS Tall & Samsung One UI Adaptive + Floating Live Customizer",
        en: "Major Desktop Clock Upgrade — iOS Tall & Samsung One UI Adaptive + Floating Live Customizer",
      },
      detail: {
        id: "Menambahkan gaya iOS Tall (stem-stretch vektor 100%–280% tanpa distorsi) dan Samsung One UI (Inline mengikuti siluet Depth Cutout PNG & Stacked), pilihan Digit Shapes, Weights, 5 mode warna, serta panel melayang Customize Live dengan drag & center snap langsung di desktop.",
        en: "Added iOS Tall (100%–280% true stem-stretch parametric digits) and Samsung One UI (Inline silhouette hugging against Depth Cutout PNG & Stacked), selectable Digit Shapes, Weights, 5 color modes, and a floating Customize Live sheet with direct desktop drag & magnetic center-snap.",
      },
    },
    {
      title: {
        id: "Widget Desktop System Monitor & World Clock Native Direct2D (100% Gratis)",
        en: "Native Direct2D Desktop System Monitor & World Clock Widgets (100% Free)",
      },
      detail: {
        id: "System Monitor super ringan (Compact gauge CPU/RAM/Uptime/Net & Detailed sparkline 24-titik + bar SSD C:) serta World Clock 100% offline dengan tabel zona waktu dinamis Windows, bendera vektor bulat, dan 46 preset kota.",
        en: "Lightweight System Monitor (Compact CPU/RAM/Uptime/Net gauges & Detailed 24-point sparklines + SSD C: bar) and 100% offline DST-aware World Clock using Windows Dynamic Time Zones with vector flags and 46 city presets.",
      },
    },
    {
      title: {
        id: "Wizzly Drop — Transfer File & Teks Ala AirDrop HP ↔ Laptop di Tab Drop Notch (100% Gratis)",
        en: "Wizzly Drop — AirDrop-Style Local Wi-Fi File & Text Transfer in Notch Drop Tab (100% Free)",
      },
      detail: {
        id: "Server HTTP LAN pure-Rust (0% CPU saat idle) — scan QR Code dari HP tanpa aplikasi tambahan untuk kirim/terima file hingga 2 GB langsung ke Downloads, kirim teks/link dua arah, Clipboard 1-klik, dan drag-drop ke Notch.",
        en: "Pure-Rust local HTTP server (0% idle CPU) — scan the SVG QR Code from your phone with no app required to stream files up to 2 GB straight to Downloads, share bidirectional text/links, 1-click clipboard, and drag-and-drop onto the Notch.",
      },
    },
    {
      title: {
        id: "Notes/Memo v2, Menu Klik Kanan Widget Native & Keyboard Layout Switcher (100% Gratis)",
        en: "Desktop Notes/Memo v2, Native Widget Context Menu & Keyboard Layout Switcher (100% Free)",
      },
      detail: {
        id: "Notes v2 mendukung hingga 12 halaman catatan, 3 layout (Wide/Square/Tall), Export/Import .json & .md, serta Auto-Backup folder; ditambah menu klik kanan native Windows 11 di widget serta indikator/switcher bahasa keyboard (ENG/IDN/UKR/JPN) di Dock & Top Menu Bar.",
        en: "Notes v2 adds up to 12 multi-note pages, 3 layouts (Wide/Square/Tall), .json/.md Export/Import, and automatic folder backup; plus native Windows 11 right-click menus on desktop widgets and a Win32 Keyboard Layout indicator/switcher in Dock & Top Menu Bar.",
      },
    },
    {
      title: {
        id: "Wizzly Pro — Notch Quick Convert, 1-Klik Workspaces & Ukuran Ikon Dock Per-Monitor",
        en: "Wizzly Pro — Notch Quick Convert, 1-Click Workspaces & Per-Monitor Dock Icon Size",
      },
      detail: {
        id: "Tab Convert 100% offline di Notch (JPG/PNG/WebP/ICO/PDF/Base64/ZIP/JSON/Markdown + FFmpeg opsional), Workspaces 1-klik (Coding, Design, Gaming, Meeting) yang ganti Dock, Tema, DND & auto-tile jendela, serta ukuran ikon Dock independen per monitor (24–68px) dan opsi Keep Clock/Spaces di Dock bawah.",
        en: "100% offline Notch Convert tab (JPG/PNG/WebP/ICO/PDF/Base64/ZIP/JSON/Markdown + optional FFmpeg), 1-click Workspaces (Coding, Design, Gaming, Meeting) switching Dock snapshots, Theme, DND & window tiling, plus per-display Dock icon sizing (24–68px) and Keep Clock/Spaces toggles.",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Pembukaan Pertama Wizzly Launchpad (Tombol Win) Kini Instan (TrySuspend Pre-Warm)",
        en: "Instant First-Open Wizzly Launchpad (Win Key) with TrySuspend Pre-Warm",
      },
      detail: {
        id: "Menyiapkan shell Launchpad tersembunyi dalam mode rendah memori (TrySuspend, 0% CPU idle) dan deduplikasi indeks Start Menu agar menekan tombol Win langsung membuka Launchpad seketika sejak klik pertama.",
        en: "Pre-warms a hidden low-memory suspended Launchpad shell (TrySuspend, zero idle CPU) and deduplicates Start Menu scanning so pressing Win opens Launchpad immediately even on the first press.",
      },
    },
    {
      title: {
        id: "OSD Volume & Kecerahan Dynamic Island Mengikuti Tema & Warna Aksen Wizzly",
        en: "Dynamic Island Volume & Brightness OSD Syncs with Active Wizzly Themes",
      },
      detail: {
        id: "Bar pengisi, track, ikon OSD Volume & Brightness, serta slider ramping kini otomatis menyelaraskan warna dengan tema aktif (Match Wallpaper, tema kustom gelap/terang, & warna aksen) sambil menjaga indikator merah saat Muted.",
        en: "Volume, Brightness, and slim OSD bars/icons now adapt to your active theme (Match Wallpaper, custom dark/light themes, and accents across Classic & Horizon) while preserving the red Muted indicator.",
      },
    },
    {
      title: {
        id: "Upgrade Top Menu Bar Pro — Logo Maskot Wizzly & Bar Menu Kiri Lengkap ala macOS",
        en: "Upgraded Pro Top Menu Bar with Wizzly Mascot Logo & Full macOS Left Menus",
      },
      detail: {
        id: "Menghadirkan logo maskot Wizzly monokrom adaptif dan bar menu lengkap [Wizzly] · [Active App] · File · Edit · View · Go · Window · Help dengan hover-switching, aksi Win32 native, dan label shortcut Window Tiling kustom di tooltip.",
        en: "Adaptive monochrome Wizzly mascot silhouette and full [Wizzly] · [Active App] · File · Edit · View · Go · Window · Help bar with hover-switching, native Win32 commands, and synced Window Tiling shortcut tooltips.",
      },
    },
    {
      title: {
        id: "Sidebar Settings Bergaya macOS + Tab Khusus Top Menu Bar (PRO)",
        en: "macOS-Style Grouped Settings Sidebar + Dedicated Top Menu Bar (PRO) Tab",
      },
      detail: {
        id: "Mengelompokkan navigasi sidebar menjadi kategori yang rapi (Umum, Tampilan & Antarmuka, Modul & Notifikasi, Aplikasi) serta memisahkan pengaturan Top Menu Bar & Window Tiling ke tab tersendiri.",
        en: "Organized Settings navigation into clean category groups (General, Appearance & Shell, Modules & Alerts, App) and moved Top Menu Bar & Window Tiling into their own dedicated Top Menu Bar tab.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Discord Freeze Saat Dibuka dari Tray & Pemakaian CPU Idle Tinggi di wizzly.exe",
        en: "Discord Freezing After Restore from System Tray & High Idle CPU in wizzly.exe",
      },
      detail: {
        id: "Menghapus flood global EVENT_OBJECT_LOCATIONCHANGE (dibatasi hanya ke PID ShellExperienceHost/ShellHost), mengecualikan Discord dari PrintWindow/WS_EX_LAYERED Genie, membatasi AttachThreadInput ke klik kanan tray, dan mengoptimalkan loop heartbeat idle.",
        en: "Scoped EVENT_OBJECT_LOCATIONCHANGE strictly to ShellExperienceHost/ShellHost PIDs, excluded Discord builds from PrintWindow/WS_EX_LAYERED Genie mutations, limited tray AttachThreadInput to right-click menus, and optimized the idle heartbeat loop.",
      },
    },
    {
      title: {
        id: "Menu Klik Kanan Tombol Start (Win + X) Muncul di Belakang Dock pada Percobaan Pertama",
        en: "Right-Click Start Button (Win + X) Opening Behind the Dock on First Try",
      },
      detail: {
        id: "Menambahkan Z-order yielding otomatis di bawah Shell_TrayWnd dan popup flyout shell pada seluruh mode Dock agar menu Win + X beserta submenunya langsung tampil di depan sejak klik kanan pertama.",
        en: "Added automatic Z-order yielding below Shell_TrayWnd and shell flyout popups across all Dock modes so Win + X menus and submenus always appear in front on the first right-click.",
      },
    },
    {
      title: {
        id: "Posisi & Ukuran Desktop Widget Otomatis Kembali ke Semula",
        en: "Desktop Widgets Automatically Reverting Position & Size",
      },
      detail: {
        id: "Memperbaiki re-entrancy ReleaseCapture() → WM_CAPTURECHANGED di 8 widget interaktif, serialisasi penulisan config.json (CONFIG_IO_LOCK), pemulihan pasca restart Explorer dari disk, serta pembaruan penghitung widget Overview menjadi /9.",
        en: "Fixed ReleaseCapture() → WM_CAPTURECHANGED re-entrancy across all 8 interactive desktop widgets, serialized config persistence with CONFIG_IO_LOCK, refreshed Explorer-restart recovery, and updated the Settings widget counter to /9.",
      },
    },
    {
      title: {
        id: "Animasi Genie Minimize/Restore Freeze di Multi-Monitor (Terutama Mode Free)",
        en: "Genie Minimize/Restore Animation Freezing on Multi-Monitor Setups",
      },
      detail: {
        id: "Membatasi permukaan Genie per-monitor tempat jendela berada, mengganti frame pacing ke Present(0, 0) + DwmFlush() + dcomp_dev.Commit(), batas waktu keras, dukungan monitor 8K, dan pemulihan DXGI otomatis.",
        en: "Confined Genie D3D11/DirectComposition surfaces to the window's own monitor, switched frame pacing to Present(0, 0) + DwmFlush() with explicit Commit(), added a hard deadline, 8K support, and automatic DXGI recovery.",
      },
    },
    {
      title: {
        id: "Tanggal Kalender Popover Reset, Delay Sinkronisasi Lirik & Auto-Scroll Saat Hover",
        en: "Calendar Popover Date Resetting & Lyrics Sync Drift / Hover Auto-Scroll",
      },
      detail: {
        id: "Menstabilkan callback Kalender Status Pill/Top Bar agar tanggal pilihan tidak reset, menambahkan timeline anchor anti-drift SMTC, tick lirik 90 ms, validasi durasi LyricsPlus, dan centering otomatis saat hover Notch.",
        en: "Stabilized Status Pill/Top Bar calendar callbacks so selected dates never reset, added SMTC anti-drift timeline anchoring, 90 ms lyric ticking, LyricsPlus duration validation, and unscaled hover auto-centering.",
      },
    },
    {
      title: {
        id: "Bug Tombol Alt/AltGr Nyangkut, Delay Ketik Notes & Audit Stabilitas Pra-Rilis",
        en: "Stuck Alt/AltGr Keys, Notes Typing Lag, Fullscreen Video Detection & Stability Audit",
      },
      detail: {
        id: "Menghapus injeksi VK_MENU & SwitchToThisWindow agar Alt/AltGr tidak pernah nyangkut, menambahkan debounce ketik < 1 ms di Notes, menyempurnakan deteksi fullscreen video non-browser + panduan izin lokasi Wi-Fi Win11, serta shortcut Window Tiling Pro opt-in (default OFF).",
        en: "Removed split VK_MENU injection so Alt/AltGr never gets stuck, added < 1 ms fast-path Notes repaints, tightened non-browser fullscreen detection + Win11 Wi-Fi location permission guidance, and made Pro Window Tiling shortcuts opt-in (default OFF).",
      },
    },
  ],
};

export const RELEASE_NOTES_V018: ReleaseNotes = {
  version: "0.1.8",
  date: "2026-12-13",
  summary: {
    id: "Widget Jadwal Sholat Desktop Direct2D 100% offline, Upgrade Produktivitas Spotlight (Cari File, Aksi Sistem, Smart Converter & Quick Capture), Mode Senyap Per-Aplikasi (Quiet Mode) & Fullscreen Exceptions, sakelar ON/OFF Win+1..0, Equalizer Audio Real-Time WASAPI 5-Band FFT, polesan Liquid Glass, perilaku Minimize-to-Tray ala macOS, optimasi multi-monitor Free, serta 5 perbaikan krusial konfigurasi, hook Win+1..0 & SOLIDWORKS.",
    en: "Adds an offline Native Direct2D Desktop Prayer Times Widget, Spotlight Productivity Upgrade (Local File Search, Quick System Actions, Smart Converter & Quick Capture), Per-App Quiet Mode & Fullscreen Exceptions, Win+1..0 on/off switch, Real-Time WASAPI 5-Band FFT Audio Equalizer, polished Liquid Glass material, macOS-style Minimize-to-Tray Restore/Quit, Free multi-monitor stability improvements, and 5 critical config, keyboard hook & SOLIDWORKS fixes.",
  },
  added: [
    {
      title: {
        id: "Widget Jadwal Sholat Desktop Native Direct2D (100% Offline & Gratis)",
        en: "Native Direct2D Desktop Prayer Times Widget (100% Offline & Free)",
      },
      detail: {
        id: "Mesin astronomi Rust 100% offline akurat 1:1 dengan adhan (Kemenag RI, Singapura, MWL, ISNA, Umm Al-Qura, Mesir, Karachi, Turki, Syafi'i/Hanafi, Tanggal Hijriah offline), hadir dalam 4 gaya (Glass, Emerald, Nothing Light, Nothing Dark) & 2 layout (Schedule 348×172 & Compact 186×172) dengan resize 65%–250%, snap, multi-monitor, dan Win + D.",
        en: "100% offline Rust astronomical prayer-time engine matching adhan 1:1 (Kemenag RI, Singapore, MWL, ISNA, Umm Al-Qura, Egyptian, Karachi, Turkey, Shafi'i/Hanafi, offline Hijri dates), with 4 styles (Glass, Emerald, Nothing Light, Nothing Dark) and 2 layouts (Schedule 348×172 & Compact 186×172), corner resize (65%–250%), widget snapping, multi-monitor & Win + D support.",
      },
    },
    {
      title: {
        id: "Upgrade Produktivitas Spotlight (Cari File, Aksi Sistem, Smart Converter & Quick Capture)",
        en: "Spotlight Productivity Upgrade (File Search, Quick System Actions, Smart Converter & Quick Capture)",
      },
      detail: {
        id: "Pencarian file & folder lokal on-demand (TTL 30 detik tanpa indexing 24/7, prefix f / file / .ext), Quick System Actions dwibahasa (EN/ID) dengan konfirmasi 2× Enter, konverter Satuan/Jam Dunia/Warna (#HEX↔RGB↔HSL)/Mata Uang (cache 24j + fallback offline), serta Quick Capture langsung ke Desktop Memo (todo/note) & Pomodoro (pomo 25).",
        en: "Lightweight 30s-TTL on-demand local file & folder search without 24/7 indexing, bilingual (EN/ID) Quick System Actions with 2-step Enter confirmation, instant Unit/World Clock/Color (#HEX↔RGB↔HSL)/Currency converters, and Quick Capture straight into Desktop Memo (todo/note) and Dynamic Island Pomodoro (pomo 25).",
      },
    },
    {
      title: {
        id: "Mode Senyap Per-Aplikasi (Quiet Mode) untuk Dock & Dynamic Island (100% Gratis)",
        en: "Per-App Quiet Mode for Dock & Dynamic Island (100% Free)",
      },
      detail: {
        id: "Tab sidebar Quiet Mode di Settings plus toggle 1-klik di menu klik kanan ikon Dock untuk menyembunyikan Dock dan/atau Dynamic Island otomatis saat aplikasi tertentu aktif (mis. Lightroom, Premiere, Figma, Photoshop) tanpa mengganggu Reserve Space, lengkap dengan Tombol Panggil Darurat (Alt / Ctrl / Off).",
        en: "Dedicated Quiet Mode tab in Settings plus a 1-click toggle in every Dock icon's right-click menu to auto-hide Dock and/or Dynamic Island while specific apps (e.g. Lightroom, Premiere, Figma, Photoshop) are focused without disturbing Reserve Space, plus a configurable Edge Reveal Escape Key (Alt / Ctrl / Off).",
      },
    },
    {
      title: {
        id: "Pengecualian Fullscreen (Fullscreen Exceptions / Whitelist Per-Aplikasi, 100% Gratis)",
        en: "Fullscreen Exceptions (Per-App Whitelist, 100% Free)",
      },
      detail: {
        id: "Toggle 1-klik Izinkan saat Fullscreen di menu klik kanan ikon Dock serta seksi Fullscreen Exceptions (pemilih aplikasi berjalan, terinstal, atau .exe kustom) di Settings → Quiet Mode agar Dock & Dynamic Island tetap tampil di atas aplikasi CAD, 3D, atau custom-chrome.",
        en: "1-click Allow in Fullscreen toggle in every Dock icon's right-click menu plus a Fullscreen Exceptions picker (running, installed, or custom .exe) under Settings → Quiet Mode to keep Dock & Dynamic Island accessible over CAD, 3D, or custom-chrome apps.",
      },
    },
    {
      title: {
        id: "Sakelar ON/OFF Shortcut Win + 1..0 di Dock (100% Gratis)",
        en: "On/Off Switch for Win + 1..0 Dock Shortcuts (100% Free)",
      },
      detail: {
        id: "Menambahkan toggle Shortcut Win + 1..0 di Dock pada Settings → Dock (terindeks di Settings Search). Jika dimatikan bersama opsi Tombol Windows untuk Launchpad, proses helper keyboard hook berhenti sepenuhnya.",
        en: "Added a dedicated Win + 1..0 Dock Shortcuts toggle under Settings → Dock (indexed in Settings Search). When disabled alongside Use Windows Key for Launchpad, Wizzly's keyboard hook helper stops completely.",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Deteksi Fullscreen Struktural Generik & Dukungan Multi-Jendela MDI / Owned",
        en: "Generic Structural Fullscreen Detection & Generic Multi-Window Support (MDI & Owned)",
      },
      detail: {
        id: "Mengenali jendela kerja desktop asli secara struktural (Win32 menu bar, MDIClient, non-popup maximized) agar CAD, 3D & editor video (SOLIDWORKS, AutoCAD, Blender, DaVinci Resolve, Unity/Unreal) tidak salah dianggap fullscreen, serta mendukung multi-jendela generik untuk seluruh aplikasi MDI & owned frames.",
        en: "Recognizes real desktop workspace apps structurally (Win32 menu bar, MDIClient, standard maximized non-popup windows) so CAD, 3D, and video editors (SOLIDWORKS, AutoCAD, Blender, DaVinci Resolve, Unity/Unreal) aren't misdetected as fullscreen, plus generic multi-window support for all Win32 MDI and owned workspace frames.",
      },
    },
    {
      title: {
        id: "Equalizer Audio Real-Time Dynamic Island via WASAPI Loopback + 5-Band FFT",
        en: "Real-Time Dynamic Island Audio Equalizer via WASAPI Loopback + 5-Band FFT",
      },
      detail: {
        id: "Meningkatkan equalizer media memakai WASAPI Loopback + 1024-point Radix-2 FFT 5-band (Bass, Low-Mid, Mid, Upper-Mid, Treble) pada ~30 FPS dengan deteksi ganti perangkat audio otomatis dan 0% CPU saat dijeda/idle.",
        en: "Upgraded the media equalizer to true WASAPI Loopback capture with a 1024-point Radix-2 5-band FFT (Bass, Low-Mid, Mid, Upper-Mid, Treble) at ~30 FPS, automatic output-device switching, and 0% CPU release when paused/idle.",
      },
    },
    {
      title: {
        id: "Optimasi Stabilitas Multi-Monitor untuk Versi Free",
        en: "Multi-Monitor Stability Optimizations for Free Mode",
      },
      detail: {
        id: "Menjaga Taskbar Windows tetap aktif di monitor tanpa Dock pada mode single-monitor, menjeda AppBar Reserve Space saat Follow Cursor aktif, menangani transisi DPI (150% ↔ 100%) & cabut-colok layar dengan rapi, serta membuka Spotlight & Launchpad di monitor kursor.",
        en: "Keeps the Windows Taskbar visible on non-Dock monitors in single-monitor modes, pauses AppBar Reserve Space during Follow Cursor to avoid ghost strips, handles live mixed-DPI transitions & monitor plug/unplug cleanly, and opens Spotlight & Launchpad on the cursor's active monitor.",
      },
    },
    {
      title: {
        id: "Polesan Material Liquid Glass (Gelap & Terang)",
        en: "Refined Liquid Glass Material (Dark & Light)",
      },
      detail: {
        id: "Menyempurnakan .glass-liquid di Dock, Control Center, Context Menu, Window Switcher, dan Spotlight agar lebih jernih tanpa kesan smoky, dengan bevel specular halus, border 0.5px tajam, dan nol tambahan beban RAM/GPU.",
        en: "Polished .glass-liquid across the Dock, Control Center, Context Menu, Window Switcher, and Spotlight with a clearer meniscus gradient, subtle corner caustics, crisp 0.5px hairline border, and zero extra RAM/GPU overhead.",
      },
    },
    {
      title: {
        id: "Perilaku Close / Restore / Quit Gaya macOS untuk Aplikasi Minimize-to-Tray",
        en: "macOS-Style Close / Restore / Quit for Minimize-to-Tray Apps",
      },
      detail: {
        id: "Aplikasi tray (WeChat, QQ, Discord, Electron/Tauri/Qt) tetap tampil running di Dock dan membuka jendela aslinya saat diklik tanpa relaunch; klik kanan memisahkan Tampilkan/Tutup Jendela dan Keluar (Quit), dengan toggle di Settings → Dock → Behavior.",
        en: "Minimize-to-tray apps (WeChat, QQ, Discord, Electron/Tauri/Qt) stay shown as running in the Dock and restore their original window directly on click without relaunching; right-click separates Show/Close Window and Quit, with an ON/OFF toggle in Settings → Dock → Behavior.",
      },
    },
    {
      title: {
        id: "Dynamic Island Ringkas Otomatis Kembali ke Default Saat Musik Dijeda",
        en: "Compact Dynamic Island Auto-Returns to Default When Media Is Paused",
      },
      detail: {
        id: "Saat musik dijeda (dengan jeda anti-kedip 600ms untuk skip/buffering), pill Notch ringkas otomatis kembali menampilkan jam/cuaca/baterai, sementara panel Notch saat dibuka tetap menyimpan lagu terakhir & tombol Play.",
        en: "When audio is paused (with a 600ms anti-flicker grace window for track skips/buffering), the compact Notch pill returns to its default clock/weather/battery view while keeping the last track & Play button available when expanded.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Preferensi & Aplikasi Dock Ter-Reset Saat Update + Migrasi MSIX → EXE",
        en: "Preferences & Dock Apps Resetting on Upgrade + MSIX → EXE Migration",
      },
      detail: {
        id: "Pemulihan konfigurasi permisif per-field (parse_dock_config_lenient) + #[serde(default)] penuh (termasuk recovery .bak/.corrupt), migrasi otomatis MSIX → EXE, dan penggantian placeholder pihak ketiga (Brave/Spotify/YouTube) dengan item bawaan Windows.",
        en: "Added lenient field-by-field config salvage (parse_dock_config_lenient) and full #[serde(default)] coverage (with .bak/.corrupt recovery), automatic MSIX → EXE config migration, and replaced third-party demo placeholders with built-in Windows items.",
      },
    },
    {
      title: {
        id: "Mengetik Angka Biasa (1–0) Tiba-Tiba Membuka Aplikasi di Dock",
        en: "Plain Number Typing (1–0) Accidentally Launching Pinned Dock Apps",
      },
      detail: {
        id: "Memperkeras keyboard hook win_key_helper dengan validasi fisik tombol Win spesifik, auto-reset tahan > 8 detik (Win + L, UAC, sleep/resume, RDP), dan tidak lagi menelan physical Win key-up setelah Win + 1..0.",
        en: "Hardened win_key_helper with live OS physical Win-key state validation, an 8-second stale-hold auto-reset (Win + L, UAC, sleep/resume, RDP), and no longer swallowing physical Win key-up after Win + 1..0.",
      },
    },
    {
      title: {
        id: "Dock & Notch di SOLIDWORKS serta Deteksi Multiple Windows SOLIDWORKS",
        en: "Dock & Notch Over SOLIDWORKS & Multiple SOLIDWORKS Windows Detection",
      },
      detail: {
        id: "Pengenalan penuh suite SOLIDWORKS agar maximized / Span Displays & viewport OpenGL tidak dianggap fullscreen, deteksi seluruh dokumen di MDIClient & jendela sekunder, thumbnail screen BitBlt OpenGL, dan perlindungan flicker Genie.",
        en: "Full SOLIDWORKS suite recognition to prevent false fullscreen hiding, detection & switching of multiple open SOLIDWORKS documents inside MDIClient and secondary frames, direct screen BitBlt thumbnails for OpenGL viewports, and Genie flicker guards.",
      },
    },
    {
      title: {
        id: "Auto-Hide Dynamic Island Tidak Konsisten Antar Monitor",
        en: "Inconsistent Dynamic Island Auto-Hide Across Monitors",
      },
      detail: {
        id: "Memperbaiki klik desktop di satu monitor yang sempat menggagalkan deteksi overlap/maximized di monitor lain, memusatkan zona deteksi pill 400dp, mempercepat hitung mundur auto-hide, dan sinkronisasi state fullscreen-hidden.",
        en: "Fixed desktop clicks on one monitor falsely cancelling top-overlap/maximized detection on another, centered the 400dp pill overlap zone, sped up auto-hide countdown ticks, and ensured fullscreen-hidden state stays cleanly synced.",
      },
    },
    {
      title: {
        id: "Shortcut Spotlight (Alt + Space) Tetap Aktif Saat Game & Film Fullscreen",
        en: "Spotlight Shortcut (Alt + Space) Firing During Fullscreen Games & Movies",
      },
      detail: {
        id: "Melepas registrasi Alt + Space otomatis selama game/video fullscreen atau presentation mode aktif di foreground dan langsung mengaktifkannya kembali saat keluar fullscreen atau Alt + Tab.",
        en: "Automatically unregisters Alt + Space while an exclusive/borderless fullscreen game, fullscreen video, or presentation mode is active in the foreground and restores it immediately on exit or Alt + Tab.",
      },
    },
  ],
};

export const RELEASE_NOTES_V017: ReleaseNotes = {
  version: "0.1.7",
  date: "2026-12-10",
  summary: {
    id: "Kalender Terpadu v2 (Multi-ICS, Hari Libur Nasional 16 negara, Hijriah offline, Event Editor & panel Notch), Pemutar Audio Adzan gratis (Reguler, Subuh & Custom), Pengingat Kesehatan (Wellness Reminders), upgrade Pomodoro + Auto-DND, OSD Caps/Num Lock & slider OSD interaktif, Context Menu aplikasi penuh, Auto-Fit Reserve Dock Space, optimasi besar RAM/CPU/GPU idle, serta 16 perbaikan stabilitas.",
    en: "Introduces Unified Calendar v2 (Multi-ICS, 16-country National Holidays, offline Hijri dates, modern Event Editor & Notch side panel), free Adhan Audio Player (Regular, Fajr & Custom upload), Wellness Reminders, upgraded Pomodoro with Auto-DND, Caps/Num Lock OSD & interactive OSD sliders, Full App Context Menu, Auto-Fit Reserve Dock Space, major RAM/CPU/GPU idle optimizations, and 16 stability fixes.",
  },
  added: [
    {
      title: {
        id: "Kalender Terpadu v2 (Multi-ICS, Hari Libur 16 Negara, Hijriah & Panel Notch)",
        en: "Unified Calendar v2 (Multi-ICS, 16-Country Holidays, Hijri & Notch Panel)",
      },
      detail: {
        id: "Mesin kalender Rust dengan pengulangan RFC 5545, deteksi link rapat 1-Click Join, Tanggal Hijriah offline, preset Hari Libur Nasional 16 negara, Dock Calendar Popover & Desktop Widget interaktif, Mini Calendar Side Panel + Up Next Pill di Notch, Wizzly Event Editor & Manager modern, serta tab sidebar Kalender di Settings (11 bahasa).",
        en: "Centralized Rust calendar engine with full RFC 5545 recurrence, 1-Click Join meeting detection, offline Hijri dates, 16-country National Holiday presets, upgraded Dock Calendar Popover & Direct2D Desktop Widget, Mini Calendar Side Panel + Up Next countdown pill in Notch, redesigned Event Editor & Manager, and a dedicated Calendar sidebar tab across all 11 languages.",
      },
    },
    {
      title: {
        id: "Pemutar Audio Adzan di Prayer Times (Reguler, Subuh & Custom Audio, Gratis)",
        en: "Adhan Audio Player in Prayer Times (Regular, Fajr & Custom Audio, Free)",
      },
      detail: {
        id: "Dua audio Adzan bawaan (Reguler & Subuh) plus Custom Audio Upload (.mp3/.ogg/.wav/.m4a), mode Senyap/Nada Lembut/Adzan, slider Volume, tombol Tes/Stop, 3 opsi pintar (Mute Saat Mic Aktif, Mute Fullscreen, Auto-Pause Media), serta Live Adhan Banner dengan sinkronisasi multi-monitor.",
        en: "Two built-in Adhan tracks (Regular & Fajr) plus separate Custom Audio Upload (.mp3/.ogg/.wav/.m4a), Silent/Gentle Chime/Adhan modes, real-time Volume slider, Test/Stop controls, 3 smart audio options (Mute When Mic Active, Mute in Fullscreen, Auto-Pause Media), and a multi-monitor synced Live Adhan Banner in Dynamic Island.",
      },
    },
    {
      title: {
        id: "Pengingat Kesehatan (Wellness Reminders: Stretch, Minum Air, 20-20-20) + Tab Notch",
        en: "Wellness Reminders (Stretch, Drink Water & 20-20-20 Eye Rest) + Notch Tab",
      },
      detail: {
        id: "Penjadwal nol-polling dengan target 8 gelas air harian, jeda otomatis saat fullscreen/game atau Pomodoro Focus, banner interaktif (hitung mundur SVG 20 detik, Snooze 10m), tab Wellness yang bisa diurutkan di Notch, dan preset interval + Live Preview di Settings.",
        en: "Zero-polling scheduler with 8-glass daily hydration tracking, automatic pause during fullscreen/games or Pomodoro Focus, interactive Dynamic Island banners (live 20s SVG countdown, 10m Snooze), reorderable Wellness Notch tab, and interval presets + Live Preview in Settings.",
      },
    },
    {
      title: {
        id: "Upgrade Pomodoro Timer di Dynamic Island (Siklus Lengkap, Auto-DND & Hemat RAM)",
        en: "Upgraded Pomodoro Timer in Dynamic Island (Full Cycles, Auto-DND & Low CPU/RAM)",
      },
      detail: {
        id: "Siklus penuh Focus → Short Break → Long Break (2–8 sesi) dengan persistensi & sync multi-monitor, pemilih fase, Skip Phase, Auto-next & Auto-DND (otomatis aktif/pulihkan Windows DND saat Focus), ring progres SVG, serta timer 1 detik nol-polling saat idle.",
        en: "Full Focus → Short Break → Long Break cycles (2–8 sessions) with persistence and multi-monitor sync, phase switcher, Skip Phase, Auto-next & Auto-DND (toggles Windows DND cleanly during Focus), compact SVG progress ring, and a 1-second timer with zero idle polling.",
      },
    },
    {
      title: {
        id: "Notifikasi OSD Caps Lock & Num Lock di Dynamic Island + Sembunyikan OSD OEM",
        en: "Caps Lock & Num Lock OSD in Dynamic Island + Built-in OEM OSD Hiding",
      },
      detail: {
        id: "Notifikasi instan status Caps Lock (⇪) & Num Lock (1) di Dynamic Island lengkap dengan toggle individual di Settings → Dynamic Island → Notifications & Alerts, serta penyembunyian otomatis popup OSD Lenovo/OEM (tpnumlkd.exe).",
        en: "Instant Caps Lock (⇪) and Num Lock (1) status notifications in Dynamic Island with an individual toggle in Settings → Dynamic Island → Notifications & Alerts, plus automatic suppression of Lenovo/OEM tpnumlkd.exe popups.",
      },
    },
    {
      title: {
        id: "Context Menu Lengkap Aplikasi di Start / Launchpad, Dock, & Spotlight (Gratis)",
        en: "Full App Context Menu in Start / Launchpad, Dock & Spotlight (Free)",
      },
      detail: {
        id: "Menu klik kanan kaca bersama (Run as Administrator, Open File Location, Pin/Unpin, Copy Path, Uninstall) di Start, Compact & Fullscreen Launchpad, Spotlight (plus Ctrl+Shift+Enter), dan Dock lengkap dengan resolusi target .lnk di seluruh 11 bahasa.",
        en: "Shared frosted-glass right-click menu (Run as Administrator, Open File Location, Pin/Unpin, Copy Path, Uninstall) across Start, Launchpad, Spotlight (plus Ctrl+Shift+Enter), and Dock with .lnk target resolution across all 11 languages.",
      },
    },
    {
      title: {
        id: "Auto-Fit Reserve Dock Space & Preset Jarak (Tight / Balanced / Roomy)",
        en: "Auto-Fit Reserve Dock Space & Spacing Presets (Tight / Balanced / Roomy)",
      },
      detail: {
        id: "Kalkulasi AppBar otomatis menyesuaikan ukuran aktual Dock pasca auto-shrink agar layar laptop kecil tidak kehilangan ruang berlebih, ditambah pemilih Reserve Space Fit (Tight/Balanced/Roomy) di Settings → Dock → Behavior.",
        en: "AppBar screen-space reservation now automatically fits the Dock's actual post-shrink size so smaller laptops don't lose excess workspace, plus a Reserve Space Fit selector (Tight / Balanced / Roomy) in Settings → Dock → Behavior.",
      },
    },
    {
      title: {
        id: "Fokus Langsung ke Jendela Terakhir Aktif (MRU) & Cycle Stabil Multi-Jendela",
        en: "Direct Focus to Last Active Window (MRU) & Stable Multi-Window Cycling",
      },
      detail: {
        id: "Klik pertama ikon aplikasi multi-jendela di Dock langsung memulihkan jendela terakhir aktif (MRU), klik berikutnya melakukan cycle stabil ke seluruh jendela, dengan opsi Multi-Window App Click (Last Active / Previews) di Settings → Dock.",
        en: "Tracks OS foreground order (MRU) so the first Dock click restores the most recently active window and subsequent clicks deterministically cycle all windows, configurable via Multi-Window App Click (Last Active / Previews) in Settings → Dock.",
      },
    },
    {
      title: {
        id: "Sub-View Khusus Displays di Control Center untuk Multi-Monitor (3+ Layar)",
        en: "Dedicated Displays Sub-View in Control Center for Multi-Monitor (3+ Displays)",
      },
      detail: {
        id: "Menjaga kartu Display tetap ringkas (maks. 2 monitor) dengan tombol Show {count} more › saat 3+ layar terhubung yang membuka sub-view ‹ Display berisi seluruh slider kecerahan monitor.",
        en: "Keeps the main Control Center Display card compact (max 2 monitors) with a Show {count} more › button when 3+ displays are connected, opening a dedicated ‹ Display sub-view with all brightness sliders.",
      },
    },
    {
      title: {
        id: "Tab Sidebar Khusus Displays / Multi-Monitor di Wizzly Settings",
        en: "Dedicated Displays / Multi-Monitor Sidebar Tab in Wizzly Settings",
      },
      detail: {
        id: "Memusatkan kontrol Target Display (Primary / Follow Cursor / Pilih Layar) ke tab sidebar baru Displays / Multi-Monitor lengkap dengan pintasan 1-klik dari tab Dock dan Notch di seluruh 11 bahasa.",
        en: "Centralized Target Display controls (Primary / Follow Cursor / Choose Display) into a new Displays / Multi-Monitor sidebar tab with 1-click shortcuts from Dock and Notch tabs across all 11 languages.",
      },
    },
    {
      title: {
        id: "Slider Kecepatan Animasi Hide & Hover Notch (150–700 ms)",
        en: "Notch Hide & Hover Animation Speed Sliders (150–700 ms)",
      },
      detail: {
        id: "Menambahkan slider Kecepatan Animasi Hide (default 380 ms) dan Kecepatan Animasi Hover (default 400 ms) di Settings → Dynamic Island → General di seluruh 11 bahasa.",
        en: "Added Hide Animation Speed (150–700 ms, default 380 ms) and Hover Animation Speed (150–700 ms, default 400 ms) sliders under Settings → Dynamic Island → General across all 11 languages.",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Optimasi Besar Performa, RAM, CPU, & GPU Idle (Backend, WebView2, CSS Split & Aset)",
        en: "Major Performance, RAM, CPU & Idle GPU Optimizations (Backend, WebView2, CSS Split & Assets)",
      },
      detail: {
        id: "Genie Effect & watcher OS kini murni event-driven, WebView2 TrySuspend/Resume aktif untuk Spotlight & Launchpad tersembunyi, pemecahan CSS global per jendela (−99,4%, 181,9 KB → 1,09 KB), kompresi aset −1,71 MB, cache Direct2D, dan auto-pause Desktop Vinyl 30fps saat tertutup jendela.",
        en: "Made Genie Effect and OS watchers purely event-driven, enabled WebView2 TrySuspend/Resume for hidden Spotlight & Launchpad, split global CSS per window (−99.4%, 181.9 KB → 1.09 KB), trimmed 1.71 MB of assets, cached Direct2D resources, and auto-paused 30fps Desktop Vinyl when covered.",
      },
    },
    {
      title: {
        id: "Pemilih Lokasi Prayer & Weather Lebih Akurat (Autocomplete, Geocoding & Sync 1-Klik)",
        en: "More Accurate Prayer & Weather Location Picker (Autocomplete, Geocoding & 1-Click Sync)",
      },
      detail: {
        id: "70+ preset kota Indonesia & global + alias populer (jogja, sby, bdg, tangsel, dll.), tempel koordinat/link Google Maps, dual geocoding (Open-Meteo + OSM Nominatim), Auto-Detect bertingkat, riwayat lokasi, dan sinkronisasi 1-klik dua arah Weather ↔ Prayer.",
        en: "70+ Indonesian & global city presets + popular aliases, coordinate & Google Maps link parsing, dual geocoding (Open-Meteo + OSM Nominatim), multi-tier Auto-Detect, recent locations, and two-way 1-click Sync between Weather and Prayer across all 11 languages.",
      },
    },
    {
      title: {
        id: "Penyatuan & Peningkatan Mesin Pencarian Cerdas Start / Launchpad & Spotlight",
        en: "Unified & Smarter App Search Across Start / Launchpad & Spotlight",
      },
      detail: {
        id: "Fuzzy subsequence berbobot kedekatan, pencocokan akronim (vsc → Visual Studio Code, tm → Task Manager), kueri multi-kata, alias executable (cmd, wt, calc, taskmgr), serta navigasi keyboard ↑ / ↓ / Enter & Ctrl+Shift+Enter.",
        en: "Unified scoring with proximity-weighted fuzzy subsequence matching, acronym matching (vsc → Visual Studio Code, tm → Task Manager), multi-word queries, executable aliases (cmd, wt, calc, taskmgr), and full keyboard navigation including Ctrl+Shift+Enter.",
      },
    },
    {
      title: {
        id: "Munculkan Dock Otomatis Saat Tombol Start / Windows Ditekan (Fullscreen & Auto-Hide)",
        en: "Auto-Reveal Dock When Pressing the Start / Windows Key (Fullscreen & Auto-Hide)",
      },
      detail: {
        id: "Menekan tombol Start / Windows kini otomatis memunculkan Dock di atas jendela fullscreen maupun mode auto-hide tanpa mencuri fokus Start Menu, lengkap dengan masa tenggang Windows Search & penahanan hover.",
        en: "Pressing the Start / Windows key automatically surfaces the Dock above fullscreen apps or while hidden without stealing Start Menu focus, with a Windows Search grace period and cursor hover retention.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Disk Write Tinggi WpnUserService (svchost.exe / wpndatabase.db-wal) Saat Idle",
        en: "High WpnUserService (svchost.exe / wpndatabase.db-wal) Disk Writes While Active",
      },
      detail: {
        id: "Mengganti polling notifikasi 2,4 detik menjadi watcher direktori event-driven, cache single-flight, backoff adaptif, dan query DND ringan — memangkas panggilan ke WpnUserService hingga >99% saat idle.",
        en: "Replaced continuous 2.4s notification polling with an event-driven directory watcher, single-flight caching, adaptive backoff, and lightweight DND queries — cutting WpnUserService calls by >99% at idle.",
      },
    },
    {
      title: {
        id: "Slider OSD Volume & Brightness Interaktif + Anti-Ganggu Hover Auto-Expand Notch",
        en: "Interactive Volume & Brightness OSD Sliders + Notch Hover Auto-Expand Protection",
      },
      detail: {
        id: "Menahan hover auto-expand saat Live Adhan Banner, OSD, atau banner interaktif tampil, sekaligus membuat bar OSD Volume & Brightness di Notch dapat diklik/geser langsung, scroll ±5%, dan klik ikon speaker untuk Mute/Unmute.",
        en: "Suppressed hover auto-expand while Live Adhan, OSD, or interactive banners are showing, and made Notch Volume & Brightness OSD bars interactive sliders (drag, ±5% scroll wheel on Brightness, click speaker to Mute/Unmute).",
      },
    },
    {
      title: {
        id: "Notifikasi Mute Mic di Notch & Penyembunyian OSD Hardware ThinkPad/OEM (tposd.exe)",
        en: "Missing Mic Mute Notification & ThinkPad/OEM Hardware OSD (tposd.exe) Still Showing",
      },
      detail: {
        id: "Memperluas deteksi mute mikrofon WASAPI ke semua perangkat input (internal, Bluetooth, USB) + mute hardware ThinkPad, serta menyembunyikan otomatis OSD OEM (tposd.exe, osdui.exe, asusosd.exe, dellosd.exe) saat Notch OSD aktif.",
        en: "Expanded WASAPI mic mute detection across all active input devices (built-in, Bluetooth, USB) plus ThinkPad hardware mute, and auto-hides OEM hardware OSDs (tposd.exe, osdui.exe, asusosd.exe, dellosd.exe) while Notch OSD is enabled.",
      },
    },
    {
      title: {
        id: "Angka Badge Notifikasi Bocor / Duplikat Antara Aplikasi Desktop & Web PWA",
        en: "Notification Badge Counts Leaking Between Desktop Apps & Web PWAs",
      },
      detail: {
        id: "Pencocokan notifikasi berbasis isolasi identitas & tiered best-match antara PWA, profil browser, aplikasi UWP/Store, dan Win32 agar tiap notifikasi (mis. WhatsApp Desktop vs Web) hanya tampil di 1 ikon Dock terbaik.",
        en: "Added identity-isolated tiered notification matching across PWAs, browser profiles, UWP/Store, and Win32 apps so badges (e.g., WhatsApp Desktop vs WhatsApp Web) strictly appear on a single best-matching Dock icon.",
      },
    },
    {
      title: {
        id: "Photo Mechanic Nge-blink / Panel Putih Polos & Deteksi Palsu Fullscreen CorelDRAW",
        en: "Photo Mechanic Flickering/Blank Panels & CorelDRAW False Borderless Fullscreen",
      },
      detail: {
        id: "Mengecualikan Photo Mechanic dari suntikan PrintWindow & WS_EX_LAYERED Genie, serta mengecualikan CorelDRAW dari deteksi palsu borderless fullscreen sambil tetap mendukung mode F9 Full-Screen Preview.",
        en: "Excluded Photo Mechanic from PrintWindow and WS_EX_LAYERED Genie injections with clean child redraws, and excluded CorelDRAW from false borderless fullscreen detection while keeping F9 Full-Screen Preview working properly.",
      },
    },
    {
      title: {
        id: "Ikon Kecil Berbingkai 1px di Dalam Squircle & Duplikasi Shortcut Start Menu",
        en: "Small App Icons Showing 1px Outer Box Inside Squircles & Duplicate Start Shortcuts",
      },
      detail: {
        id: "Otomatis mendeteksi dan membuang bingkai 1–2px Windows Shell pada ikon kecil lawas, mempertahankan indeks ikon .lnk (OneDrive/Office), serta menyempurnakan deduplikasi Start Menu (mis. Magnifier/Magnify).",
        en: "Automatically strips hollow 1–2px Windows Shell frames from legacy small icons (including cached icons), preserves .lnk icon indexes (OneDrive/Office), and improves Start Menu deduplication (e.g., Magnifier/Magnify).",
      },
    },
    {
      title: {
        id: "Posisi Popover Control Center, Wi-Fi, Sound & Pemotongan di Multi-Monitor (3+ Layar)",
        en: "Control Center, Wi-Fi & Sound Popover Shifting and Top Clipping on 3+ Monitors",
      },
      detail: {
        id: "Menjangkarkan popover akurat di atas cluster Control Center/Wi-Fi/Sound saat indikator RAM/CPU atau Speed aktif, serta menaikkan tinggi permukaan Dock (540 → 620 px) dengan scroll aman viewport.",
        en: "Anchored popovers accurately above the Control Center / Wi-Fi / Sound cluster when RAM/CPU or Speed indicators are enabled, and raised Dock surface height (540 → 620 px) with viewport-safe scrolling.",
      },
    },
    {
      title: {
        id: "Kontras Tema Glass Desktop Calendar Widget & Deadlock WebView2 Event Editor",
        en: "Desktop Calendar Widget Glass Theme Contrast & Event Editor WebView2 Deadlock",
      },
      detail: {
        id: "Tema Glass kini membaca luminansi wallpaper secara live untuk beralih otomatis antara Light Frosted & Smoked Dark Glass, serta merombak jendela Event Editor menjadi WebView2 reusable non-blocking.",
        en: "Samples live wallpaper luminance under the widget so Glass automatically switches between Light Frosted and Smoked Dark Glass, and rebuilt the Event Editor as a reusable non-blocking WebView2 window.",
      },
    },
    {
      title: {
        id: "Tab Clip Notch Gagal Copy Setelah Lama Aktif & Tab Wellness Tetap Muncul Saat Nonaktif",
        en: "Dynamic Island Clip Tab Copy Failure After Long Uptime & Wellness Tab Visibility",
      },
      detail: {
        id: "Memperbaiki kontrak handle OpenClipboard Win32 dengan retry & pemulihan pasca sleep (Copied ✓ hanya tampil jika sukses), serta otomatis menyembunyikan tab Wellness saat dimatikan.",
        en: "Fixed the Win32 OpenClipboard owner contract with serialized retries and post-sleep self-healing (Copied ✓ only shows on real success), and properly hides the Wellness tab when disabled.",
      },
    },
    {
      title: {
        id: "Kalkulator Spotlight: Desimal Koma Indonesia & Prioritas Pangkat Negatif (-2^2)",
        en: "Spotlight Calculator: Indonesian Comma Decimals & Negative Exponent Precedence (-2^2)",
      },
      detail: {
        id: "Menulis ulang evaluator kalkulator agar mengenali format Indonesia/Eropa (2,5*5 = 12,5; 1.000,5*2 = 2.001), format US, operator Unicode (×, ÷, −), serta prioritas minus unary vs pangkat (-2^2 = -4, 2^3^2 = 512).",
        en: "Rewrote the calculator evaluator for Indonesian/European (2,5*5 = 12,5; 1.000,5*2 = 2.001) and US number formats plus Unicode operators (×, ÷, −), and fixed unary minus vs exponent precedence (-2^2 = -4, 2^3^2 = 512).",
      },
    },
    {
      title: {
        id: "Duplikasi Ikon & Tombol Quit Quick Tray, Kaca Compact Launchpad, & Kebocoran HWND",
        en: "Quick Tray Duplicates & Quit Button, Compact Launchpad Glass & Hidden HWND Leaks",
      },
      detail: {
        id: "Menyempurnakan deduplikasi Quick Tray (mis. SteelSeries Sonar) & penutupan proses WM_CLOSE yang andal, memulihkan material kaca Compact Launchpad pasca CSS split, serta membersihkan kebocoran hidden HWND & destroy Native Notch.",
        en: "Improved Quick Tray deduplication (e.g., SteelSeries Sonar) and reliable WM_CLOSE quitting, restored Compact Launchpad glass materials after the CSS split, and fixed orphaned hidden HWND leaks & Native Notch destroy safety.",
      },
    },
  ],
};

export const RELEASE_NOTES_V016: ReleaseNotes = {
  version: "0.1.6",
  date: "2026-12-07",
  summary: {
    id: "Posisi Dock vertikal Kiri/Bawah/Kanan, indikator kecepatan internet real-time di Dock, tab Alerts & OSD dengan toggle per-kategori, pengaturan urutan tab Notch & OSD Mic Mute, kecerahan multi-monitor (WMI + DDC/CI), tombol cepat Energy Saver, dropdown kustom macOS Sequoia, panel Wi-Fi native lebih halus, serta 9 perbaikan stabilitas multi-monitor, browser & widget.",
    en: "Adds Left/Bottom/Right Dock screen position, real-time Internet Speed indicator in Dock, dedicated Alerts & OSD sidebar tab with per-category toggles, customizable Notch tab order & live Mic Mute OSD, native multi-monitor brightness (WMI + DDC/CI), quick Energy Saver toggle, macOS Sequoia custom dropdowns, smoother native Wi-Fi panel, and 9 multi-monitor, browser & widget stability fixes.",
  },
  added: [
    {
      title: {
        id: "Pilihan Posisi Dock di Layar (Left | Bottom | Right)",
        en: "Dock Screen Position (Left | Bottom | Right)",
      },
      detail: {
        id: "Mendukung penuh Dock vertikal di sisi Kiri dan Kanan layar: reservasi AppBar ABE_LEFT/ABE_RIGHT, magnifikasi sumbu-Y ke dalam, drag-reorder & tarik ke dalam untuk unpin, Status Pill vertikal ringkas, popover menyamping tanpa terpotong, animasi auto-hide horizontal, dan Live Mini Dock Preview di Settings → Dock → General (11 bahasa).",
        en: "Full vertical Dock support on the Left and Right edges with native ABE_LEFT/ABE_RIGHT AppBar reservation, Y-axis inward magnification, Y-axis drag-reorder & drag-inward unpin, compact vertical Status Pill, side-opening popovers without clipping, horizontal auto-hide slide, and an updated Live Mini Dock Preview in Settings → Dock → General across all 11 languages.",
      },
    },
    {
      title: {
        id: "Indikator Kecepatan Internet Real-Time di Dock (Default OFF)",
        en: "Real-Time Internet Speed Indicator in Dock (Default OFF)",
      },
      detail: {
        id: "Pill ringkas 2 baris (↓ unduh & ↑ unggah, update tiap 1 detik saat aktif dan 0 polling saat nonaktif) dengan angka tabular anti-geser, mendukung tema Gelap/Terang dan Dock Vertikal — klik untuk buka System Monitor. Toggle tersedia di Settings → Overview & Settings → Dock → Extras.",
        en: "Compact 2-line speed pill (↓ download & ↑ upload, updating every 1s when enabled with zero polling when disabled) using fixed-width tabular numbers, supporting Dark/Light themes and Vertical Dock — clicking opens System Monitor. Toggles available in Settings → Overview and Settings → Dock → Extras.",
      },
    },
    {
      title: {
        id: "Menu Sidebar Khusus Alerts & OSD + Toggle Per-Kategori",
        en: "Dedicated Alerts & OSD Sidebar Tab + Per-Category Toggles",
      },
      detail: {
        id: "Memindahkan System Alerts & OSD ke tab sidebar tersendiri dengan toggle individual untuk 11 kategori Live Notifikasi dan 3 kategori OSD (Volume, Brightness, Mic Mute), lengkap dengan master switch, penghitung aktif (X / 11, X / 3), dan tombol Aktifkan/Matikan Semua di 11 bahasa.",
        en: "Moved System Alerts & OSD into its own Alerts & OSD sidebar tab with individual switches for 11 Live Notification categories and 3 OSD categories (Volume, Brightness, Mic Mute), master switches, active counters (X / 11, X / 3), and Enable All / Disable All actions across all 11 languages.",
      },
    },
    {
      title: {
        id: "Pengaturan Urutan Tab Notch & Toggle Penuh Media Player di Notch",
        en: "Custom Notch Tab Order & Full Media Player Toggle in Notch",
      },
      detail: {
        id: "Susun ulang urutan tab Notch (Media, Shelf, Focus, Clip, Prayer) lewat drag-and-drop langsung di bar tab Notch atau daftar seret & tombol ↑ / ↓ + Reset di Settings → Dynamic Island → Content. Mematikan Media Player kini menyembunyikan tab Media, alert ganti lagu, dan lirik.",
        en: "Reorder Notch tabs (Media, Shelf, Focus, Clip, Prayer) via direct drag-and-drop on the Notch tab bar or the drag list, ↑ / ↓ buttons, and Reset in Settings → Dynamic Island → Content — opening the leftmost enabled tab by default. Disabling Media Player now hides the Media tab, track alerts, and lyrics.",
      },
    },
    {
      title: {
        id: "Notifikasi Live Mic Mute / Unmute (OSD) di Notch",
        en: "Live Mic Mute / Unmute Notification (OSD) in Notch",
      },
      detail: {
        id: "Memantau status mute mikrofon default Windows lewat WASAPI native dan menampilkan pill OSD animasi Mic Muted / Mic Active di WebView Notch maupun Native Notch lengkap dengan ikon mikrofon, nama perangkat input, dan lencana status di seluruh 11 bahasa.",
        en: "Monitors the default Windows audio input mute state via native WASAPI and displays an animated Mic Muted / Mic Active OSD pill in both WebView Notch and Native Notch with microphone icon, input device name, and localized status badges across all 11 languages.",
      },
    },
    {
      title: {
        id: "Pengaturan Kecerahan Multi-Monitor Native (WMI + DDC/CI)",
        en: "Native Multi-Monitor Brightness Control (WMI + DDC/CI)",
      },
      detail: {
        id: "Menggabungkan WMI untuk layar internal laptop dan DDC/CI untuk monitor eksternal lengkap dengan nama monitor, menampilkan slider kecerahan per-monitor yang mulus di kartu Display Control Center (WebView Dock maupun Native Dock).",
        en: "Combines WMI for built-in laptop panels and DDC/CI for external monitors with display names, presenting smooth per-monitor brightness sliders in Control Center's Display card across both WebView Dock and Native Dock.",
      },
    },
    {
      title: {
        id: "Tombol Cepat Energy Saver di Halaman Utama Control Center",
        en: "Quick Energy Saver Toggle on Control Center Main Page",
      },
      detail: {
        id: "Kartu quick toggle Energy Saver satu klik langsung di halaman utama Control Center dengan ikon daun & status aktif amber, sinkron real-time dengan sub-menu Battery dan Status Pill, serta status nonaktif saat tidak didukung di daya AC.",
        en: "One-click Energy Saver tile right on the Control Center main page with leaf icon and amber active state, synced live with the Battery sub-menu and Dock Status Pill, plus disabled handling when unsupported on AC power.",
      },
    },
    {
      title: {
        id: "Banner & Pemeriksaan Pembaruan Microsoft Store Native (MSIX)",
        en: "Native Microsoft Store Update Check & Banner (MSIX)",
      },
      detail: {
        id: "Pemeriksaan pembaruan paket Microsoft Store otomatis dan manual lengkap dengan banner di Settings (Update Now, Open Store, Later) serta tombol cek manual di Settings → About.",
        en: "Automatic and manual Microsoft Store package update checks with an in-Settings update banner (Update Now, Open Store, Later) and a manual check button in Settings → About.",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Panel Wi-Fi Control Center Lebih Halus & Toggle Radio Wi-Fi Native",
        en: "Smoother Control Center Wi-Fi Panel & Native Wi-Fi Radio Toggle",
      },
      detail: {
        id: "In-place sub-view (‹ kembali) tanpa membongkar ulang popup kaca, pre-warm cache, pemindaian ulang otomatis pasca WlanScan, pemisahan Known vs Available Networks, animasi expand dengan spinner koneksi, dan toggle radio Wi-Fi native Windows.",
        en: "Upgraded to an in-place sub-view (‹ back) without rebuilding the glass popup, featuring pre-warmed caching, post-scan auto re-fetching, separate Known vs Available Networks sections, smooth expand animations with live connection spinner, and a native Windows Wi-Fi radio toggle.",
      },
    },
    {
      title: {
        id: "Perapihan Navigasi & Tata Letak Wizzly Settings",
        en: "Cleaner Settings Navigation & Layout",
      },
      detail: {
        id: "Menggabungkan Dock & Taskbar, Dock Extras, dan Dock Apps menjadi 1 tab Dock dengan 3 segmen atas (General | Dock Extras | Dock Apps), memisahkan Prayer Times ke menu sidebar tersendiri, dan merombak Widgets menjadi galeri 4 kartu dengan navigasi ‹ Widgets.",
        en: "Unified Dock & Taskbar, Dock Extras, and Dock Apps into a single Dock tab with 3 top segments (General | Dock Extras | Dock Apps), promoted Prayer Times to its own sidebar tab, and redesigned Widgets into a 4-card gallery with ‹ Widgets drill-down navigation.",
      },
    },
    {
      title: {
        id: "Custom Dropdown Bergaya macOS Sequoia",
        en: "macOS Sequoia-Style Custom Dropdown",
      },
      detail: {
        id: "Mengganti seluruh <select> bawaan di Settings dengan dropdown kaca buram kustom: flip otomatis sesuai viewport, highlight biru macOS, centang aktif, sublabel resolusi & badge bahasa, tema Gelap/Terang, dan navigasi keyboard penuh.",
        en: "Replaced all native <select> menus in Settings with custom frosted-glass dropdowns featuring automatic viewport flipping, macOS blue highlight, active checkmarks, resolution sublabels & language badges, Dark/Light themes, and full keyboard navigation.",
      },
    },
    {
      title: {
        id: "Spotlight Search Lebih Bersih Tanpa Outer Drop Shadow",
        en: "Cleaner Spotlight Search Without Outer Drop Shadow",
      },
      detail: {
        id: "Menghapus bayangan luar (outer drop shadow) pada Spotlight di keempat gaya kaca agar tampil lebih bersih dan menyatu dengan desktop.",
        en: "Removed outer drop shadows on Spotlight across all 4 glass styles for a cleaner blend with the desktop.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Desktop Clock & Widget Hilang Saat Menekan Win + D di Windows 11",
        en: "Desktop Clock & Widgets Disappearing on Win + D on Windows 11",
      },
      detail: {
        id: "Memperluas deteksi desktop terangkat di Windows 11 agar widget tetap tampil saat Win + D meski seluruh jendela di-minimize/cloak, dan langsung turun rapi saat ada jendela dibuka atau dipulihkan.",
        en: "Expanded Windows 11 raised desktop-host detection so widgets stay visible during Win + D even when all windows are minimized or cloaked, and immediately lower behind apps when any window opens or restores.",
      },
    },
    {
      title: {
        id: "Desktop Clock & Widget Sempat Menimpa Aplikasi Baru / Restored",
        en: "Desktop Clock & Widgets Briefly Overlapping Newly Opened / Restored Apps",
      },
      detail: {
        id: "Menyempurnakan Z-order desktop agar widget hanya naik saat benar-benar dalam mode Win + D, selalu mengalah pada jendela baru/splash/topmost, serta tetap di belakang aplikasi Administrator (UIPI).",
        en: "Refined desktop layer Z-order so widgets are only promoted during genuine Win + D, yield properly to newly launching/splash/topmost windows, and remain behind Administrator windows under UIPI.",
      },
    },
    {
      title: {
        id: "Buka Jendela ke-2/ke-3 Edge & Browser Lain di Profil Sama + Perbaikan PWA Edge",
        en: "Opening 2nd/3rd Windows in Edge & Chromium/Gecko Browsers + Edge PWA Fixes",
      },
      detail: {
        id: "Mempertahankan --profile-directory dengan --new-window / -new-window, menambahkan Middle-click & Shift + Left-click pada ikon Dock serta Open New Window untuk aplikasi berjalan, preset Microsoft Edge, dan perbaikan deteksi/ikon/peluncuran PWA MSIX Edge.",
        en: "Preserves --profile-directory with --new-window / -new-window, adds Middle-click & Shift + Left-click on Dock icons plus Open New Window for unpinned running apps, adds Microsoft Edge preset, and fixes Edge MSIX PWA detection, naming, icons, and launching.",
      },
    },
    {
      title: {
        id: "Sinkronisasi Baterai, Media, Volume, Kecerahan & Active Dots Macet + Deteksi Spotify",
        en: "Battery, Media, Volume, Brightness & Active Dots Stalling + Spotify Detection",
      },
      detail: {
        id: "Memperbaiki konflik COM apartment dengan timeout ketat WinRT/WMI agar status tak pernah macet pasca sleep/wake, grace cache SMTC 2.5s + fallback jendela desktop Spotify, serta event resync daya/bangun instan.",
        en: "Fixed COM apartment conflicts and added strict WinRT/WMI timeouts so updates never stall after sleep/wake or long uptime, added a 2.5s SMTC grace cache plus Spotify desktop window fallback, and added instant power/resume resync events.",
      },
    },
    {
      title: {
        id: "Flyout Pihak Ketiga (Twinkle Tray, Monitorian) & Quick Settings Tertutup Dock",
        en: "Third-Party Tray Flyouts & Quick Settings Covered or Unclickable Over Dock",
      },
      detail: {
        id: "Dock kini otomatis turun di bawah Z-order flyout aktif yang beririsan, menonaktifkan edge-reveal selama kursor berada di dalam flyout, dan meneruskan klik sepenuhnya.",
        en: "Dock now automatically lowers beneath intersecting foreground flyouts, suppresses edge-reveal while the cursor is inside the flyout, and passes clicks straight through.",
      },
    },
    {
      title: {
        id: "Jendela di Monitor Kedua Tertarik ke Monitor Utama Saat Fullscreen (Dual Monitor)",
        en: "Secondary-Monitor Windows Pulled to Primary When Entering Fullscreen",
      },
      detail: {
        id: "Membatasi penyegaran jendela maximized ketat pada monitor target, mengecualikan jendela fullscreen aktif (termasuk F11/video & UWP), dan mengamankan pemulihan work-area saat perubahan fullscreen.",
        en: "Scoped maximized-window refreshes strictly to the target monitor, excluded active fullscreen windows (including F11/video and UWP), and guarded Explorer/work-area recovery during fullscreen display changes.",
      },
    },
    {
      title: {
        id: "Stabilitas Smart Auto-Hide, Penyembunyian Taskbar Win 11 & Fullscreen Per-Monitor",
        en: "Smart Auto-Hide, Windows 11 Taskbar Hiding & Per-Monitor Fullscreen Stability",
      },
      detail: {
        id: "Meningkatkan stabilitas penyembunyian taskbar Windows 11 & re-entrancy AppBar, memperbaiki glitch Smart Auto-Hide di atas jendela maximized saat klik desktop monitor lain, serta deteksi fullscreen per-monitor.",
        en: "Improved Windows 11 taskbar hiding & AppBar re-entrancy stability, fixed Smart Auto-Hide flickering over maximized windows when clicking the desktop on another monitor, and improved per-monitor fullscreen detection.",
      },
    },
    {
      title: {
        id: "Auto-Hide, Polling & Transisi DPI di Multi-Monitor Vertikal / Beda Scaling",
        en: "Auto-Hide, Polling & DPI Transitions on Vertical or Mixed-Scaling Multi-Monitor",
      },
      detail: {
        id: "Membatasi deteksi tepi Dock & Notch ketat pada koordinat monitor aktif (mencegah false trigger pada monitor bertumpuk vertikal) dan memperbaiki urutan move-before-resize lintas monitor beda DPI (150% ↔ 100%).",
        en: "Clamped Dock & Notch edge detection strictly to active monitor bounds (eliminating false triggers on vertically stacked monitors) and fixed move-before-resize ordering across mixed-DPI displays (e.g., 150% ↔ 100%) in Follow Cursor mode.",
      },
    },
    {
      title: {
        id: "Checkbox Halaman Akhir Installer NSIS Kosong (PL/ID/MS) + Paritas Terjemahan Widget",
        en: "NSIS Finish Page Blank Checkbox (PL/ID/MS) + Widget Translation Parity",
      },
      detail: {
        id: "Menambahkan file bahasa kustom NSIS UTF-8 lengkap untuk Polski, Indonesia, dan Melayu agar checkbox pintasan desktop & semua dialog tampil utuh, serta 100% paritas key ukuran widget di seluruh 11 bahasa.",
        en: "Added complete custom UTF-8 NSIS language files for Polish, Indonesian, and Malay so the Finish Page desktop shortcut checkbox and installer dialogs render cleanly, and synced missing widget size keys to 100% parity across all 11 languages.",
      },
    },
  ],
};

export const RELEASE_NOTES_V015: ReleaseNotes = {
  version: "0.1.5",
  date: "2026-12-05",
  summary: {
    id: "Dukungan multi-monitor untuk Desktop Widgets, reservasi ruang layar Notch & Dock (AppBar), jendela Launchpad khusus (Compact & Fullscreen), gaya ikon Wizzly Pack, 5 bahasa baru (total 11 bahasa), perombakan Settings bergaya macOS, animasi Dock 120Hz–240Hz, shortcut Win+1..0, serta 24 perbaikan stabilitas & kompatibilitas.",
    en: "Adds multi-monitor support for Desktop Widgets, Notch & Dock screen space reservation (AppBar), dedicated Compact & Fullscreen Launchpad, Wizzly Pack icon style, 5 new languages (11 total), macOS-style Settings redesign, 120Hz–240Hz Dock animations, Win+1..0 shortcuts, and 24 stability & compatibility fixes.",
  },
  added: [
    {
      title: {
        id: "Dukungan Multi-Monitor & Persistensi Posisi untuk Desktop Widgets",
        en: "Multi-Monitor Support & Virtual-Desktop Persistence for Widgets",
      },
      detail: {
        id: "Kontrol Target Display independen per widget (Primary / Follow Cursor / Choose Display + Refresh) di Settings → Widget, validasi koordinat virtual desktop (termasuk koordinat negatif), penyesuaian DPI & blur wallpaper per-monitor, serta fallback aman saat monitor sekunder dilepas.",
        en: "Independent Target Display controls per widget (Primary / Follow Cursor / Choose Display with monitor picker and Refresh) in Settings → Widget, cross-monitor coordinate validation (including negative coordinates), per-monitor DPI & wallpaper blur adaptation, and safe fallback when a display disconnects.",
      },
    },
    {
      title: {
        id: "Reservasi Ruang Layar untuk Notch / Dynamic Island & Dock",
        en: "Screen Space Reservation for Notch / Dynamic Island & Dock",
      },
      detail: {
        id: "Opsi Reserve Screen Space untuk Notch dan Dock (default OFF) yang mendaftarkan Win32 Top & Bottom AppBar (SHAppBarMessage) multi-monitor sehingga jendela maximized & side-by-side Snap terjepit rapi di antara Island dan Dock.",
        en: "Reserve Screen Space options for Notch and Dock (default OFF) registering multi-monitor Win32 Top & Bottom AppBars (SHAppBarMessage) so maximized and side-by-side snapped windows fit neatly between Dynamic Island and the Dock.",
      },
    },
    {
      title: {
        id: "Jendela Launchpad Khusus (Gaya Compact & Fullscreen)",
        en: "Dedicated Launchpad Window (Compact & Fullscreen Styles)",
      },
      detail: {
        id: "Jendela Launchpad baru dengan mode Compact & Fullscreen berhalaman, folder Utilities, pencarian instan, latar wallpaper kaca buram, tombol ganti mode langsung, pin ke Dock, kontrol Power, dan auto-cleanup memori idle.",
        en: "Dedicated Launchpad window supporting Compact and paginated Fullscreen modes with a Utilities folder, instant search, frosted wallpaper backdrop, one-click Compact ↔ Fullscreen toggle, pin-to-Dock, Power controls, and idle memory cleanup.",
      },
    },
    {
      title: {
        id: "Gaya Ikon Wizzly Pack & Normalisasi Squircle Hemat Memori",
        en: "Wizzly Pack Icon Style & Memory-Efficient Squircle Normalization",
      },
      detail: {
        id: "Menambahkan tema ikon Wizzly Pack dan gaya ikon Normalized dengan mesin normalisasi squircle seragam berbasis cache LRU hemat memori.",
        en: "Added the Wizzly Pack icon theme and Normalized icon style powered by a uniform squircle normalization engine backed by a compact LRU cache.",
      },
    },
    {
      title: {
        id: "5 Bahasa Baru — Total 11 Bahasa Bawaan",
        en: "5 New Languages — 11 Built-in Languages Total",
      },
      detail: {
        id: "Lokalisasi penuh untuk Tiếng Việt, Polski (kontribusi oleh dbrzezinsky), Português (Brasil), Español, dan Українська di UI, widget Win32, auto-deteksi Windows, dan installer NSIS.",
        en: "Full localization for Vietnamese, Polish (contributed by dbrzezinsky), Brazilian Portuguese, Spanish, and Ukrainian across frontend UI, native Win32 widgets, Windows auto-detection, and NSIS installer.",
      },
    },
    {
      title: {
        id: "Sensitivitas Auto-Hide Dock (Ketat / Normal / Sensitif) & Anti-Ganggu Scrollbar",
        en: "Dock Auto-Hide Edge Sensitivity & Scrollbar Drag Protection",
      },
      detail: {
        id: "Menipiskan zona pemicu tepi bawah default dari 18px menjadi 4px (Normal) dengan 3 tingkat sensitivitas (Tight 3px + 140ms, Normal 4px, Sensitive 12px) serta perlindungan klik-drag scrollbar/timeline di tepi bawah.",
        en: "Slimmed the default bottom-edge trigger zone from 18px to 4px (Normal) with 3 sensitivity levels (Tight, Normal, Sensitive) and anti-interference protection while dragging scrollbars or timelines near the bottom edge.",
      },
    },
    {
      title: {
        id: "Pengaturan Skala Ukuran Notch / Dynamic Island (85% – 140%)",
        en: "Notch / Dynamic Island Size Scale (85% – 140%)",
      },
      detail: {
        id: "Slider Notch Scale (85%–140%, step 5%, default 100%) dengan pratinjau langsung di Settings → Notch agar nyaman di layar 1440p/2K dan 4K pada WebView Notch maupun Native Notch.",
        en: "Notch Scale slider (85%–140%, step 5%, default 100%) with live preview in Settings → Notch for comfortable sizing on 1440p/2K and 4K displays across WebView and Native Notch.",
      },
    },
    {
      title: {
        id: "Pengaturan Privasi Clipboard History",
        en: "Clipboard History Privacy Controls",
      },
      detail: {
        id: "Grup baru di Settings → Notch → Content & Alerts: matikan perekaman clipboard sepenuhnya, mode in-memory only (RAM saja tanpa tulis ke disk), serta tombol hapus permanen seluruh riwayat.",
        en: "New controls in Settings → Notch → Content & Alerts to disable clipboard recording completely, run in-memory only without saving to disk, or permanently clear all stored history.",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Startup Instan Tanpa Delay pada Versi Microsoft Store (MSIX)",
        en: "Instant Startup Without Delay on Microsoft Store (MSIX) Version",
      },
      detail: {
        id: "Memperbarui Launch on Startup MSIX menggunakan Task Scheduler logon berprioritas tinggi ke App Execution Alias wizzly.exe agar secepat versi .exe, dengan migrasi otomatis dan fallback WinRT StartupTask.",
        en: "Upgraded MSIX Launch on Startup to register a high-priority logon Task Scheduler entry targeting the wizzly.exe App Execution Alias for instant startup matching .exe, with automatic migration and WinRT StartupTask fallback.",
      },
    },
    {
      title: {
        id: "Perombakan Desain Bergaya macOS System Settings & Setup Assistant",
        en: "macOS System Settings & Setup Assistant UI Redesign",
      },
      detail: {
        id: "Merombak Settings dan Setup Wizard dengan palet Gelap & Terang ala macOS, ikon vektor dalam badge squircle warna Apple, 3 kartu preset Quick Setup, Feature Directory 2 kolom, dan Smart Search (Ctrl + F / Esc).",
        en: "Redesigned Settings and Setup Wizard in authentic macOS System Settings & Setup Assistant style with Light & Dark palettes, squircle badge icons, 3 Quick Setup presets, 2-column Feature Directory, and Smart Search (Ctrl + F / Esc).",
      },
    },
    {
      title: {
        id: "Tampilan Notch Lebih Bersih Tanpa Drop Shadow Luar",
        en: "Cleaner Notch Appearance Without Outer Drop Shadow",
      },
      detail: {
        id: "Menghapus seluruh bayangan luar pada WebView Notch dan Native Notch di semua state (idle, expanded, ambient, alert, pomodoro, shelf, jadwal sholat) sambil mempertahankan garis inset tipis.",
        en: "Removed outer drop shadows on both WebView Notch and Native Notch across all states while preserving the crisp inset border.",
      },
    },
    {
      title: {
        id: "Dukungan Native High-Refresh-Rate (120Hz–240Hz) & Respons Hover Dock",
        en: "Native 120Hz–240Hz Dock Magnification & Faster Hover Response",
      },
      detail: {
        id: "Menghapus batas 60 FPS pada magnifikasi Dock dengan frame-rate-independent spring damping, mengisolasi tooltip hover, dan mempercepat polling pendekatan tepi bawah (85ms → 12ms).",
        en: "Removed the 60 FPS cap on Dock magnification with frame-rate-independent spring damping, isolated icon hover tooltips, and accelerated bottom-edge approach polling (85ms → 12ms).",
      },
    },
    {
      title: {
        id: "Spotlight Search (Alt + Space) Instan dengan Reuse Jendela",
        en: "Instant Spotlight Search (Alt + Space) with Window Reuse",
      },
      detail: {
        id: "Menggunakan ulang jendela Spotlight tersembunyi (< 15ms saat dibuka kembali) dengan mode hemat memori serta pembersihan otomatis setelah 3 menit idle sehingga RAM kembali ke 0 MB.",
        en: "Reuses the hidden Spotlight window for sub-15ms reopen latency, paired with low-memory mode and automatic cleanup after 3 minutes idle so RAM returns to 0 MB.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Freeze Saat Ubah Pengaturan Dock & Taskbar serta Settings Gagal Dibuka Ulang",
        en: "Freeze on Dock/Taskbar Settings & Settings Failing to Reopen",
      },
      detail: {
        id: "Memindahkan broadcast Win32 shell/work-area ke background thread terserialisasi, penyimpanan dock-config.json atomik dengan pemulihan .bak, serta pemulihan crash WebView2 Settings.",
        en: "Moved blocking Win32 shell/work-area broadcasts to a serialized background thread, made dock-config.json saves atomic with .bak recovery, and hardened Settings reopening & crash recovery.",
      },
    },
    {
      title: {
        id: "Shortcut Win + 1..0 & Reliabilitas Seluruh Shortcut Win + <key>",
        en: "Win + 1..0 Shortcuts & Overall Win + <key> Reliability",
      },
      detail: {
        id: "Keyboard hook out-of-process memastikan semua shortcut native Windows berjalan 100% tanpa nyangkut, ditambah Win + 1..0 & Win + Shift + 1..0 saat Taskbar disembunyikan.",
        en: "Upgraded the out-of-process keyboard hook so all native Windows shortcuts run reliably, and added Win + 1..0 and Win + Shift + 1..0 when the Windows Taskbar is hidden.",
      },
    },
    {
      title: {
        id: "Pemulihan Otomatis Taskbar Windows Saat Dock Crash / Panic",
        en: "Automatic Windows Taskbar Recovery on Fatal Dock Crash or Panic",
      },
      detail: {
        id: "Langsung menyembunyikan Dock, melepas reservasi ruang layar, dan mengembalikan Taskbar bawaan Windows apabila proses WebView2 Dock keluar, crash berulang, atau panic.",
        en: "Immediately hides a crashed Dock, releases screen-space reservation, and restores the native Windows Taskbar if the Dock WebView2 process exits or panics.",
      },
    },
    {
      title: {
        id: "Animasi Bounce Notifikasi Tidak Berhenti Setelah Aplikasi Dibuka",
        en: "Notification Bounce Animation Not Stopping After Opening an App",
      },
      detail: {
        id: "Pelacakan flashing per-PID, batas maksimal 12 detik per burst, penghapusan status saat fokus/tutup, dan cooldown untuk mengabaikan echo flash Windows (mis. Telegram).",
        en: "Added per-PID flash tracking, a 12-second max bounce cap per burst, immediate clearing on focus/close, and a cooldown to ignore trailing Windows flash echoes.",
      },
    },
    {
      title: {
        id: "Ikon Unpinned Nyangkut Setelah Ditutup / Di-Kill via Task Manager",
        en: "Unpinned App Icons Stuck in Dock After Closing or Task Manager Kill",
      },
      detail: {
        id: "Memvalidasi proses anak UWP aktif untuk membersihkan ApplicationFrameWindow mati serta mengecualikan jendela WS_EX_NOACTIVATE dan popup milik jendela utama.",
        en: "Verifies live UWP child processes to clear dead ApplicationFrameWindow entries and excludes non-interactive WS_EX_NOACTIVATE / owned popups from leaving ghost icons.",
      },
    },
    {
      title: {
        id: "Aplikasi Terbuka (Admin, Anti-Cheat, UWP) Tidak Muncul di Dock",
        en: "Open Apps Missing from Dock (Elevated, Protected & UWP Windows)",
      },
      detail: {
        id: "Fallback process snapshot & ekstraksi HICON untuk aplikasi Administrator/protected/anti-cheat, jendela UWP & WS_EX_APPWINDOW bertitle kosong, serta menampilkan Wizzly Settings di Dock.",
        en: "Added process-snapshot fallback and HICON extraction for elevated, protected, and anti-cheat apps, preserved untitled WS_EX_APPWINDOW & UWP windows, and showed Wizzly Settings in Dock.",
      },
    },
    {
      title: {
        id: "Gestur Touchpad 3 Jari Swipe ke Bawah Saat Taskbar Disembunyikan",
        en: "3-Finger Touchpad Swipe Down (Show Desktop) When Taskbar Is Hidden",
      },
      detail: {
        id: "Meneruskan pesan shell/taskbar ke Shell_TrayWnd asli Explorer serta melewatkan event tombol Win sintetis Precision Touchpad (scanCode == 0) tanpa diubah.",
        en: "Forwarded shell/taskbar messages to Explorer's Shell_TrayWnd and passed synthetic Precision Touchpad Win key events (scanCode == 0) through untouched.",
      },
    },
    {
      title: {
        id: "Helium Browser & Fork Chromium Lain Salah Terdeteksi Sebagai Chrome",
        en: "Helium Browser & Chromium Forks Misidentified as Google Chrome",
      },
      detail: {
        id: "Memeriksa jalur .exe dan metadata PE sehingga fork Chromium mendapat identitas, nama, pin Dock, ikon, jangkar Genie, dan label Mixer/SMTC terpisah.",
        en: "Inspects executable path and PE metadata so Chromium forks get distinct identities, display names, Dock pins, icons, Genie anchors, and Mixer/SMTC labels.",
      },
    },
    {
      title: {
        id: "Dock Tidak Sembunyi Saat Window Snap Side-by-Side & Bayangan Blokir Klik",
        en: "Dock Not Hiding on Side-by-Side Snapped Windows & Shadow Blocking Clicks",
      },
      detail: {
        id: "Smart Auto-Hide kini mengenali jendela Snap sejajar & mengambang yang menyentuh area Dock (dengan click-through penuh) serta memperketat hitbox agar margin bayangan tidak menahan klik.",
        en: "Smart Auto-Hide now catches side-by-side snapped and floating windows overlapping the Dock with full click-through and tightened resting hitbox padding.",
      },
    },
    {
      title: {
        id: "Penindasan OSD Windows Salah Sasaran pada Snipping Tool & Dialog Explorer",
        en: "Windows OSD Suppressor Affecting Snipping Tool & Explorer Dialogs",
      },
      detail: {
        id: "Membatasi deteksi OSD native khusus overlay tengah-bawah explorer.exe dan melewati jendela berbingkai seperti SnippingTool.exe, ScreenClippingHost.exe, dan dialog Explorer.",
        en: "Restricted native OSD suppression strictly to explorer.exe lower-center overlays and skipped titled/framed windows including Snipping Tool and Explorer dialogs.",
      },
    },
    {
      title: {
        id: "Tombol Control Center Hilang di PC Desktop Tanpa Baterai",
        en: "Control Center Button Missing on Desktop PCs Without a Battery",
      },
      detail: {
        id: "Menampilkan ikon Control Center di status strip Dock pada PC tanpa baterai serta mengganti label \"Battery 100%\" menjadi Power / AC Power.",
        en: "Shows a macOS-style Control Center icon in the Dock status strip when no battery is present and displays Power / AC Power instead of \"Battery 100%\".",
      },
    },
    {
      title: {
        id: "Titik Merah Notifikasi Tetap Menyala Meski Notifikasi Sudah Dibersihkan",
        en: "Notification Red Dot Staying Lit After Clearing All Notifications",
      },
      detail: {
        id: "Filter ID dismissed lokal persisten dan watermark waktu Clear All dengan sinkronisasi langsung Notch ↔ Dock lintas restart, termasuk pada build .exe unpackaged.",
        en: "Added a persistent local dismissed-ID filter and Clear All timestamp watermark with instant Notch ↔ Dock sync across restarts.",
      },
    },
    {
      title: {
        id: "Dock Auto-Hide Lambat Sembunyi Saat Kursor Sedikit di Atas Dock",
        en: "Dock Auto-Hide Slow to Hide When Cursor Is Slightly Above Dock",
      },
      detail: {
        id: "Memperketat zona hover tak terlihat di atas pil Dock dari ~58px menjadi ~15px agar auto-hide cepat bekerja dan kontrol aplikasi tepat di atas Dock tetap bisa diklik.",
        en: "Tightened the invisible hover zone above the Dock pill from ~58px to ~15px so auto-hide triggers promptly and app controls just above the Dock remain clickable.",
      },
    },
    {
      title: {
        id: "Tombol Power di Launchpad Gagal & Desktop Widget Hilang Saat Win + D",
        en: "Launchpad Power Buttons & Widgets Disappearing on Show Desktop (Win + D)",
      },
      detail: {
        id: "Tombol Power memakai Win32 API native (LockWorkStation, SetSuspendState, ExitWindowsEx), dan desktop layer manager menjaga 4 widget tetap tampil saat Win + D di Win 10 & Win 11 23H2/24H2+.",
        en: "Switched Power buttons to direct native Win32 APIs and added a desktop layer manager keeping all four widgets visible during Win + D across Windows 10 and Windows 11 23H2/24H2+.",
      },
    },
    {
      title: {
        id: "Deteksi Steam Maximized, Launch AUMID Kustom & Ikon Ganda Dia/Arc/MSIX",
        en: "Maximized Frameless Launchers, Steam AUMID Launch & Dia/Arc Duplicate Icons",
      },
      detail: {
        id: "Mengenali launcher frameless (Steam, Epic, Battle.net, dll.) sebagai window maximized biasa, memperbaiki peluncuran/pin Steam & AUMID, serta menyatukan ikon ganda untuk Dia, Arc, Zen, VLC, OBS.",
        en: "Recognized maximized frameless launchers (Steam, Epic, Battle.net, etc.) as normal windows, self-healed Steam/AUMID pins, and unified duplicate icons for Dia, Arc, Zen, VLC, and OBS.",
      },
    },
    {
      title: {
        id: "Spotlight Kaca Bocor/Scrollbar, Snipping Tool Hang, Privasi Password Manager & Genie Admin",
        en: "Spotlight Glass/Scrollbar, Snipping Tool Hang, Password Manager Privacy & Admin Genie",
      },
      detail: {
        id: "Merapikan sudut kaca/bayangan/scrollbar Spotlight, memperbaiki hang Snipping Tool, memblokir riwayat clipboard password manager, memperbaiki alignment popover Dock, mencegah loop Genie pada jendela Admin, serta deteksi Live Wallpaper.",
        en: "Fixed Spotlight glass clipping & thin scrollbar, Snipping Tool freeze, password manager clipboard privacy, Dock pop-in alignment, Genie UIPI loops on Admin windows, and live wallpaper compatibility.",
      },
    },
  ],
};

export const RELEASE_NOTES_V014: ReleaseNotes = {
  version: "0.1.4",
  date: "2026-12-01",
  summary: {
    id: "Pengaturan format jam 24-Jam / 12-Jam (AM/PM), dukungan 4 bahasa baru (Turki, Mandarin Tradisional & Sederhana, Melayu), optimasi RAM idle WebView2 untuk 1440p/4K, animasi slide halus Auto-Hide Dock & Notch, pemisahan multi-profile browser, klik kanan Start (Win+X) & Spaces (Win+D), serta perbaikan hitbox HiDPI & cover art Amazon Music.",
    en: "Adds 24-Hour / 12-Hour (AM/PM) clock format, 4 new built-in languages (Turkish, Traditional & Simplified Chinese, Malay), WebView2 idle RAM optimizations for 1440p/4K displays, smoother Dock & Notch animations, multi-profile browser separation, Start (Win+X) & Spaces (Win+D) quick actions, plus HiDPI hitbox & Amazon Music artwork fixes.",
  },
  added: [
    {
      title: {
        id: "Pengaturan Format Jam 24-Jam / 12-Jam (AM/PM)",
        en: "24-Hour / 12-Hour (AM/PM) Clock Format Setting",
      },
      detail: {
        id: "Menambahkan opsi Format Jam (24-Jam / 12-Jam) di Settings → System dan Settings → Widget → Desktop Clock di 6 bahasa — tersinkronisasi langsung di jam Dock, jam compact/expanded Notch, waktu selesai timer, jadwal sholat (dengan penyesuaian lebar pill & hitbox AM/PM), Desktop Clock Widget, dan agenda Desktop Calendar.",
        en: "Added a global Clock Format option (24-Hour / 12-Hour) in Settings → System and Settings → Widget → Desktop Clock across all 6 languages — synced live across Dock clock, compact/expanded Notch clock, timer finish times, Prayer Times (with automatic AM/PM pill width & hitbox spacing), Desktop Clock widgets, and Desktop Calendar agenda times.",
      },
    },
    {
      title: {
        id: "Dukungan Bahasa Turki, Mandarin (繁體/简体), & Melayu + Kredit Penerjemah",
        en: "Turkish, Traditional & Simplified Chinese, & Malay Support + Translator Credits",
      },
      detail: {
        id: "Terjemahan lengkap Türkçe (oleh FOXYorj & SlayerVoxy), 繁體中文 (HK/TW), 简体中文, dan Bahasa Melayu di seluruh UI frontend, widget native Win32, installer NSIS, deteksi otomatis bahasa Windows (Auto), serta bagian Terjemahan & Kredit di tab About.",
        en: "Full built-in localizations for Turkish (translated by FOXYorj & SlayerVoxy), Traditional Chinese (HK/TW), Simplified Chinese, and Malay across frontend UI, native Win32 widgets, NSIS installer, automatic Windows UI language detection (Auto), plus a dynamic Translations & Credits section in Settings → About.",
      },
    },
    {
      title: {
        id: "Pengaturan Durasi Animasi & Jeda Auto-Hide Dock",
        en: "Dock Auto-Hide Animation Duration & Hide Delay Controls",
      },
      detail: {
        id: "Menambahkan slider Durasi Animasi Slide Auto-Hide (150–700 ms, default 400 ms) dan Jeda Sebelum Sembunyi (200–1500 ms, default 700 ms) di Settings → Dock saat mode Smart atau Always aktif.",
        en: "Added Auto-Hide Slide Duration (150–700 ms, default 400 ms) and Hide Delay (200–1500 ms, default 700 ms) sliders in Settings → Dock when Smart or Always mode is active.",
      },
    },
    {
      title: {
        id: "Klik Kanan Tombol Start untuk Windows Quick Link (Win + X)",
        en: "Right-Click Start Button for Windows Quick Link (Win + X)",
      },
      detail: {
        id: "Klik kanan pada tombol Start di Dock kini langsung membuka menu bawaan Windows Quick Link (Device Manager, Terminal, Task Manager, Settings, dll.).",
        en: "Right-clicking the Start button on the Dock now opens the native Windows Quick Link menu (Device Manager, Terminal, Task Manager, Settings, etc.).",
      },
    },
    {
      title: {
        id: "Aksi Cepat Show Desktop (Win + D) pada Tombol Spaces / Virtual Desktops",
        en: "Quick Show Desktop (Win + D) on Spaces / Virtual Desktops",
      },
      detail: {
        id: "Klik kanan tombol monitor Spaces di Dock atau tekan Show Desktop (Win + D) di popover Spaces untuk langsung menampilkan/mengembalikan desktop.",
        en: "Right-click the Spaces monitor button on the Dock or click Show Desktop (Win + D) inside the Spaces popover to toggle the desktop immediately.",
      },
    },
    {
      title: {
        id: "Kesiapan Paket Microsoft Store / MSIX",
        en: "Microsoft Store / MSIX Readiness",
      },
      detail: {
        id: "Menambahkan windows.startupTask, windows.appExecutionAlias, deklarasi kapabilitas, serta dukungan auto-start resmi WinRT StartupTask untuk build MSIX.",
        en: "Added windows.startupTask, windows.appExecutionAlias, capability declarations, and native WinRT StartupTask auto-start support for MSIX builds.",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Optimasi RAM Idle WebView2 untuk Monitor 1440p/4K & Uptime Panjang",
        en: "WebView2 Idle RAM Optimizations for 1440p/4K & Long Uptime",
      },
      detail: {
        id: "Mengaktifkan ICoreWebView2_19::SetMemoryUsageTargetLevel(LOW) + purge memori berkala saat idle, memperkecil tekstur backdrop wallpaper Dock dari full-screen menjadi seukuran pill Dock, membatasi cache LRU ikon & lirik, membersihkan indeks Spotlight saat idle, serta trim lembut proses anak WebView2.",
        en: "Enabled ICoreWebView2_19::SetMemoryUsageTargetLevel(LOW) with periodic idle memory purging, shrank the Dock wallpaper backdrop texture from full-screen to Dock pill size, added LRU bounds to icon/lyrics caches, auto-cleared idle Spotlight indexes, and gently trimmed idle WebView2 child working sets.",
      },
    },
    {
      title: {
        id: "Animasi Slide Halus pada Dock Auto-Hide (Mode Smart & Always)",
        en: "Smoother Dock Auto-Hide Slide Animation (Smart & Always)",
      },
      detail: {
        id: "Mode Smart kini meluncur naik-turun dengan halus di atas jendela maximized, mendukung pembatalan animasi turun saat kursor kembali ke tepi bawah, dan menjaga akurasi hitbox selama transisi.",
        en: "Smart mode now slides smoothly up and down over maximized windows, supports mid-slide cancellation when the cursor returns to the bottom edge, and maintains accurate hitboxes throughout the transition.",
      },
    },
    {
      title: {
        id: "Optimasi Kehalusan Animasi & Pengurangan Reflow pada Wizzly Notch",
        en: "Smoother Wizzly Notch Animations & Reduced Reflows",
      },
      detail: {
        id: "Menjaga ukuran swapchain permukaan Notch tetap stabil (760×260), mengoptimalkan ResizeObserver dengan throttle, menghapus transisi properti layout, dan menghaluskan kurva animasi buka/tutup.",
        en: "Kept the Notch window swapchain surface stable (760×260), moved observers to mount-once with throttling, removed layout-property transitions, and refined the opening/closing easing curves.",
      },
    },
    {
      title: {
        id: "Prioritas Metode Donasi Berdasarkan Bahasa di Tab Donate",
        en: "Language-Aware Donation Priority in Settings → Donate",
      },
      detail: {
        id: "Memprioritaskan PayPal dan Binance Pay untuk pengguna internasional serta melipat QRIS (Indonesia) secara default di luar bahasa Indonesia.",
        en: "Prioritizes PayPal and Binance Pay for international users while collapsing QRIS (Indonesia) by default for non-Indonesian locales.",
      },
    },
    {
      title: {
        id: "Cold Boot Lebih Cepat, Penonaktifan EcoQoS Throttling & Menu Klik Kanan WebView2",
        en: "Faster Cold Boot, EcoQoS Throttling Disabled & WebView2 Context Menu Disabled",
      },
      detail: {
        id: "Menunda inisialisasi watcher latar belakang berat saat startup, mematikan EcoQoS throttling Windows pada proses overlay Wizzly, serta menonaktifkan menu klik kanan bawaan browser WebView2 (Back / Refresh / Print / Inspect) tanpa mengganggu Cut/Copy/Paste pada kolom teks.",
        en: "Staggered heavy background startup tasks, disabled Windows EcoQoS power throttling on Wizzly overlay processes, and suppressed the default WebView2 right-click menu (Back / Refresh / Print / Inspect) while keeping Cut/Copy/Paste in text inputs.",
      },
    },
    {
      title: {
        id: "Pelokalan Penuh Opsi Auto-Hide (Smart / Always / Never) & Tooltip Tray",
        en: "Complete Localization for Auto-Hide Options (Smart / Always / Never) & Tray Tooltip",
      },
      detail: {
        id: "Melokalkan tombol opsi Smart / Always / Never untuk Auto-Hide Dock & Notch di seluruh bahasa, serta melokalkan tooltip tombol tray (^) di Dock.",
        en: "Localized the Smart / Always / Never option buttons for Dock and Notch Auto-Hide across all languages and localized the Dock tray (^) button tooltip.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Prompt UAC (consent.exe) & Aplikasi Berkedip Tetap Muncul di Dock",
        en: "UAC Prompts (consent.exe) & Flashing Windows Stay Visible",
      },
      detail: {
        id: "Prompt UAC dan jendela berkedip tetap tampil di Dock meskipun opsi Tampilkan Aplikasi Aktif yang Tidak Di-pin dimatikan, lengkap dengan alert perhatian terlokalisasi di 6 bahasa.",
        en: "UAC prompts and flashing windows stay visible on the Dock even when Show Unpinned Running Apps is turned off, with localized attention alerts in all 6 languages.",
      },
    },
    {
      title: {
        id: "Pergeseran Hitbox Hover & Klik pada Kalender Dock dan Notch Expanded",
        en: "Shifted Hover/Click Hitboxes on Dock Calendar & Expanded Notch",
      },
      detail: {
        id: "Diperbaiki untuk Windows Display Scaling 125%–200%, multi-monitor beda DPI, serta perubahan ukuran viewport/DPI.",
        en: "Fixed across 125%–200% Windows Display Scaling, mixed-DPI multi-monitor setups, and viewport/DPI changes.",
      },
    },
    {
      title: {
        id: "Sinkronisasi Status Jangan Ganggu (DND) Real-Time & Anti False-Positive Startup",
        en: "Real-Time Do Not Disturb (DND) Sync & Startup False-Positive Fix",
      },
      detail: {
        id: "Melalui listener WinRT NotificationModeChanged dan sinkronisasi ulang silent pasca-logon agar DND tidak salah aktif setelah Windows menyala atau membuka kunci layar.",
        en: "Fixed via WinRT NotificationModeChanged listener and post-logon silent resync so DND no longer falsely appears active right after sign-in or unlock.",
      },
    },
    {
      title: {
        id: "Fokus Keyboard Input pada Kalender, Pencarian Lirik & Clipboard",
        en: "Keyboard Input Focus in Calendar Notes, Lyrics Search & Clipboard",
      },
      detail: {
        id: "Fokus ketik pada catatan kalender, pencarian lirik Notch & Karaoke, serta pencarian Clipboard telah diperbaiki.",
        en: "Fixed keyboard input focus for Calendar notes, Notch & Karaoke lyrics search, and Clipboard search.",
      },
    },
    {
      title: {
        id: "Dock Smart Auto-Hide Tidak Lagi Sembunyi Saat Kursor Masih di Atas Dock",
        en: "Smart Auto-Hide Dock Premature Hiding Fix",
      },
      detail: {
        id: "Dock mode Smart tidak lagi langsung tersembunyi ketika kursor masih berada di atas Dock setelah jendela maximized muncul kembali (mis. setelah Win + D).",
        en: "Smart Auto-Hide Dock no longer hides prematurely while the cursor is hovering over it after maximized windows reappear (e.g., after Win + D).",
      },
    },
    {
      title: {
        id: "Pemisahan Ikon & Hover Preview Multi-Profile Browser (Chrome, Brave, Edge, Vivaldi)",
        en: "Multi-Profile Browser Separation (Chrome, Brave, Edge, Vivaldi, etc.)",
      },
      detail: {
        id: "Profil browser yang terbuka bersamaan (2 profil atau lebih) kini tampil terpisah dengan badge profil, preview, fokus, dan pin masing-masing.",
        en: "Separate Dock icons, profile badges, hover previews, focus, and pinning when 2 or more browser profiles are open simultaneously.",
      },
    },
    {
      title: {
        id: "Cover Art Album Amazon Music & SMTC Lain",
        en: "Amazon Music & SMTC Album Cover Art",
      },
      detail: {
        id: "Kini termuat andal dengan pembacaan stream progresif, dukungan BMP/AVIF/ICO, serta penyempurnaan fallback iTunes Search.",
        en: "Now loads reliably with progressive stream reading, BMP/AVIF/ICO support, and improved iTunes artwork fallback.",
      },
    },
    {
      title: {
        id: "Tumpang Tindih Jam & Chip Waktu Sholat pada Mode Compact Notch",
        en: "Compact Notch Clock & Prayer Chip Overlap",
      },
      detail: {
        id: "Diperbaiki dengan alur flex rapi dan penyesuaian lebar pill untuk seluruh kombinasi indikator aktif.",
        en: "Resolved with clean flex flow and adjusted compact pill widths across all active badge combinations.",
      },
    },
  ],
};

export const RELEASE_NOTES_V013: ReleaseNotes = {
  version: "0.1.3",
  date: "2026-11-27",
  notice: {
    tone: "warning",
    title: {
      id: "Pengumuman untuk Pengguna v0.1.2 — Auto-Update Dihapus",
      en: "Notice for v0.1.2 Users — Auto-Updater Removed",
    },
    detail: {
      id: "Fitur auto-update pada v0.1.2 sebelumnya dianggap malware (false positive) oleh Microsoft Defender sehingga membuat aplikasi berhenti berjalan. Di v0.1.3, auto-update telah dihapus sepenuhnya agar Wizzly bisa berjalan lebih lancar. Wajib update ke versi 0.1.3 ini.",
      en: "The auto-updater in v0.1.2 was falsely flagged as malware by Microsoft Defender, causing the app to stop running. In v0.1.3, auto-update has been completely removed so Wizzly runs smoothly. Please update to v0.1.3.",
    },
  },
  summary: {
    id: "Menghapus In-App Auto-Updater untuk mengatasi false positive Microsoft Defender dari v0.1.2, sekaligus membawa Jadwal Sholat & Adzan, Privacy Mic/Kamera, Spaces Switcher, Winamp, dan lokalisasi komunitas. Disarankan mengunduh lewat installer web (.exe) untuk stabilitas terbaik.",
    en: "Removes the In-App Auto-Updater to resolve Microsoft Defender false positives from v0.1.2, while shipping Prayer Times & Adhan reminders, live Mic/Camera privacy indicators, Spaces Switcher, Winamp support, and community locales. Direct web (.exe) download is recommended for best stability.",
  },
  added: [
    {
      title: {
        id: "Tersedia di Microsoft Store (Alternatif — Installer Web Tetap Disarankan)",
        en: "Listed on Microsoft Store (Alternative — Web Installer Recommended)",
      },
      detail: {
        id: "Wizzly v0.1.3 kini tersedia di Microsoft Store sebagai opsi alternatif. Namun versi Store saat ini masih kurang stabil dan Dock tidak langsung muncul saat pertama kali PC dihidupkan — sangat disarankan menggunakan installer langsung via web (.exe).",
        en: "Wizzly v0.1.3 is now listed on the Microsoft Store as an alternative. However, the Store build is currently less stable and the Dock does not appear immediately on first PC startup — downloading the direct web (.exe) installer is strongly recommended.",
      },
    },
    {
      title: {
        id: "Jadwal Sholat & Pengingat Adzan di Wizzly Notch",
        en: "Prayer Times & Adhan Reminders in Wizzly Notch",
      },
      detail: {
        id: "Tab Prayer Times di Notch & sub-tab Prayer di Settings (perhitungan lokal via adhan) untuk 5 waktu sholat, Sunrise, tanggal Hijriah, countdown & progress bar, metode Auto/Kemenag/MWL/ISNA/Umm Al-Qura, mazhab Shafi/Hanafi, mode pill ringkas, pengingat suara, pencarian kota, deteksi lokasi otomatis, serta koordinat manual.",
        en: "Dedicated Prayer Times tab in Notch & Prayer sub-tab in Settings powered locally by adhan: 5 daily prayers, Sunrise, Hijri date, countdown & progress bar, Auto/Kemenag/MWL/ISNA/Umm Al-Qura methods, Shafi/Hanafi madhab, compact pill mode, sound reminders, city search, auto-location, and manual coordinates.",
      },
    },
    {
      title: {
        id: "Mode Auto-Hide Seragam (Smart / Always / Never) untuk Dock & Notch",
        en: "Uniform Auto-Hide (Smart / Always / Never) for Dock & Notch",
      },
      detail: {
        id: "Mode Smart Dock tetap tampil rapi di desktop di atas Depth Clock & widget, mengalah di bawah jendela maximized, dan naik saat kursor menyentuh tepi bawah layar. Auto-Hide Notch kini memiliki 3 mode seragam (Smart, Always, Never).",
        en: "Refined Smart Dock auto-hide (stays on desktop above Depth Clock & widgets, yields cleanly beneath maximized windows, rises on bottom-edge hover), plus unified 3-mode Auto-Hide for Notch (Smart, Always, Never).",
      },
    },
    {
      title: {
        id: "Pemilih & Ganti Lirik Manual di Notch & Karaoke Mode",
        en: "Manual Lyrics Picker in Notch & Karaoke Mode",
      },
      detail: {
        id: "Tombol Ganti Lirik / Change Lyrics dengan pencarian kandidat LRCLIB (badge SYNC/TEXT/INST, durasi) serta penyimpanan pilihan lirik per lagu yang tersinkronisasi antara Notch dan Karaoke Mode.",
        en: "Added a Change Lyrics search picker backed by LRCLIB (SYNC/TEXT/INST badges, duration) with per-track saved overrides synced across Notch and Karaoke Mode.",
      },
    },
    {
      title: {
        id: "Indikator Aplikasi Berkedip (HSHELL_FLASH) & Deteksi UAC",
        en: "Window Attention Flash (HSHELL_FLASH) & Background UAC Detection",
      },
      detail: {
        id: "Animasi pantul & titik amber berkedip pada ikon Dock, auto-peek Dock sementara, alert Notch click-to-focus, serta pemantauan prompt UAC (consent.exe) di background saat Taskbar dalam mode Hide Total.",
        en: "Dock icon bounce + flashing amber indicator, temporary Dock auto-peek, click-to-focus Notch alert, and background UAC prompt (consent.exe) detection when the Windows Taskbar is set to Hide Total.",
      },
    },
    {
      title: {
        id: "Dukungan Media & Cover Art Winamp (Winamp v1.x)",
        en: "Classic Winamp (Winamp v1.x) Media & Cover Art Support",
      },
      detail: {
        id: "Integrasi pemutar Winamp klasik via Win32 IPC lengkap dengan judul, artis, kontrol Play/Pause/Next/Prev/Seek, durasi, timeline, dan ekstraksi cover art (ID3v2, FLAC, Shell Thumbnail, folder art).",
        en: "Classic Winamp integration via Win32 IPC with title, artist, Play/Pause/Next/Prev/Seek, duration, timeline, and cover art extraction from ID3v2 tags, FLAC metadata, Windows Shell Thumbnails, and local folder art.",
      },
    },
    {
      title: {
        id: "Opsi Tampilkan / Sembunyikan Jam di Notch",
        en: "Show / Hide Notch Clock Option",
      },
      detail: {
        id: "Toggle baru di Settings → Notch untuk menampilkan atau menyembunyikan jam digital pada pill Notch sesuai preferensi.",
        en: "Added a toggle in Settings → Notch to show or hide the digital clock in the compact Notch pill.",
      },
    },
    {
      title: {
        id: "Virtual Desktops / Spaces Switcher di Dock",
        en: "Virtual Desktops / Spaces Switcher in Dock",
      },
      detail: {
        id: "Tombol ikon monitor di pojok kanan Dock dengan popover Spaces untuk berpindah desktop (klik / scroll wheel), membuat & menutup desktop, serta membuka Task View (Win + Tab).",
        en: "Dedicated monitor button on the right side of the Dock with a Spaces popover to switch desktops (click or scroll wheel), create/close desktops, and open Task View (Win + Tab).",
      },
    },
    {
      title: {
        id: "OSD Volume & Kecerahan Eksklusif di Wizzly Notch",
        en: "Exclusive Volume & Brightness OSD in Wizzly Notch",
      },
      detail: {
        id: "Penyembunyian OSD bawaan Windows 11 yang lebih akurat & responsif, lengkap dengan toggle Notifikasi Volume & Kecerahan di Notch pada Settings.",
        en: "Faster, more accurate native Windows 11 flyout suppression paired with a dedicated Volume & Brightness OSD in Notch toggle in Settings.",
      },
    },
    {
      title: {
        id: "Sistem Lokalisasi Komunitas & Bahasa Eksternal (locales/*.json)",
        en: "Community Localization & External Languages (locales/*.json)",
      },
      detail: {
        id: "Dukungan file bahasa eksternal di %AppData%\\com.wizzly.app\\locales\\*.json lengkap dengan Import JSON..., Locales Folder, Reload, kredit penerjemah, dan deteksi otomatis bahasa Windows.",
        en: "External language file support in %AppData%\\com.wizzly.app\\locales\\*.json with Import JSON..., Locales Folder, Reload, translator credits, and automatic Windows locale detection.",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Penghapusan In-App Auto-Updater (Bebas False Positive Microsoft Defender)",
        en: "Removed In-App Auto-Updater (Microsoft Defender False-Positive Fix)",
      },
      detail: {
        id: "Menghapus modul pembaruan otomatis (tauri-plugin-updater) dari build v0.1.2 yang sebelumnya dianggap malware oleh Microsoft Defender dan membuat aplikasi berhenti berjalan. Pembaruan kini dilakukan secara aman via installer resmi GitHub Releases.",
        en: "Completely removed the built-in auto-updater (tauri-plugin-updater) from the withdrawn v0.1.2 build that triggered Microsoft Defender false positives and stopped the app. Updates are now distributed cleanly via official GitHub Releases.",
      },
    },
    {
      title: {
        id: "Optimasi Performa CPU & GPU WebView2 (Idle ~0% CPU)",
        en: "WebView2 CPU/GPU & Backend Idle Performance Optimizations (~0% Idle CPU)",
      },
      detail: {
        id: "Mengganti efek berat (backdrop-filter: blur, live blur wallpaper, drop-shadow per ikon, SVG noise inline) dengan tekstur noise PNG statis & pre-blur wallpaper sekali di canvas, memindahkan magnifikasi Dock ke rAF DOM (~60 FPS), serta melonggarkan polling Win32 saat idle.",
        en: "Replaced expensive live effects (backdrop-filter: blur, live wallpaper blur, per-icon drop-shadow, inline SVG noise) with static PNG noise & one-time canvas pre-blur, moved Dock magnification to rAF-batched DOM transforms (~60 FPS), and reduced idle Win32 polling.",
      },
    },
    {
      title: {
        id: "Live Privacy Indicators (Mikrofon & Kamera Aktif) di Notch",
        en: "Live Privacy Indicators (Active Mic & Camera) in Wizzly Notch",
      },
      detail: {
        id: "Indikator titik berdenyut oranye (Mic) & hijau (Kamera) secara real-time di pill Notch, alert animasi instan beserta nama aplikasi yang mengakses, dan badge ringkas saat Notch expanded.",
        en: "Real-time pulsing orange (Mic) & green (Camera) indicators in the compact Notch pill, instant animated alerts naming the active app, and compact header badges when expanded.",
      },
    },
    {
      title: {
        id: "Animasi Event Hardware, Ring Baterai Bluetooth & Equalizer WASAPI",
        en: "Richer Hardware Event Animations, Bluetooth Battery Ring & WASAPI Equalizer",
      },
      detail: {
        id: "Animasi pengisian daya, alert baterai penuh/lemah/Battery Saver, persentase perangkat Bluetooth dengan Circular SVG Battery Ring & ikon perangkat, deteksi perpindahan output audio anti-bentrok, equalizer audio WASAPI reaktif asli, serta animasi Volume/Brightness/Wi-Fi dinamis.",
        en: "Charging animation, Full/Low/Battery Saver alerts, Bluetooth battery readout with Circular SVG Ring & device icons, clash-free audio output switch detection, real WASAPI reactive equalizer, and dynamic Volume, Brightness & Wi-Fi animations.",
      },
    },
    {
      title: {
        id: "Penyempurnaan Start / Launchpad Popover 5×3",
        en: "Refined 5×3 Start / Launchpad Popover",
      },
      detail: {
        id: "Tata letak 5×3 yang lebih lega, kontras lebih baik di atas jendela aplikasi lain, rendering WebView2 lebih ringan, serta fallback inisial otomatis saat ikon gagal dimuat.",
        en: "Roomier 5×3 grid layout, improved contrast over background windows, lighter WebView2 rendering, and automatic initial fallback when an icon fails to load.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Aplikasi Berhenti Berjalan / Diblokir Microsoft Defender di v0.1.2",
        en: "App Stopped Running / Flagged by Microsoft Defender in v0.1.2",
      },
      detail: {
        id: "Menghapus komponen auto-updater yang memicu deteksi malware (false positive) pada Microsoft Defender sehingga Wizzly v0.1.3 kembali berjalan stabil dan lancar.",
        en: "Removed the auto-updater component that triggered Microsoft Defender malware false positives, allowing Wizzly v0.1.3 to run reliably without interruption.",
      },
    },
    {
      title: {
        id: "Auto-Hide Dock Mode Smart & Deteksi Fullscreen Saat Taskbar Tersembunyi",
        en: "Smart Auto-Hide Dock Focus Switching & False Fullscreen Detection",
      },
      detail: {
        id: "Dock mode Smart kini muncul andal saat berpindah fokus antar aplikasi maximized (mis. VS Code → Spotify) dan memperbaiki false positive fullscreen ketika Taskbar disembunyikan.",
        en: "Smart Auto-Hide Dock now reliably appears when switching focus between maximized apps (e.g. VS Code → Spotify) and no longer falsely triggers fullscreen mode when the Taskbar is hidden.",
      },
    },
    {
      title: {
        id: "Akurasi Pencocokan Lirik & Retry Cover Art SMTC + Fallback iTunes",
        en: "Lyrics Matching Accuracy & SMTC Album Art Retry with iTunes Fallback",
      },
      detail: {
        id: "Meningkatkan akurasi pencocokan judul Remastered / Mix / Radio Edit / Live agar tidak salah lagu, serta menambahkan retry otomatis dan fallback iTunes Search untuk cover art Notch.",
        en: "Improved lyrics matching for Remastered / Mix / Radio Edit / Live titles so mismatched songs no longer load, and added automatic SMTC thumbnail retries with iTunes Search fallback.",
      },
    },
    {
      title: {
        id: "Dialog Extract ZIP & Windows Shell Wizard di Bawah OSD Suppressor",
        en: "Extract ZIP & Windows Shell Wizards Under OSD Suppressor",
      },
      detail: {
        id: "Dialog Extract ZIP Windows Explorer dan wizard shell lainnya tidak lagi ikut tersembunyi saat OSD Suppressor aktif.",
        en: "Windows Explorer Extract ZIP dialogs and other shell wizards are no longer hidden while the native OSD suppressor is enabled.",
      },
    },
    {
      title: {
        id: "Material Kaca Launchpad, Depth Clock DND & Ikon UWP Minimize",
        en: "Launchpad Glass Surface, DND Quiet Moments & Minimized UWP Icons",
      },
      detail: {
        id: "Memperbaiki garis horizontal berulang & kaca Launchpad, mencegah DND menyala otomatis saat Depth Clock aktif serta membersihkan Quiet Moments Windows saat dimatikan, dan menjaga ikon aplikasi sistem/UWP tetap tampil di Dock saat di-minimize.",
        en: "Fixed Launchpad glass material & repeating line artifact, prevented unwanted DND activation with Depth Clock and properly cleared Windows Quiet Moments on turn-off, and kept minimized system/UWP app icons visible in the Dock.",
      },
    },
  ],
};

export const RELEASE_NOTES_V012: ReleaseNotes = {
  version: "0.1.2",
  date: "2026-11-26",
  withdrawn: true,
  notice: {
    tone: "warning",
    title: {
      id: "Rilis v0.1.2 Ditarik — Segera Update ke v1.0.1",
      en: "v0.1.2 Withdrawn — Please Update to v1.0.1",
    },
    detail: {
      id: "Fitur In-App Auto-Updater di v0.1.2 terdeteksi sebagai malware (false positive) oleh Microsoft Defender sehingga aplikasi berhenti berjalan. Gunakan v1.0.1 terbaru (auto-update telah dihapus sejak v0.1.3) dengan seluruh fitur v0.1.2 dan peningkatan terbaru.",
      en: "The In-App Auto-Updater in v0.1.2 was falsely flagged as malware by Microsoft Defender, causing the app to stop running. Use the latest v1.0.1 (auto-update was removed in v0.1.3) with every v0.1.2 feature and the newest fixes.",
    },
  },
  summary: {
    id: "(Ditarik — digantikan oleh v0.1.3+) Jadwal Sholat & Adzan di Notch, indikator privasi Mic/Kamera, Spaces Switcher, Winamp, dan sistem lokalisasi komunitas.",
    en: "(Withdrawn — superseded by v0.1.3+) Prayer Times & Adhan reminders in Notch, live Mic/Camera privacy indicators, Spaces Switcher, Winamp, and community locales.",
  },
  added: [
    {
      title: {
        id: "Jadwal Sholat & Pengingat Adzan di Wizzly Notch",
        en: "Prayer Times & Adhan Reminders in Wizzly Notch",
      },
      detail: {
        id: "Tab Prayer Times di Notch & sub-tab Prayer di Settings (perhitungan lokal via adhan) untuk 5 waktu sholat, Sunrise, tanggal Hijriah, countdown & progress bar, metode Kemenag/MWL/ISNA/Umm Al-Qura, mazhab Shafi/Hanafi, mode pill ringkas, pengingat suara, pencarian kota, deteksi lokasi otomatis, serta koordinat manual.",
        en: "Dedicated Prayer Times tab in Notch & Prayer sub-tab in Settings powered locally by adhan: 5 daily prayers, Sunrise, Hijri date, countdown & progress bar, Kemenag/MWL/ISNA/Umm Al-Qura methods, Shafi/Hanafi madhab, compact pill mode, sound reminders, city search, auto-location, and manual coordinates.",
      },
    },
    {
      title: {
        id: "In-App Auto-Updater & Notifikasi Update di Notch",
        en: "In-App Auto-Updater & Notch Update Notifications",
      },
      detail: {
        id: "Pembaruan otomatis bertanda tangan dari GitHub Releases (latest.json) dalam mode NSIS passive dengan pemulihan Taskbar & widget bersih sebelum restart, kartu Software Update di Settings → About, dan notifikasi pill interaktif di Notch.",
        en: "Signed updates via GitHub Releases (latest.json) in NSIS passive mode with clean Taskbar & widget restoration before restart, a Software Update card in Settings → About, and interactive Notch update pills.",
      },
    },
    {
      title: {
        id: "Mode Auto-Hide Seragam (Smart / Always / Never) untuk Dock & Notch",
        en: "Uniform Auto-Hide (Smart / Always / Never) for Dock & Notch",
      },
      detail: {
        id: "Mode Smart Dock tetap tampil rapi di desktop di atas Depth Clock, mengalah di bawah jendela maximized, dan muncul saat kursor menyentuh tepi bawah layar, dilengkapi opsi seragam Smart / Always / Never untuk Notch.",
        en: "Improved Smart Dock auto-hide (stays on desktop above Depth Clock, yields cleanly beneath maximized windows, raises on bottom-edge hover), isolated hidden owners, and unified notchAutoHideMode (Smart, Always, Never).",
      },
    },
    {
      title: {
        id: "Pemilih & Ganti Lirik Manual di Notch & Karaoke Mode",
        en: "Manual Lyrics Picker in Notch & Karaoke Mode",
      },
      detail: {
        id: "Tombol Ganti Lirik / Change Lyrics dengan pencarian kandidat LRCLIB (badge SYNC/TEXT/INST, durasi) serta penyimpanan pilihan lirik per lagu.",
        en: "Added a Change Lyrics search picker backed by LRCLIB (SYNC/TEXT/INST badges, duration) with per-track saved overrides.",
      },
    },
    {
      title: {
        id: "Indikator Aplikasi Berkedip (HSHELL_FLASH) & Deteksi UAC",
        en: "Window Attention Flash (HSHELL_FLASH) & Background UAC Detection",
      },
      detail: {
        id: "Pantulan & indikator amber pada ikon Dock, auto-peek sementara, alert Notch click-to-focus, serta deteksi prompt UAC (consent.exe) di background saat Taskbar Windows disembunyikan.",
        en: "Dock icon bounce + amber flashing indicator, temporary Dock auto-peek, Notch click-to-focus alert, and background consent.exe UAC prompt detection when the Windows Taskbar is hidden.",
      },
    },
    {
      title: {
        id: "Dukungan Media & Cover Art Winamp (Winamp v1.x)",
        en: "Winamp Media & Cover Art Support",
      },
      detail: {
        id: "Integrasi Winamp klasik via Win32 IPC lengkap dengan judul/artis, kontrol Play/Pause/Next/Prev/Seek, dan ekstraksi cover art (ID3v2, FLAC, Shell Thumbnail, folder art).",
        en: "Classic Winamp integration via Win32 IPC with title/artist, playback/seek controls, and cover art extraction (ID3v2, FLAC, Shell Thumbnail, folder art).",
      },
    },
    {
      title: {
        id: "Toggle Jam di Notch & OSD Volume/Kecerahan Eksklusif",
        en: "Show/Hide Notch Clock & Exclusive Volume/Brightness OSD",
      },
      detail: {
        id: "Kontrol tampilkan/sembunyikan jam pada pill Notch (notchShowClock) serta penyembunyian OSD bawaan Windows 11 yang lebih akurat (SetWinEventHook + DWM cloak).",
        en: "Added clock toggle in Notch Settings (notchShowClock) and improved Windows 11 native OSD suppression (SetWinEventHook + DWM cloak) with exclusive Notch OSD.",
      },
    },
    {
      title: {
        id: "Spaces / Virtual Desktops Switcher di Dock",
        en: "Spaces / Virtual Desktops Switcher in Dock",
      },
      detail: {
        id: "Pindah, scroll-cycle, buat, tutup Virtual Desktop, atau buka Task View langsung dari pojok kanan Dock.",
        en: "Switch, scroll-cycle, create, close, and open Task View directly from the Dock via showSpacesButton.",
      },
    },
    {
      title: {
        id: "Sistem Lokalisasi Komunitas (locales/*.json)",
        en: "Community Localization System (locales/*.json)",
      },
      detail: {
        id: "Skema terjemahan JSON terpusat (en.json, id.json), panduan kontributor (locales/README.md), Import JSON... langsung dari folder eksternal, kredit penerjemah, dan deteksi bahasa Windows otomatis.",
        en: "Unified JSON translation schema (en.json, id.json), contributor guide (locales/README.md), live external folder loading, Import JSON..., translator credits, and automatic Windows locale detection.",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Optimasi Performa CPU & GPU WebView2 saat Idle",
        en: "CPU/GPU & Idle Performance Optimizations",
      },
      detail: {
        id: "Mengganti backdrop-filter: blur live & SVG turbulence dengan static 64×64 noise + wallpaper pre-blurred, memindahkan magnifikasi Dock ke rAF DOM transforms, dan melonggarkan polling backend saat idle.",
        en: "Replaced heavy live backdrop-filter: blur and SVG turbulence with static 64×64 noise + pre-blurred wallpaper, moved Dock magnification to rAF DOM transforms, and throttled idle backend pollers.",
      },
    },
    {
      title: {
        id: "Live Privacy Indicators (Mikrofon & Kamera)",
        en: "Live Privacy Indicators (Mic & Camera)",
      },
      detail: {
        id: "Pemantauan capture WASAPI & layanan kamera real-time dengan indikator berkedip di Notch dan notifikasi aplikasi yang mengaksesnya.",
        en: "Real-time WASAPI capture & camera service monitoring with pulsing Notch indicators and app alerts.",
      },
    },
    {
      title: {
        id: "Animasi Event Hardware, Ring Bluetooth & Equalizer WASAPI",
        en: "Hardware Event Animations, Bluetooth Ring & WASAPI Equalizer",
      },
      detail: {
        id: "Animasi pengisian baterai emerald & alert baterai, persentase perangkat Bluetooth dengan circular SVG ring, equalizer audio WASAPI real-time, serta animasi Volume/Brightness/Wi-Fi dinamis.",
        en: "Emerald charging surge & battery alerts, Bluetooth device battery levels with circular SVG ring, real-time WASAPI audio equalizer, and dynamic Volume/Brightness/Wi-Fi animations.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Fokus Mode Smart Dock & Ikon Aplikasi UWP Minimize",
        en: "Smart Dock Auto-Hide Focus Switching & Minimized UWP Icons",
      },
      detail: {
        id: "Perpindahan fokus antar aplikasi maximized di mode Smart kini berjalan mulus dan ikon aplikasi UWP yang di-minimize tampil benar di Dock.",
        en: "Improved Smart Dock auto-hide focus switching between maximized windows and fixed minimized UWP app icons in the Dock.",
      },
    },
    {
      title: {
        id: "Pencocokan Lirik, Fallback Cover Art SMTC & Dialog Extract ZIP",
        en: "Lyrics Matching, SMTC Cover Art Fallback & Extract ZIP Dialog",
      },
      detail: {
        id: "Meningkatkan akurasi lirik lagu Remastered/Mix, retry & fallback iTunes untuk cover art SMTC, serta memastikan wizard Extract ZIP Windows Explorer tetap terlihat di bawah OSD suppressor.",
        en: "Improved remastered/mix lyrics matching accuracy, added SMTC album art retry/iTunes fallback, and preserved Windows Explorer Extract ZIP wizard visibility under the OSD suppressor.",
      },
    },
    {
      title: {
        id: "Tampilan Kaca Launchpad, Depth Clock & DND Quiet Moments",
        en: "Launchpad Glass Surface, Depth Clock & DND Quiet Moments",
      },
      detail: {
        id: "Memperbaiki rendering kaca Launchpad, mencegah Focus Assist/DND aktif otomatis saat Depth Clock berjalan, serta memastikan DND Quiet Moments dapat dimatikan dengan bersih.",
        en: "Fixed Launchpad glass surface rendering, prevented unwanted Focus Assist DND triggers from Depth Clock, and fixed DND Quiet Moments turn-off.",
      },
    },
  ],
};

export const RELEASE_NOTES_V011: ReleaseNotes = {
  version: "0.1.1",
  date: "2026-11-24",
  summary: {
    id: "Galeri Widget 2×2 dengan pratinjau wallpaper langsung, 4 Native Desktop Widgets, animasi Genie GPU Direct3D11 VSync, dan Floating Karaoke.",
    en: "Visual 2×2 Widget Gallery with live wallpaper preview, 4 Native Desktop Widgets, VSync-locked Direct3D11 Genie animations, and Floating Karaoke.",
  },
  added: [
    {
      title: {
        id: "Rombakan Halaman Desktop Widget (Widget Gallery & Focused Inspector)",
        en: "Desktop Widget Page Overhaul (Widget Gallery & Focused Inspector)",
      },
      detail: {
        id: "Tab Widget di Settings kini berupa galeri visual 2×2 ala macOS dengan pratinjau langsung di atas wallpaper aktif, switch ON/OFF mandiri, badge status aktif (0/4–4/4), dan panel inspector terfokus per widget.",
        en: "Redesigned the Settings Widget tab into a macOS-style 2×2 visual gallery with live miniature previews over your active wallpaper, independent ON/OFF switches, active badge (0/4–4/4), and a focused inspector per widget.",
      },
    },
    {
      title: {
        id: "Desktop Clock Widget (Win32 + Direct2D / DirectWrite)",
        en: "Desktop Clock Widget (Win32 + Direct2D / DirectWrite)",
      },
      detail: {
        id: "Widget jam & tanggal native (~0% CPU saat idle) dengan 3 gaya (Liquid Glass, Glass Card, Sonoma), posisi Kiri/Tengah/Kanan, ukuran 56px–180px, jarak atas 24px–320px, dan Depth Effect PNG transparan.",
        en: "Native clock & date widget (~0% idle CPU) with 3 styles (Liquid Glass, Glass Card, Sonoma), Left/Center/Right alignment, 56px–180px sizing, 24px–320px top offset, and optional transparent PNG Depth Effect.",
      },
    },
    {
      title: {
        id: "Desktop Vinyl Turntable Music Widget",
        en: "Desktop Vinyl Turntable Music Widget",
      },
      detail: {
        id: "Pemutar musik native selebar 332px dengan piringan vinyl & cover album berputar, progress bar, kontrol Play/Pause/Prev/Next, serta gaya Nothing Light, Nothing Dark, dan Glass.",
        en: "332px-wide native music widget with spinning vinyl & album art, progress bar, clickable Play/Pause/Prev/Next controls, and Nothing Light, Nothing Dark, or Glass styles.",
      },
    },
    {
      title: {
        id: "Desktop Calendar & Agenda Widget",
        en: "Desktop Calendar & Agenda Widget",
      },
      detail: {
        id: "Kalender bulan ala macOS dalam tata letak Agenda (332px + agenda hari ini) atau Square (kompak), 3 gaya kartu (Glass / Nothing Light / Nothing Dark), agenda lokal, dan sinkronisasi URL iCal (.ics).",
        en: "Monthly macOS-style calendar in Agenda (332px + today's agenda) or Square (compact) layouts, 3 card styles (Glass / Nothing Light / Nothing Dark), local events, and iCal (.ics) URL sync.",
      },
    },
    {
      title: {
        id: "Desktop Sticky Memo & To-Do List Widget",
        en: "Desktop Sticky Memo & To-Do List Widget",
      },
      detail: {
        id: "Catatan cepat & checklist To-Do List selebar 332px dengan centang item langsung di kartu widget, tersedia dalam gaya Notes Yellow, Glass, Nothing Light, dan Nothing Dark.",
        en: "332px quick notes & To-Do List desktop widget supporting direct item checking on the card, styled in Notes Yellow, Glass, Nothing Light, or Nothing Dark.",
      },
    },
    {
      title: {
        id: "Quick Editor Popover, Magnetic Snap & Depth Layer Ordering",
        en: "Quick Editor Popover, Magnetic Snap & Depth Layer Ordering",
      },
      detail: {
        id: "Tombol Edit / + saat hover widget Kalender atau Memo membuka editor cepat langsung di desktop, dilengkapi Magnetic Snap antar widget dan z-order di atas lapisan Depth Clock.",
        en: "Hovering Calendar or Memo reveals an Edit / + quick editor popover directly on the desktop, paired with Magnetic Snap alignment across cards and z-ordering above the Depth Clock layer.",
      },
    },
    {
      title: {
        id: "Floating Karaoke Lyrics Window",
        en: "Floating Karaoke Lyrics Window",
      },
      detail: {
        id: "Mengganti tombol pin pada Wizzly Notch menjadi jendela lirik karaoke mengambang (shadowless) yang mendukung resize bebas 8 arah.",
        en: "Replaced the pin button on Wizzly Notch with a shadowless floating karaoke lyrics window supporting 8-direction free resizing.",
      },
    },
    {
      title: {
        id: "Animasi Genie Effect ala macOS (GPU Direct3D11 + DirectComposition VSync)",
        en: "macOS-Style Genie Effect (GPU Direct3D11 + DirectComposition VSync)",
      },
      detail: {
        id: "Animasi Minimize & Restore melengkung tepat ke koordinat ikon Dock terkunci VSync monitor dengan 0 MB overhead saat idle, mendukung tombol - titlebar, Auto-Hide Dock, pre-minimized restore, dan popover lembut.",
        en: "Curved VSync-locked Minimize & Restore animations directly into Dock icon coordinates with 0 MB idle overhead, supporting titlebar '-' button, Auto-Hide Dock, pre-minimized restore, and smooth popovers.",
      },
    },
    {
      title: {
        id: "Tab Sidebar Widget, Click-to-Minimize & Tombol Win untuk Launchpad",
        en: "Widget Sidebar Tab, Click-to-Minimize & Win-Key Launchpad",
      },
      detail: {
        id: "Kategori Widget terpisah di Settings, klik ulang ikon Dock fokus untuk minimize dengan animasi tuck, serta toggle opsional tombol Win untuk membuka Wizzly Launchpad (Win+E/D/R/L & Ctrl+Esc tetap normal).",
        en: "Dedicated Widget tab in Settings, click-to-minimize focused single-window Dock icons with tuck animation, plus optional Win-key tap to open Wizzly Launchpad (Win+E/D/R/L & Ctrl+Esc preserved).",
      },
    },
  ],
  changed: [
    {
      title: {
        id: "Auto-Adaptive Wallpaper Backdrop di Dock",
        en: "Auto-Adaptive Wallpaper Backdrop on Dock",
      },
      detail: {
        id: "Kalibrasi ulang warna wallpaper pada gaya Frosted & Liquid, serta transisi halus kembali ke kaca netral saat ada jendela aplikasi menutupi area Dock.",
        en: "Recalibrated wallpaper tint in Frosted & Liquid styles and added smooth fade back to neutral glass whenever an app window overlaps the Dock area.",
      },
    },
    {
      title: {
        id: "Responsivitas Slider Settings",
        en: "Settings Slider Responsiveness",
      },
      detail: {
        id: "Debounce penyimpanan konfigurasi dan penjagaan cache Direct2D/wallpaper agar geseran slider ukuran maupun posisi widget jam tetap mulus.",
        en: "Added config save debouncing and Direct2D/wallpaper cache preservation so dragging clock size or position sliders stays silky smooth.",
      },
    },
  ],
  fixed: [
    {
      title: {
        id: "Pencegahan Double Start Menu & Toggle Tombol Win",
        en: "Prevented Double Start Menu & Fixed Win Key Toggle",
      },
      detail: {
        id: "Menekan tombol Win saat Wizzly Launchpad terbuka kini langsung menutup Launchpad tanpa memunculkan Start/Search native Windows secara bersamaan.",
        en: "Pressing the Win key while Wizzly Launchpad is open now cleanly closes Launchpad without triggering native Windows Start/Search simultaneously.",
      },
    },
    {
      title: {
        id: "Toggle Aktif/Nonaktif Wizzly Notch Langsung Berlaku Tanpa Restart",
        en: "Instant Wizzly Notch Enable/Disable Without Restart",
      },
      detail: {
        id: "Mematikan atau menyalakan Wizzly Notch di Settings langsung diterapkan seketika dan membebaskan memori WebView2 Notch saat dimatikan.",
        en: "Toggling Wizzly Notch on or off in Settings now applies immediately and frees the Notch WebView2 memory when disabled.",
      },
    },
  ],
};

export const RELEASE_NOTES_HISTORY: ReleaseNotes[] = [
  RELEASE_NOTES_V110,
  RELEASE_NOTES_V101,
  RELEASE_NOTES_V100,
  RELEASE_NOTES_V018,
  RELEASE_NOTES_V017,
  RELEASE_NOTES_V016,
  RELEASE_NOTES_V015,
  RELEASE_NOTES_V014,
  RELEASE_NOTES_V013,
  RELEASE_NOTES_V012,
  RELEASE_NOTES_V011,
];

export interface FeatureItem {
  id: string;
  category: "notch" | "dock" | "system";
  title: LocalizedString;
  description: LocalizedString;
  badge?: LocalizedString;
}

export const WIZZLY_FEATURES: FeatureItem[] = [
  {
    id: "notch-media-switcher",
    category: "notch",
    title: {
      id: "Media Player, Source Switcher & Floating Karaoke",
      en: "Media Player, Source Switcher & Floating Karaoke",
    },
    description: {
      id: "Kontrol musik dengan seekbar, pilih sumber media aktif (Spotify vs Browser), plus jendela lirik karaoke mengambang yang bisa di-resize 8 arah.",
      en: "Playback controls with seekbar, instant media source switcher (Spotify vs browser), plus a shadowless 8-way resizable floating karaoke lyrics window.",
    },
    badge: { id: "Notch", en: "Notch" },
  },
  {
    id: "notch-shelf",
    category: "notch",
    title: {
      id: "File Shelf (AirDrop-Style Tray)",
      en: "File Shelf (AirDrop-Style Tray)",
    },
    description: {
      id: "Drag file dari File Explorer ke Notch sebagai tempat transit sementara, lalu seret keluar ke Browser, WhatsApp, atau Discord.",
      en: "Drag files from Explorer onto the Notch for temporary staging, then drag them straight out into your browser, WhatsApp, or Discord.",
    },
    badge: { id: "Notch", en: "Notch" },
  },
  {
    id: "notch-clipboard",
    category: "notch",
    title: {
      id: "Clipboard History & Quick Paste",
      en: "Clipboard History & Quick Paste",
    },
    description: {
      id: "Simpan riwayat copy teks, link, dan gambar terakhir secara lokal di tab Clip. Cari, pin item penting, atau hapus kapan saja.",
      en: "Keep recent copied text, links, and images locally inside the Clip tab. Search, pin favorites, or clear anytime.",
    },
    badge: { id: "Notch", en: "Notch" },
  },
  {
    id: "notch-pomodoro",
    category: "notch",
    title: {
      id: "Timer & Pomodoro Focus",
      en: "Timer & Pomodoro Focus",
    },
    description: {
      id: "Preset Focus, Break, dan Deep Work dengan countdown di pill Notch, alarm selesai, serta pelacak sesi harian.",
      en: "Focus, Break, and Deep Work presets with live pill countdown, completion alarm, and daily session counter.",
    },
    badge: { id: "Notch", en: "Notch" },
  },
  {
    id: "notch-osd-alerts",
    category: "notch",
    title: {
      id: "Notifikasi Masuk, Bluetooth & OSD",
      en: "Live Alerts, Bluetooth & OSD",
    },
    description: {
      id: "Notifikasi pesan (WhatsApp/Telegram/Discord), pop-up koneksi TWS/Bluetooth & Wi-Fi, serta indikator Volume & Brightness.",
      en: "Incoming message pills (WhatsApp/Telegram/Discord), Bluetooth & Wi-Fi pop-ups, plus Volume & Brightness OSD.",
    },
    badge: { id: "Notch", en: "Notch" },
  },
  {
    id: "dock-glass",
    category: "dock",
    title: {
      id: "Auto-Adaptive Dock, Genie Effect & Click-to-Minimize",
      en: "Auto-Adaptive Dock, Genie Effect & Click-to-Minimize",
    },
    description: {
      id: "Material Frosted, Liquid, Matte, Classic dengan adaptasi warna wallpaper otomatis, animasi Genie GPU Direct3D11 VSync, dan klik ulang untuk minimize.",
      en: "Frosted, Liquid, Matte, Classic glass with adaptive wallpaper backdrop, VSync-locked Direct3D11 Genie Effect, and click-to-minimize.",
    },
    badge: { id: "Dock", en: "Dock" },
  },
  {
    id: "desktop-widgets",
    category: "system",
    title: {
      id: "4 Native Desktop Widgets (Direct2D + Magnetic Snap)",
      en: "4 Native Desktop Widgets (Direct2D + Magnetic Snap)",
    },
    description: {
      id: "Clock dengan Depth Effect, Vinyl Turntable, Calendar & iCal (.ics), serta Sticky Memo To-Do dengan Quick Editor dan Magnetic Snap.",
      en: "Depth Effect Clock, Vinyl Turntable, Calendar with iCal (.ics) sync, and Sticky Memo To-Do with Quick Editor and Magnetic Snap.",
    },
    badge: { id: "Widgets", en: "Widgets" },
  },
  {
    id: "dock-game-multimonitor",
    category: "dock",
    title: {
      id: "Multi-Monitor, Game Mode & Onboarding 5-Langkah",
      en: "Multi-Monitor, Game Mode & 5-Step Onboarding",
    },
    description: {
      id: "Target monitor Primary/Cursor/Spesifik, auto-hide saat game borderless fullscreen, dan wizard onboarding otomatis sync Taskbar.",
      en: "Target Primary/Cursor/Specific monitors, auto-hide on borderless fullscreen games, plus guided onboarding with Taskbar auto-sync.",
    },
    badge: { id: "Dock", en: "Dock" },
  },
  {
    id: "system-spotlight",
    category: "system",
    title: {
      id: "Spotlight (Alt+Space), Win-Key Launchpad & Per-App Mixer",
      en: "Spotlight (Alt+Space), Win-Key Launchpad & Per-App Mixer",
    },
    description: {
      id: "Cari file lokal & aksi daya, kalkulator instan, opsi tombol Win untuk Launchpad, Do Not Disturb, Wi-Fi, Bluetooth, dan Per-App Volume Mixer.",
      en: "Local file search & power actions, instant calculator, optional Win-key Launchpad trigger, DND, Wi-Fi, Bluetooth, and Per-App Volume Mixer.",
    },
    badge: { id: "System", en: "System" },
  },
];

export const SYSTEM_REQUIREMENTS: Array<{
  label: LocalizedString;
  value: string;
  detail: LocalizedString;
}> = [
  {
    label: {
      id: "Sistem Operasi",
      en: "Operating System",
      ms: "Sistem Operasi",
      tr: "İşletim Sistemi",
      "zh-cn": "操作系统",
      "zh-hant": "作業系統",
      es: "Sistema Operativo",
      "pt-br": "Sistema Operacional",
      uk: "Операційна система",
      pl: "System operacyjny",
      vi: "Hệ điều hành",
    },
    value: "Windows 10 (64-bit, build 1903+) / Windows 11",
    detail: {
      id: "Menggunakan Windows Runtime API, Direct2D & Direct3D11/DirectComposition",
      en: "Uses native Windows Runtime APIs, Direct2D & Direct3D11/DirectComposition",
      ms: "Menggunakan Windows Runtime API asli, Direct2D & Direct3D11",
      tr: "Yerel Windows Runtime API, Direct2D ve Direct3D11 kullanır",
      "zh-cn": "采用原生 Windows Runtime API、Direct2D 与 Direct3D11/DirectComposition",
      "zh-hant": "採用原生 Windows Runtime API、Direct2D 與 Direct3D11/DirectComposition",
      es: "Usa APIs nativas de Windows Runtime, Direct2D y Direct3D11",
      "pt-br": "Usa APIs nativas do Windows Runtime, Direct2D e Direct3D11",
      uk: "Використовує нативні Windows Runtime API, Direct2D і Direct3D11",
      pl: "Wykorzystuje natywne API Windows Runtime, Direct2D i Direct3D11",
      vi: "Sử dụng Windows Runtime API gốc, Direct2D & Direct3D11",
    },
  },
  {
    label: {
      id: "Arsitektur & Runtime",
      en: "Architecture & Runtime",
      ms: "Seni Bina & Runtime",
      tr: "Mimari ve Çalışma Zamanı",
      "zh-cn": "架构与运行时",
      "zh-hant": "架構與執行環境",
      es: "Arquitectura y Runtime",
      "pt-br": "Arquitetura e Runtime",
      uk: "Архітектура та середовище",
      pl: "Architektura i Runtime",
      vi: "Kiến trúc & Runtime",
    },
    value: "x64 (64-bit) • Microsoft Edge WebView2",
    detail: {
      id: "WebView2 sudah bawaan di Windows 11 & otomatis terpasang di Windows 10",
      en: "WebView2 is preinstalled on Windows 11 & auto-handled on Windows 10",
      ms: "WebView2 terbina pada Windows 11 & dipasang automatik pada Windows 10",
      tr: "WebView2 Windows 11'de yerleşiktir ve Windows 10'da otomatik kurulur",
      "zh-cn": "Windows 11 已内置 WebView2，Windows 10 安装时自动处理",
      "zh-hant": "Windows 11 已內建 WebView2，Windows 10 安裝時自動處理",
      es: "WebView2 viene preinstalado en Windows 11 y se gestiona automáticamente en Windows 10",
      "pt-br": "WebView2 já vem no Windows 11 e é instalado automaticamente no Windows 10",
      uk: "WebView2 вбудовано у Windows 11 і автоматично встановлюється на Windows 10",
      pl: "WebView2 jest preinstalowany w Windows 11 i automatycznie obsługiwany w Windows 10",
      vi: "WebView2 có sẵn trên Windows 11 và tự động xử lý trên Windows 10",
    },
  },
  {
    label: {
      id: "Memori & Performa",
      en: "Memory & Performance",
      ms: "Memori & Prestasi",
      tr: "Bellek ve Performans",
      "zh-cn": "内存与性能",
      "zh-hant": "記憶體與效能",
      es: "Memoria y Rendimiento",
      "pt-br": "Memória e Desempenho",
      uk: "Пам'ять і продуктивність",
      pl: "Pamięć i Wydajność",
      vi: "Bộ nhớ & Hiệu năng",
    },
    value: "Rust + Tauri 2 • WebView2 Low-Memory Mode",
    detail: {
      id: "Mengaktifkan WebView2 SetMemoryUsageTargetLevel(LOW), purge idle berkala & layer kaca seukuran pill Dock; Widget dirender native lewat Win32 Direct2D",
      en: "Enables WebView2 SetMemoryUsageTargetLevel(LOW), periodic idle purges & pill-sized Dock backdrop; Widgets render natively via Win32 Direct2D",
      ms: "Mengaktifkan WebView2 Low-Memory Mode, pembersihan melahu berkala & Widget Direct2D asli",
      tr: "WebView2 düşük bellek modu, periyodik boşta temizleme ve yerel Win32 Direct2D Widget'lar",
      "zh-cn": "启用 WebView2 低内存模式、空闲定期清理；桌面小组件通过 Win32 Direct2D 原生渲染",
      "zh-hant": "啟用 WebView2 低記憶體模式與閒置清理；桌面小工具透過 Win32 Direct2D 原生渲染",
      es: "Activa el modo de baja memoria WebView2 y renderizado nativo Direct2D para Widgets",
      "pt-br": "Ativa modo de baixa memória do WebView2 e Widgets nativos em Win32 Direct2D",
      uk: "Активує режим низької пам'яті WebView2 та нативний рендеринг віджетів через Win32 Direct2D",
      pl: "Włącza tryb niskiego zużycia pamięci WebView2 oraz natywne widżety Win32 Direct2D",
      vi: "Bật chế độ tiết kiệm RAM WebView2 và kết xuất Widget gốc bằng Win32 Direct2D",
    },
  },
  {
    label: {
      id: "Penyimpanan",
      en: "Storage",
      ms: "Storan",
      tr: "Depolama",
      "zh-cn": "存储空间",
      "zh-hant": "儲存空間",
      es: "Almacenamiento",
      "pt-br": "Armazenamento",
      uk: "Сховище",
      pl: "Pamięć masowa",
      vi: "Dung lượng",
    },
    value: "~25 MB",
    detail: {
      id: `Disarankan installer web NSIS ${WIZZLY_META.installerSize} (rilis v${WIZZLY_META.version}, paling stabil & Dock auto-start); tersedia pula alternatif Microsoft Store`,
      en: `Recommended direct NSIS web installer ${WIZZLY_META.installerSize} (v${WIZZLY_META.version} release, best stability & reliable Dock auto-start); Microsoft Store available as an alternative`,
      ms: `Disyorkan pemasang web NSIS ${WIZZLY_META.installerSize} (v${WIZZLY_META.version}); alternatif Microsoft Store turut tersedia`,
      tr: `Önerilen doğrudan NSIS web yükleyici ${WIZZLY_META.installerSize} (v${WIZZLY_META.version}); alternatif Microsoft Store sürümü mevcut`,
      "zh-cn": `推荐直接下载 ${WIZZLY_META.installerSize} NSIS 安装包 (v${WIZZLY_META.version}，最稳定且开机自启可靠)；亦提供商店版备选`,
      "zh-hant": `建議直接下載 ${WIZZLY_META.installerSize} NSIS 安裝檔 (v${WIZZLY_META.version}，最穩定)；亦提供商店版備選`,
      es: `Instalador web NSIS recomendado de ${WIZZLY_META.installerSize} (v${WIZZLY_META.version}); alternativa en Microsoft Store`,
      "pt-br": `Instalador web NSIS recomendado de ${WIZZLY_META.installerSize} (v${WIZZLY_META.version}); alternativa na Microsoft Store`,
      uk: `Рекомендований веб-інсталятор NSIS ${WIZZLY_META.installerSize} (v${WIZZLY_META.version}); є також у Microsoft Store`,
      pl: `Zalecany instalator sieciowy NSIS ${WIZZLY_META.installerSize} (v${WIZZLY_META.version}); dostępna alternatywa w Microsoft Store`,
      vi: `Khuyên dùng trình cài web NSIS ${WIZZLY_META.installerSize} (v${WIZZLY_META.version}); có thêm bản Microsoft Store`,
    },
  },
  {
    label: {
      id: "Bahasa & Display",
      en: "Language & Display",
      ms: "Bahasa & Paparan",
      tr: "Dil ve Ekran",
      "zh-cn": "语言与显示",
      "zh-hant": "語言與顯示",
      es: "Idioma y Pantalla",
      "pt-br": "Idioma e Tela",
      uk: "Мова та дисплей",
      pl: "Język i Ekran",
      vi: "Ngôn ngữ & Màn hình",
    },
    value: "EN, ID, MS, TR, 简中, 繁中, ES, PT-BR, UK, PL, VI • HiDPI",
    detail: {
      id: "Mendukung lokalisasi komunitas (locales/*.json), layar 1080p hingga 4K, dan multi-monitor beda DPI",
      en: "Supports community locales (locales/*.json), 1080p up to 4K displays, and mixed-DPI multi-monitor setups",
      ms: "Menyokong terjemahan komuniti (locales/*.json), paparan 1080p hingga 4K, dan berbilang monitor",
      tr: "Topluluk çevirilerini (locales/*.json), 1080p–4K ekranları ve farklı DPI çoklu monitörleri destekler",
      "zh-cn": "支持社区语言包 (locales/*.json)、1080p 至 4K 屏幕以及混合 DPI 多显示器",
      "zh-hant": "支援社群語系檔 (locales/*.json)、1080p 至 4K 螢幕與混合 DPI 多螢幕",
      es: "Admite traducciones comunitarias (locales/*.json), pantallas 1080p a 4K y múltiples monitores HiDPI",
      "pt-br": "Suporta traduções comunitárias (locales/*.json), telas 1080p a 4K e múltiplos monitores HiDPI",
      uk: "Підтримує локалізації спільноти (locales/*.json), екрани 1080p–4K та різні DPI на кількох моніторах",
      pl: "Obsługuje tłumaczenia społeczności (locales/*.json), ekrany 1080p–4K i konfiguracje wielu monitorów HiDPI",
      vi: "Hỗ trợ bản dịch cộng đồng (locales/*.json), màn hình 1080p đến 4K và đa màn hình HiDPI",
    },
  },
];

export const ROADMAP_ITEMS: Array<{ done: boolean; title: LocalizedString }> = [
  {
    done: true,
    title: {
      id: "Desktop Widgets (Clock Depth, Vinyl, Calendar .ics & Memo To-Do)",
      en: "Desktop Widgets (Depth Clock, Vinyl, .ics Calendar & To-Do Memo)",
    },
  },
  {
    done: true,
    title: {
      id: "Animasi Genie Effect GPU Direct3D11 VSync & Floating Karaoke",
      en: "GPU Direct3D11 VSync Genie Effect & Floating Karaoke Lyrics",
    },
  },
  {
    done: true,
    title: {
      id: "Spotlight File Search, Tombol Win Launchpad & Click-to-Minimize",
      en: "Spotlight File Search, Win-Key Launchpad & Click-to-Minimize",
    },
  },
  {
    done: true,
    title: {
      id: "Notch Shelf, Prayer Times, Privacy Mic/Cam, Winamp & Spaces",
      en: "Notch Shelf, Prayer Times, Mic/Cam Privacy, Winamp & Spaces",
    },
  },
  {
    done: true,
    title: {
      id: "Multi-Monitor Widgets, Screen Space Reservation & Launchpad",
      en: "Multi-Monitor Widgets, Screen Space Reservation & Launchpad",
    },
  },
  {
    done: true,
    title: {
      id: "Posisi Dock Kiri/Bawah/Kanan, Speed Internet & Kecerahan Multi-Monitor",
      en: "Left/Bottom/Right Dock, Internet Speed Pill & Multi-Monitor Brightness",
    },
  },
  {
    done: true,
    title: {
      id: "Kalender Terpadu v2, Pemutar Audio Adzan, Wellness & Optimasi RAM/CPU",
      en: "Unified Calendar v2, Adhan Audio Player, Wellness & RAM/CPU Optimizations",
    },
  },
  {
    done: true,
    title: {
      id: "Widget Jadwal Sholat Offline, Spotlight Pro-Grade, Quiet Mode & FFT Equalizer",
      en: "Offline Prayer Widget, Upgraded Spotlight, Quiet Mode & WASAPI FFT Equalizer",
    },
  },
  {
    done: true,
    title: {
      id: "Corner Toast, Lirik Per-Kata, Wizzly Drop & 9 Native Desktop Widgets",
      en: "Corner Toast, Word-by-Word Lyrics, Wizzly Drop & 9 Native Widgets",
    },
  },
  {
    done: true,
    title: {
      id: "Wizzly Pro v1.0.0 (Trial Gratis 7 Hari, Multi-Monitor, Top Bar & Workspaces)",
      en: "Wizzly Pro v1.0.0 (7-Day Free Trial, Multi-Monitor, Top Bar & Workspaces)",
    },
  },
];

export interface PrivacyItem {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
}

export const PRIVACY_ITEMS: PrivacyItem[] = [
  {
    id: "no-telemetry",
    title: {
      id: "Nol Telemetri & Tanpa Akun",
      en: "Zero Telemetry & No Account",
      ms: "Sifar Telemetri & Tanpa Akaun",
      tr: "Sıfır Telemetri ve Hesapsız",
      "zh-cn": "零遥测与免账号",
      "zh-hant": "零遙測與免帳號",
      es: "Cero Telemetría y Sin Cuenta",
      "pt-br": "Zero Telemetria e Sem Conta",
      uk: "Нуль телеметрії й без акаунту",
      pl: "Zero Telemetrii i Brak Konta",
      vi: "Không Thu Thập Dữ Liệu & Không Tài Khoản",
    },
    description: {
      id: "Tidak ada analytics, pelacakan penggunaan, iklan, atau kewajiban login. Semua berjalan langsung di PC Windows kamu.",
      en: "No usage analytics, tracking SDKs, ads, or sign-in required. Everything runs directly on your Windows PC.",
      ms: "Tiada analitik, penjejakan, iklan, atau log masuk diperlukan. Semuanya berjalan di PC Windows anda.",
      tr: "Kullanım analitiği, izleme, reklam veya giriş zorunluluğu yok. Her şey doğrudan Windows bilgisayarınızda çalışır.",
      "zh-cn": "无任何使用分析、追踪 SDK、广告或登录要求，一切直接在您的 Windows 电脑上运行。",
      "zh-hant": "無任何使用分析、追蹤 SDK、廣告或登入要求，一切直接在您的 Windows 電腦上運作。",
      es: "Sin analíticas, rastreadores, anuncios ni inicio de sesión. Todo se ejecuta en tu PC Windows.",
      "pt-br": "Sem análises de uso, rastreadores, anúncios ou login. Tudo roda diretamente no seu PC Windows.",
      uk: "Без аналітики, трекерів, реклами чи входу. Усе працює безпосередньо на вашому ПК.",
      pl: "Brak analityki, śledzenia, reklam i logowania. Wszystko działa bezpośrednio na Twoim PC.",
      vi: "Không phân tích hành vi, không quảng cáo, không cần đăng nhập. Mọi thứ chạy trực tiếp trên PC Windows.",
    },
  },
  {
    id: "local-clipboard",
    title: {
      id: "Clipboard, Shelf, Memo & Agenda Lokal",
      en: "Local-Only Clipboard, Shelf, Memo & Agenda",
      ms: "Papan Keratan, Rak, Memo & Agenda Tempatan",
      tr: "Tamamen Yerel Pano, Raf, Not ve Ajanda",
      "zh-cn": "本地剪贴板、文件中转架、便签与日程",
      "zh-hant": "本地剪貼簿、檔案架、便條與行程",
      es: "Portapapeles, Estante, Notas y Agenda Locales",
      "pt-br": "Área de Transferência, Prateleira e Notas Locais",
      uk: "Локальні буфер обміну, полиця, нотатки й події",
      pl: "Lokalny Schowek, Półka, Notatki i Agenda",
      vi: "Bảng Nhớ Tạm, Kệ Tệp & Ghi Chú Cục Bộ",
    },
    description: {
      id: "Riwayat Clip, thumbnail Shelf, catatan Memo/To-Do, dan agenda kalender lokal disimpan di folder %APPDATA% perangkatmu, bukan ke cloud.",
      en: "Clipboard history, Shelf thumbnails, Memo/To-Do items, and local calendar events stay strictly in your local %APPDATA% folder, never uploaded.",
      ms: "Sejarah Clip, lakaran kecil Shelf, Memo, dan acara tempatan disimpan dalam folder %APPDATA% anda, bukan di awan.",
      tr: "Pano geçmişi, Raf önizlemeleri, Notlar ve yerel takvim etkinlikleri yalnızca %APPDATA% klasöründe tutulur.",
      "zh-cn": "剪贴板历史、文件中转缩略图、便利贴及本地日历事件均严格保存在本地 %APPDATA% 目录，从不上传。",
      "zh-hant": "剪貼簿歷史、檔案縮圖、便利貼與本地行事曆皆嚴格儲存於本機 %APPDATA%，絕不上傳。",
      es: "El historial, miniaturas, notas y eventos se guardan exclusivamente en tu carpeta %APPDATA% local.",
      "pt-br": "Histórico, miniaturas, notas e eventos permanecem estritamente na sua pasta local %APPDATA%.",
      uk: "Історія буфера, нотатки та події зберігаються виключно в локальній папці %APPDATA%.",
      pl: "Historia schowka, miniatury półki, notatki i wydarzenia pozostają wyłącznie w lokalnym folderze %APPDATA%.",
      vi: "Lịch sử sao chép, tệp tạm, ghi chú và lịch cục bộ chỉ lưu tại thư mục %APPDATA% trên máy.",
    },
  },
  {
    id: "local-notifications",
    title: {
      id: "Notifikasi & Media Diproses Lokal",
      en: "Local Notification & Media Reading",
      ms: "Pemprosesan Notifikasi & Media Tempatan",
      tr: "Yerel Bildirim ve Medya Okuma",
      "zh-cn": "本地通知与媒体读取",
      "zh-hant": "本地通知與媒體讀取",
      es: "Lectura Local de Notificaciones y Multimedia",
      "pt-br": "Leitura Local de Notificações e Mídia",
      uk: "Локальна обробка сповіщень і медіа",
      pl: "Lokalny Odczyt Powiadomień i Mediów",
      vi: "Xử Lý Thông Báo & Phương Tiện Cục Bộ",
    },
    description: {
      id: "Akses Windows Notification Listener & Media Control hanya dipakai di memori lokal untuk menampilkan pill Notch, kontrol audio, dan widget Vinyl.",
      en: "Windows Notification Listener & Media Control are processed strictly in local memory for Notch pills, audio controls, and the Vinyl widget.",
      ms: "Pemprosesan notifikasi dan media dilakukan sepenuhnya dalam memori tempatan untuk Notch, audio, dan widget Vinyl.",
      tr: "Bildirim ve medya kontrolü yalnızca Notch bildirimleri, ses kontrolü ve Plak widget'ı için yerel bellekte işlenir.",
      "zh-cn": "Windows 通知监听与媒体控制仅在本地内存中处理，用于灵动岛弹窗、音频控制与黑胶小组件。",
      "zh-hant": "Windows 通知監聽與媒體控制僅於本機記憶體處理，用於動態島提示、音訊控制與黑膠小工具。",
      es: "Las notificaciones y el control multimedia se procesan solo en memoria local para el Notch y el widget de Vinilo.",
      "pt-br": "Notificações e mídia são processadas apenas na memória local para o Notch e widget de Vinil.",
      uk: "Сповіщення та медіа обробляються виключно в локальній пам'яті для Notch і вінілового віджета.",
      pl: "Powiadomienia i kontrola mediów są przetwarzane wyłącznie w pamięci lokalnej dla Notch i widżetu Winylu.",
      vi: "Trình lắng nghe thông báo & điều khiển nhạc chỉ xử lý trong bộ nhớ cục bộ cho Notch và widget Vinyl.",
    },
  },
  {
    id: "minimal-network",
    title: {
      id: "Koneksi Keluar Minimal & Transparan",
      en: "Minimal, Transparent Network Calls",
      ms: "Panggilan Rangkaian Minimum & Telus",
      tr: "Minimum ve Şeffaf Ağ İstekleri",
      "zh-cn": "极简、透明的网络请求",
      "zh-hant": "極簡且透明的網路請求",
      es: "Conexiones Mínimas y Transparentes",
      "pt-br": "Conexões Mínimas e Transparentes",
      uk: "Мінімальні та прозорі мережеві запити",
      pl: "Minimalne, Przejrzyste Połączenia",
      vi: "Kết Nối Mạng Tối Thiểu & Minh Bạch",
    },
    description: {
      id: "Permintaan jaringan hanya untuk layanan opsional (Open-Meteo cuaca, LRCLIB/LyricsPlus lirik, URL .ics pilihanmu) serta verifikasi lisensi Wizzly Pro anonim (SHA-256 + Ed25519).",
      en: "External requests only contact optional services (Open-Meteo weather, LRCLIB/LyricsPlus lyrics, your own .ics URL) and anonymous Wizzly Pro license checks (SHA-256 + Ed25519).",
      ms: "Permintaan luar hanya ke perkhidmatan pilihan (Open-Meteo cuaca, LRCLIB/LyricsPlus lirik, URL .ics anda) dan pengesahan lesen Wizzly Pro tanpa nama (SHA-256 + Ed25519).",
      tr: "Dış istekler yalnızca isteğe bağlı hizmetlere (Open-Meteo hava durumu, LRCLIB/LyricsPlus şarkı sözleri, kendi .ics URL'niz) ve anonim Wizzly Pro lisans doğrulamasına (SHA-256 + Ed25519) yapılır.",
      "zh-cn": "对外请求仅用于可选服务（Open-Meteo 天气、LRCLIB/LyricsPlus 歌词、自定义 .ics 链接）以及匿名的 Wizzly Pro 许可校验（SHA-256 + Ed25519）。",
      "zh-hant": "對外請求僅用於選用服務（Open-Meteo 天氣、LRCLIB/LyricsPlus 歌詞、自訂 .ics 連結）以及匿名的 Wizzly Pro 授權驗證（SHA-256 + Ed25519）。",
      es: "Las solicitudes externas solo contactan servicios opcionales (Open-Meteo para clima, LRCLIB/LyricsPlus para letras, tu URL .ics) y la verificación anónima de licencia Wizzly Pro (SHA-256 + Ed25519).",
      "pt-br": "Requisições externas acessam apenas serviços opcionais (Open-Meteo clima, LRCLIB/LyricsPlus letras, sua URL .ics) e a verificação anônima de licença Wizzly Pro (SHA-256 + Ed25519).",
      uk: "Зовнішні запити стосуються лише необов'язкових сервісів (Open-Meteo погода, LRCLIB/LyricsPlus тексти, ваш .ics URL) і анонімної перевірки ліцензії Wizzly Pro (SHA-256 + Ed25519).",
      pl: "Żądania zewnętrzne dotyczą wyłącznie opcjonalnych usług (Open-Meteo pogoda, LRCLIB/LyricsPlus teksty, własny URL .ics) oraz anonimowej weryfikacji licencji Wizzly Pro (SHA-256 + Ed25519).",
      vi: "Kết nối ra ngoài chỉ gọi dịch vụ tùy chọn (Open-Meteo thời tiết, LRCLIB/LyricsPlus lời bài hát, URL .ics của bạn) và xác thực bản quyền Wizzly Pro ẩn danh (SHA-256 + Ed25519).",
    },
  },
];

export const FAQ_ITEMS: Array<{ q: LocalizedString; a: LocalizedString }> = [
  {
    q: {
      id: "Apakah Wizzly gratis? Bagaimana cara kerja Wizzly Pro & Trial 7 Hari?",
      en: "Is Wizzly free? How do Wizzly Pro & the 7-Day Free Trial work?",
    },
    a: {
      id: `Ya, Wizzly v${WIZZLY_META.version} Core 100% gratis selamanya tanpa iklan — mencakup Dynamic Island Notch, Corner Toast, Lirik Per-Kata, Liquid Dock + Genie Effect, 9 Native Desktop Widgets, Wizzly Drop, Spotlight, & Quiet Mode. Untuk fitur power-user seperti Multi-Monitor Dock & Notch bersamaan, Top Menu Bar, Window Tiling, Workspaces, & Quick Convert, kamu bisa mencoba Wizzly Pro gratis 7 hari langsung di Settings → Wizzly Pro tanpa kartu kredit dan tanpa tagihan otomatis saat habis (otomatis kembali ke Free Core).`,
      en: `Yes! Wizzly v${WIZZLY_META.version} Free Core stays 100% free forever with zero ads — including Dynamic Island Notch, Corner Toast, Word-by-Word Lyrics, Liquid Dock + Genie Effect, 9 Native Desktop Widgets, Wizzly Drop, Spotlight, and Quiet Mode. For power-user tools like Simultaneous Multi-Monitor Dock & Notch, Top Menu Bar, Window Tiling, Workspaces, and Quick Convert, you can activate a 7-Day Free Trial in 1 click inside Settings → Wizzly Pro with no credit card required and zero charges when it expires (it cleanly reverts to Free Core).`,
    },
  },
  {
    q: {
      id: "Apakah Desktop Widgets dan Genie Effect memakan banyak RAM/CPU?",
      en: "Do the Desktop Widgets and Genie Effect use a lot of RAM or CPU?",
    },
    a: {
      id: "Seluruh 9 Native Desktop Widget (Depth Clock iOS Tall/One UI, Clock Card, Vinyl, Calendar, Notes v2, Prayer Times, System Monitor, World Clock, & Weather) dirender native menggunakan Win32 + Direct2D/DirectWrite tanpa membuka proses WebView2 tambahan. Animasi Genie Effect juga berjalan dengan akselerasi GPU Direct3D11 + DirectComposition dan hanya aktif saat jendela di-minimize atau di-restore.",
      en: "All 9 Native Desktop Widgets (Depth Clock iOS Tall/One UI, Clock Card, Vinyl, Calendar, Notes v2, Prayer Times, System Monitor, World Clock, & Weather) are rendered natively via Win32 + Direct2D/DirectWrite without spawning extra WebView2 processes. The Genie Effect runs with Direct3D11 + DirectComposition GPU acceleration and only activates during minimize/restore.",
    },
  },
  {
    q: {
      id: "Apakah data clipboard, memo, atau notifikasi saya dikirim ke server?",
      en: "Is my clipboard history, memo, or notification data sent to any server?",
    },
    a: {
      id: "Tidak sama sekali. Seluruh riwayat clipboard, sticky memo, dan agenda lokal disimpan di folder %APPDATA% Windows kamu dan notifikasi diproses di memori lokal. Wizzly hanya terhubung ke internet untuk fitur yang memang membutuhkannya, seperti lirik, cuaca, kalender yang kamu hubungkan sendiri, dan pengecekan lisensi Pro.",
      en: "Never. Clipboard history, sticky memos, and local events stay strictly in your local Windows %APPDATA% directory and notifications are read purely in local memory. Wizzly only goes online for features that need it, such as lyrics, weather, calendars you connect yourself, and Pro license checks.",
    },
  },
  {
    q: {
      id: "Apakah Wizzly berat di RAM atau bikin lag saat main game?",
      en: "Does Wizzly use a lot of RAM or lag games?",
    },
    a: {
      id: `Wizzly dibangun memakai Rust + Tauri 2 (bukan Electron) dengan installer ${WIZZLY_META.installerSize}, WebView2 Low-Memory Mode + purge idle berkala, dan otomatis bersembunyi saat game borderless fullscreen. Jika Notch dimatikan di Settings, proses WebView2 Notch langsung ditutup untuk menghemat RAM.`,
      en: `Wizzly is built with Rust + Tauri 2 (not Electron) with a ${WIZZLY_META.installerSize} installer, WebView2 Low-Memory Mode with periodic idle purges, and automatic hiding during borderless fullscreen games. Turning off Notch in Settings immediately frees its WebView2 process.`,
    },
  },
  {
    q: {
      id: "Lebih baik download lewat Web (.exe) atau Microsoft Store?",
      en: "Should I download via the Web (.exe) or Microsoft Store?",
    },
    a: {
      id: `Sangat disarankan download langsung lewat Web (${WIZZLY_META.installerFile}) karena paling stabil, langsung mendapat rilis terbaru, dan Dock muncul otomatis saat PC dinyalakan. Versi Microsoft Store mungkin kurang stabil dan update-nya lebih lambat karena harus menunggu proses review dari Microsoft.`,
      en: `Downloading directly via the Web (${WIZZLY_META.installerFile}) is strongly recommended for the best stability, immediate access to the latest release, and reliable Dock auto-start on boot. The Microsoft Store build may be less stable and receives updates slower while awaiting Microsoft's review process.`,
    },
  },
  {
    q: {
      id: "Kenapa Wizzly v0.1.2 berhenti berjalan / dianggap malware oleh Microsoft Defender?",
      en: "Why did Wizzly v0.1.2 stop running or get flagged by Microsoft Defender?",
    },
    a: {
      id: `Pada v0.1.2 sebelumnya, modul In-App Auto-Updater (tauri-plugin-updater) pada installer unsigned memicu false positive dari Microsoft Defender sehingga aplikasi dihentikan secara otomatis. Sejak v0.1.3 (dan di v${WIZZLY_META.version} terbaru), fitur auto-update telah dihapus sepenuhnya agar Wizzly bisa berjalan lancar dan aman. Silakan unduh dan perbarui lewat installer web v${WIZZLY_META.version}.`,
      en: `In v0.1.2, the built-in In-App Auto-Updater (tauri-plugin-updater) inside an unsigned installer triggered a Microsoft Defender false positive, causing Windows to block or stop the app. Since v0.1.3 (and in the latest v${WIZZLY_META.version}), auto-update has been completely removed so Wizzly runs smoothly. Please download and update using the v${WIZZLY_META.version} web installer.`,
    },
  },
  {
    q: {
      id: "Kenapa Windows SmartScreen atau 1–2 scanner VirusTotal memberi peringatan?",
      en: "Why do Windows SmartScreen or 1–2 VirusTotal heuristics flag the installer?",
    },
    a: {
      id: "Ini adalah false positive umum pada installer NSIS web dan binary Rust/Tauri indie yang belum memiliki sertifikat Code Signing berbayar, ditambah penggunaan Win32 API untuk shortcut global (Alt+Space / tombol Win opsional) dan animasi jendela. Installer web (.exe) tetap yang paling disarankan untuk stabilitas penuh — cukup klik More info → Run anyway dan verifikasi hash SHA-256 resmi.",
      en: "This is a common false positive on unsigned NSIS web installers and indie Rust/Tauri binaries using legitimate Win32 APIs for global shortcuts (Alt+Space / optional Win key) and window animations. The direct web (.exe) installer is still strongly recommended for full stability — simply click More info → Run anyway and verify the official SHA-256 checksum.",
    },
  },
];
