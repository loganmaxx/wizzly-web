import type { Lang } from "@/lib/i18n";

export interface UiCopy {
  nav: {
    preview: string;
    features: string;
    changelog: string;
    tutorials: string;
    bugReport: string;
    proSurvey: string;
    support: string;
    supportLong: string;
    download: string;
    backHome: string;
    about: string;
    privacy: string;
    terms: string;
    languageMenuLabel: string;
  };
  toast: {
    title: string;
    body: string;
    cta: string;
    dismiss: string;
  };
  footer: {
    tagline: string;
    productCol: string;
    resourcesCol: string;
    legalCol: string;
    downloadExe: string;
    builtBy: string;
  };
  hero: {
    headlinePrefix: string;
    headlineAccent: string;
    subtitle: string;
    downloadFree: string;
    livePreview: string;
    storeNoteLabel: string;
    storeNoteBody: string;
    coreFreePill: string;
    proPlannedPill: string;
    supportCta: string;
    reportBug: string;
  };
  metrics: {
    installerLabel: string;
    engineLabel: string;
    langValue: string;
    langLabel: string;
    freeValue: string;
    freeLabel: string;
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    widgetsSub: string;
    genieTitle: string;
    genieSub: string;
    notchTitle: string;
    notchSub: string;
    dockTitle: string;
    dockSub: string;
  };
  specs: {
    title: string;
    privacyTitle: string;
    privacySub: string;
  };
  download: {
    recommendedBadge: string;
    downloadsUnit: string;
    subtitle: string;
    msStoreAlt: string;
    storeNoteTitle: string;
    storeNoteBody: string;
    copied: string;
    copy: string;
    quickFaq: string;
  };
  changelog: {
    eyebrowPrefix: string;
    titlePrefix: string;
    added: string;
    improved: string;
    fixed: string;
    withdrawnHint: string;
  };
  sandbox: {
    collapseNotch: string;
    expandNotch: string;
    pillBtn: string;
    popKaraoke: string;
    genieHint: string;
    addTodoPlaceholder: string;
    hint: string;
  };
  support: {
    badge: string;
    freeBadge: string;
    headingPrefix: string;
    headingAccent: string;
    headingSuffix: string;
    body: string;
    commitmentTitle: string;
    proPlannedBadge: string;
    commit1: string;
    commit2: string;
    commit3: string;
    commit4: string;
    proSurveyHint: string;
    proSurveyCta: string;
    chooseTier: string;
    anyAmount: string;
    qrisSub: string;
    clickQr: string;
    treatVia: string;
    copyBinance: string;
    copied: string;
    copy: string;
    internationalLabel: string;
    paypalLabel: string;
    postDownloadTitle: string;
    postDownloadSub: string;
    coffeeTitle: string;
    coffeeSub: string;
    starGithub: string;
    maybeLater: string;
    scanTitle: string;
    sendProof: string;
  };
  bugReport: {
    badge: string;
    heading: string;
    subtitle: string;
    successTitle: string;
    successBody: string;
    summaryLabel: string;
    submitAnother: string;
    titleLabel: string;
    titlePlaceholder: string;
    areaLabel: string;
    appVerLabel: string;
    winVerLabel: string;
    severityLabel: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    privateHint: string;
    submitting: string;
    submitBtn: string;
    tipsTitle: string;
    tip1: string;
    tip2: string;
    tip3: string;
    helpTitle: string;
    helpBody: string;
    browseTutorials: string;
  };
  survey: {
    badge: string;
    heading: string;
    subtitle: string;
    flagshipLabel: string;
    flagshipValue: string;
    priceLabel: string;
    priceValue: string;
    coreLabel: string;
    coreValue: string;
    thanksTitle: string;
    thanksBody: string;
    resubmit: string;
    q1: string;
    q2: string;
    q3: string;
    q4: string;
    multiSelectHint: string;
    notesLabel: string;
    notesPlaceholder: string;
    contactLabel: string;
    contactHint: string;
    anonHint: string;
    submitting: string;
    submitBtn: string;
  };
  about: {
    badge: string;
    heading: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    p1Title: string;
    p1Body: string;
    p2Title: string;
    p2Body: string;
    p3Title: string;
    p3Body: string;
    creditsTitle: string;
    lrclibSub: string;
    stackSub: string;
    downloadCta: string;
    supportCta: string;
    privacyCta: string;
  };
  privacyPage: {
    badge: string;
    heading: string;
    updated: string;
    sections: Array<{ title: string; body: string[] }>;
  };
}

