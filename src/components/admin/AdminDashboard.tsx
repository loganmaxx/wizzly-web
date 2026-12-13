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
  MessageSquareHeart,
  RefreshCw,
  ShieldCheck,
  Tag,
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
import { SupporterManager } from "@/components/admin/SupporterManager";

type AdminTab =
  | "bugs"
  | "survey"
  | "pro-pricing"
  | "pro-licenses"
  | "milestone"
  | "supporters"
  | "roadmap";

export function AdminDashboard() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("bugs");
  const [loadingData, setLoadingData] = useState(false);
  const [settings, setSettings] = useState<WizzlySettingsRow | null>(null);
  const [supporters, setSupporters] = useState<WizzlySupporterRow[]>([]);
  const [roadmapItems, setRoadmapItems] = useState<WizzlyRoadmapRow[]>([]);
  const [bugReports, setBugReports] = useState<WizzlyBugReportRow[]>([]);
  const [bugTableReady, setBugTableReady] = useState(true);
  const [surveyResponses, setSurveyResponses] = useState<WizzlyProSurveyRow[]>([]);
  const [surveyTableReady, setSurveyTableReady] = useState(true);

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
            Kelola laporan bug, milestone dukungan komunitas, Supporter Wall, dan Roadmap secara langsung.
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
  const fixedBugsCount = bugReports.filter((b) => b.status === "fixed").length;

  return (
    <div className="min-h-screen bg-[#080F24] text-[#F5F8FF]">
      <header className="studio-nav sticky top-0 z-40 border-b border-[#263957]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <WizzlyLogo forceDark heightClass="h-7" />
            </Link>
            <span className="rounded-full border border-[#31C8FF]/30 bg-[#2878FF]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#31C8FF]">
              Admin Studio
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[11px] text-[#AAB9D4] sm:inline">
              {user.email}
            </span>
            <button
              type="button"
              onClick={refreshData}
              disabled={loadingData}
              title="Refresh data"
              className="inline-flex items-center gap-1 rounded-full border border-[#263957] bg-[#111D38] px-3 py-1.5 text-xs text-[#AAB9D4] transition hover:border-[#31C8FF]/50 hover:text-[#F5F8FF]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loadingData ? "animate-spin text-[#31C8FF]" : ""}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 rounded-full border border-[#263957] bg-[#111D38] px-3 py-1.5 text-xs text-[#F5F8FF] transition hover:border-[#31C8FF]/50"
            >
              Lihat Web
              <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1 rounded-full border border-[#263957] bg-[#111D38] px-3 py-1.5 text-xs text-[#AAB9D4] transition hover:border-[#FF647C]/50 hover:text-[#FF647C]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Top Summary Strip */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="surface-card rounded-2xl p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
              Bug Reports
            </p>
            <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#F5F8FF]">
              {openBugsCount}{" "}
              <span className="text-xs font-normal text-[#AAB9D4]">
                terbuka ({fixedBugsCount} fix)
              </span>
            </p>
          </div>
          <div className="surface-card rounded-2xl p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
              Support Milestone
            </p>
            <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#FFBD59]">
              ${formatUsdAmount(raisedVal)}{" "}
              <span className="text-sm text-[#8496B7]">/ ${formatUsdAmount(targetVal)}</span>
            </p>
          </div>
          <div className="surface-card rounded-2xl p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
              Supporter Wall
            </p>
            <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#F5F8FF]">
              {publishedCount}{" "}
              <span className="text-xs font-normal text-[#AAB9D4]">
                tampil ({supporters.length} total)
              </span>
            </p>
          </div>
          <div className="surface-card rounded-2xl p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#8496B7]">
              Roadmap Progress
            </p>
            <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#38D996]">
              {roadmapDoneCount}/{roadmapItems.length}{" "}
              <span className="text-xs font-normal text-[#AAB9D4]">selesai</span>
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-[#263957] pb-4">
          {(
            [
              {
                id: "bugs",
                label: `Bug Reports (${openBugsCount > 0 ? `${openBugsCount} open` : bugReports.length})`,
                icon: Bug,
              },
              {
                id: "survey",
                label: `Pro Survey (${surveyResponses.length})`,
                icon: BarChart3,
              },
              {
                id: "pro-pricing",
                label: "Pro & Promo",
                icon: Tag,
              },
              {
                id: "pro-licenses",
                label: "Lisensi Pro",
                icon: KeyRound,
              },
              { id: "milestone", label: "Milestone Dukungan", icon: ShieldCheck },
              {
                id: "supporters",
                label: `Supporter Wall (${supporters.length})`,
                icon: MessageSquareHeart,
              },
              {
                id: "roadmap",
                label: `Roadmap (${roadmapItems.length})`,
                icon: ListChecks,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-[#2878FF] text-white shadow-[0_6px_18px_-6px_rgba(40,120,255,0.65)]"
                    : "border border-[#263957] bg-[#111D38] text-[#AAB9D4] hover:border-[#31C8FF]/45 hover:text-[#F5F8FF]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6">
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
          {activeTab === "pro-pricing" && <ProPricingManager />}
          {activeTab === "pro-licenses" && <ProLicenseManager />}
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
        </div>
      </main>
    </div>
  );
}
