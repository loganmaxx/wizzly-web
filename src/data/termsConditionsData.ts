import type { Lang } from "@/lib/i18n";
import type { LegalDocument } from "@/data/legalTypes";

export const TERMS_CONDITIONS_DOCS: Record<Lang, LegalDocument> = {
  en: {
    badge: "Terms & Conditions",
    heading: "Terms & Conditions — Wizzly & Wizzly Pro",
    updatedLabel: "Last updated",
    updatedDate: "December 18, 2026",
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
        title: "4. Refund Policy (No Refunds Once Issued)",
        bullets: [
          {
            label: "All Wizzly Pro Purchases (Midtrans & Ko-fi)",
            text: "All license key purchases are final once issued:",
            subItems: [
              "Because Wizzly offers a full 7-Day Free Trial (no card required) to verify features, performance, and compatibility on your PC before buying, all Wizzly Pro license key purchases via Midtrans or Ko-fi are final and non-refundable once the license key has been issued/delivered.",
              "The sole exception is a verified duplicate charge caused by a payment processing error, in which case the duplicate transaction will be refunded upon proof of payment.",
              "Filing an unauthorized chargeback or PayPal dispute after a license key has been issued will result in permanent license revocation.",
            ],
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
          "Wizzly is provided \"as is\" without warranty of any kind. The developer shall not be liable for any indirect, incidental, or consequential damages, data loss, or third-party disruptions arising from the use of the software.",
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
    updatedDate: "18 Desember 2026",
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
        title: "4. Kebijakan Pengembalian Dana (No Refund Policy)",
        bullets: [
          {
            label: "Seluruh Pembelian Wizzly Pro (Midtrans & Ko-fi)",
            text: "Seluruh pembelian lisensi bersifat final setelah kode terbit:",
            subItems: [
              "Karena Wizzly menyediakan Trial Gratis 7 Hari tanpa kartu kredit agar pengguna dapat menguji seluruh fitur Pro, performa, dan kompatibilitas perangkat sebelum membeli, maka seluruh pembelian lisensi Wizzly Pro melalui Midtrans maupun Ko-fi bersifat final dan TIDAK dapat dikembalikan (non-refundable) setelah kode lisensi diterbitkan/dikirim.",
              "Pengecualian hanya berlaku apabila terjadi kesalahan tagihan ganda (duplicate charge) yang terverifikasi pada sistem pembayaran (dana transaksi duplikat akan dikembalikan setelah verifikasi bukti transaksi).",
              "Pengajuan chargeback atau sengketa PayPal sepihak setelah kode lisensi terbit akan mengakibatkan pencabutan (revoke) lisensi secara permanen.",
            ],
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
          "Wizzly disediakan \"sebagaimana adanya\" (as is). Pengembang tidak bertanggung jawab atas kerugian tidak langsung, kehilangan data, atau gangguan pihak ketiga yang timbul dari penggunaan aplikasi.",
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
    updatedDate: "18 Disember 2026",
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
        title: "4. Dasar Bayaran Balik (Tiada Bayaran Balik Selepas Dikeluarkan)",
        bullets: [
          {
            label: "Semua Pembelian Wizzly Pro (Midtrans & Ko-fi)",
            text: "Semua pembelian kunci lesen adalah muktamad setelah dikeluarkan:",
            subItems: [
              "Memandangkan Wizzly menyediakan Percubaan Percuma 7 Hari tanpa kad kredit untuk menguji ciri, prestasi, dan keserasian PC anda sebelum membeli, semua pembelian kunci lesen melalui Midtrans atau Ko-fi adalah muktamad dan TIDAK boleh dikembalikan (non-refundable) setelah kunci lesen dikeluarkan/dihantar.",
              "Satu-satunya pengecualian ialah caj berganda (duplicate charge) yang disahkan akibat ralat sistem pembayaran, di mana transaksi pendua akan dikembalikan selepas pengesahan bukti bayaran.",
              "Pertikaian caj balik (chargeback) atau PayPal tanpa kebenaran selepas kunci dikeluarkan akan menyebabkan pembatalan lesen secara kekal.",
            ],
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
          "Wizzly disediakan \"sebagaimana adanya\" (as is) tanpa sebarang jaminan. Pembangun tidak bertanggungjawab atas sebarang kerugian tidak langsung, kehilangan data, atau gangguan pihak ketiga akibat penggunaan perisian ini.",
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
    updatedDate: "18 Aralık 2026",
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
        title: "4. İade Politikası (Düzenlenen Anahtarlarda İade Yoktur)",
        bullets: [
          {
            label: "Tüm Wizzly Pro Satın Alımları (Midtrans ve Ko-fi)",
            text: "Lisans anahtarı düzenlendikten sonra tüm satın alımlar kesindir:",
            subItems: [
              "Wizzly, satın almadan önce özellikleri, performansı ve uyumluluğu test edebilmeniz için kart gerektirmeyen 7 Günlük Ücretsiz Deneme sunduğundan, lisans anahtarı düzenlendikten/teslim edildikten sonra Midtrans veya Ko-fi üzerinden yapılan tüm satın alımlar kesindir ve iade edilemez (non-refundable).",
              "Tek istisna, ödeme işleme hatasından kaynaklanan doğrulanmış çift çekim (duplicate charge) durumudur; ödeme kanıtının doğrulanması üzerine mükerrer işlem iade edilir.",
              "Anahtar teslim edildikten sonra yetkisiz ters ibraz (chargeback) veya PayPal itirazı açılması lisansın kalıcı olarak iptal edilmesine yol açar.",
            ],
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
          "Wizzly, herhangi bir garanti olmaksızın \"olduğu gibi\" (as is) sunulur. Geliştirici, yazılımın kullanımından doğabilecek dolaylı zararlardan, veri kaybından veya üçüncü taraf kesintilerinden sorumlu değildir.",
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
    updatedDate: "2026年12月18日",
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
        title: "4. 退款政策（密钥签发后不予退款）",
        bullets: [
          {
            label: "所有 Wizzly Pro 购买（Midtrans 与 Ko-fi）",
            text: "许可密钥一经签发即不可退款：",
            subItems: [
              "由于 Wizzly 提供无需信用卡的完整 7 天免费试用，便于您在购买前充分验证所有 Pro 功能、性能与兼容性，因此许可密钥一经签发或送达，通过 Midtrans 或 Ko-fi 完成的所有购买均为最终交易且不予退款（non-refundable）。",
              "唯一例外是因支付系统故障导致并经核实的重复扣款（duplicate charge）；在核验付款凭证后，我们将退还重复扣除的金额。",
              "密钥签发后若恶意发起拒付（chargeback）或 PayPal 争议，将导致该许可被永久撤销。",
            ],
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
          "Wizzly 按“现状”（as is）提供，不附带任何明示或暗示的担保。开发者不对因使用本软件引发的任何间接损失、数据丢失或第三方故障承担责任。",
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
    updatedDate: "2026年12月18日",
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
        title: "4. 退款政策（金鑰核發後恕不退款）",
        bullets: [
          {
            label: "所有 Wizzly Pro 購買（Midtrans 與 Ko-fi）",
            text: "授權金鑰一經核發即屬最終交易：",
            subItems: [
              "由於 Wizzly 提供免信用卡的完整 7 天免費試用，讓您在購買前充分驗證 Pro 功能、效能與相容性，因此授權金鑰一經核發或寄送，透過 Midtrans 或 Ko-fi 完成的所有購買均為最終交易且恕不退款（non-refundable）。",
              "唯一例外為因付款系統異常造成並經核實的重複扣款（duplicate charge）；驗證付款憑證後，將退還重複扣除之款項。",
              "金鑰核發後若惡意提出拒付（chargeback）或 PayPal 爭議，將導致授權永久撤銷。",
            ],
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
          "Wizzly 係依「現況」（as is）提供，不附帶任何形式之保固。開發者對於使用本軟體所致之任何間接損害、資料遺失或第三方中斷概不負責。",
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
    updatedDate: "18 de diciembre de 2026",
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
        title: "4. Política de Reembolsos (Sin Reembolsos Tras la Emisión)",
        bullets: [
          {
            label: "Todas las Compras de Wizzly Pro (Midtrans y Ko-fi)",
            text: "Todas las compras de claves son definitivas una vez emitidas:",
            subItems: [
              "Dado que Wizzly ofrece una Prueba Gratuita completa de 7 Días sin tarjeta para comprobar funciones, rendimiento y compatibilidad antes de comprar, todas las compras realizadas vía Midtrans o Ko-fi son definitivas y no reembolsables una vez emitida o entregada la clave.",
              "La única excepción es un cobro duplicado (duplicate charge) verificado por error del procesador de pagos, en cuyo caso se reembolsará el importe duplicado tras verificar el comprobante.",
              "Abrir un contracargo (chargeback) o disputa en PayPal sin autorización tras recibir la clave conllevará la revocación permanente de la licencia.",
            ],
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
          "Wizzly se proporciona \"tal cual\" (as is) sin garantía de ningún tipo. El desarrollador no será responsable de daños indirectos, incidentales, pérdida de datos o interrupciones de terceros derivados del uso del software.",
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
    updatedDate: "18 de dezembro de 2026",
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
        title: "4. Política de Reembolso (Sem Reembolso Após Emissão)",
        bullets: [
          {
            label: "Todas as Compras do Wizzly Pro (Midtrans e Ko-fi)",
            text: "Todas as compras de chaves são finais após a emissão:",
            subItems: [
              "Como o Wizzly oferece um Teste Gratuito completo de 7 Dias sem cartão para verificar recursos, desempenho e compatibilidade antes da compra, todas as compras via Midtrans ou Ko-fi são definitivas e NÃO reembolsáveis após a emissão/entrega da chave.",
              "A única exceção é uma cobrança duplicada (duplicate charge) comprovada causada por erro no processamento do pagamento, caso em que o valor duplicado será estornado após verificação do comprovante.",
              "Abrir chargeback ou disputa indevida no PayPal após a emissão da chave resultará na revogação permanente da licença.",
            ],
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
          "O Wizzly é fornecido \"como está\" (as is), sem garantias de qualquer tipo. O desenvolvedor não se responsabiliza por danos indiretos, incidentais, perda de dados ou interrupções de terceiros decorrentes do uso do software.",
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
    updatedDate: "18 грудня 2026 р.",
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
        title: "4. Політика повернення коштів (Без повернення після видачі)",
        bullets: [
          {
            label: "Усі покупки Wizzly Pro (Midtrans і Ko-fi)",
            text: "Усі покупки ключів є остаточними після видачі:",
            subItems: [
              "Оскільки Wizzly надає повноцінну 7-денну безкоштовну пробну версію без картки для перевірки функцій, продуктивності та сумісності до покупки, усі покупки через Midtrans або Ko-fi є остаточними та НЕ підлягають поверненню після видачі/доставки ключа.",
              "Єдиним винятком є підтверджене подвійне списання (duplicate charge) через збій платіжної системи — дубльована сума повертається після перевірки квитанції.",
              "Несанкціонований chargeback або спір у PayPal після видачі ключа призведе до безстрокового відкликання ліцензії.",
            ],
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
          "Wizzly надається «як є» (as is) без будь-яких гарантій. Розробник не несе відповідальності за непрямі збитки, втрату даних або збої сторонніх сервісів, що виникли внаслідок використання програмного забезпечення.",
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
    updatedDate: "18 grudnia 2026",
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
        title: "4. Polityka zwrotów (Brak zwrotów po wydaniu klucza)",
        bullets: [
          {
            label: "Wszystkie zakupy Wizzly Pro (Midtrans i Ko-fi)",
            text: "Wszystkie zakupy kluczy są ostateczne po ich wydaniu:",
            subItems: [
              "Ponieważ Wizzly oferuje pełny 7-dniowy darmowy okres próbny bez karty pozwalający sprawdzić funkcje, wydajność i zgodność przed zakupem, wszystkie zakupy przez Midtrans lub Ko-fi są ostateczne i NIE podlegają zwrotowi po wydaniu/dostarczeniu klucza.",
              "Jedynym wyjątkiem jest zweryfikowane podwójne obciążenie (duplicate charge) wynikające z błędu operatora płatności — zduplikowana kwota zostanie zwrócona po weryfikacji dowodu wpłaty.",
              "Nieuprawniony chargeback lub spór PayPal po wydaniu klucza skutkuje trwałym unieważnieniem licencji.",
            ],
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
          "Wizzly jest dostarczany w stanie „tak jak jest” (as is) bez jakiejkolwiek gwarancji. Twórca nie ponosi odpowiedzialności za szkody pośrednie, utratę danych ani zakłócenia usług trzecich wynikające z korzystania z oprogramowania.",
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
    updatedDate: "18 tháng 12, 2026",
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
        title: "4. Chính sách hoàn tiền (Không hoàn tiền sau khi cấp mã)",
        bullets: [
          {
            label: "Tất cả giao dịch Wizzly Pro (Midtrans & Ko-fi)",
            text: "Mọi giao dịch mua khóa bản quyền đều là giao dịch cuối cùng sau khi cấp mã:",
            subItems: [
              "Vì Wizzly cung cấp bản Dùng thử miễn phí đầy đủ 7 ngày không cần thẻ để bạn kiểm tra tính năng, hiệu năng và khả năng tương thích trước khi mua, toàn bộ giao dịch qua Midtrans hoặc Ko-fi đều là cuối cùng và KHÔNG được hoàn tiền (non-refundable) sau khi khóa bản quyền đã được cấp/gửi.",
              "Trường hợp ngoại lệ duy nhất là lỗi thu phí trùng lặp (duplicate charge) đã được xác minh từ hệ thống thanh toán; giao dịch bị trùng sẽ được hoàn lại sau khi xác minh chứng từ thanh toán.",
              "Việc mở khiếu nại hoàn tiền (chargeback / tranh chấp PayPal) trái phép sau khi khóa đã được cấp sẽ dẫn đến việc thu hồi bản quyền vĩnh viễn.",
            ],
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
          "Wizzly được cung cấp theo nguyên trạng (\"as is\") mà không kèm bất kỳ bảo đảm nào. Nhà phát triển không chịu trách nhiệm đối với mọi thiệt hại gián tiếp, mất dữ liệu hoặc sự cố từ bên thứ ba phát sinh trong quá trình sử dụng ứng dụng.",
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
