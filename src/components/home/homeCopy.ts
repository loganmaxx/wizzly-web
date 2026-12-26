import type { Lang } from "@/lib/i18n";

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
    keyHelp: string;
    keyHelpLink: string;
    title: Pair;
    intro: string;
    downloads: string;
    cta: string;
    meta: string;
    store: string;
    dock: string;
  };
  numbers: { size: string; engine: string; languages: string; languagesNote: string; free: string; freeNote: string };
  preview: {
    title: string;
    tabsLabel: string;
    hint: string;
    hintWidgets: string;
    tabs: [Pair, Pair, Pair, Pair];
    lyric: Pair;
    focus: string;
    sender: string;
    message: string;
    shelf: string;
    files: [string, string, string];
    playing: string;
    notes: string;
    noteItems: [string, string, string];
    window: string;
    windowText: string;
    minimize: string;
    widgets: string;
    search: string;
    searchLabel: string;
    result: string;
    empty: string;
    emptyHint: string;
    /** Same order as SEARCH_LINKS in HomePreview: title, side note, extra keywords. */
    pages: [string, string, string][];
  };
  features: {
    title: string;
    weather: string;
    cloudy: string;
    prayer: string;
    dhuhr: string;
    asr: string;
    worldClock: string;
    system: string;
    space: string;
    widgets: Pair;
    genie: Pair;
    lyrics: Pair;
    dock: Pair;
    more: [Pair, Pair, Pair, Pair];
  };
  pro: {
    title: string;
    intro: string;
    layoutLabel: string;
    modesLabel: string;
    modes: [string, string, string, string];
    tiling: Pair;
    workspaces: Pair;
    convert: Pair;
    more: [Pair, Pair, Pair];
    trial: Pair;
    tryIt: string;
    price: string;
    steps: [string, string, string];
  };
  specs: {
    title: string;
    requirements: string;
    requirementItems: Pair[];
    privacy: string;
    privacyItems: Pair[];
    done: string;
    next: string;
    doneItems: string[];
  };
  download: {
    title: string;
    intro: string;
    meta: string;
    checksum: string;
    copy: string;
    copied: string;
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
  };
  donate: {
    title: string;
    intro: string;
    amounts: string;
    copyId: string;
    copied: string;
    proof: string;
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
    keyHelp: "Key Pro tidak bisa dipakai?",
    keyHelpLink: "Buka panduan",
    title: ["Bikin Windows", "terasa punyamu"],
    intro: "Taruh Dock di sisi yang kamu suka, pilih isi Notch, dan pasang widget yang kamu perlu saja.",
    downloads: "kali diunduh",
    cta: "Unduh gratis",
    meta: "Versi {version} untuk Windows 10 dan 11.",
    store: "Ada juga di {store}.",
    dock: "Coba Dock",
  },
  numbers: {
    size: "ukuran pemasang",
    engine: "dibuat khusus untuk Windows",
    languages: "{count} bahasa",
    languagesNote: "termasuk Indonesia",
    free: "Gratis",
    freeNote: "untuk fitur inti, tanpa iklan",
  },
  preview: {
    title: "Coba dulu di sini",
    tabsLabel: "Isi Notch",
    hint: "Klik ikon di Dock untuk membuka Spotlight atau mengecilkan jendela",
    hintWidgets: ", dan untuk menyembunyikan widget",
    tabs: [
      ["Musik dan lirik", "Lirik menyala kata demi kata."],
      ["Timer fokus", "Hitung mundur untuk kerja dan istirahat."],
      ["Notifikasi", "Pesan masuk, volume, dan Bluetooth."],
      ["Rak file", "Titip file di sini, lalu seret ke aplikasi lain."],
    ],
    lyric: ["Lampu kota pelan-pelan", "menemani pulang"],
    focus: "Fokus, sesi 2",
    sender: "Rani",
    message: "Rapatnya jadi jam 3, ya. Tempatnya sama.",
    shelf: "3 file dititipkan",
    files: ["poster.png", "laporan.pdf", "catatan.txt"],
    playing: "Sedang diputar",
    notes: "Catatan",
    noteItems: ["Pasang Wizzly", "Kirim laporan", "Beli kopi"],
    window: "Catatan rapat",
    windowText:
      "Jendela ini mengecil ke ikonnya di Dock, dan kembali ke tempat semula saat ikonnya diklik.",
    minimize: "Kecilkan",
    widgets: "Widget",
    search: "Cari, atau ketik 125000*3",
    searchLabel: "Coba Spotlight",
    result: "Hasil hitungan",
    empty: "Tidak ketemu di situs ini",
    emptyHint: "Coba kata lain",
    pages: [
      ["Unduh Wizzly", "Versi {version}", "install pasang download"],
      ["Wizzly Pro", "Coba 7 hari", "harga beli trial"],
      ["Catatan rilis", "Yang baru", "changelog versi"],
      ["Aktivasi key Pro", "Bantuan", "redeem lisensi"],
      ["Widget desktop", "10 widget", "jam kalender cuaca sholat"],
      ["Dukung Wizzly", "Donasi", "kopi qris paypal"],
      ["Lapor bug", "Bantuan", "masalah error"],
    ],
  },
  features: {
    title: "Empat hal yang langsung terasa",
    weather: "Cuaca, Jakarta",
    cloudy: "Berawan",
    prayer: "Jadwal sholat",
    dhuhr: "Dzuhur",
    asr: "Ashar",
    worldClock: "Jam dunia",
    system: "Sistem",
    space: "Spasi",
    widgets: [
      "10 widget desktop",
      "Ada juga jam, kalender, musik, catatan, kartu jam, dan Workspace. Geser ke mana saja, posisinya menempel rapi.",
    ],
    genie: [
      "Efek Genie",
      "Jendela melengkung masuk ke ikonnya. Digambar kartu grafis, jadi tetap mulus.",
    ],
    lyrics: [
      "Notch dan lirik karaoke",
      "Kontrol musik, notifikasi, timer, dan rak file. Liriknya bisa dibuat mengambang di layar.",
    ],
    dock: [
      "Dock dan Spotlight",
      "Dock di kiri, bawah, atau kanan layar. Spotlight mencari aplikasi dan file, menghitung, dan mengubah satuan.",
    ],
    more: [
      ["Wizzly Drop", "Kirim file dari HP ke PC lewat Wi-Fi, tanpa memasang aplikasi di HP."],
      ["Control Center", "Wi-Fi, Bluetooth, kecerahan, dan suara dalam satu panel yang bisa kamu susun."],
      ["Jadwal sholat", "Dihitung tanpa internet, dengan suara adzan dan metode Kemenag RI."],
      ["Riwayat salinan", "Teks, tautan, dan gambar yang pernah disalin. Yang penting bisa disematkan."],
    ],
  },
  pro: {
    title: "Butuh lebih? Coba Pro 7 hari",
    intro: "Fitur inti tetap gratis selamanya. Klik pilihan di bawah untuk melihat bedanya.",
    layoutLabel: "Pilih susunan jendela",
    modesLabel: "Pilih suasana kerja",
    modes: ["Coding", "Desain", "Game", "Rapat"],
    tiling: ["Penataan jendela", "Pilih susunan, jendela langsung menempati tempatnya."],
    workspaces: ["Workspaces", "Ganti isi Dock, tema, dan susunan jendela dengan satu klik."],
    convert: ["Ubah format file", "Seret ke Notch, pilih formatnya. Semua diproses di PC-mu."],
    more: [
      ["Beberapa monitor", "Dock dan Notch tampil bersamaan, dengan ukuran yang bisa berbeda di tiap layar."],
      ["Menu bar di atas", "Menu File sampai Help dan status PC, seperti di macOS."],
      ["Folder di Dock", "Tumpuk beberapa ikon jadi satu folder supaya Dock tetap rapi."],
    ],
    trial: [
      "Tanpa kartu kredit, tanpa tagihan saat habis",
      "Setelah 7 hari, Wizzly kembali ke versi gratis. Kalau cocok, cukup bayar sekali untuk 2 PC.",
    ],
    tryIt: "Unduh dan coba",
    price: "Lihat harga",
    steps: ["Pasang Wizzly {version}", "Buka Settings, lalu Wizzly Pro", "Klik Start 7-Day Free Trial"],
  },
  specs: {
    title: "Datamu tetap di PC",
    requirements: "Kebutuhan sistem",
    requirementItems: [
      ["Windows", "Windows 10 (1903 ke atas) atau Windows 11, 64-bit"],
      ["Komponen", "WebView2, sudah ada di Windows 11 dan terpasang otomatis di Windows 10"],
      ["Penyimpanan", "Sekitar 25 MB"],
      ["Layar", "1080p sampai 4K, bisa beberapa monitor"],
    ],
    privacy: "Privasi",
    privacyItems: [
      ["Tanpa akun dan tanpa pelacakan", "Tidak ada iklan atau kewajiban login."],
      ["Salinan dan catatan disimpan lokal", "Semuanya ada di folder PC-mu, bukan di cloud."],
      ["Notifikasi dibaca di PC saja", "Hanya untuk ditampilkan di Notch."],
      ["Internet hanya saat perlu", "Untuk cuaca, lirik, kalender pilihanmu, dan cek lisensi Pro."],
    ],
    done: "Yang sudah selesai dari roadmap",
    next: "Berikutnya di roadmap",
    doneItems: [
      "Widget jam, piringan musik, kalender, dan catatan",
      "Efek Genie dan lirik karaoke mengambang",
      "Cari file di Spotlight dan Launchpad di tombol Windows",
      "Rak file, jadwal sholat, dan penanda mikrofon atau kamera",
    ],
  },
  download: {
    title: "Unduh Wizzly",
    intro: "Gratis untuk Windows 10 dan 11.",
    meta: "Versi {version}, {size}.",
    checksum: "Kode pemeriksa file (SHA-256)",
    copy: "Salin kode",
    copied: "Tersalin",
    faqTitle: "Pertanyaan umum",
    faq: [
      [
        "Apakah Wizzly gratis?",
        "Ya, fitur intinya gratis selamanya dan tanpa iklan. Fitur Pro bisa dicoba 7 hari tanpa kartu kredit, lalu kembali ke versi gratis tanpa tagihan.",
      ],
      [
        "Pilih .exe atau Microsoft Store?",
        "Kami menyarankan .exe. Pembaruannya lebih cepat dan Dock muncul otomatis saat PC dinyalakan. Versi Store menunggu peninjauan Microsoft dulu.",
      ],
      [
        "Muncul peringatan biru saat memasang?",
        "Itu Windows SmartScreen, yang sering muncul untuk aplikasi dari pembuat kecil tanpa sertifikat berbayar. Cocokkan dulu kode pemeriksa file di atas, lalu klik More info dan Run anyway.",
      ],
      [
        "Apakah Wizzly berat atau mengganggu saat main game?",
        "Dock dan Notch bersembunyi sendiri saat game berjalan layar penuh. Kalau Notch dimatikan di Settings, prosesnya ikut ditutup supaya hemat RAM.",
      ],
      [
        "Apakah widget dan efek Genie memakan banyak RAM?",
        "Widget digambar langsung oleh Windows, tanpa membuka proses browser tambahan. Efek Genie hanya aktif saat jendela dikecilkan atau dibuka lagi.",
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
  },
  donate: {
    title: "Suka pakai Wizzly? Traktir kopi",
    intro:
      "Wizzly dibuat oleh satu orang. Setiap traktiran membantu pembaruan berikutnya, dan fitur inti tetap gratis untuk semua orang.",
    amounts: "Pilih jumlah",
    copyId: "Salin ID",
    copied: "ID tersalin",
    proof: "Kirim bukti dan pesan",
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
    keyHelp: "Pro key not working?",
    keyHelpLink: "Open the guide",
    title: ["Make Windows", "feel like yours"],
    intro: "Put the Dock on the side you like, choose what the Notch shows, and add only the widgets you need.",
    downloads: "downloads",
    cta: "Download free",
    meta: "Version {version} for Windows 10 and 11.",
    store: "Also on {store}.",
    dock: "Try the Dock",
  },
  numbers: {
    size: "installer size",
    engine: "made just for Windows",
    languages: "{count} languages",
    languagesNote: "including English",
    free: "Free",
    freeNote: "for the core features, no ads",
  },
  preview: {
    title: "Try it here first",
    tabsLabel: "What the Notch shows",
    hint: "Click the Dock icons to open Spotlight or minimize the window",
    hintWidgets: ", and to hide the widgets",
    tabs: [
      ["Music and lyrics", "Lyrics light up word by word."],
      ["Focus timer", "A countdown for work and breaks."],
      ["Notifications", "New messages, volume, and Bluetooth."],
      ["File shelf", "Park files here, then drag them into another app."],
    ],
    lyric: ["City lights are slowly", "walking me home"],
    focus: "Focus, session 2",
    sender: "Rani",
    message: "The meeting moved to 3. Same place.",
    shelf: "3 files on the shelf",
    files: ["poster.png", "report.pdf", "notes.txt"],
    playing: "Now playing",
    notes: "Notes",
    noteItems: ["Install Wizzly", "Send the report", "Buy coffee"],
    window: "Meeting notes",
    windowText:
      "This window shrinks into its Dock icon, and returns to its place when you click the icon.",
    minimize: "Minimize",
    widgets: "Widgets",
    search: "Search, or type 125000*3",
    searchLabel: "Try Spotlight",
    result: "Result",
    empty: "Nothing found on this site",
    emptyHint: "Try another word",
    pages: [
      ["Download Wizzly", "Version {version}", "install setup get"],
      ["Wizzly Pro", "Try 7 days", "price buy trial"],
      ["Release notes", "What's new", "changelog version"],
      ["Activate a Pro key", "Help", "redeem license"],
      ["Desktop widgets", "10 widgets", "clock calendar weather prayer"],
      ["Support Wizzly", "Donate", "coffee qris paypal"],
      ["Report a bug", "Help", "problem error issue"],
    ],
  },
  features: {
    title: "Four things you notice right away",
    weather: "Weather, Jakarta",
    cloudy: "Cloudy",
    prayer: "Prayer times",
    dhuhr: "Dhuhr",
    asr: "Asr",
    worldClock: "World clock",
    system: "System",
    space: "Space",
    widgets: [
      "10 desktop widgets",
      "Clocks, calendar, music, notes, and Workspace are here too. Drag them anywhere and they snap into place.",
    ],
    genie: [
      "Genie effect",
      "Windows curve into their Dock icon. Your graphics card draws it, so it stays smooth.",
    ],
    lyrics: [
      "Notch and karaoke lyrics",
      "Music controls, notifications, timer, and file shelf. Lyrics can also float on your screen.",
    ],
    dock: [
      "Dock and Spotlight",
      "A Dock on the left, bottom, or right. Spotlight finds apps and files, does math, and converts units.",
    ],
    more: [
      ["Wizzly Drop", "Send files from your phone to your PC over Wi-Fi, with no app on the phone."],
      ["Control Center", "Wi-Fi, Bluetooth, brightness, and sound in one panel you can arrange."],
      ["Prayer times", "Worked out offline, with adhan audio and several calculation methods."],
      ["Clipboard history", "Text, links, and images you copied. Pin the ones that matter."],
    ],
  },
  pro: {
    title: "Need more? Try Pro for 7 days",
    intro: "The core stays free forever. Click the options below to see what Pro adds.",
    layoutLabel: "Choose a window layout",
    modesLabel: "Choose a workspace",
    modes: ["Coding", "Design", "Gaming", "Meeting"],
    tiling: ["Window tiling", "Pick a layout and your windows move into place."],
    workspaces: ["Workspaces", "Switch Dock apps, theme, and window layout in one click."],
    convert: ["Convert files", "Drop a file on the Notch and pick a format. It all happens on your PC."],
    more: [
      ["Multiple monitors", "Dock and Notch on every screen at once, with a different size on each."],
      ["Top menu bar", "Menus from File to Help plus PC status, like on macOS."],
      ["Dock folders", "Stack several icons into one folder to keep the Dock tidy."],
    ],
    trial: [
      "No credit card, no charge when it ends",
      "After 7 days, Wizzly goes back to the free version. If you like it, pay once for 2 PCs.",
    ],
    tryIt: "Download and try",
    price: "See the price",
    steps: ["Install Wizzly {version}", "Open Settings, then Wizzly Pro", "Click Start 7-Day Free Trial"],
  },
  specs: {
    title: "Your data stays on your PC",
    requirements: "System requirements",
    requirementItems: [
      ["Windows", "Windows 10 (1903 or later) or Windows 11, 64-bit"],
      ["Component", "WebView2, built into Windows 11 and installed for you on Windows 10"],
      ["Storage", "About 25 MB"],
      ["Display", "1080p to 4K, multiple monitors supported"],
    ],
    privacy: "Privacy",
    privacyItems: [
      ["No account and no tracking", "No ads, and nothing to sign in to."],
      ["Clipboard and notes stay local", "Everything is in a folder on your PC, not in the cloud."],
      ["Notifications are read on your PC only", "Just to show them in the Notch."],
      ["Internet only when needed", "For weather, lyrics, calendars you add, and the Pro license check."],
    ],
    done: "Done on the roadmap",
    next: "Next on the roadmap",
    doneItems: [
      "Clock, vinyl, calendar, and notes widgets",
      "Genie effect and floating karaoke lyrics",
      "File search in Spotlight and Launchpad on the Windows key",
      "File shelf, prayer times, and microphone or camera indicator",
    ],
  },
  download: {
    title: "Download Wizzly",
    intro: "Free for Windows 10 and 11.",
    meta: "Version {version}, {size}.",
    checksum: "File checksum (SHA-256)",
    copy: "Copy checksum",
    copied: "Copied",
    faqTitle: "Common questions",
    faq: [
      [
        "Is Wizzly free?",
        "Yes, the core features are free forever with no ads. You can try the Pro features for 7 days without a credit card. After that, Wizzly goes back to the free version with no charge.",
      ],
      [
        "Should I get the .exe or the Microsoft Store version?",
        "We recommend the .exe. It gets updates sooner, and the Dock opens by itself when your PC starts. The Store version has to wait for Microsoft's review.",
      ],
      [
        "Why do I see a blue warning when installing?",
        "That is Windows SmartScreen. It often appears for apps from small developers without a paid certificate. Compare the file checksum above first, then click More info and Run anyway.",
      ],
      [
        "Is Wizzly heavy, or does it get in the way of games?",
        "The Dock and Notch hide by themselves while a game runs full screen. If you turn the Notch off in Settings, its process closes too, which saves RAM.",
      ],
      [
        "Do the widgets and Genie effect use a lot of RAM?",
        "Windows draws the widgets directly, without opening extra browser processes. The Genie effect only runs while a window is being minimized or restored.",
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
    title: "What's new in {version}",
    released: "Released {date}.",
    hint: "Click a title to read the details.",
    withdrawn: "This version was withdrawn. Please use the latest one.",
    versions: "Choose a version",
    kinds: "Type of change",
    added: "New",
    changed: "Improved",
    fixed: "Fixed",
  },
  donate: {
    title: "Enjoying Wizzly? Buy me a coffee",
    intro:
      "One person makes Wizzly. Every coffee helps with the next update, and the core features stay free for everyone.",
    amounts: "Choose an amount",
    copyId: "Copy ID",
    copied: "ID copied",
    proof: "Send proof and a message",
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

/** Languages without their own text yet fall back to English. */
const HOME_COPY: Partial<Record<Lang, HomeCopy>> = { en, id };

export function getHomeCopy(lang: Lang): HomeCopy {
  return HOME_COPY[lang] ?? en;
}

export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
