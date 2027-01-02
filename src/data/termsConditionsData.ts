import type { Lang } from "@/lib/i18n";
import type { LegalDocument } from "@/data/legalTypes";

export const TERMS_CONDITIONS_DOCS: Record<Lang, LegalDocument> = {
  en: {
    badge: "Terms & Conditions",
    heading: "Terms & Conditions — Wizzly & Wizzly Pro",
    updatedLabel: "Last updated",
    updatedDate: "January 2, 2027",
    appLabel: "Application",
    appValue: "Wizzly (Windows Desktop — Standalone .exe & Microsoft Store MSIX)",
    websiteLabel: "Official Website",
    intro:
      "By downloading, installing, using, or purchasing a license for Wizzly or Wizzly Pro, you agree to the following Terms & Conditions.",
    sections: [
      {
        title: "1. Free Version & Wizzly Pro",
        bullets: [
          {
            label: "Wizzly (Free)",
            text: "All core Wizzly features (single-monitor Dock & Dynamic Island, Follow Cursor, Desktop Widgets, Spotlight, Launchpad, Smart Auto-Hide, Reserve Space, Lyrics, LAN Drop, etc.) remain 100% free.",
          },
          {
            label: "Wizzly Pro",
            text: "An optional power-user add-on unlocking Simultaneous Multi-Monitor Dock & Dynamic Island, macOS-style Top Menu Bar, Window Tiling Manager, Workspaces, App Folders, Notch Quick Convert, and included future Pro updates.",
          },
        ],
      },
      {
        title: "2. 7-Day Free Trial",
        bullets: [
          {
            text: "You may activate a 7-Day Free Trial to evaluate all Wizzly Pro features prior to purchasing.",
          },
          {
            text: "The trial is limited to once per device (verified via an anonymous one-way hardware hash / Device ID).",
          },
          {
            label: "No credit card & no auto-billing",
            text: "After 7 days, Wizzly automatically reverts to Free mode with zero charges.",
          },
        ],
      },
      {
        title: "3. License Purchases & Device Limits",
        intro: [
          "Wizzly Pro is offered as a one-time lifetime purchase (no monthly or annual recurring subscription) via two official payment channels:",
        ],
        ordered: [
          {
            label: "Indonesia Checkout — Midtrans (wizzly.web.id/pro/)",
            text: "Direct IDR checkout on the official website (QRIS, GoPay, Virtual Account):",
            subItems: [
              "Issues a personal License / Redeem Key (WIZZ-XXXX-XXXX-XXXX) immediately on screen and via email once settled.",
            ],
          },
          {
            label: "International Checkout — Ko-fi Shop (PayPal & International Cards)",
            text: "Official USD checkout via Wizzly's Ko-fi Shop page:",
            subItems: [
              "Automatically sends your personal License / Redeem Key (WIZZ-XXXX-XXXX-XXXX) to your checkout email within ~1 minute.",
              "You can also look up or recover your key anytime at wizzly.web.id/pro/ (Find My License) using your checkout email and Ko-fi Transaction ID.",
            ],
          },
        ],
        note: {
          label: "Device Quota (Same for Midtrans & Ko-fi)",
          text: "Every License Key is valid for up to 2 Windows PCs simultaneously, can be transferred anytime via Deactivate this PC in Settings → Wizzly Pro, and works on both Standalone (.exe) and Microsoft Store (MSIX) builds via Redeem Key.",
        },
      },
      {
        title: "4. Refund Policy (7-Day Fair Refund)",
        bullets: [
          {
            label: "Eligible for a Full Refund (Within 7 Days)",
            text: "You can request a 100% refund within 7 calendar days of payment if:",
            subItems: [
              "Wizzly Pro is incompatible or fails to run properly on your Windows PC (and our support team cannot resolve the issue);",
              "Your License Key has never been activated on any PC; or",
              "There is a verified duplicate charge, or another refund right required by applicable local law.",
            ],
          },
          {
            label: "Final Sale Outside These Conditions",
            text: "Because Wizzly offers a full 7-Day Free Trial (no credit card required), purchases are final if you simply change your mind after activating and using the license normally, after 7 days, or on a repeat purchase after a previous refund (max 1 refund per buyer).",
          },
          {
            label: "How to Request & License Revocation",
            text: "Email support@wizzly.web.id from your purchase email with your Order ID and issue details. Approved refunds are processed within 3–5 business days to the original payment method (or an agreed alternative e-wallet/bank account if the original method does not support automatic refunds), and the License Key is immediately revoked. Filing an unauthorized chargeback without contacting support first will also result in permanent license revocation.",
          },
        ],
      },
      {
        title: "5. Definition of \"Lifetime\"",
        bullets: [
          {
            text: "\"Lifetime\" refers to the active commercial lifetime of Wizzly with no recurring renewal fees, including free access to future Pro feature updates while Wizzly remains actively developed and supported for compatible versions of Windows.",
          },
          {
            text: "We cannot guarantee permanent compatibility with future Windows OS architectural changes outside the developer's control, though we make reasonable maintenance updates.",
          },
        ],
      },
      {
        title: "6. Prohibited Conduct",
        intro: ["You may not:"],
        bullets: [
          {
            text: "Publicly share, resell, rent, or redistribute your Wizzly Pro Redeem Key.",
          },
          {
            text: "Modify, reverse-engineer, tamper with, or attempt to bypass license verification or device limits.",
          },
          {
            text: "We reserve the right to unilaterally revoke license keys without refund in cases of violation, public key leakage, abuse, or fraudulent chargebacks.",
          },
        ],
      },
      {
        title: "7. Disclaimer of Warranty & Limitation of Liability",
        intro: [
          "To the maximum extent permitted by applicable law, Wizzly is provided \"as is\" without additional warranties beyond those required by law, and the developer's total liability is limited to the amount you paid for your license. We are not liable for indirect or incidental damages, data loss, or third-party disruptions. Nothing in these Terms limits any non-excludable consumer rights under your local law.",
        ],
      },
      {
        title: "8. Changes to These Terms",
        intro: [
          "We may update these Terms & Conditions from time to time. The latest version will always be published at wizzly.web.id.",
        ],
      },
      {
        title: "9. Support & Contact",
        intro: [
          "For license activation issues or inquiries regarding Wizzly Pro, please reach out via wizzly.web.id (include your proof of payment or masked license key).",
        ],
      },
    ],
    crossLinkPrompt: "Want to know how Wizzly handles local data, licensing hashes, and privacy?",
    crossLinkLabel: "Read Privacy Policy",
    contactEmailLabel: "Email Support",
    contactTelegramLabel: "Telegram",
  },

  id: {
    badge: "Syarat & Ketentuan",
    heading: "Syarat & Ketentuan — Wizzly & Wizzly Pro",
    updatedLabel: "Terakhir diperbarui",
    updatedDate: "2 Januari 2027",
    appLabel: "Aplikasi",
    appValue: "Wizzly (Windows Desktop — Standalone .exe & Microsoft Store MSIX)",
    websiteLabel: "Situs Resmi",
    intro:
      "Dengan mengunduh, memasang, menggunakan, atau membeli lisensi Wizzly maupun Wizzly Pro, Anda menyetujui Syarat & Ketentuan berikut.",
    sections: [
      {
        title: "1. Versi Gratis & Wizzly Pro",
        bullets: [
          {
            label: "Wizzly (Gratis)",
            text: "Seluruh fitur inti Wizzly (Dock & Dynamic Island single-monitor, Follow Cursor, Desktop Widgets, Spotlight, Launchpad, Smart Auto-Hide, Reserve Space, Lirik, LAN Drop, dll.) disediakan 100% gratis.",
          },
          {
            label: "Wizzly Pro",
            text: "Merupakan paket fitur tambahan (power-user add-on) opsional — seperti Multi-Monitor Dock & Dynamic Island bersamaan, Top Menu Bar ala macOS, Window Tiling Manager, Workspaces, App Folders, Notch Quick Convert, serta pembaruan fitur Pro mendatang.",
          },
        ],
      },
      {
        title: "2. Masa Uji Coba Gratis 7 Hari (7-Day Free Trial)",
        bullets: [
          {
            text: "Pengguna dapat mengaktifkan Trial Gratis 7 Hari untuk mencoba seluruh fitur Wizzly Pro sebelum memutuskan membeli.",
          },
          {
            text: "Trial berlaku 1 (satu) kali per perangkat berdasarkan identitas perangkat anonim (Device ID).",
          },
          {
            label: "Tanpa kartu kredit & tanpa tagihan otomatis",
            text: "Setelah 7 hari berakhir, Wizzly otomatis kembali ke mode Gratis tanpa mengenakan biaya apa pun.",
          },
        ],
      },
      {
        title: "3. Pembelian Lisensi & Batas Perangkat",
        intro: [
          "Wizzly Pro menggunakan model sekali bayar (one-time payment / lifetime) tanpa langganan bulanan atau tahunan. Tersedia dua jalur pembayaran resmi:",
        ],
        ordered: [
          {
            label: "Pembelian Indonesia — Midtrans (wizzly.web.id/pro/)",
            text: "Pembayaran Rupiah langsung di situs resmi (QRIS, GoPay, Virtual Account):",
            subItems: [
              "Redeem Key / License Key (WIZZ-XXXX-XXXX-XXXX) langsung tampil di layar dan dikirim otomatis ke email setelah pembayaran lunas.",
            ],
          },
          {
            label: "Pembelian Internasional — Ko-fi Shop (PayPal & Kartu Global)",
            text: "Pembayaran USD resmi melalui halaman Ko-fi Shop Wizzly:",
            subItems: [
              "Redeem Key / License Key (WIZZ-XXXX-XXXX-XXXX) dikirim otomatis ke email checkout Anda dalam ~1 menit.",
              "Kunci lisensi juga dapat dicari/dipulihkan kapan saja di wizzly.web.id/pro/ (Cek / Pulihkan Key) menggunakan email dan Ko-fi Transaction ID.",
            ],
          },
        ],
        note: {
          label: "Ketentuan Kuota Perangkat (Midtrans & Ko-fi)",
          text: "Setiap License Key berlaku untuk maksimal 2 PC Windows secara bersamaan, dapat dipindah kapan saja lewat Nonaktifkan PC Ini (Deactivate this PC) di Settings → Wizzly Pro, serta dapat di-redeem di versi Standalone (.exe) maupun Microsoft Store (MSIX).",
        },
      },
      {
        title: "4. Kebijakan Pengembalian Dana (7-Day Fair Refund)",
        bullets: [
          {
            label: "Bisa Refund Penuh dalam 7 Hari",
            text: "Kamu dapat mengajukan pengembalian dana 100% dalam 7 hari kalender sejak pembayaran lunas apabila:",
            subItems: [
              "Wizzly Pro tidak kompatibel atau gagal berjalan normal di PC Windows kamu (dan tim dukungan tidak dapat menyelesaikannya);",
              "License Key belum pernah diaktifkan di PC mana pun; atau",
              "Terjadi kesalahan tagihan ganda (duplicate charge) atau kondisi lain yang diwajibkan hukum setempat.",
            ],
          },
          {
            label: "Di Luar Kondisi di Atas",
            text: "Karena Wizzly menyediakan Trial Gratis 7 Hari tanpa kartu kredit, pembelian bersifat final jika sekadar berubah pikiran setelah lisensi diaktifkan dan berjalan normal, lewat 7 hari, atau pembelian ulang setelah sebelumnya pernah refund (maks. 1× refund per pembeli).",
          },
          {
            label: "Cara Klaim & Pencabutan Lisensi",
            text: "Kirim email ke support@wizzly.web.id dari alamat email pembelian beserta Order ID dan detail kendala. Refund diproses dalam 3–5 hari kerja ke metode pembayaran awal (atau e-wallet/rekening yang disepakati jika metode awal tidak mendukung refund otomatis), lalu License Key langsung dicabut (revoked). Pengajuan chargeback sepihak tanpa menghubungi dukungan terlebih dahulu juga mengakibatkan pencabutan lisensi permanen.",
          },
        ],
      },
      {
        title: "5. Arti Lisensi \"Lifetime\"",
        bullets: [
          {
            text: "\"Lifetime\" berarti lisensi berlaku selama masa hidup produk Wizzly tanpa biaya perpanjangan berkala, termasuk akses gratis ke pembaruan fitur Pro selama aplikasi Wizzly masih dikembangkan dan didukung pada sistem operasi Windows yang kompatibel.",
          },
          {
            text: "Kami tidak menjamin kompatibilitas permanen terhadap perubahan arsitektur sistem operasi Windows di masa depan di luar kendali pengembang, namun kami berupaya melakukan pembaruan pemeliharaan secara wajar.",
          },
        ],
      },
      {
        title: "6. Penggunaan yang Dilarang",
        intro: ["Anda dilarang untuk:"],
        bullets: [
          {
            text: "Membagikan, mempublikasikan, menyewakan, atau menjual kembali Redeem Key Wizzly Pro kepada pihak lain.",
          },
          {
            text: "Memodifikasi, merekayasa balik (reverse engineer), atau mencoba melewati sistem verifikasi lisensi / batas perangkat Wizzly Pro.",
          },
          {
            text: "Pengembang berhak mencabut (revoke) kunci lisensi secara sepihak tanpa pengembalian dana apabila ditemukan pelanggaran, kebocoran kunci publik, atau kecurangan pembayaran (chargeback / fraud).",
          },
        ],
      },
      {
        title: "7. Batasan Tanggung Jawab",
        intro: [
          "Sejauh diizinkan oleh hukum yang berlaku, Wizzly disediakan \"sebagaimana adanya\" (as is) tanpa jaminan tambahan di luar yang diwajibkan hukum, dan total tanggung jawab pengembang paling besar sebesar harga lisensi yang kamu bayar. Pengembang tidak bertanggung jawab atas kerugian tidak langsung, kehilangan data, atau gangguan pihak ketiga. Ketentuan ini tidak mengurangi hak wajib konsumen sesuai hukum yang berlaku di wilayahmu.",
        ],
      },
      {
        title: "8. Perubahan Syarat & Ketentuan",
        intro: [
          "Syarat & Ketentuan ini dapat diperbarui sewaktu-waktu. Versi terbaru selalu tersedia di situs resmi wizzly.web.id.",
        ],
      },
      {
        title: "9. Kontak Dukungan",
        intro: [
          "Jika mengalami kendala aktivasi lisensi atau pertanyaan terkait Wizzly Pro, silakan hubungi kami melalui halaman resmi wizzly.web.id (sertakan bukti transaksi / kode lisensi yang tersamarkan).",
        ],
      },
    ],
    crossLinkPrompt: "Ingin tahu bagaimana Wizzly memproses data lokal dan privasi Anda?",
    crossLinkLabel: "Baca Kebijakan Privasi",
    contactEmailLabel: "Email Dukungan",
    contactTelegramLabel: "Telegram",
  },

  ms: {
    badge: "Terma & Syarat",
    heading: "Terma & Syarat — Wizzly & Wizzly Pro",
    updatedLabel: "Kemas kini terakhir",
    updatedDate: "2 Januari 2027",
    appLabel: "Aplikasi",
    appValue: "Wizzly (Windows Desktop — Standalone .exe & Microsoft Store MSIX)",
    websiteLabel: "Laman Rasmi",
    intro:
      "Dengan memuat turun, memasang, menggunakan, atau membeli lesen Wizzly atau Wizzly Pro, anda bersetuju dengan Terma & Syarat berikut.",
    sections: [
      {
        title: "1. Versi Percuma & Wizzly Pro",
        bullets: [
          {
            label: "Wizzly (Percuma)",
            text: "Semua ciri teras Wizzly (Dock & Dynamic Island satu monitor, Follow Cursor, Desktop Widgets, Spotlight, Launchpad, Smart Auto-Hide, Reserve Space, Lirik, LAN Drop, dll.) kekal 100% percuma.",
          },
          {
            label: "Wizzly Pro",
            text: "Pakej tambahan pilihan untuk pengguna lanjutan yang membuka Multi-Monitor Dock & Dynamic Island serentak, Top Menu Bar gaya macOS, Window Tiling Manager, Workspaces, App Folders, Notch Quick Convert, dan kemas kini Pro akan datang.",
          },
        ],
      },
      {
        title: "2. Percubaan Percuma 7 Hari",
        bullets: [
          {
            text: "Anda boleh mengaktifkan Percubaan Percuma 7 Hari untuk mencuba semua ciri Wizzly Pro sebelum membeli.",
          },
          {
            text: "Percubaan terhad kepada 1 kali setiap peranti (disahkan melalui cincangan perkakasan sehala tanpa nama / Device ID).",
          },
          {
            label: "Tiada kad kredit & tiada caj automatik",
            text: "Selepas 7 hari, Wizzly kembali ke mod Percuma secara automatik tanpa sebarang caj.",
          },
        ],
      },
      {
        title: "3. Pembelian Lesen & Had Peranti",
        intro: [
          "Wizzly Pro ditawarkan sebagai pembelian sekali bayar seumur hidup (tiada langganan bulanan atau tahunan) melalui dua saluran pembayaran rasmi:",
        ],
        ordered: [
          {
            label: "Pembelian Indonesia — Midtrans (wizzly.web.id/pro/)",
            text: "Pembayaran terus IDR di laman rasmi (QRIS, GoPay, Virtual Account):",
            subItems: [
              "Mengeluarkan Redeem Key / Kunci Lesen (WIZZ-XXXX-XXXX-XXXX) serta-merta di skrin dan melalui e-mel selepas bayaran disahkan.",
            ],
          },
          {
            label: "Pembelian Antarabangsa — Ko-fi Shop (PayPal & Kad Global)",
            text: "Pembayaran USD rasmi melalui halaman Ko-fi Shop Wizzly:",
            subItems: [
              "Menghantar Redeem Key / Kunci Lesen (WIZZ-XXXX-XXXX-XXXX) secara automatik ke e-mel pembelian anda dalam ~1 minit.",
              "Anda juga boleh memulihkan kunci anda pada bila-bila masa di wizzly.web.id/pro/ (Find My License) menggunakan e-mel dan Ko-fi Transaction ID.",
            ],
          },
        ],
        note: {
          label: "Kuota Peranti (Midtrans & Ko-fi)",
          text: "Setiap Kunci Lesen sah sehingga 2 PC Windows serentak, boleh dipindahkan pada bila-bila masa melalui Deactivate this PC di Settings → Wizzly Pro, dan boleh ditebus pada versi Standalone (.exe) mahupun Microsoft Store (MSIX).",
        },
      },
      {
        title: "4. Dasar Bayaran Balik (7-Day Fair Refund)",
        bullets: [
          {
            label: "Layak Bayaran Balik Penuh dalam 7 Hari",
            text: "Anda boleh memohon bayaran balik 100% dalam tempoh 7 hari kalendar selepas bayaran disahkan sekiranya:",
            subItems: [
              "Wizzly Pro tidak serasi atau gagal berfungsi dengan normal pada PC Windows anda (dan pasukan sokongan tidak dapat menyelesaikannya);",
              "Kunci Lesen belum pernah diaktifkan pada mana-mana PC; atau",
              "Berlaku caj berganda (duplicate charge) yang disahkan atau hak wajib di bawah undang-undang tempatan.",
            ],
          },
          {
            label: "Di Luar Keadaan di Atas",
            text: "Memandangkan Wizzly menyediakan Percubaan Percuma 7 Hari tanpa kad kredit, pembelian adalah muktamad jika sekadar berubah fikiran selepas lesen diaktifkan dan berfungsi normal, melebihi 7 hari, atau pembelian semula selepas pernah menerima bayaran balik (maks. 1× setiap pembeli).",
          },
          {
            label: "Cara Tuntutan & Pembatalan Lesen",
            text: "Hantar e-mel ke support@wizzly.web.id daripada e-mel pembelian beserta Order ID dan butiran masalah. Bayaran balik diproses dalam 3–5 hari bekerja ke kaedah bayaran asal (atau e-dompet/akaun bank alternatif yang dipersetujui jika kaedah asal tidak menyokong bayaran balik automatik), dan Kunci Lesen dibatalkan serta-merta. Caj balik (chargeback) tanpa menghubungi sokongan terlebih dahulu juga mengakibatkan pembatalan lesen kekal.",
          },
        ],
      },
      {
        title: "5. Maksud Lesen \"Lifetime\"",
        bullets: [
          {
            text: "\"Lifetime\" bermaksud lesen sah sepanjang hayat komersial aktif produk Wizzly tanpa yuran pembaharuan berkala, termasuk akses percuma kepada kemas kini ciri Pro selagi Wizzly terus dibangunkan dan disokong pada versi Windows yang serasi.",
          },
          {
            text: "Kami tidak menjamin keserasian kekal terhadap perubahan seni bina Windows masa hadapan di luar kawalan pembangun, namun kami berusaha menyediakan kemas kini penyelenggaraan yang munasabah.",
          },
        ],
      },
      {
        title: "6. Penggunaan yang Dilarang",
        intro: ["Anda dilarang untuk:"],
        bullets: [
          {
            text: "Berkongsi secara awam, menjual semula, menyewakan, atau mengedarkan semula Redeem Key Wizzly Pro anda.",
          },
          {
            text: "Mengubah suai, membuat kejuruteraan balik (reverse-engineer), atau cuba memintas pengesahan lesen atau had peranti.",
          },
          {
            text: "Pembangun berhak membatalkan (revoke) kunci lesen tanpa bayaran balik sekiranya berlaku pelanggaran, kebocoran kunci awam, penyalahgunaan, atau penipuan caj balik (chargeback).",
          },
        ],
      },
      {
        title: "7. Penafian Waranti & Had Liabiliti",
        intro: [
          "Setakat maksimum yang dibenarkan oleh undang-undang, Wizzly disediakan \"sebagaimana adanya\" (as is) tanpa waranti tambahan selain yang diwajibkan undang-undang, dan jumlah liabiliti pembangun dihadkan kepada harga lesen yang anda bayar. Kami tidak bertanggungjawab atas kerugian tidak langsung, kehilangan data, atau gangguan pihak ketiga. Tiada apa-apa dalam terma ini yang mengehadkan hak wajib pengguna tempatan anda.",
        ],
      },
      {
        title: "8. Perubahan pada Terma Ini",
        intro: [
          "Terma & Syarat ini boleh dikemas kini dari semasa ke semasa. Versi terkini sentiasa diterbitkan di wizzly.web.id.",
        ],
      },
      {
        title: "9. Sokongan & Hubungi",
        intro: [
          "Untuk isu pengaktifan lesen atau pertanyaan mengenai Wizzly Pro, sila hubungi kami melalui wizzly.web.id (sertakan bukti transaksi atau kunci lesen yang disamarkan).",
        ],
      },
    ],
    crossLinkPrompt: "Ingin tahu bagaimana Wizzly melindungi data tempatan dan privasi anda?",
    crossLinkLabel: "Baca Dasar Privasi",
    contactEmailLabel: "E-mel Sokongan",
    contactTelegramLabel: "Telegram",
  },

  tr: {
    badge: "Kullanım Koşulları",
    heading: "Kullanım Koşulları — Wizzly & Wizzly Pro",
    updatedLabel: "Son güncelleme",
    updatedDate: "2 Ocak 2027",
    appLabel: "Uygulama",
    appValue: "Wizzly (Windows Masaüstü — Bağımsız .exe & Microsoft Store MSIX)",
    websiteLabel: "Resmi Web Sitesi",
    intro:
      "Wizzly veya Wizzly Pro'yu indirerek, kurarak, kullanarak veya lisans satın alarak aşağıdaki Kullanım Koşullarını kabul etmiş olursunuz.",
    sections: [
      {
        title: "1. Ücretsiz Sürüm ve Wizzly Pro",
        bullets: [
          {
            label: "Wizzly (Ücretsiz)",
            text: "Tüm temel Wizzly özellikleri (tek monitör Dock & Dynamic Island, Follow Cursor, Masaüstü Widget'ları, Spotlight, Launchpad, Akıllı Otomatik Gizleme, Alan Ayırma, Şarkı Sözleri, LAN Drop vb.) %100 ücretsiz kalır.",
          },
          {
            label: "Wizzly Pro",
            text: "Eşzamanlı Çoklu Monitör Dock & Dynamic Island, macOS tarzı Üst Menü Çubuğu, Pencere Döşeme Yöneticisi, Çalışma Alanları, Uygulama Klasörleri, Notch Quick Convert ve gelecek Pro güncellemelerini açan isteğe bağlı gelişmiş eklentidir.",
          },
        ],
      },
      {
        title: "2. 7 Günlük Ücretsiz Deneme",
        bullets: [
          {
            text: "Satın almadan önce tüm Wizzly Pro özelliklerini denemek için 7 Günlük Ücretsiz Denemeyi etkinleştirebilirsiniz.",
          },
          {
            text: "Deneme, cihaz başına bir kez ile sınırlıdır (anonim tek yönlü donanım özeti / Cihaz Kimliği ile doğrulanır).",
          },
          {
            label: "Kredi kartı yok ve otomatik ücretlendirme yok",
            text: "7 gün sonunda Wizzly hiçbir ücret yansıtmadan otomatik olarak Ücretsiz moda döner.",
          },
        ],
      },
      {
        title: "3. Lisans Satın Alımları ve Cihaz Sınırları",
        intro: [
          "Wizzly Pro, aylık veya yıllık abonelik olmadan tek seferlik ömür boyu satın alma olarak iki resmi ödeme kanalından sunulur:",
        ],
        ordered: [
          {
            label: "Endonezya Ödemesi — Midtrans (wizzly.web.id/pro/)",
            text: "Resmi web sitesi üzerinden doğrudan IDR ödeme (QRIS, GoPay, Sanal Hesap):",
            subItems: [
              "Ödeme onaylandığında kişisel Lisans / Redeem Key (WIZZ-XXXX-XXXX-XXXX) anında ekranda gösterilir ve e-posta ile gönderilir.",
            ],
          },
          {
            label: "Uluslararası Ödeme — Ko-fi Shop (PayPal ve Uluslararası Kartlar)",
            text: "Wizzly'nin resmi Ko-fi Shop sayfası üzerinden USD ödeme:",
            subItems: [
              "Kişisel Lisans / Redeem Key (WIZZ-XXXX-XXXX-XXXX) ~1 dakika içinde otomatik olarak e-posta adresinize gönderilir.",
              "Ayrıca anahtarınızı wizzly.web.id/pro/ (Find My License) üzerinden e-posta ve Ko-fi Transaction ID ile istediğiniz zaman geri alabilirsiniz.",
            ],
          },
        ],
        note: {
          label: "Cihaz Kotası (Midtrans ve Ko-fi için Aynı)",
          text: "Her Lisans Anahtarı aynı anda en fazla 2 Windows PC'de geçerlidir, Ayarlar → Wizzly Pro içindeki Deactivate this PC seçeneğiyle başka bir bilgisayara taşınabilir ve hem Bağımsız (.exe) hem de Microsoft Store (MSIX) sürümlerinde kullanılabilir.",
        },
      },
      {
        title: "4. İade Politikası (7 Günlük Adil İade)",
        bullets: [
          {
            label: "7 Gün İçinde Tam İade Koşulları",
            text: "Ödeme onaylandıktan sonraki 7 takvim günü içinde şu durumlarda %100 iade talep edebilirsiniz:",
            subItems: [
              "Wizzly Pro, Windows bilgisayarınızla uyumsuzsa veya düzgün çalışmıyorsa (ve destek ekibimiz sorunu çözemiyorsa);",
              "Lisans Anahtarı hiçbir bilgisayarda etkinleştirilmemişse; veya",
              "Doğrulanmış çift çekim (duplicate charge) ya da yerel yasalarca zorunlu kılınan başka bir iade hakkı varsa.",
            ],
          },
          {
            label: "Bu Koşullar Dışında",
            text: "Wizzly kredi kartı gerektirmeyen 7 Günlük Ücretsiz Deneme sunduğundan, lisans etkinleştirilip normal çalıştıktan sonra fikir değişikliği durumunda, 7 gün geçtikten sonra veya daha önce iade alınmış bir ürünün yeniden satın alımında (alıcı başına en fazla 1 iade) satın alma kesindir.",
          },
          {
            label: "Başvuru ve Lisans İptali",
            text: "Satın alma e-postanızdan Order ID ve sorun detayıyla support@wizzly.web.id adresine e-posta gönderin. Onaylanan iadeler 3–5 iş günü içinde orijinal ödeme yöntemine (otomatik iadeyi desteklemiyorsa mutabık kalınan alternatif hesaba) yapılır ve Lisans Anahtarı derhal iptal edilir. Önce destekle iletişime geçmeden yetkisiz ters ibraz (chargeback) açılması da lisansın kalıcı iptaline yol açar.",
          },
        ],
      },
      {
        title: "5. \"Ömür Boyu (Lifetime)\" Lisansın Anlamı",
        bullets: [
          {
            text: "\"Lifetime\", yenileme ücreti olmaksızın Wizzly ürününün aktif ticari yaşam süresi boyunca geçerli olan ve uyumlu Windows sürümlerinde geliştirme sürdükçe gelecek Pro özellik güncellemelerini kapsayan lisansı ifade eder.",
          },
          {
            text: "Geliştiricinin kontrolü dışındaki gelecek Windows mimari değişiklikleriyle kalıcı uyumluluk garanti edilmez; ancak makul bakım güncellemeleri sağlanmaya çalışılır.",
          },
        ],
      },
      {
        title: "6. Yasaklanan Kullanımlar",
        intro: ["Aşağıdakileri yapmanız yasaktır:"],
        bullets: [
          {
            text: "Wizzly Pro Redeem Key'inizi herkese açık paylaşmak, yeniden satmak, kiralamak veya dağıtmak.",
          },
          {
            text: "Lisans doğrulama sistemini veya cihaz sınırlarını değiştirmek, tersine mühendislik uygulamak veya aşmaya çalışmak.",
          },
          {
            text: "İhlal, anahtarın kamuya sızması, kötüye kullanım veya hileli ters ibraz (chargeback) durumlarında lisans anahtarını iadesiz iptal etme (revoke) hakkımız saklıdır.",
          },
        ],
      },
      {
        title: "7. Garanti Reddi ve Sorumluluk Sınırı",
        intro: [
          "Yürürlükteki yasaların izin verdiği azami ölçüde, Wizzly yasaların zorunlu kıldığı garantiler dışında \"olduğu gibi\" (as is) sunulur ve geliştiricinin toplam sorumluluğu lisans için ödediğiniz tutarla sınırlıdır. Dolaylı zararlardan, veri kaybından veya üçüncü taraf kesintilerinden sorumlu değiliz. Bu koşullar yerel yasal tüketici haklarınızı sınırlandırmaz.",
        ],
      },
      {
        title: "8. Koşullardaki Değişiklikler",
        intro: [
          "Bu Kullanım Koşulları zaman zaman güncellenebilir. En güncel sürüm her zaman wizzly.web.id adresinde yayımlanır.",
        ],
      },
      {
        title: "9. Destek ve İletişim",
        intro: [
          "Lisans etkinleştirme sorunları veya Wizzly Pro ile ilgili sorularınız için wizzly.web.id üzerinden bizimle iletişime geçebilirsiniz (ödeme kanıtınızı veya maskelenmiş lisans anahtarınızı ekleyin).",
        ],
      },
    ],
    crossLinkPrompt: "Wizzly'nin yerel verileri ve gizliliğinizi nasıl koruduğunu öğrenmek ister misiniz?",
    crossLinkLabel: "Gizlilik Politikasını Oku",
    contactEmailLabel: "Destek E-postası",
    contactTelegramLabel: "Telegram",
  },

  "zh-cn": {
    badge: "服务条款",
    heading: "条款与条件 — Wizzly 与 Wizzly Pro",
    updatedLabel: "最后更新",
    updatedDate: "2027年1月2日",
    appLabel: "应用程序",
    appValue: "Wizzly（Windows 桌面端 — 独立版 .exe 与 Microsoft Store MSIX）",
    websiteLabel: "官方网站",
    intro:
      "下载、安装、使用或购买 Wizzly 或 Wizzly Pro 许可，即表示您同意以下条款与条件。",
    sections: [
      {
        title: "1. 免费版与 Wizzly Pro",
        bullets: [
          {
            label: "Wizzly（免费版）",
            text: "所有核心功能（单显示器 Dock 与灵动岛、鼠标跟随、桌面小组件、Spotlight、Launchpad、智能自动隐藏、预留空间、歌词、局域网快传等）保持 100% 免费。",
          },
          {
            label: "Wizzly Pro",
            text: "面向进阶用户的可选扩展包，解锁多显示器同步 Dock 与灵动岛、类 macOS 顶部菜单栏、窗口平铺管理、工作区（Workspaces）、应用文件夹、Notch 快速转换以及后续 Pro 功能更新。",
          },
        ],
      },
      {
        title: "2. 7 天免费试用",
        bullets: [
          {
            text: "购买前您可激活 7 天免费试用，完整体验所有 Wizzly Pro 功能。",
          },
          {
            text: "每台设备限试用 1 次（通过匿名单向硬件哈希 / 设备 ID 校验）。",
          },
          {
            label: "无需信用卡且不自动扣费",
            text: "7 天结束后，Wizzly 将自动恢复为免费模式，不收取任何费用。",
          },
        ],
      },
      {
        title: "3. 许可购买与设备限制",
        intro: ["Wizzly Pro 采用一次性买断（终身许可）模式，无按月或按年订阅，提供两个官方支付渠道："],
        ordered: [
          {
            label: "印尼本地支付 — Midtrans（wizzly.web.id/pro/）",
            text: "通过官网直接支付印尼盾（QRIS、GoPay、虚拟账户）：",
            subItems: [
              "付款确认后，个人许可／兑换密钥（WIZZ-XXXX-XXXX-XXXX）将立即显示在屏幕上并自动发送至您的邮箱。",
            ],
          },
          {
            label: "国际支付 — Ko-fi Shop（PayPal 与国际银行卡）",
            text: "通过 Wizzly 官方 Ko-fi Shop 页面以美元结算：",
            subItems: [
              "个人许可／兑换密钥（WIZZ-XXXX-XXXX-XXXX）将在约 1 分钟内自动发送至您的结账邮箱。",
              "您也可随时访问 wizzly.web.id/pro/（Find My License），凭邮箱和 Ko-fi Transaction ID 找回密钥。",
            ],
          },
        ],
        note: {
          label: "设备名额（Midtrans 与 Ko-fi 规则一致）",
          text: "每枚许可密钥最多可同时用于 2 台 Windows PC，随时可在「设置 → Wizzly Pro」中点击「停用此电脑（Deactivate this PC）」迁移设备，且同时支持独立版（.exe）与 Microsoft Store（MSIX）版本兑换。",
        },
      },
      {
        title: "4. 退款政策（7 天合理退款）",
        bullets: [
          {
            label: "7 天内可申请全额退款的情形",
            text: "付款确认后的 7 个自然日内，如符合以下任一情况，可申请 100% 全额退款：",
            subItems: [
              "Wizzly Pro 与您的 Windows 电脑不兼容或无法正常运行（且我们的支持团队无法解决该问题）；",
              "许可密钥尚未在任何电脑上激活使用；或",
              "经核实的重复扣款（duplicate charge），或您所在地区法律规定的其他退款权利。",
            ],
          },
          {
            label: "上述情形之外",
            text: "由于 Wizzly 提供无需信用卡的 7 天免费试用，密钥激活并正常运行后仅因个人改变主意、超过 7 天，或曾获退款后再次购买（每位买家限退款 1 次），均属于最终交易。",
          },
          {
            label: "申请方式与密钥吊销",
            text: "请使用购买邮箱发送邮件至 support@wizzly.web.id，并附上订单号（Order ID）与问题说明。审核通过后将在 3–5 个工作日内原路退回（若原支付方式不支持自动退款，则退至双方商定的替代账户），同时许可密钥将被立即吊销。未经联系支持团队擅自发起拒付（chargeback）同样会导致许可永久吊销。",
          },
        ],
      },
      {
        title: "5. “终身（Lifetime）”许可的含义",
        bullets: [
          {
            text: "“终身（Lifetime）”指在 Wizzly 产品的活跃生命周期内有效，无需任何周期性续费，并在 Wizzly 于兼容 Windows 版本持续开发维护期间免费获得后续 Pro 功能更新。",
          },
          {
            text: "我们无法保证在开发者控制范围之外的未来 Windows 系统架构变更下永久兼容，但将尽合理努力提供维护更新。",
          },
        ],
      },
      {
        title: "6. 禁止行为",
        intro: ["您不得从事以下行为："],
        bullets: [
          {
            text: "公开分享、转售、出租或再分发您的 Wizzly Pro 兑换密钥。",
          },
          {
            text: "修改、逆向工程、篡改或试图绕过 Wizzly Pro 的许可验证机制或设备数量限制。",
          },
          {
            text: "如发现违规、密钥公开泄露、滥用或恶意拒付（chargeback / 欺诈），开发者有权单方面撤销（revoke）许可密钥且不予退款。",
          },
        ],
      },
      {
        title: "7. 免责声明与责任限制",
        intro: [
          "在适用法律允许的最大范围内，Wizzly 按“现状”（as is）提供，不附带法定要求之外的额外担保，开发者的全部赔偿责任以您为该许可支付的金额为上限。我们不对间接损失、数据丢失或第三方故障承担责任。本条款不限制您所在地区的法定不可剥夺消费者权利。",
        ],
      },
      {
        title: "8. 条款变更",
        intro: ["我们可能会不时更新本条款与条件，最新版本将始终发布在 wizzly.web.id。"],
      },
      {
        title: "9. 支持与联系",
        intro: [
          "如遇许可激活问题或有关于 Wizzly Pro 的疑问，请通过 wizzly.web.id 联系我们（请附上付款凭证或部分遮蔽的许可密钥）。",
        ],
      },
    ],
    crossLinkPrompt: "想了解 Wizzly 如何处理本地数据与保护您的隐私？",
    crossLinkLabel: "阅读隐私政策",
    contactEmailLabel: "支持邮箱",
    contactTelegramLabel: "Telegram",
  },

  "zh-hant": {
    badge: "服務條款",
    heading: "條款與條件 — Wizzly 與 Wizzly Pro",
    updatedLabel: "最後更新",
    updatedDate: "2027年1月2日",
    appLabel: "應用程式",
    appValue: "Wizzly（Windows 桌面版 — 獨立安裝版 .exe 與 Microsoft Store MSIX）",
    websiteLabel: "官方網站",
    intro:
      "下載、安裝、使用或購買 Wizzly 或 Wizzly Pro 授權，即表示您同意以下條款與條件。",
    sections: [
      {
        title: "1. 免費版與 Wizzly Pro",
        bullets: [
          {
            label: "Wizzly（免費版）",
            text: "所有核心功能（單螢幕 Dock 與動態島、滑鼠跟隨、桌面小工具、Spotlight、Launchpad、智慧自動隱藏、保留空間、歌詞、區域網路快傳等）皆維持 100% 免費。",
          },
          {
            label: "Wizzly Pro",
            text: "面向進階使用者的選用附加方案，解鎖多螢幕同步 Dock 與動態島、類 macOS 頂部選單列、視窗平鋪管理、工作區（Workspaces）、應用程式資料夾、Notch 快速轉換與後續 Pro 功能更新。",
          },
        ],
      },
      {
        title: "2. 7 天免費試用",
        bullets: [
          {
            text: "購買前您可啟用 7 天免費試用，完整評估所有 Wizzly Pro 功能。",
          },
          {
            text: "每台裝置限試用 1 次（透過匿名單向硬體雜湊／裝置 ID 驗證）。",
          },
          {
            label: "免信用卡且不自動扣款",
            text: "7 天期滿後，Wizzly 會自動恢復為免費模式，絕不收取任何費用。",
          },
        ],
      },
      {
        title: "3. 授權購買與裝置上限",
        intro: ["Wizzly Pro 採一次性買斷（終身授權）制，無月費或年費訂閱，提供兩種官方付款管道："],
        ordered: [
          {
            label: "印尼本地付款 — Midtrans（wizzly.web.id/pro/）",
            text: "透過官方網站直接以印尼盾付款（QRIS、GoPay、虛擬帳戶）：",
            subItems: [
              "付款完成後，個人授權／兌換金鑰（WIZZ-XXXX-XXXX-XXXX）會立即顯示於畫面並自動寄送至您的信箱。",
            ],
          },
          {
            label: "國際付款 — Ko-fi Shop（PayPal 與國際卡片）",
            text: "透過 Wizzly 官方 Ko-fi Shop 頁面以美元結帳：",
            subItems: [
              "個人授權／兌換金鑰（WIZZ-XXXX-XXXX-XXXX）將於約 1 分鐘內自動寄送至您的結帳信箱。",
              "您也可隨時於 wizzly.web.id/pro/（Find My License）輸入信箱與 Ko-fi Transaction ID 找回金鑰。",
            ],
          },
        ],
        note: {
          label: "裝置名額（Midtrans 與 Ko-fi 規範相同）",
          text: "每組授權金鑰最多可同時啟用於 2 台 Windows 電腦，隨時可於「設定 → Wizzly Pro」點擊「停用此電腦（Deactivate this PC）」轉移裝置，且同時適用於獨立版（.exe）與 Microsoft Store（MSIX）版本兌換。",
        },
      },
      {
        title: "4. 退款政策（7 天合理退款）",
        bullets: [
          {
            label: "7 天內可申請全額退款之情形",
            text: "付款確認後的 7 個日曆日內，若符合下列任一情況，可申請 100% 全額退款：",
            subItems: [
              "Wizzly Pro 與您的 Windows 電腦不相容或無法正常運作（且我們的支援團隊無法解決該問題）；",
              "授權金鑰從未在任何電腦上啟用；或",
              "經核實的重複扣款（duplicate charge），或您所在地區法律規定的其他退款權利。",
            ],
          },
          {
            label: "上述情形之外",
            text: "由於 Wizzly 提供免信用卡的 7 天免費試用，金鑰啟用並正常運作後僅因個人改變心意、超過 7 天，或曾獲退款後再次購買（每位買家限退款 1 次），皆屬最終交易。",
          },
          {
            label: "申請方式與金鑰撤銷",
            text: "請使用購買信箱寄信至 support@wizzly.web.id，並附上訂單號（Order ID）與問題說明。審核通過後將於 3–5 個工作天內退回原付款方式（若原付款方式不支援自動退款，則退至雙方約定之替代帳戶），授權金鑰亦會立即撤銷。未先聯繫支援而擅自提出拒付（chargeback）同樣會導致授權永久撤銷。",
          },
        ],
      },
      {
        title: "5. 「終身（Lifetime）」授權之定義",
        bullets: [
          {
            text: "「終身（Lifetime）」係指於 Wizzly 產品活躍商業生命週期內持續有效，免收續約費用，並於 Wizzly 針對相容 Windows 版本持續開發支援期間免費享有後續 Pro 更新。",
          },
          {
            text: "我們無法保證在開發者可控範圍之外的未來 Windows 系統架構變更下永久相容，惟將盡合理努力提供維護更新。",
          },
        ],
      },
      {
        title: "6. 禁止行為",
        intro: ["您不得從事下列行為："],
        bullets: [
          {
            text: "公開分享、轉售、出租或再散佈您的 Wizzly Pro 兌換金鑰。",
          },
          {
            text: "修改、逆向工程、竄改或企圖繞過 Wizzly Pro 的授權驗證或裝置上限。",
          },
          {
            text: "如發現違規、金鑰公開外流、濫用或惡意拒付（chargeback／詐欺），開發者保留單方面撤銷（revoke）授權金鑰且不予退款之權利。",
          },
        ],
      },
      {
        title: "7. 免責聲明與責任限制",
        intro: [
          "在適用法律允許的最大範圍內，Wizzly 係依「現況」（as is）提供，不附帶法定要求以外之額外保固，開發者之總賠償責任上限為您為該授權支付之金額。我們不對間接損害、資料遺失或第三方中斷負責。本條款不限制您所在地區之法定不可排除消費者權利。",
        ],
      },
      {
        title: "8. 條款修訂",
        intro: ["我們得隨時更新本條款與條件，最新版本將永遠公佈於 wizzly.web.id。"],
      },
      {
        title: "9. 支援與聯絡",
        intro: [
          "若遇授權啟用問題或對 Wizzly Pro 有任何疑問，請透過 wizzly.web.id 聯繫我們（請檢附付款證明或部分遮蔽之授權金鑰）。",
        ],
      },
    ],
    crossLinkPrompt: "想了解 Wizzly 如何處理本機資料與保護您的隱私？",
    crossLinkLabel: "閱讀隱私權政策",
    contactEmailLabel: "支援信箱",
    contactTelegramLabel: "Telegram",
  },

  es: {
    badge: "Términos y Condiciones",
    heading: "Términos y Condiciones — Wizzly y Wizzly Pro",
    updatedLabel: "Última actualización",
    updatedDate: "2 de enero de 2027",
    appLabel: "Aplicación",
    appValue: "Wizzly (Escritorio Windows — Instalador .exe y Microsoft Store MSIX)",
    websiteLabel: "Sitio Web Oficial",
    intro:
      "Al descargar, instalar, usar o comprar una licencia de Wizzly o Wizzly Pro, aceptas los siguientes Términos y Condiciones.",
    sections: [
      {
        title: "1. Versión Gratuita y Wizzly Pro",
        bullets: [
          {
            label: "Wizzly (Gratis)",
            text: "Todas las funciones principales de Wizzly (Dock y Dynamic Island en un monitor, Follow Cursor, Widgets de Escritorio, Spotlight, Launchpad, Ocultación Inteligente, Espacio Reservado, Letras, LAN Drop, etc.) permanecen 100% gratuitas.",
          },
          {
            label: "Wizzly Pro",
            text: "Complemento opcional para usuarios avanzados que desbloquea Dock y Dynamic Island en múltiples monitores simultáneos, Barra de Menú Superior estilo macOS, Gestor de Ventanas en Mosaico, Espacios de Trabajo, Carpetas de Apps, Notch Quick Convert y futuras actualizaciones Pro.",
          },
        ],
      },
      {
        title: "2. Prueba Gratuita de 7 Días",
        bullets: [
          {
            text: "Puedes activar una Prueba Gratuita de 7 Días para evaluar todas las funciones de Wizzly Pro antes de comprar.",
          },
          {
            text: "La prueba está limitada a una vez por dispositivo (verificada mediante un hash de hardware anónimo unidireccional / Device ID).",
          },
          {
            label: "Sin tarjeta de crédito ni cobro automático",
            text: "Tras 7 días, Wizzly vuelve automáticamente al modo Gratuito sin ningún cargo.",
          },
        ],
      },
      {
        title: "3. Compra de Licencias y Límite de Dispositivos",
        intro: [
          "Wizzly Pro se ofrece mediante pago único de por vida (sin suscripciones mensuales ni anuales) a través de dos canales oficiales de pago:",
        ],
        ordered: [
          {
            label: "Pago en Indonesia — Midtrans (wizzly.web.id/pro/)",
            text: "Compra directa en IDR en el sitio oficial (QRIS, GoPay, Cuenta Virtual):",
            subItems: [
              "Muestra tu clave personal (WIZZ-XXXX-XXXX-XXXX) al instante en pantalla y la envía por correo electrónico tras confirmarse el pago.",
            ],
          },
          {
            label: "Pago Internacional — Ko-fi Shop (PayPal y Tarjetas Internacionales)",
            text: "Compra oficial en USD a través de la página de Ko-fi Shop de Wizzly:",
            subItems: [
              "Envía automáticamente tu clave personal (WIZZ-XXXX-XXXX-XXXX) a tu correo de compra en ~1 minuto.",
              "También puedes recuperar tu clave en cualquier momento en wizzly.web.id/pro/ (Find My License) usando tu correo y tu Ko-fi Transaction ID.",
            ],
          },
        ],
        note: {
          label: "Cuota de Dispositivos (Igual para Midtrans y Ko-fi)",
          text: "Cada clave es válida hasta en 2 PC Windows simultáneamente, puede transferirse en cualquier momento mediante Deactivate this PC en Configuración → Wizzly Pro y funciona tanto en la versión Standalone (.exe) como en Microsoft Store (MSIX).",
        },
      },
      {
        title: "4. Política de Reembolsos (Reembolso Justo de 7 Días)",
        bullets: [
          {
            label: "Elegible para Reembolso Completo (Dentro de 7 Días)",
            text: "Puedes solicitar un reembolso del 100% dentro de los 7 días naturales desde el pago si:",
            subItems: [
              "Wizzly Pro es incompatible o no funciona correctamente en tu PC con Windows (y nuestro soporte no puede resolverlo);",
              "Tu clave de licencia nunca ha sido activada en ningún PC; o",
              "Existe un cobro duplicado verificado u otro derecho de reembolso exigido por la ley local aplicable.",
            ],
          },
          {
            label: "Fuera de Estas Condiciones",
            text: "Dado que Wizzly ofrece una Prueba Gratuita de 7 Días sin tarjeta, las compras son definitivas si cambias de opinión tras activar y usar la licencia con normalidad, pasados 7 días o en una nueva compra tras un reembolso previo (máx. 1 reembolso por comprador).",
          },
          {
            label: "Cómo Solicitarlo y Revocación",
            text: "Envía un correo a support@wizzly.web.id desde tu correo de compra con tu Order ID y los detalles del problema. Los reembolsos aprobados se procesan en 3–5 días hábiles al método de pago original (o a una cuenta/billetera alternativa acordada si el método original no admite reembolso automático), y la clave se revoca de inmediato. Abrir un contracargo (chargeback) sin contactar primero a soporte también conlleva la revocación permanente de la licencia.",
          },
        ],
      },
      {
        title: "5. Definición de Licencia \"De por vida (Lifetime)\"",
        bullets: [
          {
            text: "\"Lifetime\" se refiere a la vida comercial activa de Wizzly sin cuotas de renovación, incluyendo acceso gratuito a futuras actualizaciones de funciones Pro mientras Wizzly siga desarrollándose y soportando versiones compatibles de Windows.",
          },
          {
            text: "No garantizamos compatibilidad permanente ante cambios arquitectónicos futuros de Windows fuera del control del desarrollador, aunque realizamos esfuerzos razonables de mantenimiento.",
          },
        ],
      },
      {
        title: "6. Conductas Prohibidas",
        intro: ["No está permitido:"],
        bullets: [
          {
            text: "Compartir públicamente, revender, alquilar o redistribuir tu Redeem Key de Wizzly Pro.",
          },
          {
            text: "Modificar, aplicar ingeniería inversa, manipular o intentar eludir la verificación de licencias o el límite de dispositivos.",
          },
          {
            text: "Nos reservamos el derecho de revocar claves de licencia sin reembolso en casos de infracción, filtración pública de claves, abuso o contracargos fraudulentos (chargebacks).",
          },
        ],
      },
      {
        title: "7. Exclusión de Garantías y Limitación de Responsabilidad",
        intro: [
          "En la máxima medida permitida por la ley aplicable, Wizzly se proporciona \"tal cual\" (as is) sin garantías adicionales a las exigidas por la ley, y la responsabilidad total del desarrollador se limita al importe pagado por la licencia. No somos responsables de daños indirectos, pérdida de datos o interrupciones de terceros. Nada en estos Términos limita los derechos legales irrenunciables del consumidor en tu jurisdicción.",
        ],
      },
      {
        title: "8. Cambios en Estos Términos",
        intro: [
          "Podemos actualizar estos Términos ocasionalmente. La versión más reciente siempre estará publicada en wizzly.web.id.",
        ],
      },
      {
        title: "9. Soporte y Contacto",
        intro: [
          "Si tienes problemas de activación o consultas sobre Wizzly Pro, contáctanos a través de wizzly.web.id (adjunta comprobante de pago o clave de licencia enmascarada).",
        ],
      },
    ],
    crossLinkPrompt: "¿Quieres saber cómo Wizzly protege tus datos locales y tu privacidad?",
    crossLinkLabel: "Leer Política de Privacidad",
    contactEmailLabel: "Correo de Soporte",
    contactTelegramLabel: "Telegram",
  },

  "pt-br": {
    badge: "Termos e Condições",
    heading: "Termos e Condições — Wizzly e Wizzly Pro",
    updatedLabel: "Última atualização",
    updatedDate: "2 de janeiro de 2027",
    appLabel: "Aplicativo",
    appValue: "Wizzly (Desktop Windows — Instalador .exe e Microsoft Store MSIX)",
    websiteLabel: "Site Oficial",
    intro:
      "Ao baixar, instalar, usar ou comprar uma licença do Wizzly ou Wizzly Pro, você concorda com os seguintes Termos e Condições.",
    sections: [
      {
        title: "1. Versão Gratuita e Wizzly Pro",
        bullets: [
          {
            label: "Wizzly (Gratuito)",
            text: "Todos os recursos principais do Wizzly (Dock e Dynamic Island em monitor único, Follow Cursor, Widgets de Desktop, Spotlight, Launchpad, Ocultação Inteligente, Reserva de Espaço, Letras, LAN Drop etc.) permanecem 100% gratuitos.",
          },
          {
            label: "Wizzly Pro",
            text: "Complemento opcional para usuários avançados que desbloqueia Dock e Dynamic Island simultâneos em vários monitores, Barra de Menu Superior estilo macOS, Gerenciador de Janelas em Mosaico, Workspaces, Pastas de Apps, Notch Quick Convert e atualizações Pro futuras.",
          },
        ],
      },
      {
        title: "2. Teste Gratuito de 7 Dias",
        bullets: [
          {
            text: "Você pode ativar um Teste Gratuito de 7 Dias para avaliar todos os recursos do Wizzly Pro antes de comprar.",
          },
          {
            text: "O teste é limitado a uma vez por dispositivo (verificado por hash de hardware anônimo unilateral / Device ID).",
          },
          {
            label: "Sem cartão de crédito e sem cobrança automática",
            text: "Após 7 dias, o Wizzly retorna automaticamente ao modo Gratuito sem nenhuma cobrança.",
          },
        ],
      },
      {
        title: "3. Compra de Licenças e Limite de Dispositivos",
        intro: [
          "O Wizzly Pro é oferecido por pagamento único vitalício (sem assinatura mensal ou anual) por meio de dois canais oficiais de pagamento:",
        ],
        ordered: [
          {
            label: "Pagamento na Indonésia — Midtrans (wizzly.web.id/pro/)",
            text: "Checkout direto em IDR no site oficial (QRIS, GoPay, Conta Virtual):",
            subItems: [
              "Exibe sua chave pessoal (WIZZ-XXXX-XXXX-XXXX) imediatamente na tela e envia uma cópia por e-mail após a confirmação.",
            ],
          },
          {
            label: "Pagamento Internacional — Ko-fi Shop (PayPal e Cartões Internacionais)",
            text: "Checkout oficial em USD pela página Ko-fi Shop do Wizzly:",
            subItems: [
              "Envia automaticamente sua chave pessoal (WIZZ-XXXX-XXXX-XXXX) para o e-mail usado na compra em ~1 minuto.",
              "Você também pode recuperar sua chave a qualquer momento em wizzly.web.id/pro/ (Find My License) usando seu e-mail e o Ko-fi Transaction ID.",
            ],
          },
        ],
        note: {
          label: "Cota de Dispositivos (Midtrans e Ko-fi)",
          text: "Cada chave é válida para até 2 PCs Windows simultaneamente, pode ser transferida a qualquer momento via Deactivate this PC em Configurações → Wizzly Pro e funciona tanto na versão Standalone (.exe) quanto na Microsoft Store (MSIX).",
        },
      },
      {
        title: "4. Política de Reembolso (Reembolso Justo em 7 Dias)",
        bullets: [
          {
            label: "Elegível para Reembolso Integral (em até 7 Dias)",
            text: "Você pode solicitar reembolso de 100% em até 7 dias corridos após a confirmação do pagamento se:",
            subItems: [
              "O Wizzly Pro for incompatível ou não funcionar corretamente no seu PC Windows (e nosso suporte não conseguir resolver);",
              "Sua chave de licença nunca tiver sido ativada em nenhum PC; ou",
              "Houver cobrança duplicada comprovada ou outro direito de reembolso previsto na legislação local aplicável.",
            ],
          },
          {
            label: "Fora Destas Condições",
            text: "Como o Wizzly oferece Teste Gratuito de 7 Dias sem cartão, a compra é definitiva em caso de simples arrependimento após ativar e usar a licença normalmente, após 7 dias ou em nova compra depois de um reembolso anterior (máx. 1 reembolso por comprador).",
          },
          {
            label: "Como Solicitar e Revogação",
            text: "Envie um e-mail para support@wizzly.web.id a partir do e-mail da compra com o Order ID e os detalhes do problema. Reembolsos aprovados são processados em 3–5 dias úteis pelo método de pagamento original (ou conta/carteira alternativa combinada caso o método original não suporte estorno automático), e a chave é revogada imediatamente. Abrir chargeback sem contatar o suporte primeiro também resulta na revogação permanente da licença.",
          },
        ],
      },
      {
        title: "5. Definição de Licença \"Vitalícia (Lifetime)\"",
        bullets: [
          {
            text: "\"Lifetime\" refere-se ao ciclo de vida comercial ativo do Wizzly, sem taxas recorrentes, incluindo acesso gratuito a atualizações futuras de recursos Pro enquanto o Wizzly permanecer ativamente mantido para versões compatíveis do Windows.",
          },
          {
            text: "Não garantimos compatibilidade permanente com mudanças arquiteturais futuras do Windows fora do controle do desenvolvedor, embora façamos atualizações de manutenção razoáveis.",
          },
        ],
      },
      {
        title: "6. Condutas Proibidas",
        intro: ["Você não pode:"],
        bullets: [
          {
            text: "Compartilhar publicamente, revender, alugar ou redistribuir sua Redeem Key do Wizzly Pro.",
          },
          {
            text: "Modificar, fazer engenharia reversa, adulterar ou tentar burlar a verificação de licença ou o limite de dispositivos.",
          },
          {
            text: "Reservamo-nos o direito de revogar chaves de licença sem reembolso em casos de violação, vazamento público de chave, abuso ou chargeback fraudulento.",
          },
        ],
      },
      {
        title: "7. Isenção de Garantia e Limitação de Responsabilidade",
        intro: [
          "Na extensão máxima permitida pela lei aplicável, o Wizzly é fornecido \"como está\" (as is), sem garantias adicionais além das exigidas por lei, e a responsabilidade total do desenvolvedor limita-se ao valor pago pela licença. Não nos responsabilizamos por danos indiretos, perda de dados ou interrupções de terceiros. Nada nestes Termos limita direitos legais irrenunciáveis do consumidor em sua jurisdição.",
        ],
      },
      {
        title: "8. Alterações nestes Termos",
        intro: [
          "Podemos atualizar estes Termos periodicamente. A versão mais recente estará sempre disponível em wizzly.web.id.",
        ],
      },
      {
        title: "9. Suporte e Contato",
        intro: [
          "Para problemas de ativação de licença ou dúvidas sobre o Wizzly Pro, entre em contato via wizzly.web.id (inclua comprovante de pagamento ou chave mascarada).",
        ],
      },
    ],
    crossLinkPrompt: "Quer saber como o Wizzly protege seus dados locais e sua privacidade?",
    crossLinkLabel: "Ler Política de Privacidade",
    contactEmailLabel: "E-mail de Suporte",
    contactTelegramLabel: "Telegram",
  },

  uk: {
    badge: "Умови використання",
    heading: "Умови та положення — Wizzly та Wizzly Pro",
    updatedLabel: "Останнє оновлення",
    updatedDate: "2 січня 2027 р.",
    appLabel: "Застосунок",
    appValue: "Wizzly (Windows Desktop — Окремий .exe та Microsoft Store MSIX)",
    websiteLabel: "Офіційний сайт",
    intro:
      "Завантажуючи, встановлюючи, використовуючи або купуючи ліцензію на Wizzly чи Wizzly Pro, ви погоджуєтеся з наведеними нижче Умовами та положеннями.",
    sections: [
      {
        title: "1. Безкоштовна версія та Wizzly Pro",
        bullets: [
          {
            label: "Wizzly (Безкоштовно)",
            text: "Усі базові функції Wizzly (Dock і Dynamic Island для одного монітора, Follow Cursor, віджети робочого столу, Spotlight, Launchpad, розумне автоприховування, резервування простору, тексти пісень, LAN Drop тощо) залишаються на 100% безкоштовними.",
          },
          {
            label: "Wizzly Pro",
            text: "Необов'язкове розширення для досвідчених користувачів, що відкриває одночасний Dock і Dynamic Island на кількох моніторах, верхню панель меню в стилі macOS, менеджер тайлінгу вікон, робочі простори, папки застосунків, Notch Quick Convert і майбутні оновлення Pro.",
          },
        ],
      },
      {
        title: "2. 7-денна безкоштовна пробна версія",
        bullets: [
          {
            text: "Ви можете активувати 7-денний безкоштовний пробний період, щоб протестувати всі функції Wizzly Pro перед покупкою.",
          },
          {
            text: "Пробний період обмежено 1 разом на пристрій (перевіряється через анонімний односторонній апаратний хеш / Device ID).",
          },
          {
            label: "Без картки та автосписання",
            text: "Через 7 днів Wizzly автоматично повертається до безкоштовного режиму без жодних списань.",
          },
        ],
      },
      {
        title: "3. Придбання ліцензії та ліміт пристроїв",
        intro: [
          "Wizzly Pro пропонується за моделлю разової довічної оплати (без щомісячних чи щорічних підписок) через два офіційні платіжні канали:",
        ],
        ordered: [
          {
            label: "Оплата в Індонезії — Midtrans (wizzly.web.id/pro/)",
            text: "Пряме оформлення в IDR на офіційному сайті (QRIS, GoPay, віртуальний рахунок):",
            subItems: [
              "Персональний ключ ліцензії (WIZZ-XXXX-XXXX-XXXX) одразу з'являється на екрані та автоматично надсилається на email.",
            ],
          },
          {
            label: "Міжнародна оплата — Ko-fi Shop (PayPal і міжнародні картки)",
            text: "Офіційна оплата в USD через сторінку Wizzly у Ko-fi Shop:",
            subItems: [
              "Персональний ключ ліцензії (WIZZ-XXXX-XXXX-XXXX) автоматично надсилається на email покупки протягом ~1 хвилини.",
              "Ви також можете будь-коли відновити ключ на wizzly.web.id/pro/ (Find My License) за допомогою email і Ko-fi Transaction ID.",
            ],
          },
        ],
        note: {
          label: "Квота пристроїв (Однакова для Midtrans і Ko-fi)",
          text: "Кожен ключ діє одночасно на до 2 ПК Windows, його можна будь-коли перенести через Deactivate this PC у Settings → Wizzly Pro, і він активується як у версії Standalone (.exe), так і в Microsoft Store (MSIX).",
        },
      },
      {
        title: "4. Політика повернення коштів (7-денне справедливе повернення)",
        bullets: [
          {
            label: "Повне повернення протягом 7 днів",
            text: "Ви можете запросити 100% повернення коштів протягом 7 календарних днів після оплати, якщо:",
            subItems: [
              "Wizzly Pro несумісний або не працює належним чином на вашому ПК Windows (і наша підтримка не може вирішити проблему);",
              "Ключ ліцензії жодного разу не активувався на жодному ПК; або",
              "Сталося підтверджене подвійне списання (duplicate charge) чи діє інше обов'язкове право за місцевим законодавством.",
            ],
          },
          {
            label: "Поза цими умовами",
            text: "Оскільки Wizzly надає 7-денну безкоштовну пробну версію без картки, покупка є остаточною, якщо ви просто передумали після активації та нормальної роботи ліцензії, після спливу 7 днів або при повторній покупці після попереднього повернення (макс. 1 повернення на покупця).",
          },
          {
            label: "Як подати запит і відкликання ключа",
            text: "Напишіть на support@wizzly.web.id з email покупки, вказавши Order ID і опис проблеми. Схвалені повернення обробляються протягом 3–5 робочих днів на початковий спосіб оплати (або погоджений альтернативний рахунок, якщо початковий не підтримує автоповернення), після чого ключ одразу відкликається. Несанкціонований chargeback без попереднього звернення до підтримки також призводить до постійного відкликання ліцензії.",
          },
        ],
      },
      {
        title: "5. Значення ліцензії «Lifetime»",
        bullets: [
          {
            text: "«Lifetime» означає дію ліцензії протягом усього активного комерційного життєвого циклу Wizzly без періодичних платежів за подовження, включно з безкоштовним доступом до майбутніх оновлень Pro, доки Wizzly підтримується для сумісних версій Windows.",
          },
          {
            text: "Ми не гарантуємо вічної сумісності у разі майбутніх архітектурних змін Windows поза контролем розробника, але докладаємо розумних зусиль для підтримувальних оновлень.",
          },
        ],
      },
      {
        title: "6. Заборонені дії",
        intro: ["Вам заборонено:"],
        bullets: [
          {
            text: "Публічно поширювати, перепродавати, здавати в оренду чи передавати ваш Redeem Key Wizzly Pro третім особам.",
          },
          {
            text: "Модифікувати, здійснювати зворотну розробку (reverse engineering) або намагатися обійти перевірку ліцензії чи ліміт пристроїв.",
          },
          {
            text: "Розробник залишає за собою право в односторонньому порядку відкликати (revoke) ліцензійний ключ без повернення коштів у разі порушення, публічного витоку ключа, зловживання або шахрайського повернення платежу (chargeback).",
          },
        ],
      },
      {
        title: "7. Відмова від гарантій та обмеження відповідальності",
        intro: [
          "У максимальному обсязі, дозволеному законом, Wizzly надається «як є» (as is) без додаткових гарантій понад передбачені законом, а загальна відповідальність розробника обмежується сумою, сплаченою за ліцензію. Ми не несемо відповідальності за непрямі збитки, втрату даних або збої сторонніх сервісів. Ніщо в цих Умовах не обмежує обов'язкові законні права споживача у вашій юрисдикції.",
        ],
      },
      {
        title: "8. Зміни до цих Умов",
        intro: [
          "Ми можемо час від часу оновлювати ці Умови. Актуальна версія завжди опублікована на wizzly.web.id.",
        ],
      },
      {
        title: "9. Підтримка та контакти",
        intro: [
          "У разі проблем з активацією ліцензії або запитань щодо Wizzly Pro звертайтеся через wizzly.web.id (додайте підтвердження оплати або частково прихований ключ ліцензії).",
        ],
      },
    ],
    crossLinkPrompt: "Хочете дізнатися, як Wizzly захищає локальні дані та вашу конфіденційність?",
    crossLinkLabel: "Читати політику конфіденційності",
    contactEmailLabel: "Email підтримки",
    contactTelegramLabel: "Telegram",
  },

  pl: {
    badge: "Regulamin",
    heading: "Regulamin — Wizzly i Wizzly Pro",
    updatedLabel: "Ostatnia aktualizacja",
    updatedDate: "2 stycznia 2027",
    appLabel: "Aplikacja",
    appValue: "Wizzly (Windows Desktop — Wersja .exe i Microsoft Store MSIX)",
    websiteLabel: "Oficjalna strona",
    intro:
      "Pobierając, instalując, używając lub kupując licencję Wizzly albo Wizzly Pro, akceptujesz poniższy Regulamin.",
    sections: [
      {
        title: "1. Wersja darmowa i Wizzly Pro",
        bullets: [
          {
            label: "Wizzly (Darmowa)",
            text: "Wszystkie podstawowe funkcje Wizzly (Dock i Dynamic Island na jednym monitorze, Follow Cursor, Widżety pulpitu, Spotlight, Launchpad, Inteligentne autoukrywanie, Rezerwacja przestrzeni, Teksty piosenek, LAN Drop itd.) pozostają w 100% darmowe.",
          },
          {
            label: "Wizzly Pro",
            text: "Opcjonalny pakiet rozszerzony odblokowujący jednoczesny Dock i Dynamic Island na wielu monitorach, Górny pasek menu w stylu macOS, Menedżer kafelkowania okien, Obszary robocze, Foldery aplikacji, Notch Quick Convert oraz przyszłe aktualizacje Pro.",
          },
        ],
      },
      {
        title: "2. 7-dniowy darmowy okres próbny",
        bullets: [
          {
            text: "Możesz aktywować 7-dniowy okres próbny, aby przetestować wszystkie funkcje Wizzly Pro przed zakupem.",
          },
          {
            text: "Okres próbny przysługuje raz na urządzenie (weryfikowany anonimowym, jednokierunkowym skrótem sprzętowym / Device ID).",
          },
          {
            label: "Bez karty płatniczej i automatycznych opłat",
            text: "Po 7 dniach Wizzly automatycznie wraca do wersji darmowej bez naliczania żadnych opłat.",
          },
        ],
      },
      {
        title: "3. Zakup licencji i limity urządzeń",
        intro: [
          "Wizzly Pro jest dostępny w modelu jednorazowego zakupu dożywotniego (bez subskrypcji miesięcznych ani rocznych) w dwóch oficjalnych kanałach płatności:",
        ],
        ordered: [
          {
            label: "Płatność w Indonezji — Midtrans (wizzly.web.id/pro/)",
            text: "Bezpośredni zakup w IDR na oficjalnej stronie (QRIS, GoPay, Virtual Account):",
            subItems: [
              "Osobisty klucz licencyjny (WIZZ-XXXX-XXXX-XXXX) pojawia się natychmiast na ekranie i jest wysyłany e-mailem po zaksięgowaniu wpłaty.",
            ],
          },
          {
            label: "Płatność międzynarodowa — Ko-fi Shop (PayPal i karty międzynarodowe)",
            text: "Oficjalny zakup w USD na stronie Ko-fi Shop Wizzly:",
            subItems: [
              "Osobisty klucz licencyjny (WIZZ-XXXX-XXXX-XXXX) jest automatycznie wysyłany na adres e-mail zakupu w ciągu ~1 minuty.",
              "Klucz można również w dowolnym momencie odzyskać na wizzly.web.id/pro/ (Find My License), podając e-mail i Ko-fi Transaction ID.",
            ],
          },
        ],
        note: {
          label: "Limit urządzeń (Identyczny dla Midtrans i Ko-fi)",
          text: "Każdy klucz jest ważny jednocześnie na maksymalnie 2 komputerach z Windows, można go w każdej chwili przenieść opcją Deactivate this PC w Ustawienia → Wizzly Pro i działa zarówno w wersji Standalone (.exe), jak i Microsoft Store (MSIX).",
        },
      },
      {
        title: "4. Polityka zwrotów (7-dniowy uczciwy zwrot)",
        bullets: [
          {
            label: "Pełny zwrot w ciągu 7 dni",
            text: "Możesz poprosić o 100% zwrotu w ciągu 7 dni kalendarzowych od opłacenia zamówienia, jeśli:",
            subItems: [
              "Wizzly Pro jest niekompatybilny lub nie działa prawidłowo na Twoim komputerze z Windows (a nasze wsparcie nie może rozwiązać problemu);",
              "Klucz licencyjny nie został nigdy aktywowany na żadnym komputerze; lub",
              "Wystąpiło zweryfikowane podwójne obciążenie (duplicate charge) albo inne prawo do zwrotu wymagane lokalnym prawem.",
            ],
          },
          {
            label: "Poza tymi warunkami",
            text: "Ponieważ Wizzly oferuje 7-dniowy darmowy okres próbny bez karty, zakup jest ostateczny przy zwykłej zmianie zdania po aktywacji i prawidłowym działaniu licencji, po upływie 7 dni lub przy ponownym zakupie po wcześniejszym zwrocie (maks. 1 zwrot na kupującego).",
          },
          {
            label: "Jak zgłosić zwrot i unieważnienie klucza",
            text: "Napisz na support@wizzly.web.id z adresu e-mail użytego przy zakupie, podając Order ID i opis problemu. Zatwierdzone zwroty realizujemy w ciągu 3–5 dni roboczych na pierwotną metodę płatności (lub uzgodnione konto alternatywne, jeśli pierwotna metoda nie obsługuje zwrotów automatycznych), po czym klucz zostaje natychmiast unieważniony. Nieuprawniony chargeback bez wcześniejszego kontaktu ze wsparciem również skutkuje trwałym unieważnieniem licencji.",
          },
        ],
      },
      {
        title: "5. Definicja licencji „Lifetime”",
        bullets: [
          {
            text: "„Lifetime” oznacza ważność licencji przez cały aktywny cykl życia produktu Wizzly bez opłat odnowieniowych, w tym darmowy dostęp do przyszłych aktualizacji funkcji Pro w okresie rozwoju i wsparcia Wizzly na zgodnych wersjach Windows.",
          },
          {
            text: "Nie gwarantujemy wiecznej zgodności w przypadku przyszłych zmian architektury systemu Windows poza kontrolą twórcy, jednak podejmujemy rozsądne działania konserwacyjne.",
          },
        ],
      },
      {
        title: "6. Zakazane działania",
        intro: ["Zabrania się:"],
        bullets: [
          {
            text: "Publicznego udostępniania, odsprzedaży, wynajmu lub redystrybucji klucza Redeem Key Wizzly Pro.",
          },
          {
            text: "Modyfikowania, inżynierii wstecznej, ingerencji lub prób obejścia weryfikacji licencji bądź limitu urządzeń.",
          },
          {
            text: "Zastrzegamy sobie prawo do jednostronnego unieważnienia (revoke) klucza bez zwrotu kosztów w przypadku naruszeń, publicznego wycieku klucza, nadużyć lub nieuczciwych obciążeń zwrotnych (chargeback).",
          },
        ],
      },
      {
        title: "7. Wyłączenie gwarancji i ograniczenie odpowiedzialności",
        intro: [
          "W najszerszym zakresie dozwolonym przez prawo Wizzly jest dostarczany w stanie „tak jak jest” (as is) bez dodatkowych gwarancji ponad wymagane prawem, a całkowita odpowiedzialność twórcy jest ograniczona do kwoty zapłaconej za licencję. Nie ponosimy odpowiedzialności za szkody pośrednie, utratę danych ani zakłócenia usług trzecich. Żadne postanowienie Regulaminu nie ogranicza ustawowych praw konsumenta w Twojej jurysdykcji.",
        ],
      },
      {
        title: "8. Zmiany Regulaminu",
        intro: [
          "Regulamin może być okresowo aktualizowany. Najnowsza wersja jest zawsze dostępna pod adresem wizzly.web.id.",
        ],
      },
      {
        title: "9. Wsparcie i kontakt",
        intro: [
          "W razie problemów z aktywacją licencji lub pytań dotyczących Wizzly Pro skontaktuj się z nami przez wizzly.web.id (dołącz dowód zakupu lub częściowo zamaskowany klucz).",
        ],
      },
    ],
    crossLinkPrompt: "Chcesz wiedzieć, jak Wizzly chroni Twoje dane lokalne i prywatność?",
    crossLinkLabel: "Przeczytaj Politykę Prywatności",
    contactEmailLabel: "E-mail wsparcia",
    contactTelegramLabel: "Telegram",
  },

  vi: {
    badge: "Điều khoản & Điều kiện",
    heading: "Điều khoản & Điều kiện — Wizzly & Wizzly Pro",
    updatedLabel: "Cập nhật lần cuối",
    updatedDate: "2 tháng 1, 2027",
    appLabel: "Ứng dụng",
    appValue: "Wizzly (Windows Desktop — Bản độc lập .exe & Microsoft Store MSIX)",
    websiteLabel: "Trang web chính thức",
    intro:
      "Bằng việc tải xuống, cài đặt, sử dụng hoặc mua bản quyền Wizzly hoặc Wizzly Pro, bạn đồng ý với các Điều khoản & Điều kiện sau đây.",
    sections: [
      {
        title: "1. Phiên bản Miễn phí & Wizzly Pro",
        bullets: [
          {
            label: "Wizzly (Miễn phí)",
            text: "Toàn bộ tính năng cốt lõi của Wizzly (Dock & Dynamic Island một màn hình, Follow Cursor, Widget màn hình, Spotlight, Launchpad, Tự động ẩn thông minh, Dành vùng hiển thị, Lời bài hát, LAN Drop, v.v.) vẫn miễn phí 100%.",
          },
          {
            label: "Wizzly Pro",
            text: "Gói tính năng mở rộng tùy chọn dành cho người dùng chuyên sâu: Dock & Dynamic Island đồng thời trên nhiều màn hình, Thanh menu trên cùng kiểu macOS, Trình chia cửa sổ (Window Tiling Manager), Workspaces, Thư mục ứng dụng, Notch Quick Convert và các bản cập nhật Pro trong tương lai.",
          },
        ],
      },
      {
        title: "2. Dùng thử miễn phí 7 ngày (7-Day Free Trial)",
        bullets: [
          {
            text: "Bạn có thể kích hoạt Dùng thử miễn phí 7 ngày để trải nghiệm đầy đủ mọi tính năng Wizzly Pro trước khi quyết định mua.",
          },
          {
            text: "Thời gian dùng thử giới hạn 1 lần cho mỗi thiết bị (xác thực qua mã băm phần cứng một chiều ẩn danh / Device ID).",
          },
          {
            label: "Không cần thẻ tín dụng & không tự động gia hạn",
            text: "Sau 7 ngày, Wizzly tự động trở về chế độ Miễn phí mà không phát sinh bất kỳ khoản phí nào.",
          },
        ],
      },
      {
        title: "3. Mua bản quyền & Giới hạn thiết bị",
        intro: [
          "Wizzly Pro áp dụng mô hình thanh toán một lần trọn đời (không thu phí định kỳ hằng tháng hay hằng năm) qua hai kênh thanh toán chính thức:",
        ],
        ordered: [
          {
            label: "Thanh toán tại Indonesia — Midtrans (wizzly.web.id/pro/)",
            text: "Thanh toán trực tiếp bằng IDR trên trang web chính thức (QRIS, GoPay, Tài khoản ảo):",
            subItems: [
              "Khóa bản quyền cá nhân (WIZZ-XXXX-XXXX-XXXX) hiển thị ngay trên màn hình và được gửi tự động qua email sau khi xác nhận thanh toán.",
            ],
          },
          {
            label: "Thanh toán quốc tế — Ko-fi Shop (PayPal & Thẻ quốc tế)",
            text: "Thanh toán chính thức bằng USD qua trang Ko-fi Shop của Wizzly:",
            subItems: [
              "Khóa bản quyền cá nhân (WIZZ-XXXX-XXXX-XXXX) được gửi tự động đến email thanh toán của bạn trong ~1 phút.",
              "Bạn cũng có thể tra cứu hoặc khôi phục mã bất cứ lúc nào tại wizzly.web.id/pro/ (Find My License) bằng email và Ko-fi Transaction ID.",
            ],
          },
        ],
        note: {
          label: "Giới hạn thiết bị (Giống nhau cho Midtrans & Ko-fi)",
          text: "Mỗi khóa bản quyền có hiệu lực đồng thời trên tối đa 2 máy tính Windows, có thể chuyển sang máy khác bất cứ lúc nào qua Deactivate this PC trong Settings → Wizzly Pro và dùng được trên cả bản Standalone (.exe) lẫn Microsoft Store (MSIX).",
        },
      },
      {
        title: "4. Chính sách hoàn tiền (Hoàn tiền công bằng trong 7 ngày)",
        bullets: [
          {
            label: "Đủ điều kiện hoàn tiền 100% trong 7 ngày",
            text: "Bạn có thể yêu cầu hoàn tiền 100% trong vòng 7 ngày kể từ khi thanh toán thành công nếu:",
            subItems: [
              "Wizzly Pro không tương thích hoặc không hoạt động bình thường trên máy tính Windows của bạn (và đội ngũ hỗ trợ không thể khắc phục);",
              "License Key chưa từng được kích hoạt trên bất kỳ máy tính nào; hoặc",
              "Xảy ra lỗi thu phí trùng lặp đã xác minh (duplicate charge) hoặc quyền hoàn tiền bắt buộc theo luật địa phương.",
            ],
          },
          {
            label: "Ngoài các trường hợp trên",
            text: "Vì Wizzly có bản Dùng thử miễn phí 7 ngày không cần thẻ, giao dịch là cuối cùng nếu bạn chỉ đổi ý sau khi đã kích hoạt và sử dụng bình thường, quá 7 ngày hoặc mua lại sau khi đã từng được hoàn tiền trước đó (tối đa 1 lần hoàn tiền cho mỗi người mua).",
          },
          {
            label: "Cách yêu cầu & thu hồi bản quyền",
            text: "Gửi email tới support@wizzly.web.id từ email mua hàng kèm Order ID và chi tiết sự cố. Yêu cầu được duyệt sẽ xử lý trong 3–5 ngày làm việc về phương thức thanh toán ban đầu (hoặc tài khoản/ví điện tử thay thế được thỏa thuận nếu phương thức cũ không hỗ trợ hoàn tự động), và License Key sẽ bị thu hồi ngay lập tức. Khiếu nại chargeback trái phép mà không liên hệ hỗ trợ trước cũng dẫn đến thu hồi bản quyền vĩnh viễn.",
          },
        ],
      },
      {
        title: "5. Ý nghĩa bản quyền \"Trọn đời (Lifetime)\"",
        bullets: [
          {
            text: "\"Lifetime\" nghĩa là bản quyền có hiệu lực trong suốt vòng đời hoạt động của sản phẩm Wizzly mà không cần phí gia hạn định kỳ, bao gồm quyền cập nhật miễn phí các tính năng Pro trong thời gian Wizzly còn được phát triển và hỗ trợ trên các phiên bản Windows tương thích.",
          },
          {
            text: "Chúng tôi không đảm bảo khả năng tương thích vĩnh viễn trước những thay đổi kiến trúc hệ điều hành Windows trong tương lai ngoài tầm kiểm soát của nhà phát triển, nhưng sẽ nỗ lực cung cấp các bản cập nhật bảo trì hợp lý.",
          },
        ],
      },
      {
        title: "6. Hành vi bị cấm",
        intro: ["Bạn không được phép:"],
        bullets: [
          {
            text: "Chia sẻ công khai, bán lại, cho thuê hoặc phân phối lại Redeem Key Wizzly Pro của bạn.",
          },
          {
            text: "Chỉnh sửa, dịch ngược mã nguồn (reverse-engineer), can thiệp hoặc tìm cách vượt qua hệ thống xác thực bản quyền hay giới hạn thiết bị.",
          },
          {
            text: "Nhà phát triển có quyền đơn phương thu hồi (revoke) khóa bản quyền mà không hoàn tiền nếu phát hiện vi phạm, rò rỉ khóa công khai, lạm dụng hoặc gian lận hoàn tiền (chargeback).",
          },
        ],
      },
      {
        title: "7. Từ chối bảo hành & Giới hạn trách nhiệm",
        intro: [
          "Trong phạm vi tối đa pháp luật cho phép, Wizzly được cung cấp theo nguyên trạng (\"as is\") không kèm bảo đảm bổ sung ngoài yêu cầu của pháp luật, và tổng trách nhiệm của nhà phát triển tối đa bằng số tiền bạn đã trả cho bản quyền. Chúng tôi không chịu trách nhiệm đối với thiệt hại gián tiếp, mất dữ liệu hoặc sự cố từ bên thứ ba. Không nội dung nào trong Điều khoản này giới hạn quyền bảo vệ người tiêu dùng bắt buộc tại khu vực của bạn.",
        ],
      },
      {
        title: "8. Thay đổi Điều khoản",
        intro: [
          "Các Điều khoản & Điều kiện này có thể được cập nhật theo thời gian. Phiên bản mới nhất luôn được công bố tại wizzly.web.id.",
        ],
      },
      {
        title: "9. Hỗ trợ & Liên hệ",
        intro: [
          "Nếu gặp sự cố kích hoạt bản quyền hoặc có thắc mắc về Wizzly Pro, vui lòng liên hệ qua wizzly.web.id (đính kèm chứng từ thanh toán hoặc khóa bản quyền đã che bớt ký tự).",
        ],
      },
    ],
    crossLinkPrompt: "Bạn muốn biết cách Wizzly xử lý dữ liệu cục bộ và bảo vệ quyền riêng tư?",
    crossLinkLabel: "Đọc Chính sách bảo mật",
    contactEmailLabel: "Email hỗ trợ",
    contactTelegramLabel: "Telegram",
  },
};
