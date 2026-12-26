import type { Lang } from "@/lib/i18n";
import type { LegalDocument } from "@/data/legalTypes";

export const PRIVACY_POLICY_DOCS: Record<Lang, LegalDocument> = {
  en: {
    badge: "Privacy Policy",
    heading: "Privacy Policy — Wizzly & Wizzly Pro",
    updatedLabel: "Last updated",
    updatedDate: "December 26, 2026",
    appLabel: "Application",
    appValue: "Wizzly (Windows Desktop — Standalone .exe & Microsoft Store MSIX)",
    websiteLabel: "Official Website",
    intro:
      "Your privacy matters. Wizzly is built as a local-first Windows desktop application — no mandatory account, no ad tracking, and we never sell user data.",
    sections: [
      {
        title: "1. Data Processed Strictly Locally (Never Sent to Any Server)",
        intro: ["Most Wizzly features operate 100% locally on your PC, including:"],
        bullets: [
          {
            text: "Dock, Notch, Themes, Workspaces, App Folders, and Desktop Widgets settings (stored in your local Windows app config folder).",
          },
          {
            label: "Clipboard History",
            text: "stored locally on your device, never synced to the cloud, and automatically skips password managers.",
          },
          {
            label: "Notch Quick Convert",
            text: "all image, PDF, ZIP, JSON, Markdown, and media conversions run completely offline on your PC.",
          },
          {
            label: "Wizzly Drop (LAN Drop)",
            text: "transfers files and text strictly over your local Wi-Fi network between your phone and PC without passing through any internet server.",
          },
          {
            label: "Installed Apps & Spotlight",
            text: "reads local apps and files directly on Windows.",
          },
        ],
      },
      {
        title: "2. Wizzly Pro Licensing & Payment Data",
        intro: ["When you start the 7-Day Free Trial or activate Wizzly Pro:"],
        bullets: [
          {
            label: "Anonymous Device ID",
            text: "Wizzly generates a one-way cryptographic SHA-256 hash (wzd_...) from local machine identifiers. This hash cannot be reversed into personal information and is used solely to enforce the 1-trial-per-PC rule and the 2-PC device limit per Redeem Key.",
          },
          {
            label: "PC Name & IP Address",
            text: "Activating a license also sends your PC's name, so that your devices can be told apart. When you start a trial or a checkout, our server keeps a one-way hash of your IP address, not the address itself.",
          },
          {
            label: "Offline License Token",
            text: "Upon activation, wizzly.web.id issues an Ed25519-signed token stored locally (pro-entitlement.json) so Wizzly Pro works seamlessly offline, with periodic background revalidation.",
          },
          {
            label: "Indonesia Payments (Midtrans via wizzly.web.id/pro/)",
            text: "QRIS, GoPay, and Virtual Account payments are processed exclusively by Midtrans. Wizzly never accesses or stores your bank credentials or card details.",
          },
          {
            label: "International Payments (Ko-fi / PayPal)",
            text: "International payments are processed exclusively by Ko-fi and PayPal (or supported card processors on Ko-fi). Wizzly never accesses or stores your credit card numbers or PayPal account credentials.",
          },
          {
            label: "License Email Delivery & Recovery",
            text: "We retain only the minimal records needed to deliver, support, and recover your license (checkout email, order/transaction ID, and license key status). Automated license emails are sent via Resend solely for license delivery — never for marketing spam.",
          },
        ],
      },
      {
        title: "3. Optional Third-Party Services",
        intro: ["Certain optional features contact external endpoints only when enabled or used:"],
        bullets: [
          {
            label: "Weather & Prayer Times",
            text: "Sends the city or coordinates you have set to Open-Meteo to fetch the forecast. What you type to search for a city is sent to Open-Meteo and OpenStreetMap (Nominatim).",
          },
          {
            label: "Automatic Location",
            text: "When you use automatic location, Wizzly asks Windows for your location and sends the coordinates to OpenStreetMap (Nominatim) to find the city name. If that is not available, or if no city is set, ipwho.is or GeoJS (get.geojs.io) estimates your city from your IP address.",
          },
          {
            label: "Lyrics",
            text: "When media is playing with lyrics active, Wizzly sends only track title, artist, album, and duration to public lyrics APIs (LRCLIB and/or LyricsPlus / YouLy+) with no user account or personal identifiers.",
          },
          {
            label: "Custom ICS Calendars",
            text: "If you add an .ics calendar URL, Wizzly fetches that feed directly from the URL you provide.",
          },
          {
            label: "National Holidays",
            text: "If you turn on national holidays, Wizzly downloads that country's public holiday calendar from Google Calendar. This does not involve a Google account.",
          },
          {
            label: "Exchange Rates",
            text: "Spotlight downloads current exchange rates from open.er-api.com. The amounts you convert are not sent.",
          },
        ],
      },
      {
        title: "4. Windows System Permissions",
        bullets: [
          {
            label: "Windows Location Permission (Optional)",
            text: "Used for two things, and only when you use them: Windows 11 requires it to list nearby Wi-Fi networks, and automatic location uses it to find your city for weather and prayer times. Wizzly does not track your location and never sends it to our own servers.",
          },
        ],
      },
      {
        title: "5. Security, Website & Data Retention",
        bullets: [
          {
            text: "All requests to wizzly.web.id are encrypted via HTTPS (TLS).",
          },
          {
            text: "You may remove all local preferences and tokens anytime by deactivating the device (Deactivate this PC) and uninstalling Wizzly / deleting its local %APPDATA% folder.",
          },
          {
            label: "Official Website (wizzly.web.id)",
            text: "This website uses browser localStorage purely to remember your theme and language preferences with no ad cookies. Voluntary submissions (such as Bug Reports, Surveys, or Supporter messages) are used strictly to improve Wizzly and respond to your request.",
          },
        ],
      },
      {
        title: "6. Contact & Data Deletion Requests",
        intro: [
          "For privacy inquiries or data deletion requests related to web purchases or website submissions, please contact us via wizzly.web.id.",
        ],
      },
    ],
    crossLinkPrompt: "Looking for licensing rules, trial terms, and refund policy?",
    crossLinkLabel: "Read Terms & Conditions",
    contactEmailLabel: "Email Support",
    contactTelegramLabel: "Telegram",
  },

  id: {
    badge: "Kebijakan Privasi",
    heading: "Kebijakan Privasi — Wizzly & Wizzly Pro",
    updatedLabel: "Terakhir diperbarui",
    updatedDate: "26 Desember 2026",
    appLabel: "Aplikasi",
    appValue: "Wizzly (Windows Desktop — Standalone .exe & Microsoft Store MSIX)",
    websiteLabel: "Situs Resmi",
    intro:
      "Privasi Anda sangat penting bagi kami. Wizzly dirancang sebagai aplikasi desktop Windows yang mengutamakan pemrosesan lokal (local-first) — tanpa akun wajib, tanpa pelacakan iklan, dan tanpa menjual data pengguna.",
    sections: [
      {
        title: "1. Data yang Diproses Secara Lokal (Tidak Dikirim ke Server)",
        intro: ["Sebagian besar fitur Wizzly berjalan 100% lokal di perangkat Anda, meliputi:"],
        bullets: [
          {
            text: "Pengaturan Dock, Notch, Tema, Workspaces, App Folders, dan Desktop Widgets (disimpan di folder konfigurasi lokal Windows Anda).",
          },
          {
            label: "Clipboard History",
            text: "disimpan lokal di memori/disk perangkat Anda, tidak pernah disinkronkan ke cloud, dan otomatis melewati aplikasi pengelola kata sandi (password manager).",
          },
          {
            label: "Notch Quick Convert",
            text: "seluruh konversi gambar, PDF, ZIP, JSON, Markdown, dan media diproses sepenuhnya offline di PC Anda.",
          },
          {
            label: "Wizzly Drop (LAN Drop)",
            text: "transfer file & teks hanya melalui jaringan Wi-Fi lokal Anda langsung antara HP dan PC, tanpa melewati server internet.",
          },
          {
            label: "Daftar Aplikasi & Spotlight",
            text: "membaca aplikasi terpasang dan indeks file lokal langsung dari Windows.",
          },
        ],
      },
      {
        title: "2. Data Lisensi & Pembayaran Wizzly Pro",
        intro: ["Saat Anda menggunakan Trial 7 Hari atau mengaktifkan Wizzly Pro:"],
        bullets: [
          {
            label: "Device ID Anonim",
            text: "Wizzly membuat pengenal perangkat menggunakan hash kriptografi satu arah (SHA-256) dari pengenal mesin lokal (wzd_...). Hash ini tidak dapat dibalik menjadi informasi pribadi Anda dan hanya digunakan untuk memvalidasi batas 1× trial per PC serta batas maksimal 2 PC per Redeem Key.",
          },
          {
            label: "Nama PC & Alamat IP",
            text: "Saat mengaktifkan lisensi, nama PC Anda ikut dikirim agar perangkat Anda bisa dibedakan. Saat Anda memulai trial atau checkout, server kami menyimpan hash satu arah dari alamat IP Anda, bukan alamat IP-nya.",
          },
          {
            label: "Token Lisensi Offline",
            text: "Setelah aktivasi berhasil, server lisensi (wizzly.web.id) menerbitkan token bertanda tangan Ed25519 yang disimpan secara lokal (pro-entitlement.json) agar Wizzly Pro tetap berjalan normal saat offline, dengan validasi ulang berkala secara otomatis.",
          },
          {
            label: "Pembayaran Indonesia (Midtrans via wizzly.web.id/pro/)",
            text: "Pembayaran QRIS, GoPay, dan Virtual Account diproses langsung oleh Midtrans. Wizzly tidak pernah melihat atau menyimpan informasi kartu, PIN, atau kredensial perbankan Anda.",
          },
          {
            label: "Pembayaran Internasional (Ko-fi / PayPal)",
            text: "Pembayaran internasional diproses langsung oleh Ko-fi dan PayPal (atau pemroses kartu yang didukung Ko-fi). Wizzly tidak pernah melihat atau menyimpan nomor kartu kredit maupun detail akun PayPal Anda.",
          },
          {
            label: "Pengiriman Email & Pemulihan Lisensi",
            text: "Kami hanya menyimpan data minimal yang diperlukan untuk menerbitkan, mengirim, dan memulihkan lisensi Anda (alamat email checkout, ID pesanan/transaksi, dan status kode lisensi). Email kode lisensi dikirim otomatis melalui Resend semata-mata untuk pengiriman lisensi — tanpa email promosi/spam.",
          },
        ],
      },
      {
        title: "3. Layanan Pihak Ketiga Opsional",
        intro: ["Beberapa fitur opsional hanya menghubungi layanan eksternal saat Anda menggunakannya:"],
        bullets: [
          {
            label: "Cuaca & Jadwal Sholat",
            text: "Mengirim kota atau koordinat yang Anda atur ke Open-Meteo untuk mengambil prakiraan cuaca. Kata yang Anda ketik saat mencari kota dikirim ke Open-Meteo dan OpenStreetMap (Nominatim).",
          },
          {
            label: "Lokasi Otomatis",
            text: "Saat Anda memakai lokasi otomatis, Wizzly meminta lokasi Anda dari Windows dan mengirim koordinatnya ke OpenStreetMap (Nominatim) untuk mencari nama kotanya. Jika tidak tersedia, atau jika kota belum diatur, ipwho.is atau GeoJS (get.geojs.io) memperkirakan kota Anda dari alamat IP.",
          },
          {
            label: "Lirik Lagu",
            text: "Saat media diputar dan panel lirik aktif, Wizzly hanya mengirim judul lagu, nama artis, album, dan durasi ke penyedia lirik publik (LRCLIB dan/atau LyricsPlus / YouLy+) tanpa menyertakan akun atau identitas pribadi Anda.",
          },
          {
            label: "Kalender Eksternal (ICS)",
            text: "Jika Anda memasukkan URL kalender .ics sendiri, Wizzly mengunduh file .ics tersebut langsung dari URL yang Anda tentukan.",
          },
          {
            label: "Hari Libur Nasional",
            text: "Jika Anda mengaktifkan hari libur nasional, Wizzly mengunduh kalender hari libur publik negara tersebut dari Google Calendar. Tidak diperlukan akun Google.",
          },
          {
            label: "Kurs Mata Uang",
            text: "Spotlight mengunduh kurs terbaru dari open.er-api.com. Jumlah uang yang Anda konversi tidak dikirim.",
          },
        ],
      },
      {
        title: "4. Izin Sistem Windows",
        bullets: [
          {
            label: "Izin Lokasi Windows (Opsional)",
            text: "Dipakai untuk dua hal, dan hanya saat Anda menggunakannya: Windows 11 mewajibkannya untuk menampilkan jaringan Wi-Fi di sekitar, dan lokasi otomatis memakainya untuk mencari kota Anda bagi cuaca dan jadwal sholat. Wizzly tidak melacak lokasi Anda dan tidak pernah mengirimkannya ke server kami.",
          },
        ],
      },
      {
        title: "5. Keamanan, Situs Web & Penyimpanan Data",
        bullets: [
          {
            text: "Komunikasi ke server lisensi wizzly.web.id dienkripsi menggunakan HTTPS (TLS).",
          },
          {
            text: "Anda dapat menghapus data konfigurasi dan token lokal kapan saja dengan melepas perangkat (Deactivate this PC) dan menghapus aplikasi Wizzly beserta folder datanya di %APPDATA%.",
          },
          {
            label: "Situs Resmi (wizzly.web.id)",
            text: "Situs ini hanya menggunakan localStorage browser untuk mengingat preferensi tema dan bahasa tanpa cookie iklan. Data yang dikirim secara sukarela (Laporan Bug, Survei, atau pesan Supporter) hanya dipakai untuk pengembangan dan menindaklanjuti permintaan Anda.",
          },
        ],
      },
      {
        title: "6. Kontak & Permintaan Data",
        intro: [
          "Untuk pertanyaan privasi atau permintaan penghapusan data terkait pembelian Web maupun formulir situs, silakan hubungi kami melalui wizzly.web.id.",
        ],
      },
    ],
    crossLinkPrompt: "Ingin melihat aturan lisensi, masa uji coba, dan kebijakan refund?",
    crossLinkLabel: "Baca Syarat & Ketentuan",
    contactEmailLabel: "Email Dukungan",
    contactTelegramLabel: "Telegram",
  },

  ms: {
    badge: "Dasar Privasi",
    heading: "Dasar Privasi — Wizzly & Wizzly Pro",
    updatedLabel: "Kemas kini terakhir",
    updatedDate: "26 Disember 2026",
    appLabel: "Aplikasi",
    appValue: "Wizzly (Windows Desktop — Standalone .exe & Microsoft Store MSIX)",
    websiteLabel: "Laman Rasmi",
    intro:
      "Privasi anda amat penting kepada kami. Wizzly dibina sebagai aplikasi desktop Windows yang mengutamakan pemprosesan tempatan (local-first) — tanpa akaun wajib, tanpa penjejakan iklan, dan kami tidak pernah menjual data pengguna.",
    sections: [
      {
        title: "1. Data Diproses Secara Tempatan Sahaja (Tidak Dihantar ke Pelayan)",
        intro: ["Kebanyakan ciri Wizzly berjalan 100% secara tempatan pada PC anda, termasuk:"],
        bullets: [
          {
            text: "Tetapan Dock, Notch, Tema, Workspaces, App Folders, dan Desktop Widgets (disimpan dalam folder konfigurasi tempatan Windows anda).",
          },
          {
            label: "Clipboard History",
            text: "disimpan secara tempatan pada peranti anda, tidak pernah disegerakkan ke awan, dan melangkau pengurus kata laluan secara automatik.",
          },
          {
            label: "Notch Quick Convert",
            text: "semua penukaran imej, PDF, ZIP, JSON, Markdown, dan media berjalan sepenuhnya secara luar talian di PC anda.",
          },
          {
            label: "Wizzly Drop (LAN Drop)",
            text: "memindahkan fail dan teks terus melalui rangkaian Wi-Fi tempatan antara telefon dan PC anda tanpa melalui pelayan internet.",
          },
          {
            label: "Aplikasi Terpasang & Spotlight",
            text: "membaca aplikasi dan fail tempatan terus daripada Windows.",
          },
        ],
      },
      {
        title: "2. Data Lesen & Pembayaran Wizzly Pro",
        intro: ["Apabila anda memulakan Percubaan Percuma 7 Hari atau mengaktifkan Wizzly Pro:"],
        bullets: [
          {
            label: "ID Peranti Tanpa Nama",
            text: "Wizzly menjana cincangan kriptografi sehala SHA-256 (wzd_...) daripada pengecam mesin tempatan. Cincangan ini tidak boleh diterbalikkan menjadi maklumat peribadi dan hanya digunakan untuk menguatkuasakan had 1 percubaan per PC serta had 2 PC bagi setiap Redeem Key.",
          },
          {
            label: "Nama PC & Alamat IP",
            text: "Apabila lesen diaktifkan, nama PC anda turut dihantar supaya peranti anda dapat dibezakan. Apabila anda memulakan percubaan atau pembayaran, pelayan kami menyimpan cincangan sehala alamat IP anda, bukan alamat itu sendiri.",
          },
          {
            label: "Token Lesen Luar Talian",
            text: "Selepas pengaktifan, wizzly.web.id mengeluarkan token bertandatangan Ed25519 yang disimpan secara tempatan (pro-entitlement.json) supaya Wizzly Pro berfungsi lancar secara luar talian dengan pengesahan semula berkala.",
          },
          {
            label: "Pembayaran Indonesia (Midtrans melalui wizzly.web.id/pro/)",
            text: "Pembayaran QRIS, GoPay, dan Virtual Account diproses secara eksklusif oleh Midtrans. Wizzly tidak pernah mengakses atau menyimpan butiran perbankan atau kad anda.",
          },
          {
            label: "Pembayaran Antarabangsa (Ko-fi / PayPal)",
            text: "Pembayaran antarabangsa diproses secara eksklusif oleh Ko-fi dan PayPal (atau pemproses kad yang disokong oleh Ko-fi). Wizzly tidak pernah mengakses atau menyimpan nombor kad kredit atau maklumat akaun PayPal anda.",
          },
          {
            label: "Penghantaran E-mel & Pemulihan Lesen",
            text: "Kami hanya menyimpan rekod minimum yang diperlukan untuk menghantar, menyokong, dan memulihkan lesen anda (e-mel pembelian, ID pesanan/transaksi, dan status kunci lesen). E-mel kunci lesen automatik dihantar melalui Resend semata-mata untuk penghantaran lesen.",
          },
        ],
      },
      {
        title: "3. Perkhidmatan Pihak Ketiga Pilihan",
        intro: ["Ciri pilihan tertentu hanya menghubungi perkhidmatan luaran apabila diaktifkan atau digunakan:"],
        bullets: [
          {
            label: "Cuaca & Waktu Solat",
            text: "Menghantar bandar atau koordinat yang anda tetapkan ke Open-Meteo untuk mendapatkan ramalan cuaca. Perkataan yang anda taip semasa mencari bandar dihantar ke Open-Meteo dan OpenStreetMap (Nominatim).",
          },
          {
            label: "Lokasi Automatik",
            text: "Apabila anda menggunakan lokasi automatik, Wizzly meminta lokasi anda daripada Windows dan menghantar koordinatnya ke OpenStreetMap (Nominatim) untuk mencari nama bandar. Jika tidak tersedia, atau jika bandar belum ditetapkan, ipwho.is atau GeoJS (get.geojs.io) menganggarkan bandar anda daripada alamat IP.",
          },
          {
            label: "Lirik Lagu",
            text: "Apabila media dimainkan dengan lirik aktif, Wizzly hanya menghantar tajuk lagu, artis, album, dan tempoh ke API lirik awam (LRCLIB dan/atau LyricsPlus / YouLy+) tanpa akaun atau pengecam peribadi.",
          },
          {
            label: "Kalendar ICS Tersuai",
            text: "Jika anda menambah URL kalendar .ics, Wizzly memuat turun suapan tersebut terus daripada URL yang anda berikan.",
          },
          {
            label: "Cuti Umum",
            text: "Jika anda menghidupkan cuti umum, Wizzly memuat turun kalendar cuti umum negara tersebut daripada Google Calendar. Akaun Google tidak diperlukan.",
          },
          {
            label: "Kadar Pertukaran",
            text: "Spotlight memuat turun kadar pertukaran semasa daripada open.er-api.com. Jumlah yang anda tukar tidak dihantar.",
          },
        ],
      },
      {
        title: "4. Kebenaran Sistem Windows",
        bullets: [
          {
            label: "Kebenaran Lokasi Windows (Pilihan)",
            text: "Digunakan untuk dua perkara, dan hanya apabila anda menggunakannya: Windows 11 memerlukannya untuk menyenaraikan rangkaian Wi-Fi berdekatan, dan lokasi automatik menggunakannya untuk mencari bandar anda bagi cuaca dan waktu solat. Wizzly tidak menjejak lokasi anda dan tidak pernah menghantarnya ke pelayan kami.",
          },
        ],
      },
      {
        title: "5. Keselamatan, Laman Web & Penyimpanan Data",
        bullets: [
          {
            text: "Semua permintaan ke wizzly.web.id disulitkan melalui HTTPS (TLS).",
          },
          {
            text: "Anda boleh memadam semua keutamaan dan token tempatan pada bila-bila masa dengan menyahaktifkan peranti (Deactivate this PC) dan menyahpasang Wizzly serta memadam folder %APPDATA% tempatannya.",
          },
          {
            label: "Laman Rasmi (wizzly.web.id)",
            text: "Laman ini hanya menggunakan localStorage pelayar untuk mengingati tema dan bahasa tanpa kuki iklan. Borang sukarela (Lapor Pepijat, Tinjauan, atau mesej Penyokong) digunakan semata-mata untuk menambah baik Wizzly.",
          },
        ],
      },
      {
        title: "6. Hubungi & Permintaan Pemadaman Data",
        intro: [
          "Untuk pertanyaan privasi atau permintaan pemadaman data berkaitan pembelian web, sila hubungi kami melalui wizzly.web.id.",
        ],
      },
    ],
    crossLinkPrompt: "Mencari peraturan lesen, syarat percubaan, dan dasar bayaran balik?",
    crossLinkLabel: "Baca Terma & Syarat",
    contactEmailLabel: "E-mel Sokongan",
    contactTelegramLabel: "Telegram",
  },

  tr: {
    badge: "Gizlilik Politikası",
    heading: "Gizlilik Politikası — Wizzly & Wizzly Pro",
    updatedLabel: "Son güncelleme",
    updatedDate: "26 Aralık 2026",
    appLabel: "Uygulama",
    appValue: "Wizzly (Windows Masaüstü — Bağımsız .exe & Microsoft Store MSIX)",
    websiteLabel: "Resmi Web Sitesi",
    intro:
      "Gizliliğiniz önemlidir. Wizzly, yerel öncelikli (local-first) bir Windows masaüstü uygulaması olarak tasarlanmıştır — zorunlu hesap yok, reklam takibi yok ve kullanıcı verilerini asla satmayız.",
    sections: [
      {
        title: "1. Yalnızca Yerel Olarak İşlenen Veriler (Asla Sunucuya Gönderilmez)",
        intro: ["Wizzly özelliklerinin büyük çoğunluğu bilgisayarınızda %100 yerel olarak çalışır:"],
        bullets: [
          {
            text: "Dock, Notch, Temalar, Çalışma Alanları, Uygulama Klasörleri ve Masaüstü Widget ayarları (yerel Windows uygulama yapılandırma klasörünüzde saklanır).",
          },
          {
            label: "Pano Geçmişi (Clipboard History)",
            text: "cihazınızda yerel olarak saklanır, asla buluta senkronize edilmez ve parola yöneticilerini otomatik olarak atlar.",
          },
          {
            label: "Notch Quick Convert",
            text: "tüm görsel, PDF, ZIP, JSON, Markdown ve medya dönüştürme işlemleri bilgisayarınızda tamamen çevrimdışı çalışır.",
          },
          {
            label: "Wizzly Drop (LAN Drop)",
            text: "dosya ve metinleri herhangi bir internet sunucusundan geçirmeden yalnızca yerel Wi-Fi ağınız üzerinden telefonunuz ile bilgisayarınız arasında aktarır.",
          },
          {
            label: "Yüklü Uygulamalar ve Spotlight",
            text: "yerel uygulamaları ve dosya dizinini doğrudan Windows üzerinden okur.",
          },
        ],
      },
      {
        title: "2. Wizzly Pro Lisanslama ve Ödeme Verileri",
        intro: ["7 Günlük Ücretsiz Denemeyi başlattığınızda veya Wizzly Pro'yu etkinleştirdiğinizde:"],
        bullets: [
          {
            label: "Anonim Cihaz Kimliği",
            text: "Wizzly, yerel makine tanımlayıcılarından tek yönlü kriptografik SHA-256 özeti (wzd_...) oluşturur. Bu özet kişisel bilgilere geri çevrilemez ve yalnızca PC başına 1 deneme ile Redeem Key başına en fazla 2 PC sınırını doğrulamak için kullanılır.",
          },
          {
            label: "Bilgisayar Adı ve IP Adresi",
            text: "Lisans etkinleştirilirken cihazlarınızın ayırt edilebilmesi için bilgisayarınızın adı da gönderilir. Deneme sürümünü veya ödemeyi başlattığınızda sunucumuz IP adresinizin kendisini değil, tek yönlü özetini (hash) saklar.",
          },
          {
            label: "Çevrimdışı Lisans Belirteci",
            text: "Etkinleştirme sonrasında wizzly.web.id, Wizzly Pro'nun çevrimdışı sorunsuz çalışması için yerel olarak (pro-entitlement.json) saklanan Ed25519 imzalı bir belirteç üretir ve arka planda periyodik olarak yeniden doğrular.",
          },
          {
            label: "Endonezya Ödemeleri (wizzly.web.id/pro/ üzerinden Midtrans)",
            text: "QRIS, GoPay ve Sanal Hesap ödemeleri yalnızca Midtrans tarafından işlenir. Wizzly banka bilgilerinize veya kart detaylarınıza asla erişmez ya da saklamaz.",
          },
          {
            label: "Uluslararası Ödemeler (Ko-fi / PayPal)",
            text: "Uluslararası ödemeler yalnızca Ko-fi ve PayPal (veya Ko-fi'nin desteklediği kart sağlayıcıları) tarafından işlenir. Wizzly kredi kartı numaralarınızı veya PayPal hesap bilgilerinizi asla görmez ya da saklamaz.",
          },
          {
            label: "Lisans E-posta Teslimatı ve Kurtarma",
            text: "Yalnızca lisansınızı teslim etmek, desteklemek ve kurtarmak için gereken minimum kayıtları (e-posta adresi, sipariş/işlem kimliği ve anahtar durumu) saklarız. Otomatik lisans e-postaları yalnızca teslimat amacıyla Resend üzerinden gönderilir.",
          },
        ],
      },
      {
        title: "3. İsteğe Bağlı Üçüncü Taraf Hizmetleri",
        intro: ["Bazı isteğe bağlı özellikler yalnızca etkinleştirildiğinde veya kullanıldığında harici uç noktalara bağlanır:"],
        bullets: [
          {
            label: "Hava Durumu ve Namaz Vakitleri",
            text: "Hava tahminini almak için ayarladığınız şehri veya koordinatları Open-Meteo'ya gönderir. Şehir ararken yazdıklarınız Open-Meteo ve OpenStreetMap'e (Nominatim) gönderilir.",
          },
          {
            label: "Otomatik Konum",
            text: "Otomatik konumu kullandığınızda Wizzly konumunuzu Windows'tan ister ve şehir adını bulmak için koordinatları OpenStreetMap'e (Nominatim) gönderir. Bu mümkün değilse veya şehir ayarlanmamışsa ipwho.is ya da GeoJS (get.geojs.io) şehrinizi IP adresinizden tahmin eder.",
          },
          {
            label: "Şarkı Sözleri",
            text: "Medya oynatılırken ve şarkı sözleri etkinken Wizzly, hesap veya kişisel tanımlayıcı olmadan yalnızca parça adı, sanatçı, albüm ve süre bilgisini genel şarkı sözü API'lerine (LRCLIB ve/veya LyricsPlus / YouLy+) gönderir.",
          },
          {
            label: "Özel ICS Takvimleri",
            text: "Bir .ics takvim URL'si eklerseniz Wizzly bu akışı doğrudan belirttiğiniz URL'den indirir.",
          },
          {
            label: "Resmî Tatiller",
            text: "Resmî tatilleri açarsanız Wizzly ilgili ülkenin herkese açık tatil takvimini Google Takvim'den indirir. Bunun için Google hesabı gerekmez.",
          },
          {
            label: "Döviz Kurları",
            text: "Spotlight güncel kurları open.er-api.com adresinden indirir. Çevirdiğiniz tutarlar gönderilmez.",
          },
        ],
      },
      {
        title: "4. Windows Sistem İzinleri",
        bullets: [
          {
            label: "Windows Konum İzni (İsteğe Bağlı)",
            text: "İki amaçla ve yalnızca siz kullandığınızda kullanılır: Windows 11, yakındaki Wi-Fi ağlarını listelemek için bu izni ister; otomatik konum ise hava durumu ve namaz vakitleri için şehrinizi bulmakta kullanır. Wizzly konumunuzu takip etmez ve kendi sunucularımıza asla göndermez.",
          },
        ],
      },
      {
        title: "5. Güvenlik, Web Sitesi ve Veri Saklama",
        bullets: [
          {
            text: "wizzly.web.id adresine yapılan tüm istekler HTTPS (TLS) ile şifrelenir.",
          },
          {
            text: "Cihazı devre dışı bırakarak (Deactivate this PC) ve Wizzly'yi kaldırıp yerel %APPDATA% klasörünü silerek tüm yerel tercihleri ve belirteçleri istediğiniz zaman temizleyebilirsiniz.",
          },
          {
            label: "Resmi Web Sitesi (wizzly.web.id)",
            text: "Web sitemiz reklam çerezi kullanmaz; yalnızca tema ve dil tercihleriniz için tarayıcı localStorage'ını kullanır. Gönüllü gönderimler (Hata Bildirimi, Anket veya Destekçi mesajları) yalnızca Wizzly'yi geliştirmek için kullanılır.",
          },
        ],
      },
      {
        title: "6. İletişim ve Veri Silme Talepleri",
        intro: [
          "Web satın alımlarıyla ilgili gizlilik soruları veya veri silme talepleri için lütfen wizzly.web.id üzerinden bizimle iletişime geçin.",
        ],
      },
    ],
    crossLinkPrompt: "Lisans kuralları, deneme koşulları ve iade politikasını mı arıyorsunuz?",
    crossLinkLabel: "Kullanım Koşullarını Oku",
    contactEmailLabel: "Destek E-postası",
    contactTelegramLabel: "Telegram",
  },

  "zh-cn": {
    badge: "隐私政策",
    heading: "隐私政策 — Wizzly 与 Wizzly Pro",
    updatedLabel: "最后更新",
    updatedDate: "2026年12月26日",
    appLabel: "应用程序",
    appValue: "Wizzly（Windows 桌面端 — 独立版 .exe 与 Microsoft Store MSIX）",
    websiteLabel: "官方网站",
    intro:
      "我们非常重视您的隐私。Wizzly 是一款坚持本地优先（local-first）原则的 Windows 桌面应用——无需强制登录账号、无广告追踪，且绝不出售用户数据。",
    sections: [
      {
        title: "1. 严格在本地处理的数据（绝不发送至服务器）",
        intro: ["Wizzly 的绝大多数功能均在您的电脑上 100% 本地运行，包括："],
        bullets: [
          {
            text: "Dock、灵动岛（Notch）、主题、工作区（Workspaces）、应用文件夹与桌面小组件设置（保存在您的 Windows 本地配置目录中）。",
          },
          {
            label: "剪贴板历史（Clipboard History）",
            text: "仅存储在您的本地设备中，绝不同步到云端，并自动跳过密码管理器应用。",
          },
          {
            label: "Notch 快速转换（Notch Quick Convert）",
            text: "所有图片、PDF、ZIP、JSON、Markdown 和媒体格式转换均在您的电脑上完全离线完成。",
          },
          {
            label: "Wizzly Drop（局域网快传）",
            text: "仅通过您的本地 Wi-Fi 网络在手机与电脑之间直连传输文件和文本，不经过任何互联网服务器。",
          },
          {
            label: "已安装应用与 Spotlight",
            text: "直接从 Windows 本地读取已安装应用与本地文件索引。",
          },
        ],
      },
      {
        title: "2. Wizzly Pro 许可与支付数据",
        intro: ["当您开启 7 天免费试用或激活 Wizzly Pro 时："],
        bullets: [
          {
            label: "匿名设备 ID",
            text: "Wizzly 基于本地设备标识生成单向加密 SHA-256 哈希值（wzd_...）。该哈希无法反推为任何个人信息，仅用于校验每台 PC 限 1 次试用及每个兑换码最多激活 2 台 PC 的规则。",
          },
          {
            label: "电脑名称与 IP 地址",
            text: "激活许可证时会同时发送您的电脑名称，以便区分您的设备。当您开始试用或结账时，我们的服务器仅保存您 IP 地址的单向哈希值，而非地址本身。",
          },
          {
            label: "离线许可令牌",
            text: "激活成功后，wizzly.web.id 会签发一个经 Ed25519 签名的令牌并存储在本地（pro-entitlement.json），使 Wizzly Pro 在离线状态下也能正常使用，并在联网时定期后台续验。",
          },
          {
            label: "印尼本地支付（通过 wizzly.web.id/pro/ 使用 Midtrans）",
            text: "QRIS、GoPay 与虚拟账户付款均由 Midtrans 全权处理。Wizzly 绝不会访问或存储您的银行卡号或银行账户凭据。",
          },
          {
            label: "国际支付（Ko-fi / PayPal）",
            text: "国际付款均由 Ko-fi 与 PayPal（或 Ko-fi 支持的银行卡支付渠道）全权处理。Wizzly 绝不会访问或存储您的信用卡号或 PayPal 账号信息。",
          },
          {
            label: "许可邮件发送与密钥找回",
            text: "我们仅保留交付、支持与找回许可所需的最少记录（结账邮箱、订单／交易编号及密钥状态）。自动发送的许可邮件通过 Resend 投递，仅用于交付密钥，绝不发送营销垃圾邮件。",
          },
        ],
      },
      {
        title: "3. 可选第三方服务",
        intro: ["部分可选功能仅在您主动启用或使用时连接外部接口："],
        bullets: [
          {
            label: "天气与礼拜时间",
            text: "将您设置的城市或坐标发送至 Open-Meteo 以获取天气预报。您搜索城市时输入的内容会发送至 Open-Meteo 和 OpenStreetMap（Nominatim）。",
          },
          {
            label: "自动定位",
            text: "使用自动定位时，Wizzly 会向 Windows 请求您的位置，并将坐标发送至 OpenStreetMap（Nominatim）以查找城市名称。若无法获取位置，或尚未设置城市，则由 ipwho.is 或 GeoJS（get.geojs.io）根据您的 IP 地址估算所在城市。",
          },
          {
            label: "歌词服务",
            text: "当播放媒体且开启歌词面板时，Wizzly 仅向公共歌词接口（LRCLIB 和/或 LyricsPlus / YouLy+）发送曲名、艺人、专辑和时长，不附带任何账号或个人身份信息。",
          },
          {
            label: "自定义 ICS 日历",
            text: "若您自行添加 .ics 日历链接，Wizzly 将直接从您提供的 URL 获取该订阅源。",
          },
          {
            label: "法定节假日",
            text: "若您开启法定节假日，Wizzly 会从 Google 日历下载该国家或地区的公共节假日日历，无需 Google 账号。",
          },
          {
            label: "汇率",
            text: "Spotlight 从 open.er-api.com 下载最新汇率。您换算的金额不会被发送。",
          },
        ],
      },
      {
        title: "4. Windows 系统权限",
        bullets: [
          {
            label: "Windows 位置权限（可选）",
            text: "仅在您使用以下两项功能时使用：Windows 11 要求授予此权限才能列出附近的 Wi-Fi 网络；自动定位用它查找您所在的城市，以提供天气和礼拜时间。Wizzly 不会追踪您的位置，也绝不会将其发送至我们自己的服务器。",
          },
        ],
      },
      {
        title: "5. 安全、网站与数据保留",
        bullets: [
          {
            text: "所有发往 wizzly.web.id 的网络请求均通过 HTTPS（TLS）加密。",
          },
          {
            text: "您可随时在应用中停用当前设备（Deactivate this PC）并卸载 Wizzly / 删除本地 %APPDATA% 目录，以彻底移除所有本地配置和令牌。",
          },
          {
            label: "官方网站（wizzly.web.id）",
            text: "本网站不使用广告 Cookie，仅通过浏览器 localStorage 记住您的主题与语言偏好。您自愿提交的内容（如错误报告、调研问卷或支持者留言）仅用于改进 Wizzly 和回复您的请求。",
          },
        ],
      },
      {
        title: "6. 联系方式与数据删除请求",
        intro: ["如对隐私政策有疑问或需申请删除与网站购买相关的数据，请通过 wizzly.web.id 联系我们。"],
      },
    ],
    crossLinkPrompt: "想了解许可规则、试用说明及退款政策？",
    crossLinkLabel: "阅读服务条款",
    contactEmailLabel: "支持邮箱",
    contactTelegramLabel: "Telegram",
  },

  "zh-hant": {
    badge: "隱私權政策",
    heading: "隱私權政策 — Wizzly 與 Wizzly Pro",
    updatedLabel: "最後更新",
    updatedDate: "2026年12月26日",
    appLabel: "應用程式",
    appValue: "Wizzly（Windows 桌面版 — 獨立安裝版 .exe 與 Microsoft Store MSIX）",
    websiteLabel: "官方網站",
    intro:
      "我們非常重視您的隱私。Wizzly 是一款以本機優先（local-first）為核心設計的 Windows 桌面應用程式——無須強制登入帳號、無廣告追蹤，且絕不販售使用者資料。",
    sections: [
      {
        title: "1. 嚴格於本機處理的資料（絕不傳送至任何伺服器）",
        intro: ["Wizzly 的絕大多數功能皆於您的電腦上 100% 本機執行，包括："],
        bullets: [
          {
            text: "Dock、動態島（Notch）、主題、工作區（Workspaces）、應用程式資料夾與桌面小工具設定（儲存於您的 Windows 本機設定資料夾）。",
          },
          {
            label: "剪貼簿歷史（Clipboard History）",
            text: "僅儲存於您的本機裝置，絕不同步至雲端，並會自動略過密碼管理員應用程式。",
          },
          {
            label: "Notch 快速轉換（Notch Quick Convert）",
            text: "所有圖片、PDF、ZIP、JSON、Markdown 與媒體轉換均完全離線於您的電腦本機執行。",
          },
          {
            label: "Wizzly Drop（區域網路快傳）",
            text: "僅透過您的本機 Wi-Fi 網路在手機與電腦之間直接傳輸檔案與文字，不經由任何網際網路伺服器。",
          },
          {
            label: "已安裝應用程式與 Spotlight",
            text: "直接從 Windows 本機讀取已安裝的應用程式與檔案索引。",
          },
        ],
      },
      {
        title: "2. Wizzly Pro 授權與付款資料",
        intro: ["當您啟用 7 天免費試用或啟用 Wizzly Pro 時："],
        bullets: [
          {
            label: "匿名裝置 ID",
            text: "Wizzly 會依據本機硬體識別碼產生單向加密 SHA-256 雜湊值（wzd_...）。此雜湊值無法反推為個人資訊，僅用於驗證每台電腦限試用 1 次，以及每組兌換金鑰最多啟用 2 台電腦。",
          },
          {
            label: "電腦名稱與 IP 位址",
            text: "啟用授權時會一併傳送您的電腦名稱，以便區分您的裝置。當您開始試用或結帳時，我們的伺服器僅保存您 IP 位址的單向雜湊值，而非位址本身。",
          },
          {
            label: "離線授權權杖",
            text: "啟用成功後，wizzly.web.id 會簽發經 Ed25519 簽章的權杖並儲存於本機（pro-entitlement.json），讓 Wizzly Pro 在離線時依然順暢運作，並於連線時定期在背景重新驗證。",
          },
          {
            label: "印尼本地付款（透過 wizzly.web.id/pro/ 使用 Midtrans）",
            text: "QRIS、GoPay 與虛擬帳戶付款均由 Midtrans 獨家處理。Wizzly 絕不會存取或儲存您的銀行憑證或卡片詳情。",
          },
          {
            label: "國際付款（Ko-fi / PayPal）",
            text: "國際付款均由 Ko-fi 與 PayPal（或 Ko-fi 支援的卡片金流服務商）獨家處理。Wizzly 絕不會存取或儲存您的信用卡號或 PayPal 帳號資訊。",
          },
          {
            label: "授權郵件寄送與金鑰找回",
            text: "我們僅保留交付、支援與找回授權所需的最少紀錄（結帳電子郵件、訂單／交易編號與金鑰狀態）。系統透過 Resend 自動寄出授權金鑰郵件，僅供交付授權之用，絕不寄送行銷垃圾信。",
          },
        ],
      },
      {
        title: "3. 選用第三方服務",
        intro: ["部分選用功能僅在您啟用或使用時才會連線至外部端點："],
        bullets: [
          {
            label: "天氣與禮拜時間",
            text: "將您設定的城市或座標傳送至 Open-Meteo 以取得天氣預報。您搜尋城市時輸入的內容會傳送至 Open-Meteo 與 OpenStreetMap（Nominatim）。",
          },
          {
            label: "自動定位",
            text: "使用自動定位時，Wizzly 會向 Windows 要求您的位置，並將座標傳送至 OpenStreetMap（Nominatim）以查詢城市名稱。若無法取得位置，或尚未設定城市，則由 ipwho.is 或 GeoJS（get.geojs.io）依您的 IP 位址估算所在城市。",
          },
          {
            label: "歌詞功能",
            text: "播放媒體並開啟歌詞面板時，Wizzly 僅傳送曲目名稱、藝人、專輯與時長至公開歌詞 API（LRCLIB 及／或 LyricsPlus / YouLy+），不含任何帳號或個人識別資訊。",
          },
          {
            label: "自訂 ICS 行事曆",
            text: "若您自行加入 .ics 行事曆連結，Wizzly 會直接從您提供的 URL 擷取該行事曆。",
          },
          {
            label: "國定假日",
            text: "若您開啟國定假日，Wizzly 會從 Google 日曆下載該國家或地區的公開假日行事曆，不需要 Google 帳號。",
          },
          {
            label: "匯率",
            text: "Spotlight 會從 open.er-api.com 下載最新匯率。您換算的金額不會被傳送。",
          },
        ],
      },
      {
        title: "4. Windows 系統權限",
        bullets: [
          {
            label: "Windows 位置權限（選用）",
            text: "僅在您使用下列兩項功能時使用：Windows 11 要求此權限才能列出附近的 Wi-Fi 網路；自動定位用它找出您所在的城市，以提供天氣與禮拜時間。Wizzly 不會追蹤您的位置，也絕不會將其傳送至我們自己的伺服器。",
          },
        ],
      },
      {
        title: "5. 安全性、網站與資料保留",
        bullets: [
          {
            text: "所有連線至 wizzly.web.id 的請求均透過 HTTPS（TLS）加密。",
          },
          {
            text: "您可隨時於設定中停用此電腦（Deactivate this PC）並解除安裝 Wizzly／刪除本機 %APPDATA% 資料夾，以清除所有本機偏好設定與權杖。",
          },
          {
            label: "官方網站（wizzly.web.id）",
            text: "本網站不使用廣告 Cookie，僅利用瀏覽器 localStorage 記住您的主題與語言偏好。自願提交的資料（例如錯誤回報、問卷或贊助留言）僅用於改善 Wizzly 並回覆您的需求。",
          },
        ],
      },
      {
        title: "6. 聯絡方式與資料刪除請求",
        intro: ["若有任何隱私疑問或與網站購買相關的資料刪除請求，請透過 wizzly.web.id 聯繫我們。"],
      },
    ],
    crossLinkPrompt: "想查看授權規範、試用條款與退款政策？",
    crossLinkLabel: "閱讀服務條款",
    contactEmailLabel: "支援信箱",
    contactTelegramLabel: "Telegram",
  },

  es: {
    badge: "Política de Privacidad",
    heading: "Política de Privacidad — Wizzly y Wizzly Pro",
    updatedLabel: "Última actualización",
    updatedDate: "26 de diciembre de 2026",
    appLabel: "Aplicación",
    appValue: "Wizzly (Escritorio Windows — Instalador .exe y Microsoft Store MSIX)",
    websiteLabel: "Sitio Web Oficial",
    intro:
      "Tu privacidad es importante. Wizzly está diseñado como una aplicación de escritorio para Windows con arquitectura local-first: sin cuenta obligatoria, sin rastreo publicitario y nunca vendemos datos de usuarios.",
    sections: [
      {
        title: "1. Datos Procesados Estrictamente en Local (Nunca Enviados a Servidores)",
        intro: ["La mayoría de las funciones de Wizzly operan 100% de forma local en tu PC, incluyendo:"],
        bullets: [
          {
            text: "Ajustes de Dock, Notch, Temas, Espacios de Trabajo, Carpetas de Apps y Widgets de Escritorio (guardados en tu carpeta local de configuración de Windows).",
          },
          {
            label: "Historial del Portapapeles",
            text: "se guarda localmente en tu dispositivo, nunca se sincroniza con la nube y omite automáticamente los gestores de contraseñas.",
          },
          {
            label: "Notch Quick Convert",
            text: "todas las conversiones de imágenes, PDF, ZIP, JSON, Markdown y medios se ejecutan completamente sin conexión en tu PC.",
          },
          {
            label: "Wizzly Drop (LAN Drop)",
            text: "transfiere archivos y texto estrictamente a través de tu red Wi-Fi local entre tu teléfono y tu PC sin pasar por ningún servidor de internet.",
          },
          {
            label: "Apps Instaladas y Spotlight",
            text: "lee las aplicaciones instaladas y el índice de archivos locales directamente desde Windows.",
          },
        ],
      },
      {
        title: "2. Datos de Licencia y Pagos de Wizzly Pro",
        intro: ["Cuando inicias la Prueba Gratuita de 7 Días o activas Wizzly Pro:"],
        bullets: [
          {
            label: "ID de Dispositivo Anónimo",
            text: "Wizzly genera un hash criptográfico unidireccional SHA-256 (wzd_...) a partir de identificadores locales del equipo. Este hash no puede revertirse a información personal y se utiliza únicamente para aplicar el límite de 1 prueba por PC y el límite de 2 PC por clave de licencia.",
          },
          {
            label: "Nombre del PC y dirección IP",
            text: "Al activar una licencia también se envía el nombre de tu PC, para poder distinguir tus equipos. Cuando inicias la prueba o un pago, nuestro servidor guarda un hash unidireccional de tu dirección IP, no la dirección en sí.",
          },
          {
            label: "Token de Licencia Sin Conexión",
            text: "Tras la activación, wizzly.web.id emite un token firmado con Ed25519 guardado localmente (pro-entitlement.json) para que Wizzly Pro funcione sin conexión, con revalidación periódica en segundo plano.",
          },
          {
            label: "Pagos en Indonesia (Midtrans vía wizzly.web.id/pro/)",
            text: "Los pagos mediante QRIS, GoPay y Cuenta Virtual son procesados exclusivamente por Midtrans. Wizzly nunca accede ni almacena tus datos bancarios o de tarjeta.",
          },
          {
            label: "Pagos Internacionales (Ko-fi / PayPal)",
            text: "Los pagos internacionales son procesados exclusivamente por Ko-fi y PayPal (o procesadores de tarjetas admitidos en Ko-fi). Wizzly nunca accede ni almacena los números de tu tarjeta ni tus credenciales de PayPal.",
          },
          {
            label: "Entrega de Licencia por Correo y Recuperación",
            text: "Conservamos únicamente los registros mínimos necesarios para entregar, dar soporte y recuperar tu licencia (correo de compra, ID de pedido/transacción y estado de la clave). Los correos automáticos con tu clave se envían a través de Resend únicamente para entregar tu licencia.",
          },
        ],
      },
      {
        title: "3. Servicios Opcionales de Terceros",
        intro: ["Algunas funciones opcionales solo se comunican con servicios externos cuando las activas o utilizas:"],
        bullets: [
          {
            label: "Clima y Horarios de Oración",
            text: "Envía a Open-Meteo la ciudad o las coordenadas que hayas configurado para obtener el pronóstico. Lo que escribes al buscar una ciudad se envía a Open-Meteo y OpenStreetMap (Nominatim).",
          },
          {
            label: "Ubicación automática",
            text: "Cuando usas la ubicación automática, Wizzly pide tu ubicación a Windows y envía las coordenadas a OpenStreetMap (Nominatim) para encontrar el nombre de la ciudad. Si no está disponible, o si no hay ninguna ciudad configurada, ipwho.is o GeoJS (get.geojs.io) estima tu ciudad a partir de tu dirección IP.",
          },
          {
            label: "Letras de Canciones",
            text: "Cuando se reproduce música con las letras activadas, Wizzly solo envía título, artista, álbum y duración a APIs públicas de letras (LRCLIB y/o LyricsPlus / YouLy+) sin cuenta ni identificadores personales.",
          },
          {
            label: "Calendarios ICS Personalizados",
            text: "Si añades una URL de calendario .ics, Wizzly descarga ese feed directamente desde la URL que indiques.",
          },
          {
            label: "Festivos nacionales",
            text: "Si activas los festivos nacionales, Wizzly descarga de Google Calendar el calendario público de festivos de ese país. No interviene ninguna cuenta de Google.",
          },
          {
            label: "Tipos de cambio",
            text: "Spotlight descarga los tipos de cambio actuales de open.er-api.com. Las cantidades que conviertes no se envían.",
          },
        ],
      },
      {
        title: "4. Permisos del Sistema Windows",
        bullets: [
          {
            label: "Permiso de Ubicación de Windows (Opcional)",
            text: "Se usa para dos cosas, y solo cuando las utilizas: Windows 11 lo exige para mostrar las redes Wi-Fi cercanas, y la ubicación automática lo usa para encontrar tu ciudad para el tiempo y los horarios de oración. Wizzly no rastrea tu ubicación y nunca la envía a nuestros propios servidores.",
          },
        ],
      },
      {
        title: "5. Seguridad, Sitio Web y Retención de Datos",
        bullets: [
          {
            text: "Todas las solicitudes a wizzly.web.id están cifradas mediante HTTPS (TLS).",
          },
          {
            text: "Puedes eliminar todas las preferencias y tokens locales en cualquier momento desactivando el equipo (Deactivate this PC) y desinstalando Wizzly / eliminando su carpeta local %APPDATA%.",
          },
          {
            label: "Sitio Web Oficial (wizzly.web.id)",
            text: "Este sitio utiliza localStorage del navegador únicamente para recordar tu tema e idioma, sin cookies publicitarias. Los envíos voluntarios (reportes de errores, encuestas o mensajes de apoyo) se usan solo para mejorar Wizzly.",
          },
        ],
      },
      {
        title: "6. Contacto y Solicitudes de Eliminación",
        intro: [
          "Para consultas de privacidad o solicitudes de eliminación de datos relacionadas con compras web, contáctanos a través de wizzly.web.id.",
        ],
      },
    ],
    crossLinkPrompt: "¿Buscas las reglas de licencia, prueba gratuita y política de reembolsos?",
    crossLinkLabel: "Leer Términos y Condiciones",
    contactEmailLabel: "Correo de Soporte",
    contactTelegramLabel: "Telegram",
  },

  "pt-br": {
    badge: "Política de Privacidade",
    heading: "Política de Privacidade — Wizzly e Wizzly Pro",
    updatedLabel: "Última atualização",
    updatedDate: "26 de dezembro de 2026",
    appLabel: "Aplicativo",
    appValue: "Wizzly (Desktop Windows — Instalador .exe e Microsoft Store MSIX)",
    websiteLabel: "Site Oficial",
    intro:
      "Sua privacidade importa. O Wizzly foi criado como um aplicativo desktop Windows local-first — sem conta obrigatória, sem rastreamento de anúncios e nunca vendemos dados de usuários.",
    sections: [
      {
        title: "1. Dados Processados Estritamente no Dispositivo (Nunca Enviados a Servidores)",
        intro: ["A maioria dos recursos do Wizzly funciona 100% localmente no seu PC, incluindo:"],
        bullets: [
          {
            text: "Configurações de Dock, Notch, Temas, Workspaces, Pastas de Apps e Widgets de Desktop (armazenadas na sua pasta local de configuração do Windows).",
          },
          {
            label: "Histórico da Área de Transferência",
            text: "armazenado localmente no dispositivo, nunca sincronizado na nuvem e ignora automaticamente gerenciadores de senhas.",
          },
          {
            label: "Notch Quick Convert",
            text: "todas as conversões de imagem, PDF, ZIP, JSON, Markdown e mídia são executadas completamente offline no seu PC.",
          },
          {
            label: "Wizzly Drop (LAN Drop)",
            text: "transfere arquivos e texto exclusivamente pela sua rede Wi-Fi local entre celular e PC, sem passar por nenhum servidor na internet.",
          },
          {
            label: "Apps Instalados e Spotlight",
            text: "lê aplicativos instalados e o índice local de arquivos diretamente no Windows.",
          },
        ],
      },
      {
        title: "2. Dados de Licenciamento e Pagamento do Wizzly Pro",
        intro: ["Quando você inicia o Teste Gratuito de 7 Dias ou ativa o Wizzly Pro:"],
        bullets: [
          {
            label: "ID de Dispositivo Anônimo",
            text: "O Wizzly gera um hash criptográfico unilateral SHA-256 (wzd_...) a partir de identificadores locais da máquina. Esse hash não pode ser revertido em informações pessoais e é usado apenas para aplicar a regra de 1 teste por PC e o limite de 2 PCs por Redeem Key.",
          },
          {
            label: "Nome do PC e endereço IP",
            text: "Ao ativar uma licença, o nome do seu PC também é enviado, para que seus dispositivos possam ser diferenciados. Quando você inicia o teste ou um pagamento, nosso servidor guarda um hash unidirecional do seu endereço IP, não o endereço em si.",
          },
          {
            label: "Token de Licença Offline",
            text: "Após a ativação, o wizzly.web.id emite um token assinado com Ed25519 salvo localmente (pro-entitlement.json) para que o Wizzly Pro funcione offline sem interrupções, com revalidação periódica em segundo plano.",
          },
          {
            label: "Pagamentos na Indonésia (Midtrans via wizzly.web.id/pro/)",
            text: "Pagamentos via QRIS, GoPay e Conta Virtual são processados exclusivamente pelo Midtrans. O Wizzly nunca acessa ou armazena suas credenciais bancárias ou dados de cartão.",
          },
          {
            label: "Pagamentos Internacionais (Ko-fi / PayPal)",
            text: "Pagamentos internacionais são processados exclusivamente por Ko-fi e PayPal (ou processadores de cartão suportados no Ko-fi). O Wizzly nunca acessa ou armazena números de cartão ou credenciais do PayPal.",
          },
          {
            label: "Envio de E-mail e Recuperação de Licença",
            text: "Mantemos apenas os registros mínimos necessários para entregar, dar suporte e recuperar sua licença (e-mail de compra, ID do pedido/transação e status da chave). E-mails automáticos com a chave são enviados via Resend exclusivamente para entrega da licença.",
          },
        ],
      },
      {
        title: "3. Serviços Opcionais de Terceiros",
        intro: ["Determinados recursos opcionais só contatam serviços externos quando ativados ou usados:"],
        bullets: [
          {
            label: "Clima e Horários de Oração",
            text: "Envia ao Open-Meteo a cidade ou as coordenadas que você definiu para obter a previsão do tempo. O que você digita ao procurar uma cidade é enviado ao Open-Meteo e ao OpenStreetMap (Nominatim).",
          },
          {
            label: "Localização automática",
            text: "Quando você usa a localização automática, o Wizzly pede sua localização ao Windows e envia as coordenadas ao OpenStreetMap (Nominatim) para encontrar o nome da cidade. Se não estiver disponível, ou se nenhuma cidade estiver definida, o ipwho.is ou o GeoJS (get.geojs.io) estima sua cidade a partir do endereço IP.",
          },
          {
            label: "Letras de Músicas",
            text: "Quando uma mídia está tocando com as letras ativadas, o Wizzly envia apenas título, artista, álbum e duração para APIs públicas de letras (LRCLIB e/ou LyricsPlus / YouLy+), sem conta ou dados pessoais.",
          },
          {
            label: "Calendários ICS Personalizados",
            text: "Se você adicionar uma URL de calendário .ics, o Wizzly busca o feed diretamente do endereço informado.",
          },
          {
            label: "Feriados nacionais",
            text: "Se você ativar os feriados nacionais, o Wizzly baixa do Google Agenda o calendário público de feriados do país. Nenhuma conta do Google é necessária.",
          },
          {
            label: "Taxas de câmbio",
            text: "O Spotlight baixa as taxas de câmbio atuais de open.er-api.com. Os valores que você converte não são enviados.",
          },
        ],
      },
      {
        title: "4. Permissões do Sistema Windows",
        bullets: [
          {
            label: "Permissão de Localização do Windows (Opcional)",
            text: "Usada para duas coisas, e somente quando você as utiliza: o Windows 11 a exige para listar redes Wi-Fi próximas, e a localização automática a usa para encontrar sua cidade para o clima e os horários de oração. O Wizzly não rastreia sua localização e nunca a envia aos nossos próprios servidores.",
          },
        ],
      },
      {
        title: "5. Segurança, Site e Retenção de Dados",
        bullets: [
          {
            text: "Todas as comunicações com wizzly.web.id são criptografadas via HTTPS (TLS).",
          },
          {
            text: "Você pode remover todas as preferências e tokens locais a qualquer momento desativando o dispositivo (Deactivate this PC) e desinstalando o Wizzly / apagando sua pasta local %APPDATA%.",
          },
          {
            label: "Site Oficial (wizzly.web.id)",
            text: "Este site usa localStorage do navegador apenas para lembrar seu tema e idioma, sem cookies de anúncios. Envios voluntários (relatórios de bugs, pesquisas ou mensagens de apoiadores) são usados exclusivamente para melhorar o Wizzly.",
          },
        ],
      },
      {
        title: "6. Contato e Solicitações de Exclusão",
        intro: [
          "Para dúvidas de privacidade ou solicitações de exclusão de dados relacionadas a compras pela web, entre em contato via wizzly.web.id.",
        ],
      },
    ],
    crossLinkPrompt: "Procurando regras de licença, termos do teste grátis e política de reembolso?",
    crossLinkLabel: "Ler Termos e Condições",
    contactEmailLabel: "E-mail de Suporte",
    contactTelegramLabel: "Telegram",
  },

  uk: {
    badge: "Політика конфіденційності",
    heading: "Політика конфіденційності — Wizzly та Wizzly Pro",
    updatedLabel: "Останнє оновлення",
    updatedDate: "26 грудня 2026 р.",
    appLabel: "Застосунок",
    appValue: "Wizzly (Windows Desktop — Окремий .exe та Microsoft Store MSIX)",
    websiteLabel: "Офіційний сайт",
    intro:
      "Ваша конфіденційність має значення. Wizzly створено як локальний (local-first) застосунок для Windows — без обов'язкового акаунту, без рекламного стеження та без продажу даних користувачів.",
    sections: [
      {
        title: "1. Дані, що обробляються виключно локально (не надсилаються на сервери)",
        intro: ["Більшість функцій Wizzly працюють на 100% локально на вашому ПК, зокрема:"],
        bullets: [
          {
            text: "Налаштування Dock, Notch, тем, робочих просторів, папок застосунків і віджетів робочого столу (зберігаються у локальній папці конфігурації Windows).",
          },
          {
            label: "Історія буфера обміну",
            text: "зберігається локально на вашому пристрої, ніколи не синхронізується з хмарою та автоматично ігнорує менеджери паролів.",
          },
          {
            label: "Notch Quick Convert",
            text: "усі конвертації зображень, PDF, ZIP, JSON, Markdown та медіа виконуються повністю офлайн на вашому ПК.",
          },
          {
            label: "Wizzly Drop (LAN Drop)",
            text: "передає файли та текст виключно через вашу локальну мережу Wi-Fi між телефоном і ПК без проходження через інтернет-сервери.",
          },
          {
            label: "Встановлені програми та Spotlight",
            text: "зчитує локальні застосунки та індекс файлів безпосередньо у Windows.",
          },
        ],
      },
      {
        title: "2. Дані ліцензування та оплати Wizzly Pro",
        intro: ["Коли ви активуєте 7-денну безкоштовну пробну версію або Wizzly Pro:"],
        bullets: [
          {
            label: "Анонімний ID пристрою",
            text: "Wizzly генерує односторонній криптографічний хеш SHA-256 (wzd_...) на основі локальних ідентифікаторів машини. Його неможливо перетворити на персональні дані; він використовується лише для дотримання правила 1 пробного періоду на ПК та ліміту до 2 ПК на один Redeem Key.",
          },
          {
            label: "Ім'я ПК та IP-адреса",
            text: "Під час активації ліцензії також надсилається ім'я вашого ПК, щоб можна було розрізняти ваші пристрої. Коли ви починаєте пробний період або оплату, наш сервер зберігає односторонній хеш вашої IP-адреси, а не саму адресу.",
          },
          {
            label: "Офлайн-токен ліцензії",
            text: "Після активації wizzly.web.id видає підписаний Ed25519 токен, що зберігається локально (pro-entitlement.json), завдяки чому Wizzly Pro стабільно працює офлайн із періодичною фоновою перевіркою.",
          },
          {
            label: "Платежі в Індонезії (Midtrans через wizzly.web.id/pro/)",
            text: "Платежі через QRIS, GoPay та віртуальний рахунок обробляються виключно Midtrans. Wizzly ніколи не бачить і не зберігає ваші банківські дані чи реквізити картки.",
          },
          {
            label: "Міжнародні платежі (Ko-fi / PayPal)",
            text: "Міжнародні платежі обробляються виключно Ko-fi та PayPal (або підтримуваними картковими сервісами Ko-fi). Wizzly ніколи не має доступу до номера вашої картки чи облікових даних PayPal.",
          },
          {
            label: "Надсилання ліцензії на пошту та відновлення",
            text: "Ми зберігаємо лише мінімальні записи, необхідні для видачі, підтримки та відновлення ліцензії (email покупки, ID замовлення/транзакції та статус ключа). Автоматичні листи з ключем надсилаються через Resend виключно для доставки ліцензії.",
          },
        ],
      },
      {
        title: "3. Необов'язкові сторонні сервіси",
        intro: ["Деякі додаткові функції звертаються до зовнішніх сервісів лише коли ви їх вмикаєте або використовуєте:"],
        bullets: [
          {
            label: "Погода та розклад молитов",
            text: "Надсилає вказане вами місто або координати до Open-Meteo, щоб отримати прогноз. Те, що ви вводите під час пошуку міста, надсилається до Open-Meteo та OpenStreetMap (Nominatim).",
          },
          {
            label: "Автоматичне визначення місця",
            text: "Коли ви користуєтеся автоматичним визначенням, Wizzly запитує ваше місцезнаходження у Windows і надсилає координати до OpenStreetMap (Nominatim), щоб знайти назву міста. Якщо це недоступно або місто не вказано, ipwho.is чи GeoJS (get.geojs.io) приблизно визначає ваше місто за IP-адресою.",
          },
          {
            label: "Тексти пісень",
            text: "Під час відтворення медіа з увімкненою панеллю текстів Wizzly надсилає лише назву треку, виконавця, альбом і тривалість до публічних API текстів (LRCLIB та/або LyricsPlus / YouLy+) без акаунту чи персональних даних.",
          },
          {
            label: "Власні ICS-календарі",
            text: "Якщо ви додаєте URL календаря .ics, Wizzly завантажує стрічку напряму з указаної вами адреси.",
          },
          {
            label: "Державні свята",
            text: "Якщо ви ввімкнете державні свята, Wizzly завантажить загальнодоступний календар свят цієї країни з Google Календаря. Обліковий запис Google для цього не потрібен.",
          },
          {
            label: "Курси валют",
            text: "Spotlight завантажує актуальні курси валют з open.er-api.com. Суми, які ви конвертуєте, не надсилаються.",
          },
        ],
      },
      {
        title: "4. Системні дозволи Windows",
        bullets: [
          {
            label: "Дозвіл на геолокацію Windows (необов'язково)",
            text: "Використовується для двох речей і лише тоді, коли ви ними користуєтеся: Windows 11 вимагає його, щоб показати мережі Wi-Fi поблизу, а автоматичне визначення місця знаходить за ним ваше місто для погоди й часу молитов. Wizzly не відстежує ваше місцезнаходження й ніколи не надсилає його на наші власні сервери.",
          },
        ],
      },
      {
        title: "5. Безпека, вебсайт і зберігання даних",
        bullets: [
          {
            text: "Усі запити до wizzly.web.id шифруються за допомогою HTTPS (TLS).",
          },
          {
            text: "Ви можете будь-коли видалити всі локальні налаштування й токени, деактивувавши пристрій (Deactivate this PC) та видаливши Wizzly разом із локальною папкою %APPDATA%.",
          },
          {
            label: "Офіційний сайт (wizzly.web.id)",
            text: "Сайт використовує localStorage браузера лише для збереження теми та мови без рекламних cookie. Добровільні форми (звіти про помилки, опитування або повідомлення підтримки) використовуються виключно для вдосконалення Wizzly.",
          },
        ],
      },
      {
        title: "6. Контакти та запити на видалення даних",
        intro: [
          "З питань конфіденційності або запитів на видалення даних щодо вебпокупок звертайтеся через wizzly.web.id.",
        ],
      },
    ],
    crossLinkPrompt: "Шукаєте правила ліцензування, умови пробного періоду та політику повернення?",
    crossLinkLabel: "Читати умови використання",
    contactEmailLabel: "Email підтримки",
    contactTelegramLabel: "Telegram",
  },

  pl: {
    badge: "Polityka Prywatności",
    heading: "Polityka Prywatności — Wizzly i Wizzly Pro",
    updatedLabel: "Ostatnia aktualizacja",
    updatedDate: "26 grudnia 2026",
    appLabel: "Aplikacja",
    appValue: "Wizzly (Windows Desktop — Wersja .exe i Microsoft Store MSIX)",
    websiteLabel: "Oficjalna strona",
    intro:
      "Twoja prywatność ma znaczenie. Wizzly to aplikacja desktopowa dla Windows zaprojektowana w architekturze local-first — bez obowiązkowego konta, bez śledzenia reklamowego i bez sprzedawania danych użytkowników.",
    sections: [
      {
        title: "1. Dane przetwarzane wyłącznie lokalnie (nigdy nie wysyłane na serwery)",
        intro: ["Większość funkcji Wizzly działa w 100% lokalnie na Twoim komputerze, w tym:"],
        bullets: [
          {
            text: "Ustawienia Docka, Notcha, motywów, obszarów roboczych, folderów aplikacji i widżetów pulpitu (zapisywane w lokalnym folderze konfiguracji systemu Windows).",
          },
          {
            label: "Historia schowka (Clipboard History)",
            text: "przechowywana lokalnie na urządzeniu, nigdy nie synchronizowana z chmurą i automatycznie pomijająca menedżery haseł.",
          },
          {
            label: "Notch Quick Convert",
            text: "wszystkie konwersje obrazów, plików PDF, ZIP, JSON, Markdown i multimediów odbywają się całkowicie offline na Twoim komputerze.",
          },
          {
            label: "Wizzly Drop (LAN Drop)",
            text: "przesyła pliki i tekst wyłącznie przez lokalną sieć Wi-Fi między telefonem a komputerem, bez pośrednictwa serwerów internetowych.",
          },
          {
            label: "Zainstalowane aplikacje i Spotlight",
            text: "odczytuje lokalne aplikacje i indeks plików bezpośrednio w systemie Windows.",
          },
        ],
      },
      {
        title: "2. Dane licencyjne i płatności Wizzly Pro",
        intro: ["Gdy uruchamiasz 7-dniowy darmowy okres próbny lub aktywujesz Wizzly Pro:"],
        bullets: [
          {
            label: "Anonimowy identyfikator urządzenia",
            text: "Wizzly generuje jednokierunkowy kryptograficzny skrót SHA-256 (wzd_...) na podstawie lokalnych identyfikatorów komputera. Skrótu nie można odwrócić do danych osobowych; służy wyłącznie do egzekwowania limitu 1 okresu próbnego na PC oraz limitu 2 komputerów na jeden klucz Redeem Key.",
          },
          {
            label: "Nazwa komputera i adres IP",
            text: "Podczas aktywacji licencji wysyłana jest też nazwa komputera, aby można było odróżnić Twoje urządzenia. Gdy rozpoczynasz okres próbny lub płatność, nasz serwer przechowuje jednokierunkowy skrót (hash) Twojego adresu IP, a nie sam adres.",
          },
          {
            label: "Token licencji offline",
            text: "Po aktywacji serwer wizzly.web.id wydaje token podpisany kluczem Ed25519 i zapisywany lokalnie (pro-entitlement.json), dzięki czemu Wizzly Pro działa płynnie offline z okresową weryfikacją w tle.",
          },
          {
            label: "Płatności w Indonezji (Midtrans przez wizzly.web.id/pro/)",
            text: "Płatności QRIS, GoPay i Virtual Account obsługuje wyłącznie Midtrans. Wizzly nigdy nie ma dostępu do danych bankowych ani szczegółów karty płatniczej.",
          },
          {
            label: "Płatności międzynarodowe (Ko-fi / PayPal)",
            text: "Płatności międzynarodowe obsługują wyłącznie Ko-fi oraz PayPal (lub operatorzy kart obsługiwani przez Ko-fi). Wizzly nigdy nie ma dostępu do numeru karty ani danych logowania PayPal.",
          },
          {
            label: "Dostarczanie e-maili z licencją i odzyskiwanie klucza",
            text: "Przechowujemy wyłącznie minimalne dane niezbędne do dostarczenia, obsługi i odzyskania licencji (adres e-mail zakupu, identyfikator zamówienia/transakcji oraz status klucza). Automatyczne wiadomości z kluczem wysyłamy przez Resend wyłącznie w celu dostarczenia licencji.",
          },
        ],
      },
      {
        title: "3. Opcjonalne usługi zewnętrzne",
        intro: ["Wybrane funkcje opcjonalne łączą się z usługami zewnętrznymi wyłącznie wtedy, gdy je włączysz lub z nich korzystasz:"],
        bullets: [
          {
            label: "Pogoda i pory modlitw",
            text: "Wysyła ustawione przez Ciebie miasto lub współrzędne do Open-Meteo, aby pobrać prognozę. To, co wpisujesz podczas wyszukiwania miasta, trafia do Open-Meteo i OpenStreetMap (Nominatim).",
          },
          {
            label: "Automatyczna lokalizacja",
            text: "Gdy korzystasz z automatycznej lokalizacji, Wizzly pyta system Windows o Twoje położenie i wysyła współrzędne do OpenStreetMap (Nominatim), aby znaleźć nazwę miasta. Jeśli jest to niedostępne lub miasto nie zostało ustawione, ipwho.is albo GeoJS (get.geojs.io) szacuje Twoje miasto na podstawie adresu IP.",
          },
          {
            label: "Teksty piosenek",
            text: "Podczas odtwarzania multimediów z włączonym panelem tekstów Wizzly przesyła wyłącznie tytuł, wykonawcę, album i czas trwania do publicznych API (LRCLIB i/lub LyricsPlus / YouLy+) bez konta i danych osobowych.",
          },
          {
            label: "Własne kalendarze ICS",
            text: "Jeśli dodasz adres URL kalendarza .ics, Wizzly pobiera dane bezpośrednio z podanego adresu.",
          },
          {
            label: "Święta państwowe",
            text: "Jeśli włączysz święta państwowe, Wizzly pobierze publiczny kalendarz świąt danego kraju z Kalendarza Google. Konto Google nie jest do tego potrzebne.",
          },
          {
            label: "Kursy walut",
            text: "Spotlight pobiera aktualne kursy walut z open.er-api.com. Przeliczane kwoty nie są wysyłane.",
          },
        ],
      },
      {
        title: "4. Uprawnienia systemu Windows",
        bullets: [
          {
            label: "Uprawnienie lokalizacji Windows (opcjonalne)",
            text: "Używane do dwóch rzeczy i tylko wtedy, gdy z nich korzystasz: Windows 11 wymaga go do wyświetlenia pobliskich sieci Wi-Fi, a automatyczna lokalizacja znajduje dzięki niemu Twoje miasto na potrzeby pogody i godzin modlitw. Wizzly nie śledzi Twojej lokalizacji i nigdy nie wysyła jej na nasze własne serwery.",
          },
        ],
      },
      {
        title: "5. Bezpieczeństwo, strona WWW i przechowywanie danych",
        bullets: [
          {
            text: "Cała komunikacja z wizzly.web.id jest szyfrowana za pomocą HTTPS (TLS).",
          },
          {
            text: "Wszystkie lokalne ustawienia i tokeny możesz usunąć w dowolnym momencie, dezaktywując komputer (Deactivate this PC) oraz odinstalowując Wizzly i usuwając lokalny folder %APPDATA%.",
          },
          {
            label: "Oficjalna strona (wizzly.web.id)",
            text: "Strona korzysta z localStorage przeglądarki wyłącznie do zapamiętania motywu i języka, bez reklamowych plików cookie. Dobrowolne zgłoszenia (raporty błędów, ankiety, wiadomości wspierających) służą wyłącznie rozwojowi Wizzly.",
          },
        ],
      },
      {
        title: "6. Kontakt i żądania usunięcia danych",
        intro: [
          "W sprawach prywatności lub żądań usunięcia danych związanych z zakupami na stronie prosimy o kontakt przez wizzly.web.id.",
        ],
      },
    ],
    crossLinkPrompt: "Szukasz zasad licencjonowania, warunków okresu próbnego i polityki zwrotów?",
    crossLinkLabel: "Przeczytaj Regulamin",
    contactEmailLabel: "E-mail wsparcia",
    contactTelegramLabel: "Telegram",
  },

  vi: {
    badge: "Chính sách bảo mật",
    heading: "Chính sách bảo mật — Wizzly & Wizzly Pro",
    updatedLabel: "Cập nhật lần cuối",
    updatedDate: "26 tháng 12, 2026",
    appLabel: "Ứng dụng",
    appValue: "Wizzly (Windows Desktop — Bản độc lập .exe & Microsoft Store MSIX)",
    websiteLabel: "Trang web chính thức",
    intro:
      "Quyền riêng tư của bạn rất quan trọng. Wizzly được xây dựng theo kiến trúc xử lý cục bộ (local-first) trên Windows — không yêu cầu tài khoản, không theo dõi quảng cáo và tuyệt đối không bán dữ liệu người dùng.",
    sections: [
      {
        title: "1. Dữ liệu xử lý hoàn toàn cục bộ (Không bao giờ gửi lên máy chủ)",
        intro: ["Phần lớn tính năng của Wizzly hoạt động 100% cục bộ trên máy tính của bạn, bao gồm:"],
        bullets: [
          {
            text: "Cài đặt Dock, Notch, Giao diện, Không gian làm việc (Workspaces), Thư mục ứng dụng và Widget màn hình (lưu trong thư mục cấu hình Windows cục bộ).",
          },
          {
            label: "Lịch sử bảng nhớ tạm (Clipboard History)",
            text: "lưu cục bộ trên thiết bị của bạn, không bao giờ đồng bộ lên đám mây và tự động bỏ qua các trình quản lý mật khẩu.",
          },
          {
            label: "Notch Quick Convert",
            text: "mọi tác vụ chuyển đổi ảnh, PDF, ZIP, JSON, Markdown và đa phương tiện đều chạy hoàn toàn ngoại tuyến trên PC của bạn.",
          },
          {
            label: "Wizzly Drop (LAN Drop)",
            text: "truyền tệp và văn bản trực tiếp qua mạng Wi-Fi nội bộ giữa điện thoại và PC mà không đi qua máy chủ internet nào.",
          },
          {
            label: "Ứng dụng đã cài & Spotlight",
            text: "đọc danh sách ứng dụng và chỉ mục tệp cục bộ trực tiếp từ Windows.",
          },
        ],
      },
      {
        title: "2. Dữ liệu bản quyền & thanh toán Wizzly Pro",
        intro: ["Khi bạn bắt đầu Dùng thử miễn phí 7 ngày hoặc kích hoạt Wizzly Pro:"],
        bullets: [
          {
            label: "Device ID ẩn danh",
            text: "Wizzly tạo mã băm mật mã một chiều SHA-256 (wzd_...) từ định danh máy cục bộ. Mã băm này không thể đảo ngược thành thông tin cá nhân và chỉ dùng để kiểm soát giới hạn 1 lần dùng thử mỗi PC cũng như tối đa 2 PC cho mỗi Redeem Key.",
          },
          {
            label: "Tên PC và địa chỉ IP",
            text: "Khi kích hoạt giấy phép, tên PC của bạn cũng được gửi để có thể phân biệt các thiết bị của bạn. Khi bạn bắt đầu dùng thử hoặc thanh toán, máy chủ của chúng tôi lưu mã băm một chiều của địa chỉ IP, không lưu chính địa chỉ đó.",
          },
          {
            label: "Token bản quyền ngoại tuyến",
            text: "Sau khi kích hoạt thành công, wizzly.web.id cấp token có chữ ký Ed25519 lưu cục bộ (pro-entitlement.json) giúp Wizzly Pro hoạt động mượt mà khi ngoại tuyến, kèm xác thực lại định kỳ ở chế độ nền.",
          },
          {
            label: "Thanh toán tại Indonesia (Midtrans qua wizzly.web.id/pro/)",
            text: "Thanh toán QRIS, GoPay và Tài khoản ảo được xử lý độc quyền bởi Midtrans. Wizzly không bao giờ truy cập hay lưu thông tin thẻ hoặc ngân hàng của bạn.",
          },
          {
            label: "Thanh toán quốc tế (Ko-fi / PayPal)",
            text: "Thanh toán quốc tế được xử lý độc quyền bởi Ko-fi và PayPal (hoặc cổng thẻ được Ko-fi hỗ trợ). Wizzly không bao giờ truy cập hay lưu số thẻ tín dụng hoặc thông tin tài khoản PayPal của bạn.",
          },
          {
            label: "Gửi email bản quyền & Khôi phục mã",
            text: "Chúng tôi chỉ lưu dữ liệu tối thiểu cần thiết để bàn giao, hỗ trợ và khôi phục bản quyền (email mua hàng, mã đơn hàng/giao dịch và trạng thái khóa). Email chứa mã bản quyền được gửi tự động qua Resend chỉ nhằm mục đích bàn giao bản quyền.",
          },
        ],
      },
      {
        title: "3. Dịch vụ bên thứ ba tùy chọn",
        intro: ["Một số tính năng tùy chọn chỉ kết nối dịch vụ bên ngoài khi bạn bật hoặc sử dụng:"],
        bullets: [
          {
            label: "Thời tiết & Giờ cầu nguyện",
            text: "Gửi thành phố hoặc tọa độ bạn đã đặt tới Open-Meteo để lấy dự báo. Nội dung bạn nhập khi tìm thành phố được gửi tới Open-Meteo và OpenStreetMap (Nominatim).",
          },
          {
            label: "Vị trí tự động",
            text: "Khi bạn dùng vị trí tự động, Wizzly hỏi Windows vị trí của bạn và gửi tọa độ tới OpenStreetMap (Nominatim) để tìm tên thành phố. Nếu không có vị trí, hoặc chưa đặt thành phố, ipwho.is hoặc GeoJS (get.geojs.io) sẽ ước tính thành phố của bạn từ địa chỉ IP.",
          },
          {
            label: "Lời bài hát",
            text: "Khi phát nhạc và bật bảng lời bài hát, Wizzly chỉ gửi tên bài hát, nghệ sĩ, album và thời lượng tới các API lời bài hát công khai (LRCLIB và/hoặc LyricsPlus / YouLy+) mà không kèm tài khoản hay thông tin định danh cá nhân.",
          },
          {
            label: "Lịch ICS tùy chỉnh",
            text: "Nếu bạn thêm đường dẫn lịch .ics, Wizzly sẽ tải nguồn cấp trực tiếp từ URL bạn cung cấp.",
          },
          {
            label: "Ngày lễ quốc gia",
            text: "Nếu bạn bật ngày lễ quốc gia, Wizzly tải lịch ngày lễ công khai của quốc gia đó từ Google Lịch. Việc này không cần tài khoản Google.",
          },
          {
            label: "Tỷ giá",
            text: "Spotlight tải tỷ giá hiện tại từ open.er-api.com. Số tiền bạn quy đổi không được gửi đi.",
          },
        ],
      },
      {
        title: "4. Quyền hệ thống Windows",
        bullets: [
          {
            label: "Quyền Vị trí Windows (Tùy chọn)",
            text: "Được dùng cho hai việc, và chỉ khi bạn sử dụng chúng: Windows 11 yêu cầu quyền này để liệt kê các mạng Wi-Fi gần đó, và vị trí tự động dùng quyền này để tìm thành phố của bạn cho thời tiết và giờ cầu nguyện. Wizzly không theo dõi vị trí của bạn và không bao giờ gửi vị trí đó tới máy chủ của chúng tôi.",
          },
        ],
      },
      {
        title: "5. Bảo mật, Trang web & Lưu trữ dữ liệu",
        bullets: [
          {
            text: "Mọi yêu cầu tới wizzly.web.id đều được mã hóa qua HTTPS (TLS).",
          },
          {
            text: "Bạn có thể xóa toàn bộ tùy chỉnh và token cục bộ bất cứ lúc nào bằng cách hủy kích hoạt máy (Deactivate this PC) và gỡ cài đặt Wizzly / xóa thư mục %APPDATA% cục bộ.",
          },
          {
            label: "Trang web chính thức (wizzly.web.id)",
            text: "Trang web chỉ dùng localStorage của trình duyệt để ghi nhớ giao diện và ngôn ngữ, không dùng cookie quảng cáo. Dữ liệu bạn tự nguyện gửi (báo lỗi, khảo sát hoặc lời nhắn ủng hộ) chỉ dùng để cải thiện Wizzly.",
          },
        ],
      },
      {
        title: "6. Liên hệ & Yêu cầu xóa dữ liệu",
        intro: [
          "Mọi thắc mắc về quyền riêng tư hoặc yêu cầu xóa dữ liệu liên quan đến giao dịch mua trên web, vui lòng liên hệ qua wizzly.web.id.",
        ],
      },
    ],
    crossLinkPrompt: "Bạn đang tìm quy định bản quyền, điều khoản dùng thử và chính sách hoàn tiền?",
    crossLinkLabel: "Đọc Điều khoản & Điều kiện",
    contactEmailLabel: "Email hỗ trợ",
    contactTelegramLabel: "Telegram",
  },
};
