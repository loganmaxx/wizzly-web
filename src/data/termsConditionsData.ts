import type { Lang } from "@/lib/i18n";
import type { LegalDocument } from "@/data/legalTypes";

export const TERMS_CONDITIONS_DOCS: Record<Lang, LegalDocument> = {
  en: {
    badge: "Terms & Conditions",
    heading: "Terms & Conditions — Wizzly & Wizzly Pro",
    updatedLabel: "Last updated",
    updatedDate: "December 17, 2026",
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
          "Wizzly Pro is offered as a one-time lifetime purchase (no monthly or annual recurring subscription) via two official channels:",
        ],
        ordered: [
          {
            label: "Web Purchase (wizzly.web.id/pro/)",
            text: "Direct checkout on the official website:",
            subItems: [
              "Issues a personal License / Redeem Key (WIZZ-XXXX-XXXX-XXXX).",
              "Valid for up to 2 Windows PCs simultaneously.",
              "You can release a device slot anytime via Deactivate this PC in Settings → Wizzly Pro to transfer your license to another PC.",
              "Redeemable in both the Standalone (.exe) and Microsoft Store (MSIX) builds via Redeem Key.",
            ],
          },
          {
            label: "Microsoft Store Purchase (Durable Add-on)",
            text: "In-app purchase directly through Microsoft Store:",
            subItems: [
              "Handled directly by Microsoft Store and permanently tied to the buyer's Microsoft account under official Microsoft Store device terms.",
              "Automatically activated and restored whenever you sign in with the same Microsoft account in the Microsoft Store version of Wizzly.",
            ],
          },
        ],
        note: {
          label: "Note",
          text: "Microsoft Store add-on purchases do not generate a separate web Redeem Key for the Standalone (.exe) installer, and vice versa.",
        },
      },
      {
        title: "4. Refund Policy (No Refunds on Web License Keys)",
        bullets: [
          {
            label: "Web Purchases (wizzly.web.id)",
            text: "All Web license key purchases are final once issued:",
            subItems: [
              "Because Wizzly offers a full 7-Day Free Trial to verify features, performance, and compatibility on your PC before buying, all Web license key purchases are final and non-refundable once the license key has been issued/delivered.",
              "The sole exception is a verified duplicate charge caused by a payment processing error, in which case the duplicate transaction will be refunded upon proof of payment.",
            ],
          },
          {
            label: "Microsoft Store Purchases",
            text: "Any refund requests for purchases made through Microsoft Store are governed exclusively by the official Microsoft Store refund policy and must be submitted through your Microsoft account order history.",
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
    updatedDate: "17 Desember 2026",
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
          "Wizzly Pro menggunakan model sekali bayar (one-time payment / lifetime) tanpa langganan bulanan atau tahunan. Tersedia dua jalur pembelian resmi:",
        ],
        ordered: [
          {
            label: "Pembelian melalui Web (wizzly.web.id/pro/)",
            text: "Pembelian langsung di situs resmi:",
            subItems: [
              "Pembeli menerima Redeem Key / License Key berformat WIZZ-XXXX-XXXX-XXXX.",
              "1 (satu) kunci lisensi berlaku untuk maksimal 2 (dua) perangkat PC Windows secara bersamaan.",
              "Anda dapat melepas slot perangkat kapan saja melalui tombol Nonaktifkan PC Ini (Deactivate this PC) di Settings → Wizzly Pro untuk memindahkan lisensi ke PC lain.",
              "Kunci lisensi dapat digunakan baik pada versi Standalone (.exe) maupun versi Microsoft Store (MSIX) melalui kolom Redeem Key.",
            ],
          },
          {
            label: "Pembelian melalui Microsoft Store (Durable Add-on)",
            text: "Pembelian langsung di dalam aplikasi versi Microsoft Store:",
            subItems: [
              "Pembayaran dan kepemilikan lisensi dikelola langsung oleh Microsoft Store dan terikat pada akun Microsoft pembeli (mengikuti ketentuan instalasi perangkat resmi Microsoft Store).",
              "Lisensi otomatis aktif dan dipulihkan saat Anda masuk dengan akun Microsoft yang sama pada aplikasi Wizzly versi Microsoft Store.",
            ],
          },
        ],
        note: {
          label: "Catatan",
          text: "Pembelian via Microsoft Store tidak menghasilkan Redeem Key terpisah untuk versi Standalone (.exe), dan sebaliknya.",
        },
      },
      {
        title: "4. Kebijakan Pengembalian Dana (No Refund Policy)",
        bullets: [
          {
            label: "Pembelian melalui Web (wizzly.web.id)",
            text: "Seluruh pembelian lisensi Web bersifat final:",
            subItems: [
              "Karena Wizzly menyediakan Trial Gratis 7 Hari agar pengguna dapat menguji seluruh fitur Pro, performa, dan kompatibilitas perangkat sebelum membeli, maka seluruh pembelian lisensi Wizzly Pro melalui Web bersifat final dan TIDAK dapat dikembalikan (non-refundable) setelah kode lisensi diterbitkan/dikirim.",
              "Pengecualian hanya berlaku apabila terjadi kesalahan tagihan ganda (duplicate charge) yang terverifikasi pada sistem pembayaran (dana transaksi duplikat akan dikembalikan setelah verifikasi bukti transaksi).",
            ],
          },
          {
            label: "Pembelian melalui Microsoft Store",
            text: "Segala permintaan pengembalian dana untuk pembelian yang dilakukan langsung melalui Microsoft Store sepenuhnya tunduk pada kebijakan pengembalian dana resmi Microsoft Store dan diajukan melalui halaman riwayat pesanan akun Microsoft Anda.",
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
    updatedDate: "17 Disember 2026",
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
          "Wizzly Pro ditawarkan sebagai pembelian sekali bayar seumur hidup (tiada langganan bulanan atau tahunan) melalui dua saluran rasmi:",
        ],
        ordered: [
          {
            label: "Pembelian melalui Web (wizzly.web.id/pro/)",
            text: "Pembelian terus di laman web rasmi:",
            subItems: [
              "Menerima Redeem Key / Kunci Lesen peribadi (WIZZ-XXXX-XXXX-XXXX).",
              "Sah sehingga maksimum 2 buah PC Windows secara serentak.",
              "Anda boleh melepaskan slot peranti pada bila-bila masa melalui Deactivate this PC di Settings → Wizzly Pro untuk memindahkan lesen ke PC lain.",
              "Boleh ditebus pada versi Standalone (.exe) dan juga Microsoft Store (MSIX) melalui ruangan Redeem Key.",
            ],
          },
          {
            label: "Pembelian melalui Microsoft Store (Durable Add-on)",
            text: "Pembelian terus melalui Microsoft Store:",
            subItems: [
              "Diuruskan secara langsung oleh Microsoft Store dan terikat secara kekal pada akaun Microsoft pembeli mengikut syarat peranti Microsoft Store.",
              "Aktif dan dipulihkan secara automatik apabila anda log masuk dengan akaun Microsoft yang sama dalam Wizzly versi Microsoft Store.",
            ],
          },
        ],
        note: {
          label: "Nota",
          text: "Pembelian melalui Microsoft Store tidak menjana Redeem Key web yang berasingan untuk pemasang Standalone (.exe), dan begitu juga sebaliknya.",
        },
      },
      {
        title: "4. Dasar Bayaran Balik (Tiada Bayaran Balik untuk Kunci Lesen Web)",
        bullets: [
          {
            label: "Pembelian Web (wizzly.web.id)",
            text: "Semua pembelian kunci lesen Web adalah muktamad:",
            subItems: [
              "Memandangkan Wizzly menyediakan Percubaan Percuma 7 Hari untuk menguji ciri, prestasi, dan keserasian PC anda sebelum membeli, semua pembelian kunci lesen Web adalah muktamad dan TIDAK boleh dikembalikan (non-refundable) setelah kunci lesen dikeluarkan/dihantar.",
              "Satu-satunya pengecualian ialah caj berganda (duplicate charge) yang disahkan akibat ralat sistem pembayaran, di mana transaksi pendua akan dikembalikan selepas pengesahan bukti bayaran.",
            ],
          },
          {
            label: "Pembelian Microsoft Store",
            text: "Sebarang permintaan bayaran balik bagi pembelian melalui Microsoft Store tertakluk sepenuhnya kepada dasar bayaran balik rasmi Microsoft Store dan mesti dikemukakan melalui sejarah pesanan akaun Microsoft anda.",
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
    updatedDate: "17 Aralık 2026",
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
          "Wizzly Pro, aylık veya yıllık abonelik olmadan tek seferlik ömür boyu satın alma olarak iki resmi kanaldan sunulur:",
        ],
        ordered: [
          {
            label: "Web Satın Alımı (wizzly.web.id/pro/)",
            text: "Resmi web sitesi üzerinden doğrudan satın alma:",
            subItems: [
              "Kişisel bir Lisans / Redeem Key (WIZZ-XXXX-XXXX-XXXX) verilir.",
              "Aynı anda en fazla 2 Windows PC'de geçerlidir.",
              "Lisansınızı başka bir bilgisayara taşımak için Ayarlar → Wizzly Pro içindeki Bu PC'yi Devre Dışı Bırak (Deactivate this PC) seçeneğiyle cihaz yuvasını istediğiniz zaman boşaltabilirsiniz.",
              "Redeem Key alanı aracılığıyla hem Bağımsız (.exe) hem de Microsoft Store (MSIX) sürümlerinde kullanılabilir.",
            ],
          },
          {
            label: "Microsoft Store Satın Alımı (Kalıcı Eklenti / Durable Add-on)",
            text: "Microsoft Store üzerinden uygulama içi satın alma:",
            subItems: [
              "Doğrudan Microsoft Store tarafından yönetilir ve Microsoft Store cihaz koşulları uyarınca alıcının Microsoft hesabına kalıcı olarak bağlanır.",
              "Microsoft Store sürümünde aynı Microsoft hesabıyla oturum açtığınızda otomatik olarak etkinleşir ve geri yüklenir.",
            ],
          },
        ],
        note: {
          label: "Not",
          text: "Microsoft Store eklenti satın alımları, Bağımsız (.exe) sürüm için ayrı bir web Redeem Key üretmez; bunun tersi de geçerlidir.",
        },
      },
      {
        title: "4. İade Politikası (Web Lisans Anahtarlarında İade Yoktur)",
        bullets: [
          {
            label: "Web Satın Alımları (wizzly.web.id)",
            text: "Web lisans anahtarı satın alımları kesindir:",
            subItems: [
              "Wizzly, satın almadan önce özellikleri, performansı ve uyumluluğu test edebilmeniz için tam kapsamlı 7 Günlük Ücretsiz Deneme sunduğundan, lisans anahtarı düzenlendikten/teslim edildikten sonra tüm Web lisans anahtarı satın alımları kesindir ve iade edilemez (non-refundable).",
              "Tek istisna, ödeme işleme hatasından kaynaklanan doğrulanmış çift çekim (duplicate charge) durumudur; ödeme kanıtının doğrulanması üzerine mükerrer işlem iade edilir.",
            ],
          },
          {
            label: "Microsoft Store Satın Alımları",
            text: "Microsoft Store üzerinden yapılan satın alımlar için tüm iade talepleri yalnızca resmi Microsoft Store iade politikasına tabidir ve Microsoft hesabı sipariş geçmişinizden iletilmelidir.",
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
    updatedDate: "2026年12月17日",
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
        intro: ["Wizzly Pro 采用一次性买断（终身许可）模式，无按月或按年订阅，提供两个官方购买渠道："],
        ordered: [
          {
            label: "网站购买（wizzly.web.id/pro/）",
            text: "通过官网直接购买：",
            subItems: [
              "发放个人许可 / 兑换密钥（格式为 WIZZ-XXXX-XXXX-XXXX）。",
              "最多可同时在 2 台 Windows PC 上有效使用。",
              "您随时可在「设置 → Wizzly Pro」中点击「停用此电脑（Deactivate this PC）」释放设备名额，并将许可迁移到另一台电脑。",
              "可通过兑换密钥同时用于独立安装包（.exe）与 Microsoft Store（MSIX）版本。",
            ],
          },
          {
            label: "Microsoft Store 购买（持久附加组件 / Durable Add-on）",
            text: "在 Microsoft Store 版本中直接购买：",
            subItems: [
              "由 Microsoft Store 直接管理，并依照 Microsoft Store 官方设备条款永久绑定至购买者的 Microsoft 账号。",
              "在 Microsoft Store 版 Wizzly 中使用同一 Microsoft 账号登录时将自动激活并恢复。",
            ],
          },
        ],
        note: {
          label: "注意",
          text: "通过 Microsoft Store 购买的附加组件不会生成用于独立版（.exe）的网页兑换密钥，反之亦然。",
        },
      },
      {
        title: "4. 退款政策（网站许可密钥不予退款）",
        bullets: [
          {
            label: "网站购买（wizzly.web.id）",
            text: "网站发放的许可密钥一经交付即不可退款：",
            subItems: [
              "由于 Wizzly 提供完整的 7 天免费试用，便于您在购买前充分验证所有 Pro 功能、性能与设备兼容性，因此许可密钥一经签发或送达，所有通过网站购买的 Wizzly Pro 许可均为最终交易且不予退款（non-refundable）。",
              "唯一例外是因支付系统故障导致并经核实的重复扣款（duplicate charge）；在核验付款凭证后，我们将退还重复扣除的金额。",
            ],
          },
          {
            label: "Microsoft Store 购买",
            text: "直接通过 Microsoft Store 完成的购买，其所有退款申请均完全受 Microsoft Store 官方退款政策约束，并需通过您的 Microsoft 账号订单历史页面提交。",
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
    updatedDate: "2026年12月17日",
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
        intro: ["Wizzly Pro 採一次性買斷（終身授權）制，無月費或年費訂閱，提供兩種官方購買管道："],
        ordered: [
          {
            label: "網站購買（wizzly.web.id/pro/）",
            text: "透過官方網站直接購買：",
            subItems: [
              "核發個人授權／兌換金鑰（格式為 WIZZ-XXXX-XXXX-XXXX）。",
              "最多可同時在 2 台 Windows 電腦上有效使用。",
              "您隨時可於「設定 → Wizzly Pro」點擊「停用此電腦（Deactivate this PC）」釋放裝置名額，將授權轉移至另一台電腦。",
              "可透過兌換金鑰同時用於獨立安裝版（.exe）與 Microsoft Store（MSIX）版本。",
            ],
          },
          {
            label: "Microsoft Store 購買（永久附加元件 / Durable Add-on）",
            text: "透過 Microsoft Store 直接於應用程式內購買：",
            subItems: [
              "由 Microsoft Store 直接管理，並依 Microsoft Store 官方裝置條款永久綁定至購買者的 Microsoft 帳號。",
              "在 Microsoft Store 版 Wizzly 登入相同 Microsoft 帳號時即自動啟用並還原。",
            ],
          },
        ],
        note: {
          label: "注意",
          text: "透過 Microsoft Store 購買的附加元件不會產生獨立版（.exe）專用的網站兌換金鑰，反之亦然。",
        },
      },
      {
        title: "4. 退款政策（網站授權金鑰恕不退款）",
        bullets: [
          {
            label: "網站購買（wizzly.web.id）",
            text: "網站購買之授權金鑰一經核發即屬最終交易：",
            subItems: [
              "由於 Wizzly 提供完整的 7 天免費試用，讓您在購買前充分驗證 Pro 功能、效能與裝置相容性，因此授權金鑰一經核發或寄送，所有透過網站購買的 Wizzly Pro 授權均為最終交易且恕不退款（non-refundable）。",
              "唯一例外為因付款系統異常造成並經核實的重複扣款（duplicate charge）；驗證付款憑證後，將退還重複扣除之款項。",
            ],
          },
          {
            label: "Microsoft Store 購買",
            text: "透過 Microsoft Store 完成的購買，其退款申請完全受 Microsoft Store 官方退款政策規範，並須透過您的 Microsoft 帳號訂單紀錄提出。",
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
    updatedDate: "17 de diciembre de 2026",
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
          "Wizzly Pro se ofrece mediante pago único de por vida (sin suscripciones mensuales ni anuales) a través de dos canales oficiales:",
        ],
        ordered: [
          {
            label: "Compra Web (wizzly.web.id/pro/)",
            text: "Compra directa en el sitio oficial:",
            subItems: [
              "Emite una clave personal (License / Redeem Key) con formato WIZZ-XXXX-XXXX-XXXX.",
              "Válida hasta en 2 PC Windows de forma simultánea.",
              "Puedes liberar un equipo en cualquier momento desde Desactivar este PC (Deactivate this PC) en Configuración → Wizzly Pro para transferir la licencia a otro PC.",
              "Canjeable tanto en la versión Standalone (.exe) como en la versión de Microsoft Store (MSIX) mediante el campo Redeem Key.",
            ],
          },
          {
            label: "Compra en Microsoft Store (Complemento Duradero)",
            text: "Compra directa dentro de Microsoft Store:",
            subItems: [
              "Gestionada directamente por Microsoft Store y vinculada permanentemente a la cuenta Microsoft del comprador según las condiciones de dispositivos de Microsoft Store.",
              "Se activa y restaura automáticamente al iniciar sesión con la misma cuenta de Microsoft en la versión Microsoft Store de Wizzly.",
            ],
          },
        ],
        note: {
          label: "Nota",
          text: "Las compras en Microsoft Store no generan una Redeem Key web independiente para el instalador Standalone (.exe), y viceversa.",
        },
      },
      {
        title: "4. Política de Reembolsos (Sin Reembolsos en Claves Web)",
        bullets: [
          {
            label: "Compras Web (wizzly.web.id)",
            text: "Todas las compras de claves web son definitivas:",
            subItems: [
              "Dado que Wizzly ofrece una Prueba Gratuita completa de 7 Días para comprobar funciones, rendimiento y compatibilidad en tu PC antes de comprar, todas las compras de claves de licencia Web son definitivas y no reembolsables una vez emitida o entregada la clave.",
              "La única excepción es un cobro duplicado (duplicate charge) verificado por error del procesador de pagos, en cuyo caso se reembolsará el importe duplicado tras verificar el comprobante.",
            ],
          },
          {
            label: "Compras en Microsoft Store",
            text: "Cualquier solicitud de reembolso para compras realizadas a través de Microsoft Store se rige exclusivamente por la política oficial de reembolsos de Microsoft Store y debe tramitarse desde el historial de pedidos de tu cuenta de Microsoft.",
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
    updatedDate: "17 de dezembro de 2026",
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
          "O Wizzly Pro é oferecido por pagamento único vitalício (sem assinatura mensal ou anual) por meio de dois canais oficiais:",
        ],
        ordered: [
          {
            label: "Compra pela Web (wizzly.web.id/pro/)",
            text: "Checkout direto no site oficial:",
            subItems: [
              "Emite uma chave pessoal (License / Redeem Key) no formato WIZZ-XXXX-XXXX-XXXX.",
              "Válida para até 2 PCs Windows simultaneamente.",
              "Você pode liberar um dispositivo a qualquer momento em Desativar este PC (Deactivate this PC) em Configurações → Wizzly Pro para transferir sua licença para outro PC.",
              "Resgatável tanto na versão Standalone (.exe) quanto na versão da Microsoft Store (MSIX) pelo campo Redeem Key.",
            ],
          },
          {
            label: "Compra na Microsoft Store (Complemento Durável)",
            text: "Compra direta via Microsoft Store:",
            subItems: [
              "Gerenciada diretamente pela Microsoft Store e vinculada permanentemente à conta Microsoft do comprador segundo as regras de dispositivos da Microsoft Store.",
              "Ativada e restaurada automaticamente ao entrar com a mesma conta Microsoft na versão Microsoft Store do Wizzly.",
            ],
          },
        ],
        note: {
          label: "Observação",
          text: "Compras feitas na Microsoft Store não geram uma Redeem Key web separada para o instalador Standalone (.exe), e vice-versa.",
        },
      },
      {
        title: "4. Política de Reembolso (Sem Reembolso para Chaves Web)",
        bullets: [
          {
            label: "Compras pela Web (wizzly.web.id)",
            text: "Todas as compras de chaves web são finais:",
            subItems: [
              "Como o Wizzly oferece um Teste Gratuito completo de 7 Dias para verificar recursos, desempenho e compatibilidade no seu PC antes da compra, todas as compras de chaves de licença pela Web são definitivas e NÃO reembolsáveis (non-refundable) após a emissão/entrega da chave.",
              "A única exceção é uma cobrança duplicada (duplicate charge) comprovada causada por erro no processamento do pagamento, caso em que o valor duplicado será estornado após verificação do comprovante.",
            ],
          },
          {
            label: "Compras na Microsoft Store",
            text: "Qualquer pedido de reembolso para compras realizadas na Microsoft Store segue exclusivamente a política oficial de reembolso da Microsoft Store e deve ser solicitado no histórico de pedidos da sua conta Microsoft.",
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
    updatedDate: "17 грудня 2026 р.",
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
          "Wizzly Pro пропонується за моделлю разової довічної оплати (без щомісячних чи щорічних підписок) через два офіційні канали:",
        ],
        ordered: [
          {
            label: "Покупка через вебсайт (wizzly.web.id/pro/)",
            text: "Пряме оформлення на офіційному сайті:",
            subItems: [
              "Видається персональний ключ ліцензії (Redeem Key) формату WIZZ-XXXX-XXXX-XXXX.",
              "Діє одночасно на до 2 ПК під керуванням Windows.",
              "Ви можете будь-коли звільнити слот пристрою через Deactivate this PC у Settings → Wizzly Pro, щоб перенести ліцензію на інший ПК.",
              "Можна активувати як у версії Standalone (.exe), так і у версії Microsoft Store (MSIX) через поле Redeem Key.",
            ],
          },
          {
            label: "Покупка в Microsoft Store (Durable Add-on)",
            text: "Покупка безпосередньо в Microsoft Store:",
            subItems: [
              "Керується безпосередньо Microsoft Store і назавжди прив'язується до акаунту Microsoft покупця відповідно до правил Microsoft Store.",
              "Автоматично активується й відновлюється під час входу в той самий акаунт Microsoft у версії Wizzly з Microsoft Store.",
            ],
          },
        ],
        note: {
          label: "Примітка",
          text: "Покупки через Microsoft Store не генерують окремий вебключ Redeem Key для версії Standalone (.exe), і навпаки.",
        },
      },
      {
        title: "4. Політика повернення коштів (Без повернення за вебключі)",
        bullets: [
          {
            label: "Покупки через вебсайт (wizzly.web.id)",
            text: "Усі покупки вебключів є остаточними:",
            subItems: [
              "Оскільки Wizzly надає повноцінну 7-денну безкоштовну пробну версію для перевірки функцій, продуктивності та сумісності на вашому ПК до покупки, усі покупки вебключів ліцензії є остаточними та НЕ підлягають поверненню (non-refundable) після видачі/доставки ключа.",
              "Єдиним винятком є підтверджене подвійне списання (duplicate charge) через збій платіжної системи — дубльована сума повертається після перевірки квитанції.",
            ],
          },
          {
            label: "Покупки в Microsoft Store",
            text: "Усі запити на повернення коштів за покупки через Microsoft Store регулюються виключно офіційною політикою повернення Microsoft Store і подаються через історію замовлень вашого акаунту Microsoft.",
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
    updatedDate: "17 grudnia 2026",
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
          "Wizzly Pro jest dostępny w modelu jednorazowego zakupu dożywotniego (bez subskrypcji miesięcznych ani rocznych) w dwóch oficjalnych kanałach:",
        ],
        ordered: [
          {
            label: "Zakup przez stronę (wizzly.web.id/pro/)",
            text: "Bezpośredni zakup na oficjalnej stronie:",
            subItems: [
              "Wydawany jest osobisty klucz licencyjny (Redeem Key) w formacie WIZZ-XXXX-XXXX-XXXX.",
              "Ważny jednocześnie na maksymalnie 2 komputerach z systemem Windows.",
              "Możesz w dowolnym momencie zwolnić stanowisko opcją Dezaktywuj ten PC (Deactivate this PC) w Ustawienia → Wizzly Pro, aby przenieść licencję na inny komputer.",
              "Do zrealizowania zarówno w wersji Standalone (.exe), jak i Microsoft Store (MSIX) w polu Redeem Key.",
            ],
          },
          {
            label: "Zakup w Microsoft Store (Durable Add-on)",
            text: "Zakup bezpośrednio w Microsoft Store:",
            subItems: [
              "Obsługiwany bezpośrednio przez Microsoft Store i na stałe przypisany do konta Microsoft kupującego zgodnie z zasadami urządzeń Microsoft Store.",
              "Automatycznie aktywowany i przywracany po zalogowaniu się na to samo konto Microsoft w wersji Wizzly z Microsoft Store.",
            ],
          },
        ],
        note: {
          label: "Uwaga",
          text: "Zakup w Microsoft Store nie generuje osobnego klucza webowego Redeem Key dla wersji Standalone (.exe), i odwrotnie.",
        },
      },
      {
        title: "4. Polityka zwrotów (Brak zwrotów dla kluczy ze strony)",
        bullets: [
          {
            label: "Zakupy przez stronę (wizzly.web.id)",
            text: "Wszystkie zakupy kluczy ze strony są ostateczne:",
            subItems: [
              "Ponieważ Wizzly oferuje pełny 7-dniowy darmowy okres próbny pozwalający sprawdzić funkcje, wydajność i zgodność przed zakupem, wszystkie zakupy kluczy licencyjnych przez stronę są ostateczne i NIE podlegają zwrotowi (non-refundable) po wydaniu/dostarczeniu klucza.",
              "Jedynym wyjątkiem jest zweryfikowane podwójne obciążenie (duplicate charge) wynikające z błędu operatora płatności — zduplikowana kwota zostanie zwrócona po weryfikacji dowodu wpłaty.",
            ],
          },
          {
            label: "Zakupy w Microsoft Store",
            text: "Wszelkie prośby o zwrot dotyczące zakupów w Microsoft Store podlegają wyłącznie oficjalnej polityce zwrotów Microsoft Store i należy je zgłaszać poprzez historię zamówień na koncie Microsoft.",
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
    updatedDate: "17 tháng 12, 2026",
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
          "Wizzly Pro áp dụng mô hình thanh toán một lần trọn đời (không thu phí định kỳ hằng tháng hay hằng năm) qua hai kênh chính thức:",
        ],
        ordered: [
          {
            label: "Mua qua Web (wizzly.web.id/pro/)",
            text: "Thanh toán trực tiếp trên trang web chính thức:",
            subItems: [
              "Cấp khóa bản quyền cá nhân (Redeem Key / License Key) theo định dạng WIZZ-XXXX-XXXX-XXXX.",
              "Có hiệu lực tối đa trên 2 máy tính Windows cùng lúc.",
              "Bạn có thể giải phóng lượt thiết bị bất cứ lúc nào qua nút Hủy kích hoạt PC này (Deactivate this PC) trong Settings → Wizzly Pro để chuyển sang máy tính khác.",
              "Sử dụng được trên cả bản Độc lập (.exe) lẫn bản Microsoft Store (MSIX) thông qua mục Redeem Key.",
            ],
          },
          {
            label: "Mua qua Microsoft Store (Durable Add-on)",
            text: "Mua trực tiếp trong ứng dụng bản Microsoft Store:",
            subItems: [
              "Thanh toán và quyền sở hữu do Microsoft Store trực tiếp quản lý và gắn cố định với tài khoản Microsoft của người mua theo chính sách thiết bị của Microsoft Store.",
              "Tự động kích hoạt và khôi phục khi bạn đăng nhập đúng tài khoản Microsoft đó trên ứng dụng Wizzly bản Microsoft Store.",
            ],
          },
        ],
        note: {
          label: "Lưu ý",
          text: "Giao dịch mua qua Microsoft Store không tạo ra Redeem Key web riêng cho bản cài đặt Độc lập (.exe), và ngược lại.",
        },
      },
      {
        title: "4. Chính sách hoàn tiền (Không hoàn tiền đối với Khóa bản quyền Web)",
        bullets: [
          {
            label: "Mua qua Web (wizzly.web.id)",
            text: "Mọi giao dịch mua khóa bản quyền qua Web đều là giao dịch cuối cùng:",
            subItems: [
              "Vì Wizzly cung cấp bản Dùng thử miễn phí đầy đủ 7 ngày để bạn kiểm tra tính năng, hiệu năng và khả năng tương thích trên máy trước khi mua, toàn bộ giao dịch mua khóa bản quyền Wizzly Pro qua Web là cuối cùng và KHÔNG được hoàn tiền (non-refundable) sau khi khóa đã được cấp/gửi.",
              "Trường hợp ngoại lệ duy nhất là lỗi thu phí trùng lặp (duplicate charge) đã được xác minh từ hệ thống thanh toán; giao dịch bị trùng sẽ được hoàn lại sau khi xác minh chứng từ thanh toán.",
            ],
          },
          {
            label: "Mua qua Microsoft Store",
            text: "Mọi yêu cầu hoàn tiền cho giao dịch thực hiện trực tiếp qua Microsoft Store hoàn toàn tuân theo chính sách hoàn tiền chính thức của Microsoft Store và phải được gửi qua trang lịch sử đơn hàng tài khoản Microsoft của bạn.",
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
