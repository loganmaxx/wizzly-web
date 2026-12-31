"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Film,
  ImagePlus,
  Info,
  Link2,
  Loader2,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { UI_COPY } from "@/data/translations/uiCopy";
import { getBugReportCopy } from "@/components/bugReportCopy";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SubpageHero } from "@/components/SubpageHero";
import { useSiteLang } from "@/lib/sitePreferences";
import {
  BUG_ATTACHMENTS_BUCKET,
  BUG_MAX_ATTACHMENTS,
  BUG_MAX_IMAGE_BYTES,
  BUG_MAX_VIDEO_BYTES,
  getSupabaseClient,
  type BugAttachmentItem,
  type BugSeverity,
} from "@/lib/supabase";

const TELEGRAM_GROUP_URL = "https://t.me/wizzlyapp";

const ACCEPTED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "video/mp4",
  "video/webm",
]);

const BUG_CATEGORY_IDS = [
  "Dock Pro / Liquid Glass",
  "Notch",
  "Wizzly AI (BYOK)",
  "Widgets",
  "Control Center",
  "Spotlight & Alt+Tab",
  "Wizzly Drop",
  "Installer / Auto-Start",
  "Performance / RAM",
  "Multi-Monitor / HiDPI",
  "Other",
] as const;

const SEVERITY_ORDER: Array<{ id: BugSeverity; dot: string }> = [
  { id: "low", dot: "#10B981" },
  { id: "medium", dot: "#2563EB" },
  { id: "high", dot: "#F59E0B" },
  { id: "critical", dot: "#EF4444" },
];

const APP_VERSION_OPTIONS = [
  `v${WIZZLY_META.version} (.exe)`,
  `v${WIZZLY_META.version} (Microsoft Store)`,
  "v1.0.2",
  "v1.0.1",
  "v1.0.0",
  "v0.1.8",
  "Older / Other",
];

const WINDOWS_VERSION_OPTIONS = [
  "Windows 11 (24H2 / 23H2 / 22H2)",
  "Windows 10 (64-bit)",
  "Other",
];

const LAST_SUBMIT_STORAGE_KEY = "wizzly_last_bug_submit_at";
const SUBMIT_COOLDOWN_MS = 15_000;

interface LocalAttachment {
  id: string;
  file: File;
  previewUrl: string | null;
  isVideo: boolean;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function safeFileName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(0, 60) || "file";
}

function RoundedSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (next: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const currentLabel = options.find((o) => o.value === value)?.label ?? value;

  return (
    <div ref={wrapRef} className="relative">
      <span className="mb-2 block text-[13.5px] font-bold text-[var(--text-primary)]">{label}</span>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border bg-[var(--bg-canvas)] px-3.5 py-2.5 text-left text-[14px] font-semibold text-[var(--text-primary)] transition-all ${
          open
            ? "border-[#1557E6] ring-2 ring-[#1557E6]/15 dark:border-[#FFD24A] dark:ring-[#FFD24A]/15"
            : "border-[var(--band-border)] hover:border-[var(--border-strong)]"
        }`}
      >
        <span className="truncate">{currentLabel}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-2xl border border-[var(--band-border)] bg-[var(--bg-surface)] shadow-[0_18px_44px_-12px_rgba(16,32,74,0.2)] dark:shadow-[0_22px_48px_-10px_rgba(0,0,0,0.65)]">
          <div className="menu-scroll max-h-[224px] overflow-y-auto p-1.5">
            {options.map((opt) => {
              const selected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13.5px] transition-colors ${
                    selected
                      ? "bg-[var(--tint-soft)] font-bold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:bg-[var(--tint-soft)]/60 hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {selected && (
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[#1557E6] dark:text-[#FFD24A]"
                      strokeWidth={2.6}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function BugReportPage() {
  const { lang, setLang } = useSiteLang("en");
  const nav = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;
  const copy = getBugReportCopy(lang);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>(BUG_CATEGORY_IDS[0]);
  const [severity, setSeverity] = useState<BugSeverity>("medium");
  const [appVersion, setAppVersion] = useState<string>(APP_VERSION_OPTIONS[0]);
  const [windowsVersion, setWindowsVersion] = useState<string>(WINDOWS_VERSION_OPTIONS[0]);
  const [description, setDescription] = useState("");
  const [mediaLink, setMediaLink] = useState("");
  const [reporterName, setReporterName] = useState("");
  const [reporterContact, setReporterContact] = useState("");
  const [files, setFiles] = useState<LocalAttachment[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    title: string;
    category: string;
    severity: BugSeverity;
    appVersion: string;
    attachmentCount: number;
  } | null>(null);

  useEffect(() => {
    return () => {
      files.forEach((f) => {
        if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addFiles = (incoming: FileList | File[]) => {
    setErrorMsg(null);
    const list = Array.from(incoming);
    if (list.length === 0) return;

    const next: LocalAttachment[] = [];
    let rejectedMsg: string | null = null;

    for (const file of list) {
      if (files.length + next.length >= BUG_MAX_ATTACHMENTS) {
        rejectedMsg = copy.errMaxFiles;
        break;
      }

      if (!ACCEPTED_MIME_TYPES.has(file.type)) {
        rejectedMsg = `${copy.errBadFormat} (${file.name})`;
        continue;
      }

      const isVideo = file.type.startsWith("video/");
      const maxBytes = isVideo ? BUG_MAX_VIDEO_BYTES : BUG_MAX_IMAGE_BYTES;
      if (file.size > maxBytes) {
        rejectedMsg = isVideo ? copy.errTooLargeVideo : copy.errTooLargeImage;
        continue;
      }

      next.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: isVideo ? null : URL.createObjectURL(file),
        isVideo,
      });
    }

    if (next.length > 0) setFiles((prev) => [...prev, ...next]);
    if (rejectedMsg) setErrorMsg(rejectedMsg);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const clearAllFiles = () => {
    setFiles((prev) => {
      prev.forEach((f) => {
        if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
      });
      return [];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanTitle = title.trim();
    const cleanDesc = description.trim();
    const cleanLink = mediaLink.trim();

    if (cleanTitle.length < 4) {
      setErrorMsg(copy.errTitleShort);
      return;
    }

    if (cleanDesc.length < 10) {
      setErrorMsg(copy.errDescShort);
      return;
    }

    if (cleanLink && !/^https?:\/\//i.test(cleanLink)) {
      setErrorMsg(copy.errBadLink);
      return;
    }

    try {
      const lastSubmit = Number(localStorage.getItem(LAST_SUBMIT_STORAGE_KEY) || "0");
      if (Date.now() - lastSubmit < SUBMIT_COOLDOWN_MS) {
        setErrorMsg(copy.errCooldown);
        return;
      }
    } catch {
      // Ignore storage errors
    }

    setSubmitting(true);
    try {
      const supabase = getSupabaseClient();
      const uploaded: BugAttachmentItem[] = [];

      if (files.length > 0) {
        setUploadingFiles(true);
        const now = new Date();
        const folder = `reports/${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;

        for (const item of files) {
          const unique =
            typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
              ? crypto.randomUUID()
              : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
          const path = `${folder}/${unique}-${safeFileName(item.file.name)}`;

          const { error: uploadError } = await supabase.storage
            .from(BUG_ATTACHMENTS_BUCKET)
            .upload(path, item.file, {
              contentType: item.file.type,
              upsert: false,
            });

          if (uploadError) {
            throw new Error(`${copy.errUploadFailed} (${uploadError.message})`);
          }

          uploaded.push({
            path,
            name: item.file.name,
            type: item.file.type,
            size: item.file.size,
          });
        }
        setUploadingFiles(false);
      }

      const { error } = await supabase.from("wizzly_bug_reports").insert({
        title: cleanTitle,
        description: cleanDesc,
        category,
        severity,
        app_version: appVersion,
        windows_version: windowsVersion,
        reporter_name: reporterName.trim() || null,
        reporter_contact: reporterContact.trim() || null,
        attachments: uploaded,
        media_link: cleanLink || null,
        status: "open",
      });

      if (error) throw error;

      try {
        localStorage.setItem(LAST_SUBMIT_STORAGE_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors
      }

      setSubmittedSummary({
        title: cleanTitle,
        category,
        severity,
        appVersion,
        attachmentCount: uploaded.length + (cleanLink ? 1 : 0),
      });
      setTitle("");
      setDescription("");
      setMediaLink("");
      clearAllFiles();
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      const missingTable =
        msg.toLowerCase().includes("does not exist") ||
        msg.toLowerCase().includes("could not find the table");
      setErrorMsg(missingTable ? copy.errMissingTable : msg || copy.errGeneric);
    } finally {
      setUploadingFiles(false);
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader lang={lang} onSelectLang={setLang} />

      <SubpageHero title={copy.heroTitle} subtitle={copy.heroSub} />

      <main className="mx-auto max-w-[1160px] px-4 pb-16 pt-4 sm:px-6 sm:pt-6">
        {/* Centered Spacious Form Card */}
        <section className="mx-auto mt-2 max-w-[760px]">
          {submittedSummary ? (
            <div className="rounded-[28px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-8 text-center sm:p-11">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-7 w-7" strokeWidth={2.4} />
              </div>
              <h2 className="font-display mt-5 text-[28px] font-bold">
                {copy.successTitle}
              </h2>
              <p className="mx-auto mt-2 max-w-[440px] text-[15.5px] leading-[1.6] text-[var(--text-secondary)]">
                {copy.successBody}
              </p>

              <div className="mx-auto mt-6 max-w-[460px] rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] p-4 text-left">
                <p className="text-[12px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {copy.summaryLabel}
                </p>
                <p className="mt-1 text-[15.5px] font-bold text-[var(--text-primary)]">
                  {submittedSummary.title}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2 text-[12.5px] font-semibold">
                  <span className="rounded-full bg-[var(--tint-soft)] px-2.5 py-0.5">
                    {copy.categories[submittedSummary.category] ?? submittedSummary.category}
                  </span>
                  <span className="rounded-full bg-[var(--tint-soft)] px-2.5 py-0.5 font-mono">
                    {submittedSummary.appVersion}
                  </span>
                  <span className="rounded-full bg-[var(--tint-soft)] px-2.5 py-0.5">
                    {copy.severities[submittedSummary.severity].label}
                  </span>
                  {submittedSummary.attachmentCount > 0 && (
                    <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-emerald-700 dark:text-emerald-300">
                      {submittedSummary.attachmentCount} {copy.attachmentsCount}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmittedSummary(null)}
                  className="tap inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#10204A] px-6 text-[14px] font-bold text-white dark:bg-white dark:text-[#09090B]"
                >
                  {copy.submitAnother}
                </button>
                <Link
                  href="/"
                  className="tap inline-flex h-11 items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-[14px] font-bold text-[var(--text-primary)]"
                >
                  {nav.backHome}
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-[28px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-6 sm:p-9"
            >
              {/* Title */}
              <div>
                <label
                  htmlFor="bug-title"
                  className="mb-2 block text-[13.5px] font-bold text-[var(--text-primary)]"
                >
                  {copy.titleLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="bug-title"
                  type="text"
                  required
                  maxLength={140}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={copy.titlePlaceholder}
                  className="w-full rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 py-3 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
                />
              </div>

              {/* Severity Segmented Row */}
              <div>
                <span className="mb-2 block text-[13.5px] font-bold text-[var(--text-primary)]">
                  {copy.severityLabel}
                </span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SEVERITY_ORDER.map((opt) => {
                    const active = severity === opt.id;
                    const sevMeta = copy.severities[opt.id];
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSeverity(opt.id)}
                        style={{ borderColor: active ? opt.dot : undefined }}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-all ${
                          active
                            ? "bg-[var(--tint-soft)]"
                            : "border-[var(--band-border)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: opt.dot }}
                        />
                        <span className="min-w-0 leading-tight">
                          <span className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                            {sevMeta.label}
                          </span>
                          <span className="block truncate text-[11px] text-[var(--text-muted)]">
                            {sevMeta.sub}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3 Custom Rounded Dropdowns */}
              <div className="grid gap-4 sm:grid-cols-3">
                <RoundedSelect
                  label={copy.areaLabel}
                  value={category}
                  onChange={setCategory}
                  options={BUG_CATEGORY_IDS.map((id) => ({
                    value: id,
                    label: copy.categories[id] ?? id,
                  }))}
                />
                <RoundedSelect
                  label={copy.appVerLabel}
                  value={appVersion}
                  onChange={setAppVersion}
                  options={APP_VERSION_OPTIONS.map((v) => ({
                    value: v,
                    label: v === "Older / Other" ? copy.appVerOlder : v,
                  }))}
                />
                <RoundedSelect
                  label={copy.osLabel}
                  value={windowsVersion}
                  onChange={setWindowsVersion}
                  options={WINDOWS_VERSION_OPTIONS.map((v) => ({
                    value: v,
                    label: v === "Other" ? copy.osOther : v,
                  }))}
                />
              </div>

              {/* Description + memory.log tip */}
              <div>
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="bug-description"
                    className="text-[13.5px] font-bold text-[var(--text-primary)]"
                  >
                    {copy.descLabel} <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[12px] text-[var(--text-muted)]">{copy.descHint}</span>
                </div>
                <textarea
                  id="bug-description"
                  required
                  rows={5}
                  maxLength={2500}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={copy.descPlaceholder}
                  className="w-full resize-y rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 py-3 text-[15px] leading-[1.6] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
                />
                <div className="mt-2.5 flex items-start gap-2.5 rounded-2xl bg-[var(--tint-soft)] px-4 py-3 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1557E6] dark:text-[#FFD24A]" strokeWidth={2.2} />
                  <span>
                    {copy.memTipStart}{" "}
                    <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[12px] font-semibold text-[var(--text-primary)] dark:bg-white/10">
                      %APPDATA%\com.wizzly.app\memory.log
                    </code>{" "}
                    {copy.memTipEnd}
                  </span>
                </div>
              </div>

              {/* Image / Video Attachments Dropzone */}
              <div className="space-y-3 border-t border-[var(--band-border)] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[13.5px] font-bold text-[var(--text-primary)]">
                    {copy.attachLabel}{" "}
                    <span className="font-medium text-[var(--text-muted)]">({copy.optional})</span>
                  </span>
                  <span className="text-[12px] text-[var(--text-muted)]">{copy.attachHint}</span>
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                    addFiles(e.dataTransfer.files);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
                    dragOver
                      ? "border-[#1557E6] bg-[var(--tint-soft)] dark:border-[#FFD24A]"
                      : "border-[var(--band-border)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/png,image/jpeg,image/webp,video/mp4,video/webm"
                    onChange={(e) => {
                      if (e.target.files) addFiles(e.target.files);
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--tint-soft)] text-[#1557E6] dark:text-[#FFD24A]">
                    <ImagePlus className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <p className="mt-2.5 text-[14px] font-bold text-[var(--text-primary)]">
                    {copy.attachCta}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">{copy.attachPrivacy}</p>
                </div>

                {files.length > 0 && (
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {files.map((item) => (
                      <div
                        key={item.id}
                        className="relative flex items-center gap-2.5 overflow-hidden rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] p-2"
                      >
                        {item.previewUrl ? (
                          <img
                            src={item.previewUrl}
                            alt={item.file.name}
                            className="h-12 w-12 shrink-0 rounded-xl object-cover"
                          />
                        ) : (
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--tint-soft)] text-[#1557E6] dark:text-[#FFD24A]">
                            <Film className="h-5 w-5" />
                          </span>
                        )}
                        <div className="min-w-0 flex-1 pr-6">
                          <p className="truncate text-[12.5px] font-bold text-[var(--text-primary)]">
                            {item.file.name}
                          </p>
                          <p className="text-[11px] tabular-nums text-[var(--text-muted)]">
                            {formatBytes(item.file.size)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(item.id);
                          }}
                          aria-label={`Remove ${item.file.name}`}
                          className="absolute right-2 top-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[var(--tint-soft)] text-[var(--text-secondary)] hover:bg-rose-500/15 hover:text-rose-500"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="bug-media-link"
                    className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-secondary)]"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    <span>
                      {copy.mediaLinkLabel} ({copy.optional})
                    </span>
                  </label>
                  <input
                    id="bug-media-link"
                    type="url"
                    maxLength={500}
                    value={mediaLink}
                    onChange={(e) => setMediaLink(e.target.value)}
                    placeholder={copy.mediaLinkPlaceholder}
                    className="w-full rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
                  />
                </div>
              </div>

              {/* Optional Reporter Info */}
              <div className="grid gap-4 border-t border-[var(--band-border)] pt-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bug-name"
                    className="mb-2 block text-[13.5px] font-bold text-[var(--text-primary)]"
                  >
                    {copy.nameLabel}{" "}
                    <span className="font-medium text-[var(--text-muted)]">({copy.optional})</span>
                  </label>
                  <input
                    id="bug-name"
                    type="text"
                    maxLength={80}
                    value={reporterName}
                    onChange={(e) => setReporterName(e.target.value)}
                    placeholder={copy.namePlaceholder}
                    className="w-full rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 py-2.5 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bug-contact"
                    className="mb-2 block text-[13.5px] font-bold text-[var(--text-primary)]"
                  >
                    {copy.contactLabel}{" "}
                    <span className="font-medium text-[var(--text-muted)]">({copy.optional})</span>
                  </label>
                  <input
                    id="bug-contact"
                    type="text"
                    maxLength={120}
                    value={reporterContact}
                    onChange={(e) => setReporterContact(e.target.value)}
                    placeholder={copy.contactPlaceholder}
                    className="w-full rounded-2xl border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 py-2.5 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#1557E6] focus:outline-none focus:ring-2 focus:ring-[#1557E6]/15 dark:focus:border-[#FFD24A] dark:focus:ring-[#FFD24A]/15"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-[13.5px] text-rose-700 dark:text-rose-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Submit Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--band-border)] pt-5">
                <p className="inline-flex items-center gap-2 text-[13px] text-[var(--text-muted)]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{copy.privateHint}</span>
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="tap inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#10204A] px-7 text-[14.5px] font-bold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60 dark:bg-white dark:text-[#09090B]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{uploadingFiles ? copy.uploading : copy.submitting}</span>
                    </>
                  ) : (
                    <>
                      <span>{copy.submitBtn}</span>
                      <Send className="h-4 w-4" strokeWidth={2.3} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Clean 3-Column Quick Help Strip */}
          <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
            <Link
              href="/tutorial/"
              className="group flex flex-col justify-between rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFD24A] text-[#10204A]">
                  <BookOpen className="h-4 w-4" strokeWidth={2.2} />
                </div>
                <h3 className="font-display mt-3.5 text-[16.5px] font-bold text-[var(--text-primary)]">
                  {copy.guideTitle}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                  {copy.guideDesc}
                </p>
              </div>
              <span className="mt-3.5 text-[12.5px] font-bold text-[#1557E6] dark:text-[#FFD24A]">
                {copy.guideAction}
              </span>
            </Link>

            <a
              href={`${WIZZLY_META.githubUrl}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--tint-soft)] text-[var(--text-primary)]">
                  <ExternalLink className="h-4 w-4" strokeWidth={2.2} />
                </div>
                <h3 className="font-display mt-3.5 text-[16.5px] font-bold text-[var(--text-primary)]">
                  {copy.ghTitle}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                  {copy.ghDesc}
                </p>
              </div>
              <span className="mt-3.5 text-[12.5px] font-bold text-[var(--text-secondary)]">
                {copy.ghAction}
              </span>
            </a>

            <a
              href={TELEGRAM_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1557E6] text-white">
                  <Send className="h-4 w-4" strokeWidth={2.2} />
                </div>
                <h3 className="font-display mt-3.5 text-[16.5px] font-bold text-[var(--text-primary)]">
                  {copy.tgTitle}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                  {copy.tgDesc}
                </p>
              </div>
              <span className="mt-3.5 text-[12.5px] font-bold text-[var(--text-secondary)]">
                {copy.tgAction}
              </span>
            </a>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
