import type { TutorialItem } from "@/data/tutorialTypes";

export const KEYBOARD_LAYOUT_WIKI: TutorialItem = {
  id: "keyboard-layout-indicator",
  slug: "keyboard-layout-indicator",
  category: "dock",
  tier: "mixed",
  updatedAt: "v0.1.8",
  title: {
    en: "Keyboard Layout / Input Language Indicator (Tray Dock & Top Bar)",
    id: "Indikator Tata Letak Keyboard (Keyboard Layout / Input Language)",
    ms: "Penunjuk Susun Atur Papan Kekunci (Tray Dock & Bar Atas)",
    tr: "Klavye Düzeni / Giriş Dili Göstergesi (Dock & Üst Çubuk)",
    "zh-cn": "键盘布局 / 输入语言指示器（Dock 与顶部菜单栏）",
    "zh-hant": "鍵盤配置 / 輸入語言指示器（Dock 與頂部選單列）",
    es: "Indicador de Distribución de Teclado / Idioma de Entrada",
    "pt-br": "Indicador de Layout de Teclado / Idioma de Entrada",
    uk: "Індикатор розкладки клавіатури / мови введення",
    pl: "Wskaźnik układu klawiatury / języka wprowadzania",
    vi: "Chỉ báo Bố cục Bàn phím / Ngôn ngữ Nhập liệu",
  },
  summary: {
    en: "Show and switch active Windows input languages (ENG, IDN, UKR, JPN, etc.) right from the Free Tray Dock or Wizzly Pro Top Menu Bar with Auto (2+), Always, or Off modes.",
    id: "Tampilkan dan ganti bahasa input keyboard aktif (ENG, IDN, UKR, JPN, dll.) langsung di Tray Dock (100% Gratis) maupun Top Menu Bar (Wizzly Pro) meski Taskbar disembunyikan.",
    ms: "Papar dan tukar bahasa input papan kekunci aktif terus dari Tray Dock (Percuma) atau Top Menu Bar (Pro).",
    tr: "Aktif klavye giriş dilini doğrudan ücretsiz Tray Dock veya Wizzly Pro Üst Menü Çubuğu üzerinden görüntüleyin ve değiştirin.",
    "zh-cn": "在免费 Tray Dock 或 Wizzly Pro 顶部菜单栏直接查看和切换当前键盘输入语言（支持 Auto 2+ / Always / Off 模式）。",
    "zh-hant": "在免費 Tray Dock 或 Wizzly Pro 頂部選單列直接檢視與切換目前鍵盤輸入語言。",
    es: "Muestra y cambia el idioma de entrada del teclado directamente desde el Dock (Gratis) o la Barra Superior (Pro).",
    "pt-br": "Veja e alterne o idioma de entrada do teclado direto no Tray Dock (Grátis) ou na Barra Superior (Pro).",
    uk: "Відображайте та перемикайте активну розкладку клавіатури прямо в Tray Dock або у Верхній панелі (Pro).",
    pl: "Wyświetlaj i przełączaj aktywny układ klawiatury bezpośrednio w Tray Dock (za darmo) lub na górnym pasku (Pro).",
    vi: "Hiển thị và chuyển đổi ngôn ngữ bàn phím ngay trên Tray Dock (Miễn phí) hoặc Thanh Menu Trên (Pro).",
  },
  sections: {
    en: [
      {
        id: "where-it-appears",
        title: "1. Where Does the Indicator Appear?",
        blocks: [
          {
            type: "bullets",
            items: [
              "**Tray Dock (100% Free):** Appears as a compact language code badge inside the right-side control capsule of the Dock, right between the **Tray (`^`)** button and the **Wi-Fi** icon.",
              "**Top Menu Bar (Wizzly Pro):** Appears automatically on the right side of the **Top Menu Bar** next to **Tray (`‹`)** and **Spaces**. Reorder it with **`Alt + Drag`** directly on the Top Menu Bar or configure visibility in **Settings -> Dynamic Island -> Top Menu Bar -> Customize Layout**.",
            ],
          },
          {
            type: "code",
            caption: "Tray Dock Indicator Position",
            content: [
              "┌──────────────────────────────────────────────────────────┐",
              "│  [App] [App] [App]  │  ^  [ENG]  📶  🔊  🔍  🔋 85%  07:45 │",
              "└──────────────────────────────────────────────────────────┘",
              "                            ▲",
              "                 Keyboard Layout Indicator",
            ].join("\n"),
          },
        ],
      },
      {
        id: "how-to-use",
        title: "2. How to Use",
        blocks: [
          {
            type: "table",
            headers: ["Interaction", "Action"],
            rows: [
              [
                "**Left-Click** on the badge (`ENG`, `UKR`, etc.)",
                "Opens a glass popover listing all installed Windows languages & keyboard layouts. Click any item to switch immediately in the app you are typing in.",
              ],
              [
                "**Right-Click** on the badge",
                "Instantly cycles to the next keyboard layout in **1 click** without opening the popover.",
              ],
              [
                "**`Language & Keyboard Settings...`** button at the bottom",
                "Opens Windows Language & Region settings (`ms-settings:regionlanguage`) to add or remove keyboard layouts.",
              ],
              [
                "**Native Windows Shortcuts**",
                "`Win + Space` and `Alt + Shift` keep working normally and Wizzly's badge updates automatically.",
              ],
            ],
          },
        ],
      },
      {
        id: "display-modes",
        title: "3. Display Mode Settings (Auto, Always, Off)",
        blocks: [
          {
            type: "paragraph",
            text: "Open **Wizzly Settings -> Dock -> Extras -> Keyboard Layout Indicator** (or search `\"keyboard\"` / `\"layout\"` in Settings):",
          },
          {
            type: "table",
            headers: ["Mode", "Behavior", "Best For"],
            rows: [
              [
                "**`Auto (2+)`** *(default)*",
                "Automatically **shows** when Windows has **2 or more** keyboard layouts installed (matching Windows Taskbar behavior), and hides automatically if only 1 layout exists.",
                "Most users — multilingual setups get it automatically while single-layout desktops keep a clean Dock.",
              ],
              [
                "**`Always`**",
                "Always shown even if only 1 keyboard layout is installed in Windows.",
                "Users who want to always see the active input language badge on the Dock or Top Bar.",
              ],
              [
                "**`Off`**",
                "Completely hidden on both Dock and Top Menu Bar (stops background polling).",
                "Minimalists who prefer using `Win + Space` only.",
              ],
            ],
          },
        ],
      },
      {
        id: "under-the-hood",
        title: "4. Under the Hood (Win32, Electron & UWP)",
        blocks: [
          {
            type: "bullets",
            items: [
              "**Accurate Target Window Focus:** When you click the badge on the Dock or Top Menu Bar, Wizzly remembers your last active external foreground window and drills into its focused child (`GetGUIThreadInfo` & `Windows.UI.Core.CoreWindow` for UWP/Store apps like Settings, Terminal, and WhatsApp) so `WM_INPUTLANGCHANGEREQUEST` applies cleanly where you are typing.",
              "**Accurate Windows Labels:** 3-letter codes (`ENG`, `IND`, `UKR`, `POL`, `DEU`, `JPN`, etc.) are read directly from Windows Locale (`GetLocaleInfoW`), while specific variant names (*US*, *US-International*, *United Kingdom*, *Dvorak*, *Ukrainian*, *Polish (Programmers)*) are read from the Registry `Keyboard Layouts` key (cached once for zero overhead).",
            ],
          },
        ],
      },
      {
        id: "qa-keyboard-layout",
        title: "5. Q&A & Troubleshooting",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Why isn't the keyboard indicator showing up on my Dock?",
                a: "By default, the mode is **`Auto (2+)`**, so it only appears when your PC has **at least 2 keyboard layouts** installed in Windows. If you only have 1 layout and still want to see it, switch the mode to **`Always`** in **Settings -> Dock -> Extras -> Keyboard Layout Indicator**. To add another layout, open **Windows Settings -> Time & language -> Language & region** (`ms-settings:regionlanguage`).",
              },
              {
                q: "I use Wizzly Pro with a customized Top Menu Bar — why hasn't the Keyboard item appeared yet?",
                a: "If you previously customized your Top Menu Bar item order, Wizzly preserves your custom layout instead of overwriting it. Open **Settings -> Dynamic Island -> Top Menu Bar -> Customize Layout** and move **`Keyboard`** from Hidden Items to the right (or left) side of the Top Bar.",
              },
              {
                q: "Why doesn't clicking a layout in the popover switch an app running as Administrator?",
                a: "Due to Windows **UIPI** (*User Interface Privilege Isolation*), standard apps cannot send `WM_INPUTLANGCHANGEREQUEST` to elevated Administrator windows. For elevated apps, use Windows' native **`Win + Space`** shortcut and Wizzly's indicator will update automatically.",
              },
              {
                q: "Does this indicator use noticeable CPU or RAM?",
                a: "No. Reading `GetKeyboardLayout` is a lightweight in-memory Win32 call (no external processes or disk I/O), and Registry variant names are cached once. When set to **`Off`** (or when the bar is hidden), polling stops completely (**0% CPU**).",
              },
            ],
          },
        ],
      },
    ],
    id: [
      {
        id: "where-it-appears",
        title: "1. Di Mana Indikator Ini Muncul?",
        blocks: [
          {
            type: "bullets",
            items: [
              "**Di Tray Dock (100% Free):** Muncul sebagai lencana kode bahasa ringkas di dalam kapsul kontrol sisi kanan Dock, tepat di antara tombol **Tray (`^`)** dan ikon **Wi-Fi**.",
              "**Di Top Menu Bar (Wizzly Pro):** Muncul otomatis di sisi kanan **Top Menu Bar** di samping tombol **Tray (`‹`)** dan **Spaces**. Bisa digeser urutannya dengan **`Alt + Drag`** langsung di Top Menu Bar, atau diatur tampil/sembunyinya melalui **Settings -> Dynamic Island -> Top Menu Bar -> Customize Layout**.",
            ],
          },
          {
            type: "code",
            caption: "Posisi Indikator di Tray Dock",
            content: [
              "┌──────────────────────────────────────────────────────────┐",
              "│  [App] [App] [App]  │  ^  [ENG]  📶  🔊  🔍  🔋 85%  07:45 │",
              "└──────────────────────────────────────────────────────────┘",
              "                            ▲",
              "              Indikator Tata Letak Keyboard",
            ].join("\n"),
          },
        ],
      },
      {
        id: "how-to-use",
        title: "2. Cara Menggunakan",
        blocks: [
          {
            type: "table",
            headers: ["Interaksi", "Aksi"],
            rows: [
              [
                "**Klik Kiri** pada lencana (`ENG`, `UKR`, dll.)",
                "Membuka popover kaca berisi daftar seluruh bahasa & varian tata letak keyboard yang terpasang di Windows. Klik salah satu item untuk langsung mengaktifkannya pada aplikasi yang sedang kamu gunakan.",
              ],
              [
                "**Klik Kanan** pada lencana",
                "Langsung berpindah (*cycle*) ke tata letak keyboard berikutnya dalam **1 klik** tanpa membuka popover.",
              ],
              [
                "**Tombol `Language & Keyboard Settings...`** di bagian bawah popover",
                "Membuka halaman pengaturan bahasa & keyboard Windows (`ms-settings:regionlanguage`) untuk menambah atau menghapus tata letak keyboard.",
              ],
              [
                "**Shortcut Bawaan Windows**",
                "`Win + Space` atau `Alt + Shift` tetap bekerja normal dan indikator Wizzly otomatis ikut memperbarui kode bahasa aktifnya.",
              ],
            ],
          },
        ],
      },
      {
        id: "display-modes",
        title: "3. Pengaturan Mode Tampilan (Auto, Always, Off)",
        blocks: [
          {
            type: "paragraph",
            text: "Buka **Wizzly Settings -> Dock -> Extras -> Keyboard Layout Indicator** (atau ketik `\"keyboard\"` / `\"layout\"` di kotak pencarian Settings):",
          },
          {
            type: "table",
            headers: ["Mode", "Perilaku", "Cocok Untuk"],
            rows: [
              [
                "**`Auto (2+)`** *(default)*",
                "Indikator **otomatis muncul** jika Windows memiliki **2 atau lebih** tata letak keyboard terpasang (persis seperti perilaku Windows Taskbar), dan otomatis disembunyikan jika hanya ada 1 layout.",
                "Sebagian besar pengguna — pengguna multibahasa langsung mendapatkannya tanpa setting manual, sementara pengguna 1 bahasa tetap memiliki Dock yang bersih.",
              ],
              [
                "**`Always` (Selalu)**",
                "Indikator selalu ditampilkan meskipun hanya 1 tata letak keyboard yang terpasang di Windows.",
                "Pengguna yang ingin selalu melihat status bahasa input aktif di Dock atau Top Bar setiap saat.",
              ],
              [
                "**`Off` (Mati)**",
                "Indikator disembunyikan sepenuhnya di Dock maupun Top Menu Bar (tanpa menjalankan polling latar belakang).",
                "Pengguna yang ingin Dock seminimal mungkin dan cukup menggunakan `Win + Space`.",
              ],
            ],
          },
        ],
      },
      {
        id: "under-the-hood",
        title: "4. Cara Kerja di Balik Layar (Win32, Electron & UWP)",
        blocks: [
          {
            type: "bullets",
            items: [
              "**Fokus Aplikasi yang Tepat Sasaran:** Saat kamu mengklik lencana di Dock atau Top Menu Bar, Wizzly mengingat jendela aplikasi eksternal terakhir yang sedang aktif (*foreground*), lalu menelusuri child fokusnya (`GetGUIThreadInfo` & `Windows.UI.Core.CoreWindow` untuk aplikasi UWP/Microsoft Store seperti Settings, Terminal, dan WhatsApp) agar perubahan bahasa (`WM_INPUTLANGCHANGEREQUEST`) benar-benar diterapkan ke aplikasi tempat kamu mengetik.",
              "**Label Akurat dari Windows:** Kode 3 huruf (`ENG`, `IND`, `UKR`, `POL`, `DEU`, `JPN`, dll.) diambil langsung dari Windows Locale (`GetLocaleInfoW`), sementara nama varian spesifik (*US*, *US-International*, *United Kingdom*, *Dvorak*, *Ukrainian*, *Polish (Programmers)*, dll.) dibaca dari Registry `Keyboard Layouts` (di-cache 1× sehingga sangat ringan).",
            ],
          },
        ],
      },
      {
        id: "qa-keyboard-layout",
        title: "5. Q&A & Troubleshooting",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Kenapa indikator keyboard tidak muncul di Dock saya?",
                a: "Secara default mode indikator adalah **`Auto (2+)`**, sehingga indikator baru otomatis tampil jika PC kamu memiliki **minimal 2 tata letak keyboard** yang terpasang di Windows. Jika kamu hanya punya 1 layout tapi tetap ingin menampilkannya, ubah mode ke **`Always`** di **Settings -> Dock -> Extras -> Keyboard Layout Indicator**. Jika ingin menambah bahasa/layout kedua, buka **Windows Settings -> Time & language -> Language & region** (`ms-settings:regionlanguage`).",
              },
              {
                q: "Saya memakai Wizzly Pro dengan Top Menu Bar yang sudah dikustomisasi sebelumnya — kenapa item Keyboard belum muncul di Top Bar?",
                a: "Jika kamu sebelumnya sudah pernah mengatur ulang susunan item Top Menu Bar secara kustom, Wizzly menghormati layout pilihanmu dan tidak menimpanya secara paksa. Buka **Settings -> Dynamic Island -> Top Menu Bar -> Customize Layout**, lalu tambahkan item **`Keyboard`** dari daftar item tersembunyi ke sisi kanan (atau kiri) Top Bar.",
              },
              {
                q: "Kenapa saat mengklik layout di popover, aplikasi tertentu yang dijalankan sebagai Run as Administrator tidak langsung berubah?",
                a: "Karena kebijakan keamanan Windows **UIPI** (*User Interface Privilege Isolation*), aplikasi standar tidak diizinkan mengirim pesan `WM_INPUTLANGCHANGEREQUEST` ke jendela yang berjalan dengan hak Administrator. Untuk aplikasi elevated, kamu tetap bisa mengganti layout seketika dengan shortcut bawaan Windows **`Win + Space`**, dan indikator Wizzly akan otomatis menampilkan layout yang baru.",
              },
              {
                q: "Apakah indikator ini memakan banyak CPU atau RAM?",
                a: "Tidak. Pembacaan `GetKeyboardLayout` adalah panggilan Win32 lokal di memori (tanpa spawn proses eksternal maupun disk I/O), dan nama varian layout dari Registry di-cache sekali saja. Saat mode disetel ke **`Off`** (atau jendela sedang tidak terlihat), polling berhenti sepenuhnya (**0% CPU**).",
              },
            ],
          },
        ],
      },
    ],
  },
};
