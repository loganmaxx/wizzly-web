import type { TutorialItem } from "@/data/tutorialTypes";

export const SPOTLIGHT_WIKI: TutorialItem = {
  id: "spotlight-complete-guide",
  slug: "spotlight-complete-guide",
  category: "spotlight",
  tier: "free",
  updatedAt: "v0.1.8",
  title: {
    en: "Wizzly Spotlight (Alt + Space) — Cheat Sheet, Files, Converters & Quick Capture",
    id: "Panduan Lengkap Wizzly Spotlight (Alt + Space) — File, Konverter & Quick Capture",
    ms: "Panduan Lengkap Wizzly Spotlight (Alt + Space) — Fail, Penukar & Quick Capture",
    tr: "Wizzly Spotlight (Alt + Space) — Dosya Arama, Dönüştürücüler ve Hızlı Not",
    "zh-cn": "Wizzly Spotlight (Alt + Space) 完全指南：文件搜索、转换器与快速记录",
    "zh-hant": "Wizzly Spotlight (Alt + Space) 完整指南：檔案搜尋、轉換器與快速記錄",
    es: "Guía de Wizzly Spotlight (Alt + Space) — Archivos, Conversores y Captura Rápida",
    "pt-br": "Guia do Wizzly Spotlight (Alt + Space) — Arquivos, Conversores e Captura Rápida",
    uk: "Посібник Wizzly Spotlight (Alt + Space) — Файли, конвертери та швидкі нотатки",
    pl: "Przewodnik Wizzly Spotlight (Alt + Space) — Pliki, Konwertery i Szybkie Notatki",
    vi: "Hướng dẫn Wizzly Spotlight (Alt + Space) — Tìm tệp, Chuyển đổi & Ghi chú nhanh",
  },
  summary: {
    en: "100% free macOS-style command bar for Windows: fuzzy app launch, on-demand local file search, system actions, math/unit/currency/timezone/color converters, Todo/Note/Pomodoro capture, and Launchpad.",
    id: "Command bar cepat 100% gratis di Windows: cari app, pindai file lokal on-demand, perintah sistem, kalkulator, konversi satuan/kurs/zona waktu/warna, Quick Capture ke Memo/Pomodoro, & FAQ performa.",
    ms: "Bar arahan percuma ala macOS untuk Windows: lancar aplikasi, cari fail tempatan, tindakan sistem, kalkulator dan Quick Capture.",
    tr: "Windows için %100 ücretsiz komut çubuğu: uygulama başlatma, yerel dosya arama, sistem komutları, dönüştürücüler ve Pomodoro yakalama.",
    "zh-cn": "100% 免费的 Windows 命令栏：应用模糊搜索、本地文件按需扫描、系统快捷操作、多合一计算转换器及 Todo/番茄钟快速记录。",
    "zh-hant": "100% 免費的 Windows 命令列：應用模糊搜尋、本機檔案按需掃描、系統捷徑、多合一計算轉換器與 Todo/番茄鐘快速記錄。",
    es: "Barra de comandos 100% gratuita para Windows: apps, búsqueda local de archivos, acciones del sistema, conversores y captura rápida.",
    "pt-br": "Barra de comandos 100% gratuita para Windows: apps, busca local de arquivos, ações do sistema, conversores e captura rápida.",
    uk: "100% безкоштовний командний рядок для Windows: пошук програм і файлів, системні дії, конвертери та швидкий запис.",
    pl: "W 100% darmowy pasek poleceń dla Windows: aplikacje, pliki lokalne, akcje systemowe, konwertery i szybkie notatki.",
    vi: "Thanh lệnh miễn phí 100% cho Windows: tìm ứng dụng, tìm tệp cục bộ, thao tác hệ thống, chuyển đổi và ghi chú nhanh.",
  },
  sections: {
    en: [
      {
        id: "overview-cheat-sheet",
        title: "Quick Cheat Sheet",
        blocks: [
          {
            type: "paragraph",
            text: "**Wizzly Spotlight** is a macOS-style command bar available **100% free** in Wizzly. Press **`Alt + Space`** from anywhere to launch apps, search local files, run system commands, convert units/currencies/timezones/colors, or capture Todos and start Pomodoro timers without leaving your keyboard.",
          },
          {
            type: "callout",
            tone: "info",
            title: "Multi-Monitor & Gaming Friendly",
            text: "Spotlight automatically opens on the **monitor where your cursor is** (supporting mixed DPI like 150% + 100%) and temporarily disables itself while you play fullscreen games or watch fullscreen videos.",
          },
          {
            type: "table",
            headers: ["Action", "Example Input", "Result / Behavior"],
            rows: [
              ["Launch apps", "`vsc`, `chr`, `spotify`, `tm`", "Fuzzy & acronym search (`vsc` -> VS Code, `tm` -> Task Manager)"],
              ["Quick file search", "`invoice`, `.pdf`, `downloads report`", "Shows up to 5 top local files below apps"],
              ["Files-only mode", "`f proposal` or `file `", "Shows up to 10 matching/recent files (leave blank after `f ` for recent files)"],
              ["Calculator", "`125000 * 1.11` or `(500 + 250) / 3`", "Instant evaluation (supports locale comma/dot), press `Enter` to copy"],
              ["Unit conversion", "`10 km to miles`, `75 kg to lb`, `37 c to f`", "Instant copyable conversion (`to`, `in`, `ke`, `->`, `=`)"],
              ["Currency conversion", "`100 usd to idr`, `$25 to idr`, `50 sgd to idr`", "Daily local cached exchange rates (works offline)"],
              ["World clock & timezones", "`time tokyo`, `jam london`, `14:00 wib to est`", "Automatic time conversion including Daylight Saving Time"],
              ["Color converter", "`#3b82f6`, `rgb(59, 130, 246)`, `hsl(217, 91%, 60%)`", "Live color swatch preview + HEX <-> RGB <-> HSL"],
              ["Add instant Todo", "`todo buy usb-c cable` or `t: send draft`", "Added directly to the **Desktop Memo / Todo** widget"],
              ["Add instant Note", "`note new design idea` or `n: meeting at 3pm`", "Appended as a new line in **Desktop Memo**"],
              ["Start Pomodoro / Timer", "`pomo 25`, `focus 45`, `break 5`, `timer 10m`", "Starts countdown immediately in **Dynamic Island Notch**"],
              ["System actions", "`lock`, `sleep`, `mute`, `dnd`, `dark`, `snip`", "1-tap system actions (with 2-step confirmation for critical actions)"],
              ["Web / Google Search", "`github.com` or any query", "Opens URL directly or searches on Google"],
            ],
          },
        ],
      },
      {
        id: "app-search",
        title: "1. App Search & Quick Management",
        blocks: [
          {
            type: "paragraph",
            text: "Type any part of an application name, acronym, or `.exe` filename:",
          },
          {
            type: "bullets",
            items: [
              "**Acronyms / Initials:** `vsc` -> *Visual Studio Code*, `wt` -> *Windows Terminal*, `tm` -> *Task Manager*.",
              "**Multi-word matching:** `ms edge` -> *Microsoft Edge*.",
              "**Pin directly to Dock:** Highlight an app and press **`Ctrl + Enter`** (or click **`+ Dock`**).",
              "**Run as Administrator:** Highlight an app and press **`Ctrl + Shift + Enter`**.",
              "**Right-Click Menu:** Right-click any app result for *Open*, *Run as Administrator*, *Open File Location*, *Pin to Dock*, *Copy Path*, or *Uninstall*.",
            ],
          },
        ],
      },
      {
        id: "local-file-search",
        title: "2. Local File & Folder Search",
        blocks: [
          {
            type: "paragraph",
            text: "Spotlight scans your main working folders **on-demand** with zero heavy background indexing:",
          },
          {
            type: "bullets",
            items: [
              "**Covered Folders:** `Desktop`, `Downloads`, `Documents`, `Pictures` (including OneDrive sync folders if present), plus Windows **`Recent`**.",
              "**Noise Filtered Automatically:** `.git`, `node_modules`, `target`, `dist`, `build`, `__pycache__`, `.venv`, and hidden system files are skipped automatically.",
            ],
          },
          {
            type: "steps",
            items: [
              "**Automatic while typing:** Type at least 2 characters (e.g., `report` or `.pdf`). Up to 5 top matching files appear below app results with folder & size labels (e.g., `Downloads · 1.4 MB`).",
              "**Files-Only Mode (`f ` / `file `):** Type `f ` (with a space) to view your **10 most recent files**, or type `f invoice` / `file .docx` to search up to 10 files without app results.",
              "**Multi-word path queries:** Combine folder and filename keywords like `downloads pdf` or `documents 2026`.",
              "**Quick File Actions:** **`Enter`** opens the file/folder; **`Ctrl + Enter`** opens its containing folder in File Explorer (*Open File Location*); **Right-Click** opens *Open*, *Open File Location*, or *Copy Path*.",
            ],
          },
        ],
      },
      {
        id: "system-actions",
        title: "3. Quick System Actions (1-Tap Commands)",
        blocks: [
          {
            type: "paragraph",
            text: "All actions support both **English and Indonesian** keywords:",
          },
          {
            type: "table",
            headers: ["Action", "Search Keywords", "Safety Guard"],
            rows: [
              ["**Lock Screen**", "`lock`, `kunci`", "Instant"],
              ["**Sleep PC**", "`sleep`, `tidur`, `suspend`", "Instant"],
              ["**Restart PC**", "`restart`, `reboot`, `mulai ulang`", "**2× Enter** (Confirm)"],
              ["**Shut Down PC**", "`shutdown`, `matikan`, `power off`", "**2× Enter** (Confirm)"],
              ["**Toggle Mute Audio**", "`mute`, `bisu`, `volume`, `sound`", "Instant"],
              ["**Toggle Do Not Disturb**", "`dnd`, `fokus`, `jangan ganggu`", "Instant"],
              ["**Toggle Dark / Light Theme**", "`dark`, `light`, `theme`, `tema`", "Instant"],
              ["**Screenshot / Snipping Tool**", "`snip`, `screenshot`, `capture`", "Instant"],
              ["**Clear Clipboard History**", "`clear clipboard`, `clip` *(pinned items stay safe)*", "Instant"],
              ["**Empty Recycle Bin**", "`empty trash`, `recycle bin`", "**2× Enter** (Confirm)"],
              ["**Restart Windows Explorer**", "`restart explorer`, `explorer` *(fixes frozen taskbar/desktop)*", "**2× Enter** (Confirm)"],
              ["**Display Settings**", "`display`, `monitor`, `layar`", "Instant"],
              ["**Quick Folders**", "`downloads`, `desktop`, `documents`, `pictures`", "Instant"],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "2-Step Confirmation Guard",
            text: "For critical actions (*Restart*, *Shut Down*, *Empty Recycle Bin*, *Restart Explorer*), pressing `Enter` once highlights the row orange (**\"Press Enter again to confirm\"** for 3.5 seconds). Press `Enter` again to run, or press `Esc` to cancel.",
          },
        ],
      },
      {
        id: "calculator-converters",
        title: "4. Calculator & Smart Converters",
        blocks: [
          {
            type: "paragraph",
            text: "Press **`Enter`** on any converter or math result to copy it straight to your Clipboard and close Spotlight:",
          },
          {
            type: "bullets",
            items: [
              "**Math Calculator:** Supports `+`, `-`, `*`, `/`, `%`, exponent `^`, parentheses `(...)`, and both Indonesian (`2,5 * 1.000`) and international (`2.5 * 1,000`) number formats — e.g., `(250000 - 15000) / 3`, `2^10`, `1.500.000 * 0,11`.",
              "**Unit Converter (100% Offline):** Use `to`, `in`, `ke`, `->`, or `=` across Length (`mm`, `cm`, `m`, `km`, `in`, `ft`, `yd`, `mi`), Weight (`mg`, `g`, `ons`, `kg`, `ton`, `oz`, `lb`), Temperature (`c`, `f`, `k`), Data (`b`, `kb`, `mb`, `gb`, `tb`), Volume (`ml`, `l`, `floz`, `cup`, `gal`), Speed (`m/s`, `kmh`, `mph`, `knots`), Time (`s`, `min`, `h`, `day`, `week`), and Area (`m2`, `km2`, `ha`, `sqft`, `acre`).",
              "**Currency Converter (Daily Local Cache):** Supports 20+ currencies (`USD`, `IDR`, `SGD`, `MYR`, `EUR`, `GBP`, `JPY`, `KRW`, `AUD`, `CAD`, `CNY`, `HKD`, `THB`, `PHP`, `VND`, `INR`, `SAR`, `AED`, `CHF`, `NZD`, `TWD`). Rates are fetched at most once every 24h only when you type a currency query and cached locally for offline use.",
              "**World Time & Timezones (100% Offline):** Check cities (`time tokyo`, `jam london`, `waktu new york`, `jam makkah`, `time singapore`) or convert (`14:00 wib to est`, `9am pst ke wib`, `10:30 utc to jst`). Supports `WIB`, `WITA`, `WIT`, `UTC`/`GMT`, `SGT`, `MYT`, `JST`, `KST`, `IST`, `EST`/`EDT`, `CST`, `PST`/`PDT`, `CET`, `AEST`, and major world cities.",
              "**Color Converter (HEX <-> RGB <-> HSL):** Type `#3b82f6` or `#fff` to preview the swatch and convert to `rgb(...)` & `hsl(...)` (`Enter` copies RGB); type `rgb(59, 130, 246)` or `hsl(217, 91%, 60%)` to get `#HEX` (`Enter` copies HEX).",
            ],
          },
        ],
      },
      {
        id: "quick-capture",
        title: "5. Quick Capture (Linked to Desktop Memo & Notch Pomodoro)",
        blocks: [
          {
            type: "paragraph",
            text: "Capture ideas or launch a focus session in 2 seconds without minimizing your active window:",
          },
          {
            type: "bullets",
            items: [
              "**Add Todo to Desktop Memo:** Type **`todo <task>`**, **`t: <task>`**, or **`tugas <task>`** (e.g., `todo send client invoice`) and press `Enter` — adds a checklist item straight to **Desktop Memo** (auto-enables the widget if off).",
              "**Add Note to Desktop Memo:** Type **`note <text>`**, **`memo <text>`**, **`catatan <text>`**, or **`n: <text>`** and press `Enter` — appends a new line to **Desktop Memo**.",
              "**Start Pomodoro / Timer in Dynamic Island Notch:** Type **`pomo`**, **`pomo 25`**, **`focus 45`**, **`fokus 50`**, **`timer 10m`**, **`break 5`**, or **`istirahat 15`** (`1–180` min) and press `Enter` — starts the timer on the Notch **Timer / Pomodoro** tab (and syncs across monitors if using Pro Multi-Monitor).",
            ],
          },
        ],
      },
      {
        id: "shortcuts",
        title: "6. Full Keyboard Shortcuts Reference",
        blocks: [
          {
            type: "table",
            headers: ["Shortcut", "Action"],
            rows: [
              ["`Alt + Space`", "Open / close Spotlight (on cursor monitor)"],
              ["`↑` / `↓`", "Move result selection up / down"],
              ["`Enter`", "Open app/file, run action, copy conversion, or save Quick Capture"],
              ["`Ctrl + Enter`", "**Pin app to Dock** (on App result) or **Open File Location** (on File/Folder result)"],
              ["`Ctrl + Shift + Enter`", "Run application as **Administrator**"],
              ["`Right-Click`", "Open context menu (*Open*, *Run as Admin*, *Open File Location*, *Copy Path*, *Pin*)"],
              ["`Esc`", "Close context menu / close Spotlight"],
            ],
          },
        ],
      },
      {
        id: "qa-spotlight",
        title: "7. FAQ & Performance Notes",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Does local file search constantly consume CPU or RAM in the background?",
                a: "No. Wizzly **never** runs a 24/7 background file indexer. A lightweight scan (capped at depth 2 and 1,600 entries across main working folders) only runs when you type in Spotlight and is cached for 30 seconds. When Spotlight closes, its WebView2 window is suspended (`TrySuspend`), keeping idle CPU at `0%`.",
              },
              {
                q: "Why doesn't Alt + Space open while I'm playing a fullscreen game?",
                a: "Wizzly automatically detects fullscreen apps (D3D/Vulkan/OpenGL games, borderless fullscreen, fullscreen video) and temporarily unregisters `Alt + Space` so game keyboard inputs are never interrupted. It re-registers automatically as soon as you exit fullscreen or `Alt + Tab`.",
              },
              {
                q: "Is my search history or Quick Capture data sent to a server?",
                a: "No. App search, local file scanning, calculator, unit/time/color converters, Memo notes, and Pomodoro timers run **100% locally on your PC**. Network access only occurs if you explicitly choose *Google Search*, open a URL, or refresh the 24-hour currency cache on a currency query.",
              },
            ],
          },
        ],
      },
    ],
    id: [
      {
        id: "overview-cheat-sheet",
        title: "Ringkasan Cepat (Cheat Sheet)",
        blocks: [
          {
            type: "paragraph",
            text: "**Wizzly Spotlight** adalah *command bar* cepat bergaya macOS yang tersedia **100% gratis** di Wizzly. Cukup tekan **`Alt + Space`** dari layar mana saja untuk membuka aplikasi, mencari file lokal, menjalankan perintah sistem, menghitung & mengonversi satuan/mata uang/zona waktu/warna, hingga mencatat Todo atau menyalakan Pomodoro di Dynamic Island tanpa melepas keyboard.",
          },
          {
            type: "callout",
            tone: "info",
            title: "Multi-Monitor & Gaming Friendly",
            text: "Spotlight otomatis terbuka di **monitor tempat kursor berada** (mendukung monitor beda DPI seperti 150% + 100%) dan otomatis nonaktif sementara saat kamu bermain game atau menonton video *fullscreen* agar tidak mengganggu.",
          },
          {
            type: "table",
            headers: ["Yang Ingin Dilakukan", "Contoh Ketikan di Spotlight", "Hasil / Aksi"],
            rows: [
              ["Buka aplikasi", "`vsc`, `chr`, `spotify`, `tm`", "Pencarian fuzzy & singkatan (`vsc` -> VS Code, `tm` -> Task Manager)"],
              ["Cari file cepat", "`invoice`, `.pdf`, `downloads laporan`", "Menampilkan hingga 5 file lokal teratas di bawah aplikasi"],
              ["Fokus cari file saja", "`f proposal` atau `file `", "Menampilkan hingga 10 file terbaru/cocok (kosongkan setelah `f ` untuk file terbaru)"],
              ["Kalkulator", "`125000 * 1,11` atau `(500 + 250) / 3`", "Hitung instan (mendukung koma/titik lokal), tekan `Enter` untuk salin"],
              ["Konversi satuan", "`10 km to miles`, `75 kg ke lb`, `37 c to f`", "Hasil instan siap salin (`to`, `in`, `ke`, `->`, `=`)"],
              ["Konversi mata uang", "`100 usd to idr`, `$25 ke idr`, `50 sgd to idr`", "Kurs harian tersimpan lokal (tetap jalan saat offline)"],
              ["Jam dunia & zona waktu", "`time tokyo`, `jam london`, `14:00 wib to est`", "Konversi waktu otomatis (termasuk *Daylight Saving Time*)"],
              ["Konversi warna", "`#3b82f6`, `rgb(59, 130, 246)`, `hsl(217, 91%, 60%)`", "Preview kotak warna + konversi HEX <-> RGB <-> HSL"],
              ["Tambah Todo instan", "`todo beli kabel usb-c` atau `tugas kirim draft`", "Langsung masuk ke widget **Desktop Memo / Todo**"],
              ["Tambah Catatan instan", "`note ide desain baru` atau `catatan meeting jam 3`", "Langsung ditambahkan sebagai baris baru di **Desktop Memo**"],
              ["Mulai Pomodoro / Timer", "`pomo 25`, `focus 45`, `break 5`, `timer 10m`", "Langsung menjalankan hitung mundur di **Dynamic Island Notch**"],
              ["Perintah sistem", "`lock`, `sleep`, `mute`, `dnd`, `dark`, `snip`", "Aksi sistem 1-ketik (dengan konfirmasi 2-langkah untuk aksi berisiko)"],
              ["Buka website / Google", "`github.com` atau ketik pertanyaan apa saja", "Buka URL langsung atau cari di Google"],
            ],
          },
        ],
      },
      {
        id: "app-search",
        title: "1. Pencarian Aplikasi & Manajemen Cepat",
        blocks: [
          {
            type: "paragraph",
            text: "Ketik sebagian nama aplikasi, singkatan, atau nama file `.exe`:",
          },
          {
            type: "bullets",
            items: [
              "**Singkatan / Inisial:** `vsc` -> *Visual Studio Code*, `wt` -> *Windows Terminal*, `tm` -> *Task Manager*.",
              "**Multi-kata:** `ms edge` -> *Microsoft Edge*.",
              "**Pin langsung ke Dock:** Sorot aplikasi lalu tekan **`Ctrl + Enter`** (atau klik tombol **`+ Dock`**).",
              "**Jalankan sebagai Administrator:** Sorot aplikasi lalu tekan **`Ctrl + Shift + Enter`**.",
              "**Menu Klik Kanan:** Klik kanan pada hasil aplikasi untuk *Open*, *Run as Administrator*, *Open File Location*, *Pin to Dock*, *Copy Path*, atau *Uninstall*.",
            ],
          },
        ],
      },
      {
        id: "local-file-search",
        title: "2. Pencarian File & Folder Lokal",
        blocks: [
          {
            type: "paragraph",
            text: "Spotlight memindai folder kerja utama kamu secara **on-demand** (tidak ada proses *indexing* berat di latar belakang):",
          },
          {
            type: "bullets",
            items: [
              "**Folder yang dicakup:** `Desktop`, `Downloads`, `Documents`, `Pictures` (termasuk sinkronisasi OneDrive jika ada), serta Windows **`Recent`**.",
              "**Folder berat dilewati otomatis:** `.git`, `node_modules`, `target`, `dist`, `build`, `__pycache__`, `.venv`, dan file tersembunyi sistem tidak akan mengotori hasil.",
            ],
          },
          {
            type: "steps",
            items: [
              "**Otomatis saat mengetik:** Ketik minimal 2 huruf (mis. `laporan` atau `.pdf`). Hingga 5 file paling relevan muncul di bawah hasil aplikasi dengan label lokasi dan ukuran (contoh: `Downloads · 1.4 MB`).",
              "**Mode khusus file (`f ` / `file `):** Ketik `f ` (diikuti spasi) tanpa kata kunci untuk langsung melihat **10 file terbaru** kamu, atau ketik `f invoice` / `file .docx` untuk mencari hingga 10 file tanpa tercampur daftar aplikasi.",
              "**Pencarian multi-kata:** Gabungkan nama folder & nama file, misalnya `downloads pdf` atau `documents 2026`.",
              "**Aksi cepat pada file:** **`Enter`** membuka file/folder langsung; **`Ctrl + Enter`** membuka folder lokasi file di File Explorer (*Open File Location*); **Klik Kanan** untuk *Open*, *Open File Location*, atau *Copy Path*.",
            ],
          },
        ],
      },
      {
        id: "system-actions",
        title: "3. Quick System Actions (Perintah Sistem 1-Ketik)",
        blocks: [
          {
            type: "paragraph",
            text: "Semua aksi mendukung kata kunci **Bahasa Inggris & Bahasa Indonesia**:",
          },
          {
            type: "table",
            headers: ["Aksi", "Kata Kunci Pencarian", "Pengaman Konfirmasi"],
            rows: [
              ["**Lock Screen**", "`lock`, `kunci`", "Langsung"],
              ["**Sleep PC**", "`sleep`, `tidur`, `suspend`", "Langsung"],
              ["**Restart PC**", "`restart`, `reboot`, `mulai ulang`", "**2× Enter** (Konfirmasi)"],
              ["**Shut Down PC**", "`shutdown`, `matikan`, `power off`", "**2× Enter** (Konfirmasi)"],
              ["**Toggle Mute Audio**", "`mute`, `bisu`, `volume`, `sound`", "Langsung"],
              ["**Toggle Do Not Disturb**", "`dnd`, `fokus`, `jangan ganggu`", "Langsung"],
              ["**Toggle Dark / Light Theme**", "`dark`, `light`, `theme`, `tema`", "Langsung"],
              ["**Screenshot / Snipping Tool**", "`snip`, `screenshot`, `capture`", "Langsung"],
              ["**Clear Clipboard History**", "`clear clipboard`, `clip` *(item yang di-pin tetap aman)*", "Langsung"],
              ["**Empty Recycle Bin**", "`empty trash`, `recycle bin`", "**2× Enter** (Konfirmasi)"],
              ["**Restart Windows Explorer**", "`restart explorer`, `explorer` *(saat taskbar/desktop macet)*", "**2× Enter** (Konfirmasi)"],
              ["**Display Settings**", "`display`, `monitor`, `layar`", "Langsung"],
              ["**Folder Cepat**", "`downloads`, `desktop`, `documents`, `pictures`", "Langsung"],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Tentang Konfirmasi 2-Langkah",
            text: "Untuk aksi kritis (*Restart*, *Shut Down*, *Empty Recycle Bin*, *Restart Explorer*), menekan `Enter` pertama kali akan menandai baris menjadi oranye (**\"Enter lagi untuk konfirmasi\"** selama 3,5 detik). Tekan `Enter` sekali lagi untuk menjalankan, atau abaikan / tekan `Esc` untuk batal.",
          },
        ],
      },
      {
        id: "calculator-converters",
        title: "4. Kalkulator & Smart Converter",
        blocks: [
          {
            type: "paragraph",
            text: "Tekan **`Enter`** pada hasil mana pun untuk langsung menyalin hasilnya ke Clipboard dan menutup Spotlight:",
          },
          {
            type: "bullets",
            items: [
              "**Kalkulator Matematika:** Mendukung `+`, `-`, `*`, `/`, `%`, pangkat `^`, tanda kurung `(...)`, serta format angka Indonesia (`2,5 * 1.000`) maupun internasional (`2.5 * 1,000`). Contoh: `(250000 - 15000) / 3`, `2^10`, `1.500.000 * 0,11`.",
              "**Konversi Satuan (100% Offline):** Gunakan penghubung `to`, `in`, `ke`, `->`, atau `=` untuk Panjang (`mm`, `cm`, `m`, `km`, `in`/`inci`, `ft`/`kaki`, `yd`, `mi`), Berat (`mg`, `g`/`gram`, `ons`, `kg`, `ton`, `oz`, `lb`), Suhu (`c`/`celcius`, `f`/`fahrenheit`, `k`/`kelvin`), Data (`b`, `kb`, `mb`, `gb`, `tb`), Volume (`ml`, `l`/`liter`, `floz`, `cup`, `gal`), Kecepatan (`m/s`, `kmh`, `mph`, `knots`), Waktu (`s`/`detik`, `min`/`menit`, `h`/`jam`, `day`/`hari`, `week`/`minggu`), dan Luas (`m2`, `km2`, `ha`/`hektar`, `sqft`, `acre`).",
              "**Konversi Mata Uang (Cache Harian Lokal):** Mendukung 20+ mata uang utama (`USD`, `IDR`, `SGD`, `MYR`, `EUR`, `GBP`, `JPY`, `KRW`, `AUD`, `CAD`, `CNY`, `HKD`, `THB`, `PHP`, `VND`, `INR`, `SAR`, `AED`, `CHF`, `NZD`, `TWD`). Kurs diambil sekali per 24 jam hanya saat kamu mengetik kueri mata uang dan tetap jalan saat offline.",
              "**Jam Dunia & Konversi Zona Waktu (100% Offline):** Cek jam kota (`time tokyo`, `jam london`, `waktu new york`, `jam makkah`, `time singapore`) atau konversi (`14:00 wib to est`, `9am pst ke wib`, `10:30 utc to jst`). Mendukung `WIB`, `WITA`, `WIT`, `UTC`/`GMT`, `SGT`, `MYT`, `JST`, `KST`, `IST`, `EST`/`EDT`, `CST`, `PST`/`PDT`, `CET`, `AEST`, serta kota besar dunia.",
              "**Konversi Warna (HEX <-> RGB <-> HSL):** Ketik `#3b82f6` atau `#fff` untuk preview kotak warna asli + hasil `rgb(...)` & `hsl(...)` (`Enter` salin RGB); ketik `rgb(59, 130, 246)` atau `hsl(217, 91%, 60%)` untuk hasil `#HEX` (`Enter` salin HEX).",
            ],
          },
        ],
      },
      {
        id: "quick-capture",
        title: "5. Quick Capture (Terhubung ke Desktop Memo & Notch Pomodoro)",
        blocks: [
          {
            type: "paragraph",
            text: "Catat ide atau mulai sesi fokus dalam 2 detik tanpa meminimalkan aplikasi yang sedang kamu buka:",
          },
          {
            type: "bullets",
            items: [
              "**Tambah Todo ke Desktop Memo:** Ketik **`todo <isi tugas>`**, **`t: <isi tugas>`**, atau **`tugas <isi tugas>`** (contoh: `todo kirim invoice ke klien`) lalu tekan `Enter` -> langsung muncul sebagai *checklist item* baru di widget **Desktop Memo** (widget otomatis aktif jika sebelumnya mati).",
              "**Tambah Catatan ke Desktop Memo:** Ketik **`note <isi catatan>`**, **`memo <isi catatan>`**, **`catatan <isi catatan>`**, atau **`n: <isi catatan>`** lalu tekan `Enter` -> ditambahkan di baris baru pada **Desktop Memo**.",
              "**Mulai Pomodoro / Timer di Dynamic Island Notch:** Ketik **`pomo`**, **`pomo 25`**, **`focus 45`**, **`fokus 50`**, **`timer 10m`**, **`break 5`**, atau **`istirahat 15`** (rentang `1–180` menit) lalu tekan `Enter` -> timer langsung berjalan di tab **Timer / Pomodoro** Dynamic Island Notch (otomatis tersinkron ke semua monitor jika memakai Pro Multi-Monitor).",
            ],
          },
        ],
      },
      {
        id: "shortcuts",
        title: "6. Daftar Lengkap Shortcut Keyboard",
        blocks: [
          {
            type: "table",
            headers: ["Shortcut", "Fungsi"],
            rows: [
              ["`Alt + Space`", "Buka / tutup Spotlight (di monitor kursor)"],
              ["`↑` / `↓`", "Pindah pilihan hasil ke atas / bawah"],
              ["`Enter`", "Buka app/file, jalankan aksi, salin hasil konversi, atau simpan Quick Capture"],
              ["`Ctrl + Enter`", "**Pin aplikasi ke Dock** (pada hasil App) atau **Buka lokasi folder** (pada hasil File/Folder)"],
              ["`Ctrl + Shift + Enter`", "Jalankan aplikasi sebagai **Administrator**"],
              ["`Klik Kanan`", "Buka menu konteks (*Open*, *Run as Admin*, *Open File Location*, *Copy Path*, *Pin*)"],
              ["`Esc`", "Tutup menu konteks / tutup Spotlight"],
            ],
          },
        ],
      },
      {
        id: "qa-spotlight",
        title: "7. FAQ & Catatan Performa",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Apakah pencarian file lokal memakan CPU/RAM terus-menerus?",
                a: "Tidak. Wizzly **tidak** menjalankan *background file indexer* 24/7. Pemindaian ringan (terbatas kedalaman 2 level & maksimal 1.600 entri di folder kerja utama) hanya dijalankan saat kamu mengetik pencarian di Spotlight dan di-cache selama 30 detik. Saat Spotlight ditutup, jendela WebView2 otomatis ditangguhkan (`TrySuspend`) sehingga pemakaian CPU idle tetap `0%`.",
              },
              {
                q: "Kenapa shortcut Alt + Space tidak muncul saat saya bermain game?",
                a: "Wizzly secara otomatis mendeteksi aplikasi *fullscreen* (game D3D/Vulkan/OpenGL, borderless fullscreen, dan video layar penuh) lalu melepas sementara registrasi `Alt + Space` agar input keyboard game tidak terganggu. Begitu kamu keluar fullscreen atau `Alt + Tab`, shortcut otomatis aktif kembali.",
              },
              {
                q: "Apakah data pencarian atau catatan saya dikirim ke server?",
                a: "Tidak. Seluruh pencarian aplikasi, pemindaian file lokal, kalkulator, konversi satuan/waktu/warna, catatan Memo, dan Pomodoro berjalan **100% lokal di PC kamu**. Koneksi internet hanya digunakan bila kamu secara eksplisit memilih *Google Search*, membuka URL, atau saat memperbarui cache kurs mata uang 24-jam.",
              },
            ],
          },
        ],
      },
    ],
  },
};
