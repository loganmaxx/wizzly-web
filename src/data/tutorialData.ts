import { SUPPORTED_LANGUAGES, type Lang, type LocalizedString } from "@/lib/i18n";

export type TutorialLang = Lang;
export const TUTORIAL_LANGUAGES = SUPPORTED_LANGUAGES;

export type TutorialCategory =
  | "all"
  | "getting-started"
  | "notch"
  | "dock"
  | "widgets"
  | "troubleshooting";

export interface TutorialItem {
  id: string;
  slug: string;
  category: Exclude<TutorialCategory, "all">;
  title: LocalizedString;
  summary: LocalizedString;
  steps: { en: string[]; id: string[] } & Partial<Record<Lang, string[]>>;
  updatedAt: string;
}

export interface TutorialUiCopy {
  badge: string;
  heading: string;
  subheading: string;
  moreLanguagesHint: string;
  searchPlaceholder: string;
  emptyTitle: string;
  emptyDescription: string;
  emptyHint: string;
  backHome: string;
  viewPreview: string;
  quickFaq: string;
  reportBug: string;
  categories: Record<TutorialCategory, string>;
}

export const TUTORIAL_UI_COPY: Record<Lang, TutorialUiCopy> = {
  en: {
    badge: "Wizzly Knowledge Base",
    heading: "Tutorials & Common Guides",
    subheading:
      "Step-by-step guides, setup tips, and answers to frequently asked questions for getting the most out of Wizzly on Windows 10 & 11.",
    moreLanguagesHint: "All 11 Wizzly languages supported",
    searchPlaceholder: "Search tutorials...",
    emptyTitle: "Tutorials are coming soon",
    emptyDescription:
      "This tutorial center is currently empty and being prepared. Step-by-step guides for Notch, Liquid Dock, Widgets, Spotlight, and troubleshooting will be published here.",
    emptyHint:
      "In the meantime, you can try the interactive desktop preview, check Quick FAQ, or report an issue.",
    backHome: "Back to Home",
    viewPreview: "Try Interactive Preview",
    quickFaq: "Quick FAQ",
    reportBug: "Report a Bug",
    categories: {
      all: "All",
      "getting-started": "Getting Started",
      notch: "Notch",
      dock: "Dock",
      widgets: "Widgets",
      troubleshooting: "Troubleshooting",
    },
  },
  id: {
    badge: "Pusat Panduan Wizzly",
    heading: "Tutorial & Panduan Umum",
    subheading:
      "Panduan langkah demi langkah, tips pengaturan, dan jawaban untuk hal-hal yang sering ditanyakan saat memakai Wizzly di Windows 10 & 11.",
    moreLanguagesHint: "Mendukung penuh 11 bahasa Wizzly",
    searchPlaceholder: "Cari tutorial...",
    emptyTitle: "Halaman tutorial segera hadir",
    emptyDescription:
      "Daftar tutorial saat ini masih dikosongkan dan sedang disiapkan. Panduan lengkap untuk Notch, Liquid Dock, Widget, Spotlight, dan troubleshooting akan ditambahkan di sini.",
    emptyHint:
      "Sementara itu, kamu bisa coba preview interaktif, cek FAQ singkat, atau laporkan bug jika menemukan kendala.",
    backHome: "Kembali ke Beranda",
    viewPreview: "Coba Preview Interaktif",
    quickFaq: "FAQ Singkat",
    reportBug: "Lapor Bug",
    categories: {
      all: "Semua",
      "getting-started": "Mulai Cepat",
      notch: "Notch",
      dock: "Dock",
      widgets: "Widget",
      troubleshooting: "Troubleshooting",
    },
  },
  ms: {
    badge: "Pusat Panduan Wizzly",
    heading: "Tutorial & Panduan Lazim",
    subheading:
      "Panduan langkah demi langkah, tip tetapan, dan jawapan soalan lazim untuk memaksimumkan penggunaan Wizzly pada Windows 10 & 11.",
    moreLanguagesHint: "Menyokong semua 11 bahasa Wizzly",
    searchPlaceholder: "Cari tutorial...",
    emptyTitle: "Tutorial bakal menyusul",
    emptyDescription:
      "Pusat tutorial ini sedang dikosongkan dan dalam persiapan. Panduan lengkap untuk Notch, Liquid Dock, Widget, Spotlight, dan penyelesaian masalah akan diterbitkan di sini.",
    emptyHint: "Sementara itu, cuba pratonton interaktif, semak FAQ, atau laporkan pepijat.",
    backHome: "Kembali ke Utama",
    viewPreview: "Cuba Pratonton Interaktif",
    quickFaq: "FAQ Pantas",
    reportBug: "Lapor Pepijat",
    categories: {
      all: "Semua",
      "getting-started": "Mula Pantas",
      notch: "Notch",
      dock: "Dock",
      widgets: "Widget",
      troubleshooting: "Penyelesaian Masalah",
    },
  },
  tr: {
    badge: "Wizzly Bilgi Bankası",
    heading: "Rehberler ve Sık Sorulanlar",
    subheading:
      "Windows 10 ve 11'de Wizzly'den en iyi şekilde yararlanmak için adım adım kurulum ipuçları ve yanıtlar.",
    moreLanguagesHint: "11 Wizzly dilinin tamamı desteklenir",
    searchPlaceholder: "Rehberlerde ara...",
    emptyTitle: "Rehberler çok yakında",
    emptyDescription:
      "Bu rehber merkezi şu anda boş ve hazırlanıyor. Notch, Liquid Dock, Widget'lar, Spotlight ve sorun giderme rehberleri yakında burada yayınlanacak.",
    emptyHint: "Bu arada etkileşimli önizlemeyi deneyebilir, SSS'ye bakabilir veya hata bildirebilirsiniz.",
    backHome: "Ana Sayfaya Dön",
    viewPreview: "Etkileşimli Önizleme",
    quickFaq: "Hızlı SSS",
    reportBug: "Hata Bildir",
    categories: {
      all: "Tümü",
      "getting-started": "Başlangıç",
      notch: "Notch",
      dock: "Dock",
      widgets: "Widget'lar",
      troubleshooting: "Sorun Giderme",
    },
  },
  "zh-cn": {
    badge: "Wizzly 知识库",
    heading: "教程与常见指南",
    subheading: "帮助您在 Windows 10 & 11 上充分发挥 Wizzly 潜力的分步教程、设置技巧与常见问题解答。",
    moreLanguagesHint: "全面支持全部 11 种 Wizzly 语言",
    searchPlaceholder: "搜索教程...",
    emptyTitle: "教程即将上线",
    emptyDescription:
      "教程中心目前暂未填充内容，正在整理撰写中。关于灵动岛 Notch、Liquid Dock、桌面小组件、Spotlight 及故障排除的指南将很快发布于此。",
    emptyHint: "在此期间，您可以先体验交互式桌面预览、查看快速 FAQ 或提交问题反馈。",
    backHome: "返回首页",
    viewPreview: "体验交互预览",
    quickFaq: "快速 FAQ",
    reportBug: "报告 Bug",
    categories: {
      all: "全部",
      "getting-started": "快速入门",
      notch: "灵动岛",
      dock: "Dock 栏",
      widgets: "小组件",
      troubleshooting: "故障排除",
    },
  },
  "zh-hant": {
    badge: "Wizzly 知識庫",
    heading: "教學與常見指南",
    subheading: "協助您在 Windows 10 & 11 充分發揮 Wizzly 功能的步驟教學、設定技巧與常見問題解答。",
    moreLanguagesHint: "完整支援全部 11 種 Wizzly 語言",
    searchPlaceholder: "搜尋教學...",
    emptyTitle: "教學即將推出",
    emptyDescription:
      "教學中心目前暫時留空並正在籌備中。關於動態島 Notch、Liquid Dock、桌面小工具、Spotlight 與疑難排解的指南將很快發佈於此。",
    emptyHint: "在此期間，您可先試用互動式桌面預覽、查看快速 FAQ 或回報問題。",
    backHome: "返回首頁",
    viewPreview: "試用互動預覽",
    quickFaq: "快速 FAQ",
    reportBug: "問題回報",
    categories: {
      all: "全部",
      "getting-started": "快速入門",
      notch: "動態島",
      dock: "Dock 欄",
      widgets: "小工具",
      troubleshooting: "疑難排解",
    },
  },
  es: {
    badge: "Base de Conocimiento",
    heading: "Tutoriales y Guías Comunes",
    subheading:
      "Guías paso a paso, consejos de configuración y respuestas a preguntas frecuentes para aprovechar Wizzly en Windows 10 y 11.",
    moreLanguagesHint: "Compatible con los 11 idiomas de Wizzly",
    searchPlaceholder: "Buscar tutoriales...",
    emptyTitle: "Tutoriales próximamente",
    emptyDescription:
      "Esta sección de tutoriales está vacía por ahora mientras preparamos las guías paso a paso para Notch, Liquid Dock, Widgets, Spotlight y solución de problemas.",
    emptyHint: "Mientras tanto, prueba la vista previa interactiva, revisa las FAQ o reporta un fallo.",
    backHome: "Volver al inicio",
    viewPreview: "Probar vista previa",
    quickFaq: "FAQ rápidas",
    reportBug: "Reportar Bug",
    categories: {
      all: "Todos",
      "getting-started": "Primeros pasos",
      notch: "Notch",
      dock: "Dock",
      widgets: "Widgets",
      troubleshooting: "Solución de problemas",
    },
  },
  "pt-br": {
    badge: "Base de Conhecimento",
    heading: "Tutoriais e Guias Comuns",
    subheading:
      "Guias passo a passo, dicas de configuração e respostas às dúvidas mais frequentes sobre o Wizzly no Windows 10 e 11.",
    moreLanguagesHint: "Compatível com todos os 11 idiomas do Wizzly",
    searchPlaceholder: "Buscar tutoriais...",
    emptyTitle: "Tutoriais em breve",
    emptyDescription:
      "Esta central de tutoriais está vazia no momento enquanto preparamos os guias para Notch, Liquid Dock, Widgets, Spotlight e solução de problemas.",
    emptyHint: "Enquanto isso, experimente a prévia interativa, confira o FAQ ou reporte um bug.",
    backHome: "Voltar ao Início",
    viewPreview: "Testar Prévia Interativa",
    quickFaq: "FAQ Rápido",
    reportBug: "Reportar Bug",
    categories: {
      all: "Todos",
      "getting-started": "Primeiros Passos",
      notch: "Notch",
      dock: "Dock",
      widgets: "Widgets",
      troubleshooting: "Solução de Problemas",
    },
  },
  uk: {
    badge: "База знань Wizzly",
    heading: "Посібники та часті запитання",
    subheading:
      "Покрокові інструкції, поради з налаштування та відповіді на популярні запитання щодо Wizzly у Windows 10 і 11.",
    moreLanguagesHint: "Підтримуються всі 11 мов Wizzly",
    searchPlaceholder: "Пошук посібників...",
    emptyTitle: "Посібники незабаром з'являться",
    emptyDescription:
      "Цей розділ наразі порожній і готується до запуску. Тут з'являться інструкції для Notch, Liquid Dock, віджетів, Spotlight і усунення несправностей.",
    emptyHint: "А поки що ви можете спробувати інтерактивний огляд, переглянути FAQ або повідомити про помилку.",
    backHome: "На головну",
    viewPreview: "Спробувати інтерактивний огляд",
    quickFaq: "Швидкий FAQ",
    reportBug: "Повідомити про помилку",
    categories: {
      all: "Усі",
      "getting-started": "Швидкий старт",
      notch: "Notch",
      dock: "Dock",
      widgets: "Віджети",
      troubleshooting: "Вирішення проблем",
    },
  },
  pl: {
    badge: "Baza Wiedzy Wizzly",
    heading: "Poradniki i Częste Pytania",
    subheading:
      "Instrukcje krok po kroku, wskazówki konfiguracji i odpowiedzi na najczęstsze pytania dotyczące Wizzly na Windows 10 i 11.",
    moreLanguagesHint: "Pełne wsparcie dla 11 języków Wizzly",
    searchPlaceholder: "Szukaj poradników...",
    emptyTitle: "Poradniki już wkrótce",
    emptyDescription:
      "Centrum poradników jest obecnie puste i w trakcie przygotowania. Wkrótce pojawią się tu instrukcje dla Notch, Liquid Dock, widżetów, Spotlight i rozwiązywania problemów.",
    emptyHint: "W międzyczasie sprawdź interaktywny podgląd, krótkie FAQ lub zgłoś błąd.",
    backHome: "Wróć na stronę główną",
    viewPreview: "Wypróbuj podgląd",
    quickFaq: "Szybkie FAQ",
    reportBug: "Zgłoś Błąd",
    categories: {
      all: "Wszystkie",
      "getting-started": "Pierwsze kroki",
      notch: "Notch",
      dock: "Dock",
      widgets: "Widżety",
      troubleshooting: "Rozwiązywanie problemów",
    },
  },
  vi: {
    badge: "Trung Tâm Kiến Thức Wizzly",
    heading: "Hướng Dẫn & Câu Hỏi Thường Gặp",
    subheading:
      "Hướng dẫn từng bước, mẹo thiết lập và giải đáp các thắc mắc phổ biến khi sử dụng Wizzly trên Windows 10 & 11.",
    moreLanguagesHint: "Hỗ trợ đầy đủ 11 ngôn ngữ của Wizzly",
    searchPlaceholder: "Tìm hướng dẫn...",
    emptyTitle: "Hướng dẫn sẽ sớm ra mắt",
    emptyDescription:
      "Trang hướng dẫn hiện đang để trống để biên soạn nội dung. Các bài viết chi tiết cho Notch, Liquid Dock, Widget, Spotlight và xử lý sự cố sẽ sớm được đăng tải tại đây.",
    emptyHint: "Trong lúc chờ đợi, bạn có thể thử bản xem trước tương tác, xem FAQ nhanh hoặc báo lỗi.",
    backHome: "Về trang chủ",
    viewPreview: "Thử Xem Trước Tương Tác",
    quickFaq: "FAQ Nhanh",
    reportBug: "Báo Lỗi",
    categories: {
      all: "Tất cả",
      "getting-started": "Bắt đầu",
      notch: "Notch",
      dock: "Dock",
      widgets: "Widget",
      troubleshooting: "Khắc phục sự cố",
    },
  },
};

