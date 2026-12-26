import type { LegalDocument, LegalSection } from "@/data/legalTypes";
import { getLanguageMeta, type Lang, type LocalizedString } from "@/lib/i18n";

/**
 * Everything the website says about signing in with Google Calendar.
 *
 * The sign-in is not in a released version of Wizzly yet, so visitors do not see
 * any of this. `npm run dev` always shows it, for checking.
 *
 * To publish: set the date ("YYYY-MM-DD") on which the text goes live. It also
 * becomes the "Last updated" date of the Privacy Policy.
 */
const PUBLISHED_ON: string | null = null;

const VISIBLE = PUBLISHED_ON !== null || process.env.NODE_ENV === "development";

const GOOGLE_LINKS = {
  policy: "https://developers.google.com/terms/api-services-user-data-policy",
  connections: "https://myaccount.google.com/connections",
};

/** The section number is added by `withGoogleCalendar`. */
const PRIVACY_SECTION: { en: LegalSection; id: LegalSection } = {
  en: {
    title: "Google Calendar Data (Optional Sign-In)",
    intro: [
      "Wizzly works fully without a Google account. Only if you choose to sign in with Google in Wizzly's calendar settings does the following apply:",
    ],
    bullets: [
      {
        label: "Data we access",
        text: "the list of your Google calendars (name, color, and calendar ID, which for your main calendar is your email address) and the events in them (title, time, location, description, guests, reminders, and meeting link). Wizzly does not access your Gmail, Contacts, Drive, or any other Google data.",
      },
      {
        label: "How we use it",
        text: "to show your schedule and event reminders in Wizzly on your PC, and to add, change, or delete an event in Google Calendar only when you do so yourself in Wizzly.",
      },
      {
        label: "Where it is stored",
        text: "only on your PC. Wizzly connects directly to Google over an encrypted connection (HTTPS). Your sign-in token is encrypted with Windows' built-in data protection, and a copy of your events is kept on your PC so your schedule can still be shown offline. Your calendar data and token are never sent to wizzly.web.id or any other server of ours. We never see your Google password.",
      },
      {
        label: "Sharing",
        text: "we do not sell or share Google user data with anyone, do not use it for advertising, and do not use it to develop, improve, or train artificial intelligence or machine learning models. We cannot read it, because it never reaches us.",
      },
      {
        label: "Disconnecting and deleting",
        text: "disconnect the account in Wizzly's calendar settings to delete the token and the saved copy of your events from your PC. You can also withdraw access at any time on your Google Account's connections page. Events in your Google Calendar stay as they are.",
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
      "Wizzly tetap berfungsi penuh tanpa akun Google. Ketentuan berikut hanya berlaku jika Anda memilih login dengan Google di pengaturan kalender Wizzly:",
    ],
    bullets: [
      {
        label: "Data yang diakses",
        text: "daftar kalender Google Anda (nama, warna, dan ID kalender, yang untuk kalender utama berupa alamat email Anda) serta acara di dalamnya (judul, waktu, lokasi, deskripsi, tamu, pengingat, dan tautan rapat). Wizzly tidak mengakses Gmail, Kontak, Drive, atau data Google lainnya.",
      },
      {
        label: "Kegunaannya",
        text: "menampilkan jadwal dan pengingat acara di Wizzly pada PC Anda, serta menambah, mengubah, atau menghapus acara di Google Calendar hanya saat Anda sendiri melakukannya di Wizzly.",
      },
      {
        label: "Tempat penyimpanan",
        text: "hanya di PC Anda. Wizzly terhubung langsung ke Google melalui koneksi terenkripsi (HTTPS). Token login dienkripsi dengan perlindungan data bawaan Windows, dan salinan acara disimpan di PC agar jadwal tetap tampil saat offline. Data kalender dan token tidak pernah dikirim ke wizzly.web.id atau server kami yang lain. Kami tidak pernah melihat kata sandi Google Anda.",
      },
      {
        label: "Pembagian data",
        text: "kami tidak menjual atau membagikan data pengguna Google kepada siapa pun, tidak memakainya untuk iklan, dan tidak memakainya untuk mengembangkan, meningkatkan, atau melatih model kecerdasan buatan maupun machine learning. Kami tidak dapat membacanya karena data tersebut tidak pernah sampai kepada kami.",
      },
      {
        label: "Memutus dan menghapus",
        text: "putuskan akun di pengaturan kalender Wizzly untuk menghapus token dan salinan acara dari PC Anda. Anda juga dapat mencabut akses kapan saja di halaman koneksi Akun Google. Acara di Google Calendar Anda tetap seperti semula.",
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
    id: "Supaya jadwal Google Calendar kamu tampil di widget, Dock, dan Notch, dan supaya kamu bisa menambah atau mengubah acara langsung dari Wizzly. Login ini opsional. Data kalendermu langsung dari Google ke PC-mu, tidak pernah lewat server kami, dan aksesnya bisa kamu putus kapan saja.",
    en: "So your Google Calendar schedule can appear in the desktop widget, Dock, and Notch, and so you can add or change events right from Wizzly. Signing in is optional. Your calendar data goes straight from Google to your PC, never through our servers, and you can disconnect at any time.",
  },
};

export const GOOGLE_CALENDAR_FAQ = VISIBLE ? [FAQ_ITEM] : [];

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
