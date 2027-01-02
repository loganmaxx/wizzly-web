"use client";

import React from "react";
import Link from "next/link";
import {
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
import { WIZZLY_META } from "@/data/wizzlyData";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SubpageHero } from "@/components/SubpageHero";
import type { Lang } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";

const TELEGRAM_GROUP_URL = "https://t.me/wizzlyapp";

function renderWithSupportEmail(text: string): React.ReactNode {
  const email = WIZZLY_META.donation.contact.email;
  if (!text.includes(email)) return text;
  const parts = text.split(email);
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <a
          href={`mailto:${email}`}
          className="font-semibold text-[#1557E6] underline-offset-4 hover:underline dark:text-[#FFD24A]"
        >
          {email}
        </a>
      )}
    </React.Fragment>
  ));
}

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
  const doc = docs[lang] ?? docs.en;
  const isPrivacy = variant === "privacy";

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader lang={lang} onSelectLang={setLang} />

      <SubpageHero title={doc.heading} subtitle={doc.intro}>
        <Link
          href={crossLinkHref}
          className="tap inline-flex items-center gap-2 rounded-full bg-[#10204A]/10 px-4 py-1.5 text-[13.5px] font-bold transition-opacity hover:opacity-75 dark:bg-white/10"
        >
          {isPrivacy ? (
            <FileText className="h-4 w-4" strokeWidth={2.2} />
          ) : (
            <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
          )}
          <span>{doc.crossLinkLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </SubpageHero>

      <main className="mx-auto max-w-[860px] px-4 pb-16 pt-4 sm:px-6">
        {/* Unified Document Metadata Strip */}
        <section className="grid divide-y divide-[var(--band-border)] overflow-hidden rounded-[24px] border border-[var(--band-border)] bg-[var(--bg-surface)] text-[14px] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-start gap-3 p-5">
            <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-[#1557E6] dark:text-[#FFD24A]" />
            <div>
              <p className="text-[12.5px] font-semibold text-[var(--text-muted)]">
                {doc.updatedLabel}
              </p>
              <p className="mt-0.5 font-bold text-[var(--text-primary)]">{doc.updatedDate}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-5">
            <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="text-[12.5px] font-semibold text-[var(--text-muted)]">
                {doc.appLabel}
              </p>
              <p className="mt-0.5 font-bold text-[var(--text-primary)]">{doc.appValue}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-5">
            <Globe className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <p className="text-[12.5px] font-semibold text-[var(--text-muted)]">
                {doc.websiteLabel}
              </p>
              <Link
                href="/"
                className="mt-0.5 inline-block font-mono font-bold text-[#1557E6] hover:underline dark:text-[#FFD24A]"
              >
                wizzly.web.id
              </Link>
            </div>
          </div>
        </section>

        {/* Main Legal Reading Card */}
        <article className="mt-6 space-y-7 rounded-[28px] border border-[var(--band-border)] bg-[var(--bg-surface)] p-6 sm:p-9">
          {doc.sections.map((section) => (
            <section
              key={section.title}
              className="space-y-3.5 border-b border-[var(--band-border)] pb-7 last:border-b-0 last:pb-0"
            >
              <h2 className="font-display text-[20px] font-bold leading-snug text-[var(--text-primary)] sm:text-[22px]">
                {section.title}
              </h2>

              {section.intro?.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-[1.7] text-[var(--text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pl-5 text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  {section.bullets.map((item, idx) => (
                    <li key={idx} className="list-disc marker:text-[#1557E6] dark:marker:text-[#FFD24A]">
                      <div>
                        {item.label && (
                          <strong className="font-bold text-[var(--text-primary)]">
                            {item.label}:{" "}
                          </strong>
                        )}
                        <span>{renderWithSupportEmail(item.text)}</span>
                      </div>
                      {item.subItems && item.subItems.length > 0 && (
                        <ul className="mt-2 space-y-1.5 pl-5">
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
                <ol className="space-y-3.5 pl-5 text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  {section.ordered.map((item, idx) => (
                    <li
                      key={idx}
                      className="list-decimal marker:font-bold marker:text-[var(--text-primary)]"
                    >
                      <div>
                        {item.label && (
                          <strong className="font-bold text-[var(--text-primary)]">
                            {item.label}
                          </strong>
                        )}
                        {item.text ? <span> — {item.text}</span> : null}
                      </div>
                      {item.subItems && item.subItems.length > 0 && (
                        <ul className="mt-2 space-y-1.5 pl-5">
                          {item.subItems.map((sub, subIdx) => (
                            <li
                              key={subIdx}
                              className="list-disc marker:text-[#1557E6] dark:marker:text-[#FFD24A]"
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
                <div className="flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-[#FFF7E0] px-4 py-3.5 text-[14.5px] leading-[1.62] text-amber-900 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>
                    <strong className="font-bold">{section.note.label}: </strong>
                    {section.note.text}
                  </p>
                </div>
              )}

              {section.outro?.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-[1.7] text-[var(--text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}

              {section.links && section.links.length > 0 && (
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14.5px]">
                  {section.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1557E6] underline-offset-4 hover:underline dark:text-[#FFD24A]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Bottom Contact & Cross-Link Strip */}
          <div className="flex flex-col gap-4 rounded-2xl border border-[var(--band-border)] bg-[var(--tint-soft)]/55 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${WIZZLY_META.donation.contact.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                <Mail className="h-3.5 w-3.5 text-[#1557E6] dark:text-[#FFD24A]" />
                <span>{WIZZLY_META.donation.contact.email}</span>
              </a>
              <a
                href={TELEGRAM_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--band-border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                <Send className="h-3.5 w-3.5 text-[#1557E6] dark:text-[#FFD24A]" />
                <span>t.me/wizzlyapp</span>
              </a>
            </div>

            <Link
              href={crossLinkHref}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#1557E6] transition hover:underline dark:text-[#FFD24A]"
            >
              <span>{doc.crossLinkLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
