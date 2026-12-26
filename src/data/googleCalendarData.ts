import type { LegalDocument, LegalSection } from "@/data/legalTypes";
import { getLanguageMeta, type Lang, type LocalizedString } from "@/lib/i18n";

/**
 * Everything the website says about signing in with Google Calendar.
 *
 * `npm run dev` always shows all of it, for checking.
 *
 * PUBLISHED_ON is the date ("YYYY-MM-DD") on which the section of the Privacy
 * Policy went live, or null to hide it. It is also its "Last updated" date.
 */
const PUBLISHED_ON: string | null = "2026-12-26";

/** The question on the home page waits for the version of Wizzly with the sign-in. */
const ON_HOME_PAGE = false;

const IS_DEV = process.env.NODE_ENV === "development";
const VISIBLE = PUBLISHED_ON !== null || IS_DEV;

const GOOGLE_LINKS = {
  policy: "https://developers.google.com/terms/api-services-user-data-policy",
  connections: "https://myaccount.google.com/connections",
};

/** The section number is added by `withGoogleCalendar`. */
const PRIVACY_SECTION: { en: LegalSection; id: LegalSection } = {
  en: {
    title: "Google Calendar Data (Optional Sign-In)",
    intro: [
      "Wizzly does not need a Google account. Signing in with Google is an optional Wizzly Pro feature. Only if you choose to sign in in Wizzly's calendar settings does the following apply:",
    ],
    bullets: [
      {
        label: "Permissions we ask for",
        text: "seeing the list of your Google calendars, and viewing and editing events. Google shows both on its own page before you agree.",
      },
      {
        label: "Data we access",
        text: "the list of your Google calendars (name, color, default reminders, whether you may edit them, and calendar ID, which for your main calendar is your email address) and the events in them (title, time, repetition, location, description, color, reminders, meeting link, and whether you declined the invitation). Wizzly does not save the names or email addresses of guests. Wizzly does not access your Gmail, Contacts, Drive, or any other Google data.",
      },
      {
        label: "How we use it",
        text: "to show your schedule and event reminders in Wizzly on your PC, and to add, change, or delete an event in Google Calendar only when you do so yourself in Wizzly. While it is running, Wizzly regularly asks Google for changes so that your schedule stays up to date.",
      },
      {
        label: "Where it is stored",
        text: "only on your PC, encrypted with Windows' built-in data protection for your Windows account: the sign-in token, the calendar list, the events of the calendars you turned on (from about three months back to about 14 months ahead), and changes that have not been sent yet. This way your schedule can still be shown offline. Wizzly connects directly to Google over an encrypted connection (HTTPS). Your calendar data and token are never sent to wizzly.web.id or any other server of ours. You sign in on Google's own page in your browser, so we never see your Google password.",
      },
      {
        label: "Sharing",
        text: "we do not sell or share Google user data with anyone, do not use it for advertising, and do not use it to develop, improve, or train artificial intelligence or machine learning models. We cannot read it, because it never reaches us.",
      },
      {
        label: "Disconnecting and deleting",
        text: "disconnect the account in Wizzly's calendar settings to delete the token, the saved copy of your events, and any unsent changes from your PC. Wizzly then also asks Google to withdraw its access. If Wizzly Pro ends, Wizzly stops contacting Google, and the encrypted data stays on your PC until you disconnect or delete Wizzly's data folder in %APPDATA%. You can also withdraw access at any time on your Google Account's connections page. Events in your Google Calendar stay as they are.",
      },
    ],
    outro: [
      "Wizzly's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
    ],
    links: [
      { label: "Google API Services User Data Policy", href: GOOGLE_LINKS.policy },
      { label: "Your Google Account's connections", href: GOOGLE_LINKS.connections },
    ],
  },
  id: {
    title: "Data Google Calendar (Login Opsional)",
    intro: [
      "Wizzly tidak memerlukan akun Google. Login dengan Google adalah fitur opsional Wizzly Pro. Ketentuan berikut hanya berlaku jika Anda memilih login di pengaturan kalender Wizzly:",
    ],
    bullets: [
      {
        label: "Izin yang diminta",
        text: "melihat daftar kalender Google Anda, serta melihat dan mengubah acara. Google menampilkan keduanya di halamannya sendiri sebelum Anda menyetujuinya.",
      },
      {
        label: "Data yang diakses",
        text: "daftar kalender Google Anda (nama, warna, pengingat bawaan, boleh tidaknya Anda mengubahnya, dan ID kalender, yang untuk kalender utama berupa alamat email Anda) serta acara di dalamnya (judul, waktu, pengulangan, lokasi, deskripsi, warna, pengingat, tautan rapat, dan apakah Anda menolak undangannya). Wizzly tidak menyimpan nama atau alamat email tamu. Wizzly tidak mengakses Gmail, Kontak, Drive, atau data Google lainnya.",
      },
      {
        label: "Kegunaannya",
        text: "menampilkan jadwal dan pengingat acara di Wizzly pada PC Anda, serta menambah, mengubah, atau menghapus acara di Google Calendar hanya saat Anda sendiri melakukannya di Wizzly. Selama berjalan, Wizzly secara berkala menanyakan perubahan kepada Google agar jadwal Anda selalu terbaru.",
      },
      {
        label: "Tempat penyimpanan",
        text: "hanya di PC Anda, terenkripsi dengan perlindungan data bawaan Windows untuk akun Windows Anda: token login, daftar kalender, acara dari kalender yang Anda nyalakan (sekitar tiga bulan ke belakang sampai sekitar 14 bulan ke depan), dan perubahan yang belum terkirim. Dengan begitu jadwal tetap tampil saat offline. Wizzly terhubung langsung ke Google melalui koneksi terenkripsi (HTTPS). Data kalender dan token tidak pernah dikirim ke wizzly.web.id atau server kami yang lain. Anda login di halaman Google sendiri di browser, sehingga kami tidak pernah melihat kata sandi Google Anda.",
      },
      {
        label: "Pembagian data",
        text: "kami tidak menjual atau membagikan data pengguna Google kepada siapa pun, tidak memakainya untuk iklan, dan tidak memakainya untuk mengembangkan, meningkatkan, atau melatih model kecerdasan buatan maupun machine learning. Kami tidak dapat membacanya karena data tersebut tidak pernah sampai kepada kami.",
      },
      {
        label: "Memutus dan menghapus",
        text: "putuskan akun di pengaturan kalender Wizzly untuk menghapus token, salinan acara, dan perubahan yang belum terkirim dari PC Anda. Wizzly lalu juga meminta Google mencabut aksesnya. Jika Wizzly Pro berakhir, Wizzly berhenti menghubungi Google, dan data terenkripsi itu tetap ada di PC Anda sampai Anda memutuskan akun atau menghapus folder data Wizzly di %APPDATA%. Anda juga dapat mencabut akses kapan saja di halaman koneksi Akun Google. Acara di Google Calendar Anda tetap seperti semula.",
      },
    ],
    outro: [
      "Penggunaan informasi yang diterima Wizzly dari Google API, serta transfernya ke aplikasi lain, mematuhi Kebijakan Data Pengguna Layanan Google API, termasuk persyaratan Penggunaan Terbatas (Limited Use).",
    ],
    links: [
      { label: "Kebijakan Data Pengguna Layanan Google API", href: GOOGLE_LINKS.policy },
      { label: "Koneksi Akun Google Anda", href: GOOGLE_LINKS.connections },
    ],
  },
};

