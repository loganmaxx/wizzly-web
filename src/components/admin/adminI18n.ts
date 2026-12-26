export type AdminLang = "en" | "id";

export type AdminTab =
  | "revenue"
  | "pro-pricing"
  | "pro-licenses"
  | "bugs"
  | "survey"
  | "roadmap"
  | "milestone"
  | "supporters";

export interface AdminTabMeta {
  groupKey: "business" | "product" | "community";
  label: string;
  title: string;
  desc: string;
}

export interface AdminCopy {
  brandBadge: string;
  closeNav: string;
  openMenu: string;
  refresh: string;
  openPro: string;
  viewSite: string;
  backToSite: string;
  signOut: string;
  accountRole: string;
  liveBadge: string;
  proBadge: string;
  openCount: (count: number) => string;
  more: string;
  languageLabel: string;
  groups: {
    business: string;
    product: string;
    community: string;
  };
  tabs: Record<AdminTab, AdminTabMeta>;
  kpi: {
    openBugs: string;
    openBugsSub: (total: number) => string;
    surveys: string;
    surveysSub: string;
    roadmap: string;
    roadmapSub: (done: number, total: number) => string;
    milestone: string;
    milestoneSub: (target: string) => string;
  };
  login: {
    eyebrow: string;
    title: string;
    desc: string;
    emailLabel: string;
    passwordLabel: string;
    submit: string;
    submitting: string;
    errorFallback: string;
  };
  notAdmin: {
    title: string;
    descPrefix: string;
    descMid: string;
    descSuffix: string;
    copySql: string;
    copiedSql: string;
    checkAgain: string;
  };
}

