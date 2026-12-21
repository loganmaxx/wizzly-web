"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Bug,
  Check,
  Copy,
  ExternalLink,
  KeyRound,
  ListChecks,
  Loader2,
  Lock,
  LogOut,
  Menu,
  MessageSquareHeart,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Tag,
  TrendingUp,
  X,
} from "lucide-react";
import {
  formatUsdAmount,
  getSupabaseClient,
  type WizzlyBugReportRow,
  type WizzlyProSurveyRow,
  type WizzlyRoadmapRow,
  type WizzlySettingsRow,
  type WizzlySupporterRow,
} from "@/lib/supabase";
import { WizzlyIcon, WizzlyLogo } from "@/components/WizzlyBrand";
import { BugReportManager } from "@/components/admin/BugReportManager";
import { MilestoneEditor } from "@/components/admin/MilestoneEditor";
import { ProLicenseManager } from "@/components/admin/ProLicenseManager";
import { ProPricingManager } from "@/components/admin/ProPricingManager";
import { ProSurveyManager } from "@/components/admin/ProSurveyManager";
import { RoadmapManager } from "@/components/admin/RoadmapManager";
import { RevenueManager } from "@/components/admin/RevenueManager";
import { SupporterManager } from "@/components/admin/SupporterManager";

type AdminTab =
  | "revenue"
  | "pro-pricing"
  | "pro-licenses"
  | "bugs"
  | "survey"
  | "roadmap"
  | "milestone"
  | "supporters";

const ADMIN_TAB_STORAGE_KEY = "wizzly_admin_active_tab_v3";

const TAB_META: Record<
  AdminTab,
  { group: string; title: string; desc: string }
> = {
  revenue: {
    group: "Bisnis & Pro",
    title: "Penghasilan & Order",
    desc: "Pantau total penghasilan kotor Midtrans (IDR) & Ko-fi (USD), jumlah order, tren harian, metode pembayaran, dan export CSV.",
  },
  "pro-pricing": {
    group: "Bisnis & Pro",
    title: "Harga, Promo & Ko-fi",
    desc: "Kelola harga Midtrans (IDR), link & diskon Ko-fi (USD), jadwal promo otomatis, serta reset statistik.",
  },
  "pro-licenses": {
    group: "Bisnis & Pro",
    title: "Lisensi & Key Pro",
    desc: "Buat license key manual, cek aktivasi perangkat, dan kelola status lisensi Wizzly Pro.",
  },
  bugs: {
    group: "Produk & Feedback",
    title: "Bug Reports",
    desc: "Tinjau laporan bug dari pengguna, tandai progres perbaikan, dan balas status fix.",
  },
  survey: {
    group: "Produk & Feedback",
    title: "Pro Survey",
    desc: "Lihat hasil survei fitur dan preferensi harga dari pengguna Wizzly.",
  },
  roadmap: {
    group: "Produk & Feedback",
    title: "Roadmap",
    desc: "Atur daftar rencana pengembangan publik dan tandai milestone yang sudah dirilis.",
  },
  milestone: {
    group: "Komunitas",
    title: "Milestone Dukungan",
    desc: "Perbarui progress target dukungan komunitas yang tampil di halaman utama.",
  },
  supporters: {
    group: "Komunitas",
    title: "Supporter Wall",
    desc: "Kelola daftar pendukung Wizzly yang dipublikasikan di website.",
  },
};

