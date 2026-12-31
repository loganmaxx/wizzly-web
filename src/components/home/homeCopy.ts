import type { Lang } from "@/lib/i18n";
import { es, ms, tr, zhCn, zhHant } from "@/components/home/homeCopyMoreA";
import { pl, ptBr, uk, vi } from "@/components/home/homeCopyMoreB";

type Pair = [title: string, text: string];

/**
 * All text of the home page. Placeholders: {version}, {size}, {count}, {date},
 * {names}, and {store}, which becomes the Microsoft Store link.
 */
export interface HomeCopy {
  nav: {
    label: string;
    menu: string;
    language: string;
    preview: string;
    features: string;
    releases: string;
    guide: string;
    bug: string;
    support: string;
    download: string;
  };
  hero: {
    badge: string;
    badgeLink: string;
    downloads: string;
    title: string;
    titleAnd: string;
    titleFor: string;
    intro: string;
    cta: string;
    ctaStore: string;
    storeRecommended: string;
    plans: string;
  };
  notch: {
    label: string;
    /** Music, focus timer, file from the phone. */
    tabs: [string, string, string];
    alts: [string, string, string];
    habitAlt: string;
    wallpaperAlt: string;
  };
  proof: {
    downloadsLabel: string;
    sizeValue: string;
    sizeLabel: string;
    ramValue: string;
    ramLabel: string;
    langsValue: string;
    langsLabel: string;
  };
  features: {
    title: string;
    subtitle: string;
    dock: Pair;
    dockModes: [string, string];
    glass: {
      title: string;
      text: string;
      styles: [string, string, string];
      sampleTitle: string;
      sampleSub: string;
      note: string;
    };
    ai: {
      title: string;
      text: string;
      prompt: string;
      reply: string;
      shortcut: string;
      note: string;
    };
    pets: Pair;
    navCard: {
      title: string;
      text: string;
      modes: [string, string, string];
      curveHint: string;
      arcHint: string;
    };
    spotlight: Pair;
    app: string;
    sum: string;
    more: Pair[];
  };
  ram: {
    title: string;
    intro: string;
    idle: string;
    total: string;
    screens: string;
    screen: string;
    screenNote: string;
  };
  plans: {
    title: string;
    intro: [string, string];
    feature: string;
    forever: string;
    once: string;
    /** `true` and `false` become a check mark and a dash. */
    rows: [name: string, free: string | boolean, pro: string | boolean][];
    yes: string;
    no: string;
    buy: string;
    guarantee: Pair[];
    keyProblem: string;
    keyGuide: string;
  };
  requirements: { title: string; items: Pair[] };
  download: {
    title: string;
    intro: string;
    webCta: string;
    storeCta: string;
    meta: string;
    downloads: string;
    checksum: string;
    copy: string;
    copied: string;
    shaCard: {
      versionLabel: string;
      sizeLabel: string;
      downloadsLabel: string;
      downloadsValue: string;
      guideTitle: string;
      guideIntro: string;
      step1: string;
      step2: string;
      step3: string;
      cmdAlt: string;
      copyCmd: string;
    };
    faqTitle: string;
    faq: Pair[];
    guide: string;
  };
  releases: {
    title: string;
    released: string;
    hint: string;
    withdrawn: string;
    versions: string;
    kinds: string;
    added: string;
    changed: string;
    fixed: string;
    more: string;
  };
  donate: {
    title: string;
    intro: string;
    amounts: string;
    copyId: string;
    copied: string;
    proof: string;
    wallTitle: string;
    wallHint: string;
    thanks: string;
    thanksAll: string;
  };
  footer: {
    about: string;
    product: string;
    help: string;
    info: string;
    survey: string;
    supportWizzly: string;
    aboutLink: string;
    privacy: string;
    terms: string;
    contact: string;
  };
}

