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
  Eye,
  EyeOff,
  KeyRound,
  ListChecks,
  Loader2,
  Lock,
  LogOut,
  Menu,
  MessageSquareHeart,
  Moon,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sun,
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
import { useSiteTheme } from "@/lib/sitePreferences";
import { ADMIN_COPY, type AdminLang, type AdminTab } from "@/components/admin/adminI18n";
import { BugReportManager } from "@/components/admin/BugReportManager";
import { MilestoneEditor } from "@/components/admin/MilestoneEditor";
import { ProLicenseManager } from "@/components/admin/ProLicenseManager";
import { ProPricingManager } from "@/components/admin/ProPricingManager";
import { ProSurveyManager } from "@/components/admin/ProSurveyManager";
import { RoadmapManager } from "@/components/admin/RoadmapManager";
import { RevenueManager } from "@/components/admin/RevenueManager";
import { SupporterManager } from "@/components/admin/SupporterManager";

const ADMIN_TAB_STORAGE_KEY = "wizzly_admin_active_tab_v3";
const ADMIN_LANG_STORAGE_KEY = "wizzly_admin_lang_v1";

function LanguageToggle({
  lang,
  onChange,
  label,
}: {
  lang: AdminLang;
  onChange: (next: AdminLang) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex h-9 items-center rounded-full border border-[var(--band-border)] bg-[var(--bg-canvas)] p-1 dark:border-white/10 dark:bg-[#09090B]"
    >
      {(["en", "id"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide transition sm:px-3 ${
              active
                ? "bg-[#10204A] text-white shadow-sm dark:bg-white dark:text-[#09090B]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:text-[#A1A1AA] dark:hover:text-white"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

export function AdminDashboard() {
  const { isDark, toggleTheme } = useSiteTheme();
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const [adminLang, setAdminLang] = useState<AdminLang>("en");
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

  const copy = ADMIN_COPY[adminLang];

  useEffect(() => {
    try {
      const savedTab = sessionStorage.getItem(ADMIN_TAB_STORAGE_KEY) as AdminTab | null;
      if (savedTab && savedTab in ADMIN_COPY.en.tabs) {
        setActiveTab(savedTab);
      }
      const savedLang = localStorage.getItem(ADMIN_LANG_STORAGE_KEY);
      if (savedLang === "en" || savedLang === "id") {
        setAdminLang(savedLang);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const changeLang = (next: AdminLang) => {
    setAdminLang(next);
    try {
      localStorage.setItem(ADMIN_LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
    try {
      sessionStorage.setItem(ADMIN_TAB_STORAGE_KEY, tab);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (!mobileNavOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileNavOpen]);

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
      setAuthError(err instanceof Error ? err.message : copy.login.errorFallback);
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
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-secondary)] dark:bg-[#09090B] dark:text-[#A1A1AA]">
        <Loader2 className="h-6 w-6 animate-spin text-[#1557E6] dark:text-[#FFD24A]" />
      </div>
    );
  }

  if (!user) {
    const isId = adminLang === "id";
    const studioScopes = isId
      ? [
          "Penghasilan Midtrans & Ko-fi + export CSV",
          "Harga promo live & generator License Key",
          "Laporan bug lengkap dengan lampiran media",
        ]
      : [
          "Midtrans & Ko-fi revenue with CSV export",
          "Live promo pricing & License Key generator",
          "Bug reports with private image/video attachments",
        ];

    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-x-clip bg-[var(--bg-canvas)] px-4 py-10 text-[var(--text-primary)] sm:px-6 dark:bg-[#09090B] dark:text-[#FAFAFA]">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 opacity-45 [background-image:radial-gradient(rgba(16,32,74,0.08)_1px,transparent_1px)] [background-size:24px_24px] dark:opacity-35 dark:[background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)]"
        />

        <div className="w-full max-w-[900px] overflow-hidden rounded-[32px] border border-[var(--band-border)] bg-[var(--bg-surface)] shadow-[0_24px_68px_rgba(16,32,74,0.10)] lg:grid lg:grid-cols-[0.92fr_1.08fr] dark:border-white/10 dark:bg-[#111115] dark:shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
          {/* Left Wizzly Brand Panel */}
          <div className="hero-pixel-dots relative hidden flex-col justify-between bg-[#FFD24A] p-9 text-[#10204A] lg:flex">
            <div>
              <img
                src="/images/wizzly-logo-light.png"
                alt="Wizzly"
                width={236}
                height={80}
                className="h-7 w-auto select-none object-contain"
              />

              <span className="mt-10 inline-flex items-center gap-1.5 rounded-full bg-[#10204A] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFD24A]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {copy.login.eyebrow}
              </span>

              <h2 className="font-display mt-4 text-[30px] font-bold leading-[1.12] tracking-[-0.03em] text-[#10204A]">
                {isId ? "Pusat kendali Wizzly v1.1.0" : "Control center for Wizzly v1.1.0"}
              </h2>

              <p className="mt-3 text-[14px] leading-relaxed text-[#10204A]/80">
                {copy.login.desc}
              </p>

              <ul className="mt-7 space-y-2.5 text-[13.5px] font-semibold text-[#10204A]/90">
                {studioScopes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#10204A] text-[#FFD24A]">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-[#10204A]/15 pt-4 text-[12px] font-bold text-[#10204A]/70">
              <span>{isId ? "Workspace privat" : "Private workspace"}</span>
              <span className="font-mono">Supabase Auth · RLS</span>
            </div>
          </div>

          {/* Right Login Form Panel */}
          <div className="p-6 sm:p-9 lg:p-10">
            <div className="flex items-center justify-between gap-2.5">
              <Link
                href="/"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--band-border)] bg-[var(--bg-canvas)] px-3.5 text-[13px] font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] dark:border-white/10 dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-white/20 dark:hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {copy.backToSite}
              </Link>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
                  title={isDark ? "Light Mode" : "Dark Mode"}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--band-border)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition hover:border-[var(--border-strong)] dark:border-white/10 dark:bg-[#09090B] dark:text-[#FAFAFA] dark:hover:border-white/20"
                >
                  {isDark ? (
                    <Sun className="h-4 w-4" strokeWidth={1.8} />
                  ) : (
                    <Moon className="h-4 w-4" strokeWidth={1.8} />
                  )}
                </button>
                <LanguageToggle lang={adminLang} onChange={changeLang} label={copy.languageLabel} />
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3.5 lg:mt-10">
              <WizzlyIcon sizeClass="h-11 w-11 shrink-0 lg:hidden" />
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#1557E6] lg:hidden dark:text-[#FFD24A]">
                  {copy.login.eyebrow}
                </p>
                <h1 className="font-display text-[26px] font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[28px] dark:text-white">
                  {copy.login.title}
                </h1>
              </div>
            </div>

            <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)] lg:hidden dark:text-[#A1A1AA]">
              {copy.login.desc}
            </p>
            <p className="mt-1.5 hidden text-[14px] text-[var(--text-secondary)] lg:block dark:text-[#A1A1AA]">
              {isId
                ? "Masuk dengan akun admin yang terdaftar di Supabase."
                : "Sign in with your authorized Supabase admin account."}
            </p>

            <form onSubmit={handleLogin} className="mt-7 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block text-[13px] font-semibold text-[var(--text-primary)] dark:text-[#E4E4E7]"
                >
                  {copy.login.emailLabel}
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@wizzly.web.id"
                  className="h-12 w-full rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:border-white/10 dark:bg-[#09090B] dark:text-white dark:placeholder:text-[#52525B] dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-[13px] font-semibold text-[var(--text-primary)] dark:text-[#E4E4E7]"
                >
                  {copy.login.passwordLabel}
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-12 w-full rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] pl-4 pr-11 text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:border-white/10 dark:bg-[#09090B] dark:text-white dark:placeholder:text-[#52525B] dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword
                        ? isId
                          ? "Sembunyikan password"
                          : "Hide password"
                        : isId
                          ? "Tampilkan password"
                          : "Show password"
                    }
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-[var(--text-muted)] transition hover:bg-[var(--tint-soft)] hover:text-[var(--text-primary)] dark:text-[#71717A] dark:hover:bg-white/8 dark:hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-[13px] leading-relaxed text-rose-700 dark:text-rose-300"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={signingIn}
                className="tap mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#10204A] px-5 text-[14.5px] font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-[#09090B] dark:hover:bg-[#E4E4E7]"
              >
                {signingIn ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {copy.login.submitting}
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" strokeWidth={2.3} />
                    {copy.login.submit}
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-[12px] text-[var(--text-muted)] dark:text-[#71717A]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>
                {isId
                  ? "Akses dibatasi hanya untuk akun di tabel wizzly_admins."
                  : "Access restricted to accounts listed in wizzly_admins."}
              </span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isAdmin === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-secondary)] dark:bg-[#09090B] dark:text-[#A1A1AA]">
        <Loader2 className="h-6 w-6 animate-spin text-[#1557E6] dark:text-[#FFD24A]" />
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
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] px-4 py-12 text-[var(--text-primary)] dark:bg-[#09090B] dark:text-[#FAFAFA]">
        <div className="w-full max-w-lg rounded-[28px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-7 shadow-[0_24px_68px_rgba(16,32,74,0.10)] sm:p-8 dark:border-white/10 dark:bg-[#111115] dark:shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
          <div className="mb-4 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--band-border)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition dark:border-white/10 dark:bg-[#09090B] dark:text-[#FAFAFA]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <LanguageToggle lang={adminLang} onChange={changeLang} label={copy.languageLabel} />
          </div>
          <div className="flex items-start gap-3 text-amber-600 dark:text-[#FFD24A]">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <h1 className="font-display text-xl font-bold text-[var(--text-primary)] dark:text-white">
              {copy.notAdmin.title}
            </h1>
          </div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--text-secondary)] dark:text-[#A1A1AA]">
            {copy.notAdmin.descPrefix}{" "}
            <span className="font-mono text-[var(--text-primary)] dark:text-white">
              {user.email}
            </span>
            , {copy.notAdmin.descMid}{" "}
            <span className="font-mono text-[#1557E6] dark:text-[#FFD24A]">
              public.wizzly_admins
            </span>
            . {copy.notAdmin.descSuffix}
          </p>

          <div className="mt-4 rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] p-4 dark:border-white/10 dark:bg-[#09090B]">
            <pre className="overflow-x-auto font-mono text-[12px] text-[#1557E6] dark:text-[#FFD24A]">
              {grantSql}
            </pre>
            <button
              type="button"
              onClick={handleCopySql}
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] dark:border-white/10 dark:bg-[#1C1C22] dark:text-white dark:hover:border-[#FFD24A]/50"
            >
              {copiedSql ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                  {copy.notAdmin.copiedSql}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {copy.notAdmin.copySql}
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={refreshData}
              className="tap inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#10204A] px-5 text-xs font-bold text-white transition hover:opacity-90 dark:bg-white dark:text-[#09090B] dark:hover:bg-[#E4E4E7]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {copy.notAdmin.checkAgain}
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--band-border)] px-4 text-xs font-semibold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] dark:border-white/10 dark:text-[#A1A1AA] dark:hover:border-white/20 dark:hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              {copy.signOut}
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
  const milestonePct =
    targetVal > 0 ? Math.min(100, Math.round((raisedVal / targetVal) * 100)) : 0;

  const navGroups: Array<{
    key: "business" | "product" | "community";
    label: string;
    items: Array<{
      id: AdminTab;
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      badge?: string;
      badgeTone?: "default" | "accent" | "warn" | "ok";
    }>;
  }> = [
    {
      key: "business",
      label: copy.groups.business,
      items: [
        {
          id: "revenue",
          label: copy.tabs.revenue.label,
          icon: TrendingUp,
          badge: copy.liveBadge,
          badgeTone: "ok",
        },
        {
          id: "pro-pricing",
          label: copy.tabs["pro-pricing"].label,
          icon: Tag,
          badge: copy.proBadge,
          badgeTone: "accent",
        },
        {
          id: "pro-licenses",
          label: copy.tabs["pro-licenses"].label,
          icon: KeyRound,
        },
      ],
    },
    {
      key: "product",
      label: copy.groups.product,
      items: [
        {
          id: "bugs",
          label: copy.tabs.bugs.label,
          icon: Bug,
          badge: openBugsCount > 0 ? copy.openCount(openBugsCount) : String(bugReports.length),
          badgeTone: openBugsCount > 0 ? "warn" : "default",
        },
        {
          id: "survey",
          label: copy.tabs.survey.label,
          icon: BarChart3,
          badge: String(surveyResponses.length),
        },
        {
          id: "roadmap",
          label: copy.tabs.roadmap.label,
          icon: ListChecks,
          badge: `${roadmapDoneCount}/${roadmapItems.length}`,
          badgeTone: "ok",
        },
      ],
    },
    {
      key: "community",
      label: copy.groups.community,
      items: [
        {
          id: "milestone",
          label: copy.tabs.milestone.label,
          icon: ShieldCheck,
          badge: `$${formatUsdAmount(raisedVal)}`,
        },
        {
          id: "supporters",
          label: copy.tabs.supporters.label,
          icon: MessageSquareHeart,
          badge: String(publishedCount),
        },
      ],
    },
  ];

  const activeMeta = copy.tabs[activeTab];
  const activeGroupLabel = copy.groups[activeMeta.groupKey];

  const kpiCards = [
    {
      id: "bugs" as AdminTab,
      label: copy.kpi.openBugs,
      value: String(openBugsCount),
      sub: copy.kpi.openBugsSub(bugReports.length),
      tone: openBugsCount > 0 ? "text-amber-600 dark:text-[#FFD24A]" : "text-[#10204A] dark:text-white",
      dot: openBugsCount > 0 ? "bg-amber-500" : "bg-emerald-500",
    },
    {
      id: "survey" as AdminTab,
      label: copy.kpi.surveys,
      value: String(surveyResponses.length),
      sub: copy.kpi.surveysSub,
      tone: "text-[#10204A] dark:text-white",
      dot: "bg-[#1557E6] dark:bg-[#3B82F6]",
    },
    {
      id: "roadmap" as AdminTab,
      label: copy.kpi.roadmap,
      value: `${roadmapItems.length > 0 ? Math.round((roadmapDoneCount / roadmapItems.length) * 100) : 0}%`,
      sub: copy.kpi.roadmapSub(roadmapDoneCount, roadmapItems.length),
      tone: "text-[#10204A] dark:text-white",
      dot: "bg-emerald-500",
    },
    {
      id: "milestone" as AdminTab,
      label: copy.kpi.milestone,
      value: `$${formatUsdAmount(raisedVal)}`,
      sub: `${copy.kpi.milestoneSub(formatUsdAmount(targetVal))} (${milestonePct}%)`,
      tone: "text-[#10204A] dark:text-white",
      dot: "bg-[#FFD24A]",
    },
  ];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between gap-2 border-b border-[var(--band-border)] px-5 dark:border-white/[0.08]">
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-85">
          <WizzlyLogo heightClass="h-6" />
          <span className="rounded-full bg-[#FFD24A] px-2 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#10204A]">
            {copy.brandBadge}
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="cursor-pointer rounded-full p-1.5 text-[var(--text-secondary)] hover:bg-[var(--tint-soft)] hover:text-[var(--text-primary)] lg:hidden dark:text-[#A1A1AA] dark:hover:bg-white/10 dark:hover:text-white"
          aria-label={copy.closeNav}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {navGroups.map((group) => (
          <div key={group.key}>
            <p className="px-3.5 pb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-muted)] dark:text-[#71717A]">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const badgeClass =
                  item.badgeTone === "warn"
                    ? "bg-rose-500/12 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300"
                    : item.badgeTone === "ok"
                      ? "bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : item.badgeTone === "accent"
                        ? "bg-[#FFD24A]/35 text-[#92400E] dark:bg-[#FFD24A]/20 dark:text-[#FFD24A]"
                        : "bg-[var(--tint-soft)] text-[var(--text-secondary)] dark:bg-white/[0.06] dark:text-[#A1A1AA]";

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-left text-[13.5px] font-semibold transition ${
                      isActive
                        ? "bg-[#10204A] text-white shadow-[0_8px_20px_-8px_rgba(16,32,74,0.45)] dark:bg-white dark:text-[#09090B] dark:shadow-none"
                        : "text-[#5A6785] hover:bg-[#EFF2F8] hover:text-[#10204A] dark:text-[#A1A1AA] dark:hover:bg-white/[0.07] dark:hover:text-white"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive
                            ? "text-[#FFD24A] dark:text-[#09090B]"
                            : "text-[#8894B0] dark:text-[#71717A]"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-bold ${
                          isActive
                            ? "bg-white/18 text-white dark:bg-[#09090B]/12 dark:text-[#09090B]"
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

      {/* Footer Links & User */}
      <div className="space-y-2.5 border-t border-[var(--band-border)] px-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3.5 dark:border-white/[0.08]">
        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/pro"
            target="_blank"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[var(--band-border)] bg-[#F6F7FB] px-2.5 text-[12px] font-bold text-[#1557E6] transition hover:border-[#1557E6]/35 dark:border-white/10 dark:bg-[#16161C] dark:text-[#FFD24A] dark:hover:border-[#FFD24A]/40"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {copy.openPro}
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[var(--band-border)] bg-[#F6F7FB] px-2.5 text-[12px] font-semibold text-[#5A6785] transition hover:text-[#10204A] dark:border-white/10 dark:bg-[#16161C] dark:text-[#A1A1AA] dark:hover:text-white"
          >
            {copy.viewSite}
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--band-border)] bg-[#F6F7FB] px-3 py-2.5 dark:border-white/[0.08] dark:bg-[#111115]">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1557E6] text-xs font-black text-white dark:bg-[#FFD24A] dark:text-[#10204A]">
              {(user.email ?? "A").slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <div className="text-[10.5px] font-semibold text-[var(--text-muted)] dark:text-[#71717A]">
                {copy.accountRole}
              </div>
              <div className="truncate font-mono text-[11.5px] font-semibold text-[#10204A] dark:text-[#E4E4E7]">
                {user.email}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            title={copy.signOut}
            aria-label={copy.signOut}
            className="shrink-0 cursor-pointer rounded-xl border border-[var(--band-border)] bg-white p-2 text-[#5A6785] transition hover:border-rose-500/40 hover:text-rose-600 dark:border-white/10 dark:bg-[#1A1A21] dark:text-[#A1A1AA] dark:hover:text-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F7FB] text-[#10204A] lg:flex dark:bg-[#09090B] dark:text-[#FAFAFA]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-[258px] lg:shrink-0 lg:border-r lg:border-[var(--band-border)] lg:bg-white dark:lg:border-white/[0.08] dark:lg:bg-[#0D0D11]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-[var(--band-border)] bg-white shadow-2xl dark:border-white/[0.08] dark:bg-[#0D0D11]">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Sticky Topbar */}
        <header className="sticky top-0 z-30 border-b border-[var(--band-border)] bg-[#F6F7FB]/88 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#09090B]/88">
          <div className="mx-auto flex h-14 max-w-[1260px] items-center justify-between gap-2 px-3.5 sm:h-16 sm:gap-2.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--band-border)] bg-white text-[#10204A] transition hover:border-[var(--border-strong)] lg:hidden dark:border-white/10 dark:bg-[#111115] dark:text-[#FAFAFA]"
                aria-label={copy.openMenu}
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <p className="hidden text-[11px] font-bold uppercase tracking-[0.08em] text-[#5A6785] sm:block dark:text-[#71717A]">
                  {activeGroupLabel}
                </p>
                <h1 className="font-display truncate text-[15px] font-extrabold tracking-[-0.025em] text-[#10204A] sm:text-xl dark:text-white">
                  {activeMeta.title}
                </h1>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to Light theme" : "Switch to Dark theme"}
                title={isDark ? "Light Mode" : "Dark Mode"}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--band-border)] bg-white text-[#10204A] transition hover:border-[var(--border-strong)] dark:border-white/10 dark:bg-[#111115] dark:text-[#FAFAFA]"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" strokeWidth={1.9} />
                ) : (
                  <Moon className="h-4 w-4" strokeWidth={1.9} />
                )}
              </button>
              <LanguageToggle lang={adminLang} onChange={changeLang} label={copy.languageLabel} />
              <button
                type="button"
                onClick={refreshData}
                disabled={loadingData}
                title={copy.refresh}
                aria-label={copy.refresh}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--band-border)] bg-white text-[12.5px] font-bold text-[#10204A] transition hover:border-[var(--border-strong)] disabled:opacity-60 sm:w-auto sm:px-3.5 dark:border-white/10 dark:bg-[#111115] dark:text-[#FAFAFA]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loadingData ? "animate-spin text-[#1557E6] dark:text-[#FFD24A]" : ""}`}
                />
                <span className="hidden sm:inline">{copy.refresh}</span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1260px] flex-1 px-3.5 pb-[calc(5.75rem+env(safe-area-inset-bottom))] pt-4 sm:px-6 sm:pt-5 lg:px-8 lg:py-7">
          {activeTab !== "revenue" && (
            <>
              <p className="max-w-3xl text-[13px] leading-relaxed text-[#5A6785] sm:text-[14px] dark:text-[#A1A1AA]">
                {activeMeta.desc}
              </p>

              {/* At-a-glance KPI strip */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3 lg:grid-cols-4">
                {kpiCards.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => selectTab(card.id)}
                    className="group flex cursor-pointer flex-col items-start rounded-[20px] border border-[var(--band-border)] bg-white p-3.5 text-left transition hover:-translate-y-0.5 hover:border-[var(--border-strong)] sm:rounded-[24px] sm:p-4 dark:border-white/[0.09] dark:bg-[#111115] dark:hover:border-white/20"
                  >
                    <span className="flex w-full items-center gap-2 text-[11.5px] font-semibold text-[#5A6785] sm:text-[12px] dark:text-[#A1A1AA]">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${card.dot}`} aria-hidden="true" />
                      <span className="truncate">{card.label}</span>
                    </span>
                    <span
                      className={`font-display mt-2 text-xl font-extrabold tracking-[-0.03em] tabular-nums sm:text-2xl ${card.tone}`}
                    >
                      {card.value}
                    </span>
                    <span className="mt-0.5 w-full truncate text-[11.5px] text-[#8894B0] sm:text-[12px] dark:text-[#71717A]">
                      {card.sub}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Active Manager Content */}
          <div className={activeTab === "revenue" ? "" : "mt-6"}>
            {activeTab === "revenue" && <RevenueManager lang={adminLang} />}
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
            {activeTab === "roadmap" && (
              <RoadmapManager items={roadmapItems} onRefresh={refreshData} />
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
          </div>
        </main>

        {/* Mobile Bottom Navigation Bar */}
        <nav
          aria-label="Mobile admin navigation"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--band-border)] bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-xl lg:hidden dark:border-white/[0.08] dark:bg-[#0D0D11]/95"
        >
          <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
            {(
              [
                { id: "revenue", label: copy.tabs.revenue.label, icon: TrendingUp },
                { id: "pro-pricing", label: copy.tabs["pro-pricing"].label, icon: Tag },
                {
                  id: "bugs",
                  label: copy.tabs.bugs.label,
                  icon: Bug,
                  badge: openBugsCount > 0 ? openBugsCount : undefined,
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`relative flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-bold transition ${
                    isActive
                      ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                      : "text-[#5A6785] dark:text-[#A1A1AA]"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span className="max-w-full truncate">{item.label}</span>
                  {"badge" in item && item.badge !== undefined && (
                    <span className="absolute right-3 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 font-mono text-[9.5px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-bold transition ${
                activeTab !== "revenue" && activeTab !== "pro-pricing" && activeTab !== "bugs"
                  ? "bg-[#10204A] text-white dark:bg-white dark:text-[#09090B]"
                  : "text-[#5A6785] dark:text-[#A1A1AA]"
              }`}
            >
              <Menu className="h-4.5 w-4.5" />
              <span>{copy.more}</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
