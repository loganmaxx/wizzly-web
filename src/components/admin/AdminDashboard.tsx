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
      className="inline-flex h-9 items-center rounded-xl border border-white/10 bg-[#0E172E] p-1"
    >
      {(["en", "id"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide transition ${
              active
                ? "bg-[#2F7BFF] text-white shadow-sm"
                : "text-[#9FB0CC] hover:text-white"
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
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
      <div className="flex min-h-screen items-center justify-center bg-[#070D1D] text-[#9FB0CC]">
        <Loader2 className="h-6 w-6 animate-spin text-[#38BDF8]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative flex min-h-screen items-start justify-center bg-[#070D1D] px-4 pb-12 pt-10 text-[#F1F5FD] sm:items-center sm:py-12">
        <div className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px]" />
        <div
          className="bg-architectural-grid pointer-events-none fixed inset-0 -z-10 opacity-60"
          aria-hidden="true"
        />

        <div className="surface-card w-full max-w-md rounded-3xl p-7 sm:p-9">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#9FB0CC] transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              {copy.backToSite}
            </Link>
            <LanguageToggle lang={adminLang} onChange={changeLang} label={copy.languageLabel} />
          </div>

          <div className="mt-7 flex items-center gap-3.5">
            <WizzlyIcon sizeClass="h-11 w-11 shrink-0" />
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8]">
                {copy.login.eyebrow}
              </p>
              <h1 className="font-display text-2xl font-bold tracking-[-0.03em] text-white">
                {copy.login.title}
              </h1>
            </div>
          </div>

          <p className="mt-3 text-[13.5px] leading-relaxed text-[#9FB0CC]">
            {copy.login.desc}
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[13px] font-medium text-[#E2E8F5]"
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
                className="h-11 w-full rounded-xl border border-white/10 bg-[#070D1D] px-3.5 text-sm text-white placeholder:text-[#64748B] transition focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/20"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-[13px] font-medium text-[#E2E8F5]"
              >
                {copy.login.passwordLabel}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-white/10 bg-[#070D1D] px-3.5 text-sm text-white placeholder:text-[#64748B] transition focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/20"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-[13px] text-rose-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="wizzly-btn-primary flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition active:scale-[0.99] disabled:opacity-60"
            >
              {signingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {copy.login.submitting}
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  {copy.login.submit}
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
      <div className="flex min-h-screen items-center justify-center bg-[#070D1D] text-[#9FB0CC]">
        <Loader2 className="h-6 w-6 animate-spin text-[#38BDF8]" />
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
      <div className="flex min-h-screen items-center justify-center bg-[#070D1D] px-4 py-12 text-[#F1F5FD]">
        <div className="surface-card w-full max-w-lg rounded-3xl p-7 sm:p-8">
          <div className="mb-4 flex justify-end">
            <LanguageToggle lang={adminLang} onChange={changeLang} label={copy.languageLabel} />
          </div>
          <div className="flex items-start gap-3 text-amber-400">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <h1 className="font-display text-xl font-bold text-white">{copy.notAdmin.title}</h1>
          </div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#9FB0CC]">
            {copy.notAdmin.descPrefix}{" "}
            <span className="font-mono text-white">{user.email}</span>, {copy.notAdmin.descMid}{" "}
            <span className="font-mono text-[#38BDF8]">public.wizzly_admins</span>.{" "}
            {copy.notAdmin.descSuffix}
          </p>

          <div className="mt-4 rounded-2xl border border-white/10 bg-[#070D1D] p-4">
            <pre className="overflow-x-auto font-mono text-[12px] text-[#38BDF8]">{grantSql}</pre>
            <button
              type="button"
              onClick={handleCopySql}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#172442] px-3 py-1.5 text-xs font-medium text-white transition hover:border-[#38BDF8]/50"
            >
              {copiedSql ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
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
              className="wizzly-btn-primary inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {copy.notAdmin.checkAgain}
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/10 px-4 text-xs font-medium text-[#9FB0CC] transition hover:text-white"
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
      tone: openBugsCount > 0 ? "text-amber-300" : "text-white",
      dot: openBugsCount > 0 ? "bg-amber-400" : "bg-emerald-400",
    },
    {
      id: "survey" as AdminTab,
      label: copy.kpi.surveys,
      value: String(surveyResponses.length),
      sub: copy.kpi.surveysSub,
      tone: "text-white",
      dot: "bg-[#38BDF8]",
    },
    {
      id: "roadmap" as AdminTab,
      label: copy.kpi.roadmap,
      value: `${roadmapItems.length > 0 ? Math.round((roadmapDoneCount / roadmapItems.length) * 100) : 0}%`,
      sub: copy.kpi.roadmapSub(roadmapDoneCount, roadmapItems.length),
      tone: "text-white",
      dot: "bg-emerald-400",
    },
    {
      id: "milestone" as AdminTab,
      label: copy.kpi.milestone,
      value: `$${formatUsdAmount(raisedVal)}`,
      sub: `${copy.kpi.milestoneSub(formatUsdAmount(targetVal))} (${milestonePct}%)`,
      tone: "text-white",
      dot: "bg-[#2F7BFF]",
    },
  ];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between gap-2 border-b border-white/[0.08] px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <WizzlyLogo forceDark heightClass="h-6" />
          <span className="rounded-md bg-[#2F7BFF]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#60A5FA]">
            {copy.brandBadge}
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="rounded-lg p-1.5 text-[#9FB0CC] hover:bg-white/10 hover:text-white lg:hidden"
          aria-label={copy.closeNav}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {navGroups.map((group) => (
          <div key={group.key}>
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const badgeClass =
                  item.badgeTone === "warn"
                    ? "bg-amber-400/15 text-amber-300"
                    : item.badgeTone === "ok"
                      ? "bg-emerald-400/15 text-emerald-300"
                      : item.badgeTone === "accent"
                        ? "bg-[#38BDF8]/15 text-[#38BDF8]"
                        : "bg-white/[0.06] text-[#9FB0CC]";

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[13.5px] font-medium transition ${
                      isActive
                        ? "bg-[#2F7BFF] text-white shadow-[0_8px_24px_-10px_rgba(47,123,255,0.8)]"
                        : "text-[#B5C4DC] hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-[#7B92BA]"}`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                          isActive ? "bg-white/20 text-white" : badgeClass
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
      <div className="space-y-2.5 border-t border-white/[0.08] p-3.5">
        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/pro"
            target="_blank"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#0E172E] px-2.5 text-[12px] font-semibold text-[#38BDF8] transition hover:border-[#38BDF8]/40 hover:bg-[#172442]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {copy.openPro}
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#0E172E] px-2.5 text-[12px] font-medium text-[#CBD5E1] transition hover:border-white/25 hover:text-white"
          >
            {copy.viewSite}
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#070D1D] px-3 py-2.5">
          <div className="min-w-0">
            <div className="text-[10.5px] font-medium text-[#64748B]">{copy.accountRole}</div>
            <div className="truncate font-mono text-[11.5px] text-[#E2E8F0]">{user.email}</div>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            title={copy.signOut}
            aria-label={copy.signOut}
            className="shrink-0 rounded-lg border border-white/10 bg-[#0E172E] p-2 text-[#9FB0CC] transition hover:border-rose-500/40 hover:text-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#070D1D] text-[#F1F5FD] lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0 lg:border-r lg:border-white/[0.08] lg:bg-[#0A1122]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-white/[0.08] bg-[#0A1122] shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Sticky Topbar */}
        <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#070D1D]/90 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2.5 px-4 sm:h-16 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0E172E] text-[#E2E8F0] transition hover:border-[#38BDF8]/40 lg:hidden"
                aria-label={copy.openMenu}
              >
                <Menu className="h-4.5 w-4.5" />
              </button>
              <div className="min-w-0">
                <p className="hidden text-[11px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8] sm:block">
                  {activeGroupLabel}
                </p>
                <h1 className="font-display truncate text-base font-bold tracking-[-0.025em] text-white sm:text-xl">
                  {activeMeta.title}
                </h1>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <LanguageToggle lang={adminLang} onChange={changeLang} label={copy.languageLabel} />
              <button
                type="button"
                onClick={refreshData}
                disabled={loadingData}
                title={copy.refresh}
                aria-label={copy.refresh}
                className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#0E172E] text-[13px] font-medium text-[#E2E8F0] transition hover:border-[#38BDF8]/40 hover:text-white disabled:opacity-60 sm:w-auto sm:px-3"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loadingData ? "animate-spin text-[#38BDF8]" : ""}`}
                />
                <span className="hidden sm:inline">{copy.refresh}</span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-5 sm:px-6 lg:px-8 lg:py-8">
          <p className="max-w-3xl text-[13.5px] leading-relaxed text-[#9FB0CC] sm:text-[14px]">
            {activeMeta.desc}
          </p>

          {/* At-a-glance KPI strip (hidden on Revenue tab so it focuses purely on revenue metrics) */}
          {activeTab !== "revenue" && (
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3 lg:grid-cols-4">
              {kpiCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => selectTab(card.id)}
                  className="surface-card group flex flex-col items-start rounded-2xl p-3.5 text-left transition active:scale-[0.98] hover:border-[#38BDF8]/35 sm:p-4"
                >
                  <span className="flex items-center gap-2 text-[11.5px] font-medium text-[#9FB0CC] sm:text-[12px]">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${card.dot}`} aria-hidden="true" />
                    <span className="truncate">{card.label}</span>
                  </span>
                  <span
                    className={`mt-1.5 font-display text-xl font-bold tracking-[-0.03em] tabular-nums sm:mt-2 sm:text-2xl ${card.tone}`}
                  >
                    {card.value}
                  </span>
                  <span className="mt-0.5 truncate text-[11.5px] text-[#7688A8] sm:mt-1 sm:text-[12px]">
                    {card.sub}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Active Manager Content */}
          <div className="mt-6">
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
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#0A1122]/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden"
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
                  className={`relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-semibold transition ${
                    isActive
                      ? "bg-[#2F7BFF]/18 text-[#60A5FA]"
                      : "text-[#9FB0CC] active:bg-white/[0.06]"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span className="max-w-full truncate">{item.label}</span>
                  {"badge" in item && item.badge !== undefined && (
                    <span className="absolute right-3 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 font-mono text-[9.5px] font-bold text-[#070D1D]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-semibold text-[#9FB0CC] transition active:bg-white/[0.06]"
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