const id: HomeCopy = {
  nav: {
    label: "Menu utama",
    menu: "Menu",
    language: "Bahasa",
    preview: "Pratinjau",
    features: "Fitur",
    releases: "Rilis",
    guide: "Panduan",
    bug: "Lapor bug",
    support: "Dukung",
    download: "Unduh",
  },
  hero: {
    badge: "v1.1.0 tanpa WebView2",
    badgeLink: "Lihat yang baru",
    downloads: "unduhan",
    title: "Notch dan Dock untuk Windows",
    titleAnd: "dan",
    titleFor: "untuk Windows",
    intro: "Lagu, timer lilin, widget kaca, AI, dan file dari HP selalu dekat dengan kursormu. Gratis untuk Windows 10 & 11.",
    cta: "Unduh Sekarang (.exe)",
    ctaStore: "Microsoft Store",
    storeRecommended: "Rekomendasi",
    plans: "Free vs Pro",
  },
  notch: {
    label: "Isi Notch",
    tabs: ["Musik", "Timer fokus", "File dari HP"],
    alts: [
      "Notch menampilkan lagu dan liriknya",
      "Notch menampilkan timer fokus dengan lilin",
      "Notch memberi tahu ada foto masuk dari HP",
    ],
    habitAlt: "Widget kebiasaan dengan kucing piksel",
    wallpaperAlt: "Desktop Windows dengan maskot kucing Wizzly",
  },
  proof: {
    downloadsLabel: "Kali diunduh di GitHub",
    sizeValue: "9,0 MB",
    sizeLabel: "100% Native Rust · Tanpa WebView2",
    ramValue: "54–85 MB",
    ramLabel: "RAM aktif terukur di Task Manager",
    langsValue: "11 Bahasa",
    langsLabel: "Gratis untuk Windows 10 & 11",
  },
  features: {
    title: "Satu aplikasi, satu bahasa desain",
    subtitle:
      "Dari Dock, Dynamic Island, kaca Liquid Glass, AI dengan API key sendiri, sampai widget desktop — semuanya digambar native dengan Rust.",
    dock: [
      "Dock yang mengikuti kursor",
      "Pilih Dock klasik yang gratis selamanya, atau rakit pulau sendiri dengan modul Musik, Jam, Agenda, Lilin Fokus, dan Kamar Mini Hewan di Dock Pro.",
    ],
    dockModes: ["Dock Biasa (Gratis)", "Dock Pro (Modular)"],
    glass: {
      title: "Liquid Glass di semua bagian",
      text: "Pilih gaya kaca sekali, lalu Dock, Control Center, Spotlight, Launchpad, Alt + Tab, sampai widget desktop ikut menyatu.",
      styles: ["Liquid", "Frosted", "Matte"],
      sampleTitle: "Control Center",
      sampleSub: "Wi-Fi · Suara · Kecerahan",
      note: "Panel & widget berjalan di Windows 10 & 11 · live blur Dock optimal di Windows 11 · tanpa rekam layar terus-menerus.",
    },
    ai: {
      title: "Wizzly AI pakai API key sendiri",
      text: "Tanya AI langsung dari Notch, Popup Chat, atau Spotlight — tanpa langganan bulanan. Mendukung Gemini, OpenAI, Anthropic, OpenRouter, DeepSeek, hingga Ollama lokal.",
      prompt: "Ringkas catatan rapat ini jadi 3 poin utama",
      reply: "1. Rilis v1.1.0 native Rust · 2. Promo Pro Rp 39.000 · 3. Uji paket Microsoft Store",
      shortcut: "Ctrl + Alt + Space",
      note: "Key disimpan terenkripsi di Windows Credential Manager — dikirim langsung ke penyedia pilihanmu, tanpa server perantara.",
    },
    pets: [
      "Hewan yang tumbuh dari kebiasaanmu",
      "Telurnya menetas setelah 3 hari aktif. Tidak pernah sakit atau mati, tanpa koin, dan bisa ikut jalan-jalan di atas Dock Pro.",
    ],
    navCard: {
      title: "Spotlight & Alt + Tab baru",
      text: "Cari aplikasi, file, kurs, pengaturan Windows, atau pindah jendela dengan gaya Lengkung & Busur.",
      modes: ["Spotlight", "Lengkung", "Busur"],
      curveHint: "Alt + Tab Lengkung — pratinjau besar di tengah",
      arcHint: "Alt + Tab Busur — ikon memutar dari notch, paling ringan",
    },
    spotlight: ["Cari apa saja dengan Spotlight", "Aplikasi, file, pengaturan Windows, konversi mata uang, sampai tanya AI"],
    app: "Aplikasi",
    sum: "Hitungan",
    more: [
      [
        "13+ widget tarik bebas & jam kaca",
        "Ubah ukuran widget berbasis grid (Foto Instan, Kalender, Cuaca, Workspace, Agenda Kerja) plus jam besar kaca di wallpaper",
      ],
      [
        "Control Center kotak bebas",
        "Seret dan ubah ukuran kotak Wi-Fi, Bluetooth, suara, kecerahan, dan agenda sesuka hati",
      ],
      [
        "Alt + Tab Busur & Lengkung",
        "Pengganti Alt + Tab bawaan Windows yang ringan — melengkung di tengah layar atau keluar dari notch",
      ],
      [
        "Lirik layar penuh & animasi notch",
        "Lirik layar penuh gaya Sampul & Poster per kata, plus Mata Wizzly, Hewan Piksel, dan Langit Hidup di notch",
      ],
      [
        "Wizzly Drop & Screen OCR offline",
        "Kirim foto, video, dan file HP ↔ PC lewat Wi-Fi lokal, serta salin teks dari gambar atau video tanpa internet",
      ],
      [
        "Riwayat salinan & jadwal sholat",
        "Simpan teks, tautan, dan gambar yang pernah disalin, ditambah pengingat waktu sholat dan audio adzan gratis",
      ],
    ],
  },
  ram: {
    title: "Berapa RAM yang dipakai?",
    intro: "Hasil ukur Wizzly 1.1 di laptop Intel i3 dengan RAM 8 GB dan layar Full HD",
    idle: "Angka di Task Manager saat dipakai harian dengan Notch, Top Bar & 2–3 widget (bisa turun ke 6–28 MB saat idle)",
    total:
      "Total sekitar {total} MB yang dipesan ({share}% dari RAM 8 GB), bisa sedikit berbeda tergantung panel dan widget yang kamu buka.",
    screens: "Pemakaian bisa berbeda tiap resolusi",
    screen: "Sekitar {size} MB",
    screenNote:
      "untuk satu tampilan penuh di layar {screen} berdasarkan jumlah piksel. Pemakaian aktual bisa berbeda di tiap perangkat.",
  },
  plans: {
    title: "Free atau Pro?",
    intro: ["Fitur intinya gratis selamanya.", "Pro bisa dicoba 7 hari tanpa kartu kredit."],
    feature: "Fitur",
    forever: "Selamanya",
    once: "Sekali bayar, 2\u00a0PC",
    rows: [
      ["Notch, Dock, Spotlight, dan Alt + Tab", true, true],
      ["Liquid Glass & Control Center kotak bebas", true, true],
      ["Wizzly Drop (HP ↔ PC) & Screen OCR offline", true, true],
      ["Musik, lirik per kata & layar penuh", "Gaya Sampul", "Sampul + Poster"],
      ["Wizzly AI (API key sendiri / Ollama)", "1 profil (Notch, Chat, Spotlight)", "Multi-profil, Monitor AI & preset"],
      ["Widget desktop tarik bebas", "12 widget", "14 widget (+ Agenda Kerja & Monitor AI)"],
      ["Hewan kebiasaan & Widget Foto", "3 kebiasaan · Kartu & Tumpukan", "12 kebiasaan · Kamera Instan & Kenangan"],
      ["Google Calendar", "Link iCal (baca saja)", "Sinkron 2-arah"],
      ["Animasi tengah Notch", "Mata Wizzly", "+ Hewan Piksel & Langit Hidup"],
      ["Dock & Notch di multi-monitor", "Satu monitor", "Semua monitor bersamaan"],
      ["Dock Pro (pulau atur sendiri & modul)", false, true],
      ["Tema Ikut Wallpaper otomatis", false, true],
      ["Menu bar atas, Tata jendela & Hot Corners", false, true],
      ["Workspaces penuh & Ubah format file", false, true],
    ],
    yes: "Ada",
    no: "Tidak ada",
    buy: "Beli Pro",
    guarantee: [
      ["Sekali bayar seumur hidup", "Bukan langganan bulanan atau perpanjangan otomatis."],
      ["Berlaku 2 PC & bebas pindah", "Lepas perangkat lama langsung dari Pengaturan saat ganti PC."],
      ["Trial 7 hari tanpa kartu kredit", "Selesai masa coba? Kembali ke Free tanpa kehilangan data."],
    ],
    keyProblem: "Key Pro tidak bisa dipakai?",
    keyGuide: "Buka panduan aktivasi",
  },
  requirements: {
    title: "Bisa jalan di PC-ku?",
    items: [
      ["Windows", "Windows 10 (1903+ untuk .exe, 2004+ untuk Store) atau Windows 11 (direkomendasikan)"],
      [
        "Liquid Glass",
        "Panel, Control Center, Spotlight, Launchpad, Alt + Tab, & widget di Windows 10 & 11; live blur Dock optimal di Windows 11",
      ],
      ["Runtime", "Tidak butuh WebView2 atau runtime tambahan (100% Native Rust + Direct2D)"],
      ["Prosesor", "Intel atau AMD 64-bit (x64)"],
      ["Grafis", "DirectX 11 (GPU bawaan prosesor sudah cukup)"],
      ["RAM", "Tidak ada batas khusus (terukur 54–85 MB aktif · 6–28 MB saat idle)"],
      ["Penyimpanan", "Sekitar 25 MB"],
    ],
  },
  download: {
    title: "Coba di desktopmu",
    intro: "Gratis untuk Windows 10 dan 11 · Microsoft Store bebas SmartScreen & otomatis update",
    webCta: "Unduh via Web (.exe)",
    storeCta: "Microsoft Store",
    meta: "Versi {version}, {size}, 64-bit",
    downloads: "{count} kali diunduh dari GitHub",
    checksum: "SHA-256",
    copy: "Salin kode",
    copied: "Tersalin",
    shaCard: {
      versionLabel: "Versi",
      sizeLabel: "Ukuran installer",
      downloadsLabel: "Total unduhan",
      downloadsValue: "{count} di GitHub",
      guideTitle: "Cara cek & gunakan kode SHA-256 di Windows",
      guideIntro:
        "Kode SHA-256 berfungsi seperti “sidik jari” file. Kalau kode di PC-mu sama persis dengan kode di atas, berarti file installer Wizzly asli, utuh, dan aman dijalankan (termasuk saat muncul peringatan biru Windows SmartScreen).",
      step1: "Buka PowerShell (tekan Win lalu ketik PowerShell).",
      step2:
        "Jalankan perintah di bawah (ganti nama file jika berbeda, atau cukup tarik file .exe dari Downloads ke jendela PowerShell setelah tanda spasi):",
      step3:
        "Bandingkan hasil kolom Hash dengan kode SHA-256 di atas. Huruf besar maupun kecil dianggap sama.",
      cmdAlt: "Lebih suka Command Prompt (CMD)?",
      copyCmd: "Salin",
    },
    faqTitle: "Sering ditanyakan",
    faq: [
      [
        "Apakah Wizzly gratis?",
        "Ya, fitur intinya gratis selamanya dan tanpa iklan. Fitur Pro bisa dicoba 7 hari tanpa kartu kredit, lalu kembali ke versi gratis tanpa tagihan.",
      ],
      [
        "Pilih Microsoft Store atau .exe?",
        "Untuk kebanyakan pengguna, kami menyarankan Microsoft Store: sudah diverifikasi Microsoft, bebas peringatan Windows SmartScreen, otomatis diperbarui, dan bersih saat dihapus. Pilih installer .exe kalau kamu ingin mendapat pembaruan lebih cepat (tanpa menunggu peninjauan Store) atau memakai Windows 10 versi 1903.",
      ],
      [
        "Muncul peringatan biru saat memasang versi .exe?",
        "Itu Windows SmartScreen, yang sering muncul pada installer .exe dari pengembang indie tanpa sertifikat berbayar. Kalau ingin tanpa peringatan sama sekali, pasang saja lewat Microsoft Store. Jika tetap memakai .exe, cocokkan dulu kode SHA-256 di bagian unduhan, lalu klik More info dan Run anyway.",
      ],
      [
        "Apakah Wizzly berat atau mengganggu saat main game?",
        "Dock dan Notch bersembunyi sendiri saat game berjalan layar penuh. Sejak versi 1.1, tampilannya digambar langsung dengan Rust, jadi tidak ada lagi proses browser yang berjalan di belakang.",
      ],
      [
        "Apakah widget dan efek Genie memakan banyak RAM?",
        "Widget digambar langsung oleh Windows, tanpa membuka proses browser tambahan. Efek Genie hanya aktif saat jendela dikecilkan atau dibuka lagi.",
      ],
      [
        "Bagaimana cara kerja Liquid Glass, dan apakah khusus Windows 11?",
        "Tidak sepenuhnya. Panel seperti Control Center, Kalender, Spotlight, Launchpad, Alt + Tab, dan widget memakai mesin kaca internal Rust + Direct2D sehingga berjalan di Windows 10 dan 11. Untuk live blur kaca di belakang Dock, tampilan penuhnya dioptimalkan untuk Windows 11. Panel juga tidak merekam layar terus-menerus: latar hanya ditangkap sekali saat dibuka lalu dibuang saat ditutup agar hemat baterai dan tetap masuk screenshot (video di belakang panel tampak diam sementara selama panel terbuka).",
      ],
      [
        "Apakah Wizzly AI mengirim API key atau obrolan ke server Wizzly?",
        "Tidak. Wizzly AI memakai sistem BYOK (bawa API key sendiri untuk Gemini, OpenAI, Anthropic, OpenRouter, DeepSeek, atau jalankan lokal dengan Ollama). API key disimpan terenkripsi di Windows Credential Manager — tidak pernah masuk ke file pengaturan, log, atau server Wizzly — dan permintaan dikirim langsung ke penyedia pilihanmu.",
      ],
      [
        "Apakah Alt + Tab Wizzly aman saat main game atau membuka jendela Administrator?",
        "Ya. Saat game layar penuh atau jendela Administrator aktif, Wizzly otomatis mengembalikan ke Alt + Tab bawaan Windows agar tetap stabil dan aman. Di versi Microsoft Store, Windows meminta izin sekali untuk menampilkan pratinjau jendela (jika ditolak, yang tampil tetap ikon aplikasi).",
      ],
      [
        "Apakah data salinan dan catatan dikirim ke server?",
        "Tidak. Semuanya disimpan di PC-mu. Wizzly hanya memakai internet untuk fitur seperti lirik, cuaca, kalender yang kamu hubungkan, dan cek lisensi Pro.",
      ],
      [
        "Kenapa versi 0.1.2 berhenti berjalan?",
        "Fitur pembaruan otomatis di versi itu salah dianggap berbahaya oleh Microsoft Defender. Fitur itu sudah dihapus sejak 0.1.3, jadi cukup pasang versi terbaru.",
      ],
    ],
    guide: "Buka panduan lengkap",
  },
  releases: {
    title: "Yang baru di {version}",
    released: "Dirilis {date}.",
    hint: "Klik judulnya untuk membaca detailnya.",
    withdrawn: "Versi ini sudah ditarik, pakai yang terbaru.",
    versions: "Pilih versi",
    kinds: "Jenis perubahan",
    added: "Baru",
    changed: "Ditingkatkan",
    fixed: "Diperbaiki",
    more: "Tampilkan semua ({count})",
  },
  donate: {
    title: "Bantu Wizzly tetap dikembangkan",
    intro:
      "Wizzly dibuat oleh satu orang. Setiap traktiran membantu pembaruan berikutnya, dan fitur inti tetap gratis untuk semua orang.",
    amounts: "Pilih jumlah",
    copyId: "Salin ID",
    copied: "ID tersalin",
    proof: "Kirim bukti dan pesan",
    wallTitle: "Supporter Wall",
    wallHint: "Geser ke samping",
    thanks: "Terima kasih untuk {names}, dan pendukung lainnya.",
    thanksAll: "Terima kasih untuk semua pendukung Wizzly.",
  },
  footer: {
    about: "Dibuat oleh Adrian untuk Windows 10 dan 11. Lirik dari LRCLIB.",
    product: "Produk",
    help: "Bantuan",
    info: "Info",
    survey: "Survei Pro",
    supportWizzly: "Dukung Wizzly",
    aboutLink: "Tentang",
    privacy: "Privasi",
    terms: "Syarat",
    contact: "Kontak",
  },
};

