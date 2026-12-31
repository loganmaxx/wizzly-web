# Google Calendar: bahan pendaftaran dan verifikasi

Jangan simpan file kunci OAuth (`client_secret_*.json`) di folder ini atau di GitHub.

## 1. Pendaftaran (selesai 26 Desember 2026)

1. [Google Cloud Console](https://console.cloud.google.com/): buat proyek "Wizzly", lalu aktifkan **Google Calendar API**.
2. Di bagian OAuth, isi data berikut:

   | Kolom | Isi |
   | --- | --- |
   | App name | `Wizzly` |
   | User support email | email bantuan Wizzly yang bisa dipilih di akun itu |
   | Logo | logo Wizzly, sama dengan yang ada di situs |
   | Home page | `https://wizzly.web.id/` |
   | Privacy policy | `https://wizzly.web.id/privacy/` |
   | Terms of service | `https://wizzly.web.id/terms/` |
   | Authorized domain | `wizzly.web.id` |
   | User type | External |

3. [Search Console](https://search.google.com/search-console): buktikan domain `wizzly.web.id` dengan akun Google yang sama.
4. Tambahkan emailmu sebagai penguji, lalu buat Client ID jenis **Desktop app**.

Selama statusnya **Testing**, Google belum menawarkan verifikasi nama dan logo. Itu baru muncul setelah statusnya **In production** (bagian 2).

## 2. Setelah login jadi dan sudah dicoba

1. Cocokkan bagian Google Calendar di kebijakan privasi dengan cara kerja aplikasinya (selesai 26 Desember 2026).
2. Isi tanggal di `PUBLISHED_ON` pada `src/data/googleCalendarData.ts`, lalu terbitkan situsnya. Sebelum itu, pengunjung tidak melihat bagian Google Calendar.
3. Rekam video (bagian 4) dan unggah ke YouTube.
4. Ubah status aplikasi ke **In production**, lalu ajukan verifikasi nama dan logo.
5. Kirim permintaan izin dengan alasan di bagian 3.

## 3. Alasan tiap izin (tempel ke formulir)

Ajukan hanya izin yang sudah dipakai aplikasinya. Google menolak permintaan untuk fitur yang belum dibuat.

### `https://www.googleapis.com/auth/calendar.calendarlist.readonly`

> Wizzly is a Windows desktop app that shows the user's schedule in a desktop calendar widget, a calendar panel, and the Notch. We use this scope to list the calendars the user is subscribed to, with their names and colors, so the user can choose which ones appear in Wizzly. Access is read-only: Wizzly never adds, removes, or changes calendars. No narrower scope returns this list, and calendar.events alone does not include it. Without it, users could not choose their work, family, or shared calendars.

### `https://www.googleapis.com/auth/calendar.events`

> Wizzly shows the user's upcoming events and reminders on their Windows desktop, and lets the user add, edit, and delete events from Wizzly's own event editor. Changes are made only when the user saves or deletes an event. calendar.events.readonly would not work because users could not add or edit events. calendar.events.owned would not work because events on calendars shared with the user, such as team or family calendars, would be missing. The full calendar scope is not needed because Wizzly does not manage calendar settings or sharing. Data goes directly between Google and the user's PC over HTTPS and is stored only on that PC. It is never sent to our servers, sold, shared, used for ads, or used to train AI models.

### Versi ringkas, kalau kolomnya hanya satu

```text
Wizzly is a Windows desktop app that shows the user's schedule on the desktop.

calendar.calendarlist.readonly: lists the user's calendars (name and color) so they can choose which ones appear in Wizzly and where new events are saved. Read-only. calendar.events does not return this list.

calendar.events: shows events and reminders, and lets the user add, edit and delete events in Wizzly's event editor. Events change only when the user does this. calendar.events.readonly would not allow it. calendar.events.owned would leave out shared calendars, such as team or family calendars.

Data goes directly between Google and the user's PC over HTTPS and is stored only on that PC, encrypted. It is never sent to our servers, sold, shared, used for ads, or used to train AI models.
```

## 4. Naskah video

Ketentuan dari Google: tampilkan alur lengkap dengan nama dan logo Wizzly yang sama, layar persetujuan utuh **berbahasa Inggris**, dan pemakaian setiap izin yang diminta. Pakai akun uji berisi acara contoh, jangan jadwal pribadi. Login ini khusus Pro, jadi rekam dengan Wizzly yang Pro-nya aktif.

| Adegan | Di layar | Teks atau narasi (Inggris) |
| --- | --- | --- |
| 1 | Buka `wizzly.web.id`, lalu halaman privasinya | "This is Wizzly, a desktop app for Windows. Here is our home page and privacy policy." |
| 2 | Buka Wizzly, Settings, kalender | "Signing in with Google is optional. The user starts it here." |
| 3 | Klik tombol login, browser terbuka | "Wizzly opens the Google sign-in page in the user's own browser." |
| 4 | Layar persetujuan, bahasa diatur ke English, semua izin terlihat | "The user reviews and grants the requested permissions." |
| 5 | Kembali ke Wizzly, daftar kalender muncul, pilih satu | "Wizzly uses the calendar list permission to show the user's calendars, so they can choose which ones appear." |
| 6 | Acara tampil di widget desktop, panel kalender, dan Notch | "Events are shown on the desktop." |
| 7 | Tambah satu acara, lalu tunjukkan di Google Calendar | "The user adds an event in Wizzly, and it appears in Google Calendar." |
| 8 | Ubah acara itu, lalu hapus, tunjukkan hasilnya | "The user can also edit and delete the event." |
| 9 | Putuskan akun | "The user can disconnect at any time. The token and saved events are deleted from the PC." |

## Sumber

- [Syarat verifikasi](https://support.google.com/cloud/answer/13464321?hl=en)
- [Daftar izin Google Calendar](https://developers.google.com/workspace/calendar/api/auth)
- [Kebijakan data pengguna Google](https://developers.google.com/terms/api-services-user-data-policy)