export const UI_COPY: Record<Lang, UiCopy> = {
  en: {
    nav: {
      preview: "Preview",
      features: "Features",
      changelog: "Changelog",
      tutorials: "Wiki & Tutorials",
      bugReport: "Bug Report",
      proSurvey: "Pro Survey",
      support: "Support",
      supportLong: "Support Wizzly",
      download: "Download",
      backHome: "Back to Home",
      about: "About",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      languageMenuLabel: "Language",
    },
    toast: {
      title: "Introducing Wizzly Pro (v1.0.0)",
      body: "Try all Pro features free for 7 days — no credit card required & zero charge when it ends.",
      cta: "Explore Pro",
      dismiss: "Dismiss",
    },
    footer: {
      tagline:
        "Lightweight Dynamic Island Notch, Corner Toast, Word-by-Word Lyrics, Liquid Dock with Genie Effect, 9 Native Direct2D Widgets, Wizzly Drop, and Alt+Space Spotlight for Windows 10 & 11.",
      productCol: "Product",
      resourcesCol: "Resources",
      legalCol: "Company & Legal",
      downloadExe: "Download (.exe)",
      builtBy: "Built by Adrian for Windows 10 & 11.",
    },
    hero: {
      headlinePrefix: "Windows desktop,",
      headlineAccent: "crafted to feel effortless.",
      subtitle:
        "Dynamic Island Notch, Corner Toast, Word-by-Word Lyrics, Liquid Dock with GPU Genie Effect, 9 Native Direct2D Widgets, Wizzly Drop & Alt+Space Spotlight — engineered in Rust, local-first, with free core forever.",
      downloadFree: "Download v{version} Free",
      livePreview: "Live Preview",
      storeNoteLabel: "Direct .exe recommended:",
      storeNoteBody:
        "the Microsoft Store build may be less stable & receive updates slower while awaiting Microsoft review.",
      coreFreePill: "New: Wizzly Pro 7-Day Free Trial",
      proPlannedPill: "No credit card required • No charge when it ends",
      supportCta: "Explore Pro",
      reportBug: "Report Bug",
    },
    metrics: {
      installerLabel: "Web Installer",
      engineLabel: "Native Engine",
      langValue: "11 Languages",
      langLabel: "Built-in + Locales",
      freeValue: "Free Core",
      freeLabel: "Current Features Forever",
    },
    showcase: {
      eyebrow: "Core Capabilities",
      title: "Native speed. Zero visual clutter.",
      subtitle:
        "Rendered natively via Win32, Direct2D, and Direct3D11 — staying effortlessly smooth from 60Hz to 144Hz+.",
      widgetsSub:
        "Native Direct2D Depth Clock, Vinyl Turntable, .ics Calendar, and Sticky To-Do Memo with Magnetic Snap.",
      genieTitle: "VSync Genie Effect",
      genieSub:
        "GPU-accelerated curved minimize & restore directly into Dock icons via Direct3D11 + DirectComposition.",
      notchTitle: "Notch, Karaoke & File Shelf",
      notchSub:
        "Media switcher, floating karaoke lyrics, prayer times, Mic/Cam privacy, file shelf & clipboard.",
      dockTitle: "Liquid Dock, Multi-Profile & Spotlight",
      dockSub:
        "Multi-profile browser icons, Start (Win+X) & Spaces (Win+D) quick actions, smooth slide auto-hide, and Alt+Space Spotlight.",
    },
    specs: {
      title: "Specs & Roadmap",
      privacyTitle: "Local-First Privacy",
      privacySub: "No accounts, no telemetry, no cloud sync. Everything stays right on your PC.",
    },
    download: {
      recommendedBadge: "Recommended • Direct Web (.exe)",
      downloadsUnit: "downloads",
      subtitle:
        "Lightweight {size} installer for Windows 10 & 11 (64-bit). Best stability and reliable Dock auto-start on boot.",
      msStoreAlt: "MS Store (Alt)",
      storeNoteTitle: "Store Note: ",
      storeNoteBody:
        "The Microsoft Store build may be less stable (Dock may not appear on first boot) and receives updates slower while awaiting Microsoft Store review. Use the direct web (.exe) installer above.",
      copied: "Copied",
      copy: "Copy",
      quickFaq: "Quick FAQ",
    },
    changelog: {
      eyebrowPrefix: "Changelog • v{version}",
      titlePrefix: "What's new in v{version}.",
      added: "Added",
      improved: "Improved",
      fixed: "Fixed",
      withdrawnHint: "Withdrawn — update to v{version}",
    },
    sandbox: {
      collapseNotch: "Collapse Notch",
      expandNotch: "Expand Notch",
      pillBtn: "Pill",
      popKaraoke: "Pop Out Karaoke Window",
      genieHint:
        "Click the − button or the VS Code Dock icon to trigger curved Genie suction straight into the Dock slot.",
      addTodoPlaceholder: "Add to-do item...",
      hint: "Interactive sandbox — click the Notch, Memo checklist, or Dock icons to test live.",
    },
    support: {
      badge: "Support Independent Dev",
      freeBadge: "Free Core • Zero Ads",
      headingPrefix: "Enjoying Wizzly?",
      headingAccent: "Fuel the next release.",
      headingSuffix: "",
      body: "All Wizzly v1.0.0 Core features and standard future updates stay free forever with zero ads or telemetry. Optional power-user tools live in Wizzly Pro (with a 7-Day Free Trial, no card & no auto-charge) — and every coffee helps a solo developer keep shipping updates.",
      commitmentTitle: "Wizzly Development Commitment",
      proPlannedBadge: "Wizzly Pro: 7-Day Free Trial",
      commit1: "Current features & standard updates stay free",
      commit2: "Try Wizzly Pro free 7 days (no CC, no auto-charge)",
      commit3: "Zero ads & 100% local-first privacy",
      commit4: "Ongoing Windows 10 & 11 updates",
      proSurveyHint:
        "Wizzly Pro (7-Day Free Trial · No CC · No Auto-Charge): Multi-Monitor Dock & Notch, Top Menu Bar, Window Tiling, Workspaces & Quick Convert.",
      proSurveyCta: "Explore Wizzly Pro",
      chooseTier: "Choose a coffee size",
      anyAmount: "Any amount is appreciated",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • Mobile Banking",
      clickQr: "Click to enlarge QR code",
      treatVia: "Support",
      copyBinance: "Copy Binance Pay ID",
      copied: "Copied",
      copy: "Copy",
      internationalLabel: "International Support",
      paypalLabel: "Support via PayPal",
      postDownloadTitle: "Your download has started",
      postDownloadSub: "Thank you for trying Wizzly v{version}!",
      coffeeTitle: "While it downloads, buy the dev a coffee?",
      coffeeSub:
        "Support independent development to keep Wizzly growing & actively maintained.",
      starGithub: "Star on GitHub",
      maybeLater: "Maybe later →",
      scanTitle: "Scan to Support Wizzly",
      sendProof: "Send proof & note →",
    },
    bugReport: {
      badge: "Wizzly Issue Tracker",
      heading: "Report a Bug or Issue",
      subtitle:
        "Found a bug in the Notch, Dock, Widgets, or Spotlight? Send the details here — your report goes straight to the developer dashboard to be reviewed and fixed.",
      successTitle: "Bug Report Submitted Successfully!",
      successBody:
        "Thank you for helping make Wizzly more reliable. Your report is now in the developer queue.",
      summaryLabel: "Report Summary",
      submitAnother: "Submit Another Bug",
      titleLabel: "Bug Summary / Title",
      titlePlaceholder: "e.g., Dock doesn't reappear after sleep on secondary monitor",
      areaLabel: "Feature / Area",
      appVerLabel: "Wizzly Version",
      winVerLabel: "Windows Version",
      severityLabel: "Severity",
      detailsLabel: "Bug Details & Steps to Reproduce",
      detailsPlaceholder:
        "1. What were you doing?\n2. What happened?\n3. What did you expect to happen?\n(Optional: monitor resolution / DPI scaling info)",
      nameLabel: "Your Name (Optional)",
      namePlaceholder: "Anonymous",
      contactLabel: "Follow-up Contact (Optional)",
      privateHint: "Reports are private and visible only to the developer.",
      submitting: "Submitting...",
      submitBtn: "Submit Bug Report",
      tipsTitle: "Tips for Faster Fixes",
      tip1: "Check if you are running the latest build (v1.0.0 Direct .exe).",
      tip2: "Mention if you use multi-monitor or custom DPI scaling (125%/150%/200%).",
      tip3: "If using Microsoft Store and Dock doesn't auto-start, try the direct .exe installer.",
      helpTitle: "Need Quick Help?",
      helpBody: "Check the tutorials page for setup guides or reach out directly via the channels below.",
      browseTutorials: "Browse Tutorials",
    },
    survey: {
      badge: "Wizzly Pro Survey (15 Seconds)",
      heading: "Help Shape Wizzly Pro",
      subtitle:
        "All v1.0.0 core features and standard future updates stay free forever. Wizzly Pro adds optional power-user capabilities with a 7-Day Free Trial (no credit card, no auto-charge) and one-time Lifetime pricing for 2 PCs.",
      flagshipLabel: "Flagship Pro Feature",
      flagshipValue: "Dual-Monitor Dock & Notch",
      priceLabel: "Planned Pricing",
      priceValue: "~$3.99 Lifetime (2 Devices)",
      coreLabel: "Core & Standard Updates",
      coreValue: "Free Forever",
      thanksTitle: "Thank you for your vote and feedback!",
      thanksBody:
        "Your response directly helps prioritize which Pro features to build first and validate fair pricing.",
      resubmit: "Submit Another Response",
      q1: "1. How many monitors do you usually use on Windows?",
      q2: "2. How interested are you in Dual-Monitor Dock & Notch (showing on 2+ monitors at once)?",
      q3: "3. For a one-time Lifetime license (2 devices) at around $3.99, how does that feel?",
      q4: "4. Which of these 3 planned Pro features would you want most?",
      multiSelectHint: "Select all that apply",
      notesLabel: "Feature Ideas / Pricing Feedback (Optional)",
      notesPlaceholder: "Share any Pro feature ideas or pricing thoughts...",
      contactLabel: "Notify me on Pro launch (Optional)",
      contactHint: "Only used to notify you if Wizzly Pro launches.",
      anonHint: "Anonymous & visible only to the developer.",
      submitting: "Submitting...",
      submitBtn: "Submit Survey",
    },
    about: {
      badge: "About Wizzly",
      heading: "A fast, native desktop experience crafted for Windows.",
      storyTitle: "Story & Product Philosophy",
      storyP1:
        "Wizzly is independently built by Adrian to bring a responsive, cohesive, and refined desktop workspace to Windows 10 and Windows 11 — combining a Dynamic Island Notch, Corner Toast, Word-by-Word Lyrics, Liquid Dock with GPU Genie Effect, 9 Native Direct2D Desktop Widgets, Wizzly Drop, and an Alt+Space Spotlight launcher in one lightweight app.",
      storyP2:
        "Everyday desktop tools shouldn't bloat RAM, show ads, or collect personal telemetry. All core features in Wizzly v1.0.0 and standard future updates stay free forever; optional power-user capabilities live in Wizzly Pro with a 7-day free trial (no credit card required and zero charge when it expires).",
      p1Title: "Native Performance",
      p1Body:
        "Engineered with Rust, Tauri 2, Win32, Direct2D, and Direct3D11 for low memory usage and fluid 60Hz–144Hz+ rendering.",
      p2Title: "Local-First Privacy",
      p2Body:
        "No accounts and no tracking. Clipboard history, sticky memos, and preferences stay strictly on your Windows machine.",
      p3Title: "Community-Driven",
      p3Body:
        "Supports 11 built-in languages plus community locales, transparent bug tracking, and user-guided feature planning.",
      creditsTitle: "Attributions & Stack",
      lrclibSub:
        "Synced & plain lyrics for Notch Media and Floating Karaoke are powered by the public LRCLIB API.",
      stackSub: "Core Windows desktop runtime and native GPU rendering pipeline.",
      downloadCta: "Download Wizzly v{version}",
      supportCta: "Support Development",
      privacyCta: "Read Privacy Policy →",
    },
    privacyPage: {
      badge: "Privacy Policy",
      heading: "Wizzly Privacy Policy",
      updated: "Last updated: December 2026",
      sections: [
        {
          title: "1. Wizzly Desktop App (Windows)",
          body: [
            "Wizzly is built with a local-first architecture. The desktop app does not require an account, contains no advertisements, and does not send analytics or usage telemetry to any server.",
            "Local user data such as clipboard history, sticky memos, local events, and Dock/Notch/Widget settings stay strictly on your Windows PC inside your %APPDATA% directory. Media status and notification previews are processed solely in local memory.",
          ],
        },
        {
          title: "2. Minimal Outbound Requests in the App",
          body: [
            "When lyrics lookup or Floating Karaoke is used, Wizzly queries the public LRCLIB API (lrclib.net) using only track title and artist metadata. No personal identifiers or device fingerprints are sent.",
            "If you configure an iCal (.ics) calendar feed, Wizzly fetches only the calendar URL you explicitly provide.",
          ],
        },
        {
          title: "3. Wizzly Website (wizzly.web.id)",
          body: [
            "This website uses browser localStorage purely to remember your theme preference (light/dark), selected language, survey toast dismissal/submission state, and a short-lived cache of public GitHub release download counts.",
            "We do not use advertising cookies or third-party tracking pixels.",
          ],
        },
        {
          title: "4. Bug Reports, Surveys & Community Support",
          body: [
            "Information you voluntarily submit through the Bug Report form (/bug-report), Pro Survey (/survey), or Supporter Wall form is stored in Supabase strictly for fixing bugs, prioritizing features, and displaying approved supporter messages.",
            "Optional names or follow-up contacts (email, Telegram, or Discord) are used solely by the developer to follow up on your submission and are never sold or shared.",
          ],
        },
        {
          title: "5. Third-Party Links & Services",
          body: [
            "Our website links to external platforms including GitHub, Microsoft Store, LRCLIB, and optional donation channels (QRIS, PayPal, Binance Pay). Those third-party services operate under their own privacy policies.",
          ],
        },
        {
          title: "6. Data Deletion & Contact",
          body: [
            "If you would like a bug report, survey response, or supporter entry removed, please contact support@wizzly.web.id or Telegram @ntpsbl.",
          ],
        },
      ],
    },
  },
  id: {
    nav: {
      preview: "Pratinjau",
      features: "Fitur",
      changelog: "Rilis",
      tutorials: "Wiki & Tutorial",
      bugReport: "Lapor Bug",
      proSurvey: "Survei Pro",
      support: "Dukung",
      supportLong: "Dukung Wizzly",
      download: "Unduh",
      backHome: "Kembali ke Beranda",
      about: "Tentang",
      privacy: "Kebijakan Privasi",
      terms: "Syarat & Ketentuan",
      languageMenuLabel: "Bahasa",
    },
    toast: {
      title: "Baru di v1.0.0: Wizzly Pro!",
      body: "Coba Wizzly Pro gratis 7 hari — tanpa kartu kredit & tidak ada tagihan saat habis.",
      cta: "Lihat Pro",
      dismiss: "Tutup",
    },
    footer: {
      tagline:
        "Dynamic Island Notch, Corner Toast, Lirik Per-Kata, Liquid Dock + Genie Effect, 9 Native Direct2D Widgets, Wizzly Drop, dan Alt+Space Spotlight yang ringan untuk Windows 10 & 11.",
      productCol: "Produk",
      resourcesCol: "Bantuan & Riset",
      legalCol: "Info & Kontak",
      downloadExe: "Unduh (.exe)",
      builtBy: "Dibuat oleh Adrian untuk Windows 10 & 11.",
    },
    hero: {
      headlinePrefix: "Desktop Windows,",
      headlineAccent: "lebih rapi & hidup.",
      subtitle:
        "Dynamic Island Notch, Corner Toast, Lirik Per-Kata, Liquid Dock + Genie Effect GPU VSync, 9 Native Direct2D Widgets, Wizzly Drop & Alt+Space Spotlight — ringan, lokal, dan fitur inti gratis selamanya.",
      downloadFree: "Download v{version} Gratis",
      livePreview: "Live Preview",
      storeNoteLabel: "Disarankan .exe langsung:",
      storeNoteBody:
        "versi Microsoft Store mungkin kurang stabil & update lebih lambat karena menunggu review Microsoft.",
      coreFreePill: "Baru: Wizzly Pro Gratis 7 Hari",
      proPlannedPill: "Tanpa kartu kredit • Nol tagihan saat habis",
      supportCta: "Lihat Pro",
      reportBug: "Lapor Bug",
    },
    metrics: {
      installerLabel: "Installer Web",
      engineLabel: "Arsitektur Native",
      langValue: "11 Bahasa",
      langLabel: "Bawaan + Komunitas",
      freeValue: "Core Gratis",
      freeLabel: "Fitur Saat Ini Selamanya",
    },
    showcase: {
      eyebrow: "Kemampuan Inti",
      title: "Performa native. Tanpa distraksi.",
      subtitle:
        "Dirender langsung dengan Win32, Direct2D, dan Direct3D11 agar tetap mulus di layar 60Hz hingga 144Hz+.",
      widgetsSub:
        "Clock Depth Effect, Vinyl Turntable, Calendar .ics, dan Sticky Memo To-Do native Direct2D dengan Magnetic Snap.",
      genieTitle: "Animasi Genie Effect",
      genieSub:
        "Minimize & restore melengkung tepat ke ikon Dock dengan akselerasi GPU Direct3D11 + DirectComposition.",
      notchTitle: "Notch, Karaoke & File Shelf",
      notchSub:
        "Kontrol media, lirik karaoke 8-arah, jadwal sholat, privacy Mic/Cam, file shelf & clipboard.",
      dockTitle: "Liquid Dock, Multi-Profile & Spotlight",
      dockSub:
        "Pemisahan multi-profile browser, klik kanan Start (Win+X) & Spaces (Win+D), slide auto-hide halus, dan Alt+Space Spotlight.",
    },
    specs: {
      title: "Spesifikasi & Roadmap",
      privacyTitle: "100% Privasi Lokal",
      privacySub: "Tanpa akun, tanpa telemetri, tanpa server pelacak. Semua data tetap di PC kamu.",
    },
    download: {
      recommendedBadge: "Disarankan • Installer Web (.exe)",
      downloadsUnit: "unduhan",
      subtitle:
        "Installer ringan {size} untuk Windows 10 & 11 (64-bit). Paling stabil dengan Dock auto-start andal saat boot.",
      msStoreAlt: "MS Store (Alt)",
      storeNoteTitle: "Catatan Store: ",
      storeNoteBody:
        "Versi Microsoft Store mungkin kurang stabil (Dock sering tidak langsung muncul saat boot) dan pembaruannya lebih lambat karena harus menunggu proses review Microsoft. Gunakan installer web (.exe) di atas.",
      copied: "Disalin",
      copy: "Salin",
      quickFaq: "Pertanyaan Umum (FAQ)",
    },
    changelog: {
      eyebrowPrefix: "Catatan Rilis • v{version}",
      titlePrefix: "Apa yang baru di v{version}.",
      added: "Baru",
      improved: "Ditingkatkan",
      fixed: "Diperbaiki",
      withdrawnHint: "Ditarik — update ke v{version}",
    },
    sandbox: {
      collapseNotch: "Tutup Notch",
      expandNotch: "Buka Notch",
      pillBtn: "Lipat",
      popKaraoke: "Buka Floating Karaoke",
      genieHint:
        "Klik tombol − atau ikon VS Code di Dock untuk melihat animasi Genie melengkung masuk ke koordinat ikon.",
      addTodoPlaceholder: "Tambah item to-do...",
      hint: "Pratinjau interaktif — klik Notch, checklist Memo, atau ikon Dock untuk mencoba langsung.",
    },
    support: {
      badge: "Dukungan Pengembangan",
      freeBadge: "Core Gratis • Tanpa Iklan",
      headingPrefix: "Suka pakai Wizzly?",
      headingAccent: "Traktir kopi",
      headingSuffix: "untuk rilis berikutnya.",
      body: "Semua fitur Wizzly v1.0.0 Core dan pembaruan fitur standar ke depan tetap gratis selamanya tanpa iklan atau telemetri. Fitur power-user tersedia di Wizzly Pro (gratis trial 7 hari tanpa kartu kredit & tanpa tagihan saat habis) — dan setiap traktiran membantu solo developer terus merilis update.",
      commitmentTitle: "Komitmen Pengembangan Wizzly",
      proPlannedBadge: "Wizzly Pro: Trial Gratis 7 Hari",
      commit1: "Fitur sekarang & update standar tetap gratis",
      commit2: "Trial Pro 7 hari (tanpa CC, tanpa tagihan saat habis)",
      commit3: "Tanpa iklan & 100% privasi lokal",
      commit4: "Update rutin Windows 10 & 11",
      proSurveyHint:
        "Wizzly Pro (Gratis 7 Hari · Tanpa CC · Nol Tagihan): Multi-Monitor Dock & Notch, Top Menu Bar, Window Tiling, Workspaces & Quick Convert.",
      proSurveyCta: "Lihat Wizzly Pro",
      chooseTier: "Pilih takaran dukungan",
      anyAmount: "Bebas isi nominal apa saja",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • Mobile Banking",
      clickQr: "Klik untuk perbesar kode QR",
      treatVia: "Traktir",
      copyBinance: "Salin ID Binance Pay",
      copied: "Disalin",
      copy: "Salin",
      internationalLabel: "Dukungan Internasional",
      paypalLabel: "Dukung via PayPal",
      postDownloadTitle: "Unduhan sudah dimulai",
      postDownloadSub: "Terima kasih sudah mencoba Wizzly v{version}!",
      coffeeTitle: "Sambil menunggu, traktir kopi dev?",
      coffeeSub:
        "Dukung pengembangan independen agar Wizzly terus berkembang & rutin di-update.",
      starGithub: "Star di GitHub",
      maybeLater: "Nanti saja →",
      scanTitle: "Scan untuk Traktir Wizzly",
      sendProof: "Kirim bukti & request →",
    },
    bugReport: {
      badge: "Pelacakan Bug Wizzly",
      heading: "Laporkan Bug atau Masalah",
      subtitle:
        "Menemukan bug di Notch, Dock, Widget, atau Spotlight? Kirim detailnya di sini — laporan kamu langsung masuk ke dashboard developer untuk dicek dan diperbaiki.",
      successTitle: "Laporan Bug Berhasil Dikirim!",
      successBody:
        "Terima kasih sudah membantu membuat Wizzly lebih stabil. Laporan kamu sudah masuk ke antrean developer.",
      summaryLabel: "Ringkasan Laporan",
      submitAnother: "Kirim Laporan Lain",
      titleLabel: "Ringkasan / Judul Bug",
      titlePlaceholder: "Contoh: Dock tidak muncul otomatis setelah sleep di monitor kedua",
      areaLabel: "Fitur / Area",
      appVerLabel: "Versi Wizzly",
      winVerLabel: "Sistem Operasi Windows",
      severityLabel: "Tingkat Dampak",
      detailsLabel: "Detail Masalah & Langkah Reproduksi",
      detailsPlaceholder:
        "1. Apa yang sedang kamu lakukan?\n2. Apa yang terjadi?\n3. Apa yang seharusnya terjadi?\n(Opsional: info resolusi monitor / scaling DPI)",
      nameLabel: "Nama / Panggilan (Opsional)",
      namePlaceholder: "Anonim",
      contactLabel: "Kontak Follow-up (Opsional)",
      privateHint: "Laporan hanya dilihat oleh developer (privat).",
      submitting: "Mengirim...",
      submitBtn: "Kirim Laporan Bug",
      tipsTitle: "Tips Agar Cepat Diperbaiki",
      tip1: "Pastikan sudah memakai versi terbaru (v1.0.0 Direct .exe).",
      tip2: "Sebutkan jika kamu memakai multi-monitor atau scaling 125%/150%/200%.",
      tip3: "Jika memakai versi Microsoft Store dan Dock tidak auto-start, coba installer .exe langsung.",
      helpTitle: "Butuh Bantuan Cepat?",
      helpBody:
        "Cek halaman tutorial untuk panduan pengaturan atau hubungi langsung lewat channel di bawah.",
      browseTutorials: "Buka Halaman Tutorial",
    },
    survey: {
      badge: "Survei Wizzly Pro (15 Detik)",
      heading: "Bantu Bentuk Wizzly Pro",
      subtitle:
        "Semua fitur inti v1.0.0 dan pembaruan fitur standar ke depan tetap gratis selamanya. Wizzly Pro hadir secara opsional dengan Trial Gratis 7 Hari (tanpa kartu kredit & tanpa tagihan otomatis saat habis) serta lisensi Lifetime untuk 2 PC.",
      flagshipLabel: "Fitur Utama Pro",
      flagshipValue: "Dual-Monitor Dock & Notch",
      priceLabel: "Rencana Harga",
      priceValue: "~$3.99 Lifetime (2 Devices)",
      coreLabel: "Fitur Sekarang & Standar",
      coreValue: "Tetap Gratis Selamanya",
      thanksTitle: "Terima kasih atas suara & masukannya!",
      thanksBody:
        "Jawaban kamu membantu menentukan prioritas fitur dan harga terbaik untuk rilis Wizzly Pro nanti.",
      resubmit: "Isi Ulang Survei",
      q1: "1. Berapa monitor yang biasa kamu gunakan di Windows?",
      q2: "2. Seberapa butuh kamu fitur Dual-Monitor (Dock & Notch tampil bersamaan di 2+ monitor)?",
      q3: "3. Untuk lisensi sekali bayar (Lifetime untuk 2 device) di harga ~$3.99 (~Rp 65rb), bagaimana menurutmu?",
      q4: "4. Dari 3 kandidat fitur Pro berikut, mana yang paling kamu inginkan?",
      multiSelectHint: "Boleh pilih lebih dari satu",
      notesLabel: "Saran Fitur / Masukan Harga (Opsional)",
      notesPlaceholder: "Tulis ide fitur Pro atau masukan lainnya...",
      contactLabel: "Kabar saat rilis? (Opsional)",
      contactHint: "Hanya untuk info rilis Wizzly Pro atau early bird jika ada.",
      anonHint: "Anonim & hanya dilihat oleh developer.",
      submitting: "Mengirim...",
      submitBtn: "Kirim Jawaban Survei",
    },
    about: {
      badge: "Tentang Wizzly",
      heading: "Utilitas desktop Windows yang ringan, native, dan rapi.",
      storyTitle: "Cerita & Prinsip Produk",
      storyP1:
        "Wizzly dikembangkan secara independen oleh Adrian untuk menghadirkan pengalaman desktop yang responsif, modern, dan menyenangkan di Windows 10 dan Windows 11 — menggabungkan Dynamic Island Notch, Corner Toast, Lirik Per-Kata, Liquid Dock dengan Genie Effect, 9 Native Direct2D Desktop Widgets, Wizzly Drop, serta Spotlight Launcher dalam satu aplikasi ringan.",
      storyP2:
        "Kami percaya utilitas harian tidak seharusnya berat di RAM, penuh iklan, atau mengumpulkan data pribadi. Seluruh fitur inti Wizzly v1.0.0 serta update standar ke depan gratis selamanya; fitur lanjutan opsional hadir di Wizzly Pro dengan trial gratis 7 hari tanpa kartu kredit dan tanpa tagihan otomatis saat berakhir.",
      p1Title: "Arsitektur Native",
      p1Body:
        "Dibangun dengan Rust, Tauri 2, Win32, Direct2D, dan Direct3D11 agar hemat memori serta tetap mulus di layar 60Hz hingga 144Hz+.",
      p2Title: "Privasi Lokal",
      p2Body:
        "Tanpa akun dan tanpa pelacakan. Clipboard, memo, dan pengaturan tersimpan aman di folder lokal Windows kamu.",
      p3Title: "Terbuka pada Komunitas",
      p3Body:
        "Mendukung 11 bahasa bawaan plus terjemahan komunitas, laporan bug terbuka, dan pengembangan fitur sesuai masukan pengguna.",
      creditsTitle: "Atribusi & Teknologi",
      lrclibSub:
        "Lirik tersinkronisasi untuk Notch Media & Floating Karaoke didukung oleh API publik LRCLIB.",
      stackSub: "Runtime aplikasi desktop Windows yang ringan dan cepat.",
      downloadCta: "Unduh Wizzly v{version}",
      supportCta: "Dukung Pengembangan",
      privacyCta: "Baca Kebijakan Privasi →",
    },
    privacyPage: {
      badge: "Kebijakan Privasi",
      heading: "Kebijakan Privasi Wizzly",
      updated: "Terakhir diperbarui: Desember 2026",
      sections: [
        {
          title: "1. Aplikasi Desktop Wizzly (Windows)",
          body: [
            "Wizzly dirancang dengan prinsip local-first. Aplikasi desktop tidak memerlukan akun, tidak menyertakan iklan, dan tidak mengirim data telemetri atau pelacakan penggunaan ke server mana pun.",
            "Data lokal seperti riwayat clipboard, sticky memo, agenda lokal, serta pengaturan Dock, Notch, dan Widget disimpan sepenuhnya di perangkat Windows kamu (direktori %APPDATA%). Informasi notifikasi dan status media diproses hanya di memori lokal.",
          ],
        },
        {
          title: "2. Koneksi Jaringan Minimal di Aplikasi",
          body: [
            "Saat fitur lirik lagu atau Floating Karaoke digunakan, Wizzly mengirim permintaan pencarian judul lagu dan artis ke API publik LRCLIB (lrclib.net). Tidak ada data pribadi atau pengenal perangkat yang dikirim.",
            "Jika kamu mengaktifkan sinkronisasi kalender iCal (.ics), aplikasi hanya mengambil feed dari URL kalender yang kamu masukkan sendiri.",
          ],
        },
        {
          title: "3. Situs Web Wizzly (wizzly.web.id)",
          body: [
            "Situs web ini menggunakan penyimpanan lokal browser (localStorage) semata-mata untuk mengingat preferensi tema (terang/gelap), pilihan bahasa, status tampilan notifikasi survei, serta cache sementara jumlah unduhan rilis GitHub.",
            "Kami tidak menggunakan cookie iklan atau pelacak pihak ketiga.",
          ],
        },
        {
          title: "4. Laporan Bug, Survei & Dukungan Komunitas",
          body: [
            "Data yang kamu kirim secara sukarela melalui halaman Lapor Bug (/bug-report), Survei Pro (/survey), atau formulir Dukungan/Supporter Wall disimpan di database Supabase untuk keperluan perbaikan bug, perencanaan fitur, dan penayangan ucapan dukungan yang disetujui.",
            "Nama dan kontak opsional (seperti email, Telegram, atau Discord) hanya digunakan oleh developer untuk menindaklanjuti laporan atau permintaanmu dan tidak pernah dijual atau dibagikan ke pihak ketiga.",
          ],
        },
        {
          title: "5. Layanan & Tautan Pihak Ketiga",
          body: [
            "Situs ini memuat tautan eksternal menuju GitHub, Microsoft Store, LRCLIB, serta kanal pembayaran sukarela (QRIS, PayPal, Binance Pay). Setiap layanan pihak ketiga tersebut memiliki kebijakan privasinya masing-masing.",
          ],
        },
        {
          title: "6. Penghapusan Data & Kontak",
          body: [
            "Jika kamu ingin meminta penghapusan laporan bug, jawaban survei, atau entri Supporter Wall yang pernah kamu kirimkan, silakan hubungi support@wizzly.web.id atau Telegram @ntpsbl.",
          ],
        },
      ],
    },
  },
  ms: {
    nav: {
      preview: "Pratonton",
      features: "Ciri",
      changelog: "Keluaran",
      tutorials: "Wiki & Tutorial",
      bugReport: "Lapor Pepijat",
      proSurvey: "Tinjauan Pro",
      support: "Sokong",
      supportLong: "Sokong Wizzly",
      download: "Muat Turun",
      backHome: "Kembali ke Utama",
      about: "Tentang",
      privacy: "Dasar Privasi",
      terms: "Terma & Syarat",
      languageMenuLabel: "Bahasa",
    },
    toast: {
      title: "Baharu di v1.0.0: Wizzly Pro!",
      body: "Cuba Wizzly Pro percuma 7 hari — tanpa kad kredit & tiada caj selepas tamat.",
      cta: "Lihat Pro",
      dismiss: "Tutup",
    },
    footer: {
      tagline:
        "Dynamic Island Notch, Liquid Dock dengan Kesan Genie, 4 Widget Direct2D Asli, dan Spotlight Alt+Space yang ringan untuk Windows 10 & 11.",
      productCol: "Produk",
      resourcesCol: "Sumber",
      legalCol: "Info & Undang-undang",
      downloadExe: "Muat Turun (.exe)",
      builtBy: "Dibina oleh Adrian untuk Windows 10 & 11.",
    },
    hero: {
      headlinePrefix: "Desktop Windows,",
      headlineAccent: "lebih kemas & lancar.",
      subtitle:
        "Dynamic Island Notch, Liquid Dock dengan Genie Effect GPU VSync, 4 Widget Direct2D Asli, dan Spotlight Alt+Space — dibina dengan Rust, utamakan privasi tempatan, dan ciri teras percuma.",
      downloadFree: "Muat Turun v{version} Percuma",
      livePreview: "Pratonton Langsung",
      storeNoteLabel: "Disyorkan .exe terus:",
      storeNoteBody:
        "versi Microsoft Store mungkin kurang stabil & menerima kemas kini lebih perlahan semasa menunggu semakan Microsoft.",
      coreFreePill: "Baharu: Wizzly Pro Percuma 7 Hari",
      proPlannedPill: "Tanpa kad kredit • Tiada caj selepas tamat",
      supportCta: "Lihat Pro",
      reportBug: "Lapor Pepijat",
    },
    metrics: {
      installerLabel: "Pemasang Web",
      engineLabel: "Enjin Asli",
      langValue: "11 Bahasa",
      langLabel: "Bawaan + Komuniti",
      freeValue: "Teras Percuma",
      freeLabel: "Ciri Semasa Selamanya",
    },
    showcase: {
      eyebrow: "Keupayaan Teras",
      title: "Kelajuan asli. Tanpa kekusutan visual.",
      subtitle:
        "Dirender terus menggunakan Win32, Direct2D, dan Direct3D11 agar kekal lancar pada skrin 60Hz hingga 144Hz+.",
      widgetsSub:
        "Jam Depth Effect, Vinyl Turntable, Kalendar .ics, dan Memo Tugasan Melekat Direct2D asli dengan Snap Magnetik.",
      genieTitle: "Kesan Genie VSync",
      genieSub:
        "Animasi kecil & pulih melengkung terus ke ikon Dock dengan pecutan GPU Direct3D11 + DirectComposition.",
      notchTitle: "Notch, Karaoke & Rak Fail",
      notchSub:
        "Penukar media, lirik karaoke terapung, waktu solat, privasi Mic/Kamera, rak fail & papan keratan.",
      dockTitle: "Liquid Dock, Berbilang Profil & Spotlight",
      dockSub:
        "Pemisahan pelayar berbilang profil, tindakan pantas Start (Win+X) & Spaces (Win+D), auto-sembunyi lancar, dan Spotlight Alt+Space.",
    },
    specs: {
      title: "Spesifikasi & Peta Hala",
      privacyTitle: "100% Privasi Tempatan",
      privacySub: "Tiada akaun, tiada telemetri, tiada penjejakan awan. Semua data kekal di PC anda.",
    },
    download: {
      recommendedBadge: "Disyorkan • Pemasang Web (.exe)",
      downloadsUnit: "muat turun",
      subtitle:
        "Pemasang ringan {size} untuk Windows 10 & 11 (64-bit). Kestabilan terbaik dengan auto-mula Dock yang boleh diharap.",
      msStoreAlt: "MS Store (Alt)",
      storeNoteTitle: "Nota Store: ",
      storeNoteBody:
        "Binaan Microsoft Store mungkin kurang stabil dan menerima kemas kini lebih perlahan semasa menunggu semakan Microsoft. Gunakan pemasang web (.exe) di atas.",
      copied: "Disalin",
      copy: "Salin",
      quickFaq: "Soalan Lazim (FAQ)",
    },
    changelog: {
      eyebrowPrefix: "Nota Keluaran • v{version}",
      titlePrefix: "Apa yang baharu dalam v{version}.",
      added: "Baharu",
      improved: "Dipertingkat",
      fixed: "Dibaiki",
      withdrawnHint: "Ditarik balik — kemas kini ke v{version}",
    },
    sandbox: {
      collapseNotch: "Tutup Notch",
      expandNotch: "Buka Notch",
      pillBtn: "Pil",
      popKaraoke: "Buka Tetingkap Karaoke",
      genieHint:
        "Klik butang − atau ikon VS Code di Dock untuk melihat animasi Genie melengkung ke slot ikon.",
      addTodoPlaceholder: "Tambah item tugasan...",
      hint: "Kotak pasir interaktif — klik Notch, senarai Memo, atau ikon Dock untuk mencuba secara langsung.",
    },
    support: {
      badge: "Sokong Pembangun Bebas",
      freeBadge: "Teras Percuma • Tanpa Iklan",
      headingPrefix: "Suka guna Wizzly?",
      headingAccent: "Belanja kopi",
      headingSuffix: "untuk keluaran seterusnya.",
      body: "Semua ciri Wizzly v1.0.0 dan kemas kini ciri standard akan datang kekal percuma selamanya tanpa iklan atau telemetri. Ciri lanjutan tersedia dalam Wizzly Pro dengan percubaan percuma 7 hari (tanpa kad kredit & tiada caj automatik).",
      commitmentTitle: "Komitmen Pembangunan Wizzly",
      proPlannedBadge: "Wizzly Pro: Percubaan 7 Hari",
      commit1: "Ciri semasa & kemas kini standard kekal percuma",
      commit2: "Percubaan Pro 7 hari (tanpa kad & tiada caj automatik)",
      commit3: "Tiada iklan & 100% privasi tempatan",
      commit4: "Kemas kini berterusan Windows 10 & 11",
      proSurveyHint:
        "Wizzly Pro (Percuma 7 Hari · Tanpa Kad · Tiada Caj): Dock & Notch Berbilang Monitor, Top Menu Bar, Window Tiling & Workspaces.",
      proSurveyCta: "Lihat Wizzly Pro",
      chooseTier: "Pilih saiz sokongan",
      anyAmount: "Sebarang jumlah amat dihargai",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • Perbankan Mudah Alih",
      clickQr: "Klik untuk besarkan kod QR",
      treatVia: "Sokong",
      copyBinance: "Salin ID Binance Pay",
      copied: "Disalin",
      copy: "Salin",
      internationalLabel: "Sokongan Antarabangsa",
      paypalLabel: "Sokong melalui PayPal",
      postDownloadTitle: "Muat turun anda telah bermula",
      postDownloadSub: "Terima kasih kerana mencuba Wizzly v{version}!",
      coffeeTitle: "Sementara menunggu, belanja pembangun kopi?",
      coffeeSub: "Sokong pembangunan bebas agar Wizzly terus berkembang & dikemas kini.",
      starGithub: "Bintang di GitHub",
      maybeLater: "Mungkin nanti →",
      scanTitle: "Imbas untuk Sokong Wizzly",
      sendProof: "Hantar bukti & nota →",
    },
    bugReport: {
      badge: "Penjejak Pepijat Wizzly",
      heading: "Laporkan Pepijat atau Masalah",
      subtitle:
        "Menemui pepijat pada Notch, Dock, Widget, atau Spotlight? Hantar butirannya di sini supaya pembangun dapat menyemak dan membaikinya.",
      successTitle: "Laporan Pepijat Berjaya Dihantar!",
      successBody:
        "Terima kasih kerana membantu menjadikan Wizzly lebih stabil. Laporan anda telah masuk ke senarai pembangun.",
      summaryLabel: "Ringkasan Laporan",
      submitAnother: "Hantar Laporan Lain",
      titleLabel: "Ringkasan / Tajuk Pepijat",
      titlePlaceholder: "Cth: Dock tidak muncul semula selepas mod tidur di monitor kedua",
      areaLabel: "Ciri / Kawasan",
      appVerLabel: "Versi Wizzly",
      winVerLabel: "Versi Windows",
      severityLabel: "Tahap Keterukan",
      detailsLabel: "Butiran & Langkah Menghasilkan Semula",
      detailsPlaceholder:
        "1. Apa yang anda sedang lakukan?\n2. Apa yang berlaku?\n3. Apa yang sepatutnya berlaku?\n(Pilihan: maklumat resolusi monitor / skala DPI)",
      nameLabel: "Nama Anda (Pilihan)",
      namePlaceholder: "Tanpa Nama",
      contactLabel: "Kenalan Susulan (Pilihan)",
      privateHint: "Laporan adalah sulit dan hanya dilihat oleh pembangun.",
      submitting: "Menghantar...",
      submitBtn: "Hantar Laporan Pepijat",
      tipsTitle: "Tip Supaya Cepat Dibaiki",
      tip1: "Pastikan anda menggunakan versi terkini (v1.0.0 Direct .exe).",
      tip2: "Nyatakan jika anda menggunakan berbilang monitor atau skala DPI 125%/150%/200%.",
      tip3: "Jika menggunakan versi Microsoft Store dan Dock tidak auto-mula, cuba pemasang .exe terus.",
      helpTitle: "Perlukan Bantuan Pantas?",
      helpBody: "Semak halaman tutorial atau hubungi kami terus melalui saluran di bawah.",
      browseTutorials: "Lihat Tutorial",
    },
    survey: {
      badge: "Tinjauan Wizzly Pro (15 Saat)",
      heading: "Bantu Bentuk Wizzly Pro",
      subtitle:
        "Semua ciri v1.0.0 dan kemas kini standard kekal percuma selamanya. Hanya ciri lanjutan yang kompleks dirancang untuk Wizzly Pro — bermula dengan Dock & Notch Dwi-Monitor sekitar $3.99 sekali bayar (Seumur Hidup untuk 2 peranti).",
      flagshipLabel: "Ciri Utama Pro",
      flagshipValue: "Dock & Notch Dwi-Monitor",
      priceLabel: "Harga Dirancang",
      priceValue: "~$3.99 Seumur Hidup (2 Peranti)",
      coreLabel: "Ciri Teras & Standard",
      coreValue: "Percuma Selamanya",
      thanksTitle: "Terima kasih atas undian dan maklum balas anda!",
      thanksBody:
        "Jawapan anda membantu menentukan keutamaan ciri Pro dan harga yang paling adil.",
      resubmit: "Hantar Jawapan Lain",
      q1: "1. Berapa banyak monitor yang biasa anda gunakan pada Windows?",
      q2: "2. Sejauh mana anda memerlukan Dock & Notch Dwi-Monitor (dipaparkan serentak pada 2+ monitor)?",
      q3: "3. Untuk lesen Seumur Hidup sekali bayar (2 peranti) sekitar $3.99, bagaimana pendapat anda?",
      q4: "4. Antara 3 ciri Pro yang dirancang ini, yang manakah paling anda mahukan?",
      multiSelectHint: "Pilih semua yang berkenaan",
      notesLabel: "Idea Ciri / Maklum Balas Harga (Pilihan)",
      notesPlaceholder: "Kongsi sebarang idea ciri Pro atau cadangan harga...",
      contactLabel: "Maklumkan saya bila dilancarkan (Pilihan)",
      contactHint: "Hanya digunakan untuk memaklumkan anda apabila Wizzly Pro dilancarkan.",
      anonHint: "Tanpa nama & hanya dilihat oleh pembangun.",
      submitting: "Menghantar...",
      submitBtn: "Hantar Tinjauan",
    },
    about: {
      badge: "Tentang Wizzly",
      heading: "Pengalaman desktop asli yang pantas dan kemas untuk Windows.",
      storyTitle: "Kisah & Falsafah Produk",
      storyP1:
        "Wizzly dibangunkan secara bebas oleh Adrian untuk membawa ruang kerja desktop yang responsif dan moden ke Windows 10 dan Windows 11 — menggabungkan Dynamic Island Notch, Liquid Dock dengan Genie Effect, 4 Widget Desktop Direct2D Asli, dan Spotlight Alt+Space dalam satu aplikasi ringan.",
      storyP2:
        "Alatan harian tidak sepatutnya membebankan RAM atau menjejak pengguna. Semua ciri teras Wizzly v1.0.0 dan kemas kini standard kekal percuma selamanya; hanya ciri lanjutan yang kompleks dirancang berasingan untuk Wizzly Pro.",
      p1Title: "Prestasi Asli",
      p1Body:
        "Dibina dengan Rust, Tauri 2, Win32, Direct2D, dan Direct3D11 untuk penggunaan memori rendah dan paparan lancar 60Hz–144Hz+.",
      p2Title: "Privasi Tempatan",
      p2Body:
        "Tiada akaun dan tiada penjejakan. Papan keratan, memo, dan tetapan kekal di PC Windows anda.",
      p3Title: "Berteraskan Komuniti",
      p3Body:
        "Menyokong 11 bahasa bawaan serta terjemahan komuniti, penjejakan pepijat telus, dan perancangan ciri berasaskan maklum balas.",
      creditsTitle: "Penghargaan & Teknologi",
      lrclibSub: "Lirik terselaras untuk Notch Media & Karaoke Terapung dikuasakan oleh API awam LRCLIB.",
      stackSub: "Masa jalan desktop Windows teras dan saluran pemaparan GPU asli.",
      downloadCta: "Muat Turun Wizzly v{version}",
      supportCta: "Sokong Pembangunan",
      privacyCta: "Baca Dasar Privasi →",
    },
    privacyPage: {
      badge: "Dasar Privasi",
      heading: "Dasar Privasi Wizzly",
      updated: "Kemas kini terakhir: Disember 2026",
      sections: [
        {
          title: "1. Aplikasi Desktop Wizzly (Windows)",
          body: [
            "Wizzly dibina dengan prinsip utamakan tempatan (local-first). Aplikasi ini tidak memerlukan akaun, tiada iklan, dan tidak menghantar analitik atau telemetri ke mana-mana pelayan.",
            "Data tempatan seperti sejarah papan keratan, memo melekat, acara tempatan, dan tetapan disimpan terus dalam direktori %APPDATA% Windows anda.",
          ],
        },
        {
          title: "2. Permintaan Rangkaian Minimum",
          body: [
            "Apabila carian lirik atau Karaoke Terapung digunakan, Wizzly menghantar tajuk lagu dan nama artis ke API awam LRCLIB (lrclib.net) tanpa sebarang pengenalan peribadi.",
            "Jika penyegerakan kalendar iCal (.ics) diaktifkan, Wizzly hanya mengambil URL kalendar yang anda masukkan sendiri.",
          ],
        },
        {
          title: "3. Laman Web Wizzly (wizzly.web.id)",
          body: [
            "Laman web ini menggunakan localStorage pelayar semata-mata untuk mengingati tema, pilihan bahasa, status tinjauan, dan cache kiraan muat turun GitHub.",
          ],
        },
        {
          title: "4. Laporan Pepijat, Tinjauan & Sokongan",
          body: [
            "Maklumat yang anda hantar melalui /bug-report, /survey, atau borang penyokong disimpan di Supabase semata-mata untuk pembaikan pepijat, perancangan ciri, dan paparan penghargaan penyokong.",
          ],
        },
        {
          title: "5. Hubungi & Pemadaman Data",
          body: [
            "Untuk memohon pemadaman data laporan atau tinjauan, sila hubungi support@wizzly.web.id atau Telegram @ntpsbl.",
          ],
        },
      ],
    },
  },
  tr: {
    nav: {
      preview: "Önizleme",
      features: "Özellikler",
      changelog: "Değişiklikler",
      tutorials: "Wiki ve Rehberler",
      bugReport: "Hata Bildir",
      proSurvey: "Pro Anketi",
      support: "Destekle",
      supportLong: "Wizzly'yi Destekle",
      download: "İndir",
      backHome: "Ana Sayfaya Dön",
      about: "Hakkında",
      privacy: "Gizlilik Politikası",
      terms: "Kullanım Koşulları",
      languageMenuLabel: "Dil",
    },
    toast: {
      title: "v1.0.0'da Yeni: Wizzly Pro!",
      body: "7 gün ücretsiz dene — kredi kartı gerekmez ve süre bitince ücret alınmaz.",
      cta: "Pro'yu Keşfet",
      dismiss: "Kapat",
    },
    footer: {
      tagline:
        "Windows 10 ve 11 için hafif Dynamic Island Notch, Genie Efektli Liquid Dock, 4 Yerel Direct2D Araç Takımı ve Alt+Space Spotlight.",
      productCol: "Ürün",
      resourcesCol: "Kaynaklar",
      legalCol: "Bilgi ve Yasal",
      downloadExe: "İndir (.exe)",
      builtBy: "Windows 10 ve 11 için Adrian tarafından geliştirildi.",
    },
    hero: {
      headlinePrefix: "Windows masaüstü,",
      headlineAccent: "zahmetsiz ve akıcı bir deneyim.",
      subtitle:
        "Dynamic Island Notch, GPU VSync Genie Efektli Liquid Dock, 4 Yerel Direct2D Widget ve Alt+Space Spotlight — Rust ile geliştirilmiş, yerel öncelikli ve temel özellikleri ücretsiz.",
      downloadFree: "v{version} Ücretsiz İndir",
      livePreview: "Canlı Önizleme",
      storeNoteLabel: "Doğrudan .exe önerilir:",
      storeNoteBody:
        "Microsoft Store sürümü daha az kararlı olabilir ve Microsoft incelemesi nedeniyle güncellemeleri daha geç alabilir.",
      coreFreePill: "Yeni: Wizzly Pro 7 Gün Ücretsiz",
      proPlannedPill: "Kredi kartı gerekmez • Süre bitince ücret yok",
      supportCta: "Pro'yu Keşfet",
      reportBug: "Hata Bildir",
    },
    metrics: {
      installerLabel: "Web Yükleyici",
      engineLabel: "Yerel Motor",
      langValue: "11 Dil",
      langLabel: "Yerleşik + Topluluk",
      freeValue: "Ücretsiz Temel",
      freeLabel: "Mevcut Özellikler Daima Ücretsiz",
    },
    showcase: {
      eyebrow: "Temel Yetenekler",
      title: "Yerel hız. Sıfır görsel karmaşa.",
      subtitle:
        "Win32, Direct2D ve Direct3D11 ile yerel olarak işlenir — 60Hz'den 144Hz+'e kadar akıcıdır.",
      widgetsSub:
        "Manyetik Hizalamalı yerel Direct2D Derinlik Saati, Plak Çalar, .ics Takvim ve Yapışkan Not Widget'ları.",
      genieTitle: "VSync Genie Efekti",
      genieSub:
        "Direct3D11 + DirectComposition GPU hızlandırmasıyla doğrudan Dock simgelerine bükülerek küçülme ve geri açılma.",
      notchTitle: "Notch, Karaoke ve Dosya Rafı",
      notchSub:
        "Medya değiştirici, yüzen karaoke sözleri, namaz vakitleri, Mikrofon/Kamera gizliliği, dosya rafı ve pano.",
      dockTitle: "Liquid Dock, Çoklu Profil ve Spotlight",
      dockSub:
        "Çoklu tarayıcı profili ayrımı, Start (Win+X) ve Spaces (Win+D) kısayolları, akıcı otomatik gizleme ve Alt+Space Spotlight.",
    },
    specs: {
      title: "Özellikler ve Yol Haritası",
      privacyTitle: "Yerel Öncelikli Gizlilik",
      privacySub: "Hesap yok, telemetri yok, bulut takibi yok. Her şey bilgisayarınızda kalır.",
    },
    download: {
      recommendedBadge: "Önerilen • Doğrudan Web (.exe)",
      downloadsUnit: "indirme",
      subtitle:
        "Windows 10 ve 11 (64-bit) için hafif {size} yükleyici. En iyi kararlılık ve güvenilir Dock otomatik başlatma.",
      msStoreAlt: "MS Store (Alt)",
      storeNoteTitle: "Store Notu: ",
      storeNoteBody:
        "Microsoft Store sürümü daha az kararlı olabilir ve güncellemeleri daha yavaş alabilir. Yukarıdaki doğrudan .exe yükleyicisini kullanın.",
      copied: "Kopyalandı",
      copy: "Kopyala",
      quickFaq: "Hızlı SSS",
    },
    changelog: {
      eyebrowPrefix: "Sürüm Notları • v{version}",
      titlePrefix: "v{version} sürümündeki yenilikler.",
      added: "Eklendi",
      improved: "İyileştirildi",
      fixed: "Düzeltildi",
      withdrawnHint: "Geri çekildi — v{version} sürümüne güncelleyin",
    },
    sandbox: {
      collapseNotch: "Notch'u Küçült",
      expandNotch: "Notch'u Genişlet",
      pillBtn: "Küçült",
      popKaraoke: "Yüzen Karaoke Penceresini Aç",
      genieHint:
        "Doğrudan Dock simgesine kıvrılarak küçülme animasyonunu görmek için − düğmesine veya VS Code simgesine tıklayın.",
      addTodoPlaceholder: "Yapılacak öğe ekle...",
      hint: "Etkileşimli önizleme — canlı test etmek için Notch'a, Not listesine veya Dock simgelerine tıklayın.",
    },
    support: {
      badge: "Bağımsız Geliştiriciyi Destekle",
      freeBadge: "Ücretsiz Temel • Reklamsız",
      headingPrefix: "Wizzly'yi beğendiniz mi?",
      headingAccent: "Bir kahve ısmarlayın.",
      headingSuffix: "",
      body: "Mevcut v1.0.0 özellikleri ve standart güncellemeler sonsuza dek reklamsız ve ücretsiz kalacaktır. Gelişmiş özellikler 7 günlük ücretsiz deneme (kredi kartı yok, otomatik ücret yok) ile Wizzly Pro'da.",
      commitmentTitle: "Wizzly Geliştirme Taahhüdü",
      proPlannedBadge: "Wizzly Pro: 7 Gün Ücretsiz",
      commit1: "Mevcut özellikler ve standart güncellemeler ücretsiz",
      commit2: "7 gün ücretsiz Pro deneme (kart yok, otomatik ücret yok)",
      commit3: "Sıfır reklam ve %100 yerel gizlilik",
      commit4: "Düzenli Windows 10 & 11 güncellemeleri",
      proSurveyHint:
        "Wizzly Pro (7 Gün Ücretsiz · Kart Yok · Ücret Yok): Çoklu Monitör Dock & Notch, Top Menu Bar, Window Tiling & Workspaces.",
      proSurveyCta: "Wizzly Pro'yu Keşfet",
      chooseTier: "Destek miktarını seçin",
      anyAmount: "Her türlü destek değerlidir",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • Mobil Bankacılık",
      clickQr: "QR kodu büyütmek için tıklayın",
      treatVia: "Destekle",
      copyBinance: "Binance Pay ID Kopyala",
      copied: "Kopyalandı",
      copy: "Kopyala",
      internationalLabel: "Uluslararası Destek",
      paypalLabel: "PayPal ile Destekle",
      postDownloadTitle: "İndirmeniz başladı",
      postDownloadSub: "Wizzly v{version} sürümünü denediğiniz için teşekkürler!",
      coffeeTitle: "İndirme sürerken geliştiriciye bir kahve ısmarlamak ister misiniz?",
      coffeeSub: "Wizzly'nin aktif olarak güncellenmesi için bağımsız geliştirmeyi destekleyin.",
      starGithub: "GitHub'da Yıldızla",
      maybeLater: "Belki sonra →",
      scanTitle: "Wizzly'yi Desteklemek İçin Tara",
      sendProof: "Kanıt ve not gönder →",
    },
    bugReport: {
      badge: "Wizzly Hata Takibi",
      heading: "Hata veya Sorun Bildir",
      subtitle:
        "Notch, Dock, Widget'lar veya Spotlight'ta bir hata mı buldunuz? Detayları buradan gönderin — raporunuz doğrudan geliştirici paneline ulaşır.",
      successTitle: "Hata Raporu Başarıyla Gönderildi!",
      successBody:
        "Wizzly'yi daha kararlı hale getirmemize yardımcı olduğunuz için teşekkürler.",
      summaryLabel: "Rapor Özeti",
      submitAnother: "Başka Bir Hata Bildir",
      titleLabel: "Hata Özeti / Başlık",
      titlePlaceholder: "Örn: İkinci monitörde uyku sonrası Dock görünmüyor",
      areaLabel: "Özellik / Alan",
      appVerLabel: "Wizzly Sürümü",
      winVerLabel: "Windows Sürümü",
      severityLabel: "Önem Derecesi",
      detailsLabel: "Hata Detayları ve Tekrarlama Adımları",
      detailsPlaceholder:
        "1. Ne yapıyordunuz?\n2. Ne oldu?\n3. Ne olmasını bekliyordunuz?",
      nameLabel: "Adınız (İsteğe bağlı)",
      namePlaceholder: "Anonim",
      contactLabel: "İletişim (İsteğe bağlı)",
      privateHint: "Raporlar gizlidir ve yalnızca geliştirici tarafından görülür.",
      submitting: "Gönderiliyor...",
      submitBtn: "Hata Raporunu Gönder",
      tipsTitle: "Daha Hızlı Çözüm İçin İpuçları",
      tip1: "En son sürümü (v1.0.0 Direct .exe) kullandığınızdan emin olun.",
      tip2: "Çoklu monitör veya özel DPI ölçekleme (%125/%150/%200) kullanıyorsanız belirtin.",
      tip3: "Microsoft Store sürümünde otomatik başlatma sorunu varsa .exe yükleyicisini deneyin.",
      helpTitle: "Hızlı Yardıma mı İhtiyacınız Var?",
      helpBody: "Rehberler sayfasına göz atın veya aşağıdaki kanallardan ulaşın.",
      browseTutorials: "Rehberlere Göz At",
    },
    survey: {
      badge: "Wizzly Pro Anketi (15 Saniye)",
      heading: "Wizzly Pro'yu Şekillendirmeye Yardım Et",
      subtitle:
        "Tüm v1.0.0 özellikleri ve standart güncellemeler sonsuza dek ücretsiz kalacak. Yalnızca çoklu monitör Dock & Notch gibi gelişmiş özellikler ~$3.99 tek seferlik (2 cihaz için ömür boyu) Wizzly Pro için planlanıyor.",
      flagshipLabel: "Ana Pro Özelliği",
      flagshipValue: "Çift Monitör Dock & Notch",
      priceLabel: "Planlanan Fiyat",
      priceValue: "~$3.99 Ömür Boyu (2 Cihaz)",
      coreLabel: "Temel ve Standart Güncellemeler",
      coreValue: "Sonsuza Dek Ücretsiz",
      thanksTitle: "Oyunuz ve geri bildiriminiz için teşekkürler!",
      thanksBody: "Yanıtınız hangi Pro özelliklerine öncelik verileceğini belirlememize yardımcı olur.",
      resubmit: "Yeni Yanıt Gönder",
      q1: "1. Windows'ta genellikle kaç monitör kullanıyorsunuz?",
      q2: "2. Çift Monitör Dock & Notch özelliğine (2+ ekranda aynı anda) ne kadar ihtiyacınız var?",
      q3: "3. 2 cihaz için ~$3.99 tek seferlik Ömür Boyu lisans fiyatı size nasıl geliyor?",
      q4: "4. Planlanan bu 3 Pro özelliğinden en çok hangisini istersiniz?",
      multiSelectHint: "Uygun olanların tümünü seçin",
      notesLabel: "Özellik Fikirleri / Fiyat Geri Bildirimi (İsteğe bağlı)",
      notesPlaceholder: "Pro özellik fikirlerinizi veya fiyat düşüncelerinizi paylaşın...",
      contactLabel: "Çıktığında bana haber ver (İsteğe bağlı)",
      contactHint: "Yalnızca Wizzly Pro yayınlandığında bildirim göndermek için kullanılır.",
      anonHint: "Anonimdir ve yalnızca geliştirici tarafından görülür.",
      submitting: "Gönderiliyor...",
      submitBtn: "Anketi Gönder",
    },
    about: {
      badge: "Wizzly Hakkında",
      heading: "Windows için tasarlanmış hızlı ve yerel bir masaüstü deneyimi.",
      storyTitle: "Hikaye ve Ürün Felsefesi",
      storyP1:
        "Wizzly, Adrian tarafından Windows 10 ve 11'e modern ve akıcı bir masaüstü deneyimi kazandırmak için bağımsız olarak geliştirilmiştir — Dynamic Island Notch, Genie efektli Liquid Dock, 4 Yerel Direct2D Widget ve Alt+Space Spotlight'ı tek bir hafif uygulamada birleştirir.",
      storyP2:
        "Günlük masaüstü araçları RAM tüketmemeli veya veri toplamamalıdır. Mevcut tüm v1.0.0 özellikleri ve standart güncellemeler daima ücretsiz kalacaktır.",
      p1Title: "Yerel Performans",
      p1Body: "Düşük bellek kullanımı ve akıcı 60Hz–144Hz+ için Rust, Tauri 2, Win32, Direct2D ve Direct3D11 ile geliştirildi.",
      p2Title: "Yerel Gizlilik",
      p2Body: "Hesap ve takip yok. Pano geçmişi, notlar ve ayarlar tamamen Windows cihazınızda kalır.",
      p3Title: "Topluluk Odaklı",
      p3Body: "11 yerleşik dil, topluluk yerelleştirmeleri, şeffaf hata takibi ve kullanıcı geri bildirimleriyle gelişir.",
      creditsTitle: "Katkılar ve Teknoloji",
      lrclibSub: "Notch Medya ve Yüzen Karaoke için senkronize şarkı sözleri herkese açık LRCLIB API ile sağlanır.",
      stackSub: "Çekirdek Windows masaüstü çalışma zamanı ve yerel GPU işleme hattı.",
      downloadCta: "Wizzly v{version} İndir",
      supportCta: "Geliştirmeyi Destekle",
      privacyCta: "Gizlilik Politikasını Oku →",
    },
    privacyPage: {
      badge: "Gizlilik Politikası",
      heading: "Wizzly Gizlilik Politikası",
      updated: "Son güncelleme: Aralık 2026",
      sections: [
        {
          title: "1. Wizzly Masaüstü Uygulaması (Windows)",
          body: [
            "Wizzly yerel öncelikli (local-first) olarak tasarlanmıştır. Hesap gerektirmez, reklam içermez ve hiçbir sunucuya telemetri göndermez.",
            "Pano geçmişi, yapışkan notlar ve ayarlar yalnızca bilgisayarınızdaki %APPDATA% klasöründe saklanır.",
          ],
        },
        {
          title: "2. Minimum Ağ İstekleri",
          body: [
            "Şarkı sözü arama veya Karaoke kullanıldığında yalnızca şarkı adı ve sanatçı bilgisi herkese açık LRCLIB API'sine (lrclib.net) gönderilir.",
          ],
        },
        {
          title: "3. Wizzly Web Sitesi (wizzly.web.id)",
          body: [
            "Web sitesi yalnızca tema, dil tercihi ve anket bildirimi durumunu hatırlamak için tarayıcı localStorage kullanır.",
          ],
        },
        {
          title: "4. Hata Raporları, Anketler ve İletişim",
          body: [
            "/bug-report ve /survey üzerinden gönderilen bilgiler yalnızca hata düzeltme ve özellik planlama için Supabase üzerinde saklanır. Veri silme talepleri için: support@wizzly.web.id.",
          ],
        },
      ],
    },
  },
  "zh-cn": {
    nav: {
      preview: "交互预览",
      features: "核心功能",
      changelog: "更新日志",
      tutorials: "Wiki 与教程",
      bugReport: "问题反馈",
      proSurvey: "Pro 调研",
      support: "支持作者",
      supportLong: "支持 Wizzly",
      download: "下载",
      backHome: "返回首页",
      about: "关于",
      privacy: "隐私政策",
      terms: "服务条款",
      languageMenuLabel: "语言",
    },
    toast: {
      title: "v1.0.0 全新推出：Wizzly Pro！",
      body: "7 天免费试用全部 Pro 功能 —— 无需信用卡，到期绝不自动扣费。",
      cta: "了解 Pro",
      dismiss: "关闭",
    },
    footer: {
      tagline:
        "为 Windows 10 与 11 打造的轻量级 Dynamic Island 灵动岛、神奇效果 Liquid Dock、4 款原生 Direct2D 桌面小组件及 Alt+Space 聚焦搜索。",
      productCol: "产品",
      resourcesCol: "帮助与调研",
      legalCol: "关于与联系",
      downloadExe: "下载 (.exe)",
      builtBy: "由 Adrian 为 Windows 10 & 11 独立打造。",
    },
    hero: {
      headlinePrefix: "Windows 桌面，",
      headlineAccent: "更利落，更有生命力。",
      subtitle:
        "Dynamic Island 灵动岛、GPU 垂直同步神奇效果 Liquid Dock、4 款原生 Direct2D 小组件以及 Alt+Space 聚焦搜索 —— Rust 编写、本地优先，核心功能永久免费。",
      downloadFree: "免费下载 v{version}",
      livePreview: "在线体验",
      storeNoteLabel: "推荐直接下载 .exe：",
      storeNoteBody: "Microsoft Store 版本可能稳定性稍差，且因微软审核流程更新较慢。",
      coreFreePill: "全新：Wizzly Pro 7 天免费试用",
      proPlannedPill: "无需信用卡 • 到期零扣费",
      supportCta: "了解 Pro",
      reportBug: "问题反馈",
    },
    metrics: {
      installerLabel: "Web 安装包",
      engineLabel: "原生架构",
      langValue: "11 种语言",
      langLabel: "内置 + 社区语言包",
      freeValue: "核心免费",
      freeLabel: "现有功能永久免费",
    },
    showcase: {
      eyebrow: "核心能力",
      title: "原生极速，零视觉干扰。",
      subtitle: "基于 Win32、Direct2D 与 Direct3D11 原生渲染，在 60Hz 至 144Hz+ 屏幕上始终丝滑。",
      widgetsSub: "原生 Direct2D 景深时钟、黑胶唱片机、.ics 日历与磁吸便利贴待办小组件。",
      genieTitle: "VSync 神奇缩放效果",
      genieSub: "借助 Direct3D11 + DirectComposition GPU 加速，窗口平滑吸入并还原至 Dock 图标。",
      notchTitle: "灵动岛、歌词与文件暂存架",
      notchSub: "媒体切换、悬浮歌词、礼拜时间、麦克风/摄像头隐私指示、文件中转架与剪贴板历史。",
      dockTitle: "Liquid Dock、多配置文件与聚焦搜索",
      dockSub: "浏览器多配置隔离、开始菜单 (Win+X) 与虚拟桌面 (Win+D) 快捷操作、平滑自动隐藏及 Alt+Space 搜索。",
    },
    specs: {
      title: "系统规格与路线图",
      privacyTitle: "100% 本地隐私",
      privacySub: "无需账号、无遥测统计、无云端追踪，所有数据均保留在您的电脑本地。",
    },
    download: {
      recommendedBadge: "推荐 • 直接 Web 安装包 (.exe)",
      downloadsUnit: "次下载",
      subtitle: "面向 Windows 10 & 11 (64位) 的轻量 {size} 安装包，稳定性最佳且开机自启 Dock 更可靠。",
      msStoreAlt: "MS Store (备选)",
      storeNoteTitle: "商店版说明：",
      storeNoteBody: "Microsoft Store 版本更新较慢且开机自启可能不够稳定，建议使用上方的直接 .exe 安装包。",
      copied: "已复制",
      copy: "复制",
      quickFaq: "常见问题 (FAQ)",
    },
    changelog: {
      eyebrowPrefix: "更新日志 • v{version}",
      titlePrefix: "v{version} 新变化。",
      added: "新增",
      improved: "优化",
      fixed: "修复",
      withdrawnHint: "已撤回 — 请更新至 v{version}",
    },
    sandbox: {
      collapseNotch: "收起灵动岛",
      expandNotch: "展开灵动岛",
      pillBtn: "收起",
      popKaraoke: "弹出悬浮歌词窗口",
      genieHint: "点击 − 按钮或 Dock 上的 VS Code 图标，体验窗口吸入 Dock 槽位的神奇效果。",
      addTodoPlaceholder: "添加待办事项...",
      hint: "交互式预览 —— 点击灵动岛、便利贴待办或 Dock 图标即可实时体验。",
    },
    support: {
      badge: "支持独立开发",
      freeBadge: "核心免费 • 无广告",
      headingPrefix: "喜欢 Wizzly？",
      headingAccent: "请作者喝杯咖啡",
      headingSuffix: "助力下次更新。",
      body: "Wizzly v1.0.0 的所有核心功能及未来常规更新永久免费，无广告、无遥测。高阶功能现已在 Wizzly Pro 上线，支持 7 天免费试用（无需信用卡，到期不自动扣费）。",
      commitmentTitle: "Wizzly 开发承诺",
      proPlannedBadge: "Wizzly Pro：7 天免费试用",
      commit1: "现有功能与常规更新永久免费",
      commit2: "7 天 Pro 免费试用（无需信用卡、到期零扣费）",
      commit3: "零广告 & 100% 本地隐私",
      commit4: "持续维护 Windows 10 & 11",
      proSurveyHint: "Wizzly Pro（7 天免费试用 · 无需信用卡 · 到期不扣费）：多屏 Dock 与灵动岛、顶部菜单栏、窗口平铺与工作区。",
      proSurveyCta: "了解 Wizzly Pro",
      chooseTier: "选择支持档位",
      anyAmount: "任意金额皆表谢意",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • 手机银行",
      clickQr: "点击放大二维码",
      treatVia: "支持",
      copyBinance: "复制 Binance Pay ID",
      copied: "已复制",
      copy: "复制",
      internationalLabel: "国际支持渠道",
      paypalLabel: "通过 PayPal 支持",
      postDownloadTitle: "下载已开始",
      postDownloadSub: "感谢体验 Wizzly v{version}！",
      coffeeTitle: "下载的同时，请开发者喝杯咖啡？",
      coffeeSub: "支持独立开发，让 Wizzly 持续进化与更新。",
      starGithub: "GitHub 点亮 Star",
      maybeLater: "下次再说 →",
      scanTitle: "扫码支持 Wizzly",
      sendProof: "发送凭证与留言 →",
    },
    bugReport: {
      badge: "Wizzly 问题追踪",
      heading: "提交 Bug 或问题反馈",
      subtitle: "在灵动岛、Dock、小组件或聚焦搜索中遇到问题？请在此提交详情，反馈将直达开发者后台。",
      successTitle: "问题反馈已成功提交！",
      successBody: "感谢帮助我们让 Wizzly 更加稳定，您的反馈已进入开发者待办队列。",
      summaryLabel: "反馈摘要",
      submitAnother: "继续提交反馈",
      titleLabel: "问题摘要 / 标题",
      titlePlaceholder: "例如：休眠唤醒后副屏上的 Dock 未自动重新显示",
      areaLabel: "功能模块",
      appVerLabel: "Wizzly 版本",
      winVerLabel: "Windows 版本",
      severityLabel: "严重程度",
      detailsLabel: "详细描述与复现步骤",
      detailsPlaceholder: "1. 您当时在做什么？\n2. 发生了什么问题？\n3. 预期行为是什么？",
      nameLabel: "您的称呼（可选）",
      namePlaceholder: "匿名",
      contactLabel: "联系方式（可选）",
      privateHint: "反馈内容仅开发者可见，不会公开。",
      submitting: "正在提交...",
      submitBtn: "提交反馈",
      tipsTitle: "加速修复的小提示",
      tip1: "请确认是否已升级到最新版本 (v1.0.0 直接 .exe)。",
      tip2: "若使用多显示器或 125%/150%/200% 缩放，请一并说明。",
      tip3: "如商店版自启异常，建议尝试官方 .exe 安装包。",
      helpTitle: "需要快速帮助？",
      helpBody: "可前往教程页查看设置说明，或通过以下方式联系我们。",
      browseTutorials: "查看教程",
    },
    survey: {
      badge: "Wizzly Pro 调研（15 秒）",
      heading: "共同打造 Wizzly Pro",
      subtitle:
        "所有 v1.0.0 功能与常规更新永久免费。仅高阶复杂功能计划加入 Wizzly Pro —— 拟以约 $3.99 一次性买断（支持 2 台设备）率先推出双屏 Dock 与灵动岛。",
      flagshipLabel: "核心 Pro 功能",
      flagshipValue: "双屏 Dock 与灵动岛",
      priceLabel: "计划定价",
      priceValue: "约 $3.99 买断（2 台设备）",
      coreLabel: "现有核心与常规更新",
      coreValue: "永久免费",
      thanksTitle: "感谢您的投票与宝贵建议！",
      thanksBody: "您的反馈将直接帮助我们确定 Pro 功能的开发优先级与合理定价。",
      resubmit: "重新填写问卷",
      q1: "1. 您在 Windows 上通常使用几个显示器？",
      q2: "2. 您对双屏 Dock 与灵动岛（在 2+ 屏幕上同时显示）的需求程度如何？",
      q3: "3. 对于约 $3.99 买断制（支持 2 台设备），您的看法是？",
      q4: "4. 在以下 3 个规划中的 Pro 功能中，您最想要哪几项？",
      multiSelectHint: "可多选",
      notesLabel: "功能建议 / 定价反馈（可选）",
      notesPlaceholder: "欢迎分享您对 Pro 功能或定价的想法...",
      contactLabel: "上线时通知我（可选）",
      contactHint: "仅在 Wizzly Pro 正式发布时通知您。",
      anonHint: "匿名提交，仅开发者可见。",
      submitting: "正在提交...",
      submitBtn: "提交问卷",
    },
    about: {
      badge: "关于 Wizzly",
      heading: "为 Windows 打造的轻量原生桌面体验。",
      storyTitle: "故事与产品理念",
      storyP1:
        "Wizzly 由 Adrian 独立开发，旨在为 Windows 10 和 Windows 11 带来流畅现代的桌面工作区 —— 将灵动岛 Notch、带神奇效果的 Liquid Dock、4 款原生 Direct2D 小组件及 Alt+Space 搜索整合于一身。",
      storyP2:
        "日常桌面工具不应占用大量内存或收集隐私。v1.0.0 核心功能与常规更新永久免费，仅高阶复杂功能计划通过 Wizzly Pro 独立提供。",
      p1Title: "原生高性能",
      p1Body: "采用 Rust、Tauri 2、Win32、Direct2D 与 Direct3D11 构建，低内存占用且流畅支持 60Hz–144Hz+。",
      p2Title: "本地优先隐私",
      p2Body: "无需登录、零追踪，剪贴板历史、便利贴与配置完全保存在本地 Windows 电脑中。",
      p3Title: "社区驱动",
      p3Body: "内置 11 种语言并支持社区语言包、透明的问题追踪与用户导向的功能规划。",
      creditsTitle: "致谢与技术栈",
      lrclibSub: "灵动岛媒体与悬浮歌词的同步歌词由公共 LRCLIB API 提供支持。",
      stackSub: "Windows 核心桌面运行时与原生 GPU 渲染管线。",
      downloadCta: "下载 Wizzly v{version}",
      supportCta: "支持开发",
      privacyCta: "阅读隐私政策 →",
    },
    privacyPage: {
      badge: "隐私政策",
      heading: "Wizzly 隐私政策",
      updated: "最后更新：2026 年 12 月",
      sections: [
        {
          title: "1. Wizzly 桌面应用 (Windows)",
          body: [
            "Wizzly 采用本地优先架构，无需注册账号、无广告，也不会向任何服务器发送遥测或使用统计数据。",
            "剪贴板历史、便利贴和设置仅保存在您本地 Windows 设备的 %APPDATA% 目录中。",
          ],
        },
        {
          title: "2. 极简网络请求",
          body: [
            "使用歌词或悬浮歌词功能时，应用仅向公共 LRCLIB API (lrclib.net) 查询曲名与歌手信息，不发送个人身份数据。",
          ],
        },
        {
          title: "3. Wizzly 官网 (wizzly.web.id)",
          body: [
            "本网站仅使用浏览器 localStorage 保存主题、语言偏好、调研提示状态及 GitHub 下载计数缓存。",
          ],
        },
        {
          title: "4. 问题反馈、调研与联系",
          body: [
            "您在 /bug-report 与 /survey 提交的数据仅用于修复问题与功能规划，不会出售或共享。如需删除数据请联系 support@wizzly.web.id。",
          ],
        },
      ],
    },
  },
  "zh-hant": {
    nav: {
      preview: "互動預覽",
      features: "核心功能",
      changelog: "更新日誌",
      tutorials: "Wiki 與教學",
      bugReport: "問題回報",
      proSurvey: "Pro 問卷",
      support: "贊助支持",
      supportLong: "支持 Wizzly",
      download: "下載",
      backHome: "返回首頁",
      about: "關於",
      privacy: "隱私權政策",
      terms: "服務條款",
      languageMenuLabel: "語言",
    },
    toast: {
      title: "v1.0.0 全新推出：Wizzly Pro！",
      body: "7 天免費試用全部 Pro 功能 —— 無須信用卡，到期絕不自動扣款。",
      cta: "探索 Pro",
      dismiss: "關閉",
    },
    footer: {
      tagline:
        "專為 Windows 10 與 11 打造的輕量級 Dynamic Island 動態島、神奇效果 Liquid Dock、4 款原生 Direct2D 小工具及 Alt+Space 搜尋。",
      productCol: "產品",
      resourcesCol: "幫助與問卷",
      legalCol: "關於與聯絡",
      downloadExe: "下載 (.exe)",
      builtBy: "由 Adrian 為 Windows 10 & 11 獨立開發。",
    },
    hero: {
      headlinePrefix: "Windows 桌面，",
      headlineAccent: "更俐落，更有生命力。",
      subtitle:
        "Dynamic Island 動態島、GPU 垂直同步神奇效果 Liquid Dock、4 款原生 Direct2D 小工具及 Alt+Space 搜尋 —— 以 Rust 打造、本地優先，核心功能永久免費。",
      downloadFree: "免費下載 v{version}",
      livePreview: "線上預覽",
      storeNoteLabel: "建議直接下載 .exe：",
      storeNoteBody: "Microsoft Store 版本穩定性可能略遜，且因微軟審核流程更新較慢。",
      coreFreePill: "全新：Wizzly Pro 7 天免費試用",
      proPlannedPill: "無須信用卡 • 到期零扣款",
      supportCta: "探索 Pro",
      reportBug: "問題回報",
    },
    metrics: {
      installerLabel: "Web 安裝檔",
      engineLabel: "原生架構",
      langValue: "11 種語言",
      langLabel: "內建 + 社群語言包",
      freeValue: "核心免費",
      freeLabel: "現有功能永久免費",
    },
    showcase: {
      eyebrow: "核心能力",
      title: "原生極速，零視覺干擾。",
      subtitle: "以 Win32、Direct2D 與 Direct3D11 原生渲染，在 60Hz 至 144Hz+ 螢幕上始終流暢。",
      widgetsSub: "原生 Direct2D 景深時鐘、黑膠唱盤、.ics 行事曆與磁吸便利貼待辦小工具。",
      genieTitle: "VSync 神奇縮放效果",
      genieSub: "透過 Direct3D11 + DirectComposition GPU 加速，視窗平滑吸入並還原至 Dock 圖示。",
      notchTitle: "動態島、歌詞與檔案暫存架",
      notchSub: "媒體切換、懸浮歌詞、禮拜時間、麥克風/鏡頭隱私指示、檔案暫存架與剪貼簿歷史。",
      dockTitle: "Liquid Dock、多設定檔與 Spotlight",
      dockSub: "瀏覽器多設定檔隔離、開始選單 (Win+X) 與虛擬桌面 (Win+D) 快捷操作、平滑自動隱藏與 Alt+Space 搜尋。",
    },
    specs: {
      title: "系統規格與路線圖",
      privacyTitle: "100% 本地隱私",
      privacySub: "無須帳號、無遙測統計、無雲端追蹤，所有資料皆保留於本機電腦。",
    },
    download: {
      recommendedBadge: "推薦 • 直接 Web 安裝檔 (.exe)",
      downloadsUnit: "次下載",
      subtitle: "適用於 Windows 10 & 11 (64位元) 的輕量 {size} 安裝檔，穩定性最佳且開機自啟更可靠。",
      msStoreAlt: "MS Store (備選)",
      storeNoteTitle: "商店版說明：",
      storeNoteBody: "Microsoft Store 版本更新較慢且開機自啟較不穩定，建議使用上方直接 .exe 安裝檔。",
      copied: "已複製",
      copy: "複製",
      quickFaq: "常見問題 (FAQ)",
    },
    changelog: {
      eyebrowPrefix: "版本日誌 • v{version}",
      titlePrefix: "v{version} 新功能。",
      added: "新增",
      improved: "優化",
      fixed: "修復",
      withdrawnHint: "已撤回 — 請更新至 v{version}",
    },
    sandbox: {
      collapseNotch: "收合動態島",
      expandNotch: "展開動態島",
      pillBtn: "收合",
      popKaraoke: "開啟懸浮歌詞視窗",
      genieHint: "點擊 − 按鈕或 Dock 上的 VS Code 圖示，體驗視窗吸入 Dock 的神奇動畫。",
      addTodoPlaceholder: "新增待辦事項...",
      hint: "互動預覽 —— 點擊動態島、便利貼或 Dock 圖示即可即時體驗。",
    },
    support: {
      badge: "支持獨立開發",
      freeBadge: "核心免費 • 無廣告",
      headingPrefix: "喜歡 Wizzly？",
      headingAccent: "請開發者喝杯咖啡",
      headingSuffix: "助力下次更新。",
      body: "Wizzly v1.0.0 核心功能與未來常規更新永久免費，無廣告、無遙測。進階功能現已於 Wizzly Pro 推出，提供 7 天免費試用（無須信用卡，到期不自動扣款）。",
      commitmentTitle: "Wizzly 開發承諾",
      proPlannedBadge: "Wizzly Pro：7 天免費試用",
      commit1: "現有功能與常規更新永久免費",
      commit2: "7 天 Pro 免費試用（無須信用卡、到期零扣款）",
      commit3: "零廣告 & 100% 本地隱私",
      commit4: "持續支援 Windows 10 & 11",
      proSurveyHint: "Wizzly Pro（7 天免費試用 · 無須信用卡 · 到期不扣款）：多螢幕 Dock 與動態島、頂部選單列、視窗平鋪與工作區。",
      proSurveyCta: "探索 Wizzly Pro",
      chooseTier: "選擇贊助方案",
      anyAmount: "任何金額皆由衷感謝",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • 行動銀行",
      clickQr: "點擊放大 QR Code",
      treatVia: "贊助",
      copyBinance: "複製 Binance Pay ID",
      copied: "已複製",
      copy: "複製",
      internationalLabel: "國際贊助管道",
      paypalLabel: "透過 PayPal 贊助",
      postDownloadTitle: "下載已開始",
      postDownloadSub: "感謝試用 Wizzly v{version}！",
      coffeeTitle: "下載的同時，請開發者喝杯咖啡？",
      coffeeSub: "支持獨立開發，讓 Wizzly 持續更新並保持活力。",
      starGithub: "GitHub 給予 Star",
      maybeLater: "下次再說 →",
      scanTitle: "掃描支持 Wizzly",
      sendProof: "傳送證明與留言 →",
    },
    bugReport: {
      badge: "Wizzly 問題追蹤",
      heading: "回報 Bug 或問題",
      subtitle: "在動態島、Dock、小工具或 Spotlight 遇到問題？請在此提交詳情，回報將直接送達開發者後台。",
      successTitle: "問題回報已成功送出！",
      successBody: "感謝協助讓 Wizzly 更加穩定，您的回報已加入開發者待辦清單。",
      summaryLabel: "回報摘要",
      submitAnother: "送出另一筆回報",
      titleLabel: "問題摘要 / 標題",
      titlePlaceholder: "例如：休眠喚醒後副螢幕的 Dock 未自動顯示",
      areaLabel: "功能區域",
      appVerLabel: "Wizzly 版本",
      winVerLabel: "Windows 版本",
      severityLabel: "嚴重程度",
      detailsLabel: "詳細說明與重現步驟",
      detailsPlaceholder: "1. 您當時在做什麼？\n2. 發生了什麼問題？\n3. 預期結果為何？",
      nameLabel: "您的稱呼（選填）",
      namePlaceholder: "匿名",
      contactLabel: "聯絡方式（選填）",
      privateHint: "回報內容為私人資訊，僅開發者可見。",
      submitting: "送出中...",
      submitBtn: "送出問題回報",
      tipsTitle: "加速修復的建議",
      tip1: "請確認是否已更新至最新版本 (v1.0.0 直接 .exe)。",
      tip2: "若使用多螢幕或 125%/150%/200% 縮放，請一併註明。",
      tip3: "若商店版自動啟動異常，建議改用直接 .exe 安裝檔。",
      helpTitle: "需要快速協助？",
      helpBody: "可前往教學頁面查看設定指南，或透過以下管道聯絡我們。",
      browseTutorials: "瀏覽教學",
    },
    survey: {
      badge: "Wizzly Pro 問卷（15 秒）",
      heading: "一起塑造 Wizzly Pro",
      subtitle:
        "所有 v1.0.0 功能與常規更新將永久免費。僅進階複雜功能計畫納入 Wizzly Pro —— 預計以約 $3.99 一次買斷（2 台裝置終身授權）率先推出雙螢幕 Dock 與動態島。",
      flagshipLabel: "主力 Pro 功能",
      flagshipValue: "雙螢幕 Dock 與動態島",
      priceLabel: "預計定價",
      priceValue: "約 $3.99 買斷（2 台裝置）",
      coreLabel: "現有核心與常規更新",
      coreValue: "永久免費",
      thanksTitle: "感謝您的投票與寶貴意見！",
      thanksBody: "您的回饋將幫助我們決定 Pro 功能的開發順序與合理價格。",
      resubmit: "再次填寫問卷",
      q1: "1. 您在 Windows 上通常使用幾個螢幕？",
      q2: "2. 您對雙螢幕 Dock 與動態島（在 2+ 螢幕同時顯示）有多需要？",
      q3: "3. 約 $3.99 買斷授權（支援 2 台裝置）的定價您覺得如何？",
      q4: "4. 在以下 3 項規劃中的 Pro 功能裡，您最想要哪幾項？",
      multiSelectHint: "可複選",
      notesLabel: "功能建議 / 定價意見（選填）",
      notesPlaceholder: "歡迎分享您的 Pro 功能想法或價格建議...",
      contactLabel: "推出時通知我（選填）",
      contactHint: "僅於 Wizzly Pro 正式推出時通知您。",
      anonHint: "匿名提交，僅開發者可見。",
      submitting: "送出中...",
      submitBtn: "送出問卷",
    },
    about: {
      badge: "關於 Wizzly",
      heading: "為 Windows 打造的快速原生桌面體驗。",
      storyTitle: "故事與產品理念",
      storyP1:
        "Wizzly 由 Adrian 獨立開發，致力於為 Windows 10 與 11 帶來流暢現代的桌面空間 —— 結合動態島 Notch、支援神奇效果的 Liquid Dock、4 款原生 Direct2D 小工具與 Alt+Space 搜尋。",
      storyP2:
        "日常工具不該佔用過多記憶體或追蹤隱私。v1.0.0 核心功能與常規更新永久免費，僅進階複雜功能計畫於 Wizzly Pro 獨立推出。",
      p1Title: "原生高效能",
      p1Body: "採用 Rust、Tauri 2、Win32、Direct2D 與 Direct3D11 打造，低記憶體佔用且流暢支援 60Hz–144Hz+。",
      p2Title: "本地優先隱私",
      p2Body: "免登入、零追蹤，剪貼簿歷史、便利貼與設定皆保留於您的 Windows 本機。",
      p3Title: "社群驅動",
      p3Body: "內建 11 種語言並支援社群語系檔、透明問題追蹤與使用者導向開發。",
      creditsTitle: "致謝與技術棧",
      lrclibSub: "動態島媒體與懸浮歌詞的同步歌詞由公開 LRCLIB API 提供支援。",
      stackSub: "Windows 核心桌面執行環境與原生 GPU 渲染管線。",
      downloadCta: "下載 Wizzly v{version}",
      supportCta: "支持開發",
      privacyCta: "閱讀隱私權政策 →",
    },
    privacyPage: {
      badge: "隱私權政策",
      heading: "Wizzly 隱私權政策",
      updated: "最後更新：2026 年 12 月",
      sections: [
        {
          title: "1. Wizzly 桌面應用程式 (Windows)",
          body: [
            "Wizzly 採用本地優先架構，無須帳號、不含廣告，亦不向任何伺服器傳送遙測數據。",
            "剪貼簿歷史、便利貼與設定僅儲存在您本機的 %APPDATA% 目錄中。",
          ],
        },
        {
          title: "2. 最少化的網路請求",
          body: [
            "使用歌詞搜尋或懸浮歌詞時，僅向公開 LRCLIB API (lrclib.net) 查詢曲目與歌手名稱，不傳送個人識別資訊。",
          ],
        },
        {
          title: "3. Wizzly 官方網站 (wizzly.web.id)",
          body: [
            "本網站僅使用瀏覽器 localStorage 記憶主題、語言偏好、問卷通知狀態與 GitHub 下載數暫存。",
          ],
        },
        {
          title: "4. 問題回報、問卷與聯絡",
          body: [
            "您透過 /bug-report 與 /survey 送出的資料僅供除錯與功能規劃使用。如需刪除資料請聯絡 support@wizzly.web.id。",
          ],
        },
      ],
    },
  },
  es: {
    nav: {
      preview: "Vista previa",
      features: "Funciones",
      changelog: "Cambios",
      tutorials: "Wiki y Guías",
      bugReport: "Reportar Bug",
      proSurvey: "Encuesta Pro",
      support: "Apoyar",
      supportLong: "Apoyar a Wizzly",
      download: "Descargar",
      backHome: "Volver al inicio",
      about: "Acerca de",
      privacy: "Privacidad",
      terms: "Términos y Condiciones",
      languageMenuLabel: "Idioma",
    },
    toast: {
      title: "Nuevo en v1.0.0: Wizzly Pro",
      body: "Prueba Pro gratis 7 días — sin tarjeta de crédito y sin cobro al terminar.",
      cta: "Ver Pro",
      dismiss: "Cerrar",
    },
    footer: {
      tagline:
        "Dynamic Island Notch, Liquid Dock con efecto Genie, 4 widgets nativos Direct2D y Spotlight Alt+Espacio ligeros para Windows 10 y 11.",
      productCol: "Producto",
      resourcesCol: "Recursos",
      legalCol: "Info y Legal",
      downloadExe: "Descargar (.exe)",
      builtBy: "Creado por Adrian para Windows 10 y 11.",
    },
    hero: {
      headlinePrefix: "Escritorio Windows,",
      headlineAccent: "diseñado para fluir sin esfuerzo.",
      subtitle:
        "Dynamic Island Notch, Liquid Dock con efecto Genie por GPU, 4 widgets nativos Direct2D y Spotlight Alt+Espacio — creado en Rust, local-first y funciones base gratis.",
      downloadFree: "Descargar v{version} Gratis",
      livePreview: "Vista previa",
      storeNoteLabel: "Se recomienda el .exe directo:",
      storeNoteBody:
        "la versión de Microsoft Store puede ser menos estable y recibir actualizaciones más lento por la revisión de Microsoft.",
      coreFreePill: "Nuevo: Wizzly Pro 7 Días Gratis",
      proPlannedPill: "Sin tarjeta de crédito • Sin cobro al terminar",
      supportCta: "Ver Pro",
      reportBug: "Reportar Bug",
    },
    metrics: {
      installerLabel: "Instalador Web",
      engineLabel: "Motor Nativo",
      langValue: "11 Idiomas",
      langLabel: "Integrados + Comunidad",
      freeValue: "Base Gratis",
      freeLabel: "Funciones actuales gratis",
    },
    showcase: {
      eyebrow: "Capacidades Principales",
      title: "Velocidad nativa. Cero desorden visual.",
      subtitle:
        "Renderizado nativo con Win32, Direct2D y Direct3D11 para mantener fluidez de 60Hz a 144Hz+.",
      widgetsSub:
        "Reloj con profundidad, Tocadiscos de vinilo, Calendario .ics y Notas adhesivas Direct2D con ajuste magnético.",
      genieTitle: "Efecto Genie VSync",
      genieSub:
        "Minimización y restauración curva acelerada por GPU directo a los iconos del Dock vía Direct3D11.",
      notchTitle: "Notch, Karaoke y Estante",
      notchSub:
        "Control multimedia, letras karaoke flotantes, horarios de oración, privacidad Mic/Cam, estante y portapapeles.",
      dockTitle: "Liquid Dock, Perfiles y Spotlight",
      dockSub:
        "Separación por perfil de navegador, accesos rápidos Inicio (Win+X) y Espacios (Win+D), ocultado suave y Spotlight.",
    },
    specs: {
      title: "Especificaciones y Hoja de Ruta",
      privacyTitle: "Privacidad Local-First",
      privacySub: "Sin cuentas, sin telemetría, sin rastreo en la nube. Todo permanece en tu PC.",
    },
    download: {
      recommendedBadge: "Recomendado • Web Directo (.exe)",
      downloadsUnit: "descargas",
      subtitle:
        "Instalador ligero de {size} para Windows 10 y 11 (64 bits). Máxima estabilidad y autoarranque fiable del Dock.",
      msStoreAlt: "MS Store (Alt)",
      storeNoteTitle: "Nota Store: ",
      storeNoteBody:
        "La compilación de Microsoft Store puede ser menos estable y actualizarse más lento. Usa el instalador .exe directo arriba.",
      copied: "Copiado",
      copy: "Copiar",
      quickFaq: "Preguntas Frecuentes",
    },
    changelog: {
      eyebrowPrefix: "Registro de cambios • v{version}",
      titlePrefix: "Novedades en v{version}.",
      added: "Añadido",
      improved: "Mejorado",
      fixed: "Corregido",
      withdrawnHint: "Retirada — actualiza a v{version}",
    },
    sandbox: {
      collapseNotch: "Contraer Notch",
      expandNotch: "Expandir Notch",
      pillBtn: "Píldora",
      popKaraoke: "Abrir ventana de Karaoke",
      genieHint:
        "Haz clic en − o en el icono de VS Code en el Dock para ver la animación Genie hacia el icono.",
      addTodoPlaceholder: "Añadir tarea...",
      hint: "Entorno interactivo — haz clic en el Notch, lista de notas o iconos del Dock para probarlo en vivo.",
    },
    support: {
      badge: "Apoya al Desarrollador",
      freeBadge: "Base Gratis • Sin Anuncios",
      headingPrefix: "¿Disfrutas Wizzly?",
      headingAccent: "Invita un café",
      headingSuffix: "para la próxima versión.",
      body: "Todas las funciones base de Wizzly v1.0.0 y las actualizaciones estándar seguirán siendo gratis para siempre, sin anuncios ni telemetría. Wizzly Pro ofrece prueba gratis de 7 días sin tarjeta y sin cobro automático al finalizar.",
      commitmentTitle: "Compromiso de Desarrollo",
      proPlannedBadge: "Wizzly Pro: 7 Días Gratis",
      commit1: "Funciones actuales y mejoras estándar gratis",
      commit2: "Prueba Pro 7 días (sin tarjeta, sin cobro automático)",
      commit3: "Cero anuncios y 100% privacidad local",
      commit4: "Actualizaciones continuas Windows 10 y 11",
      proSurveyHint:
        "Wizzly Pro (7 Días Gratis · Sin Tarjeta · Sin Cobro): Dock y Notch multi-monitor, Top Menu Bar, Window Tiling y Workspaces.",
      proSurveyCta: "Explorar Wizzly Pro",
      chooseTier: "Elige un tamaño de apoyo",
      anyAmount: "Cualquier aporte se agradece",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • Banca móvil",
      clickQr: "Haz clic para ampliar el QR",
      treatVia: "Apoyar",
      copyBinance: "Copiar ID de Binance Pay",
      copied: "Copiado",
      copy: "Copiar",
      internationalLabel: "Apoyo Internacional",
      paypalLabel: "Apoyar vía PayPal",
      postDownloadTitle: "Tu descarga ha comenzado",
      postDownloadSub: "¡Gracias por probar Wizzly v{version}!",
      coffeeTitle: "Mientras descarga, ¿invitas un café al dev?",
      coffeeSub: "Apoya el desarrollo independiente para mantener Wizzly actualizado.",
      starGithub: "Estrella en GitHub",
      maybeLater: "Quizás luego →",
      scanTitle: "Escanea para apoyar a Wizzly",
      sendProof: "Enviar comprobante y nota →",
    },
    bugReport: {
      badge: "Rastreador de Errores",
      heading: "Reportar un Error o Problema",
      subtitle:
        "¿Encontraste un fallo en el Notch, Dock, Widgets o Spotlight? Envía los detalles aquí directamente al panel del desarrollador.",
      successTitle: "¡Reporte enviado con éxito!",
      successBody: "Gracias por ayudar a mejorar Wizzly. Tu reporte ya está en la cola de revisión.",
      summaryLabel: "Resumen del Reporte",
      submitAnother: "Enviar otro reporte",
      titleLabel: "Resumen / Título del error",
      titlePlaceholder: "Ej: El Dock no reaparece tras suspender en el segundo monitor",
      areaLabel: "Función / Área",
      appVerLabel: "Versión de Wizzly",
      winVerLabel: "Versión de Windows",
      severityLabel: "Gravedad",
      detailsLabel: "Detalles y pasos para reproducir",
      detailsPlaceholder: "1. ¿Qué estabas haciendo?\n2. ¿Qué ocurrió?\n3. ¿Qué esperabas que pasara?",
      nameLabel: "Tu nombre (Opcional)",
      namePlaceholder: "Anónimo",
      contactLabel: "Contacto de seguimiento (Opcional)",
      privateHint: "Los reportes son privados y solo los ve el desarrollador.",
      submitting: "Enviando...",
      submitBtn: "Enviar Reporte",
      tipsTitle: "Consejos para solucionarlo más rápido",
      tip1: "Comprueba si usas la última versión (v1.0.0 .exe directo).",
      tip2: "Indica si usas varios monitores o escala DPI (125%/150%/200%).",
      tip3: "Si en Microsoft Store falla el autoarranque, prueba el instalador .exe directo.",
      helpTitle: "¿Necesitas ayuda rápida?",
      helpBody: "Revisa la página de tutoriales o contáctanos por los canales abajo.",
      browseTutorials: "Ver Tutoriales",
    },
    survey: {
      badge: "Encuesta Wizzly Pro (15 seg)",
      heading: "Ayuda a dar forma a Wizzly Pro",
      subtitle:
        "Todas las funciones de v1.0.0 y actualizaciones estándar serán gratis para siempre. Solo funciones avanzadas complejas se planean para Wizzly Pro, empezando con Dock y Notch en doble monitor por ~$3.99 pago único (2 dispositivos).",
      flagshipLabel: "Función Pro Principal",
      flagshipValue: "Dock y Notch Doble Monitor",
      priceLabel: "Precio Planeado",
      priceValue: "~$3.99 de por vida (2 equipos)",
      coreLabel: "Base y Mejoras Estándar",
      coreValue: "Gratis para siempre",
      thanksTitle: "¡Gracias por tu voto y comentarios!",
      thanksBody: "Tu respuesta nos ayuda a priorizar las funciones Pro y confirmar un precio justo.",
      resubmit: "Enviar otra respuesta",
      q1: "1. ¿Cuántos monitores sueles usar en Windows?",
      q2: "2. ¿Qué tanto te interesa Dock y Notch en doble monitor (simultáneos en 2+ pantallas)?",
      q3: "3. Para una licencia de por vida (2 equipos) de ~$3.99, ¿qué te parece?",
      q4: "4. De estas 3 funciones Pro planeadas, ¿cuáles te gustaría tener más?",
      multiSelectHint: "Selecciona todas las que quieras",
      notesLabel: "Ideas o comentarios de precio (Opcional)",
      notesPlaceholder: "Comparte cualquier idea o sugerencia sobre Wizzly Pro...",
      contactLabel: "Avísame al lanzar Pro (Opcional)",
      contactHint: "Solo se usará para avisarte si Wizzly Pro se lanza.",
      anonHint: "Anónimo y visible solo para el desarrollador.",
      submitting: "Enviando...",
      submitBtn: "Enviar Encuesta",
    },
    about: {
      badge: "Acerca de Wizzly",
      heading: "Una experiencia de escritorio rápida y nativa creada para Windows.",
      storyTitle: "Historia y Filosofía",
      storyP1:
        "Wizzly es desarrollado de forma independiente por Adrian para llevar un espacio de trabajo moderno y fluido a Windows 10 y 11 — uniendo Dynamic Island Notch, Liquid Dock con efecto Genie, 4 widgets Direct2D y Spotlight Alt+Espacio.",
      storyP2:
        "Las herramientas diarias no deben consumir demasiada RAM ni rastrear al usuario. Las funciones base v1.0.0 y mejoras estándar serán gratis para siempre.",
      p1Title: "Rendimiento Nativo",
      p1Body: "Desarrollado con Rust, Tauri 2, Win32, Direct2D y Direct3D11 para bajo consumo y fluidez de 60Hz a 144Hz+.",
      p2Title: "Privacidad Local",
      p2Body: "Sin cuentas ni rastreo. Portapapeles, notas y ajustes se quedan en tu equipo Windows.",
      p3Title: "Impulsado por la Comunidad",
      p3Body: "11 idiomas integrados más traducciones comunitarias, rastreador abierto de errores y desarrollo guiado por usuarios.",
      creditsTitle: "Atribuciones y Tecnología",
      lrclibSub: "Las letras sincronizadas de Notch Media y Karaoke Flotante funcionan con la API pública de LRCLIB.",
      stackSub: "Entorno de ejecución nativo en Windows y renderizado por GPU.",
      downloadCta: "Descargar Wizzly v{version}",
      supportCta: "Apoyar el Desarrollo",
      privacyCta: "Leer Política de Privacidad →",
    },
    privacyPage: {
      badge: "Política de Privacidad",
      heading: "Política de Privacidad de Wizzly",
      updated: "Última actualización: Diciembre de 2026",
      sections: [
        {
          title: "1. Aplicación de Escritorio Wizzly (Windows)",
          body: [
            "Wizzly funciona de forma local-first: no requiere cuenta, no muestra anuncios y no envía telemetría a ningún servidor.",
            "Tus datos locales (portapapeles, notas, eventos y ajustes) permanecen en tu carpeta %APPDATA% de Windows.",
          ],
        },
        {
          title: "2. Solicitudes de Red Mínimas",
          body: [
            "Al buscar letras o usar Karaoke Flotante, Wizzly consulta la API pública de LRCLIB (lrclib.net) solo con título y artista, sin identificadores personales.",
          ],
        },
        {
          title: "3. Sitio Web (wizzly.web.id)",
          body: [
            "Este sitio usa localStorage solo para recordar tu tema, idioma, estado del aviso de encuesta y caché temporal de descargas de GitHub.",
          ],
        },
        {
          title: "4. Reportes, Encuestas y Contacto",
          body: [
            "Los envíos en /bug-report y /survey se almacenan en Supabase únicamente para corregir errores y planificar funciones. Para eliminar datos escribe a support@wizzly.web.id.",
          ],
        },
      ],
    },
  },
  "pt-br": {
    nav: {
      preview: "Prévia",
      features: "Recursos",
      changelog: "Novidades",
      tutorials: "Wiki e Guias",
      bugReport: "Reportar Bug",
      proSurvey: "Pesquisa Pro",
      support: "Apoiar",
      supportLong: "Apoiar o Wizzly",
      download: "Baixar",
      backHome: "Voltar ao Início",
      about: "Sobre",
      privacy: "Privacidade",
      terms: "Termos e Condições",
      languageMenuLabel: "Idioma",
    },
    toast: {
      title: "Novo na v1.0.0: Wizzly Pro!",
      body: "Teste o Pro grátis por 7 dias — sem cartão de crédito e sem cobrança ao terminar.",
      cta: "Ver Pro",
      dismiss: "Fechar",
    },
    footer: {
      tagline:
        "Dynamic Island Notch, Liquid Dock com efeito Genie, 4 widgets nativos Direct2D e Spotlight Alt+Espaço leves para Windows 10 e 11.",
      productCol: "Produto",
      resourcesCol: "Recursos",
      legalCol: "Info e Legal",
      downloadExe: "Baixar (.exe)",
      builtBy: "Criado por Adrian para Windows 10 e 11.",
    },
    hero: {
      headlinePrefix: "Desktop Windows,",
      headlineAccent: "feito para fluir sem esforço.",
      subtitle:
        "Dynamic Island Notch, Liquid Dock com efeito Genie por GPU, 4 widgets nativos Direct2D e Spotlight Alt+Espaço — feito em Rust, local-first e recursos principais grátis.",
      downloadFree: "Baixar v{version} Grátis",
      livePreview: "Prévia ao Vivo",
      storeNoteLabel: "Recomendado .exe direto:",
      storeNoteBody:
        "a versão da Microsoft Store pode ser menos estável e demorar mais para atualizar devido à revisão da Microsoft.",
      coreFreePill: "Novo: Wizzly Pro Grátis por 7 Dias",
      proPlannedPill: "Sem cartão de crédito • Sem cobrança ao acabar",
      supportCta: "Ver Pro",
      reportBug: "Reportar Bug",
    },
    metrics: {
      installerLabel: "Instalador Web",
      engineLabel: "Motor Nativo",
      langValue: "11 Idiomas",
      langLabel: "Integrados + Comunidade",
      freeValue: "Núcleo Grátis",
      freeLabel: "Recursos atuais para sempre",
    },
    showcase: {
      eyebrow: "Capacidades Principais",
      title: "Velocidade nativa. Zero poluição visual.",
      subtitle: "Renderizado nativamente via Win32, Direct2D e Direct3D11 para fluidez de 60Hz a 144Hz+.",
      widgetsSub:
        "Relógio Depth Effect, Toca-discos de Vinil, Calendário .ics e Notas Adesivas Direct2D com encaixe magnético.",
      genieTitle: "Efeito Genie VSync",
      genieSub:
        "Minimização e restauração curva acelerada por GPU direto nos ícones do Dock via Direct3D11.",
      notchTitle: "Notch, Karaokê e Prateleira",
      notchSub:
        "Troca de mídia, letras flutuantes, horários de oração, privacidade de Mic/Câmera, arquivos e área de transferência.",
      dockTitle: "Liquid Dock, Perfis e Spotlight",
      dockSub:
        "Separação por perfil de navegador, atalhos Iniciar (Win+X) e Espaços (Win+D), auto-ocultar suave e Spotlight.",
    },
    specs: {
      title: "Especificações e Roteiro",
      privacyTitle: "Privacidade Local-First",
      privacySub: "Sem contas, sem telemetria, sem rastreamento. Tudo permanece no seu PC.",
    },
    download: {
      recommendedBadge: "Recomendado • Web Direto (.exe)",
      downloadsUnit: "downloads",
      subtitle:
        "Instalador leve de {size} para Windows 10 e 11 (64 bits). Melhor estabilidade e inicialização automática do Dock.",
      msStoreAlt: "MS Store (Alt)",
      storeNoteTitle: "Nota da Store: ",
      storeNoteBody:
        "A versão da Microsoft Store pode ser menos estável e atualizar mais devagar. Use o instalador .exe direto acima.",
      copied: "Copiado",
      copy: "Copiar",
      quickFaq: "Perguntas Frequentes",
    },
    changelog: {
      eyebrowPrefix: "Notas de Lançamento • v{version}",
      titlePrefix: "Novidades na v{version}.",
      added: "Adicionado",
      improved: "Melhorado",
      fixed: "Corrigido",
      withdrawnHint: "Retirada — atualize para v{version}",
    },
    sandbox: {
      collapseNotch: "Recolher Notch",
      expandNotch: "Expandir Notch",
      pillBtn: "Pílula",
      popKaraoke: "Abrir Karaokê Flutuante",
      genieHint:
        "Clique no botão − ou no ícone do VS Code no Dock para ver a animação Genie direto no ícone.",
      addTodoPlaceholder: "Adicionar tarefa...",
      hint: "Sandbox interativo — clique no Notch, lista de notas ou ícones do Dock para testar ao vivo.",
    },
    support: {
      badge: "Apoie o Dev Independente",
      freeBadge: "Núcleo Grátis • Sem Anúncios",
      headingPrefix: "Curtindo o Wizzly?",
      headingAccent: "Pague um café",
      headingSuffix: "para o próximo lançamento.",
      body: "Todos os recursos base do Wizzly v1.0.0 e atualizações padrão continuarão grátis para sempre, sem anúncios ou telemetria. O Wizzly Pro conta com teste grátis de 7 dias sem cartão e sem cobrança automática.",
      commitmentTitle: "Compromisso de Desenvolvimento",
      proPlannedBadge: "Wizzly Pro: 7 Dias Grátis",
      commit1: "Recursos atuais e melhorias padrão grátis",
      commit2: "Teste Pro 7 dias (sem cartão, sem cobrança ao acabar)",
      commit3: "Zero anúncios e 100% privacidade local",
      commit4: "Atualizações contínuas Windows 10 e 11",
      proSurveyHint:
        "Wizzly Pro (7 Dias Grátis · Sem Cartão · Sem Cobrança): Dock e Notch Multi-Monitor, Top Menu Bar, Window Tiling e Workspaces.",
      proSurveyCta: "Explorar Wizzly Pro",
      chooseTier: "Escolha um valor de apoio",
      anyAmount: "Qualquer valor é bem-vindo",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • Banco Móvel",
      clickQr: "Clique para ampliar o QR Code",
      treatVia: "Apoiar",
      copyBinance: "Copiar ID Binance Pay",
      copied: "Copiado",
      copy: "Copiar",
      internationalLabel: "Apoio Internacional",
      paypalLabel: "Apoiar via PayPal",
      postDownloadTitle: "Seu download começou",
      postDownloadSub: "Obrigado por testar o Wizzly v{version}!",
      coffeeTitle: "Enquanto baixa, que tal pagar um café?",
      coffeeSub: "Apoie o desenvolvimento independente para manter o Wizzly atualizado.",
      starGithub: "Estrela no GitHub",
      maybeLater: "Talvez depois →",
      scanTitle: "Escaneie para apoiar o Wizzly",
      sendProof: "Enviar comprovante e nota →",
    },
    bugReport: {
      badge: "Rastreador de Bugs",
      heading: "Reportar um Bug ou Problema",
      subtitle:
        "Encontrou um bug no Notch, Dock, Widgets ou Spotlight? Envie os detalhes aqui — seu relato vai direto para o painel do desenvolvedor.",
      successTitle: "Relato de Bug enviado com sucesso!",
      successBody: "Obrigado por ajudar a tornar o Wizzly mais estável. Já está na fila do desenvolvedor.",
      summaryLabel: "Resumo do Relato",
      submitAnother: "Enviar outro bug",
      titleLabel: "Resumo / Título do Bug",
      titlePlaceholder: "Ex: O Dock não reaparece após suspensão no segundo monitor",
      areaLabel: "Recurso / Área",
      appVerLabel: "Versão do Wizzly",
      winVerLabel: "Versão do Windows",
      severityLabel: "Gravidade",
      detailsLabel: "Detalhes e passos para reproduzir",
      detailsPlaceholder: "1. O que você estava fazendo?\n2. O que aconteceu?\n3. O que deveria acontecer?",
      nameLabel: "Seu nome (Opcional)",
      namePlaceholder: "Anônimo",
      contactLabel: "Contato para retorno (Opcional)",
      privateHint: "Os relatos são privados e visíveis apenas ao desenvolvedor.",
      submitting: "Enviando...",
      submitBtn: "Enviar Relato",
      tipsTitle: "Dicas para correção mais rápida",
      tip1: "Verifique se está na versão mais recente (v1.0.0 .exe direto).",
      tip2: "Informe se usa múltiplos monitores ou escala DPI (125%/150%/200%).",
      tip3: "Se o auto-início falhar na Microsoft Store, tente o instalador .exe direto.",
      helpTitle: "Precisa de ajuda rápida?",
      helpBody: "Confira os tutoriais ou entre em contato pelos canais abaixo.",
      browseTutorials: "Ver Tutoriais",
    },
    survey: {
      badge: "Pesquisa Wizzly Pro (15s)",
      heading: "Ajude a moldar o Wizzly Pro",
      subtitle:
        "Todos os recursos da v1.0.0 e atualizações padrão continuarão grátis para sempre. Apenas recursos avançados complexos estão planejados para o Wizzly Pro, começando por Dock e Notch em 2 monitores por ~$3.99 pagamento único (2 dispositivos).",
      flagshipLabel: "Recurso Pro Principal",
      flagshipValue: "Dock e Notch Dual-Monitor",
      priceLabel: "Preço Planejado",
      priceValue: "~$3.99 Vitalício (2 PCs)",
      coreLabel: "Base e Melhorias Padrão",
      coreValue: "Grátis para sempre",
      thanksTitle: "Obrigado pelo seu voto e opinião!",
      thanksBody: "Sua resposta ajuda a priorizar os recursos Pro e validar um preço justo.",
      resubmit: "Enviar outra resposta",
      q1: "1. Quantos monitores você costuma usar no Windows?",
      q2: "2. Quanto você precisa de Dock e Notch simultâneos em 2+ monitores?",
      q3: "3. Para uma licença vitalícia (2 dispositivos) por ~$3.99, o que você acha?",
      q4: "4. Desses 3 recursos Pro planejados, quais você mais gostaria?",
      multiSelectHint: "Marque todos que desejar",
      notesLabel: "Ideias ou feedback de preço (Opcional)",
      notesPlaceholder: "Compartilhe sugestões de recursos ou preço para o Wizzly Pro...",
      contactLabel: "Avise-me no lançamento (Opcional)",
      contactHint: "Usado apenas para avisar quando o Wizzly Pro for lançado.",
      anonHint: "Anônimo e visível apenas ao desenvolvedor.",
      submitting: "Enviando...",
      submitBtn: "Enviar Pesquisa",
    },
    about: {
      badge: "Sobre o Wizzly",
      heading: "Uma experiência de desktop rápida e nativa feita para Windows.",
      storyTitle: "História e Filosofia",
      storyP1:
        "O Wizzly é desenvolvido de forma independente por Adrian para levar fluidez ao Windows 10 e 11 — combinando Dynamic Island Notch, Liquid Dock com efeito Genie, 4 widgets Direct2D e Spotlight Alt+Espaço.",
      storyP2:
        "Ferramentas diárias não devem pesar na RAM nem coletar dados. Os recursos principais da v1.0.0 e atualizações padrão continuam grátis para sempre.",
      p1Title: "Desempenho Nativo",
      p1Body: "Construído em Rust, Tauri 2, Win32, Direct2D e Direct3D11 para baixo consumo e fluidez de 60Hz–144Hz+.",
      p2Title: "Privacidade Local",
      p2Body: "Sem contas e sem rastreamento. Área de transferência, notas e configurações ficam no seu PC.",
      p3Title: "Focado na Comunidade",
      p3Body: "11 idiomas integrados + traduções da comunidade, rastreador transparente e evolução guiada por usuários.",
      creditsTitle: "Atribuições e Stack",
      lrclibSub: "Letras sincronizadas no Notch e Karaokê Flutuante usam a API pública do LRCLIB.",
      stackSub: "Runtime desktop Windows e pipeline de renderização GPU nativa.",
      downloadCta: "Baixar Wizzly v{version}",
      supportCta: "Apoiar Desenvolvimento",
      privacyCta: "Ler Política de Privacidade →",
    },
    privacyPage: {
      badge: "Política de Privacidade",
      heading: "Política de Privacidade do Wizzly",
      updated: "Última atualização: Dezembro de 2026",
      sections: [
        {
          title: "1. Aplicativo Desktop Wizzly (Windows)",
          body: [
            "O Wizzly segue o princípio local-first: não exige conta, não exibe anúncios e não envia telemetria.",
            "Dados locais como histórico, notas e configurações ficam armazenados apenas na pasta %APPDATA% do seu Windows.",
          ],
        },
        {
          title: "2. Requisições Mínimas de Rede",
          body: [
            "Ao buscar letras, o Wizzly consulta a API pública LRCLIB (lrclib.net) apenas com título e artista.",
          ],
        },
        {
          title: "3. Site (wizzly.web.id)",
          body: [
            "O site usa localStorage apenas para salvar tema, idioma, estado do aviso da pesquisa e cache de downloads do GitHub.",
          ],
        },
        {
          title: "4. Relatos, Pesquisas e Contato",
          body: [
            "Envios em /bug-report e /survey ficam no Supabase apenas para correção de erros e planejamento. Para exclusão de dados: support@wizzly.web.id.",
          ],
        },
      ],
    },
  },
  uk: {
    nav: {
      preview: "Огляд",
      features: "Функції",
      changelog: "Зміни",
      tutorials: "Вікі та гайди",
      bugReport: "Звіт про помилку",
      proSurvey: "Опитування Pro",
      support: "Підтримати",
      supportLong: "Підтримати Wizzly",
      download: "Завантажити",
      backHome: "На головну",
      about: "Про проєкт",
      privacy: "Конфіденційність",
      terms: "Умови використання",
      languageMenuLabel: "Мова",
    },
    toast: {
      title: "Нове у v1.0.0: Wizzly Pro!",
      body: "Спробуйте Pro безкоштовно 7 днів — без картки й без списань після завершення.",
      cta: "Огляд Pro",
      dismiss: "Закрити",
    },
    footer: {
      tagline:
        "Легкий Dynamic Island Notch, Liquid Dock з ефектом Genie, 4 нативні віджети Direct2D та Alt+Space Spotlight для Windows 10 і 11.",
      productCol: "Продукт",
      resourcesCol: "Ресурси",
      legalCol: "Інфо та контакти",
      downloadExe: "Завантажити (.exe)",
      builtBy: "Створено Adrian для Windows 10 і 11.",
    },
    hero: {
      headlinePrefix: "Робочий стіл Windows,",
      headlineAccent: "створений для легкості.",
      subtitle:
        "Dynamic Island Notch, Liquid Dock з GPU Genie Effect, 4 нативні Direct2D віджети та Alt+Space Spotlight — на Rust, локально й із безкоштовним ядром.",
      downloadFree: "Завантажити v{version} безкоштовно",
      livePreview: "Живий огляд",
      storeNoteLabel: "Рекомендовано прямий .exe:",
      storeNoteBody:
        "версія з Microsoft Store може бути менш стабільною та отримувати оновлення повільніше через перевірку Microsoft.",
      coreFreePill: "Нове: Wizzly Pro 7 днів безкоштовно",
      proPlannedPill: "Без картки • Без списань після завершення",
      supportCta: "Огляд Pro",
      reportBug: "Повідомити про помилку",
    },
    metrics: {
      installerLabel: "Веб-інсталятор",
      engineLabel: "Нативний рушій",
      langValue: "11 мов",
      langLabel: "Вбудовані + спільнота",
      freeValue: "Безкоштовне ядро",
      freeLabel: "Поточні функції назавжди",
    },
    showcase: {
      eyebrow: "Ключові можливості",
      title: "Нативна швидкість. Нуль зайвого шуму.",
      subtitle: "Нативний рендеринг через Win32, Direct2D та Direct3D11 — плавність від 60Hz до 144Hz+.",
      widgetsSub: "Нативні Direct2D годинник із глибиною, вініловий програвач, .ics календар та стікери з магнітним вирівнюванням.",
      genieTitle: "VSync Genie Ефект",
      genieSub: "Плавне згортання та розгортання прямо в іконку Dock через Direct3D11 + DirectComposition.",
      notchTitle: "Notch, Караоке та Полиця файлів",
      notchSub: "Медіаплеєр, плаваючий текст пісень, час молитви, індикатори мікрофона/камери, полиця файлів і буфер обміну.",
      dockTitle: "Liquid Dock, Профілі та Spotlight",
      dockSub: "Розділення профілів браузерів, швидкі дії Пуск (Win+X) і Простори (Win+D), автоприховування та Alt+Space Spotlight.",
    },
    specs: {
      title: "Характеристики та дорожня карта",
      privacyTitle: "100% локальна приватність",
      privacySub: "Без акаунтів, без телеметрії, без хмарного стеження. Усе лишається на вашому ПК.",
    },
    download: {
      recommendedBadge: "Рекомендовано • Прямий .exe",
      downloadsUnit: "завантажень",
      subtitle: "Легкий інсталятор {size} для Windows 10 і 11 (64-bit). Найкраща стабільність і надійний автозапуск Dock.",
      msStoreAlt: "MS Store (Альт.)",
      storeNoteTitle: "Примітка Store: ",
      storeNoteBody:
        "Збірка Microsoft Store може оновлюватися повільніше. Використовуйте прямий .exe інсталятор вище.",
      copied: "Скопійовано",
      copy: "Копіювати",
      quickFaq: "Часті запитання (FAQ)",
    },
    changelog: {
      eyebrowPrefix: "Журнал змін • v{version}",
      titlePrefix: "Що нового у v{version}.",
      added: "Додано",
      improved: "Покращено",
      fixed: "Виправлено",
      withdrawnHint: "Відкликано — оновіться до v{version}",
    },
    sandbox: {
      collapseNotch: "Згорнути Notch",
      expandNotch: "Розгорнути Notch",
      pillBtn: "Згорнути",
      popKaraoke: "Відкрити плаваюче караоке",
      genieHint: "Натисніть − або іконку VS Code у Dock, щоб побачити анімацію Genie прямо в слот іконки.",
      addTodoPlaceholder: "Додати завдання...",
      hint: "Інтерактивна пісочниця — натисніть на Notch, список справ або іконки Dock.",
    },
    support: {
      badge: "Підтримати незалежну розробку",
      freeBadge: "Безкоштовне ядро • Без реклами",
      headingPrefix: "Подобається Wizzly?",
      headingAccent: "Пригостіть кавою",
      headingSuffix: "для наступного релізу.",
      body: "Усі базові функції v1.0.0 та стандартні оновлення залишаться безкоштовними назавжди, без реклами та телеметрії. Спробуйте Wizzly Pro безкоштовно 7 днів без картки й без автосписань.",
      commitmentTitle: "Зобов'язання розробки Wizzly",
      proPlannedBadge: "Wizzly Pro: 7 днів безкоштовно",
      commit1: "Поточні функції та стандартні оновлення безкоштовні",
      commit2: "7 днів Pro безкоштовно (без картки й автосписань)",
      commit3: "Нуль реклами та 100% локальна приватність",
      commit4: "Регулярні оновлення для Windows 10 і 11",
      proSurveyHint:
        "Wizzly Pro (7 днів безкоштовно · Без картки · Без списань): Multi-Monitor Dock & Notch, Top Menu Bar, Window Tiling і Workspaces.",
      proSurveyCta: "Огляд Wizzly Pro",
      chooseTier: "Оберіть рівень підтримки",
      anyAmount: "Будь-яка сума цінується",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • Мобільний банкінг",
      clickQr: "Натисніть, щоб збільшити QR-код",
      treatVia: "Підтримати",
      copyBinance: "Копіювати Binance Pay ID",
      copied: "Скопійовано",
      copy: "Копіювати",
      internationalLabel: "Міжнародна підтримка",
      paypalLabel: "Підтримати через PayPal",
      postDownloadTitle: "Завантаження розпочато",
      postDownloadSub: "Дякуємо за тестування Wizzly v{version}!",
      coffeeTitle: "Поки триває завантаження, пригостите розробника кавою?",
      coffeeSub: "Підтримайте незалежну розробку, щоб Wizzly регулярно оновлювався.",
      starGithub: "Зірка на GitHub",
      maybeLater: "Можливо пізніше →",
      scanTitle: "Скануйте, щоб підтримати Wizzly",
      sendProof: "Надіслати підтвердження →",
    },
    bugReport: {
      badge: "Трекер помилок Wizzly",
      heading: "Повідомити про помилку",
      subtitle: "Знайшли збій у Notch, Dock, віджетах або Spotlight? Надішліть деталі сюди — звіт потрапить прямо в панель розробника.",
      successTitle: "Звіт успішно надіслано!",
      successBody: "Дякуємо, що допомагаєте зробити Wizzly стабільнішим.",
      summaryLabel: "Короткий опис",
      submitAnother: "Надіслати ще один звіт",
      titleLabel: "Заголовок помилки",
      titlePlaceholder: "Напр.: Dock не з'являється після сну на другому моніторі",
      areaLabel: "Розділ / Функція",
      appVerLabel: "Версія Wizzly",
      winVerLabel: "Версія Windows",
      severityLabel: "Критичність",
      detailsLabel: "Деталі та кроки відтворення",
      detailsPlaceholder: "1. Що ви робили?\n2. Що сталося?\n3. Який результат очікувався?",
      nameLabel: "Ваше ім'я (необов'язково)",
      namePlaceholder: "Анонім",
      contactLabel: "Контакт для відповіді (необов'язково)",
      privateHint: "Звіти приватні й видимі лише розробнику.",
      submitting: "Надсилання...",
      submitBtn: "Надіслати звіт",
      tipsTitle: "Поради для швидшого виправлення",
      tip1: "Перевірте, чи використовуєте актуальну версію (v1.0.0 Direct .exe).",
      tip2: "Вкажіть, якщо у вас кілька моніторів або масштабування 125%/150%/200%.",
      tip3: "Якщо автозапуск у Microsoft Store нестабільний, спробуйте прямий .exe інсталятор.",
      helpTitle: "Потрібна швидка допомога?",
      helpBody: "Перегляньте сторінку посібників або зв'яжіться через канали нижче.",
      browseTutorials: "Переглянути посібники",
    },
    survey: {
      badge: "Опитування Wizzly Pro (15 с)",
      heading: "Допоможіть сформувати Wizzly Pro",
      subtitle:
        "Усі функції v1.0.0 та стандартні оновлення залишаються безкоштовними назавжди. Лише складні розширені можливості плануються для Wizzly Pro — починаючи з Dual-Monitor Dock & Notch орієнтовно за $3.99 одноразово (на 2 пристрої).",
      flagshipLabel: "Головна функція Pro",
      flagshipValue: "Dual-Monitor Dock і Notch",
      priceLabel: "Запланована ціна",
      priceValue: "~$3.99 назавжди (2 пристрої)",
      coreLabel: "Ядро та стандартні оновлення",
      coreValue: "Безкоштовно назавжди",
      thanksTitle: "Дякуємо за голос та відгук!",
      thanksBody: "Ваша відповідь допоможе визначити пріоритети та справедливу ціну.",
      resubmit: "Заповнити ще раз",
      q1: "1. Скільки моніторів ви зазвичай використовуєте у Windows?",
      q2: "2. Наскільки вам потрібні Dock і Notch одночасно на 2+ моніторах?",
      q3: "3. Як ви оцінюєте довічну ліцензію на 2 пристрої приблизно за $3.99?",
      q4: "4. Які з цих 3 запланованих Pro-функцій ви хотіли б найбільше?",
      multiSelectHint: "Оберіть усе, що підходить",
      notesLabel: "Ідеї або відгук щодо ціни (необов'язково)",
      notesPlaceholder: "Поділіться ідеями функцій або думками про ціну...",
      contactLabel: "Повідомити про запуск (необов'язково)",
      contactHint: "Використовується лише для сповіщення про реліз Wizzly Pro.",
      anonHint: "Анонімно, бачить лише розробник.",
      submitting: "Надсилання...",
      submitBtn: "Надіслати опитування",
    },
    about: {
      badge: "Про Wizzly",
      heading: "Швидкий і нативний робочий простір для Windows.",
      storyTitle: "Історія та філософія",
      storyP1:
        "Wizzly незалежно створюється Adrian для сучасного та плавного досвіду в Windows 10 і 11 — поєднуючи Dynamic Island Notch, Liquid Dock із ефектом Genie, 4 Direct2D-віджети та Alt+Space Spotlight.",
      storyP2:
        "Щоденні утиліти не повинні перевантажувати пам'ять чи збирати дані. Ядро v1.0.0 та стандартні оновлення назавжди безкоштовні.",
      p1Title: "Нативна швидкість",
      p1Body: "Створено на Rust, Tauri 2, Win32, Direct2D і Direct3D11 для низького споживання RAM і плавності 60–144Hz+.",
      p2Title: "Локальна приватність",
      p2Body: "Без акаунтів і стеження. Буфер обміну, нотатки та налаштування залишаються на вашому ПК.",
      p3Title: "Разом зі спільнотою",
      p3Body: "11 вбудованих мов, переклади спільноти, відкритий трекер помилок і розвиток за відгуками.",
      creditsTitle: "Подяки та стек",
      lrclibSub: "Синхронізовані тексти пісень у Notch і Караоке працюють через публічний API LRCLIB.",
      stackSub: "Нативний рантайм Windows та графічний конвеєр GPU.",
      downloadCta: "Завантажити Wizzly v{version}",
      supportCta: "Підтримати розробку",
      privacyCta: "Читати політику конфіденційності →",
    },
    privacyPage: {
      badge: "Політика конфіденційності",
      heading: "Політика конфіденційності Wizzly",
      updated: "Останнє оновлення: Грудень 2026",
      sections: [
        {
          title: "1. Десктопний додаток Wizzly (Windows)",
          body: [
            "Wizzly працює локально: без акаунтів, без реклами та без передачі телеметрії.",
            "Історія буфера обміну, нотатки та налаштування зберігаються виключно в папці %APPDATA%.",
          ],
        },
        {
          title: "2. Мінімальні мережеві запити",
          body: [
            "Під час пошуку текстів пісень Wizzly звертається до публічного API LRCLIB (lrclib.net) лише за назвою треку й виконавцем.",
          ],
        },
        {
          title: "3. Вебсайт (wizzly.web.id)",
          body: [
            "Сайт використовує localStorage лише для збереження теми, мови, стану сповіщення опитування та кешу завантажень GitHub.",
          ],
        },
        {
          title: "4. Звіти, опитування та контакти",
          body: [
            "Дані з /bug-report і /survey зберігаються в Supabase лише для виправлення помилок. Для видалення пишіть на support@wizzly.web.id.",
          ],
        },
      ],
    },
  },
  pl: {
    nav: {
      preview: "Podgląd",
      features: "Funkcje",
      changelog: "Zmiany",
      tutorials: "Wiki i Poradniki",
      bugReport: "Zgłoś Błąd",
      proSurvey: "Ankieta Pro",
      support: "Wesprzyj",
      supportLong: "Wesprzyj Wizzly",
      download: "Pobierz",
      backHome: "Wróć na stronę główną",
      about: "O aplikacji",
      privacy: "Prywatność",
      terms: "Regulamin",
      languageMenuLabel: "Język",
    },
    toast: {
      title: "Nowość w v1.0.0: Wizzly Pro!",
      body: "Wypróbuj Pro za darmo przez 7 dni — bez karty i bez opłat po zakończeniu.",
      cta: "Poznaj Pro",
      dismiss: "Zamknij",
    },
    footer: {
      tagline:
        "Lekki Dynamic Island Notch, Liquid Dock z efektem Genie, 4 natywne widżety Direct2D oraz Spotlight Alt+Spacja dla Windows 10 i 11.",
      productCol: "Produkt",
      resourcesCol: "Zasoby",
      legalCol: "Info i Prawo",
      downloadExe: "Pobierz (.exe)",
      builtBy: "Stworzone przez Adriana dla Windows 10 i 11.",
    },
    hero: {
      headlinePrefix: "Pulpit Windows,",
      headlineAccent: "dopracowany bez wysiłku.",
      subtitle:
        "Dynamic Island Notch, Liquid Dock z efektem Genie GPU VSync, 4 natywne widżety Direct2D i Spotlight Alt+Spacja — napisane w Rust, local-first i z darmowym rdzeniem.",
      downloadFree: "Pobierz v{version} za darmo",
      livePreview: "Podgląd na żywo",
      storeNoteLabel: "Zalecany bezpośredni .exe:",
      storeNoteBody:
        "wersja z Microsoft Store może być mniej stabilna i otrzymywać aktualizacje wolniej ze względu na weryfikację Microsoftu.",
      coreFreePill: "Nowość: Wizzly Pro 7 dni za darmo",
      proPlannedPill: "Bez karty kredytowej • Zero opłat po końcu",
      supportCta: "Poznaj Pro",
      reportBug: "Zgłoś Błąd",
    },
    metrics: {
      installerLabel: "Instalator Web",
      engineLabel: "Natywny Silnik",
      langValue: "11 Języków",
      langLabel: "Wbudowane + Społeczność",
      freeValue: "Darmowy Rdzeń",
      freeLabel: "Obecne funkcje na zawsze",
    },
    showcase: {
      eyebrow: "Główne Możliwości",
      title: "Natywna szybkość. Zero wizualnego bałaganu.",
      subtitle: "Renderowane natywnie przez Win32, Direct2D i Direct3D11 — płynnie od 60Hz do 144Hz+.",
      widgetsSub:
        "Natywny zegar głębi Direct2D, gramofon winylowy, kalendarz .ics oraz karteczki To-Do z magnetycznym przyciąganiem.",
      genieTitle: "Efekt Genie VSync",
      genieSub:
        "Minimalizacja i przywracanie z akceleracją GPU Direct3D11 prosto do ikon w Docku.",
      notchTitle: "Notch, Karaoke i Półka Plików",
      notchSub:
        "Przełącznik multimediów, pływający tekst karaoke, godziny modlitw, wskaźniki Mikrofonu/Kamery, półka plików i schowek.",
      dockTitle: "Liquid Dock, Profile i Spotlight",
      dockSub:
        "Separacja profili przeglądarek, szybkie akcje Start (Win+X) i Przestrzenie (Win+D), płynne ukrywanie i Alt+Space Spotlight.",
    },
    specs: {
      title: "Specyfikacja i Plan Rozwoju",
      privacyTitle: "100% Lokalna Prywatność",
      privacySub: "Bez kont, bez telemetrii, bez śledzenia w chmurze. Wszystko zostaje na Twoim PC.",
    },
    download: {
      recommendedBadge: "Zalecane • Bezpośredni plik (.exe)",
      downloadsUnit: "pobrań",
      subtitle:
        "Lekki instalator {size} dla Windows 10 i 11 (64-bit). Najlepsza stabilność i niezawodny autostart Docka.",
      msStoreAlt: "MS Store (Alt)",
      storeNoteTitle: "Uwaga Store: ",
      storeNoteBody:
        "Kompilacja Microsoft Store może być mniej stabilna i aktualizować się wolniej. Użyj bezpośredniego instalatora .exe powyżej.",
      copied: "Skopiowano",
      copy: "Kopiuj",
      quickFaq: "Szybkie FAQ",
    },
    changelog: {
      eyebrowPrefix: "Lista zmian • v{version}",
      titlePrefix: "Co nowego w v{version}.",
      added: "Dodano",
      improved: "Ulepszono",
      fixed: "Naprawiono",
      withdrawnHint: "Wycofano — zaktualizuj do v{version}",
    },
    sandbox: {
      collapseNotch: "Zwiń Notch",
      expandNotch: "Rozwiń Notch",
      pillBtn: "Zwiń",
      popKaraoke: "Otwórz okno Karaoke",
      genieHint:
        "Kliknij − lub ikonę VS Code w Docku, aby zobaczyć animację Genie bezpośrednio do ikony.",
      addTodoPlaceholder: "Dodaj zadanie...",
      hint: "Interaktywna piaskownica — kliknij Notch, listę zadań lub ikony Docka, aby przetestować na żywo.",
    },
    support: {
      badge: "Wesprzyj Niezależnego Twórcę",
      freeBadge: "Darmowy Rdzeń • Zero Reklam",
      headingPrefix: "Podoba Ci się Wizzly?",
      headingAccent: "Postaw kawę",
      headingSuffix: "na kolejne wydanie.",
      body: "Wszystkie podstawowe funkcje v1.0.0 i standardowe aktualizacje pozostaną darmowe na zawsze, bez reklam i telemetrii. Wizzly Pro oferuje 7-dniowy darmowy okres próbny bez karty i bez automatycznych opłat.",
      commitmentTitle: "Zobowiązanie Rozwoju Wizzly",
      proPlannedBadge: "Wizzly Pro: 7 dni za darmo",
      commit1: "Obecne funkcje i zwykłe aktualizacje pozostają darmowe",
      commit2: "7-dniowy test Pro (bez karty, zero opłat po końcu)",
      commit3: "Zero reklam i 100% lokalnej prywatności",
      commit4: "Regularne aktualizacje Windows 10 i 11",
      proSurveyHint:
        "Wizzly Pro (7 dni za darmo · Bez karty · Bez opłat): Multi-Monitor Dock & Notch, Top Menu Bar, Window Tiling i Workspaces.",
      proSurveyCta: "Poznaj Wizzly Pro",
      chooseTier: "Wybierz kwotę wsparcia",
      anyAmount: "Każde wsparcie ma znaczenie",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • Bankowość mobilna",
      clickQr: "Kliknij, aby powiększyć kod QR",
      treatVia: "Wesprzyj",
      copyBinance: "Kopiuj Binance Pay ID",
      copied: "Skopiowano",
      copy: "Kopiuj",
      internationalLabel: "Wsparcie Międzynarodowe",
      paypalLabel: "Wesprzyj przez PayPal",
      postDownloadTitle: "Pobieranie rozpoczęte",
      postDownloadSub: "Dziękujemy za wypróbowanie Wizzly v{version}!",
      coffeeTitle: "W międzyczasie postawisz twórcy kawę?",
      coffeeSub: "Wesprzyj niezależny rozwój, aby Wizzly był stale aktualizowany.",
      starGithub: "Gwiazdka na GitHub",
      maybeLater: "Może później →",
      scanTitle: "Zeskanuj, aby wesprzeć Wizzly",
      sendProof: "Wyślij potwierdzenie →",
    },
    bugReport: {
      badge: "Śledzenie Błędów Wizzly",
      heading: "Zgłoś Błąd lub Problem",
      subtitle:
        "Znalazłeś błąd w Notch, Docku, widżetach lub Spotlight? Prześlij szczegóły tutaj — zgłoszenie trafi prosto do panelu twórcy.",
      successTitle: "Zgłoszenie błędu wysłane!",
      successBody: "Dziękujemy za pomoc w ulepszaniu Wizzly. Zgłoszenie trafiło do kolejki.",
      summaryLabel: "Podsumowanie Zgłoszenia",
      submitAnother: "Wyślij kolejne zgłoszenie",
      titleLabel: "Tytuł / Podsumowanie błędu",
      titlePlaceholder: "Np.: Dock nie pojawia się po wybudzeniu na drugim monitorze",
      areaLabel: "Funkcja / Obszar",
      appVerLabel: "Wersja Wizzly",
      winVerLabel: "Wersja Windows",
      severityLabel: "Priorytet",
      detailsLabel: "Szczegóły i kroki odtworzenia",
      detailsPlaceholder: "1. Co robiłeś?\n2. Co się stało?\n3. Co powinno się wydarzyć?",
      nameLabel: "Twoje imię (Opcjonalnie)",
      namePlaceholder: "Anonim",
      contactLabel: "Kontakt zwrotny (Opcjonalnie)",
      privateHint: "Zgłoszenia są prywatne i widoczne tylko dla twórcy.",
      submitting: "Wysyłanie...",
      submitBtn: "Wyślij Zgłoszenie",
      tipsTitle: "Wskazówki do szybszej naprawy",
      tip1: "Sprawdź, czy używasz najnowszej wersji (v1.0.0 Direct .exe).",
      tip2: "Podaj informację o wielu monitorach lub skalowaniu DPI (125%/150%/200%).",
      tip3: "Jeśli autostart z Microsoft Store zawodzi, wypróbuj bezpośredni instalator .exe.",
      helpTitle: "Potrzebujesz szybkiej pomocy?",
      helpBody: "Sprawdź stronę z poradnikami lub napisz bezpośrednio.",
      browseTutorials: "Przeglądaj Poradniki",
    },
    survey: {
      badge: "Ankieta Wizzly Pro (15 s)",
      heading: "Pomóż ukształtować Wizzly Pro",
      subtitle:
        "Wszystkie funkcje v1.0.0 i standardowe aktualizacje pozostaną darmowe na zawsze. Tylko zaawansowane funkcje są planowane dla Wizzly Pro — zaczynając od Dual-Monitor Dock & Notch za ok. $3.99 jednorazowo (2 urządzenia).",
      flagshipLabel: "Główna funkcja Pro",
      flagshipValue: "Dual-Monitor Dock i Notch",
      priceLabel: "Planowana cena",
      priceValue: "~$3.99 dożywotnio (2 urządzenia)",
      coreLabel: "Rdzeń i Zwykłe Aktualizacje",
      coreValue: "Darmowe na zawsze",
      thanksTitle: "Dziękujemy za głos i opinię!",
      thanksBody: "Twoja odpowiedź pomaga ustalić priorytety i uczciwą cenę.",
      resubmit: "Wyślij kolejną odpowiedź",
      q1: "1. Ilu monitorów zazwyczaj używasz w systemie Windows?",
      q2: "2. Jak bardzo potrzebujesz Docka i Notch działających jednocześnie na 2+ monitorach?",
      q3: "3. Co sądzisz o dożywotniej licencji na 2 urządzenia w cenie ok. $3.99?",
      q4: "4. Które z tych 3 planowanych funkcji Pro chciałbyś najbardziej?",
      multiSelectHint: "Zaznacz wszystkie pasujące",
      notesLabel: "Pomysły lub uwagi o cenie (Opcjonalnie)",
      notesPlaceholder: "Podziel się pomysłami na funkcje Pro lub cenę...",
      contactLabel: "Powiadom mnie o premierze (Opcjonalnie)",
      contactHint: "Użyte wyłącznie do powiadomienia o starcie Wizzly Pro.",
      anonHint: "Anonimowe i widoczne tylko dla twórcy.",
      submitting: "Wysyłanie...",
      submitBtn: "Wyślij Ankietę",
    },
    about: {
      badge: "O Wizzly",
      heading: "Szybkie i natywne środowisko pulpitu dla systemu Windows.",
      storyTitle: "Historia i Filozofia",
      storyP1:
        "Wizzly jest rozwijane niezależnie przez Adriana, aby zapewnić responsywny i nowoczesny pulpit w Windows 10 i 11 — łącząc Dynamic Island Notch, Liquid Dock z efektem Genie, 4 widżety Direct2D i Spotlight Alt+Spacja.",
      storyP2:
        "Codzienne narzędzia nie powinny obciążać pamięci RAM ani śledzić użytkownika. Rdzeń v1.0.0 i zwykłe aktualizacje zostają darmowe na zawsze.",
      p1Title: "Natywna Wydajność",
      p1Body: "Zbudowane w Rust, Tauri 2, Win32, Direct2D i Direct3D11 dla niskiego zużycia pamięci i płynności 60–144Hz+.",
      p2Title: "Lokalna Prywatność",
      p2Body: "Bez kont i śledzenia. Historia schowka, notatki i ustawienia zostają na Twoim komputerze.",
      p3Title: "Tworzone ze Społecznością",
      p3Body: "11 wbudowanych języków, tłumaczenia społeczności, otwarty tracker błędów i rozwój na bazie opinii.",
      creditsTitle: "Podziękowania i Technologie",
      lrclibSub: "Zsynchronizowane teksty w Notch Media i Karaoke korzystają z publicznego API LRCLIB.",
      stackSub: "Natywne środowisko Windows i potok renderowania GPU.",
      downloadCta: "Pobierz Wizzly v{version}",
      supportCta: "Wesprzyj Rozwój",
      privacyCta: "Czytaj Politykę Prywatności →",
    },
    privacyPage: {
      badge: "Polityka Prywatności",
      heading: "Polityka Prywatności Wizzly",
      updated: "Ostatnia aktualizacja: Grudzień 2026",
      sections: [
        {
          title: "1. Aplikacja Desktop Wizzly (Windows)",
          body: [
            "Wizzly działa w modelu local-first: nie wymaga konta, nie zawiera reklam i nie wysyła telemetrii.",
            "Lokalne dane, takie jak historia schowka, notatki i ustawienia, są zapisywane wyłącznie w folderze %APPDATA%.",
          ],
        },
        {
          title: "2. Minimalne Żądania Sieciowe",
          body: [
            "Podczas wyszukiwania tekstów piosenek aplikacja odpytuje publiczne API LRCLIB (lrclib.net) wyłącznie o tytuł i wykonawcę.",
          ],
        },
        {
          title: "3. Strona Internetowa (wizzly.web.id)",
          body: [
            "Strona używa localStorage wyłącznie do zapamiętania motywu, języka, stanu powiadomienia o ankiecie oraz pamięci podręcznej pobrań GitHub.",
          ],
        },
        {
          title: "4. Zgłoszenia, Ankiety i Kontakt",
          body: [
            "Dane z /bug-report i /survey trafiają do Supabase wyłącznie w celu naprawy błędów. Żądania usunięcia: support@wizzly.web.id.",
          ],
        },
      ],
    },
  },
  vi: {
    nav: {
      preview: "Xem trước",
      features: "Tính năng",
      changelog: "Cập nhật",
      tutorials: "Wiki & Hướng dẫn",
      bugReport: "Báo Lỗi",
      proSurvey: "Khảo sát Pro",
      support: "Ủng hộ",
      supportLong: "Ủng hộ Wizzly",
      download: "Tải xuống",
      backHome: "Về trang chủ",
      about: "Giới thiệu",
      privacy: "Bảo mật",
      terms: "Điều khoản & Điều kiện",
      languageMenuLabel: "Ngôn ngữ",
    },
    toast: {
      title: "Mới ở v1.0.0: Wizzly Pro!",
      body: "Dùng thử Pro miễn phí 7 ngày — không cần thẻ tín dụng & không tự trừ tiền khi hết hạn.",
      cta: "Xem Pro",
      dismiss: "Đóng",
    },
    footer: {
      tagline:
        "Dynamic Island Notch, Liquid Dock với hiệu ứng Genie, 4 Widget Direct2D gốc và Spotlight Alt+Space siêu nhẹ cho Windows 10 & 11.",
      productCol: "Sản phẩm",
      resourcesCol: "Tài nguyên",
      legalCol: "Thông tin & Pháp lý",
      downloadExe: "Tải về (.exe)",
      builtBy: "Phát triển bởi Adrian cho Windows 10 & 11.",
    },
    hero: {
      headlinePrefix: "Desktop Windows,",
      headlineAccent: "gọn gàng và mượt mà hơn.",
      subtitle:
        "Dynamic Island Notch, Liquid Dock với Genie Effect GPU VSync, 4 Widget Direct2D gốc và Spotlight Alt+Space — viết bằng Rust, ưu tiên cục bộ và miễn phí tính năng cốt lõi.",
      downloadFree: "Tải v{version} Miễn Phí",
      livePreview: "Xem Thử Trực Tiếp",
      storeNoteLabel: "Khuyên dùng .exe trực tiếp:",
      storeNoteBody:
        "bản Microsoft Store có thể kém ổn định hơn và nhận cập nhật chậm hơn do chờ Microsoft duyệt.",
      coreFreePill: "Mới: Dùng thử Wizzly Pro 7 ngày",
      proPlannedPill: "Không cần thẻ • Không trừ tiền khi hết hạn",
      supportCta: "Xem Pro",
      reportBug: "Báo Lỗi",
    },
    metrics: {
      installerLabel: "Trình Cài Web",
      engineLabel: "Kiến Trúc Gốc",
      langValue: "11 Ngôn Ngữ",
      langLabel: "Tích hợp + Cộng đồng",
      freeValue: "Cốt Lõi Miễn Phí",
      freeLabel: "Tính năng hiện tại mãi mãi",
    },
    showcase: {
      eyebrow: "Năng Lực Cốt Lõi",
      title: "Tốc độ gốc. Không rối mắt.",
      subtitle: "Kết xuất trực tiếp qua Win32, Direct2D và Direct3D11 — mượt mà từ 60Hz đến 144Hz+.",
      widgetsSub: "Đồng hồ chiều sâu Direct2D, Đĩa than Vinyl, Lịch .ics và Ghi chú dính có hít từ tính.",
      genieTitle: "Hiệu Ứng Genie VSync",
      genieSub:
        "Thu nhỏ và mở lại uốn cong trực tiếp vào biểu tượng Dock nhờ tăng tốc GPU Direct3D11 + DirectComposition.",
      notchTitle: "Notch, Karaoke & Kệ Tệp",
      notchSub: "Chuyển nguồn nhạc, lời karaoke nổi, giờ cầu nguyện, báo Mic/Cam, kệ kéo thả tệp & bảng nhớ tạm.",
      dockTitle: "Liquid Dock, Đa Hồ Sơ & Spotlight",
      dockSub: "Tách hồ sơ trình duyệt, phím nhanh Start (Win+X) & Spaces (Win+D), tự ẩn mượt và Spotlight Alt+Space.",
    },
    specs: {
      title: "Cấu Hình & Lộ Trình",
      privacyTitle: "100% Riêng Tư Cục Bộ",
      privacySub: "Không tài khoản, không thu thập dữ liệu, mọi thứ ở lại trên PC của bạn.",
    },
    download: {
      recommendedBadge: "Khuyên dùng • Bản Web Trực Tiếp (.exe)",
      downloadsUnit: "lượt tải",
      subtitle:
        "Bộ cài nhẹ {size} cho Windows 10 & 11 (64-bit). Ổn định nhất và tự khởi động Dock tin cậy khi bật máy.",
      msStoreAlt: "MS Store (Thay thế)",
      storeNoteTitle: "Lưu ý Store: ",
      storeNoteBody:
        "Bản Microsoft Store có thể cập nhật chậm hơn. Hãy dùng trình cài .exe trực tiếp ở trên.",
      copied: "Đã chép",
      copy: "Sao chép",
      quickFaq: "Câu Hỏi Thường Gặp",
    },
    changelog: {
      eyebrowPrefix: "Nhật Ký Phiên Bản • v{version}",
      titlePrefix: "Có gì mới trong v{version}.",
      added: "Mới",
      improved: "Cải thiện",
      fixed: "Đã sửa",
      withdrawnHint: "Đã thu hồi — hãy cập nhật lên v{version}",
    },
    sandbox: {
      collapseNotch: "Thu gọn Notch",
      expandNotch: "Mở rộng Notch",
      pillBtn: "Thu gọn",
      popKaraoke: "Mở Cửa Sổ Karaoke Nổi",
      genieHint: "Nhấn nút − hoặc biểu tượng VS Code trên Dock để xem hiệu ứng Genie hút vào đúng vị trí.",
      addTodoPlaceholder: "Thêm việc cần làm...",
      hint: "Bản thử tương tác — nhấn vào Notch, danh sách ghi chú hoặc biểu tượng Dock để trải nghiệm.",
    },
    support: {
      badge: "Ủng Hộ Phát Triển Độc Lập",
      freeBadge: "Cốt Lõi Miễn Phí • Không Quảng Cáo",
      headingPrefix: "Thích Wizzly?",
      headingAccent: "Mời dev ly cà phê",
      headingSuffix: "cho bản cập nhật tới.",
      body: "Mọi tính năng cốt lõi v1.0.0 và các cập nhật tiêu chuẩn sau này sẽ luôn miễn phí, không quảng cáo hay theo dõi. Bạn có thể dùng thử Wizzly Pro miễn phí 7 ngày không cần thẻ và không tự tính phí khi hết hạn.",
      commitmentTitle: "Cam Kết Phát Triển Wizzly",
      proPlannedBadge: "Wizzly Pro: Dùng thử 7 ngày",
      commit1: "Tính năng hiện tại & cập nhật chuẩn luôn miễn phí",
      commit2: "Dùng thử Pro 7 ngày (không cần thẻ, không tự trừ tiền)",
      commit3: "Không quảng cáo & 100% riêng tư cục bộ",
      commit4: "Cập nhật thường xuyên cho Windows 10 & 11",
      proSurveyHint:
        "Wizzly Pro (Miễn phí 7 ngày · Không thẻ · Không trừ tiền): Dock & Notch đa màn hình, Top Menu Bar, Window Tiling & Workspaces.",
      proSurveyCta: "Khám phá Wizzly Pro",
      chooseTier: "Chọn mức ủng hộ",
      anyAmount: "Mọi đóng góp đều trân quý",
      qrisSub: "GoPay • OVO • DANA • ShopeePay • Ngân hàng di động",
      clickQr: "Nhấn để phóng to mã QR",
      treatVia: "Ủng hộ",
      copyBinance: "Sao chép Binance Pay ID",
      copied: "Đã chép",
      copy: "Sao chép",
      internationalLabel: "Ủng Hộ Quốc Tế",
      paypalLabel: "Ủng hộ qua PayPal",
      postDownloadTitle: "Đang bắt đầu tải xuống",
      postDownloadSub: "Cảm ơn bạn đã dùng thử Wizzly v{version}!",
      coffeeTitle: "Trong lúc chờ tải, mời dev một ly cà phê nhé?",
      coffeeSub: "Ủng hộ phát triển độc lập để Wizzly tiếp tục lớn mạnh và cập nhật đều đặn.",
      starGithub: "Tặng sao GitHub",
      maybeLater: "Để sau →",
      scanTitle: "Quét để ủng hộ Wizzly",
      sendProof: "Gửi xác nhận & lời nhắn →",
    },
    bugReport: {
      badge: "Theo Dõi Lỗi Wizzly",
      heading: "Báo Cáo Lỗi Hoặc Sự Cố",
      subtitle:
        "Gặp lỗi ở Notch, Dock, Widget hoặc Spotlight? Gửi chi tiết tại đây — báo cáo sẽ đi thẳng tới bảng điều khiển của nhà phát triển.",
      successTitle: "Đã gửi báo cáo lỗi thành công!",
      successBody: "Cảm ơn bạn đã giúp Wizzly ổn định hơn. Báo cáo đã vào hàng chờ xử lý.",
      summaryLabel: "Tóm Tắt Báo Cáo",
      submitAnother: "Gửi báo cáo khác",
      titleLabel: "Tóm tắt / Tiêu đề lỗi",
      titlePlaceholder: "VD: Dock không tự hiện lại sau khi máy ngủ ở màn hình phụ",
      areaLabel: "Tính năng / Khu vực",
      appVerLabel: "Phiên bản Wizzly",
      winVerLabel: "Phiên bản Windows",
      severityLabel: "Mức độ",
      detailsLabel: "Chi tiết & các bước tái hiện lỗi",
      detailsPlaceholder: "1. Bạn đang làm gì?\n2. Điều gì đã xảy ra?\n3. Kết quả mong đợi là gì?",
      nameLabel: "Tên của bạn (Tùy chọn)",
      namePlaceholder: "Ẩn danh",
      contactLabel: "Liên hệ phản hồi (Tùy chọn)",
      privateHint: "Báo cáo được bảo mật và chỉ nhà phát triển mới xem được.",
      submitting: "Đang gửi...",
      submitBtn: "Gửi Báo Cáo Lỗi",
      tipsTitle: "Mẹo để được sửa nhanh hơn",
      tip1: "Đảm bảo bạn đang dùng bản mới nhất (v1.0.0 Direct .exe).",
      tip2: "Cho biết nếu bạn dùng nhiều màn hình hoặc tỷ lệ DPI 125%/150%/200%.",
      tip3: "Nếu bản Microsoft Store không tự chạy cùng Windows, hãy thử trình cài .exe trực tiếp.",
      helpTitle: "Cần hỗ trợ nhanh?",
      helpBody: "Xem trang hướng dẫn hoặc liên hệ qua các kênh bên dưới.",
      browseTutorials: "Xem Hướng Dẫn",
    },
    survey: {
      badge: "Khảo sát Wizzly Pro (15 Giây)",
      heading: "Chung Tay Định Hình Wizzly Pro",
      subtitle:
        "Mọi tính năng v1.0.0 và cập nhật chuẩn sẽ miễn phí mãi mãi. Chỉ tính năng nâng cao phức tạp mới dự kiến đưa vào Wizzly Pro — khởi đầu với Dock & Notch 2 màn hình giá khoảng $3.99 trọn đời (2 thiết bị).",
      flagshipLabel: "Tính năng Pro chính",
      flagshipValue: "Dock & Notch 2 Màn Hình",
      priceLabel: "Giá dự kiến",
      priceValue: "~$3.99 Trọn đời (2 Thiết bị)",
      coreLabel: "Cốt Lõi & Cập Nhật Chuẩn",
      coreValue: "Miễn Phí Mãi Mãi",
      thanksTitle: "Cảm ơn bình chọn và góp ý của bạn!",
      thanksBody: "Phản hồi của bạn giúp sắp xếp thứ tự ưu tiên và định mức giá hợp lý.",
      resubmit: "Gửi phản hồi khác",
      q1: "1. Bạn thường dùng bao nhiêu màn hình trên Windows?",
      q2: "2. Bạn cần tính năng Dock & Notch hiển thị đồng thời trên 2+ màn hình đến mức nào?",
      q3: "3. Với giấy phép trọn đời (2 thiết bị) giá khoảng $3.99, bạn thấy thế nào?",
      q4: "4. Trong 3 tính năng Pro dự kiến dưới đây, bạn mong muốn tính năng nào nhất?",
      multiSelectHint: "Có thể chọn nhiều mục",
      notesLabel: "Ý tưởng tính năng / Góp ý giá (Tùy chọn)",
      notesPlaceholder: "Chia sẻ thêm ý tưởng hoặc góp ý về giá...",
      contactLabel: "Báo cho tôi khi ra mắt (Tùy chọn)",
      contactHint: "Chỉ dùng để thông báo khi Wizzly Pro chính thức phát hành.",
      anonHint: "Ẩn danh & chỉ nhà phát triển xem được.",
      submitting: "Đang gửi...",
      submitBtn: "Gửi Khảo Sát",
    },
    about: {
      badge: "Giới thiệu Wizzly",
      heading: "Trải nghiệm desktop mượt mà, thuần bản địa cho Windows.",
      storyTitle: "Câu Chuyện & Triết Lý",
      storyP1:
        "Wizzly được Adrian phát triển độc lập nhằm mang lại không gian làm việc hiện đại và phản hồi tức thì cho Windows 10 & 11 — kết hợp Dynamic Island Notch, Liquid Dock với Genie Effect, 4 Widget Direct2D gốc và Spotlight Alt+Space.",
      storyP2:
        "Công cụ hằng ngày không nên ngốn RAM hay theo dõi người dùng. Tính năng cốt lõi v1.0.0 và cập nhật chuẩn luôn miễn phí mãi mãi.",
      p1Title: "Hiệu Năng Gốc",
      p1Body: "Xây dựng bằng Rust, Tauri 2, Win32, Direct2D & Direct3D11 cho mức RAM thấp và mượt từ 60–144Hz+.",
      p2Title: "Riêng Tư Cục Bộ",
      p2Body: "Không tài khoản, không theo dõi. Lịch sử sao chép, ghi chú và cài đặt luôn nằm trên máy Windows của bạn.",
      p3Title: "Hướng Tới Cộng Đồng",
      p3Body: "Hỗ trợ 11 ngôn ngữ tích hợp cùng bản dịch cộng đồng, theo dõi lỗi minh bạch và phát triển theo góp ý.",
      creditsTitle: "Ghi Nhận & Công Nghệ",
      lrclibSub: "Lời bài hát đồng bộ trong Notch Media và Karaoke Nổi sử dụng API công khai từ LRCLIB.",
      stackSub: "Môi trường chạy desktop Windows cốt lõi và đường ống dựng hình GPU gốc.",
      downloadCta: "Tải Wizzly v{version}",
      supportCta: "Ủng hộ phát triển",
      privacyCta: "Đọc Chính Sách Bảo Mật →",
    },
    privacyPage: {
      badge: "Chính Sách Bảo Mật",
      heading: "Chính Sách Bảo Mật Wizzly",
      updated: "Cập nhật lần cuối: Tháng 12, 2026",
      sections: [
        {
          title: "1. Ứng dụng Desktop Wizzly (Windows)",
          body: [
            "Wizzly hoạt động theo nguyên tắc local-first: không cần tài khoản, không quảng cáo và không gửi dữ liệu đo đạc về máy chủ.",
            "Lịch sử bảng nhớ tạm, ghi chú và cài đặt chỉ được lưu trong thư mục %APPDATA% trên máy của bạn.",
          ],
        },
        {
          title: "2. Kết Nối Mạng Tối Thiểu",
          body: [
            "Khi tra cứu lời bài hát, Wizzly chỉ gửi tên bài hát và nghệ sĩ tới API công khai LRCLIB (lrclib.net).",
          ],
        },
        {
          title: "3. Trang Web (wizzly.web.id)",
          body: [
            "Trang web chỉ dùng localStorage để lưu giao diện sáng/tối, ngôn ngữ, trạng thái thông báo khảo sát và bộ nhớ đệm lượt tải GitHub.",
          ],
        },
        {
          title: "4. Báo Cáo Lỗi, Khảo Sát & Liên Hệ",
          body: [
            "Dữ liệu gửi qua /bug-report và /survey lưu tại Supabase chỉ để sửa lỗi và lên kế hoạch tính năng. Yêu cầu xóa dữ liệu xin gửi tới support@wizzly.web.id.",
          ],
        },
      ],
    },
  },
};
