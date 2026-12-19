import type { TutorialItem } from "@/data/tutorialTypes";

export const WINDOW_TILING_WIKI: TutorialItem = {
  id: "window-tiling-manager",
  slug: "window-tiling-manager",
  category: "pro",
  tier: "pro",
  updatedAt: "v1.0.0",
  title: {
    en: "Window Tiling Manager & Multi-Monitor Move (Wizzly Pro)",
    id: "Window Tiling Manager + Pindah Monitor (Wizzly Pro)",
    ms: "Pengurus Tiling Tetingkap & Pindah Monitor (Wizzly Pro)",
    tr: "Pencere Döşeme Yöneticisi ve Monitör Taşıma (Wizzly Pro)",
    "zh-cn": "窗口平铺管理器与跨显示器移动 (Wizzly Pro)",
    "zh-hant": "視窗平鋪管理員與跨螢幕移動 (Wizzly Pro)",
    es: "Gestor de Mosaico de Ventanas y Cambio de Monitor (Wizzly Pro)",
    "pt-br": "Gerenciador de Mosaico de Janelas e Mover Monitor (Wizzly Pro)",
    uk: "Менеджер розміщення вікон і перенесення між моніторами (Wizzly Pro)",
    pl: "Menedżer kafelkowania okien i przenoszenia między monitorami (Wizzly Pro)",
    vi: "Trình chia cửa sổ & Chuyển màn hình (Wizzly Pro)",
  },
  summary: {
    en: "Snap windows into 50/50, Thirds, 2×2 Grid, or Center 70% layouts with zero DWM gaps, customizable Window Gap (0px/6px/12px), mixed-DPI monitor moving, and remappable global shortcuts.",
    id: "Susun jendela aplikasi secara presisi (50/50, Sepertiga, Grid 2×2, Center 70%) via Visual Picker Top Menu Bar atau Shortcut Global yang bisa di-remap, lengkap dengan Window Gap dan Pindah Monitor 1-ketik.",
    ms: "Susun tetingkap ke reka letak 50/50, Sepertiga, Grid 2×2 atau Tengah 70% dengan pilihan jurang tetingkap dan pintasan boleh ubah.",
    tr: "Pencereleri 50/50, Üçte Bir, 2×2 Izgara veya %70 Merkez düzenlerine hizalayın ve tek tuşla monitörler arasında taşıyın.",
    "zh-cn": "支持二分屏、三分屏、2×2 网格与居中 70% 布局，补偿 DWM 透明边框，支持跨 DPI 移屏与可自定义全局快捷键。",
    "zh-hant": "支援二分屏、三分屏、2×2 網格與置中 70% 佈局，補償 DWM 透明邊框，支援跨 DPI 移螢幕與自訂全域快捷鍵。",
    es: "Alinea ventanas en 50/50, Tercios, Cuadrícula 2×2 o Centro 70% con espacio ajustable y salto entre monitores.",
    "pt-br": "Organize janelas em 50/50, Terços, Grade 2×2 ou Centro 70% com espaçamento ajustável e atalhos personalizáveis.",
    uk: "Розміщуйте вікна в сітках 50/50, третини, 2×2 або центр 70% і переносьте їх між моніторами одним натисканням.",
    pl: "Układaj okna w 50/50, trzecie części, siatkę 2×2 lub centrum 70% i przenoś je między monitorami jednym skrótem.",
    vi: "Chia cửa sổ 50/50, 1/3, Lưới 2×2 hoặc Giữa 70% với khoảng cách tùy chỉnh và chuyển màn hình 1 phím.",
  },
  sections: {
    en: [
      {
        id: "two-ways-to-use",
        title: "2 Ways to Use Window Tiling",
        blocks: [
          {
            type: "callout",
            tone: "tip",
            title: "Precision Windows 11 Alignment",
            text: "Wizzly automatically compensates for the *invisible DWM shadow border* (~7 px in Windows 10/11) so snapped windows sit flush with zero awkward gaps, while respecting **Reserve Top Bar Space** and **Reserve Dock Space**.",
          },
          {
            type: "steps",
            items: [
              "**1. 1-Click Visual Picker in Top Menu Bar:** Enable **Top Menu Bar** in **Settings -> Top Menu Bar**, click the **`Window`** menu on the left side, and pick a visual tile cell (or **`<- Prev Display`** / **`Next Display ->`**). *(Optional: hide this grid via **Settings -> Top Menu Bar -> Window Tiling Manager -> Show Window Tiling in Top Menu Bar** if you use another tiling manager.)*",
              "**2. Global Keyboard Shortcuts (Opt-In, Remappable & Per-Action Toggle):** Works from any app **even when Top Menu Bar is turned off**. Enable in **Settings -> Top Menu Bar -> Window Tiling Manager -> Global Window Tiling Shortcuts** (default is `OFF`). Switch modifier presets (`Ctrl + Alt`, `Ctrl + Shift + Alt`, or `Win + Alt`), click **Customize** to record new shortcuts (`Esc` cancels, `Backspace` disables one action, toggle **`+ Win`** to include the Windows key without opening Start), disable unused actions with **`×`** or **Disable All**, and spot conflicts immediately via the **`In use`** badge. All global shortcuts auto-pause (`UnregisterHotKey`) during fullscreen games/videos and ignore `AltGr` on `Ctrl + Alt`.",
            ],
          },
        ],
      },
      {
        id: "layouts-and-shortcuts",
        title: "Layout Diagrams & Full Shortcut Reference",
        blocks: [
          {
            type: "code",
            caption: "A. Half-Screen (50/50) & Full",
            content: [
              "┌─────────┬─────────┐     ┌───────────────────┐",
              "│         │         │     │                   │",
              "│  Left   │  Right  │     │    Full (100%)    │",
              "│   50%   │   50%   │     │ Maximize/Restore  │",
              "│         │         │     │                   │",
              "└─────────┴─────────┘     └───────────────────┘",
            ].join("\n"),
          },
          {
            type: "table",
            headers: ["Layout", "Shortcut", "Best For"],
            rows: [
              ["**Left 50%** (`snap_left`)", "`Ctrl + Alt + ←`", "Main editor / document on the left"],
              ["**Right 50%** (`snap_right`)", "`Ctrl + Alt + →`", "Browser / preview / docs on the right"],
              ["**Full / Restore** (`maximize`)", "`Ctrl + Alt + ↑`", "Toggle full work area & previous window size"],
              ["**Bottom 50%** (`snap_bottom`)", "`Ctrl + Alt + ↓`", "Terminal / logs on the bottom half"],
            ],
          },
          {
            type: "code",
            caption: "B. Thirds & Two-Thirds (Ultrawide & Large Monitors)",
            content: [
              "┌──────┬──────┬──────┐     ┌─────────────┬──────┐",
              "│ 1/3  │ 1/3  │ 1/3  │     │    2/3      │ 1/3  │",
              "│ Left │Center│Right │     │    Main     │Right │",
              "│      │      │      │     │             │      │",
              "└──────┴──────┴──────┘     └─────────────┴──────┘",
            ].join("\n"),
          },
          {
            type: "table",
            headers: ["Layout", "Shortcut", "Best For"],
            rows: [
              ["**Left 1/3** (`third_left`)", "`Ctrl + Alt + D`", "Left column on 27\"+ / ultrawide screens"],
              ["**Center 1/3** (`third_center`)", "`Ctrl + Alt + F`", "Middle column"],
              ["**Right 1/3** (`third_right`)", "`Ctrl + Alt + G`", "Chat / Discord / Spotify / docs"],
              ["**Left 2/3** (`two_thirds_left`)", "`Ctrl + Alt + E`", "66% primary workspace on the left"],
              ["**Right 2/3** (`two_thirds_right`)", "`Ctrl + Alt + T`", "66% primary workspace on the right"],
            ],
          },
          {
            type: "code",
            caption: "C. 2×2 Grid (4 Corners) & Center 70%",
            content: [
              "┌─────────┬─────────┐     ┌───────────────────┐",
              "│   TL    │   TR    │     │   ┌───────────┐   │",
              "├─────────┼─────────┤     │   │  Center   │   │",
              "│   BL    │   BR    │     │   │ 70% × 82% │   │",
              "└─────────┴─────────┘     └───┴───────────┴───┘",
            ].join("\n"),
          },
          {
            type: "table",
            headers: ["Layout", "Shortcut", "Best For"],
            rows: [
              ["**Top-Left** (`quarter_tl`)", "`Ctrl + Alt + U`", "Monitoring 4 windows at once (top-left)"],
              ["**Top-Right** (`quarter_tr`)", "`Ctrl + Alt + I`", "Top-right quadrant"],
              ["**Bottom-Left** (`quarter_bl`)", "`Ctrl + Alt + J`", "Bottom-left quadrant"],
              ["**Bottom-Right** (`quarter_br`)", "`Ctrl + Alt + K`", "Bottom-right quadrant"],
              ["**Center 70%** (`center`)", "`Ctrl + Alt + C`", "Distraction-free writing or reading centered"],
            ],
          },
          {
            type: "code",
            caption: "D. Move Monitor (Multi-Monitor with Mixed-DPI Scaling)",
            content: [
              "┌─────────────────┐         ┌─────────────────┐",
              "│   Monitor 1     │  ═════► │   Monitor 2     │",
              "│  [ VS Code ]    │ Ctrl+   │  [ VS Code ]    │",
              "│   (150% DPI)    │ Alt + N │   (100% DPI)    │",
              "└─────────────────┘         └─────────────────┘",
            ].join("\n"),
          },
          {
            type: "table",
            headers: ["Action", "Shortcut", "Behavior"],
            rows: [
              ["**Move to Next Monitor** (`move_next_monitor`)", "`Ctrl + Alt + N`", "Moves active window to the next display (left -> right order)"],
              ["**Move to Previous Monitor** (`move_prev_monitor`)", "`Ctrl + Alt + P`", "Moves active window to the previous display"],
            ],
          },
          {
            type: "bullets",
            items: [
              "**Maximized windows stay maximized:** If a window is maximized, Wizzly restores it, moves it to the target monitor, and **re-maximizes** it cleanly on the new screen.",
              "**Proportional mixed-DPI mapping:** Non-maximized windows are scaled proportionally to the target monitor's work area (`150% <-> 100%`, `4K -> 1080p`) so they never get clipped off-screen.",
            ],
          },
        ],
      },
      {
        id: "window-gap",
        title: "Window Gap Settings",
        blocks: [
          {
            type: "paragraph",
            text: "Open **Settings -> Top Menu Bar -> Window Tiling Manager -> Window Edge & Tile Gap** to choose your spacing style:",
          },
          {
            type: "bullets",
            items: [
              "**Tight (`0 px`)** *(default)* — Windows snap edge-to-edge with zero wasted space.",
              "**Compact (`6 px`)** — Adds a crisp thin margin between tiles and screen edges.",
              "**Airy (`12 px`)** — Floating tiling aesthetic (macOS/Hyprland style) highlighting your wallpaper and glass Dock/Top Bar.",
            ],
          },
        ],
      },
      {
        id: "qa-window-tiling",
        title: "FAQ",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Does Window Tiling Manager require Top Menu Bar to be enabled?",
                a: "No. The Visual Picker lives in the Top Menu Bar, while all **Global Shortcuts (`Ctrl + Alt + ...`)** work even when Top Menu Bar is turned off (as long as your Wizzly Pro license/trial and *Global Window Tiling Shortcuts* are enabled).",
              },
              {
                q: "Why won't certain windows (like Admin Settings or Task Manager) snap or move?",
                a: "Because of Windows **UIPI** security isolation, non-elevated apps cannot reposition windows running with *Run as Administrator* privileges unless Wizzly is also launched as Administrator.",
              },
              {
                q: "Do shortcuts conflict with games, AltGr, or other apps?",
                a: "During fullscreen games or videos, Wizzly automatically unregisters all global shortcuts, and `AltGr` is ignored on `Ctrl + Alt`. If an app (VS Code, Photoshop, PowerToys) uses a shortcut, switch **Shortcut Modifier Preset** to `Ctrl + Shift + Alt` or `Win + Alt`, click **Customize** to remap or disable individual keys (conflicts show an **`In use`** badge), or disable *Global Window Tiling Shortcuts* completely.",
              },
            ],
          },
        ],
      },
    ],
    id: [
      {
        id: "two-ways-to-use",
        title: "Cara Menggunakan (2 Pilihan)",
        blocks: [
          {
            type: "callout",
            tone: "tip",
            title: "Kelebihan di Windows 10 & 11",
            text: "Wizzly otomatis mengompensasi *invisible DWM shadow border* (~7 px bawaan Windows 10/11) sehingga jendela benar-benar menempel presisi tanpa celah kosong aneh, sekaligus menghormati **Reserve Top Bar Space** dan **Reserve Dock Space**.",
          },
          {
            type: "steps",
            items: [
              "**1. Visual Picker 1-Klik di Top Menu Bar:** Aktifkan **Top Menu Bar** di **Settings -> Top Menu Bar**, klik menu **`Window`** di sisi kiri Top Menu Bar, lalu pilih kotak tata letak di grid **Tata Jendela (Window Tiling)** atau tombol **`<- Layar Sblm`** / **`Layar Lain ->`**. *(Opsional: matikan sakelar **Tampilkan Tata Jendela di Top Menu Bar** di **Settings -> Top Menu Bar -> Window Tiling Manager** jika kamu memakai tiling manager lain.)*",
              "**2. Shortcut Keyboard Global (Opt-In, Bisa Di-Remap & Dimatikan Per-Tombol):** Bekerja langsung dari aplikasi mana saja **bahkan jika Top Menu Bar sedang dimatikan**. Aktifkan di **Settings -> Top Menu Bar -> Window Tiling Manager -> Global Window Tiling Shortcuts** (default `OFF`). Pilih preset modifier **`Ctrl + Alt`**, **`Ctrl + Shift + Alt`**, atau **`Win + Alt`**, lalu klik **Atur Shortcut (*Customize*)** untuk merekam kombinasi baru (`Esc` batal, `Backspace` nonaktifkan aksi, toggle **`+ Win`** untuk menyertakan tombol Windows tanpa membuka Start), klik **`×`** atau **`Matikan Semua`** untuk menonaktifkan tombol tertentu, dan pantau badge **`Bentrok` (*In use*)**. Aman untuk gaming, film, & keyboard Eropa (`AltGr`): shortcut otomatis dijeda (`UnregisterHotKey`) saat aplikasi fullscreen aktif.",
            ],
          },
        ],
      },
      {
        id: "layouts-and-shortcuts",
        title: "Ilustrasi Layout & Daftar Lengkap Shortcut",
        blocks: [
          {
            type: "code",
            caption: "A. Setengah Layar (50/50) & Penuh",
            content: [
              "┌─────────┬─────────┐     ┌───────────────────┐",
              "│         │         │     │                   │",
              "│  Kiri   │  Kanan  │     │    Penuh (100%)   │",
              "│   50%   │   50%   │     │   Maximize/Rest.  │",
              "│         │         │     │                   │",
              "└─────────┴─────────┘     └───────────────────┘",
            ].join("\n"),
          },
          {
            type: "table",
            headers: ["Layout", "Shortcut", "Cocok Untuk"],
            rows: [
              ["**Kiri 50%** (`snap_left`)", "`Ctrl + Alt + ←`", "Editor / dokumen utama di kiri"],
              ["**Kanan 50%** (`snap_right`)", "`Ctrl + Alt + →`", "Browser / preview / referensi di kanan"],
              ["**Penuh / Restore** (`maximize`)", "`Ctrl + Alt + ↑`", "Toggle layar penuh & ukuran sebelumnya"],
              ["**Bawah 50%** (`snap_bottom`)", "`Ctrl + Alt + ↓`", "Terminal / log di paruh bawah layar"],
            ],
          },
          {
            type: "code",
            caption: "B. Sepertiga & Dua Pertiga (Ultrawide & Monitor Besar)",
            content: [
              "┌──────┬──────┬──────┐     ┌─────────────┬──────┐",
              "│ 1/3  │ 1/3  │ 1/3  │     │    2/3      │ 1/3  │",
              "│ Kiri │Tengah│Kanan │     │   Utama     │Kanan │",
              "│      │      │      │     │             │      │",
              "└──────┴──────┴──────┘     └─────────────┴──────┘",
            ].join("\n"),
          },
          {
            type: "table",
            headers: ["Layout", "Shortcut", "Cocok Untuk"],
            rows: [
              ["**1/3 Kiri** (`third_left`)", "`Ctrl + Alt + D`", "Kolom kiri di monitor 27\"+ / ultrawide"],
              ["**1/3 Tengah** (`third_center`)", "`Ctrl + Alt + F`", "Kolom tengah"],
              ["**1/3 Kanan** (`third_right`)", "`Ctrl + Alt + G`", "Chat / Discord / Spotify / dokumentasi"],
              ["**2/3 Kiri** (`two_thirds_left`)", "`Ctrl + Alt + E`", "Ruang kerja utama 66% di sisi kiri"],
              ["**2/3 Kanan** (`two_thirds_right`)", "`Ctrl + Alt + T`", "Ruang kerja utama 66% di sisi kanan"],
            ],
          },
          {
            type: "code",
            caption: "C. Grid 2×2 (4 Sudut) & Center 70%",
            content: [
              "┌─────────┬─────────┐     ┌───────────────────┐",
              "│   TL    │   TR    │     │   ┌───────────┐   │",
              "├─────────┼─────────┤     │   │  Center   │   │",
              "│   BL    │   BR    │     │   │ 70% × 82% │   │",
              "└─────────┴─────────┘     └───┴───────────┴───┘",
            ].join("\n"),
          },
          {
            type: "table",
            headers: ["Layout", "Shortcut", "Cocok Untuk"],
            rows: [
              ["**Kiri Atas** (`quarter_tl`)", "`Ctrl + Alt + U`", "Monitor 4 jendela sekaligus (sudut kiri atas)"],
              ["**Kanan Atas** (`quarter_tr`)", "`Ctrl + Alt + I`", "Sudut kanan atas"],
              ["**Kiri Bawah** (`quarter_bl`)", "`Ctrl + Alt + J`", "Sudut kiri bawah"],
              ["**Kanan Bawah** (`quarter_br`)", "`Ctrl + Alt + K`", "Sudut kanan bawah"],
              ["**Center 70%** (`center`)", "`Ctrl + Alt + C`", "Menulis, membaca, atau fokus di tengah layar"],
            ],
          },
          {
            type: "code",
            caption: "D. Pindah Monitor (Multi-Monitor)",
            content: [
              "┌─────────────────┐         ┌─────────────────┐",
              "│   Monitor 1     │  ═════► │   Monitor 2     │",
              "│  [ VS Code ]    │ Ctrl+   │  [ VS Code ]    │",
              "│   (150% DPI)    │ Alt + N │   (100% DPI)    │",
              "└─────────────────┘         └─────────────────┘",
            ].join("\n"),
          },
          {
            type: "table",
            headers: ["Aksi", "Shortcut", "Perilaku"],
            rows: [
              ["**Pindah ke Monitor Berikutnya** (`move_next_monitor`)", "`Ctrl + Alt + N`", "Memindahkan jendela aktif ke layar berikutnya (urutan kiri -> kanan)"],
              ["**Pindah ke Monitor Sebelumnya** (`move_prev_monitor`)", "`Ctrl + Alt + P`", "Memindahkan jendela aktif ke layar sebelumnya"],
            ],
          },
          {
            type: "bullets",
            items: [
              "**Jendela Maximized tetap maximized:** Jika jendela sedang **Maximized**, Wizzly otomatis me-restore, memindahkannya ke monitor tujuan, lalu **me-maximize ulang** di monitor baru.",
              "**Pemetaan proporsional mixed-DPI:** Jika jendela tidak maximized, posisi dan ukurannya dipetakan secara **proporsional** terhadap *work area* monitor baru (tidak akan kepotong keluar layar meski pindah dari monitor 4K ke 1080p) serta otomatis menyesuaikan **mixed-DPI** (`150% <-> 100%`).",
            ],
          },
        ],
      },
      {
        id: "window-gap",
        title: "Pengaturan Window Gap (Jarak Tepi & Celah)",
        blocks: [
          {
            type: "paragraph",
            text: "Buka **Settings -> Top Menu Bar -> Window Tiling Manager -> Window Edge & Tile Gap** untuk memilih estetika celah antar jendela:",
          },
          {
            type: "bullets",
            items: [
              "**Rapat (`0 px`)** *(default)* — Jendela menempel rapat penuh tanpa ruang terbuang.",
              "**Compact (`6 px`)** — Memberi celah tipis bersih di antara jendela dan tepi layar.",
              "**Airy (`12 px`)** — Gaya *floating tiling* ala macOS/Hyprland agar wallpaper dan kaca Dock/Top Bar lebih menonjol.",
            ],
          },
        ],
      },
      {
        id: "qa-window-tiling",
        title: "FAQ",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Apakah Window Tiling Manager butuh Top Menu Bar aktif?",
                a: "Tidak. Visual Picker tersedia di Top Menu Bar, sedangkan seluruh **Shortcut Global (`Ctrl + Alt + …`)** tetap bekerja penuh meski Top Menu Bar dimatikan (selama lisensi/trial Wizzly Pro aktif dan sakelar *Global Window Tiling Shortcuts* menyala).",
              },
              {
                q: "Kenapa ada jendela tertentu (mis. Settings Admin / Task Manager) yang tidak bergerak?",
                a: "Karena kebijakan keamanan Windows (**UIPI**), aplikasi standar tidak diizinkan mengubah posisi jendela yang berjalan dengan hak *Run as Administrator* (kecuali Wizzly juga dijalankan sebagai Administrator).",
              },
              {
                q: "Apakah shortcut bentrok dengan game, AltGr, atau aplikasi lain?",
                a: "Selama game atau video *fullscreen* berjalan, Wizzly otomatis melepas semua shortcut global, dan kombinasi `AltGr` otomatis diabaikan. Jika masih bentrok dengan aplikasi kerja (VS Code, Photoshop, PowerToys, dll.), ganti **Shortcut Modifier Preset** ke `Ctrl + Shift + Alt` atau `Win + Alt`, klik **Atur Shortcut (*Customize*)** untuk me-remap/mematikan tombol tertentu (aksi bentrok ditandai **`Bentrok`**), atau matikan sakelar **Global Window Tiling Shortcuts** sepenuhnya.",
              },
            ],
          },
        ],
      },
    ],
  },
};