export const TUTORIAL_ITEMS: TutorialItem[] = [
  {
    id: "smartscreen-and-direct-install",
    slug: "smartscreen-and-direct-install",
    category: "getting-started",
    updatedAt: "v1.1.7",
    title: {
      en: "Install Wizzly Safely & Bypass Windows SmartScreen",
      id: "Cara Install Wizzly & Lewati Windows SmartScreen",
      ms: "Pasang Wizzly dengan Selamat & Lepasi Windows SmartScreen",
      tr: "Wizzly Kurulumu ve Windows SmartScreen'i Geçme",
      "zh-cn": "安全安装 Wizzly 并绕过 Windows SmartScreen",
      "zh-hant": "安全安裝 Wizzly 並略過 Windows SmartScreen",
      es: "Instalar Wizzly de forma segura y omitir Windows SmartScreen",
      "pt-br": "Instalar o Wizzly com segurança e ignorar o Windows SmartScreen",
      uk: "Безпечне встановлення Wizzly та обхід Windows SmartScreen",
      pl: "Bezpieczna instalacja Wizzly i pominięcie Windows SmartScreen",
      vi: "Cài đặt Wizzly an toàn & bỏ qua Windows SmartScreen",
    },
    summary: {
      en: "Why Windows shows an 'Unrecognized App' warning on indie builds and why the direct .exe installer unlocks deeper Taskbar & Dock features.",
      id: "Kenapa muncul peringatan biru SmartScreen di aplikasi indie, cara melewatinya dengan aman, dan keunggulan installer .exe langsung.",
      ms: "Mengapa Windows memaparkan amaran SmartScreen pada aplikasi indie dan sebab pemasang .exe terus disyorkan.",
      tr: "Bağımsız uygulamalarda Windows SmartScreen uyarısının nedeni ve doğrudan .exe kurulumunun avantajları.",
      "zh-cn": "了解独立应用出现 Windows SmartScreen 提示的原因，以及为何推荐使用完整版 .exe 安装包。",
      "zh-hant": "了解獨立應用出現 Windows SmartScreen 提示的原因，以及為何推薦使用完整版 .exe 安裝包。",
      es: "Por qué aparece Windows SmartScreen en apps independientes y por qué se recomienda el instalador .exe directo.",
      "pt-br": "Por que o Windows SmartScreen aparece em apps independentes e por que o instalador .exe direto é recomendado.",
      uk: "Чому з'являється попередження SmartScreen і чому прямий інсталятор .exe надає повні можливості.",
      pl: "Dlaczego pojawia się ostrzeżenie SmartScreen i dlaczego bezpośredni instalator .exe daje pełne możliwości.",
      vi: "Lý do Windows SmartScreen cảnh báo với ứng dụng độc lập và lợi thế của bộ cài .exe trực tiếp.",
    },
    steps: {
      en: [
        "Download the official WizzlySetup .exe from the homepage Download button (recommended over sandboxed Store packages so Wizzly can manage the Windows Taskbar, system tray, and Direct2D overlays properly).",
        "If the blue 'Windows protected your PC' SmartScreen dialog appears, click 'More info' just below the description.",
        "Click 'Run anyway' to start the installer. As a solo indie project, Wizzly does not yet pay for an annual commercial EV code-signing certificate.",
        "After installation finishes, open Wizzly Settings from the system tray or Dock Preferences icon and pick your language in Quick Setup.",
      ],
      id: [
        "Unduh installer resmi WizzlySetup (.exe) dari tombol Download di beranda. Versi .exe langsung disarankan agar integrasi Taskbar, System Tray, dan overlay Direct2D berjalan penuh.",
        "Jika muncul jendela biru 'Windows protected your PC' (SmartScreen), klik tulisan 'More info' di bawah teks peringatan.",
        "Klik tombol 'Run anyway' untuk melanjutkan instalasi. Sebagai proyek indie mandiri, installer belum memakai sertifikat EV komersial berbayar tahunan.",
        "Setelah terpasang, buka Pengaturan Wizzly lewat ikon Tray atau ikon Settings di Dock, lalu pilih bahasa di Pengaturan Cepat (Quick Setup).",
      ],
    },
  },
  {
    id: "taskbar-mode-and-dock-autohide",
    slug: "taskbar-mode-and-dock-autohide",
    category: "dock",
    updatedAt: "v1.1.7",
    title: {
      en: "Taskbar Replacement, Smart Auto-Hide & Genie Effect",
      id: "Sembunyikan Taskbar Windows, Smart Auto-Hide & Efek Genie",
      ms: "Mod Taskbar Windows, Auto-Sembunyi Pintar & Kesan Genie",
      tr: "Windows Görev Çubuğu Modu, Akıllı Gizleme ve Genie Efekti",
      "zh-cn": "隐藏 Windows 任务栏、智能自动隐藏与神奇灯效果",
      "zh-hant": "隱藏 Windows 工作列、智慧自動隱藏與神奇燈效果",
      es: "Ocultar la barra de tareas, Auto-ocultar inteligente y efecto Genie",
      "pt-br": "Ocultar a barra de tarefas, Ocultação inteligente e Efeito Gênio",
      uk: "Приховування панелі завдань, розумне автоприховування та ефект Genie",
      pl: "Ukrywanie paska zadań, inteligentne ukrywanie i efekt Dżina",
      vi: "Ẩn Taskbar Windows, Tự động ẩn thông minh & Hiệu ứng Genie",
    },
    summary: {
      en: "Configure Windows Taskbar Mode (Hide Total / Auto-Hide / Normal), Dock Auto-Hide sensitivity, Genie minimize animation, and quick right-click shortcuts.",
      id: "Atur mode Taskbar Windows (Sembunyikan Total / Otomatis / Normal), sensitivitas Auto-Hide Dock, animasi Genie, serta klik kanan cepat.",
      ms: "Konfigurasikan mod Taskbar Windows, kepekaan Auto-Sembunyi Dock, animasi Genie dan pintasan klik kanan.",
      tr: "Windows Görev Çubuğu modunu, Dock gizleme hassasiyetini, Genie küçültme efektini ve sağ tık kısayollarını ayarlayın.",
      "zh-cn": "配置 Windows 任务栏模式、Dock 自动隐藏灵敏度、神奇灯最小化动画及右键快捷操作。",
      "zh-hant": "設定 Windows 工作列模式、Dock 自動隱藏靈敏度、神奇燈最小化動畫與右鍵捷徑。",
      es: "Configura el modo de barra de tareas, sensibilidad de auto-ocultado, efecto Genie y accesos rápidos con clic derecho.",
      "pt-br": "Configure o modo da barra de tarefas, sensibilidade de auto-ocultação, efeito Gênio e atalhos com o botão direito.",
      uk: "Налаштуйте режим панелі завдань Windows, чутливість автоприховування Dock, ефект Genie та контекстні дії.",
      pl: "Skonfiguruj tryb paska zadań Windows, czułość autoukrywania Docka, efekt Dżina i skróty prawego przycisku.",
      vi: "Cấu hình chế độ Taskbar Windows, độ nhạy tự ẩn Dock, hiệu ứng Genie và phím tắt chuột phải.",
    },
    steps: {
      en: [
        "Open Settings -> Behavior & Taskbar. Under 'Windows Taskbar Mode', choose 'Hide Total' for a pure macOS-style desktop, 'Auto-Hide', or 'Normal'.",
        "Set 'Auto-Hide Dock' to 'Smart' (auto-hides only when an active window overlaps the Dock), 'Always', or 'Never'.",
        "Fine-tune 'Reveal Sensitivity' between Strict (3px edge hit), Normal (4px), or Sensitive (12px), and adjust 'Auto-Hide Delay' from 200ms to 1500ms.",
        "Enable 'Genie Minimize & Restore Effect' for smooth liquid-like window minimizing, or toggle 'Reserve Screen Space for Dock' so maximized windows never cover the Dock.",
        "Tip: Right-click the Start/Launchpad icon on the Dock to trigger the Windows Quick Link menu (Win + X), or right-click the Spaces icon to toggle Show Desktop (Win + D).",
      ],
      id: [
        "Buka Settings -> Perilaku & Taskbar (Behavior & Taskbar). Pada 'Windows Taskbar Mode', pilih 'Hide Total' untuk tampilan bersih penuh, 'Auto-Hide', atau 'Normal'.",
        "Atur 'Auto-Hide Dock' ke 'Smart' (sembunyi otomatis hanya saat jendela aplikasi menyentuh area Dock), 'Always', atau 'Never'.",
        "Sesuaikan 'Reveal Sensitivity' antara Strict (3px), Normal (4px), atau Sensitive (12px), serta atur 'Auto-Hide Delay' dari 200ms hingga 1500ms.",
        "Aktifkan 'Genie Minimize & Restore Effect' untuk animasi minimize halus, atau aktifkan 'Reserve Screen Space for Dock' agar jendela maximize tidak menutupi Dock.",
        "Tips: Klik kanan ikon Start/Launchpad di Dock untuk membuka menu cepat Windows (Win + X), dan klik kanan ikon Spaces untuk Show Desktop (Win + D).",
      ],
    },
  },
  {
    id: "dynamic-island-shelf-karaoke-prayer",
    slug: "dynamic-island-shelf-karaoke-prayer",
    category: "notch",
    updatedAt: "v1.1.7",
    title: {
      en: "Dynamic Island: File Shelf, Floating Karaoke & Prayer Times",
      id: "Dynamic Island: File Shelf, Karaoke Lirik LRCLIB & Jadwal Sholat",
      ms: "Dynamic Island: Rak Fail, Karaoke Terapung & Waktu Solat",
      tr: "Dynamic Island: Dosya Rafı, Yüzen Karaoke ve Namaz Vakitleri",
      "zh-cn": "灵动岛指南：文件暂存架、悬浮歌词与祈祷时间",
      "zh-hant": "靈動島指南：檔案暫存架、懸浮歌詞與祈禱時間",
      es: "Dynamic Island: Bandeja de archivos, Karaoke flotante y horarios",
      "pt-br": "Dynamic Island: Prateleira de arquivos, Karaokê flutuante e horários",
      uk: "Dynamic Island: полиця файлів, плаваючий караоке та час молитви",
      pl: "Dynamic Island: półka plików, pływające karaoke i godziny modlitwy",
      vi: "Dynamic Island: Ngăn chứa tệp, Karaoke nổi & Giờ cầu nguyện",
    },
    summary: {
      en: "Switch between Notch and Island styles, drag files into the Shelf, resize Floating Karaoke with LRCLIB lyrics, and track privacy & prayer indicators.",
      id: "Pilih gaya Notch atau Island, drag-and-drop ke File Shelf, atur jendela Karaoke LRCLIB, dan aktifkan indikator Mic/Kamera serta Jadwal Sholat.",
      ms: "Tukar gaya Notch atau Island, seret fail ke File Shelf, ubah saiz Karaoke LRCLIB dan pantau penunjuk privasi.",
      tr: "Notch veya Island stilini seçin, File Shelf'e dosya bırakın, LRCLIB Karaoke penceresini ayarlayın.",
      "zh-cn": "切换刘海或药丸样式，拖放文件到暂存架，调整 LRCLIB 悬浮歌词并查看隐私/祈祷提醒。",
      "zh-hant": "切換瀏海或膠囊樣式，拖放檔案到暫存架，調整 LRCLIB 懸浮歌詞並檢視隱私/祈禱提醒。",
      es: "Alterna entre Notch e Island, arrastra archivos al estante, redimensiona el Karaoke de LRCLIB y usa el historial.",
      "pt-br": "Alterne entre Notch e Island, arraste arquivos para a prateleira, redimensione o Karaokê LRCLIB e use o histórico.",
      uk: "Перемикайтеся між Notch та Island, перетягуйте файли на полицю, налаштовуйте караоке LRCLIB.",
      pl: "Przełączaj styl Notch/Island, upuszczaj pliki na półkę, dopasuj okno Karaoke LRCLIB i sprawdzaj prywatność.",
      vi: "Chuyển kiểu Notch/Island, kéo thả tệp vào File Shelf, tùy chỉnh Karaoke LRCLIB và chỉ báo quyền riêng tư.",
    },
    steps: {
      en: [
        "Open Settings -> Dynamic Island and choose 'Position Style': 'Notch' (flush against the top screen edge) or 'Island' (floating pill below the top bezel).",
        "Drag any file or image toward the top center of your screen to drop it onto the File Shelf, then drag it out into chat apps, emails, or folders anytime.",
        "While media is playing, open Floating Karaoke from the Notch media pill. Drag any of its 8 edges/corners to resize, or click 'Switch Lyrics' to pick a different LRCLIB track match.",
        "Enable 'Prayer' under Dynamic Island settings, pick your City / Coordinates (or Auto-Detect), and select Kemenag RI, MWL, ISNA, or Umm Al-Qura calculation.",
        "Keep Privacy Indicators and Clipboard History enabled in Dynamic Island to see live Microphone/Camera dots and recall recent copied items right from the notch.",
      ],
      id: [
        "Buka Settings -> Dynamic Island, lalu pilih 'Position Style': 'Notch' (menempel di tepi atas layar) atau 'Island' (kapsul melayang sedikit di bawah tepi).",
        "Tarik (drag) file atau gambar ke bagian atas tengah layar untuk menyimpannya sementara di File Shelf, lalu tarik keluar ke aplikasi chat atau folder kapan saja.",
        "Saat musik diputar, buka Floating Karaoke dari pill media Notch. Kamu bisa mengubah ukurannya dari 8 sisi/sudut, atau klik 'Switch Lyrics' untuk memilih kecocokan lirik LRCLIB lain.",
        "Aktifkan modul 'Prayer' di pengaturan Dynamic Island, isi Kota / Koordinat (atau Auto-Detect), lalu pilih metode hisab Kemenag RI, MWL, ISNA, atau Umm Al-Qura.",
        "Aktifkan juga indikator privasi Kamera/Mikrofon serta Clipboard History agar riwayat salinan terbaru bisa diakses cepat langsung dari area Notch.",
      ],
    },
  },
  {
    id: "direct2d-widgets-depth-ical",
    slug: "direct2d-widgets-depth-ical",
    category: "widgets",
    updatedAt: "v1.1.7",
    title: {
      en: "Desktop Widgets, Clock Depth Effect & iCal Calendar Sync",
      id: "Widget Desktop Direct2D, Efek Kedalaman Jam & Sinkronisasi iCal",
      ms: "Widget Desktop Direct2D, Kesan Kedalaman Jam & Segerak iCal",
      tr: "Direct2D Masaüstü Widget'ları, Saat Derinlik Efekti ve iCal Eşitleme",
      "zh-cn": "Direct2D 桌面小组件、时钟景深效果与 iCal 日历同步",
      "zh-hant": "Direct2D 桌面小工具、時鐘景深效果與 iCal 行事曆同步",
      es: "Widgets Direct2D, efecto de profundidad en reloj y sincronización iCal",
      "pt-br": "Widgets Direct2D, efeito de profundidade no relógio e sincronização iCal",
      uk: "Віджети Direct2D, ефект глибини годинника та синхронізація iCal",
      pl: "Widżety Direct2D, efekt głębi zegara i synchronizacja kalendarza iCal",
      vi: "Tiện ích Direct2D, hiệu ứng chiều sâu đồng hồ & đồng bộ lịch iCal",
    },
    summary: {
      en: "Place Clock, Vinyl Turntable, Calendar, and Sticky Memo on your wallpaper with magnetic snapping, transparent PNG Depth Effect, and .ics calendar feeds.",
      id: "Pasang widget Jam, Vinyl, Kalender, dan Sticky Memo dengan efek tumpuk di belakang subjek wallpaper PNG serta sinkronisasi URL .ics.",
      ms: "Letakkan widget Jam, Vinyl, Kalendar dan Memo Melekit dengan kesan kedalaman PNG serta suapan .ics.",
      tr: "Saat, Plak, Takvim ve Yapışkan Not widget'larını PNG derinlik efekti ve .ics takvim eşitlemesiyle kullanın.",
      "zh-cn": "在桌面放置时钟、黑胶唱片、日历和便签小组件，支持透明 PNG 景深遮挡与 .ics 日历订阅。",
      "zh-hant": "在桌面放置時鐘、黑膠唱片、行事曆與便條紙小工具，支援透明 PNG 景深遮擋與 .ics 訂閱。",
      es: "Coloca Reloj, Tocadiscos, Calendario y Nota Adhesiva con recorte PNG de profundidad y URLs .ics.",
      "pt-br": "Posicione Relógio, Vitrola, Calendário e Nota Adesiva com recorte PNG de profundidade e feeds .ics.",
      uk: "Розміщуйте Годинник, Вініл, Календар і Нотатку з PNG-ефектом глибини та синхронізацією .ics.",
      pl: "Ustaw Zegar, Gramofon, Kalendarz i Notatkę z efektem głębi PNG oraz synchronizacją kalendarza .ics.",
      vi: "Đặt Đồng hồ, Đĩa than, Lịch và Ghi chú với hiệu ứng chiều sâu PNG và đồng bộ lịch .ics.",
    },
    steps: {
      en: [
        "Go to Settings -> Widgets and enable any of the 4 native Direct2D widgets: Clock, Vinyl Turntable, Calendar, or Sticky Memo To-Do.",
        "Drag widgets directly on your desktop — edge guidelines and magnetic snapping help align cards cleanly without overlap.",
        "To place the Clock behind your wallpaper subject, turn on 'Depth Effect (Behind Subject)' in Clock widget settings and select a foreground subject cutout image (.png with transparent background).",
        "In Calendar widget settings, paste an iCalendar / Google Calendar private '.ics' URL into 'Sync iCal / .ics URL' to view upcoming events right on your desktop.",
        "Click on the Sticky Memo widget at any time to add or check off quick to-do notes directly without opening a heavy notes app.",
      ],
      id: [
        "Buka Settings -> Widget (Widgets), lalu aktifkan widget Direct2D yang kamu butuhkan: Jam (Clock), Vinyl Turntable, Kalender, atau Sticky Memo To-Do.",
        "Geser widget langsung di desktop — garis bantu dan magnetic snapping membantu merapikan posisi antar widget secara presisi.",
        "Agar jam terlihat berada di belakang objek wallpaper (seperti iOS/macOS), aktifkan 'Depth Effect (Behind Subject)' pada pengaturan widget Jam lalu pilih gambar potongan objek (.png latar transparan).",
        "Di pengaturan widget Kalender, tempel tautan '.ics' dari Google Calendar / iCalendar ke kolom 'Sync iCal / .ics URL' untuk melihat jadwal langsung di desktop.",
        "Klik widget Sticky Memo kapan saja untuk menulis atau mencentang daftar tugas dengan cepat langsung di atas wallpaper.",
      ],
    },
  },
  {
    id: "spotlight-launchpad-and-shortcuts",
    slug: "spotlight-launchpad-and-shortcuts",
    category: "getting-started",
    updatedAt: "v1.1.7",
    title: {
      en: "Spotlight Search (Alt+Space), Windows Key Launchpad & App Profiles",
      id: "Spotlight Search (Alt+Space), Launchpad Tombol Win & Profil Browser",
      ms: "Carian Spotlight (Alt+Space), Launchpad Kekunci Win & Profil Aplikasi",
      tr: "Spotlight Arama (Alt+Space), Win Tuşu Launchpad ve Tarayıcı Profilleri",
      "zh-cn": "Spotlight 搜索 (Alt+Space)、Win 键启动台与多浏览器配置分离",
      "zh-hant": "Spotlight 搜尋 (Alt+Space)、Win 鍵啟動台與多瀏覽器設定檔分離",
      es: "Búsqueda Spotlight (Alt+Space), Launchpad con tecla Win y perfiles",
      "pt-br": "Busca Spotlight (Alt+Space), Launchpad na tecla Win e perfis",
      uk: "Пошук Spotlight (Alt+Space), Launchpad клавішею Win та профілі",
      pl: "Wyszukiwanie Spotlight (Alt+Space), Launchpad klawiszem Win i profile",
      vi: "Tìm kiếm Spotlight (Alt+Space), Launchpad phím Win & hồ sơ trình duyệt",
    },
    summary: {
      en: "Launch apps and convert units with Alt+Space, bind the Windows key to Wizzly Launchpad, and separate work/personal browser windows cleanly.",
      id: "Cari aplikasi & hitung cepat dengan Alt+Space, ubah tombol Windows menjadi Launchpad, dan pisahkan ikon profil browser di Dock.",
      ms: "Cari aplikasi dengan Alt+Space, pautkan kekunci Windows ke Launchpad dan asingkan profil pelayar di Dock.",
      tr: "Alt+Space ile uygulama arayın, Windows tuşunu Launchpad'e bağlayın ve tarayıcı profillerini ayırın.",
      "zh-cn": "使用 Alt+Space 快速启动应用，将 Win 键绑定到启动台，并在 Dock 中区分不同浏览器配置窗口。",
      "zh-hant": "使用 Alt+Space 快速啟動應用，將 Win 鍵綁定到啟動台，並在 Dock 中區分不同瀏覽器設定檔。",
      es: "Abre apps con Alt+Space, vincula la tecla Windows a Launchpad y separa perfiles de navegador en el Dock.",
      "pt-br": "Abra apps com Alt+Space, vincule a tecla Windows ao Launchpad e separe perfis de navegador no Dock.",
      uk: "Шукайте програми через Alt+Space, призначте клавішу Win для Launchpad і розділяйте профілі браузера.",
      pl: "Uruchamiaj aplikacje skrótem Alt+Space, przypisz klawisz Win do Launchpada i rozdzielaj profile przeglądarek.",
      vi: "Mở ứng dụng với Alt+Space, gán phím Windows cho Launchpad và tách riêng hồ sơ trình duyệt trên Dock.",
    },
    steps: {
      en: [
        "Open Settings -> Start & Search and enable 'Spotlight Search (Alt+Space)' to search apps, files, and quick expressions anywhere in Windows.",
        "Optionally turn on 'Open Wizzly Launchpad with Windows (Start) Key' if you want tapping the Win key to open the full-screen Wizzly Launchpad grid instead of the default Start menu.",
        "In Settings -> Dock Apps, pin your favorite apps or drag executables directly onto the Dock, and customize icon packs (including built-in Wizzly Pack icons).",
        "Keep Multi-Profile browsers (such as Work vs Personal Edge/Chrome/Brave profiles) separated automatically on the Dock so clicking the Work profile never raises the wrong window.",
      ],
      id: [
        "Buka Settings -> Start & Cari (Start & Search), lalu aktifkan 'Spotlight Search (Alt+Space)' untuk mencari aplikasi, file, dan hitungan cepat dari mana saja.",
        "Jika suka tampilan grid layar penuh, aktifkan 'Open Wizzly Launchpad with Windows (Start) Key' agar menekan tombol Windows membuka Wizzly Launchpad.",
        "Di Settings -> Aplikasi Dock (Dock Apps), tambahkan aplikasi favorit atau drag shortcut langsung ke Dock, lalu pilih paket ikon seperti Wizzly Pack.",
        "Profil browser yang berbeda (misalnya Chrome/Edge Kerja vs Pribadi) dipisahkan otomatis di Dock agar jendela tidak saling tertukar saat diklik.",
      ],
    },
  },
  {
    id: "troubleshooting-games-uipi-languages",
    slug: "troubleshooting-games-uipi-languages",
    category: "troubleshooting",
    updatedAt: "v1.1.7",
    title: {
      en: "Troubleshooting: Fullscreen Games, Admin Apps (UIPI) & 11 Languages",
      id: "Solusi Masalah: Game Fullscreen, Aplikasi Admin (UIPI) & Ganti 11 Bahasa",
      ms: "Penyelesaian Masalah: Permainan Skrin Penuh, Aplikasi Admin & 11 Bahasa",
      tr: "Sorun Giderme: Tam Ekran Oyunlar, Yönetici Uygulamaları (UIPI) ve 11 Dil",
      "zh-cn": "常见问题：全屏游戏避让、管理员权限窗口 (UIPI) 与 11 种语言切换",
      "zh-hant": "常見問題：全螢幕遊戲避讓、系統管理員視窗 (UIPI) 與 11 種語言切換",
      es: "Solución de problemas: Juegos a pantalla completa, apps Admin (UIPI) y 11 idiomas",
      "pt-br": "Solução de problemas: Jogos em tela cheia, apps Admin (UIPI) e 11 idiomas",
      uk: "Вирішення проблем: Повноекранні ігри, програми Адміністратора (UIPI) та 11 мов",
      pl: "Rozwiązywanie problemów: Gry pełnoekranowe, aplikacje Admina (UIPI) i 11 języków",
      vi: "Khắc phục sự cố: Game toàn màn hình, ứng dụng Admin (UIPI) & 11 ngôn ngữ",
    },
    summary: {
      en: "How Wizzly avoids interfering with fullscreen games, why Administrator windows ignore non-elevated drag/drop (UIPI), and how to switch or reset settings.",
      id: "Cara Wizzly berhenti otomatis saat main game fullscreen, kendala drag/kontrol jendela Run as Administrator (UIPI), serta cara ganti bahasa atau reset.",
      ms: "Cara Wizzly bersembunyi semasa permainan skrin penuh, had tingkap Admin (UIPI) dan cara menukar bahasa.",
      tr: "Tam ekran oyunlarda otomatik gizlenme, Yönetici pencerelerindeki UIPI sınırı ve dil/ayar sıfırlama adımları.",
      "zh-cn": "全屏游戏/视频自动避让机制、管理员权限窗口的 UIPI 限制说明，以及切换 11 种语言或备份恢复。",
      "zh-hant": "全螢幕遊戲/影片自動避讓機制、系統管理員視窗的 UIPI 限制說明，以及切換 11 種語言或備份還原。",
      es: "Comportamiento en juegos a pantalla completa, límites UIPI en ventanas Admin y cómo cambiar entre los 11 idiomas.",
      "pt-br": "Comportamento em jogos em tela cheia, limites UIPI em janelas Admin e como alternar entre os 11 idiomas.",
      uk: "Поведінка під час повноекранних ігор, обмеження UIPI для вікон адміністратора та вибір з 11 мов.",
      pl: "Zachowanie w grach pełnoekranowych, ograniczenia UIPI dla okien administratora i przełączanie 11 języków.",
      vi: "Tự động ẩn khi chơi game toàn màn hình, giới hạn UIPI với cửa sổ Admin và cách đổi giữa 11 ngôn ngữ.",
    },
    steps: {
      en: [
        "Fullscreen Games & Videos: Wizzly automatically detects true fullscreen apps and hides the Dock and Notch so it never steals focus or causes micro-stutter during gameplay.",
        "Windows Running as Administrator (UIPI): Because Wizzly runs normally without forcing UAC admin prompts, Windows security blocks minimizing/dragging windows launched 'As Administrator' unless Wizzly is launched with matching elevation.",
        "Multi-Monitor Scaling Tips: If icons look slightly off after changing Windows display scaling (e.g. 125% to 100%), open System Tray -> Restart Wizzly so DPI metrics recalibrate cleanly. (Dedicated per-monitor Dock & Notch support is also planned for Wizzly Pro.)",
        "Change Language or Backup Settings: Open Settings -> System & Backup (or Quick Setup) to switch between all 11 supported languages (EN, ID, MS, TR, 简体, 繁體, ES, PT-BR, UK, PL, VI) or export/import your JSON config backup.",
      ],
      id: [
        "Game & Video Fullscreen: Wizzly mendeteksi aplikasi fullscreen secara otomatis lalu menyembunyikan Dock dan Notch agar tidak mencuri fokus klik atau mengganggu FPS.",
        "Aplikasi Run as Administrator (UIPI): Secara default Wizzly berjalan tanpa hak Admin demi keamanan dan kemudahan autostart, sehingga aturan Windows UIPI membatasi kontrol jendela yang dibuka sebagai Administrator.",
        "Perubahan DPI / Scaling Layar: Jika kamu baru mengganti Display Scaling Windows (misalnya 125% ke 100%), klik ikon System Tray Wizzly lalu pilih Restart agar posisi Dock & Widget terkalibrasi ulang.",
        "Ganti Bahasa atau Cadangkan Pengaturan: Buka Settings -> Sistem & Cadangan (System & Backup) atau Quick Setup untuk memilih salah satu dari 11 bahasa (termasuk Bahasa Indonesia) serta ekspor/impor cadangan pengaturan.",
      ],
    },
  },
];
