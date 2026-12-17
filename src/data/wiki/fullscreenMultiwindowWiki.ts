import type { TutorialItem } from "@/data/tutorialTypes";

export const FULLSCREEN_MULTIWINDOW_WIKI: TutorialItem = {
  id: "fullscreen-exceptions-and-multiwindow",
  slug: "fullscreen-exceptions-and-multiwindow",
  category: "dock",
  tier: "free",
  updatedAt: "v0.1.8",
  title: {
    en: "Fullscreen Detection, Exceptions & Multi-Window (CAD / MDI / 3D)",
    id: "Deteksi Fullscreen, Pengecualian Fullscreen & Multi-Window (CAD / MDI / 3D)",
    ms: "Pengesanan Skrin Penuh, Pengecualian & Multi-Window (CAD / MDI / 3D)",
    tr: "Tam Ekran Algılama, İstisnalar ve Çoklu Pencere (CAD / MDI / 3D)",
    "zh-cn": "全屏检测、全屏例外与多窗口支持 (CAD / MDI / 3D)",
    "zh-hant": "全螢幕偵測、全螢幕例外與多視窗支援 (CAD / MDI / 3D)",
    es: "Detección de Pantalla Completa, Excepciones y Multiventana (CAD / MDI / 3D)",
    "pt-br": "Detecção de Tela Cheia, Exceções e Múltiplas Janelas (CAD / MDI / 3D)",
    uk: "Виявлення повноекранного режиму, винятки та кілька вікон (CAD / MDI / 3D)",
    pl: "Wykrywanie pełnego ekranu, wyjątki i wiele okien (CAD / MDI / 3D)",
    vi: "Phát hiện toàn màn hình, Ngoại lệ & Đa cửa sổ (CAD / MDI / 3D)",
  },
  summary: {
    en: "How Wizzly detects fullscreen apps vs CAD/3D/MDI windows (SOLIDWORKS, CorelDRAW, AutoCAD, Blender), configures 1-click Fullscreen Exceptions, and handles Win + 1..0 Dock shortcuts.",
    id: "Cara kerja Wizzly mendeteksi aplikasi fullscreen vs jendela CAD/3D/MDI (SOLIDWORKS, CorelDRAW, AutoCAD, Blender), memakai Pengecualian Fullscreen, serta Q&A shortcut Win + 1..0.",
    ms: "Cara Wizzly mengesan aplikasi skrin penuh berbanding tetingkap CAD/3D/MDI dan menggunakan Pengecualian Skrin Penuh.",
    tr: "Wizzly'nin tam ekran uygulamaları ile CAD/3D/MDI pencerelerini nasıl ayırt ettiğini ve Tam Ekran İstisnalarını nasıl kullanacağınızı öğrenin.",
    "zh-cn": "了解 Wizzly 如何区分全屏游戏视频与 CAD/3D/MDI 窗口，配置一键全屏例外及 Win+1..0 快捷键。",
    "zh-hant": "了解 Wizzly 如何區分全螢幕遊戲影片與 CAD/3D/MDI 視窗，設定一鍵全螢幕例外與 Win+1..0 快捷鍵。",
    es: "Cómo detecta Wizzly apps a pantalla completa frente a ventanas CAD/3D/MDI y cómo configurar Excepciones de Pantalla Completa.",
    "pt-br": "Como o Wizzly diferencia apps em tela cheia de janelas CAD/3D/MDI e como configurar Exceções de Tela Cheia.",
    uk: "Як Wizzly розпізнає повноекранні ігри й вікна CAD/3D/MDI та як налаштувати винятки повного екрана.",
    pl: "Jak Wizzly rozróżnia aplikacje pełnoekranowe od okien CAD/3D/MDI i jak skonfigurować wyjątki pełnego ekranu.",
    vi: "Cách Wizzly phân biệt ứng dụng toàn màn hình với cửa sổ CAD/3D/MDI và thiết lập Ngoại lệ toàn màn hình.",
  },
  sections: {
    en: [
      {
        id: "smart-detection",
        title: "1. How Smart Fullscreen Detection Works in Wizzly",
        blocks: [
          {
            type: "paragraph",
            text: "By default, Wizzly hides the **Dock** and **Dynamic Island (Notch)** while you play fullscreen games or watch fullscreen videos (YouTube / Netflix / VLC / F11) so nothing obstructs your screen.",
          },
          {
            type: "paragraph",
            text: "However, many pro desktop apps (CAD, 3D, video editors, IDEs, and launchers) use custom window chrome or OpenGL/Direct3D viewports that Windows often misreports as fullscreen (`QUNS_RUNNING_D3D_FULL_SCREEN` or monitor-flush rect) when maximized with the Windows Taskbar hidden.",
          },
          {
            type: "paragraph",
            text: "To prevent false fullscreen hiding across desktop apps, Wizzly combines **3 layers of detection**:",
          },
          {
            type: "steps",
            items: [
              "**Fullscreen Exceptions Whitelist:** Any app you add here will **always allow Dock & Notch to appear** (still following your normal Smart Auto-Hide edge hover rules).",
              "**Generic Win32 Structural Detection (Automatic for Desktop Apps):** For non-browser, non-media-player, and non-UWP apps, Wizzly automatically recognizes a normal desktop workspace window if it has an active **Win32 menu bar** (`File / Edit / View / ...`), uses an **MDI container (`MDIClient`)**, or is maximized (`IsZoomed`), non-`WS_POPUP`, and keeps standard window controls (`Minimize`, `Maximize`, `System Menu`).",
              "**Special App Guards with True-Fullscreen Protection:** **SOLIDWORKS suite** (`SLDWORKS.exe`, `eDrawings.exe`, `Visualize.exe`, etc.), **CorelDRAW suite**, and **Game Launchers** (Steam, Epic, Battle.net, EA App, etc.) are treated as normal desktop apps. True fullscreen modes — **Steam Big Picture**, **CorelDRAW F9 Full-Screen Preview**, **browser F11 / HTML5 video**, **VLC / mpv / PotPlayer**, **PowerPoint Presentation**, and **DirectX/Vulkan/OpenGL games** — still hide the Dock & Notch as expected.",
            ],
          },
        ],
      },
      {
        id: "fullscreen-exceptions",
        title: "2. How to Use Fullscreen Exceptions",
        blocks: [
          {
            type: "paragraph",
            text: "If a specialized app is still treated as fullscreen by Windows, you can allow it yourself in **1 click** without waiting for an app update:",
          },
          {
            type: "callout",
            tone: "tip",
            title: "Quick Method (Right-Click Dock Icon)",
            text: "Right-click the app icon on the **Dock** (pinned or running) -> click **Allow in Fullscreen**. A checkmark appears and the rule takes effect immediately. Click again to revoke.",
          },
          {
            type: "steps",
            items: [
              "Open **Wizzly Settings** -> select the **Quiet Mode** tab in the left sidebar (or search `\"Fullscreen\"` in the Settings search bar).",
              "Scroll down to **Fullscreen Exceptions**.",
              "Click **`+ Add App`**.",
              "Pick from **Running Apps**, **Installed & Pinned Apps**, or type the process name directly (e.g., `sldworks.exe`, `blender.exe`, `acad.exe`) and click **`+ Add custom process`**.",
              "To remove an entry from the list, click **`×`** on the right side of the app row.",
            ],
          },
        ],
      },
      {
        id: "exceptions-vs-quiet-mode",
        title: "3. Fullscreen Exceptions vs Quiet Mode",
        blocks: [
          {
            type: "paragraph",
            text: "Both features live in the same Settings tab because both control per-app Dock & Notch visibility, but they do the opposite job:",
          },
          {
            type: "table",
            headers: ["Aspect", "Fullscreen Exceptions", "Quiet Mode"],
            rows: [
              [
                "**Goal**",
                "**Show** Dock & Notch on apps mistakenly detected as fullscreen",
                "**Hide** Dock (and/or Notch) on specific apps even when not fullscreen",
              ],
              [
                "**Use Cases**",
                "SOLIDWORKS, AutoCAD, Blender, CAD/3D/custom-chrome apps blocking Dock & Notch",
                "Lightroom, Premiere, Photoshop, Figma when bottom-edge hover gets in the way of timelines/scrollbars",
              ],
              [
                "**How to Summon**",
                "Hover bottom/top screen edge normally (Smart Auto-Hide works as usual)",
                "Hold the **Emergency Summon Key** (`Alt` / `Ctrl`) at the screen edge or press the `Win` key",
              ],
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "Tip",
            text: "Avoid adding the same app to both lists at once. Use **Fullscreen Exceptions** if you want Dock & Notch to *always be reachable*, or **Quiet Mode** if you want the Dock to *stay hidden on hover*.",
          },
        ],
      },
      {
        id: "multi-window-detection",
        title: "4. How Multi-Window Detection Works (MDI & Secondary Windows)",
        blocks: [
          {
            type: "paragraph",
            text: "Wizzly detects not only regular top-level windows (Chrome, VS Code, Explorer), but also **3 Windows multi-window patterns**:",
          },
          {
            type: "steps",
            items: [
              "**Standard Multi-Instance / Top-Level:** Multiple independent windows of the same app (e.g., 2 Chrome windows, 2 SOLIDWORKS sessions, or 3 Word windows).",
              "**MDI Apps (`MDIClient`) — SOLIDWORKS, CorelDRAW, AutoCAD, Inventor, LTspice, MetaTrader:** When **2 or more documents** are open inside one MDI app (e.g., `Part1.SLDPRT`, `Assembly1.SLDASM`, `Drawing1.SLDDRW`, or `Window -> New Window`), Wizzly detects each `MDIClient` child as an individual window in the Dock **Window Switcher** with title & thumbnail. Clicking a card activates that document (`WM_MDIACTIVATE`), and clicking **`×`** closes only that document (preserving Save prompts), while **Quit** in right-click closes the entire app safely.",
              "**Secondary Owned Windows (`GW_OWNER` without `WS_EX_APPWINDOW`):** Secondary workspace frames (like Blender *New Main Window*, detached Unreal/Unity editors, or secondary CAD frames) are detected automatically on the Dock, while modal dialogs (`Open`, `Save As`, `Options`, `About`, `#32770`) remain filtered out.",
            ],
          },
        ],
      },
      {
        id: "qa-multiwindow",
        title: "5. Q&A & Troubleshooting",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Why did Dock and Notch fail to appear previously when opening SOLIDWORKS?",
                a: "SOLIDWORKS uses a custom MFC frame + OpenGL viewport. When maximized with the Windows Taskbar hidden (or across Span Displays), its rect matches `rcMonitor` and can trigger Windows `QUNS_RUNNING_D3D_FULL_SCREEN`. Wizzly now recognizes SOLIDWORKS and generic CAD/desktop windows as normal work windows so Dock & Notch can always be summoned from screen edges.",
              },
              {
                q: "Why didn't multiple windows in SOLIDWORKS show up on the Dock before?",
                a: "Inside a single SOLIDWORKS session, `.SLDPRT` / `.SLDASM` / `.SLDDRW` files are child windows inside `MDIClient`, not separate top-level Windows windows. Wizzly now scans `MDIClient` (including real-time signature refresh) whenever >= 2 documents are open so every document appears in the Window Switcher.",
              },
              {
                q: "What happens if I only have 1 document open in SOLIDWORKS?",
                a: "With 0 or 1 open document inside `MDIClient`, Wizzly shows 1 standard main SOLIDWORKS entry to avoid duplication. Per-document expansion turns on automatically as soon as **2 or more** documents are open.",
              },
              {
                q: "My CAD/3D app runs as Administrator (Elevated). Is it still supported?",
                a: "**Dock, Notch & multi-window listing:** Fully supported via `TH32CS_SNAPPROCESS` fallback and UIPI-safe `MDIClient` Z-order reading. **Switching / Minimizing elevated windows:** Windows **UIPI** blocks non-Admin apps from sending certain control messages (`WM_MDIACTIVATE` or `SW_MINIMIZE`) to Administrator processes. Run the CAD app without Admin when possible, or use its built-in shortcut (e.g., `Ctrl + Tab` in SOLIDWORKS).",
              },
              {
                q: "Why did SOLIDWORKS/OpenGL document thumbnails sometimes appear black before?",
                a: "Standard `PrintWindow` often captures black frames on hardware-accelerated OpenGL viewports. Wizzly now prioritizes direct screen capture (`BitBlt`) for the active foreground SOLIDWORKS window/document and caches it for the switcher, while disabling `WS_EX_LAYERED` Genie animation on `sldworks*` and MDI children so 3D viewports never flicker or blank out.",
              },
              {
                q: "Does this cause Dock & Notch to pop up during games or fullscreen YouTube/Netflix?",
                a: "**No.** Borderless/exclusive DirectX/Vulkan/OpenGL games, browser F11 / HTML5 fullscreen video (Chrome, Edge, Brave, Firefox, Opera, Vivaldi, Arc, Zen), media players (VLC, mpv, PotPlayer, MPC-HC/BE, Windows Media Player), UWP/Store apps (Netflix, Disney+), and PowerPoint Presentation still hide Dock & Notch — unless you explicitly add them to *Fullscreen Exceptions*.",
              },
              {
                q: "Another desktop app still blocks Dock & Notch when open. What should I do?",
                a: "1) Press **`Win`** once to temporarily summon the Dock above it. 2) Right-click the app icon on the Dock -> choose **Allow in Fullscreen**. 3) Or open **Settings -> Quiet Mode -> Fullscreen Exceptions -> `+ Add App`** and add its `.exe`.",
              },
              {
                q: "What if an MDI app has dozens of internal panels/tabs — will the Dock slow down?",
                a: "No. Wizzly only expands child windows that are actually visible, have a non-empty title, are not toolwindows, have document frames (`WS_CAPTION` / `WS_SYSMENU`), measure at least `120×80`, and caps expansion at **24 documents** per frame. Chrome, VS Code, Notepad++, and Visual Studio do not use `MDIClient` and are unaffected.",
              },
            ],
          },
        ],
      },
      {
        id: "qa-win-numbers",
        title: "6. Q&A — Win + 1..0 Number Shortcuts on Dock",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Why did typing normal numbers (e.g. in WhatsApp) accidentally launch pinned Dock apps on older versions?",
                a: "The Dock shortcut only triggers on **`Win + 1` through `Win + 0`** (mirroring Windows Taskbar shortcuts when *Taskbar Mode = Hide*) — never plain number keys without `Win`. On older builds, a **stale `Win` key state** in the keyboard hook could happen after `Win + L` lock screen, UAC/Admin prompts, sleep/wake, or focusing an Administrator window. Latest builds fix this with dual physical key verification (`is_specific_win_down`), an `<= 8s` hold timeout, auto-reset on `Win + L`, and passing through physical `Win` key-up events.",
              },
              {
                q: "How do I disable Win + 1..0 Dock number shortcuts completely?",
                a: "1) Open **Wizzly Settings** -> **Dock** tab (or search `\"Win + 1\"` / `\"shortcuts\"`). 2) Turn off **Win + 1..0 Dock Shortcuts**. 3) If *Use Windows Key for Launchpad* in the **Start** tab is also off, Wizzly's keyboard hook stops completely (0% keyboard interception).",
              },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Quick Fix for Older Versions",
            text: "If typing numbers ever feels stuck triggering Dock shortcuts on an older build, simply **press and release the `Win` key once** to reset its state, or temporarily switch *Taskbar Mode* from `Hide` to `Auto-Hide` / `Normal` until updating.",
          },
        ],
      },
    ],
    id: [
      {
        id: "smart-detection",
        title: "1. Cara Kerja Deteksi Fullscreen Pintar di Wizzly",
        blocks: [
          {
            type: "paragraph",
            text: "Secara default, Wizzly menyembunyikan **Dock** dan **Dynamic Island (Notch)** saat kamu bermain game *fullscreen* atau menonton video layar penuh (YouTube / Netflix / VLC / F11) agar tidak mengganggu layar.",
          },
          {
            type: "paragraph",
            text: "Namun, banyak aplikasi desktop profesional (CAD, 3D, editor video, IDE, dan launcher) memakai *custom window chrome* atau viewport OpenGL/Direct3D yang saat di-*maximize* (terutama ketika Windows Taskbar disembunyikan) sering dilaporkan Windows seolah-olah *fullscreen* (`QUNS_RUNNING_D3D_FULL_SCREEN` atau rect flush monitor).",
          },
          {
            type: "paragraph",
            text: "Untuk mencegah hal tersebut terjadi secara otomatis di semua aplikasi desktop, Wizzly menggabungkan **3 lapis deteksi**:",
          },
          {
            type: "steps",
            items: [
              "**Whitelist Pengecualian Fullscreen (*Fullscreen Exceptions*):** Aplikasi apa pun yang kamu tambahkan ke daftar ini akan **selalu mengizinkan Dock & Notch tampil** (tetap mengikuti aturan Smart Auto-Hide saat kursor menyentuh tepi bawah/atas layar).",
              "**Deteksi Struktural Win32 Generik (Otomatis untuk Semua Aplikasi Desktop):** Untuk aplikasi non-browser, non-media-player, dan non-UWP, Wizzly otomatis mengenalinya sebagai jendela kerja desktop jika memiliki **Win32 menu bar** aktif (`File / Edit / View / …`), menggunakan container **MDI (`MDIClient`)**, atau berstatus *maximized* (`IsZoomed`), bukan `WS_POPUP`, dan tetap memiliki tombol kontrol jendela standar (`Minimize`, `Maximize`, `System Menu`).",
              "**Pengecualian Khusus dengan Guard Mode Fullscreen Asli:** **SOLIDWORKS suite** (`SLDWORKS.exe`, `eDrawings.exe`, `Visualize.exe`, dll.), **CorelDRAW suite**, serta **Game Launchers** (Steam, Epic, Battle.net, EA App, dll.) diperlakukan sebagai aplikasi desktop normal. Mode fullscreen sejati seperti **Steam Big Picture**, **CorelDRAW F9 Full-Screen Preview**, **browser F11 / video HTML5**, **VLC / mpv / PotPlayer**, **PowerPoint Presentation**, dan **game DirectX/Vulkan/OpenGL** tetap menyembunyikan Dock & Notch seperti biasa.",
            ],
          },
        ],
      },
      {
        id: "fullscreen-exceptions",
        title: "2. Cara Menggunakan Fullscreen Exceptions (Pengecualian Fullscreen)",
        blocks: [
          {
            type: "paragraph",
            text: "Jika suatu saat ada aplikasi khusus yang tetap dianggap fullscreen oleh Windows, kamu bisa mengizinkannya sendiri dalam **1 klik** tanpa menunggu pembaruan aplikasi:",
          },
          {
            type: "callout",
            tone: "tip",
            title: "Cara Cepat (Klik Kanan Ikon di Dock)",
            text: "Klik kanan ikon aplikasi tersebut di **Dock** (baik yang *pinned* maupun yang sedang berjalan) -> klik **Izinkan saat Fullscreen** (*Allow in Fullscreen*). Tanda centang **`✓ Diizinkan saat Fullscreen`** muncul dan aturan langsung aktif seketika. Klik sekali lagi untuk mencabutnya.",
          },
          {
            type: "steps",
            items: [
              "Buka **Wizzly Settings** -> pilih tab **Mode Senyap** (*Quiet Mode*) di sidebar kiri (atau cari `\"Fullscreen\"` di kotak pencarian Settings).",
              "Gulir ke bagian **Pengecualian Fullscreen** (*Fullscreen Exceptions*).",
              "Klik **`+ Tambah App`** (*+ Add App*).",
              "Pilih dari daftar **Sedang Berjalan**, **Aplikasi Terinstal & Tersemat**, atau ketik langsung nama prosesnya (mis. `sldworks.exe`, `blender.exe`, `acad.exe`) lalu klik **`+ Tambah proses kustom`**.",
              "Untuk menghapus dari daftar, klik tombol **`×`** di sebelah kanan nama aplikasi.",
            ],
          },
        ],
      },
      {
        id: "exceptions-vs-quiet-mode",
        title: "3. Perbedaan Fullscreen Exceptions vs Quiet Mode (Mode Senyap)",
        blocks: [
          {
            type: "paragraph",
            text: "Kedua fitur ini berada di tab yang sama karena sama-sama mengatur visibilitas Dock & Notch per aplikasi, tetapi fungsinya berkebalikan:",
          },
          {
            type: "table",
            headers: ["Aspek", "Pengecualian Fullscreen", "Mode Senyap (Quiet Mode)"],
            rows: [
              [
                "**Tujuan**",
                "**Memunculkan** Dock & Notch pada aplikasi yang salah terdeteksi sebagai fullscreen",
                "**Menyembunyikan** Dock (dan/atau Notch) pada aplikasi tertentu meski tidak fullscreen",
              ],
              [
                "**Contoh Kasus**",
                "SOLIDWORKS, AutoCAD, Blender, aplikasi CAD/3D/custom-chrome yang menutupi Dock & Notch",
                "Lightroom, Premiere, Photoshop, Figma, saat tidak ingin hover tepi bawah mengganggu scrollbar/timeline",
              ],
              [
                "**Cara Memunculkan**",
                "Hover tepi bawah/atas layar secara normal (Smart Auto-Hide berjalan biasa)",
                "Tahan **Tombol Panggil Darurat** (`Alt` / `Ctrl`) di tepi layar atau tekan tombol `Win`",
              ],
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "Tips",
            text: "Jangan memasukkan aplikasi yang sama ke kedua daftar sekaligus. Jika tujuanmu ingin Dock & Notch *selalu bisa dipanggil*, gunakan **Fullscreen Exceptions**. Jika ingin Dock *tidak muncul saat kursor menyentuh tepi*, gunakan **Quiet Mode**.",
          },
        ],
      },
      {
        id: "multi-window-detection",
        title: "4. Cara Kerja Deteksi Multiple Windows (MDI & Secondary Windows)",
        blocks: [
          {
            type: "paragraph",
            text: "Wizzly tidak hanya mendeteksi jendela top-level biasa (seperti Chrome, VS Code, atau Explorer), tetapi kini mendukung **3 pola multi-window Windows**:",
          },
          {
            type: "steps",
            items: [
              "**Multi-Instance / Top-Level Standar:** Beberapa jendela independen dari aplikasi yang sama (mis. 2 jendela Chrome, 2 sesi SOLIDWORKS, atau 3 jendela Word).",
              "**Aplikasi MDI (`MDIClient`) — seperti SOLIDWORKS, CorelDRAW, AutoCAD, Inventor, LTspice, MetaTrader:** Saat kamu membuka **2 atau lebih dokumen** di dalam satu aplikasi MDI (mis. `Part1.SLDPRT`, `Assembly1.SLDASM`, `Drawing1.SLDDRW`, atau lewat `Window -> New Window`), Wizzly otomatis mendeteksi setiap dokumen di dalam `MDIClient` sebagai jendela tersendiri di **Window Switcher** lengkap dengan judul dan thumbnail. Klik kartu dokumen untuk mengaktifkannya (`WM_MDIACTIVATE`), klik **`×`** untuk menutup dokumen itu saja (tetap memicu dialog *Save*), sedangkan **Quit** di klik kanan menutup seluruh aplikasi dengan aman.",
              "**Secondary Owned Windows (`GW_OWNER` tanpa `WS_EX_APPWINDOW`):** Jendela kerja kedua yang masih terikat owner (mis. *New Main Window* di Blender, detached editor di Unreal/Unity, atau secondary frame CAD) otomatis terdeteksi di Dock. Dialog modal (`Open`, `Save As`, `Options`, `About`, `#32770`) tetap disaring otomatis.",
            ],
          },
        ],
      },
      {
        id: "qa-multiwindow",
        title: "5. Q&A & Troubleshooting",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Kenapa sebelumnya Dock dan Notch tidak mau muncul saat membuka SOLIDWORKS?",
                a: "SOLIDWORKS memakai custom MFC frame + viewport OpenGL. Saat di-*maximize* dengan taskbar Windows disembunyikan (atau saat mode *Span Displays* lintas monitor), jendelanya rata penuh dengan layar (`rcMonitor`) dan bisa memicu status `QUNS_RUNNING_D3D_FULL_SCREEN` dari Windows. Kini SOLIDWORKS (dan aplikasi desktop/CAD lain secara generik) sudah dikenali sebagai jendela kerja normal sehingga Dock & Notch tetap bisa dipanggil dari tepi layar.",
              },
              {
                q: "Kenapa sebelumnya multiple windows di SOLIDWORKS tidak terdeteksi di Dock?",
                a: "Di dalam satu sesi SOLIDWORKS, setiap file `.SLDPRT` / `.SLDASM` / `.SLDDRW` bukan jendela top-level Windows terpisah, melainkan *child window* di dalam `MDIClient`. Kini Wizzly memindai `MDIClient` (termasuk di signature refresh real-time) begitu ada >= 2 dokumen terbuka, sehingga semua dokumen muncul di Window Switcher dan bisa diklik untuk berpindah langsung.",
              },
              {
                q: "Bagaimana jika saya hanya membuka 1 dokumen di SOLIDWORKS?",
                a: "Jika hanya 0 atau 1 dokumen yang terbuka di dalam `MDIClient`, Wizzly tetap menampilkan 1 entri jendela utama SOLIDWORKS seperti biasa (agar tidak ada duplikasi). Ekspansi per dokumen otomatis aktif begitu ada **2 atau lebih** dokumen terbuka.",
              },
              {
                q: "Aplikasi CAD/3D saya berjalan sebagai Run as Administrator (Elevated). Apakah tetap didukung?",
                a: "**Deteksi Dock, Notch, & daftar multiple windows:** Tetap berjalan penuh via fallback `TH32CS_SNAPPROCESS` dan pembacaan Z-order `MDIClient` yang tidak terhalang UIPI. **Berpindah / Minimize jendela elevated:** Karena kebijakan keamanan Windows **UIPI**, aplikasi non-Admin tidak diizinkan mengirim pesan kontrol tertentu (`WM_MDIACTIVATE` atau `SW_MINIMIZE`) ke proses Administrator. Jalankan aplikasi CAD tanpa Admin jika tidak wajib, atau gunakan pintasan bawaan aplikasi (mis. `Ctrl + Tab` di SOLIDWORKS).",
              },
              {
                q: "Kenapa thumbnail dokumen SOLIDWORKS/OpenGL kadang sebelumnya terlihat hitam?",
                a: "API `PrintWindow` standar Windows sering menghasilkan frame hitam pada viewport OpenGL akselerasi hardware. Wizzly kini memprioritaskan capture layar langsung (`BitBlt`) untuk jendela/dokumen SOLIDWORKS yang aktif di foreground lalu menyimpan cache-nya untuk switcher, serta menonaktifkan animasi `WS_EX_LAYERED` Genie pada `sldworks*` dan MDI child agar viewport 3D tidak berkedip atau blank.",
              },
              {
                q: "Apakah fitur ini membuat Dock & Notch ikut muncul saat main game atau nonton YouTube/Netflix fullscreen?",
                a: "**Tidak.** Game DirectX/Vulkan/OpenGL borderless maupun exclusive fullscreen, browser F11 / HTML5 video fullscreen (Chrome, Edge, Brave, Firefox, Opera, Vivaldi, Arc, Zen), media player (VLC, mpv, PotPlayer, MPC-HC/BE, Windows Media Player), aplikasi UWP/Store (Netflix, Disney+), serta PowerPoint Presentation tetap menyembunyikan Dock & Notch seperti biasa — kecuali jika kamu sendiri sengaja memasukkannya ke *Fullscreen Exceptions*.",
              },
              {
                q: "Aplikasi lain selain SOLIDWORKS masih tidak memunculkan Dock & Notch saat dibuka. Apa yang harus dilakukan?",
                a: "1) Tekan tombol **`Win`** sekali untuk memunculkan Dock sementara di atas aplikasi tersebut. 2) Klik kanan ikon aplikasi di Dock -> pilih **Izinkan saat Fullscreen** (*Allow in Fullscreen*). 3) Atau buka **Settings -> Mode Senyap -> Pengecualian Fullscreen -> `+ Tambah App`** dan tambahkan nama `.exe` aplikasinya.",
              },
              {
                q: "Bagaimana jika sebuah aplikasi MDI punya puluhan tab/sub-panel internal — apakah Dock jadi penuh atau lambat?",
                a: "Tidak. Wizzly hanya mengekspansi child window yang benar-benar visible, punya judul non-kosong, bukan toolwindow, memiliki frame dokumen (`WS_CAPTION` / `WS_SYSMENU`), berukuran minimal `120×80`, dan dibatasi maksimal **24 dokumen** per frame. Aplikasi modern seperti Chrome, VS Code, Notepad++, dan Visual Studio tidak memakai `MDIClient` sehingga tidak terpengaruh sama sekali.",
              },
            ],
          },
        ],
      },
      {
        id: "qa-win-numbers",
        title: "6. Q&A — Shortcut Angka Win + 1..0 di Dock",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Kenapa saat mengetik angka biasa (mis. di WhatsApp) tiba-tiba aplikasi yang di-pin di Dock ikut terbuka?",
                a: "Fitur shortcut Dock sebenarnya hanya berlaku saat kamu menekan **`Win + 1` s.d. `Win + 0`** (meniru shortcut Taskbar Windows ketika *Taskbar Mode = Hide*) — **bukan** angka biasa tanpa `Win`. Pada versi lama, penyebabnya adalah status tombol **`Win` nyangkut (*stale state*)** pada keyboard hook (setelah `Win + L`, prompt UAC/Admin, sleep/wake, atau perpindahan fokus ke jendela *Administrator*). Di versi terbaru, hal ini sudah diperbaiki dengan validasi ganda `is_specific_win_down` + batas tahan aman `<= 8 detik` + auto-reset saat `Win + L`, serta tidak menelan event *physical `Win` key-up*.",
              },
              {
                q: "Bagaimana cara mematikan shortcut angka Win + 1..0 di Dock sepenuhnya?",
                a: "1) Buka **Wizzly Settings** -> pilih tab **Dock** (atau ketik `\"Win + 1\"` / `\"angka\"` di kotak pencarian Settings). 2) Matikan sakelar **Shortcut Win + 1..0 di Dock** (*Win + 1..0 Dock Shortcuts*). 3) Jika opsi *Gunakan Tombol Windows untuk Launchpad* di tab **Start** juga mati, proses keyboard hook Wizzly otomatis berhenti total (0% intersep keyboard).",
              },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Solusi Cepat bagi Pengguna Versi Lama",
            text: "Jika suatu saat mengetik angka terasa memicu shortcut Dock di versi lama, cukup **tekan dan lepas tombol `Win` sekali** untuk me-reset status tombol, atau ubah *Taskbar Mode* dari `Hide` ke `Auto-Hide` / `Normal` sementara sampai memperbarui ke versi terbaru.",
          },
        ],
      },
    ],
  },
};
