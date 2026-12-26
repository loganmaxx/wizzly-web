"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  FileText,
  Globe,
  Info,
  Mail,
  Monitor,
  Send,
  ShieldCheck,
} from "lucide-react";
import type { LegalDocument } from "@/data/legalTypes";
import { UI_COPY } from "@/data/translations/uiCopy";
import { WIZZLY_META } from "@/data/wizzlyData";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import type { Lang } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";

interface LegalDocumentPageProps {
  variant: "privacy" | "terms";
  docs: Record<Lang, LegalDocument>;
  crossLinkHref: string;
}

export function LegalDocumentPage({
  variant,
  docs,
  crossLinkHref,
}: LegalDocumentPageProps) {
  const { lang, setLang } = useSiteLang("en");
  const nav = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;
  const doc = docs[lang] ?? docs.en;

  const isPrivacy = variant === "privacy";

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
          maskImage: "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
        }}
      />

      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {nav.backHome}
          </Link>

          <Link
            href={crossLinkHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[#2878FF]/40 hover:text-[#2878FF] dark:hover:border-[#31C8FF]/40 dark:hover:text-[#31C8FF]"
          >
            {isPrivacy ? (
              <FileText className="h-3.5 w-3.5" />
            ) : (
              <ShieldCheck className="h-3.5 w-3.5" />
            )}
            <span>{doc.crossLinkLabel}</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span
            className={
              isPrivacy
                ? "inline-flex items-center gap-1.5 rounded-full border border-[#159B68]/30 bg-[#159B68]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/12 dark:text-[#38D996]"
                : "inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/30 bg-[#2878FF]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]"
            }
          >
            {isPrivacy ? (
              <ShieldCheck className="h-3 w-3" />
            ) : (
              <FileText className="h-3 w-3" />
            )}
            {doc.badge}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
            {doc.heading}
          </h1>

          {/* Document metadata strip */}
          <div className="mt-5 grid gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 p-4 text-xs sm:grid-cols-3">
            <div className="flex items-start gap-2">
              <CalendarClock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2878FF] dark:text-[#31C8FF]" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {doc.updatedLabel}
                </p>
                <p className="mt-0.5 font-medium text-[var(--text-primary)]">{doc.updatedDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Monitor className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#159B68] dark:text-[#38D996]" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {doc.appLabel}
                </p>
                <p className="mt-0.5 font-medium text-[var(--text-primary)]">{doc.appValue}</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C78318] dark:text-[#FFBD59]" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {doc.websiteLabel}
                </p>
                <Link
                  href="/"
                  className="mt-0.5 inline-block font-mono font-medium text-[#2878FF] hover:underline dark:text-[#31C8FF]"
                >
                  wizzly.web.id
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            {doc.intro}
          </p>
        </motion.div>

        <div className="surface-card mt-8 space-y-6 rounded-3xl p-6 sm:p-8">
          {doc.sections.map((section) => (
            <section
              key={section.title}
              className="space-y-3 border-b border-[var(--border-hairline)] pb-6 last:border-b-0 last:pb-0"
            >
              <h2 className="text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
                {section.title}
              </h2>

              {section.intro?.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13.5px]"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13.5px]">
                  {section.bullets.map((item, idx) => (
                    <li key={idx} className="list-disc marker:text-[#2878FF] dark:marker:text-[#31C8FF]">
                      <div>
                        {item.label && (
                          <strong className="font-semibold text-[var(--text-primary)]">
                            {item.label}:{" "}
                          </strong>
                        )}
                        <span>{item.text}</span>
                      </div>
                      {item.subItems && item.subItems.length > 0 && (
                        <ul className="mt-2 space-y-1.5 pl-4">
                          {item.subItems.map((sub, subIdx) => (
                            <li
                              key={subIdx}
                              className="list-[circle] marker:text-[var(--text-muted)]"
                            >
                              {sub}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {section.ordered && section.ordered.length > 0 && (
                <ol className="space-y-3.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13.5px]">
                  {section.ordered.map((item, idx) => (
                    <li
                      key={idx}
                      className="list-decimal marker:font-semibold marker:text-[var(--text-primary)]"
                    >
                      <div>
                        {item.label && (
                          <strong className="font-semibold text-[var(--text-primary)]">
                            {item.label}
                          </strong>
                        )}
                        {item.text ? <span> — {item.text}</span> : null}
                      </div>
                      {item.subItems && item.subItems.length > 0 && (
                        <ul className="mt-2 space-y-1.5 pl-4">
                          {item.subItems.map((sub, subIdx) => (
                            <li
                              key={subIdx}
                              className="list-disc marker:text-[#2878FF] dark:marker:text-[#31C8FF]"
                            >
                              {sub}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              )}

              {section.note && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-[#C78318]/30 bg-[#C78318]/10 px-4 py-3 text-xs leading-relaxed text-[#7E4F0A] dark:border-[#FFBD59]/30 dark:bg-[#FFBD59]/10 dark:text-[#FFDC9B]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C78318] dark:text-[#FFBD59]" />
                  <p>
                    <strong className="font-semibold">{section.note.label}: </strong>
                    {section.note.text}
                  </p>
                </div>
              )}

              {section.outro?.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13.5px]"
                >
                  {paragraph}
                </p>
              ))}

              {section.links && section.links.length > 0 && (
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-[13.5px]">
                  {section.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#2878FF] underline-offset-2 hover:underline dark:text-[#31C8FF]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Direct contact & cross-link footer */}
          <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/75 p-4 sm:flex-row sm:items-center sm:justify-between dark:bg-[#1B2B49]/40">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${WIZZLY_META.donation.contact.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[#2878FF]/45 hover:text-[#2878FF] dark:hover:border-[#31C8FF]/45 dark:hover:text-[#31C8FF]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{WIZZLY_META.donation.contact.email}</span>
              </a>
              <a
                href={WIZZLY_META.donation.contact.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[#2878FF]/45 hover:text-[#2878FF] dark:hover:border-[#31C8FF]/45 dark:hover:text-[#31C8FF]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>
                  {doc.contactTelegramLabel} ({WIZZLY_META.donation.contact.telegramHandle})
                </span>
              </a>
            </div>

            <Link
              href={crossLinkHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2878FF] transition hover:underline dark:text-[#31C8FF]"
            >
              <span>{doc.crossLinkLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
