import type { TutorialItem } from "@/data/tutorialTypes";

export const V110_GUIDES_A: TutorialItem[] = [
  {
    id: "backup-migration-languages",
    slug: "backup-migration-languages",
    category: "getting-started",
    tier: "free",
    updatedAt: "v1.1.0",
    title: {
      en: "Backup Settings (.json), Store ↔ .exe Migration & Languages",
      id: "Backup Pengaturan (.json), Migrasi Store ↔ .exe & Bahasa",
    },
    summary: {
      en: "Export all Dock, widget, theme, and Workspace data to one JSON file, migrate smoothly between Microsoft Store and .exe, or import custom locales.",
      id: "Simpan seluruh pengaturan Dock, widget, tema, dan Workspace ke satu file JSON, pindah mulus antara Microsoft Store dan .exe, atau impor bahasa kustom.",
    },
    sections: {
      en: [
        {
          id: "backup-export",
          title: "Export & Import Full Backup",
          blocks: [
            {
              type: "paragraph",
              text: "Wizzly uses the native Windows file dialog so backups work identically on both the standalone `.exe` and **Microsoft Store (MSIX)** builds.",
            },
            {
              type: "steps",
              items: [
                "Open **Settings → System → Backup & Import Settings**.",
                "Click **Export Backup** to save `wizzly-backup-YYYY-MM-DD.json`. This includes your Dock icons, App Folders, themes, widget positions, memos, and **Workspace** data.",
                "On another PC (or after switching builds), click **Import Backup** and pick that file.",
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "API keys are never exported",
              text: "For security, Wizzly AI API keys stay encrypted inside **Windows Credential Manager** and are excluded from `.json` backups and logs.",
            },
          ],
        },
        {
          id: "store-to-exe",
          title: "Migrating from Microsoft Store to .exe",
          blocks: [
            {
              type: "paragraph",
              text: "If you switch from the Microsoft Store package to the direct `.exe` installer, export a backup first before uninstalling the Store version. Workspace data (`workspace-data.json`) is also migrated automatically when moving from Store to Web.",
            },
          ],
        },
        {
          id: "languages",
          title: "11 Built-In Languages & Custom Locales",
          blocks: [
            {
              type: "bullets",
              items: [
                "Open **Settings → Quick Setup** (or **System**) to switch between `EN`, `ID`, `MS`, `TR`, `简中`, `繁中`, `ES`, `PT-BR`, `UK`, `PL`, and `VI`.",
                "Community translation files (`locales/*.json`) can be imported from **Settings → System → Import Language File**.",
              ],
            },
          ],
        },
      ],
      id: [
        {
          id: "backup-export",
          title: "Ekspor & Impor Backup Lengkap",
          blocks: [
            {
              type: "paragraph",
              text: "Wizzly memakai dialog file native Windows sehingga proses backup 100% andal baik di versi `.exe` maupun **Microsoft Store (MSIX)**.",
            },
            {
              type: "steps",
              items: [
                "Buka **Pengaturan → Sistem → Backup & Impor Pengaturan**.",
                "Klik **Ekspor Backup** untuk menyimpan `wizzly-backup-YYYY-MM-DD.json` (mencakup ikon Dock, App Folder, tema, widget, catatan, dan data **Workspace**).",
                "Di PC lain atau setelah pindah versi, klik **Impor Backup** lalu pilih file tersebut.",
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "API key tidak pernah ikut diekspor",
              text: "Demi keamanan, API key Wizzly AI hanya disimpan terenkripsi di **Windows Credential Manager** dan tidak pernah masuk ke file backup `.json` maupun log.",
            },
          ],
        },
        {
          id: "store-to-exe",
          title: "Migrasi dari Microsoft Store ke .exe",
          blocks: [
            {
              type: "paragraph",
              text: "Saat berpindah dari Microsoft Store ke installer `.exe` langsung, ekspor backup terlebih dahulu sebelum menghapus versi Store. Data `workspace-data.json` juga dimigrasikan otomatis saat berpindah ke versi Web.",
            },
          ],
        },
        {
          id: "languages",
          title: "11 Bahasa Bawaan & File Bahasa Komunitas",
          blocks: [
            {
              type: "bullets",
              items: [
                "Buka **Pengaturan → Quick Setup** atau **Sistem** untuk memilih `EN`, `ID`, `MS`, `TR`, `简中`, `繁中`, `ES`, `PT-BR`, `UK`, `PL`, atau `VI`.",
                "File terjemahan komunitas (`locales/*.json`) bisa diimpor lewat **Pengaturan → Sistem → Impor File Bahasa**.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "liquid-glass-guide",
    slug: "liquid-glass-guide",
    category: "dock",
    tier: "free",
    updatedAt: "v1.1.0",
    title: {
      en: "Liquid Glass: Windows 10 vs Windows 11 & Material Styles",
      id: "Liquid Glass: Windows 10 vs Windows 11 & Pilihan Gaya Kaca",
    },
    summary: {
      en: "How Wizzly's Direct2D glass engine works across Windows 10 and 11, choosing Liquid, Frosted, Matte, or Classic, and why it never records your screen.",
      id: "Cara kerja mesin kaca Direct2D Wizzly di Windows 10 & 11, pilihan Liquid, Frosted, Matte, atau Classic, serta alasan hemat baterai tanpa rekam layar.",
    },
    sections: {
      en: [
        {
          id: "os-support",
          title: "Windows 10 vs Windows 11 Compatibility",
          blocks: [
            {
              type: "paragraph",
              text: "Liquid Glass is **not** strictly limited to Windows 11. Panels use Wizzly's own Rust + Direct2D glass renderer, while live backdrop blur behind the Dock uses Windows composition APIs.",
            },
            {
              type: "table",
              headers: ["Surface", "Windows 10 (1903+)", "Windows 11"],
              rows: [
                ["Control Center, Calendar, Spotlight, Launchpad, Alt + Tab", "Fully supported", "Fully supported"],
                ["Desktop widgets & glass wallpaper clock", "Fully supported", "Fully supported"],
                ["Live backdrop blur behind Dock", "Frosted / fallback mode", "Optimal (`HostBackdropBrush`)"],
              ],
            },
          ],
        },
        {
          id: "styles",
          title: "Choosing a Glass Material",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Liquid:** Refracts the background around panel edges and tiles while keeping dark glass legible over white windows.",
                "**Frosted:** Soft blurred translucency across the full panel.",
                "**Matte:** Nearly solid tinted surface for maximum readability and low contrast distractions.",
                "**Classic:** Traditional Wizzly styling without refraction.",
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "No continuous screen recording",
              text: "Panels capture **one snapshot** when opened and discard it when closed. This saves battery, keeps Wizzly visible in screenshots, and only visually pauses videos sitting directly behind an open panel.",
            },
          ],
        },
      ],
      id: [
        {
          id: "os-support",
          title: "Kompatibilitas Windows 10 vs Windows 11",
          blocks: [
            {
              type: "paragraph",
              text: "Liquid Glass **tidak** terbatas hanya di Windows 11. Panel Wizzly memakai mesin kaca Rust + Direct2D buatan sendiri, sedangkan blur hidup di belakang Dock memakai API komposisi Windows.",
            },
            {
              type: "table",
              headers: ["Bagian", "Windows 10 (1903+)", "Windows 11"],
              rows: [
                ["Control Center, Kalender, Spotlight, Launchpad, Alt + Tab", "Didukung penuh", "Didukung penuh"],
                ["Widget desktop & jam besar kaca", "Didukung penuh", "Didukung penuh"],
                ["Blur hidup di belakang Dock", "Mode fallback / Frosted", "Optimal (`HostBackdropBrush`)"],
              ],
            },
          ],
        },
        {
          id: "styles",
          title: "Pilihan Material Kaca",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Liquid:** Membelokkan cahaya di tepi panel dan kotaknya. Kaca gelap tetap terbaca jelas di atas jendela putih.",
                "**Frosted:** Transparan buram halus di seluruh permukaan panel.",
                "**Matte:** Hampir padat dengan kontras paling tinggi untuk fokus membaca.",
                "**Classic:** Tampilan Wizzly klasik tanpa efek bias.",
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Tanpa rekaman layar terus-menerus",
              text: "Panel hanya mengambil **satu tangkapan layar** saat dibuka lalu membuangnya saat ditutup. Baterai tetap hemat, panel ikut terlihat di screenshot, dan video di belakang panel terbuka hanya tampak jeda sampai panel ditutup.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "dock-pro-app-folders",
    slug: "dock-pro-app-folders",
    category: "dock",
    tier: "pro",
    updatedAt: "v1.1.0",
    title: {
      en: "Dock Pro (Modular Islands), App Folders & Multi-Monitor",
      id: "Dock Pro (Pulau Modular), App Folders & Multi-Monitor",
    },
    summary: {
      en: "Build modular Dock islands with Music, Clocks, Agenda, Habit Mini Room, and Focus Candle, organize App Folders, and configure monitors independently.",
      id: "Susun pulau Dock modular dengan Musik, Jam, Agenda, Kamar Mini, dan Lilin Fokus, rapikan App Folder, serta atur tiap monitor secara terpisah.",
    },
    sections: {
      en: [
        {
          id: "switch-dock-pro",
          title: "Switching to Dock Pro & Arranging Islands",
          blocks: [
            {
              type: "steps",
              items: [
                "Open **Settings → Dock → Dock Type** and select **Dock Pro** (the classic Dock stays free forever and your layout is saved if a trial ends).",
                "Right-click the Dock and choose **Arrange Dock Layout**. Drag any item, clock, or status cluster anywhere across islands.",
                "Click the **dot** between icons to split into a new island, or click **+** to merge islands together. Clicks between islands pass straight through to windows behind them.",
                "Press `Esc` or right-click to finish. Works on Bottom, Left, and Right Dock positions.",
              ],
            },
          ],
        },
        {
          id: "modules",
          title: "Available Dock Pro Modules",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Music module:** Album art, track title, and artist with a mini play/prev/next card.",
                "**4 Clock styles (compact or wide):** Dot clock, Big digits, Analog (second hand pauses on battery), and World Clock synced with your widget cities.",
                "**Agenda ring:** Countdown ring to your next meeting with one-click Join.",
                "**Mini Habit Room:** Your pixel pet lives inside the Dock, walks along it when habits finish, and syncs live with the Habit widget.",
                "**Focus Candle:** The Notch focus timer directly in the Dock — click to pause/start or right-click for `15`, `25`, or `50` minutes.",
              ],
            },
          ],
        },
        {
          id: "folders-monitors",
          title: "App Folders & Per-Monitor Controls",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Create App Folders:** Drag one Dock icon onto another and pause briefly (~350 ms) until the halo locks, or right-click an icon → **New App Folder**. Running apps inside a folder appear beside it while open.",
                "**Multi-Monitor:** Under **Settings → Displays**, choose which monitors show Dock/Notch and override **Auto-Hide**, **Reserve Screen Space**, and **Icon Size** per screen.",
              ],
            },
          ],
        },
      ],
      id: [
        {
          id: "switch-dock-pro",
          title: "Mengaktifkan Dock Pro & Mengatur Pulau",
          blocks: [
            {
              type: "steps",
              items: [
                "Buka **Pengaturan → Dock → Jenis Dock**, lalu pilih **Dock Pro** (Dock klasik tetap gratis selamanya dan susunan Dock Pro tetap tersimpan jika masa coba habis).",
                "Klik kanan Dock → **Atur susunan Dock**. Seret ikon, jam, atau area status ke mana saja.",
                "Klik **titik** di antara ikon untuk memisah menjadi pulau baru, atau klik **+** untuk menggabungkan. Klik di sela antar pulau langsung tembus ke jendela di belakangnya.",
                "Tekan `Esc` atau klik kanan untuk selesai. Berlaku juga untuk posisi Dock di Kiri dan Kanan.",
              ],
            },
          ],
        },
        {
          id: "modules",
          title: "Modul yang Tersedia di Dock Pro",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Modul Musik:** Sampul album, judul, dan artis dengan kartu kontrol mini saat diklik.",
                "**4 Gaya Jam (kecil atau lebar):** Jam titik, Jam angka besar, Jam analog (jarum detik berhenti saat pakai baterai), dan Jam dunia.",
                "**Cincin Agenda:** Hitung mundur ke acara berikutnya lengkap dengan tombol Gabung.",
                "**Kamar Mini:** Hewan dari widget Kebiasaan tinggal di Dock, ikut berubah pagi/sore/malam, dan bisa berjalan di atas Dock saat semua kebiasaan selesai.",
                "**Lilin Fokus:** Timer fokus dari Notch langsung di Dock — klik untuk mulai/jeda atau klik kanan untuk memilih `15`, `25`, atau `50` menit.",
              ],
            },
          ],
        },
        {
          id: "folders-monitors",
          title: "App Folder & Kontrol Per-Monitor",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Membuat App Folder:** Seret satu ikon Dock ke atas ikon lain lalu tahan sebentar (~350 ms) sampai halo terkunci, atau klik kanan → **App Folder Baru**. Aplikasi dari dalam folder muncul di sampingnya selama sedang terbuka.",
                "**Multi-Monitor:** Di **Pengaturan → Displays**, pilih monitor mana yang menampilkan Dock/Notch serta atur **Auto-Hide**, **Reserve Screen Space**, dan **Ukuran Ikon** berbeda per layar.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "wizzly-drop-guide",
    slug: "wizzly-drop-guide",
    category: "notch",
    tier: "free",
    updatedAt: "v1.1.0",
    title: {
      en: "Wizzly Drop: Transfer Files Between Phone & PC Over Wi-Fi",
      id: "Wizzly Drop: Kirim File HP ↔ PC Lewat Wi-Fi Lokal",
    },
    summary: {
      en: "Send photos, videos, PDFs, and text directly over local Wi-Fi with zero phone app required, automatic resume on disconnects, and batch ZIP download.",
      id: "Kirim foto, video, PDF, dan teks lewat Wi-Fi lokal tanpa install aplikasi di HP, lanjut otomatis jika sinyal putus, dan unduh massal sebagai ZIP.",
    },
    sections: {
      en: [
        {
          id: "how-to-connect",
          title: "Sending & Receiving Files",
          blocks: [
            {
              type: "steps",
              items: [
                "Connect both your PC and phone to the **same Wi-Fi network**.",
                "Open the **Drop** tab in the Notch and scan the QR code with your phone camera (no mobile app needed).",
                "Send files from your phone — one segmented ring groups photos, videos, PDFs, documents, and text cleanly.",
                "Sending more than 4 files at once places them neatly into one folder inside **Downloads** with a single Notch notification.",
              ],
            },
          ],
        },
        {
          id: "reliability",
          title: "Pause, Resume & PC → Phone Sharing",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Pause & Auto-Resume:** Transfers can be paused, canceled, or retried. If Wi-Fi drops briefly, transfers resume from where they stopped.",
                "**PC → Phone:** Photos preview directly on the card (tap to view full screen or swipe), videos stream without downloading first, text can be copied, and multiple files can be saved as one **ZIP**.",
                "**Privacy:** File paths on your laptop are never exposed to the phone, and nothing leaves your local network.",
              ],
            },
          ],
        },
      ],
      id: [
        {
          id: "how-to-connect",
          title: "Cara Menghubungkan & Mengirim File",
          blocks: [
            {
              type: "steps",
              items: [
                "Pastikan laptop dan HP terhubung ke **jaringan Wi-Fi yang sama**.",
                "Buka tab **Drop** di Notch lalu pindai kode QR memakai kamera HP (tanpa perlu install aplikasi di HP).",
                "Pilih file dari HP — satu cincin progres otomatis membagi kategori foto, video, PDF, dokumen, dan teks.",
                "Jika mengirim lebih dari 4 file sekaligus, Wizzly merapikannya ke satu folder di **Downloads** dengan satu notifikasi saja.",
              ],
            },
          ],
        },
        {
          id: "reliability",
          title: "Jeda, Lanjut Otomatis & Kirim Balik ke HP",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Jeda & Resume:** Kiriman bisa dijeda, dibatalkan, atau dicoba ulang. Jika Wi-Fi sempat putus, transfer lanjut sendiri dari titik terakhir.",
                "**Laptop → HP:** Foto langsung tampil di kartu (ketuk untuk layar penuh atau geser), video bisa diputar tanpa diunduh dulu, teks bisa disalin, dan semua file bisa disimpan sekaligus sebagai **ZIP**.",
                "**Privasi Lokal:** Lokasi folder di laptop tidak ikut terkirim ke HP, dan file tidak melewati server internet.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "fullscreen-lyrics-notch-idle",
    slug: "fullscreen-lyrics-notch-idle",
    category: "notch",
    tier: "mixed",
    updatedAt: "v1.1.0",
    title: {
      en: "Fullscreen Lyrics (Cover & Poster), Idle Notch & Corner Toast",
      id: "Lirik Layar Penuh (Sampul/Poster), Animasi Notch & Corner Toast",
    },
    summary: {
      en: "Launch immersive word-by-word lyrics, customize the 3-slot idle Notch (Wizzly Eyes, Pixel Pet, Live Sky), and pick between Notch alerts or Corner Toast.",
      id: "Buka lirik layar penuh per kata, atur 3 slot tampilan Notch saat diam (Mata Wizzly, Hewan Piksel, Langit Hidup), dan pilih posisi notifikasi.",
    },
    sections: {
      en: [
        {
          id: "fullscreen-lyrics",
          title: "Fullscreen Lyrics Controls",
          blocks: [
            {
              type: "paragraph",
              text: "Click the fullscreen lyrics button inside the **Notch**, the lyrics window, or the corner of the **Dock Pro** music card. Wizzly keeps the screen awake while music plays.",
            },
            {
              type: "table",
              headers: ["Key / Style", "Description", "Tier"],
              rows: [
                ["`1` · Cover", "Album cover on the left, synced line-by-line lyrics on the right", "Free"],
                ["`2` · Poster", "Each word animates dynamically like a kinetic poster using album colors", "Pro"],
                ["`Space`", "Pause / resume playback (pausing turns the screen into a clean clock)", "Free"],
                ["`Esc`", "Exit fullscreen lyrics", "Free"],
              ],
            },
          ],
        },
        {
          id: "idle-notch",
          title: "Idle Notch Animations (Center Slot)",
          blocks: [
            {
              type: "paragraph",
              text: "Go to **Settings → Dynamic Island → Idle Notch → Center** to pick what appears when nothing is playing:",
            },
            {
              type: "bullets",
              items: [
                "**Wizzly Eyes (Free):** Blinks, tracks your mouse cursor, smiles on hover, and falls asleep when idle.",
                "**Pixel Pet (Pro):** A small cat that sits, walks, and naps inside the Notch.",
                "**Live Sky (Pro):** Matches your local time and weather (sun, sunset, moon, stars, rain, snow).",
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Notch alerts vs Corner Toast",
              text: "Prefer Windows-style notifications at the bottom-right corner? Switch alert placement to **Corner Toast** in **Settings → Alerts & OSD**. You can also toggle all 11 alert categories individually.",
            },
          ],
        },
      ],
      id: [
        {
          id: "fullscreen-lyrics",
          title: "Kontrol Lirik Layar Penuh",
          blocks: [
            {
              type: "paragraph",
              text: "Klik tombol lirik layar penuh di sebelah tombol lirik pada **Notch**, di jendela lirik, atau di pojok kartu musik **Dock Pro**. Layar tidak akan mati sendiri selama musik diputar.",
            },
            {
              type: "table",
              headers: ["Tombol / Gaya", "Fungsi", "Paket"],
              rows: [
                ["`1` · Sampul", "Sampul lagu di kiri, lirik per baris di kanan", "Gratis"],
                ["`2` · Poster", "Setiap kata bergerak menjadi satu poster dengan warna sampul lagu", "Pro"],
                ["`Space`", "Jeda / lanjut lagu (saat dijeda, berubah menjadi jam dan tanggal)", "Gratis"],
                ["`Esc`", "Keluar dari mode lirik layar penuh", "Gratis"],
              ],
            },
          ],
        },
        {
          id: "idle-notch",
          title: "Animasi di Tengah Notch (Saat Idle)",
          blocks: [
            {
              type: "paragraph",
              text: "Atur lewat **Pengaturan → Dynamic Island → Tampilan Notch Saat Idle → Tengah**:",
            },
            {
              type: "bullets",
              items: [
                "**Mata Wizzly (Gratis):** Berkedip, melirik kursor mouse, tersenyum saat didekati, dan tidur saat PC ditinggal.",
                "**Hewan Piksel (Pro):** Kucing kecil yang duduk, berjalan, dan tidur di dalam Notch.",
                "**Langit Hidup (Pro):** Latar mengikuti waktu dan cuaca lokal (matahari, senja, bintang, hujan, atau salju).",
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Pilih Notch atau Corner Toast",
              text: "Lebih suka notifikasi muncul di pojok kanan bawah? Ubah lokasi notifikasi ke **Corner Toast** di **Pengaturan → Notifikasi & OSD**. Kamu juga bisa menyalakan/mematikan 11 kategori notifikasi satu per satu.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "ocr-and-quick-convert",
    slug: "ocr-and-quick-convert",
    category: "notch",
    tier: "mixed",
    updatedAt: "v1.1.0",
    title: {
      en: "Screen OCR (Grab Text) & Notch Quick Convert",
      id: "Screen OCR (Salin Teks Layar) & Quick Convert Offline",
    },
    summary: {
      en: "Copy text straight from images, videos, or PDFs completely offline with Alt+Shift+T, and convert/compress images right inside the Notch (Pro).",
      id: "Salin teks dari gambar, video, atau PDF secara offline dengan Alt+Shift+T, serta ubah format dan kompres file langsung di Notch (Pro).",
    },
    sections: {
      en: [
        {
          id: "screen-ocr",
          title: "Screen OCR / Grab Text (100% Free & Offline)",
          blocks: [
            {
              type: "paragraph",
              text: "Uses Windows' built-in `Windows.Media.Ocr` engine with **0% idle CPU**, multi-monitor DPI support, and zero cloud uploads.",
            },
            {
              type: "steps",
              items: [
                "Press `Alt + Shift + T` (or open **Control Center → Grab Text** / type `ocr` in Spotlight).",
                "Drag a box around any text inside a video, screenshot, PDF, or locked app window.",
                "Wizzly automatically upscales small text (`< 72px`) and copies the recognized text straight to your clipboard.",
              ],
            },
          ],
        },
        {
          id: "quick-convert",
          title: "Notch Quick Convert (Wizzly Pro)",
          blocks: [
            {
              type: "paragraph",
              text: "Drop images or files onto the **Convert** tab in the Notch to convert formats (`JPG`, `PNG`, `BMP`, `WebP`) and compress completely offline.",
            },
            {
              type: "callout",
              tone: "info",
              title: "Memory-efficient streaming in v1.1.0",
              text: "Large images (e.g., 48 MP photos) are processed in chunks — converting to JPG, PNG, or BMP uses ~8 MB RAM instead of hundreds of megabytes.",
            },
          ],
        },
      ],
      id: [
        {
          id: "screen-ocr",
          title: "Screen OCR / Salin Teks (100% Gratis & Offline)",
          blocks: [
            {
              type: "paragraph",
              text: "Memakai mesin bawaan Windows (`Windows.Media.Ocr`) dengan **0% CPU saat diam**, mendukung multi-monitor DPI, dan tanpa unggah ke internet.",
            },
            {
              type: "steps",
              items: [
                "Tekan `Alt + Shift + T` (atau klik **Salin Teks** di Control Center / ketik `ocr` di Spotlight).",
                "Seret kotak pada teks di video, gambar, PDF, atau aplikasi yang tidak bisa diseleksi.",
                "Wizzly otomatis memperbesar teks kecil (`< 72px`) dan langsung menyalin hasilnya ke clipboard.",
              ],
            },
          ],
        },
        {
          id: "quick-convert",
          title: "Notch Quick Convert (Wizzly Pro)",
          blocks: [
            {
              type: "paragraph",
              text: "Seret gambar atau file ke tab **Convert** di Notch untuk mengubah format (`JPG`, `PNG`, `BMP`, `WebP`) dan kompresi langsung secara offline.",
            },
            {
              type: "callout",
              tone: "info",
              title: "Hemat RAM di v1.1.0",
              text: "Foto besar (misalnya 48 MP) kini diproses per bagian — konversi ke JPG, PNG, atau BMP hanya memakai sekitar 8 MB RAM.",
            },
          ],
        },
      ],
    },
  },
];