export const ADMIN_COPY: Record<AdminLang, AdminCopy> = {
  en: {
    brandBadge: "Admin",
    closeNav: "Close navigation",
    openMenu: "Open admin menu",
    refresh: "Refresh",
    openPro: "Open /pro",
    viewSite: "Live Site",
    backToSite: "Back to Wizzly",
    signOut: "Sign out",
    accountRole: "Signed in",
    liveBadge: "LIVE",
    proBadge: "PRO",
    openCount: (count) => `${count} open`,
    more: "More",
    languageLabel: "Admin language",
    groups: {
      business: "Business & Pro",
      product: "Product & Feedback",
      community: "Community",
    },
    tabs: {
      revenue: {
        groupKey: "business",
        label: "Revenue",
        title: "Revenue & Orders",
        desc: "Track Midtrans (IDR) and Ko-fi (USD) gross revenue, order volume, daily trends, payment methods, and CSV exports.",
      },
      "pro-pricing": {
        groupKey: "business",
        label: "Pricing & Promos",
        title: "Pricing, Promos & Ko-fi",
        desc: "Manage Midtrans (IDR) pricing, Ko-fi (USD) links and discounts, scheduled promotions, and stats reset.",
      },
      "pro-licenses": {
        groupKey: "business",
        label: "License Keys",
        title: "Licenses & Pro Keys",
        desc: "Generate manual license keys, inspect device activations, and manage Wizzly Pro license statuses.",
      },
      bugs: {
        groupKey: "product",
        label: "Bug Reports",
        title: "Bug Reports",
        desc: "Review user-submitted bug reports, update fix progress, and reply with resolution statuses.",
      },
      survey: {
        groupKey: "product",
        label: "Pro Survey",
        title: "Pro Survey",
        desc: "Explore feature requests, monitor setup breakdowns, and pricing feedback from Wizzly users.",
      },
      roadmap: {
        groupKey: "product",
        label: "Roadmap",
        title: "Public Roadmap",
        desc: "Curate upcoming development plans and mark shipped milestones displayed on the landing page.",
      },
      milestone: {
        groupKey: "community",
        label: "Milestone",
        title: "Support Milestone",
        desc: "Update the community support progress bar and milestone notes shown across the website.",
      },
      supporters: {
        groupKey: "community",
        label: "Supporters",
        title: "Supporter Wall",
        desc: "Moderate and publish Wizzly supporters displayed on the public supporter wall.",
      },
    },
    kpi: {
      openBugs: "Open Bugs",
      openBugsSub: (total) => `${total} total reports`,
      surveys: "Survey Replies",
      surveysSub: "User feedback responses",
      roadmap: "Roadmap Shipped",
      roadmapSub: (done, total) => `${done} of ${total} completed`,
      milestone: "Support Goal",
      milestoneSub: (target) => `Target $${target}`,
    },
    login: {
      eyebrow: "Wizzly Admin Studio",
      title: "Sign in to Dashboard",
      desc: "Manage Wizzly Pro pricing, promos, licenses, bug reports, roadmap, and community support in one workspace.",
      emailLabel: "Admin Email",
      passwordLabel: "Password",
      submit: "Sign in to Admin Studio",
      submitting: "Verifying...",
      errorFallback: "Invalid email or password.",
    },
    notAdmin: {
      title: "Account Is Not Registered as Admin",
      descPrefix: "You signed in as",
      descMid: "but this account is not listed in",
      descSuffix: "Run the SQL below once in the Supabase SQL Editor to grant access:",
      copySql: "Copy SQL",
      copiedSql: "SQL Copied",
      checkAgain: "Check Again",
    },
  },
  id: {
    brandBadge: "Admin",
    closeNav: "Tutup navigasi",
    openMenu: "Buka menu admin",
    refresh: "Refresh",
    openPro: "Buka /pro",
    viewSite: "Lihat Web",
    backToSite: "Kembali ke Wizzly",
    signOut: "Keluar",
    accountRole: "Masuk sebagai",
    liveBadge: "LIVE",
    proBadge: "PRO",
    openCount: (count) => `${count} open`,
    more: "Lainnya",
    languageLabel: "Bahasa admin",
    groups: {
      business: "Bisnis & Pro",
      product: "Produk & Feedback",
      community: "Komunitas",
    },
    tabs: {
      revenue: {
        groupKey: "business",
        label: "Penghasilan",
        title: "Penghasilan & Order",
        desc: "Pantau total penghasilan kotor Midtrans (IDR) & Ko-fi (USD), jumlah order, tren harian, metode pembayaran, dan export CSV.",
      },
      "pro-pricing": {
        groupKey: "business",
        label: "Harga & Promo",
        title: "Harga, Promo & Ko-fi",
        desc: "Kelola harga Midtrans (IDR), link & diskon Ko-fi (USD), jadwal promo otomatis, serta reset statistik.",
      },
      "pro-licenses": {
        groupKey: "business",
        label: "Lisensi Key",
        title: "Lisensi & Key Pro",
        desc: "Buat license key manual, cek aktivasi perangkat, dan kelola status lisensi Wizzly Pro.",
      },
      bugs: {
        groupKey: "product",
        label: "Bug Reports",
        title: "Bug Reports",
        desc: "Tinjau laporan bug dari pengguna, tandai progres perbaikan, dan balas status fix.",
      },
      survey: {
        groupKey: "product",
        label: "Pro Survey",
        title: "Pro Survey",
        desc: "Lihat hasil survei fitur, setup monitor, dan preferensi harga dari pengguna Wizzly.",
      },
      roadmap: {
        groupKey: "product",
        label: "Roadmap",
        title: "Roadmap Publik",
        desc: "Atur daftar rencana pengembangan publik dan tandai milestone yang sudah dirilis.",
      },
      milestone: {
        groupKey: "community",
        label: "Milestone",
        title: "Milestone Dukungan",
        desc: "Perbarui progress target dukungan komunitas yang tampil di website.",
      },
      supporters: {
        groupKey: "community",
        label: "Supporter Wall",
        title: "Supporter Wall",
        desc: "Kelola daftar pendukung Wizzly yang dipublikasikan di website.",
      },
    },
    kpi: {
      openBugs: "Bug Aktif",
      openBugsSub: (total) => `${total} total laporan`,
      surveys: "Respon Survei",
      surveysSub: "Feedback pengguna masuk",
      roadmap: "Roadmap Selesai",
      roadmapSub: (done, total) => `${done} dari ${total} item`,
      milestone: "Target Dukungan",
      milestoneSub: (target) => `Target $${target}`,
    },
    login: {
      eyebrow: "Wizzly Admin Studio",
      title: "Masuk ke Dashboard",
      desc: "Kelola harga & promo Wizzly Pro, lisensi, laporan bug, roadmap, dan dukungan komunitas dalam satu workspace.",
      emailLabel: "Email Admin",
      passwordLabel: "Password",
      submit: "Masuk ke Admin Studio",
      submitting: "Memverifikasi...",
      errorFallback: "Email atau password tidak sesuai.",
    },
    notAdmin: {
      title: "Akun Belum Terdaftar Sebagai Admin",
      descPrefix: "Login berhasil sebagai",
      descMid: "tetapi akun ini belum ada di tabel",
      descSuffix: "Jalankan SQL berikut sekali di Supabase SQL Editor untuk mengaktifkannya:",
      copySql: "Salin SQL",
      copiedSql: "SQL Disalin",
      checkAgain: "Cek Lagi",
    },
  },
};
