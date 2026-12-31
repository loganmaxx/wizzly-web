import type { TutorialItem } from "@/data/tutorialTypes";

export const V110_GUIDES_B: TutorialItem[] = [
  {
    id: "widgets-v110-habit-photo-agenda",
    slug: "widgets-v110-habit-photo-agenda",
    category: "widgets",
    tier: "mixed",
    updatedAt: "v1.1.0",
    title: {
      en: "Habit Pets, Photo Widget, Work Agenda & Free-Resize Clock",
      id: "Widget Kebiasaan, Foto, Agenda Kerja & Jam Besar Kaca",
    },
    summary: {
      en: "Resize every card widget freely on a grid, add 8-bit Habit pets, instant camera Photo frames, Work Agenda (Pro), and glass wallpaper clocks.",
      id: "Tarik ukuran semua widget bebas di desktop, pasang hewan piksel Kebiasaan, bingkai Foto, Agenda Kerja (Pro), dan jam besar kaca.",
    },
    sections: {
      en: [
        {
          id: "quick-add-resize",
          title: "Quick Add, Free Resize & Theme Sync",
          blocks: [
            {
              type: "steps",
              items: [
                "Right-click any existing widget or empty Dock area to open the **Quick Widget Picker** (one click adds, click again removes, with an **Undo** button after deleting).",
                "Drag any edge or corner of a card widget — content adapts automatically from compact to wide layouts without scaling fonts awkwardly.",
                "Right-click a widget to toggle **Lock Position** (prevents accidental dragging) or **Follow Theme** (uses the same glass, edge glow, and accent as the Dock).",
              ],
            },
          ],
        },
        {
          id: "new-widgets",
          title: "New v1.1.0 Widgets",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Habit Widget:** Pixel pet hatches after 3 active days (Cat, Panda, Rabbit, Frog, Penguin, or Wizzly). Never dies, no coins. Free: 3 habits · Pro: up to 12 habits, choose pet, auto-check from water/focus sessions.",
                "**Photo Widget:** Card & Stack styles (Free); Instant Camera, Photobooth, **Memories**, and up to 3 photo widgets (Pro). Skips undownloaded OneDrive files to save mobile data.",
                "**Work Agenda (Pro):** Next meeting countdown + Join button (Zoom/Meet/Teams), Timeline view with one-click copy of free gaps, and Work Week overview.",
                "**Large Glass Clock:** Hover the big wallpaper clock and drag its handles to resize/move; refracts the wallpaper cleanly and snaps to center.",
              ],
            },
          ],
        },
      ],
      id: [
        {
          id: "quick-add-resize",
          title: "Tambah Cepat, Ukuran Bebas & Ikut Tema",
          blocks: [
            {
              type: "steps",
              items: [
                "Klik kanan widget mana pun atau bagian kosong Dock untuk membuka **panel tambah widget cepat** (sekali klik terpasang, klik lagi lepas, tersedia tombol **Batalkan** setelah menghapus).",
                "Tarik sisi atau sudut widget — isinya menyesuaikan ukuran kotak secara otomatis tanpa membuat teks membesar aneh.",
                "Klik kanan widget untuk menyalakan **Kunci Posisi** (agar tidak tergeser tidak sengaja) atau **Ikut Tema** (kaca, tepi, dan aksen seragam dengan Dock).",
              ],
            },
          ],
        },
        {
          id: "new-widgets",
          title: "Widget Baru di v1.1.0",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Widget Kebiasaan:** Telur menetas di hari aktif ke-3 (Kucing, Panda, Kelinci, Katak, Pinguin, atau Wizzly). Tidak pernah sakit/mati, tanpa koin. Gratis: 3 kebiasaan · Pro: sampai 12, bebas pilih hewan, centang otomatis dari minum/fokus.",
                "**Widget Foto:** Gaya Kartu & Tumpukan (Gratis); Kamera Instan, Photobooth, **Kenangan**, dan sampai 3 widget berbeda (Pro). Melewati file OneDrive yang belum terunduh supaya hemat kuota.",
                "**Agenda Kerja (Pro):** Hitung mundur acara + tombol Gabung (Zoom/Meet/Teams), Garis Waktu dengan salin jeda kosong 1 klik, serta ringkasan Minggu Kerja.",
                "**Jam Besar Kaca:** Arahkan mouse ke jam wallpaper lalu tarik pegangan sudut/samping untuk membesarkan atau memindahkan. Angkanya membiaskan wallpaper dan otomatis menempel ke tengah.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "control-center-customizer",
    slug: "control-center-customizer",
    category: "widgets",
    tier: "free",
    updatedAt: "v1.1.0",
    title: {
      en: "Customizable Control Center & Multi-Monitor Brightness",
      id: "Control Center Susun Bebas & Kecerahan Multi-Monitor",
    },
    summary: {
      en: "Rearrange and resize every tile inside the Liquid Glass Control Center, control Mobile Hotspot & Night Light, and adjust external monitor brightness.",
      id: "Seret dan ubah ukuran kotak di dalam Control Center kaca, atur Mobile Hotspot & Night Light, serta kecerahan monitor eksternal (DDC/CI).",
    },
    sections: {
      en: [
        {
          id: "arrange-tiles",
          title: "Arranging & Resizing Control Center Tiles",
          blocks: [
            {
              type: "steps",
              items: [
                "Open **Control Center** from the Dock Status Pill (or Top Menu Bar / Hot Corners).",
                "Click **Edit Controls** to drag tiles around and resize them from their edge or corner — surrounding tiles move out of the way automatically.",
                "Content adapts to tile size (e.g., compact Agenda shows just the date; large Agenda lists today's events). Volume and Brightness fill the whole tile for smooth dragging.",
                "Right-click Wi-Fi, Bluetooth, Battery, Sound, or Display tiles to jump straight into details. Prefer the old layout? Switch back under **Settings → Dock & Taskbar → Dock Features → Control Center**.",
              ],
            },
          ],
        },
        {
          id: "hardware",
          title: "Hotspot, Night Light & External Monitors (DDC/CI)",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Multi-monitor brightness:** When 2+ controllable displays are connected, the Display tile shows an arrow to adjust each screen individually (WMI for laptop panels + DDC/CI for external monitors).",
                "**Network types:** LAN, Wi-Fi, USB tethering, Bluetooth tethering, and Cellular are detected accurately. Mobile Hotspot hides automatically on LAN-only PCs.",
              ],
            },
          ],
        },
      ],
      id: [
        {
          id: "arrange-tiles",
          title: "Mengatur & Mengubah Ukuran Kotak Control Center",
          blocks: [
            {
              type: "steps",
              items: [
                "Buka **Control Center** dari Status Pill di Dock (atau Top Menu Bar / Hot Corners).",
                "Klik **Atur Kontrol**, lalu seret kotak untuk memindahkan atau tarik sisi/pojok untuk mengubah ukurannya — kotak lain otomatis menyingkir.",
                "Isinya mengikuti ukuran kotak (agenda kecil hanya tanggal, besar menampilkan jadwal hari ini). Suara dan kecerahan mengisi seluruh kotaknya agar nyaman digeser.",
                "Klik kanan Wi-Fi, Bluetooth, baterai, suara, atau layar untuk membuka rincian. Ingin gaya lama? Ganti lewat **Pengaturan → Dock & Taskbar → Fitur Dock → Control Center**.",
              ],
            },
          ],
        },
        {
          id: "hardware",
          title: "Hotspot, Night Light & Kecerahan Monitor Eksternal",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Kecerahan multi-monitor:** Jika ada 2+ layar yang mendukung kontrol, kotak Layar menampilkan panah untuk mengatur tiap monitor secara terpisah (WMI + DDC/CI).",
                "**Jenis jaringan akurat:** LAN, Wi-Fi, Tethering USB, Tethering Bluetooth, dan Data Seluler dibedakan dengan benar. Tombol Hotspot otomatis disembunyikan di PC tanpa Wi-Fi.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "alt-tab-and-shortcuts",
    slug: "alt-tab-and-shortcuts",
    category: "spotlight",
    tier: "free",
    updatedAt: "v1.1.0",
    title: {
      en: "New Alt + Tab (Arc & Curve) & Global Shortcuts",
      id: "Alt + Tab Baru (Busur & Lengkung) & Pintasan Global",
    },
    summary: {
      en: "Switch windows with Arc or Curve styles, customize 9 global hotkeys with conflict detection, and understand full-screen game/Admin safety.",
      id: "Berpindah jendela dengan gaya Busur atau Lengkung, ubah 9 pintasan global dengan deteksi bentrok, dan pahami keamanan di game/Admin.",
    },
    sections: {
      en: [
        {
          id: "alt-tab-modes",
          title: "Enabling Wizzly Alt + Tab",
          blocks: [
            {
              type: "paragraph",
              text: "By default Windows Alt + Tab stays active. Switch styles under **Settings → Shortcuts**:",
            },
            {
              type: "bullets",
              items: [
                "**Arc:** App icons rotate along a lightweight arc springing out from the Notch.",
                "**Curve:** Large live preview of the selected window in the center with neighbors curved to the sides. On the **Microsoft Store** build, Windows asks once for preview permission (if declined, app icons are shown).",
                "**Controls:** Hold `Alt` and press `Tab` or `←`/`→`, `Shift + Tab` to go back, `Esc` to cancel, release `Alt` to focus.",
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Safe for games & Administrator windows",
              text: "Whenever a full-screen game or an Administrator window is active, Wizzly automatically hands `Alt + Tab` back to Windows for stability and security.",
            },
          ],
        },
        {
          id: "custom-hotkeys",
          title: "Customizing Global Shortcuts",
          blocks: [
            {
              type: "paragraph",
              text: "Open **Settings → Shortcuts** to toggle ON/OFF or re-record **9 built-in hotkeys** (Spotlight, Screen OCR, Launchpad, AI Chat Popup, Screenshot, Show Desktop, Do Not Disturb, Mute, Theme Toggle, and Settings). Duplicate or conflicting bindings are highlighted automatically.",
            },
          ],
        },
      ],
      id: [
        {
          id: "alt-tab-modes",
          title: "Mengaktifkan Alt + Tab Wizzly",
          blocks: [
            {
              type: "paragraph",
              text: "Awalnya Windows Alt + Tab tetap digunakan. Ubah gayanya di **Pengaturan → Pintasan**:",
            },
            {
              type: "bullets",
              items: [
                "**Busur:** Ikon aplikasi berputar membentuk busur yang keluar dari Notch — paling ringan.",
                "**Lengkung:** Pratinjau besar jendela aktif di tengah dengan jendela lain melengkung di samping. Di versi **Microsoft Store**, Windows meminta izin sekali untuk pratinjau (jika ditolak, tampil ikon aplikasi).",
                "**Kontrol:** Tahan `Alt` lalu tekan `Tab` atau panah `←`/`→`, `Shift + Tab` mundur, `Esc` batal, lepas `Alt` untuk membuka jendela.",
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Aman untuk game & jendela Administrator",
              text: "Saat game layar penuh atau jendela Administrator aktif, Wizzly otomatis mengembalikan `Alt + Tab` ke bawaan Windows demi stabilitas dan keamanan.",
            },
          ],
        },
        {
          id: "custom-hotkeys",
          title: "Mengubah Pintasan Global",
          blocks: [
            {
              type: "paragraph",
              text: "Buka **Pengaturan → Pintasan** untuk menyalakan/mematikan atau merekam ulang pintasan (**Spotlight**, **OCR Salin Teks**, **Launchpad**, **Popup Chat AI**, **Screenshot**, **Show Desktop**, **Jangan Ganggu**, **Mute**, **Ganti Tema**, dan **Pengaturan**). Konflik atau duplikat langsung ditandai otomatis.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "top-bar-and-hot-corners",
    slug: "top-bar-and-hot-corners",
    category: "pro",
    tier: "pro",
    updatedAt: "v1.1.0",
    title: {
      en: "Top Menu Bar (Tahoe/Seamless/Frosted) & Hot Corners",
      id: "Top Menu Bar (Tahoe/Seamless/Frosted) & Hot Corners",
    },
    summary: {
      en: "Set up the macOS-style top menu bar with zero extra WebView2 overhead, rearrange items with Alt+Drag, and assign 15 instant screen-corner actions.",
      id: "Atur bar menu atas ala macOS tanpa beban tambahan, susun item dengan Alt+Drag, dan pasang 15 aksi cepat di sudut layar.",
    },
    sections: {
      en: [
        {
          id: "top-bar-styles",
          title: "Top Menu Bar Styles & Alt + Drag",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Tahoe (default):** Adaptive transparent strip that shifts text dark/light based on the wallpaper directly behind each label.",
                "**Seamless:** Merges the compact Notch into the top bar with no black bar behind it until expanded.",
                "**Frosted:** Subtle blurred wallpaper glass strip under your theme tint.",
                "**Rearrange items:** Hold `Alt` and drag items directly along the bar, or use **Settings → Top Menu Bar** to place items Left/Right or hide them.",
              ],
            },
          ],
        },
        {
          id: "hot-corners",
          title: "Hot Corners (15 Instant Actions)",
          blocks: [
            {
              type: "steps",
              items: [
                "Open **Settings → Hot Corners (PRO)** and pick an action for any corner (Spotlight, Launchpad, **Wizzly Control Center**, Screen OCR, Theme Toggle, Show Desktop, Lock, etc.).",
                "Set **Dwell Delay** (`0–2000 ms`, default `180 ms`) and optional **Modifier Key** (`Ctrl`/`Alt`/`Shift`/`Win`) to avoid accidental triggers.",
                "Auto-pause during full-screen games and internal-seam guards between monitors keep everyday use frustration-free.",
              ],
            },
          ],
        },
      ],
      id: [
        {
          id: "top-bar-styles",
          title: "Gaya Top Menu Bar & Alt + Drag",
          blocks: [
            {
              type: "bullets",
              items: [
                "**Tahoe (default):** Transparan adaptif — warna teks otomatis hitam/putih mengikuti bagian wallpaper tepat di belakangnya.",
                "**Seamless:** Notch kecil menyatu dengan top bar tanpa latar hitam saat diam, lalu muncul lagi saat dibuka atau ada notifikasi.",
                "**Frosted:** Strip kaca buram tipis di bawah warna tema.",
                "**Susun bebas:** Tahan `Alt` lalu seret item langsung di bar atas, atau atur Kiri/Kanan/Sembunyikan di **Pengaturan → Top Menu Bar**.",
              ],
            },
          ],
        },
        {
          id: "hot-corners",
          title: "Hot Corners (15 Aksi Sudut Layar)",
          blocks: [
            {
              type: "steps",
              items: [
                "Buka **Pengaturan → Hot Corners (PRO)** lalu pilih aksi di tiap sudut (Spotlight, Launchpad, **Wizzly Control Center**, Screen OCR, Ganti Tema, Show Desktop, Kunci Layar, dll.).",
                "Atur **Dwell Delay** (`0–2000 ms`, default `180 ms`) dan tombol modifier opsional (`Ctrl`/`Alt`/`Shift`/`Win`) agar tidak terpicu tidak sengaja.",
                "Otomatis berhenti saat aplikasi fullscreen aktif dan aman dari batas antar monitor.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "wizzly-ai-byok-guide",
    slug: "wizzly-ai-byok-guide",
    category: "pro",
    tier: "mixed",
    updatedAt: "v1.1.0",
    title: {
      en: "Wizzly AI Companion (BYOK & Local Ollama)",
      id: "Wizzly AI Companion: Setup API Key (BYOK) & Ollama Lokal",
    },
    summary: {
      en: "Ask AI from the Notch, floating chat (Ctrl+Alt+Space), or Spotlight (? ) using your own key with Windows Credential Manager encryption and budgets.",
      id: "Tanya AI dari Notch, popup chat (Ctrl+Alt+Space), atau Spotlight (? ) pakai API key sendiri yang terenkripsi lokal lengkap dengan batas anggaran.",
    },
    sections: {
      en: [
        {
          id: "setup",
          title: "Connecting Your Provider (No Monthly Fee)",
          blocks: [
            {
              type: "paragraph",
              text: "Wizzly AI is **BYOK** (bring your own key). Supported providers: **Google Gemini**, **OpenAI**, **Anthropic**, **OpenRouter**, **DeepSeek**, and local **Ollama**.",
            },
            {
              type: "steps",
              items: [
                "Open **Settings → AI** and choose your provider.",
                "Paste your API key (hidden field with copy/cut blocked; ignored by Wizzly clipboard history) — or point to your local Ollama server.",
                "Optionally set a **Daily / Monthly budget limit** and check live balance (supported for OpenRouter & DeepSeek).",
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Layered key security",
              text: "Keys are stored encrypted in **Windows Credential Manager** — never inside `settings.json`, logs, or `.json` backups — and requests go directly via HTTPS to your chosen provider with no Wizzly relay server.",
            },
          ],
        },
        {
          id: "where-to-use",
          title: "3 Ways to Ask AI & Free vs Pro",
          blocks: [
            {
              type: "table",
              headers: ["Entry Point", "Shortcut / Trigger", "Notes"],
              rows: [
                ["Notch AI Tab", "Open Notch → AI tab", "Features animated Wizzly mascot reactions"],
                ["Floating Chat", "`Ctrl + Alt + Space`", "Multi-turn history, draggable, `Ctrl + L` new chat"],
                ["Spotlight Quick Ask", "`Alt + Space`, type `? ` or `ai `", "Instant inline answer"],
              ],
            },
            {
              type: "paragraph",
              text: "**Free:** 1 active profile, Notch AI, Floating Chat, Spotlight quick ask, and basic usage tracking. **Pro:** multi-profile switching, **AI Monitor desktop widget**, one-click clipboard context, and prompt presets (*Ask*, *Fix*, *Summary*, *Translate*).",
            },
          ],
        },
      ],
      id: [
        {
          id: "setup",
          title: "Menghubungkan Penyedia AI (Tanpa Langganan Bulanan)",
          blocks: [
            {
              type: "paragraph",
              text: "Wizzly AI memakai sistem **BYOK** (bawa API key sendiri). Mendukung **Google Gemini**, **OpenAI**, **Anthropic**, **OpenRouter**, **DeepSeek**, dan **Ollama** lokal.",
            },
            {
              type: "steps",
              items: [
                "Buka **Pengaturan → AI** lalu pilih penyedia AI.",
                "Tempel API key kamu (tersamarkan, tidak bisa disalin/dipotong, dan dilewati otomatis dari riwayat clipboard) — atau hubungkan ke Ollama lokal.",
                "Atur **batas anggaran harian/bulanan** bila perlu. Saldo langsung tersedia untuk OpenRouter dan DeepSeek.",
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Keamanan API key berlapis",
              text: "Key disimpan terenkripsi di **Windows Credential Manager** — tidak pernah masuk ke `settings.json`, log, atau backup `.json` — dan dikirim langsung lewat HTTPS ke penyedia pilihanmu tanpa server perantara.",
            },
          ],
        },
        {
          id: "where-to-use",
          title: "3 Cara Tanya AI & Beda Gratis vs Pro",
          blocks: [
            {
              type: "table",
              headers: ["Lokasi", "Pintasan / Cara Buka", "Keterangan"],
              rows: [
                ["Tab AI di Notch", "Buka Notch → Tab AI", "Lengkap dengan reaksi animasi kepala maskot Wizzly"],
                ["Popup Chat Mengambang", "`Ctrl + Alt + Space`", "Percakapan multi-turn, bisa diseret, `Ctrl + L` chat baru"],
                ["Spotlight Tanya Cepat", "`Alt + Space`, ketik `? ` atau `ai `", "Jawaban instan langsung di Spotlight"],
              ],
            },
            {
              type: "paragraph",
              text: "**Gratis:** 1 profil aktif, tab AI di Notch, Popup Chat, tanya cepat Spotlight, dan ringkasan pemakaian dasar. **Pro:** multi-profil, **Widget Monitor AI** di desktop, konteks clipboard 1 klik, dan preset prompt (*Ask*, *Fix*, *Summary*, *Translate*).",
            },
          ],
        },
      ],
    },
  },
  {
    id: "google-calendar-and-pro-license",
    slug: "google-calendar-and-pro-license",
    category: "pro",
    tier: "mixed",
    updatedAt: "v1.1.0",
    title: {
      en: "Google Calendar Sync, Pro License (2 PCs) & Dynamic Themes",
      id: "Google Calendar, Aktivasi Lisensi Pro (2 PC) & Tema Wallpaper",
    },
    summary: {
      en: "Connect Google Calendar via free iCal link or two-way Pro sign-in, activate/transfer your 2-PC license key, and customize Follow Wallpaper themes.",
      id: "Hubungkan Google Calendar lewat link iCal gratis atau login 2 arah Pro, aktifkan/pindahkan lisensi 2 PC, serta atur tema Ikut Wallpaper.",
    },
    sections: {
      en: [
        {
          id: "calendar",
          title: "Google Calendar: Free iCal vs Pro Two-Way Sync",
          blocks: [
            {
              type: "table",
              headers: ["Method", "Tier", "Capabilities"],
              rows: [
                ["Private iCal link (`.ics`)", "Free", "Read-only; paste in Settings → Calendar → Paste & Connect. Updates every 15 min."],
                ["Sign in with Google", "Pro", "Two-way add/edit/delete (including recurring events), offline queue, and conflict prompts."],
              ],
            },
          ],
        },
        {
          id: "pro-license",
          title: "Activating & Transferring Your Pro Key (2 PCs)",
          blocks: [
            {
              type: "steps",
              items: [
                "Open **Settings → Wizzly Pro** and paste your license key (your **Device ID `wzd_...`** is displayed below for quick support if needed).",
                "Moving to a new laptop? Open **Settings → Wizzly Pro** on the old PC and click **Deactivate this PC**, then activate on the new one.",
                "If activation shows a network/firewall error, check your PC clock and use the **Activate via Browser** fallback card that appears automatically.",
              ],
            },
          ],
        },
        {
          id: "wallpaper-theme",
          title: "Follow Wallpaper Theme (Pro)",
          blocks: [
            {
              type: "paragraph",
              text: "Under **Settings → Theme → Follow Wallpaper**, choose **Calm**, **Light**, or **Mist** presets — or pick up to 6 wallpaper colors, 6 gradient directions, edge glow, and texture. Colors update automatically whenever your wallpaper changes and can be locked anytime.",
            },
          ],
        },
      ],
      id: [
        {
          id: "calendar",
          title: "Google Calendar: Link iCal Gratis vs Login 2 Arah Pro",
          blocks: [
            {
              type: "table",
              headers: ["Metode", "Paket", "Kemampuan"],
              rows: [
                ["Link rahasia iCal (`.ics`)", "Gratis", "Baca saja; tempel di Pengaturan → Kalender → Tempel dan hubungkan. Diperbarui tiap 15 menit."],
                ["Masuk dengan Google", "Pro", "Tambah/ubah/hapus 2 arah (termasuk acara berulang), simpan offline, dan tanya saat ada konflik."],
              ],
            },
          ],
        },
        {
          id: "pro-license",
          title: "Aktivasi & Pindah Lisensi Pro (2 PC)",
          blocks: [
            {
              type: "steps",
              items: [
                "Buka **Pengaturan → Wizzly Pro** lalu tempel kunci lisensi kamu (**Device ID `wzd_...`** tersedia di bawahnya jika butuh bantuan).",
                "Ingin pindah ke laptop baru? Di PC lama buka **Pengaturan → Wizzly Pro** → klik **Nonaktifkan PC ini**, lalu aktifkan di PC baru.",
                "Jika aktivasi gagal karena jaringan/firewall atau jam PC belum sesuai, gunakan kartu **Aktivasi via Browser** yang muncul otomatis.",
              ],
            },
          ],
        },
        {
          id: "wallpaper-theme",
          title: "Tema Ikut Wallpaper (Pro)",
          blocks: [
            {
              type: "paragraph",
              text: "Di **Pengaturan → Tema → Ikut Wallpaper**, pilih gaya siap pakai **Kalem**, **Cahaya**, atau **Kabut** — atau atur sendiri 6 gradasi, warna tepi, dan tekstur halus. Warna ikut berganti saat wallpaper berubah dan bisa dikunci kapan saja.",
            },
          ],
        },
      ],
    },
  },
];
