"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Bug,
  Check,
  Copy,
  KeyRound,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useSiteLang } from "@/lib/sitePreferences";

function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function ContactPage() {
  const { lang, setLang } = useSiteLang("en");
  const isId = lang === "id";
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contact = WIZZLY_META.donation.contact;

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(contact.email).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px]"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none fixed inset-x-0 top-0 -z-10 h-[460px]"
        style={{
          maskImage: "radial-gradient(ellipse 68% 60% at 50% 0%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 60% at 50% 0%, black 15%, transparent 78%)",
        }}
      />

      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="mx-auto max-w-4xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {isId ? "Kembali ke Beranda" : "Back to Home"}
        </Link>

        {/* Page Heading */}
        <header className="mt-7 max-w-2xl">
          <p className="section-eyebrow">
            {isId ? "Hubungi Kami" : "Contact & Support"}
          </p>
          <h1 className="font-display mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            {isId ? "Ada pertanyaan atau butuh bantuan?" : "Need help or have a question?"}
          </h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-[var(--text-secondary)] sm:text-[16px]">
            {isId
              ? "Hubungi kami langsung untuk kendala pembayaran Wizzly Pro, kode lisensi belum diterima, masalah redeem key, atau pertanyaan seputar Wizzly."
              : "Reach out directly for Wizzly Pro payment support, missing license keys, key redemption issues, or general questions about Wizzly."}
          </p>
        </header>

        {/* Primary Contact Channels */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2">
          {/* Email Card (Featured Full-Width on Mobile, Spans 2 cols on sm+) */}
          <div className="surface-card flex flex-col justify-between gap-5 rounded-3xl p-6 sm:col-span-2 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  Email
                </p>
                <p className="mt-1 font-mono text-[15px] font-semibold text-[var(--text-primary)] sm:text-base">
                  {contact.email}
                </p>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  {isId
                    ? "Paling cocok untuk bantuan lisensi Pro, bukti transaksi, dan pertanyaan resmi."
                    : "Best for Pro license support, payment receipts, and detailed inquiries."}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0F9F6E] dark:text-[#34D399]" />
                    {isId ? "Disalin" : "Copied"}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {isId ? "Salin Email" : "Copy Email"}
                  </>
                )}
              </button>
              <a
                href={`mailto:${contact.email}?subject=Wizzly%20Support`}
                className="wizzly-btn-primary inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-[13px] font-semibold transition active:scale-[0.98]"
              >
                <span>{isId ? "Kirim Email" : "Send Email"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Threads Card */}
          <a
            href={contact.threadsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card group flex items-start justify-between gap-4 rounded-3xl p-6 transition hover:border-[var(--border-strong)]"
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-primary)] transition group-hover:bg-[#2563EB]/10 group-hover:text-[#2563EB] dark:group-hover:bg-[#38BDF8]/12 dark:group-hover:text-[#38BDF8]">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  Threads
                </p>
                <p className="mt-1 font-mono text-[14.5px] font-semibold text-[var(--text-primary)]">
                  {contact.threadsHandle}
                </p>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  {isId ? "DM atau mention untuk respon cepat." : "DM or mention for quick updates & help."}
                </p>
              </div>
            </div>
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
          </a>

          {/* Telegram Card */}
          <a
            href={contact.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card group flex items-start justify-between gap-4 rounded-3xl p-6 transition hover:border-[var(--border-strong)]"
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[var(--text-primary)] transition group-hover:bg-[#0EA5E9]/12 group-hover:text-[#0284C7] dark:group-hover:bg-[#38BDF8]/12 dark:group-hover:text-[#38BDF8]">
                <Send className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  Telegram
                </p>
                <p className="mt-1 font-mono text-[14.5px] font-semibold text-[var(--text-primary)]">
                  {contact.telegramHandle}
                </p>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  {isId ? "Chat langsung untuk kendala teknis & lisensi." : "Direct chat for license & technical support."}
                </p>
              </div>
            </div>
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
          </a>
        </section>

        {/* License Key & Redeem Troubleshooting Guide */}
        <section className="surface-card mt-6 rounded-3xl p-6 sm:p-7">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0F9F6E]/10 text-[#0F9F6E] dark:bg-[#34D399]/12 dark:text-[#34D399]">
              <KeyRound className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                {isId
                  ? "Kendala License Key atau Gagal Redeem?"
                  : "Missing License Key or Redeem Issue?"}
              </h2>
              <p className="mt-1.5 text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                {isId
                  ? "Supaya bisa kami bantu lebih cepat, sertakan detail berikut saat menghubungi kami:"
                  : "To help us resolve your issue faster, please include these details when reaching out:"}
              </p>

              <ul className="mt-4 grid gap-2.5 text-[13.5px] text-[var(--text-secondary)] sm:grid-cols-3">
                <li className="tonal-tile rounded-xl px-4 py-3">
                  <span className="block font-semibold text-[var(--text-primary)]">
                    1. {isId ? "Email Checkout" : "Checkout Email"}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] text-[var(--text-muted)]">
                    {isId ? "Email yang dipakai saat bayar" : "Email used during payment"}
                  </span>
                </li>
                <li className="tonal-tile rounded-xl px-4 py-3">
                  <span className="block font-semibold text-[var(--text-primary)]">
                    2. {isId ? "Bukti / Order ID" : "Receipt / Order ID"}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] text-[var(--text-muted)]">
                    {isId ? "Midtrans atau Ko-fi receipt" : "Midtrans or Ko-fi receipt"}
                  </span>
                </li>
                <li className="tonal-tile rounded-xl px-4 py-3">
                  <span className="block font-semibold text-[var(--text-primary)]">
                    3. {isId ? "Pesan Error (bila ada)" : "Error Message (if any)"}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] text-[var(--text-muted)]">
                    {isId ? "Screenshot saat redeem gagal" : "Screenshot if redeem fails"}
                  </span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px] font-semibold">
                <Link
                  href="/pro"
                  className="inline-flex items-center gap-1.5 text-[#2563EB] hover:underline dark:text-[#38BDF8]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {isId ? "Cek Halaman Wizzly Pro" : "Go to Wizzly Pro"}
                </Link>
                <span aria-hidden="true" className="text-[var(--text-muted)] opacity-40">·</span>
                <Link
                  href="/pro/activate"
                  className="inline-flex items-center gap-1.5 text-[#0F9F6E] hover:underline dark:text-[#34D399]"
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  {isId ? "Buka Aktivasi / Redeem Key" : "Open Key Activation / Redeem"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Secondary Links: Bug Report, Tutorials, GitHub */}
        <section className="mt-6 grid gap-3 sm:grid-cols-3">
          <Link
            href="/bug-report"
            className="tonal-tile group flex items-center gap-3 rounded-2xl p-4"
          >
            <Bug className="h-4.5 w-4.5 shrink-0 text-[#DC405B] dark:text-[#FB7185]" />
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                {isId ? "Lapor Bug" : "Bug Report"}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {isId ? "Kirim laporan teknis" : "Submit an issue"}
              </p>
            </div>
          </Link>

          <Link
            href="/tutorial"
            className="tonal-tile group flex items-center gap-3 rounded-2xl p-4"
          >
            <BookOpen className="h-4.5 w-4.5 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                {isId ? "Wiki & Tutorial" : "Wiki & Tutorials"}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {isId ? "Panduan lengkap Wizzly" : "Setup & guides"}
              </p>
            </div>
          </Link>

          <a
            href={WIZZLY_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tonal-tile group flex items-center gap-3 rounded-2xl p-4"
          >
            <GitHubIcon className="h-4.5 w-4.5 shrink-0 text-[var(--text-primary)]" />
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">GitHub</p>
              <p className="text-xs text-[var(--text-muted)]">
                {isId ? "Rilis & repositori" : "Releases & repo"}
              </p>
            </div>
          </a>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
