import type { TutorialItem } from "@/data/tutorialTypes";

export const WORKSPACES_WIKI: TutorialItem = {
  id: "workspaces-and-profiles",
  slug: "workspaces-and-profiles",
  category: "pro",
  tier: "pro",
  updatedAt: "v0.1.8",
  title: {
    en: "Workspaces / Profiles — 1-Click Work Modes (Wizzly Pro)",
    id: "Workspaces / Profiles — 1-Klik Mode Kerja (Wizzly Pro)",
    ms: "Workspaces / Profiles — Mod Kerja 1-Klik (Wizzly Pro)",
    tr: "Çalışma Alanları / Profiller — Tek Tıkla Çalışma Modları (Wizzly Pro)",
    "zh-cn": "工作区 / 模式配置 — 一键切换工作模式 (Wizzly Pro)",
    "zh-hant": "工作區 / 模式設定檔 — 一鍵切換工作模式 (Wizzly Pro)",
    es: "Espacios de Trabajo / Perfiles — Modos en 1 Clic (Wizzly Pro)",
    "pt-br": "Espaços de Trabalho / Perfis — Modos em 1 Clique (Wizzly Pro)",
    uk: "Робочі простори / Профілі — режими роботи в 1 клік (Wizzly Pro)",
    pl: "Obszary robocze / Profile — tryby pracy jednym kliknięciem (Wizzly Pro)",
    vi: "Không gian làm việc / Hồ sơ — Chế độ làm việc 1 chạm (Wizzly Pro)",
  },
  summary: {
    en: "Switch between Coding, Design, Gaming, or Meeting modes in 1 click from Top Menu Bar or Spotlight — swapping Dock icons, auto-launching & auto-tiling apps, DND, and Theme.",
    id: "Berpindah mode kerja (Coding, Design, Gaming, Meeting) dalam 1 klik dari Top Menu Bar atau Spotlight — otomatis ganti ikon Dock, buka & tata jendela via Auto-Tiling, atur DND, dan Tema.",
    ms: "Tukar mod kerja seperti Coding, Design, Gaming atau Meeting dalam 1 klik dengan tukar Dock, Auto-Launch dan Auto-Tiling.",
    tr: "Tek tıkla Coding, Design, Gaming veya Meeting modlarına geçin; Dock simgelerini değiştirin, uygulamaları açıp hizalayın.",
    "zh-cn": "一键切换 Coding、Design、Gaming 或 Meeting 模式，自动更换 Dock 图标、启动并平铺窗口、切换勿扰与主题。",
    "zh-hant": "一鍵切換 Coding、Design、Gaming 或 Meeting 模式，自動更換 Dock 圖示、啟動並平鋪視窗、切換勿擾與主題。",
    es: "Cambia entre modos Coding, Design, Gaming o Meeting en 1 clic con cambio de Dock y mosaico automático.",
    "pt-br": "Alterne entre modos Coding, Design, Gaming ou Meeting em 1 clique trocando o Dock e organizando janelas.",
    uk: "Перемикайтеся між режимами Coding, Design, Gaming або Meeting в 1 клік зі зміною Dock і авторозміщенням вікон.",
    pl: "Przełączaj tryby Coding, Design, Gaming lub Meeting jednym kliknięciem ze zmianą Docka i automatycznym układem okien.",
    vi: "Chuyển chế độ Coding, Design, Gaming hoặc Meeting chỉ với 1 chạm: đổi Dock, tự mở và chia cửa sổ.",
  },
  sections: {
    en: [
      {
        id: "overview",
        title: "What Workspaces / Profiles Do",
        blocks: [
          {
            type: "paragraph",
            text: "**Workspaces / Profiles** is a productivity feature in **Wizzly Pro** that lets you switch work modes — such as **Coding**, **Design**, **Gaming**, or **Meeting** — in **1 click** from Top Menu Bar, Spotlight, or Settings.",
          },
          {
            type: "bullets",
            items: [
              "Switches your **Dock icon profile** for that mode (with automatic Default Dock backup & restore).",
              "Launches designated apps (or focuses them if already open) and immediately positions them via **Win32 Auto-Tiling**.",
              "Toggles **Do Not Disturb (DND)** and **Theme (Dark / Light)** automatically.",
              "Shows a subtle status pill in **Dynamic Island / Notch** when switching modes.",
            ],
          },
        ],
      },
      {
        id: "first-workspace",
        title: "1. Create Your First Workspace (Under 30 Seconds)",
        blocks: [
          {
            type: "steps",
            items: [
              "Open **Wizzly Settings -> Workspaces** (under *Appearance & Shell*, marked with the `PRO` badge).",
              "In **Active Mode & Quick Templates**, click any quick template: **`+ Coding`** (finds IDE/editor on **Left 2/3** + Browser on **Right 1/3**, **DND ON**, **Dark Mode**), **`+ Design`** (Figma/Photoshop/Blender/Canva/Corel **Full** + Browser **Right 1/2**), **`+ Gaming`** (**DND ON** & **Dark Mode**), **`+ Meeting`** (Zoom/Teams/Discord/WhatsApp/Telegram + **DND ON**), or **`+ Custom`** (blank profile).",
              "Click **Edit** on a workspace card to customize its name, icon, accent color, custom Dock layout, or auto-launch app list.",
            ],
          },
        ],
      },
      {
        id: "workspace-settings",
        title: "2. Settings Inside Each Workspace",
        blocks: [
          {
            type: "table",
            headers: ["Setting", "Function"],
            rows: [
              ["**Name, Icon & Accent Color**", "Visually distinguishes each workspace in Settings cards, **Top Menu Bar** pill, and **Notch** notification color (8 icons & 6 accent colors)."],
              ["**Do Not Disturb (`Keep / ON / OFF`)**", "Automatically enables or disables Windows Do Not Disturb when entering the workspace."],
              ["**Theme (`Keep / Dark / Light`)**", "Switches Wizzly theme automatically (e.g., *Dark* for Coding/Gaming, *Light* for daytime Meeting, or *Keep* to leave unchanged)."],
              ["**Dock Icon Profile (*Capture Current Dock*)**", "Click **Save Current Dock** to bind your current Dock app arrangement to this workspace. Switching to another workspace or **Default** swaps the Dock automatically."],
              ["**Auto-Launch & Auto-Tiling Apps**", "Pick apps from your Dock to auto-launch when active, with optional window slots (**Default**, **Left 1/2**, **Right 1/2**, **Left 2/3**, **Right 1/3**, **Full**, or **Center**)."],
            ],
          },
          {
            type: "code",
            caption: "Coding Mode Auto-Tiling Illustration (Left 2/3 + Right 1/3)",
            content: [
              "┌───────────────────────────┬─────────────┐",
              "│                           │             │",
              "│    VS Code / Antigravity  │   Browser   │",
              "│         (Left 2/3)        │ (Right 1/3) │",
              "│                           │             │",
              "└───────────────────────────┴─────────────┘",
            ].join("\n"),
          },
        ],
      },
      {
        id: "switching-workspaces",
        title: "3. 3 Fastest Ways to Switch Workspaces",
        blocks: [
          {
            type: "code",
            caption: "A. From Top Menu Bar Pro (1-Click)",
            content: [
              "┌────────────────────────────────────────────────────────────────────────┐",
              "│  [W]  Antigravity  File  Edit  View  Go  Window  Help  [● Coding] ...  │",
              "└────────────────────────────────────────────────────────────────────────┘",
              "                                                              ▲",
              "                                                 Click to switch Workspace",
            ].join("\n"),
          },
          {
            type: "steps",
            items: [
              "**From Top Menu Bar Pro (1-Click):** Once at least 1 Workspace is created, a **Workspace pill** appears on the left side of the Top Menu Bar. Click it to pick a mode or **`Default (Standard)`** (also supports macOS-style *hover-switch* while another left menu is open).",
              "**From Spotlight (`Alt + Space`):** Press **`Alt + Space`**, type a workspace name (`coding`, `gaming`, `meeting`, `default`) — or type **`ws`** / **`workspace`** to list all profiles — then press **`Enter`**.",
              "**From Settings -> Workspaces:** Click **`Activate`** on any workspace card, or **`Back to Default`** at the top to restore your standard Dock & mode.",
            ],
          },
        ],
      },
      {
        id: "dock-backup-and-autolaunch",
        title: "4. Default Dock Backup & Smart Auto-Launch",
        blocks: [
          {
            type: "bullets",
            items: [
              "**Default Dock Protection (Anti-Loss):** Before activating a Workspace with a **Custom Dock Profile** for the first time, Wizzly automatically saves a snapshot of your original Dock layout (`proDefaultDockAppsSnapshot`). Selecting **`Default (Standard)`** (or a Workspace using Default Dock) restores **100%** of your icons, folders, and order. Workspaces that never clicked *Save Current Dock* leave your Dock untouched.",
              "**Smart Auto-Launch & Auto-Tiling (Zero Duplicates):** Wizzly runs Win32 positioning on a background thread so the UI never freezes. For each app in **Auto-Launch**, Wizzly checks by `.exe` if it is **already running** — if open, it restores, focuses, and tiles it without spawning duplicates; if not open, it launches it, waits up to ~4.8s for the main window, and tiles it while respecting *Window Tiling Gap* and Top Bar / Dock reserved space.",
            ],
          },
        ],
      },
      {
        id: "workflow-tips",
        title: "5. Favorite Workflow Tips",
        blocks: [
          {
            type: "bullets",
            items: [
              "**Separate Work & Chill Docks:** Arrange your everyday Dock first (this becomes **Default**). Then customize your Dock for coding (IDE, Terminal, Browser, Postman, Notion) and click **Settings -> Wizzly Pro -> Workspaces -> Coding -> Edit -> Save Current Dock**. Click **Back to Default** and you now have 2 distinct Docks you can swap in 1 click.",
              "**Pair with Window Tiling Gap:** Set your preferred margin in **Settings -> Dynamic Island -> Window Tiling Manager**; Workspaces Auto-Tiling automatically honors that gap.",
              "**Instant Meeting Mode:** Add Zoom/Teams to **Meeting** with **Full** + **DND ON**. Whenever an urgent call starts, press `Alt + Space` -> type `meet` -> `Enter` to silence notifications and bring up the meeting window full-screen.",
            ],
          },
        ],
      },
      {
        id: "qa-workspaces",
        title: "6. Q&A & Troubleshooting",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Why hasn't the Workspace pill appeared in my Top Menu Bar?",
                a: "The Workspace pill stays hidden while your Workspaces list is empty to keep the Top Bar clean. As soon as you create at least **1 Workspace** in **Settings -> Workspaces**, the pill appears automatically.",
              },
              {
                q: "Can I lose my original Dock if I delete an active Workspace?",
                a: "No. If you delete or deactivate a Workspace, click **Back to Default** (or pick **Default** from Top Bar / Spotlight) to restore your Default Dock snapshot. You can also export a full JSON config backup anytime in **Settings -> System & Backup**.",
              },
              {
                q: "My app launched when activating a Workspace, but it wasn't tiled immediately — why?",
                a: "Heavy apps (like Android Studio, Photoshop, or game launchers) can take longer than 5 seconds to spawn their main window. Simply click **Activate** once more (or trigger the workspace in Spotlight) — since the app is already open, Wizzly tiles it in `< 50 ms` without relaunching.",
              },
              {
                q: "Do Workspaces run continuously in the background and use RAM/CPU?",
                a: "Not at all. Workspaces are **event-driven** (only executing briefly when you switch modes). On standby, CPU usage is **0%**.",
              },
              {
                q: "Are Workspaces included in the Free version?",
                a: "Workspaces are part of **Wizzly Pro** (alongside *Multi-Monitor*, *Top Menu Bar*, and *Window Tiling*). You can try all Pro features with a **7-day free trial** directly from **Settings -> Wizzly Pro**.",
              },
            ],
          },
        ],
      },
    ],
    id: [
      {
        id: "overview",
        title: "Apa Fungsi Workspaces / Profiles?",
        blocks: [
          {
            type: "paragraph",
            text: "**Workspaces / Profiles** adalah fitur produktivitas di **Wizzly Pro** yang memungkinkan kamu berpindah mode kerja — seperti **Coding**, **Design**, **Gaming**, atau **Meeting** — hanya dalam **1 klik** dari Top Menu Bar, Spotlight, atau Settings.",
          },
          {
            type: "bullets",
            items: [
              "Mengganti **profil ikon Dock** khusus untuk mode tersebut (dengan backup & pemulihan Dock Default otomatis).",
              "Membuka aplikasi yang kamu tentukan (atau memfokuskan jika sudah berjalan) dan langsung menatanya ke layar via **Auto-Tiling Win32**.",
              "Mengatur **Do Not Disturb (DND)** dan **Tema (Dark / Light)** secara otomatis.",
              "Menampilkan pil notifikasi halus di **Dynamic Island / Notch** saat mode aktif.",
            ],
          },
        ],
      },
      {
        id: "first-workspace",
        title: "1. Cara Membuat Workspace Pertama (Kurang dari 30 Detik)",
        blocks: [
          {
            type: "steps",
            items: [
              "Buka **Wizzly Settings -> Workspaces** (di sidebar grup *Appearance & Shell*, dengan lencana `PRO`).",
              "Di bagian **Mode Aktif & Template Cepat**, klik salah satu tombol **Tambah cepat** (*Quick Templates*): **`+ Coding`** (IDE/editor di **Kiri 2/3** + Browser di **Kanan 1/3**, **DND ON**, **Dark Mode**), **`+ Design`** (Figma/Photoshop/Blender/Canva/Corel di **Penuh** + Browser di **Kanan 1/2**), **`+ Gaming`** (**DND ON** & **Dark Mode**), **`+ Meeting`** (Zoom/Teams/Discord/WhatsApp/Telegram + **DND ON**), atau **`+ Kustom`** (mulai dari profil kosong).",
              "Klik tombol **Edit** pada kartu workspace jika ingin menyesuaikan nama, ikon, warna aksen, Dock khusus, atau daftar aplikasi auto-launch.",
            ],
          },
        ],
      },
      {
        id: "workspace-settings",
        title: "2. Pengaturan di Dalam Setiap Workspace",
        blocks: [
          {
            type: "table",
            headers: ["Pengaturan", "Fungsi"],
            rows: [
              ["**Nama, Ikon, & Warna Aksen**", "Membedakan tiap workspace secara visual di kartu Settings, pil **Top Menu Bar**, dan warna notifikasi di **Notch** (8 pilihan ikon & 6 warna aksen)."],
              ["**Do Not Disturb (`Tetap / ON / OFF`)**", "Menyalakan atau mematikan mode Jangan Ganggu Windows secara otomatis saat masuk workspace."],
              ["**Tema (`Tetap / Dark / Light`)**", "Memindahkan tema Wizzly secara otomatis (misal *Dark* untuk Coding/Gaming, *Light* untuk Meeting/siang hari, atau *Tetap* agar tidak mengubah tema)."],
              ["**Profil Ikon Dock (*Capture Current Dock*)**", "Klik **Simpan Dock Saat Ini** untuk menyimpan susunan aplikasi Dock yang sedang terpasang ke workspace ini. Saat workspace lain atau **Default** dipilih, Dock otomatis ikut berubah."],
              ["**Aplikasi Auto-Launch & Auto-Tiling**", "Pilih aplikasi dari Dock untuk dibuka otomatis saat workspace aktif, lengkap dengan slot posisi jendela (**Bawaan**, **Kiri 1/2**, **Kanan 1/2**, **Kiri 2/3**, **Kanan 1/3**, **Penuh**, atau **Tengah**)."],
            ],
          },
          {
            type: "code",
            caption: "Ilustrasi Auto-Tiling Mode Coding (Kiri 2/3 + Kanan 1/3)",
            content: [
              "┌───────────────────────────┬─────────────┐",
              "│                           │             │",
              "│    VS Code / Antigravity  │   Browser   │",
              "│         (Kiri 2/3)        │ (Kanan 1/3) │",
              "│                           │             │",
              "└───────────────────────────┴─────────────┘",
            ].join("\n"),
          },
        ],
      },
      {
        id: "switching-workspaces",
        title: "3. Cara Berpindah Workspace (3 Cara Tercepat)",
        blocks: [
          {
            type: "code",
            caption: "A. Dari Top Menu Bar Pro (1-Klik)",
            content: [
              "┌────────────────────────────────────────────────────────────────────────┐",
              "│  [W]  Antigravity  File  Edit  View  Go  Window  Help  [● Coding] ...  │",
              "└────────────────────────────────────────────────────────────────────────┘",
              "                                                              ▲",
              "                                               Klik untuk ganti Workspace",
            ].join("\n"),
          },
          {
            type: "steps",
            items: [
              "**Dari Top Menu Bar Pro (1-Klik):** Begitu minimal 1 Workspace dibuat, muncul **pil Workspace** di sisi kiri **Top Menu Bar**. Klik pil tersebut untuk memilih mode atau **`Default (Standar)`** (mendukung *hover-switch* ala macOS saat menu kiri Top Bar terbuka).",
              "**Dari Spotlight (`Alt + Space`):** Tekan **`Alt + Space`**, ketik nama workspace (`coding`, `gaming`, `meeting`, `default`) — atau ketik **`ws`** / **`workspace`** untuk menampilkan semua profil — lalu tekan **`Enter`**.",
              "**Dari Settings -> Workspaces:** Klik tombol **`Aktifkan`** pada kartu workspace mana pun, atau klik **`Kembali ke Default`** di bagian atas untuk memulihkan Dock & mode standar.",
            ],
          },
        ],
      },
      {
        id: "dock-backup-and-autolaunch",
        title: "4. Cara Kerja Backup Dock Default & Auto-Launch",
        blocks: [
          {
            type: "bullets",
            items: [
              "**Perlindungan Dock Default (Anti-Hilang):** Sebelum pertama kali mengaktifkan Workspace yang memiliki **Profil Dock Khusus**, Wizzly otomatis menyimpan cadangan (*snapshot*) seluruh susunan Dock asli kamu ke `proDefaultDockAppsSnapshot`. Saat memilih **`Default (Standar)`** (atau Workspace dengan Dock Default), seluruh ikon, folder, dan urutan Dock asli kamu **dipulihkan 100% utuh**. Workspace yang tidak menekan *Simpan Dock Saat Ini* tidak mengubah Dock sama sekali.",
              "**Smart Auto-Launch & Auto-Tiling (Tanpa Duplikat):** Engine Win32 Wizzly berjalan di *background thread* sehingga UI tetap responsif tanpa *freeze*. Untuk setiap aplikasi di **Auto-Launch**, Wizzly memeriksa berdasarkan `.exe` apakah sudah berjalan — jika **sudah terbuka**, langsung di-restore, difokuskan, dan di-tile tanpa membuka jendela ganda; jika **belum berjalan**, diluncurkan otomatis, ditunggu hingga jendela utamanya muncul (~4,8 detik), lalu ditata sambil menghormati *Window Tiling Gap* dan ruang Top Bar/Dock.",
            ],
          },
        ],
      },
      {
        id: "workflow-tips",
        title: "5. Tips Workflow Favorit",
        blocks: [
          {
            type: "bullets",
            items: [
              "**Pisahkan Dock Kerja & Dock Santai:** Susun Dock seperti biasa untuk sehari-hari (ini akan jadi **Default**), lalu ubah susunan Dock khusus coding (IDE, Terminal, Browser, Postman, Notion) dan buka **Settings -> Wizzly Pro -> Workspaces -> Coding -> Edit -> Simpan Dock Saat Ini**. Klik **Kembali ke Default** -> kini kamu punya 2 Dock berbeda yang bisa ditukar dalam 1 klik!",
              "**Kombinasikan dengan Window Tiling Gap:** Atur jarak tepi (*Window Gap*) di **Settings -> Dynamic Island -> Window Tiling Manager**; Auto-Tiling dari Workspaces otomatis ikut memakai jarak tepi tersebut.",
              "**Cepat Masuk Meeting:** Tambahkan Zoom/Teams ke Workspace **Meeting** dengan posisi **Penuh** + **DND ON**. Begitu ada panggilan mendadak, tekan `Alt + Space` -> ketik `meet` -> `Enter` untuk membisukan notifikasi dan membuka jendela meeting penuh.",
            ],
          },
        ],
      },
      {
        id: "qa-workspaces",
        title: "6. Q&A & Troubleshooting",
        blocks: [
          {
            type: "qa",
            items: [
              {
                q: "Kenapa pil Workspace belum muncul di Top Menu Bar saya?",
                a: "Pil Workspace di Top Menu Bar otomatis disembunyikan jika daftar Workspaces kamu masih kosong agar Top Bar tetap bersih. Begitu kamu membuat minimal **1 Workspace** di **Settings -> Workspaces**, pil tersebut otomatis tampil.",
              },
              {
                q: "Apakah Dock asli saya bisa hilang kalau saya menghapus Workspace yang sedang aktif?",
                a: "Tidak. Jika kamu menghapus atau menonaktifkan Workspace, klik **Kembali ke Default** (atau pilih **Default** dari Top Bar / Spotlight) untuk memulihkan snapshot Dock Default. Untuk keamanan ekstra, kamu juga selalu bisa mem-backup konfigurasi penuh Wizzly lewat **Settings -> System & Backup**.",
              },
              {
                q: "Aplikasi saya terbuka saat Workspace aktif, tapi posisinya belum langsung ter-tile?",
                a: "Beberapa aplikasi berat (misalnya Android Studio, Photoshop, atau game launcher) membutuhkan waktu startup lebih dari 5 detik sebelum jendela utamanya muncul. Kamu cukup menekan **Aktifkan** sekali lagi (atau ketik nama workspace di Spotlight lalu tekan `Enter`) — karena aplikasi sudah terbuka, Wizzly langsung menata posisinya dalam `< 50 ms` tanpa meluncurkannya ulang.",
              },
              {
                q: "Apakah Workspaces berjalan terus di latar belakang dan memakan RAM/CPU?",
                a: "Tidak sama sekali. Workspaces bersifat *event-driven* (hanya bekerja sesaat ketika kamu mengklik tombol pindah mode). Saat standby, konsumsi CPU-nya **0%**.",
              },
              {
                q: "Apakah Workspaces tersedia di versi Gratis?",
                a: "Workspaces adalah fitur **Wizzly Pro** (melengkapi *Multi-Monitor*, *Top Menu Bar*, dan *Window Tiling*). Kamu bisa mencobanya penuh lewat **uji coba gratis 7 hari** langsung dari tab **Settings -> Wizzly Pro**.",
              },
            ],
          },
        ],
      },
    ],
  },
};