const en: HomeCopy = {
  nav: {
    label: "Main menu",
    menu: "Menu",
    language: "Language",
    preview: "Preview",
    features: "Features",
    releases: "Releases",
    guide: "Guide",
    bug: "Report a bug",
    support: "Support",
    download: "Download",
  },
  hero: {
    badge: "v1.1.0 with no WebView2",
    badgeLink: "What's new",
    downloads: "downloads",
    title: "A Notch and Dock for Windows",
    titleAnd: "and",
    titleFor: "for Windows",
    intro: "Your music, focus candle, glass widgets, AI, and phone files, always close to your cursor. Free for Windows 10 & 11.",
    cta: "Download Now (.exe)",
    ctaStore: "Microsoft Store",
    storeRecommended: "Recommended",
    plans: "Free vs Pro",
  },
  notch: {
    label: "What the Notch shows",
    tabs: ["Music", "Focus timer", "Phone files"],
    alts: [
      "The Notch showing a song and its lyrics",
      "The Notch showing a focus timer with a candle",
      "The Notch showing a photo received from a phone",
    ],
    habitAlt: "Habit widget with a pixel cat",
    wallpaperAlt: "A Windows desktop with the Wizzly cat mascot",
  },
  proof: {
    downloadsLabel: "Downloads on GitHub",
    sizeValue: "9.0 MB",
    sizeLabel: "100% Native Rust · No WebView2",
    ramValue: "54–85 MB",
    ramLabel: "Active RAM measured in Task Manager",
    langsValue: "11 Languages",
    langsLabel: "Free for Windows 10 & 11",
  },
  features: {
    title: "One app, one design language",
    subtitle:
      "From the Dock, Dynamic Island, Liquid Glass, bring-your-own-key AI, to desktop widgets — all drawn natively in Rust.",
    dock: [
      "A Dock that follows your cursor",
      "Use the classic Dock free forever, or build modular islands with Music, Clock, Agenda, Focus Candle, and Mini Pet Room in Dock Pro.",
    ],
    dockModes: ["Classic Dock (Free)", "Dock Pro (Modular)"],
    glass: {
      title: "Liquid Glass across every surface",
      text: "Pick a glass material once and the Dock, Control Center, Spotlight, Launchpad, Alt + Tab, and desktop widgets all match.",
      styles: ["Liquid", "Frosted", "Matte"],
      sampleTitle: "Control Center",
      sampleSub: "Wi-Fi · Sound · Brightness",
      note: "Panels & widgets work on Windows 10 & 11 · live Dock blur works best on Windows 11 · no continuous screen recording.",
    },
    ai: {
      title: "Wizzly AI with your own API key",
      text: "Ask AI right from the Notch, floating chat, or Spotlight—with no monthly subscription. Works with Gemini, OpenAI, Anthropic, OpenRouter, DeepSeek, or local Ollama.",
      prompt: "Summarize these meeting notes into 3 points",
      reply: "1. Native Rust v1.1.0 launch · 2. Lifetime Pro promo · 3. Microsoft Store package check",
      shortcut: "Ctrl + Alt + Space",
      note: "Keys stay encrypted in Windows Credential Manager—sent straight to your chosen provider with no middleman server.",
    },
    pets: [
      "Pets that grow with your habits",
      "The egg hatches after 3 active days. Never gets sick or dies, no coins, and can stroll right along Dock Pro.",
    ],
    navCard: {
      title: "Spotlight & new Alt + Tab",
      text: "Search apps, files, currencies, Windows settings, or switch windows in Curve & Arc styles.",
      modes: ["Spotlight", "Curve", "Arc"],
      curveHint: "Curve Alt + Tab — large live preview in the center",
      arcHint: "Arc Alt + Tab — icons fan out from the Notch, lightest mode",
    },
    spotlight: ["Find anything with Spotlight", "Apps, files, Windows settings, currency conversion, and quick AI answers"],
    app: "App",
    sum: "Result",
    more: [
      [
        "13+ resizable widgets & glass clock",
        "Drag any widget on a clean grid (Instant Photo, Calendar, Weather, Workspace, Work Agenda) plus a refractive desktop clock",
      ],
      [
        "Freely arranged Control Center",
        "Drag and resize tiles for Wi-Fi, Bluetooth, sound, brightness, and agenda however you like",
      ],
      [
        "Arc & Curve Alt + Tab",
        "A lightweight replacement for Windows Alt + Tab—curving across the center or fanning out from the Notch",
      ],
      [
        "Full-screen lyrics & Notch animations",
        "Cover and word-by-word Poster lyrics modes, plus Wizzly Eyes, Pixel Pet, and Live Sky in the Notch",
      ],
      [
        "Wizzly Drop & offline Screen OCR",
        "Send photos, videos, and files between phone and PC over local Wi-Fi, and grab text from any screen offline",
      ],
      [
        "Clipboard history & prayer times",
        "Keep text, links, and images you copied, plus built-in prayer time reminders and Adhan audio for free",
      ],
    ],
  },
  ram: {
    title: "How much RAM does it use?",
    intro: "Measured with Wizzly 1.1 on an Intel i3 laptop with 8 GB of RAM and a Full HD screen",
    idle: "Shown in Task Manager during daily use with Notch, Top Bar & 2–3 widgets (drops to 6–28 MB when idle)",
    total:
      "About {total} MB reserved in total ({share}% of 8 GB), varying slightly with the panels and widgets you keep open.",
    screens: "Usage varies by resolution",
    screen: "About {size} MB",
    screenNote:
      "for a single {screen} frame based on pixel count. Actual Wizzly usage varies by device.",
  },
  plans: {
    title: "Free or Pro?",
    intro: ["The core features are free forever.", "Try Pro for 7 days without a credit card."],
    feature: "Feature",
    forever: "Forever",
    once: "One payment, 2\u00a0PCs",
    rows: [
      ["Notch, Dock, Spotlight, and Alt + Tab", true, true],
      ["Liquid Glass & customizable Control Center", true, true],
      ["Wizzly Drop (phone ↔ PC) & offline Screen OCR", true, true],
      ["Music, word-by-word & full-screen lyrics", "Cover mode", "Cover + Poster mode"],
      ["Wizzly AI (your own API key / Ollama)", "1 profile (Notch, Chat, Spotlight)", "Multi-profile, AI Monitor & presets"],
      ["Resizable desktop widgets", "12 widgets", "14 widgets (+ Work Agenda & AI Monitor)"],
      ["Habit pets & Photo widget", "3 habits · Card & Stack", "12 habits · Instant Camera & Memories"],
      ["Google Calendar", "iCal link (read-only)", "Two-way Google sync"],
      ["Notch idle animations", "Wizzly Eyes", "+ Pixel Pet & Live Sky"],
      ["Dock & Notch on multiple monitors", "One monitor", "All monitors at once"],
      ["Dock Pro (modular islands & widgets)", false, true],
      ["Dynamic Wallpaper themes", false, true],
      ["Top menu bar, Window tiling & Hot Corners", false, true],
      ["Full Workspaces & File format converter", false, true],
    ],
    yes: "Included",
    no: "Not included",
    buy: "Get Pro",
    guarantee: [
      ["One-time lifetime payment", "No monthly subscription or surprise renewals."],
      ["2 PCs & easy transfers", "Deactivate an old PC right from Settings anytime."],
      ["7-day trial, no card needed", "Returns cleanly to Free with your settings intact."],
    ],
    keyProblem: "Pro key not working?",
    keyGuide: "Open the activation guide",
  },
  requirements: {
    title: "Will it run on my PC?",
    items: [
      ["Windows", "Windows 10 (1903+ for .exe, 2004+ for Store) or Windows 11 (recommended)"],
      [
        "Liquid Glass",
        "Panels, Control Center, Spotlight, Launchpad, Alt + Tab, & widgets on Windows 10 & 11; live Dock blur works best on Windows 11",
      ],
      ["Runtime", "No WebView2 or extra runtime required (100% Native Rust + Direct2D)"],
      ["Processor", "64-bit Intel or AMD (x64)"],
      ["Graphics", "DirectX 11 (integrated graphics are enough)"],
      ["Memory", "No set minimum (54–85 MB active · 6–28 MB when lightly idle)"],
      ["Storage", "About 25 MB"],
    ],
  },
  download: {
    title: "Try it on your desktop",
    intro: "Free for Windows 10 and 11 · Microsoft Store skips SmartScreen & auto-updates",
    webCta: "Download via Web (.exe)",
    storeCta: "Microsoft Store",
    meta: "Version {version}, {size}, 64-bit",
    downloads: "{count} downloads from GitHub",
    checksum: "SHA-256",
    copy: "Copy checksum",
    copied: "Copied",
    shaCard: {
      versionLabel: "Version",
      sizeLabel: "Installer size",
      downloadsLabel: "Total downloads",
      downloadsValue: "{count} on GitHub",
      guideTitle: "How to verify SHA-256 on Windows",
      guideIntro:
        "A SHA-256 checksum acts like a digital fingerprint. If the hash on your PC matches the one above, your Wizzly installer is authentic, complete, and safe to run (including after a Windows SmartScreen prompt).",
      step1: "Open PowerShell (press Win and type PowerShell).",
      step2:
        "Run the command below (adjust the filename if needed, or drag the downloaded .exe straight into PowerShell after a space):",
      step3:
        "Compare the Hash output with the SHA-256 value above. Uppercase and lowercase letters match the same.",
      cmdAlt: "Prefer Command Prompt (CMD)?",
      copyCmd: "Copy",
    },
    faqTitle: "Common questions",
    faq: [
      [
        "Is Wizzly free?",
        "Yes, the core features are free forever with no ads. You can try the Pro features for 7 days without a credit card. After that, Wizzly goes back to the free version with no charge.",
      ],
      [
        "Should I get the Microsoft Store or the .exe version?",
        "For most people, we recommend the Microsoft Store version: it is verified by Microsoft, skips Windows SmartScreen warnings, updates automatically, and uninstalls cleanly. Choose the .exe installer if you want the newest updates right away (without waiting for Store review) or use Windows 10 version 1903.",
      ],
      [
        "Why do I see a blue warning when installing the .exe?",
        "That is Windows SmartScreen, which often appears for .exe installers from indie developers without a paid certificate. To skip it completely, install Wizzly from the Microsoft Store. If you prefer the .exe, verify the SHA-256 checksum in the download section first, then click More info and Run anyway.",
      ],
      [
        "Is Wizzly heavy, or does it get in the way of games?",
        "The Dock and Notch hide by themselves while a game runs full screen. Since version 1.1 the interface is drawn directly with Rust, so no browser processes run in the background.",
      ],
      [
        "Do the widgets and Genie effect use a lot of RAM?",
        "Windows draws the widgets directly, without opening extra browser processes. The Genie effect only runs while a window is being minimized or restored.",
      ],
      [
        "How does Liquid Glass work, and is it Windows 11 only?",
        "Not exclusively. Panels such as Control Center, Calendar, Spotlight, Launchpad, Alt + Tab, and desktop widgets use Wizzly's own Rust + Direct2D glass engine and work on both Windows 10 and 11. Live backdrop blur behind the Dock is optimized for Windows 11. Panels never record your screen continuously: they take one snapshot when opened and drop it when closed to save battery and stay visible in screenshots (videos behind an open panel pause visually until you close it).",
      ],
      [
        "Does Wizzly AI send my API key or chats to Wizzly servers?",
        "No. Wizzly AI is BYOK (bring your own API key for Gemini, OpenAI, Anthropic, OpenRouter, DeepSeek, or run locally with Ollama). Keys are stored encrypted in Windows Credential Manager—never in settings files, logs, or Wizzly servers—and requests go straight to your chosen provider.",
      ],
      [
        "Is Wizzly Alt + Tab safe for full-screen games or Administrator windows?",
        "Yes. Whenever a full-screen game or an Administrator window is active, Wizzly automatically hands Alt + Tab back to Windows for stability and security. On the Microsoft Store build, Windows asks once for permission to show live window previews (if declined, app icons are shown instead).",
      ],
      [
        "Are my clipboard and notes sent to a server?",
        "No. Everything is stored on your PC. Wizzly only uses the internet for features like lyrics, weather, calendars you connect, and the Pro license check.",
      ],
      [
        "Why did version 0.1.2 stop working?",
        "Microsoft Defender wrongly flagged that version's automatic updater as harmful. It has been removed since 0.1.3, so just install the latest version.",
      ],
    ],
    guide: "Open the full guide",
  },
  releases: {
    title: "What's new in {version}",
    released: "Released {date}.",
    hint: "Click a title to read the details.",
    withdrawn: "This version was withdrawn. Please use the latest one.",
    versions: "Choose a version",
    kinds: "Type of change",
    added: "New",
    changed: "Improved",
    fixed: "Fixed",
    more: "Show all ({count})",
  },
  donate: {
    title: "Help keep Wizzly going",
    intro:
      "One person makes Wizzly. Every coffee helps with the next update, and the core features stay free for everyone.",
    amounts: "Choose an amount",
    copyId: "Copy ID",
    copied: "ID copied",
    proof: "Send proof and a message",
    wallTitle: "Supporter Wall",
    wallHint: "Scroll sideways",
    thanks: "Thanks to {names}, and everyone else who has supported Wizzly.",
    thanksAll: "Thanks to everyone who has supported Wizzly.",
  },
  footer: {
    about: "Made by Adrian for Windows 10 and 11. Lyrics from LRCLIB.",
    product: "Product",
    help: "Help",
    info: "Info",
    survey: "Pro survey",
    supportWizzly: "Support Wizzly",
    aboutLink: "About",
    privacy: "Privacy",
    terms: "Terms",
    contact: "Contact",
  },
};

const HOME_COPY: Record<Lang, HomeCopy> = {
  en,
  id,
  ms,
  tr,
  "zh-cn": zhCn,
  "zh-hant": zhHant,
  es,
  "pt-br": ptBr,
  uk,
  pl,
  vi,
};

export function getHomeCopy(lang: Lang): HomeCopy {
  return HOME_COPY[lang] ?? en;
}

export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
