"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  ImagePlus,
  Loader2,
  Mail,
  MessageSquareHeart,
  Send,
  Trash2,
  Wrench,
} from "lucide-react";
import {
  SUPPORTER_WALL_ITEMS,
  WIZZLY_META,
  type CoffeeTier,
  type DonationChannel,
  type Lang,
  type SupporterFeatureStatus,
  type SupporterWallItem,
} from "@/data/wizzlyData";
import { tr, type LocalizedString } from "@/lib/i18n";
import { PAYPAL_DONATION_ENABLED } from "@/lib/paymentChannels";

const LOCAL_SUBMISSIONS_KEY = "wizzly_donor_submissions_v1";
const MAX_PROOF_BYTES = 4 * 1024 * 1024;

interface LocalPendingSubmission extends SupporterWallItem {
  pendingLocal: true;
}

const CHANNEL_LABELS: Record<DonationChannel, LocalizedString> = {
  qris: { id: "QRIS", en: "QRIS" },
  paypal: { id: "PayPal", en: "PayPal" },
  binance: { id: "Binance Pay", en: "Binance Pay" },
  feedback: { id: "Ucapan / Request", en: "Note / Request" },
};

const FEATURE_AREAS = ["Notch", "Dock", "Widgets", "Spotlight", "Other"] as const;

const STATUS_BADGE_MAP: Record<
  SupporterFeatureStatus,
  { label: LocalizedString; className: string }
> = {
  reviewing: {
    label: { id: "Ditinjau", en: "Reviewing" },
    className:
      "border-zinc-400/40 bg-zinc-500/10 text-zinc-700 dark:border-zinc-500/30 dark:bg-zinc-500/15 dark:text-zinc-300",
  },
  planned: {
    label: { id: "Direncanakan", en: "Planned" },
    className:
      "border-[#1557E6]/35 bg-[#1557E6]/10 text-[#1557E6] dark:border-[#7CB8FF]/30 dark:bg-[#7CB8FF]/12 dark:text-[#7CB8FF]",
  },
  "in-progress": {
    label: { id: "Dikerjakan", en: "In Progress" },
    className:
      "border-[#C78318]/35 bg-[#C78318]/12 text-[#9B620E] dark:border-[#FFBD59]/35 dark:bg-[#FFBD59]/15 dark:text-[#FFBD59]",
  },
  shipped: {
    label: { id: "Rilis", en: "Shipped" },
    className:
      "border-[#159B68]/35 bg-[#159B68]/12 text-[#159B68] dark:border-[#38D996]/35 dark:bg-[#38D996]/15 dark:text-[#38D996]",
  },
};

function TelegramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function DiscordIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

interface BuildMessageParams {
  lang: Lang;
  name: string;
  channel: DonationChannel;
  amount: string;
  message: string;
  featureArea: string;
  featureRequest: string;
  replyContact: string;
  hasProofFile: boolean;
}

function buildDonorMessageText({
  lang,
  name,
  channel,
  amount,
  message,
  featureArea,
  featureRequest,
  replyContact,
  hasProofFile,
}: BuildMessageParams): string {
  const displayName = name.trim() || (lang === "id" ? "Anonim" : "Anonymous");
  const channelLabel = tr(CHANNEL_LABELS[channel], lang);
  const lines = [
    lang === "id" ? "Halo Adrian (Wizzly)," : "Hi Adrian (Wizzly),",
    `${lang === "id" ? "Nama" : "Name"}: ${displayName}`,
    `${lang === "id" ? "Metode" : "Channel"}: ${channelLabel}${amount.trim() ? ` (${amount.trim()})` : ""}`,
  ];
  if (message.trim()) {
    lines.push(`${lang === "id" ? "Ucapan" : "Message"}: ${message.trim()}`);
  }
  if (featureRequest.trim()) {
    lines.push(
      `${lang === "id" ? "Request Fitur" : "Feature Request"} [${featureArea}]: ${featureRequest.trim()}`
    );
  }
  if (replyContact.trim()) {
    lines.push(`${lang === "id" ? "Kontak Balasan" : "Reply Contact"}: ${replyContact.trim()}`);
  }
  if (hasProofFile) {
    lines.push(
      lang === "id"
        ? "(Saya punya screenshot bukti transfer untuk dilampirkan di chat ini)"
        : "(I have a transfer screenshot ready to attach in this chat)"
    );
  }
  return lines.join("\n");
}

function useCopyStatus() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = (key: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };

  return { copiedKey, copy };
}