export function AdminDashboard() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("revenue");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [settings, setSettings] = useState<WizzlySettingsRow | null>(null);
  const [supporters, setSupporters] = useState<WizzlySupporterRow[]>([]);
  const [roadmapItems, setRoadmapItems] = useState<WizzlyRoadmapRow[]>([]);
  const [bugReports, setBugReports] = useState<WizzlyBugReportRow[]>([]);
  const [bugTableReady, setBugTableReady] = useState(true);
  const [surveyResponses, setSurveyResponses] = useState<WizzlyProSurveyRow[]>([]);
  const [surveyTableReady, setSurveyTableReady] = useState(true);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(ADMIN_TAB_STORAGE_KEY) as AdminTab | null;
      if (saved && saved in TAB_META) {
        setActiveTab(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
    try {
      sessionStorage.setItem(ADMIN_TAB_STORAGE_KEY, tab);
    } catch {
      // ignore
    }
  };

  const verifyAdminAndLoad = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setIsAdmin(null);
      return;
    }

    const supabase = getSupabaseClient();
    const { data: adminRow, error: adminErr } = await supabase
      .from("wizzly_admins")
      .select("user_id")
      .eq("user_id", currentUser.id)
      .maybeSingle();

    if (adminErr || !adminRow) {
      setIsAdmin(false);
      return;
    }

    setIsAdmin(true);
    setLoadingData(true);
    try {
      const [settingsRes, supportersRes, roadmapRes, bugsRes, surveyRes] = await Promise.all([
        supabase
          .from("wizzly_settings")
          .select("*")
          .eq("id", "default")
          .maybeSingle<WizzlySettingsRow>(),
        supabase
          .from("wizzly_supporters")
          .select("*")
          .order("sort_order", { ascending: false })
          .order("supporter_date", { ascending: false })
          .order("id", { ascending: false })
          .returns<WizzlySupporterRow[]>(),
        supabase
          .from("wizzly_roadmap")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("id", { ascending: true })
          .returns<WizzlyRoadmapRow[]>(),
        supabase
          .from("wizzly_bug_reports")
          .select("*")
          .order("created_at", { ascending: false })
          .returns<WizzlyBugReportRow[]>(),
        supabase
          .from("wizzly_pro_surveys")
          .select("*")
          .order("created_at", { ascending: false })
          .returns<WizzlyProSurveyRow[]>(),
      ]);

      if (!settingsRes.error && settingsRes.data) setSettings(settingsRes.data);
      if (!supportersRes.error && supportersRes.data) setSupporters(supportersRes.data);
      if (!roadmapRes.error && roadmapRes.data) setRoadmapItems(roadmapRes.data);

      if (bugsRes.error) {
        const msg = bugsRes.error.message.toLowerCase();
        if (
          msg.includes("does not exist") ||
          msg.includes("could not find the table") ||
          bugsRes.error.code === "42P01" ||
          bugsRes.error.code === "PGRST205"
        ) {
          setBugTableReady(false);
          setBugReports([]);
        }
      } else if (bugsRes.data) {
        setBugTableReady(true);
        setBugReports(bugsRes.data);
      }

      if (surveyRes.error) {
        const msg = surveyRes.error.message.toLowerCase();
        if (
          msg.includes("does not exist") ||
          msg.includes("could not find the table") ||
          surveyRes.error.code === "42P01" ||
          surveyRes.error.code === "PGRST205"
        ) {
          setSurveyTableReady(false);
          setSurveyResponses([]);
        }
      } else if (surveyRes.data) {
        setSurveyTableReady(true);
        setSurveyResponses(surveyRes.data);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();

    supabase.auth.getSession().then(({ data }) => {
      const sessionUser = data.session?.user ?? null;
      setUser(sessionUser);
      setAuthReady(true);
      void verifyAdminAndLoad(sessionUser);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user ?? null;
      setUser(sessionUser);
      setAuthReady(true);
      void verifyAdminAndLoad(sessionUser);
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, [verifyAdminAndLoad]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSigningIn(true);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Email atau password tidak sesuai."
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    await supabase.auth.signOut();
    setSettings(null);
    setSupporters([]);
    setRoadmapItems([]);
    setBugReports([]);
    setSurveyResponses([]);
  };

  const refreshData = async () => {
    await verifyAdminAndLoad(user);
  };

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080F24] text-[#AAB9D4]">
        <Loader2 className="h-5 w-5 animate-spin text-[#31C8FF]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-[#080F24] px-4 py-12 text-[#F5F8FF]">
        <div className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px]" />
        <div className="bg-architectural-grid pointer-events-none fixed inset-0 -z-10 opacity-70" />
        <div className="surface-card w-full max-w-md rounded-[28px] p-7 sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#AAB9D4] transition hover:text-[#F5F8FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Wizzly
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <WizzlyIcon sizeClass="h-10 w-10" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#31C8FF]">
                Wizzly Admin Studio
              </p>
              <h1 className="text-xl font-semibold tracking-tight text-[#F5F8FF]">
                Masuk Dashboard
              </h1>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#AAB9D4]">
            Kelola harga &amp; promo Wizzly Pro (Midtrans &amp; Ko-fi), lisensi, laporan bug, dan komunitas dalam satu workspace.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-medium text-[#F5F8FF]"
              >
                Email Admin
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@wizzly.web.id"
                className="w-full rounded-xl border border-[#263957] bg-[#080F24] px-3.5 py-2.5 text-sm text-[#F5F8FF] placeholder:text-[#8496B7] focus:border-[#31C8FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-medium text-[#F5F8FF]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#263957] bg-[#080F24] px-3.5 py-2.5 text-sm text-[#F5F8FF] placeholder:text-[#8496B7] focus:border-[#31C8FF] focus:outline-none"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-[#FF647C]/35 bg-[#FF647C]/12 px-3.5 py-2.5 text-xs text-[#FF647C]">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="wizzly-btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition disabled:opacity-60"
            >
              {signingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Memverifikasi...
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  Masuk ke Admin Studio
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (isAdmin === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080F24] text-[#AAB9D4]">
        <Loader2 className="h-5 w-5 animate-spin text-[#31C8FF]" />
      </div>
    );
  }

  if (isAdmin === false) {
    const grantSql = `insert into public.wizzly_admins (user_id, email)\nvalues ('${user.id}', '${user.email ?? ""}');`;
    const handleCopySql = () => {
      navigator.clipboard?.writeText(grantSql).catch(() => {});
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    };

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080F24] px-4 py-12 text-[#F5F8FF]">
        <div className="surface-card w-full max-w-lg rounded-3xl p-7">
          <div className="flex items-center gap-3 text-[#FFBD59]">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <h1 className="text-lg font-semibold text-[#F5F8FF]">
              Akun Belum Terdaftar Sebagai Admin Wizzly
            </h1>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#AAB9D4]">
            Login berhasil sebagai <span className="font-mono text-[#F5F8FF]">{user.email}</span>, tetapi
            akun ini belum ada di tabel <span className="font-mono text-[#31C8FF]">public.wizzly_admins</span>.
            Jalankan SQL berikut sekali di Supabase SQL Editor untuk mengaktifkannya:
          </p>

          <div className="mt-4 rounded-2xl border border-[#263957] bg-[#080F24] p-4">
            <pre className="overflow-x-auto font-mono text-[11px] text-[#31C8FF]">
              {grantSql}
            </pre>
            <button
              type="button"
              onClick={handleCopySql}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#263957] bg-[#1B2B49] px-3 py-1.5 text-[11px] font-medium text-[#F5F8FF] hover:border-[#31C8FF]/50"
            >
              {copiedSql ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#38D996]" />
                  SQL Disalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin SQL
                </>
              )}
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={refreshData}
              className="wizzly-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Cek Lagi
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#263957] px-4 py-2 text-xs text-[#AAB9D4] hover:text-[#F5F8FF]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const raisedVal = settings ? Number(settings.raised_usd) : 11;
  const targetVal = settings ? Number(settings.target_usd) : 200;
  const publishedCount = supporters.filter((s) => s.is_published).length;
  const roadmapDoneCount = roadmapItems.filter((r) => r.done).length;
  const openBugsCount = bugReports.filter(
    (b) => b.status === "open" || b.status === "in_progress"
  ).length;

  const navGroups: Array<{
    label: string;
    items: Array<{
      id: AdminTab;
      label: string;
      shortLabel?: string;
      icon: React.ComponentType<{ className?: string }>;
      badge?: string;
      badgeTone?: "default" | "accent" | "warn" | "ok";
    }>;
  }> = [
    {
      label: "Bisnis & Pro",
      items: [
        {
          id: "revenue",
          label: "Penghasilan",
          icon: TrendingUp,
          badge: "LIVE",
          badgeTone: "ok",
        },
        {
          id: "pro-pricing",
          label: "Harga & Promo",
          icon: Tag,
          badge: "PRO",
          badgeTone: "accent",
        },
        {
          id: "pro-licenses",
          label: "Lisensi Key",
          icon: KeyRound,
        },
      ],
    },
    {
      label: "Produk & Feedback",
      items: [
        {
          id: "bugs",
          label: "Bug Reports",
          icon: Bug,
          badge: openBugsCount > 0 ? `${openBugsCount} open` : String(bugReports.length),
          badgeTone: openBugsCount > 0 ? "warn" : "default",
        },
        {
          id: "survey",
          label: "Pro Survey",
          icon: BarChart3,
          badge: String(surveyResponses.length),
        },
        {
          id: "roadmap",
          label: "Roadmap",
          icon: ListChecks,
          badge: `${roadmapDoneCount}/${roadmapItems.length}`,
          badgeTone: "ok",
        },
      ],
    },
    {
      label: "Komunitas",
      items: [
        {
          id: "milestone",
          label: "Milestone",
          icon: ShieldCheck,
          badge: `$${formatUsdAmount(raisedVal)}`,
        },
        {
          id: "supporters",
          label: "Supporter Wall",
          icon: MessageSquareHeart,
          badge: String(publishedCount),
        },
      ],
    },
  ];

  const activeMeta = TAB_META[activeTab];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between gap-2 border-b border-[#1E2E4D] px-5 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <WizzlyLogo forceDark heightClass="h-6" />
          <span className="rounded-md border border-[#31C8FF]/30 bg-[#2878FF]/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#31C8FF]">
            Studio
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="rounded-lg p-1.5 text-[#8496B7] hover:bg-[#162442] hover:text-white lg:hidden"
          aria-label="Tutup navigasi"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Grouped Navigation */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-2.5 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6E82A6]">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const badgeClass =
                  item.badgeTone === "warn"
                    ? "bg-amber-400/15 text-amber-300 border-amber-400/30"
                    : item.badgeTone === "ok"
                      ? "bg-[#38D996]/15 text-[#38D996] border-[#38D996]/30"
                      : item.badgeTone === "accent"
                        ? "bg-[#31C8FF]/15 text-[#31C8FF] border-[#31C8FF]/30"
                        : "bg-[#162442] text-[#9BB0D3] border-[#263957]";

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${
                      isActive
                        ? "bg-[#2878FF] text-white shadow-[0_8px_22px_-8px_rgba(40,120,255,0.75)]"
                        : "text-[#B2C2DE] hover:bg-[#13213E] hover:text-white"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? "text-white" : "text-[#7B92BA]"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          isActive
                            ? "border-white/25 bg-white/15 text-white"
                            : badgeClass
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Quick External Links & Account */}
      <div className="border-t border-[#1E2E4D] p-3 space-y-2">
        <div className="grid grid-cols-2 gap-1.5">
          <Link
            href="/pro"
            target="_blank"
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#263957] bg-[#111D38] px-2.5 py-2 text-[11px] font-semibold text-[#31C8FF] transition hover:border-[#31C8FF]/50 hover:bg-[#162547]"
          >
            <Sparkles className="h-3 w-3" />
            Buka /pro
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#263957] bg-[#111D38] px-2.5 py-2 text-[11px] font-medium text-[#CBD8EE] transition hover:border-[#31C8FF]/40 hover:text-white"
          >
            Lihat Web
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#1E2E4D] bg-[#091229] px-3 py-2">
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-wider text-[#6E82A6]">
              Admin
            </div>
            <div className="truncate font-mono text-[11px] text-[#D7E3F8]">
              {user.email}
            </div>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            title="Keluar"
            className="shrink-0 rounded-lg border border-[#263957] bg-[#111D38] p-2 text-[#AAB9D4] transition hover:border-[#FF647C]/50 hover:text-[#FF647C]"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#070D1D] text-[#F1F5FD] lg:flex">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0 lg:border-r lg:border-white/[0.08] lg:bg-[#0B1328]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[84vw] border-r border-white/[0.08] bg-[#0B1328] shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Clean Top Header */}
        <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#070D1D]/88 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0E172E] text-[#D6E2F5] transition hover:border-[#38BDF8]/40 hover:text-white lg:hidden"
                aria-label="Buka menu admin"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8]">
                  {activeMeta.group}
                </p>
                <h1 className="font-display truncate text-base font-bold tracking-[-0.02em] text-white sm:text-xl">
                  {activeMeta.title}
                </h1>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={refreshData}
                disabled={loadingData}
                title="Refresh data"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-[#0E172E] px-3 text-xs font-medium text-[#D6E2F5] transition hover:border-[#38BDF8]/40 hover:text-white disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loadingData ? "animate-spin text-[#38BDF8]" : ""}`}
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <Link
                href="/pro"
                target="_blank"
                className="hidden h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-[#0E172E] px-3 text-xs font-medium text-white transition hover:border-[#38BDF8]/40 sm:inline-flex"
              >
                <span>Buka /pro</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" />
              </Link>
            </div>
          </div>

          {/* Mobile Quick Horizontal Tab Bar */}
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-white/[0.06] px-4 py-2.5 lg:hidden">
            {navGroups.flatMap((g) => g.items).map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "bg-[#2F7BFF] text-white shadow-sm"
                      : "bg-[#0E172E] text-[#9FB0CC] hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.shortLabel ?? item.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
          <p className="mb-5 max-w-3xl text-[13.5px] leading-relaxed text-[#9FB0CC]">
            {activeMeta.desc}
          </p>

          {activeTab === "revenue" && <RevenueManager />}
          {activeTab === "pro-pricing" && <ProPricingManager />}
          {activeTab === "pro-licenses" && <ProLicenseManager />}
          {activeTab === "bugs" && (
            <BugReportManager
              reports={bugReports}
              tableReady={bugTableReady}
              onRefresh={refreshData}
            />
          )}
          {activeTab === "survey" && (
            <ProSurveyManager
              responses={surveyResponses}
              tableReady={surveyTableReady}
              onRefresh={refreshData}
            />
          )}
          {activeTab === "milestone" && (
            <MilestoneEditor
              settings={settings}
              onUpdated={(next) => setSettings(next)}
            />
          )}
          {activeTab === "supporters" && (
            <SupporterManager supporters={supporters} onRefresh={refreshData} />
          )}
          {activeTab === "roadmap" && (
            <RoadmapManager items={roadmapItems} onRefresh={refreshData} />
          )}
        </main>
      </div>
    </div>
  );
}
