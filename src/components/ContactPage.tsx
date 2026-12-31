"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bug,
  Check,
  Copy,
  KeyRound,
  Mail,
  MessageCircle,
  Send,
  Users,
} from "lucide-react";
import { WIZZLY_META } from "@/data/wizzlyData";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SubpageHero } from "@/components/SubpageHero";
import { getContactCopy } from "@/components/contactCopy";
import { useSiteLang } from "@/lib/sitePreferences";

const TELEGRAM_GROUP_URL = "https://t.me/wizzlyapp";

function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function ContactPage() {
  const { lang, setLang } = useSiteLang("en");
  const c = getContactCopy(lang);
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
      <SiteHeader lang={lang} onSelectLang={setLang} />

      <SubpageHero title={c.heroTitle} subtitle={c.heroSub} />

      <main className="mx-auto max-w-[920px] px-4 pb-16 pt-4 sm:px-6">
        {/* Primary Email Card */}
        <section className="rounded-[28px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1557E6] text-white">
              <Mail className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-[12.5px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Email
              </p>
              <p className="mt-0.5 font-mono text-[16px] font-bold text-[var(--text-primary)] sm:text-[18px]">
                {contact.email}
              </p>
              <p className="mt-1 text-[13.5px] text-[var(--text-secondary)]">
                {c.emailDesc}
              </p>
            </div>
          </div>

          <div className="mt-5 flex shrink-0 flex-wrap items-center gap-2.5 sm:mt-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="tap inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--band-border)] bg-[var(--bg-canvas)] px-4 text-[13.5px] font-bold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  {c.copied}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {c.copyEmail}
                </>
              )}
            </button>
            <a
              href={`mailto:${contact.email}?subject=Wizzly%20Support`}
              className="tap inline-flex h-11 items-center gap-1.5 rounded-full bg-[#10204A] px-5 text-[13.5px] font-bold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-[#09090B]"
            >
              <span>{c.sendEmail}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* 3 Community & Direct Channels */}
        <section className="mt-4 grid gap-4 sm:grid-cols-3">
          <a
            href={TELEGRAM_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFD24A] text-[#10204A]">
                  <Users className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
              </div>
              <h2 className="font-display mt-4 text-[18px] font-bold">
                {c.tgGroupTitle}
              </h2>
              <p className="mt-1 font-mono text-[13px] font-semibold text-[var(--text-muted)]">
                t.me/wizzlyapp
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                {c.tgGroupDesc}
              </p>
            </div>
          </a>

          <a
            href={contact.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--tint-soft)] text-[#1557E6] dark:text-[#FFD24A]">
                  <Send className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
              </div>
              <h2 className="font-display mt-4 text-[18px] font-bold">
                {c.tgDmTitle}
              </h2>
              <p className="mt-1 font-mono text-[13px] font-semibold text-[var(--text-muted)]">
                {contact.telegramHandle}
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                {c.tgDmDesc}
              </p>
            </div>
          </a>

          <a
            href={contact.threadsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--tint-soft)] text-[var(--text-primary)]">
                  <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
              </div>
              <h2 className="font-display mt-4 text-[18px] font-bold">Threads</h2>
              <p className="mt-1 font-mono text-[13px] font-semibold text-[var(--text-muted)]">
                {contact.threadsHandle}
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--text-secondary)]">
                {c.threadsDesc}
              </p>
            </div>
          </a>
        </section>

        {/* License Key Checklist Card */}
        <section className="mt-6 overflow-hidden rounded-[28px] border border-[var(--band-border)] bg-[var(--bg-surface)]">
          <div className="border-b border-[var(--band-border)] p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                <KeyRound className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <div>
                <h2 className="font-display text-[20px] font-bold">
                  {c.helpTitle}
                </h2>
                <p className="text-[13.5px] text-[var(--text-secondary)]">
                  {c.helpSub}
                </p>
              </div>
            </div>
          </div>

          <div className="grid divide-y divide-[var(--band-border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-5">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                01
              </span>
              <p className="mt-1 text-[14.5px] font-bold">
                {c.step1Title}
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                {c.step1Desc}
              </p>
            </div>
            <div className="p-5">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                02
              </span>
              <p className="mt-1 text-[14.5px] font-bold">
                {c.step2Title}
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                {c.step2Desc}
              </p>
            </div>
            <div className="p-5">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                03
              </span>
              <p className="mt-1 text-[14.5px] font-bold">
                {c.step3Title}
              </p>
              <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                {c.step3Desc}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--band-border)] bg-[var(--tint-soft)]/50 px-6 py-4 text-[13.5px] font-bold">
            <Link
              href="/pro/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-4 py-1.5 text-[var(--text-primary)] border border-[var(--band-border)] transition hover:border-[var(--border-strong)]"
            >
              <span>{c.proPageBtn}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/pro/activate/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#10204A] px-4 py-1.5 text-white transition hover:opacity-90 dark:bg-white dark:text-[#09090B]"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>{c.activateBtn}</span>
            </Link>
          </div>
        </section>

        {/* Secondary Links */}
        <section className="mt-6 grid gap-3.5 sm:grid-cols-3">
          <Link
            href="/bug-report/"
            className="group flex items-center gap-3.5 rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-4 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <Bug className="h-5 w-5 shrink-0 text-rose-500" />
            <div className="min-w-0">
              <p className="text-[14.5px] font-bold text-[var(--text-primary)]">
                {c.bugTitle}
              </p>
              <p className="text-[12.5px] text-[var(--text-muted)]">
                {c.bugDesc}
              </p>
            </div>
          </Link>

          <Link
            href="/tutorial/"
            className="group flex items-center gap-3.5 rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-4 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <BookOpen className="h-5 w-5 shrink-0 text-[#1557E6] dark:text-[#FFD24A]" />
            <div className="min-w-0">
              <p className="text-[14.5px] font-bold text-[var(--text-primary)]">
                {c.guideTitle}
              </p>
              <p className="text-[12.5px] text-[var(--text-muted)]">
                {c.guideDesc}
              </p>
            </div>
          </Link>

          <a
            href={WIZZLY_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 rounded-[22px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-4 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <GitHubIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
            <div className="min-w-0">
              <p className="text-[14.5px] font-bold text-[var(--text-primary)]">GitHub</p>
              <p className="text-[12.5px] text-[var(--text-muted)]">
                {c.githubDesc}
              </p>
            </div>
          </a>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