export function DirectContactStrip({
  lang,
  compact = false,
  prefillText,
}: {
  lang: Lang;
  compact?: boolean;
  prefillText?: string;
}) {
  const { copiedKey, copy } = useCopyStatus();
  const { telegramHandle, telegramUrl, email, discordUsername } = WIZZLY_META.donation.contact;

  const defaultText =
    prefillText ??
    (lang === "id"
      ? "Halo Adrian, saya mau kirim bukti donasi / ucapan / request fitur untuk Wizzly:"
      : "Hi Adrian, I'd like to share a donation proof / note / feature request for Wizzly:");

  const telegramHref = `${telegramUrl}?text=${encodeURIComponent(defaultText)}`;
  const emailHref = `mailto:${email}?subject=${encodeURIComponent(
    lang === "id" ? "Donasi & Masukan Wizzly" : "Wizzly Donation & Feedback"
  )}&body=${encodeURIComponent(defaultText)}`;

  return (
    <div className={compact ? "grid grid-cols-3 gap-2" : "grid gap-2.5 sm:grid-cols-3"}>
      <a
        href={telegramHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-2 rounded-xl border border-[#1e96fc]/25 bg-[#1e96fc]/10 px-3 py-2 text-left transition hover:border-[#1e96fc]/50 dark:border-[#7CB8FF]/25 dark:bg-[#7CB8FF]/10"
      >
        <div className="min-w-0">
          <span className="flex items-center gap-1.5 text-[13px] font-bold text-[var(--text-primary)]">
            <TelegramIcon className="h-3.5 w-3.5 shrink-0 text-[#1e96fc] dark:text-[#7CB8FF]" />
            Telegram
          </span>
          <span className="mt-0.5 block truncate font-mono text-[13px] text-[#1272c8] dark:text-[#7dd3fc]">
            {telegramHandle}
          </span>
        </div>
        {!compact && <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" />}
      </a>

      <button
        type="button"
        onClick={() =>
          copy(
            "discord",
            prefillText ? `Discord: ${discordUsername}\n\n${prefillText}` : discordUsername
          )
        }
        className="group flex items-center justify-between gap-2 rounded-xl border border-[#9b5cff]/25 bg-[#9b5cff]/10 px-3 py-2 text-left transition hover:border-[#9b5cff]/50 dark:border-[#c084fc]/25 dark:bg-[#c084fc]/10"
      >
        <div className="min-w-0">
          <span className="flex items-center gap-1.5 text-[13px] font-bold text-[var(--text-primary)]">
            <DiscordIcon className="h-3.5 w-3.5 shrink-0 text-[#8b5cf6] dark:text-[#c084fc]" />
            Discord
          </span>
          <span className="mt-0.5 block truncate font-mono text-[13px] text-[#6d28d9] dark:text-[#e9d5ff]">
            {copiedKey === "discord"
              ? lang === "id"
                ? "Disalin"
                : "Copied"
              : discordUsername}
          </span>
        </div>
        {!compact &&
          (copiedKey === "discord" ? (
            <Check className="h-3.5 w-3.5 shrink-0 text-[#22c55e]" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0 opacity-60" />
          ))}
      </button>

      <a
        href={emailHref}
        className="group flex items-center justify-between gap-2 rounded-xl border border-amber-500/25 bg-amber-400/12 px-3 py-2 text-left transition hover:border-amber-500/50 dark:border-amber-400/25 dark:bg-amber-400/10"
      >
        <div className="min-w-0">
          <span className="flex items-center gap-1.5 text-[13px] font-bold text-[var(--text-primary)]">
            <Mail className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
            Email
          </span>
          <span className="mt-0.5 block truncate font-mono text-[13px] text-amber-800 dark:text-amber-200">
            {email}
          </span>
        </div>
        {!compact && <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" />}
      </a>
    </div>
  );
}

interface DonorConnectPanelProps {
  lang: Lang;
  selectedTier: CoffeeTier;
  supporters?: SupporterWallItem[];
  formOpen?: boolean;
  onToggleForm?: () => void;
}

export function DonorConnectPanel({
  lang,
  selectedTier,
  supporters,
  formOpen = false,
  onToggleForm,
}: DonorConnectPanelProps) {
  const [name, setName] = useState("");
  const [channel, setChannel] = useState<DonationChannel>(
    PAYPAL_DONATION_ENABLED ? "paypal" : lang === "id" ? "qris" : "binance"
  );
  const [customAmount, setCustomAmount] = useState("");
  const [message, setMessage] = useState("");
  const [featureArea, setFeatureArea] = useState<string>("Notch");
  const [featureRequest, setFeatureRequest] = useState("");
  const [replyContact, setReplyContact] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofPreviewUrl, setProofPreviewUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showStandardFallback, setShowStandardFallback] = useState(false);
  const [localSubmissions, setLocalSubmissions] = useState<LocalPendingSubmission[]>([]);
  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { copiedKey, copy } = useCopyStatus();

  const defaultAmountText =
    channel === "qris"
      ? selectedTier.idrText
      : channel === "feedback"
        ? ""
        : selectedTier.usdText;

  const effectiveAmount = customAmount.trim() || defaultAmountText;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LocalPendingSubmission[];
        if (Array.isArray(parsed)) {
          setLocalSubmissions(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    return () => {
      if (proofPreviewUrl) {
        URL.revokeObjectURL(proofPreviewUrl);
      }
    };
  }, [proofPreviewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMsg(
        lang === "id"
          ? "File bukti harus berupa gambar (PNG, JPG, atau WebP)."
          : "Proof file must be an image (PNG, JPG, or WebP)."
      );
      return;
    }

    if (file.size > MAX_PROOF_BYTES) {
      setErrorMsg(
        lang === "id"
          ? "Ukuran gambar maksimal 4 MB. Jika lebih besar, kirim langsung lewat Telegram @ntpsbl."
          : "Maximum image size is 4 MB. For larger screenshots, send via Telegram @ntpsbl."
      );
      return;
    }

    setErrorMsg(null);
    if (proofPreviewUrl) URL.revokeObjectURL(proofPreviewUrl);
    setProofFile(file);
    setProofPreviewUrl(URL.createObjectURL(file));
  };

  const clearProofFile = () => {
    if (proofPreviewUrl) URL.revokeObjectURL(proofPreviewUrl);
    setProofFile(null);
    setProofPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formattedMessage = buildDonorMessageText({
    lang,
    name,
    channel,
    amount: effectiveAmount,
    message,
    featureArea,
    featureRequest,
    replyContact,
    hasProofFile: Boolean(proofFile),
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setShowStandardFallback(false);

    if (!message.trim() && !featureRequest.trim() && !proofFile) {
      setErrorMsg(
        lang === "id"
          ? "Tulis ucapan, request fitur, atau lampirkan bukti transfer terlebih dahulu."
          : "Please enter a note, feature request, or attach a donation proof first."
      );
      return;
    }

    setSubmitting(true);
    setSubmitState("idle");

    const subjectText = `[Wizzly Support] ${name.trim() || "Supporter"} • ${
      CHANNEL_LABELS[channel].en
    }${effectiveAmount ? ` (${effectiveAmount})` : ""}`;

    const formData = new FormData();
    formData.set("name", name.trim() || (lang === "id" ? "Anonim" : "Anonymous"));
    formData.set("channel", tr(CHANNEL_LABELS[channel], lang));
    formData.set("amount", effectiveAmount || "-");
    formData.set("message", message.trim() || "-");
    formData.set("feature_area", featureRequest.trim() ? featureArea : "-");
    formData.set("feature_request", featureRequest.trim() || "-");
    formData.set("reply_contact", replyContact.trim() || "-");
    formData.set("_subject", subjectText);
    formData.set("_template", "table");
    formData.set("_captcha", "false");
    formData.set("_honey", "");
    if (typeof window !== "undefined") {
      formData.set("_url", window.location.href);
    }

    if (proofFile) {
      formData.set("attachment", proofFile, proofFile.name);
    }

    try {
      const response = await fetch(WIZZLY_META.donation.contact.formSubmitEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const result = (await response.json().catch(() => null)) as
        | { success?: boolean | string; message?: string }
        | null;

      const ok =
        response.ok &&
        result !== null &&
        (result.success === true || result.success === "true");

      if (!ok) {
        throw new Error(result?.message || `HTTP ${response.status}`);
      }

      const newEntry: LocalPendingSubmission = {
        id: `local-${Date.now()}`,
        name: name.trim() || (lang === "id" ? "Anonim" : "Anonymous"),
        tierLabel:
          channel === "feedback"
            ? { id: "Feedback", en: "Feedback" }
            : selectedTier.label,
        amountText: effectiveAmount || undefined,
        channel,
        date: new Date().toISOString().slice(0, 10),
        message:
          message.trim() ||
          (lang === "id"
            ? "Mengirim bukti dukungan untuk Wizzly."
            : "Sent a donation proof for Wizzly."),
        featureRequest: featureRequest.trim() || undefined,
        featureArea: featureRequest.trim() ? featureArea : undefined,
        featureStatus: featureRequest.trim() ? "reviewing" : undefined,
        pendingLocal: true,
      };

      const nextLocal = [newEntry, ...localSubmissions].slice(0, 5);
      setLocalSubmissions(nextLocal);
      try {
        localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(nextLocal));
      } catch {
        // Ignore storage errors
      }

      setSubmitState("success");
      setMessage("");
      setFeatureRequest("");
      clearProofFile();
    } catch (err) {
      setSubmitState("error");
      setShowStandardFallback(true);
      const rawReason = err instanceof Error ? err.message : "";
      const lower = rawReason.toLowerCase();

      if (lower.includes("activat")) {
        setErrorMsg(
          lang === "id"
            ? `FormSubmit butuh aktivasi email pertama kali (${rawReason}). Klik tombol "Kirim via FormSubmit" di bawah atau cek inbox support@wizzly.web.id.`
            : `FormSubmit requires one-time email activation (${rawReason}). Click "Send via FormSubmit" below or check support@wizzly.web.id.`
        );
      } else {
        const detail = rawReason ? ` (${rawReason})` : "";
        setErrorMsg(
          lang === "id"
            ? `Pengiriman AJAX gagal${detail}. Klik "Kirim via FormSubmit" di bawah, atau hubungi Telegram (@ntpsbl), Discord (funblue), atau Email.`
            : `AJAX delivery failed${detail}. Click "Send via FormSubmit" below, or reach out via Telegram (@ntpsbl), Discord (funblue), or Email.`
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleStandardFormSubmit = () => {
    formRef.current?.submit();
  };

  const combinedWallItems: Array<SupporterWallItem & { pendingLocal?: boolean }> = [
    ...localSubmissions,
    ...(supporters ?? SUPPORTER_WALL_ITEMS),
  ];

  const inputClass =
    "w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-amber-500/60 focus:outline-none dark:bg-black/40";

  return (
    <div
      id="donor-connect"
      className="relative z-10 mt-8 scroll-mt-24 border-t border-amber-500/20 pt-7"
    >
      {/* Compact Header + Live Supporter Wall */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h3 className="text-[15px] font-bold text-[var(--text-primary)] sm:text-base">
            {lang === "id" ? "Supporter Wall & Balasan Dev" : "Supporter Wall & Dev Replies"}
          </h3>
          <span className="rounded-lg border border-amber-500/25 bg-amber-400/12 px-2 py-0.5 font-mono text-[13px] font-semibold text-amber-800 dark:text-amber-300">
            {combinedWallItems.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleForm}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/35 bg-[var(--bg-surface)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-amber-500/60 dark:bg-white/[0.04]"
        >
          <MessageSquareHeart className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          {formOpen
            ? lang === "id"
              ? "Tutup Form"
              : "Hide Form"
            : lang === "id"
              ? "Kirim Bukti / Request Fitur"
              : "Send Proof / Feature Request"}
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${formOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {/* Supporter Wall Cards (Compact 2-4 col grid) */}
      {combinedWallItems.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-amber-500/30 bg-[var(--bg-surface)]/70 p-4 text-center dark:bg-white/[0.02]">
          <p className="text-[13px] font-semibold text-[var(--text-primary)]">
            {lang === "id"
              ? "Jadilah supporter pertama yang tampil di sini"
              : "Be the first supporter featured here"}
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {combinedWallItems.map((item) => {
            const statusCfg = item.featureStatus ? STATUS_BADGE_MAP[item.featureStatus] : null;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-3.5 dark:bg-white/[0.03]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="truncate text-[13px] font-bold text-[var(--text-primary)]">
                      {item.name}
                    </span>
                    <span className="shrink-0 font-mono text-[13px] text-[var(--text-muted)]">
                      {item.date}
                    </span>
                  </div>
                  <span className="mt-1.5 inline-block rounded-lg border border-amber-500/30 bg-amber-400/15 px-2 py-0.5 font-mono text-[13px] font-semibold text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/12 dark:text-amber-300">
                    {tr(item.tierLabel, lang)}
                    {item.amountText ? ` • ${item.amountText}` : ""}
                  </span>

                  {item.pendingLocal && (
                    <span className="mt-1.5 block rounded-md border border-amber-500/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[13px] text-amber-800 dark:text-amber-200">
                      {lang === "id" ? "Menunggu verifikasi dev" : "Pending review"}
                    </span>
                  )}

                  {item.message && (
                    <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      {item.message}
                    </p>
                  )}

                  {item.featureRequest && (
                    <div className="mt-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-2.5 py-1.5 text-[13px] text-[var(--text-secondary)] dark:bg-black/30">
                      <span className="text-[13px] font-semibold text-amber-700 dark:text-amber-300">
                        {item.featureArea ? `${item.featureArea} • ` : ""}
                      </span>
                      {item.featureRequest}
                      {statusCfg && (
                        <span
                          className={`ml-1.5 inline-flex items-center gap-2 text-[14px] text-[var(--text-secondary)]`}
                        >
                          {tr(statusCfg.label, lang)}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {item.devReply && (
                  <div className="mt-2.5 rounded-lg border-l-2 border-amber-400 bg-amber-400/10 px-2.5 py-1.5">
                    <p className="text-[13px] font-bold text-amber-800 dark:text-amber-300">
                      {item.devReply.author} (Dev)
                    </p>
                    <p className="mt-0.5 text-[13px] leading-snug text-[var(--text-secondary)]">
                      {item.devReply.message}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Expandable Donor Proof, Note & Feature Request Drawer */}
      <AnimatePresence initial={false}>
        {formOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden"
          >
            <form
              ref={formRef}
              action={WIZZLY_META.donation.contact.formSubmitStandardEndpoint}
              method="POST"
              encType="multipart/form-data"
              target="_blank"
              onSubmit={handleSubmit}
              className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-5 dark:bg-[#0d0d1f]/90 sm:p-6"
            >
              <input
                type="hidden"
                name="_subject"
                value={`[Wizzly Support] ${name.trim() || "Supporter"}`}
              />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid gap-4 lg:grid-cols-12">
                <div className="space-y-3.5 lg:col-span-7">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="donor-name"
                        className="mb-1 block text-[13px] font-semibold text-[var(--text-secondary)]"
                      >
                        {lang === "id" ? "Nama / Panggilan" : "Name / Handle"}
                      </label>
                      <input
                        id="donor-name"
                        name="name"
                        type="text"
                        maxLength={60}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === "id" ? "mis. Raka / Anonim" : "e.g. Alex / Anonymous"}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="donor-contact"
                        className="mb-1 block text-[13px] font-semibold text-[var(--text-secondary)]"
                      >
                        {lang === "id" ? "Kontak Balasan (Opsional)" : "Reply Contact (Optional)"}
                      </label>
                      <input
                        id="donor-contact"
                        name="reply_contact"
                        type="text"
                        maxLength={80}
                        value={replyContact}
                        onChange={(e) => setReplyContact(e.target.value)}
                        placeholder="@telegram / email / discord"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Channel Pills + Amount */}
                  <div className="grid gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <span className="mb-1 block text-[13px] font-semibold text-[var(--text-secondary)]">
                        {lang === "id" ? "Metode" : "Channel"}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {(
                          PAYPAL_DONATION_ENABLED
                            ? (["paypal", "qris", "binance", "feedback"] as const)
                            : (["qris", "binance", "feedback"] as const)
                        ).map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => setChannel(ch)}
                            className={`rounded-lg border px-2.5 py-1.5 text-[13px] font-semibold transition ${
 channel === ch
 ? "border-amber-500/70 bg-amber-400/20 text-amber-900 dark:border-amber-400/70 dark:bg-amber-400/18 dark:text-amber-200"
 : "border-[var(--border-hairline)] bg-[var(--bg-subtle)]/50 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
 }`}
                          >
                            {tr(CHANNEL_LABELS[ch], lang)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="donor-amount"
                        className="mb-1 block text-[13px] font-semibold text-[var(--text-secondary)]"
                      >
                        {lang === "id" ? "Nominal" : "Amount"}
                      </label>
                      <input
                        id="donor-amount"
                        name="amount"
                        type="text"
                        maxLength={30}
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder={defaultAmountText || "-"}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="donor-message"
                      className="mb-1 block text-[13px] font-semibold text-[var(--text-secondary)]"
                    >
                      {lang === "id" ? "Ucapan / Pesan" : "Note / Message"}
                    </label>
                    <textarea
                      id="donor-message"
                      name="message"
                      rows={2}
                      maxLength={500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === "id"
                          ? "Semangat ngodingnya! Semoga Wizzly terus berkembang dan tetap gratis..."
                          : "Keep up the great work! Happy to support keeping Wizzly free & updated..."
                      }
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </div>

                {/* Right side of form: Feature Request + Proof Upload + Submit */}
                <div className="flex flex-col justify-between space-y-3.5 lg:col-span-5">
                  <div className="space-y-3">
                    <div>
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <label
                          htmlFor="donor-feature"
                          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--text-secondary)]"
                        >
                          <Wrench className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                          {lang === "id" ? "Request Fitur (Opsional)" : "Feature Request (Optional)"}
                        </label>
                        <select
                          aria-label="Feature area"
                          name="feature_area"
                          value={featureArea}
                          onChange={(e) => setFeatureArea(e.target.value)}
                          className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[13px] text-[var(--text-primary)]"
                        >
                          {FEATURE_AREAS.map((area) => (
                            <option key={area} value={area}>
                              {area}
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        id="donor-feature"
                        name="feature_request"
                        type="text"
                        maxLength={240}
                        value={featureRequest}
                        onChange={(e) => setFeatureRequest(e.target.value)}
                        placeholder={
                          lang === "id"
                            ? "mis. Tambah widget cuaca di Desktop"
                            : "e.g. Add weather widget on Desktop"
                        }
                        className={inputClass}
                      />
                    </div>

                    {/* Proof Upload */}
                    <div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        name="attachment"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      {proofPreviewUrl && proofFile ? (
                        <div className="flex items-center gap-2.5 rounded-xl border border-amber-500/30 bg-amber-400/10 p-2">
                          <img
                            src={proofPreviewUrl}
                            alt="Proof preview"
                            className="h-10 w-10 rounded-lg object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                              {proofFile.name}
                            </p>
                            <p className="font-mono text-[13px] text-[var(--text-muted)]">
                              {(proofFile.size / 1024).toFixed(0)} KB
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={clearProofFile}
                            className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10"
                            aria-label="Remove proof"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/50 px-3 py-2.5 text-[13px] font-medium text-[var(--text-secondary)] transition hover:border-amber-500/50 hover:text-[var(--text-primary)]"
                        >
                          <ImagePlus className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                          {lang === "id"
                            ? "Lampirkan screenshot bukti (opsional)"
                            : "Attach proof screenshot (optional)"}
                        </button>
                      )}
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="flex items-start gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-2.5 text-[13px] text-rose-700 dark:text-rose-200">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <div>
                        <p>{errorMsg}</p>
                        {showStandardFallback && (
                          <button
                            type="button"
                            onClick={handleStandardFormSubmit}
                            className="mt-1.5 rounded-lg bg-rose-500/20 px-2.5 py-1 font-semibold underline"
                          >
                            {lang === "id" ? "Kirim via FormSubmit" : "Send via FormSubmit"}
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {submitState === "success" && (
                    <div className="flex items-center gap-2 rounded-xl border border-[#22c55e]/35 bg-[#22c55e]/12 p-2.5 text-[13px] font-semibold text-[#15803d] dark:text-[#86efac]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      {lang === "id"
                        ? "Terkirim. Terima kasih banyak atas dukungannya."
                        : "Sent. Thank you so much for your support."}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="donate-cta-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold transition disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {lang === "id" ? "Mengirim..." : "Sending..."}
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        {lang === "id" ? "Kirim ke Developer" : "Send to Developer"}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Direct Contact Strip */}
              <div className="mt-4 border-t border-[var(--border-hairline)] pt-4">
                <div className="mb-2 flex items-center justify-between text-[13px] text-[var(--text-muted)]">
                  <span>
                    {lang === "id"
                      ? "Atau chat langsung dengan Adrian:"
                      : "Or chat directly with Adrian:"}
                  </span>
                  <button
                    type="button"
                    onClick={() => copy("template", formattedMessage)}
                    className="inline-flex items-center gap-1 font-mono text-[13px] font-semibold text-amber-700 hover:underline dark:text-amber-300"
                  >
                    {copiedKey === "template" ? (
                      <>
                        <Check className="h-3 w-3 text-[#22c55e]" />
                        {lang === "id" ? "Disalin" : "Copied"}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        {lang === "id" ? "Salin teks" : "Copy text"}
                      </>
                    )}
                  </button>
                </div>
                <DirectContactStrip lang={lang} prefillText={formattedMessage} />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