/** Shown among the questions on the home page. */
const FAQ_ITEM: { q: LocalizedString; a: LocalizedString } = {
  q: {
    id: "Kenapa Wizzly meminta akses ke Google Calendar?",
    en: "Why does Wizzly ask for access to Google Calendar?",
  },
  a: {
    id: "Supaya jadwal Google Calendar kamu tampil di widget desktop, panel kalender, dan Notch, dan supaya kamu bisa menambah, mengubah, atau menghapus acara langsung dari Wizzly. Login ini opsional dan khusus Wizzly Pro. Data kalendermu langsung dari Google ke PC-mu, tidak pernah lewat server kami, dan aksesnya bisa kamu putus kapan saja.",
    en: "So your Google Calendar schedule can appear in the desktop widget, calendar panel, and Notch, and so you can add, change, or delete events right from Wizzly. Signing in is optional and part of Wizzly Pro. Your calendar data goes straight from Google to your PC, never through our servers, and you can disconnect at any time.",
  },
};

export const GOOGLE_CALENDAR_FAQ = ON_HOME_PAGE || IS_DEV ? [FAQ_ITEM] : [];

/** Adds the Google section after "Optional Third-Party Services" and renumbers the rest. */
export function withGoogleCalendar(
  docs: Record<Lang, LegalDocument>,
): Record<Lang, LegalDocument> {
  if (!VISIBLE) return docs;

  const entries = Object.entries(docs) as Array<[Lang, LegalDocument]>;
  return Object.fromEntries(
    entries.map(([lang, doc]) => {
      const sections = [...doc.sections];
      sections.splice(3, 0, lang === "id" ? PRIVACY_SECTION.id : PRIVACY_SECTION.en);
      return [
        lang,
        {
          ...doc,
          updatedDate: PUBLISHED_ON ? longDate(PUBLISHED_ON, lang) : doc.updatedDate,
          sections: sections.map((section, idx) => ({
            ...section,
            title: `${idx + 1}. ${section.title.replace(/^\d+\.\s*/, "")}`,
          })),
        },
      ];
    }),
  ) as Record<Lang, LegalDocument>;
}

function longDate(day: string, lang: Lang): string {
  return new Intl.DateTimeFormat(getLanguageMeta(lang).localeTag, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${day}T00:00:00Z`));
}
