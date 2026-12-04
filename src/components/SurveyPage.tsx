"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Loader2,
  Monitor,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  DUAL_MONITOR_INTEREST_OPTIONS,
  MONITOR_SETUP_OPTIONS,
  PRICE_FEEDBACK_OPTIONS,
  PRO_FEATURE_CANDIDATES,
} from "@/data/proSurveyData";
import { UI_COPY } from "@/data/translations/uiCopy";
import { tr } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";
import {
  getSupabaseClient,
  type DualMonitorInterest,
  type PriceFeedbackChoice,
} from "@/lib/supabase";

const SURVEY_SUBMITTED_KEY = "wizzly_pro_survey_submitted_v1";

export function SurveyPage() {
  const { lang, setLang } = useSiteLang("en");
  const nav = UI_COPY[lang]?.nav ?? UI_COPY.en.nav;
  const copy = UI_COPY[lang]?.survey ?? UI_COPY.en.survey;

  const [monitorSetup, setMonitorSetup] = useState<string>("2 Monitors");
  const [dualMonitorInterest, setDualMonitorInterest] =
    useState<DualMonitorInterest>("very_interested");
  const [priceFeedback, setPriceFeedback] = useState<PriceFeedbackChoice>("buy_now");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["multi_monitor"]);
  const [notes, setNotes] = useState("");
  const [contact, setContact] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);
  const [submittedJustNow, setSubmittedJustNow] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(SURVEY_SUBMITTED_KEY) === "1") {
        setAlreadySubmitted(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.from("wizzly_pro_surveys").insert({
        monitor_setup: monitorSetup,
        dual_monitor_interest: dualMonitorInterest,
        price_feedback: priceFeedback,
        selected_features: selectedFeatures,
        notes: notes.trim() || null,
        contact: contact.trim() || null,
      });

      if (error) throw error;

      try {
        localStorage.setItem(SURVEY_SUBMITTED_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setSubmittedJustNow(true);
      setAlreadySubmitted(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      const missingTable =
        msg.toLowerCase().includes("does not exist") ||
        msg.toLowerCase().includes("could not find the table") ||
        msg.toLowerCase().includes("wizzly_pro_surveys");
      setErrorMsg(
        missingTable
          ? lang === "id"
            ? "Tabel survei sedang disiapkan oleh admin di database. Coba lagi sebentar atau kirim masukan lewat Telegram / Email."
            : "The survey table is currently being initialized by the admin. Please try again shortly or share feedback via Telegram / Email."
          : msg ||
              (lang === "id"
                ? "Gagal mengirim survei. Coba lagi sebentar."
                : "Failed to submit survey. Please try again.")
      );
    } finally {
      setSubmitting(false);
    }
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
          maskImage: "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 62% at 50% 0%, black 15%, transparent 78%)",
        }}
      />

      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6 sm:pt-14">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[#2878FF] dark:hover:text-[#31C8FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {nav.backHome}
          </Link>
        </div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2878FF]/30 bg-[#2878FF]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2878FF] dark:border-[#31C8FF]/30 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]">
            <Sparkles className="h-3 w-3" />
            {copy.badge}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
            {copy.heading}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {copy.subtitle}
          </p>
        </motion.div>

        {/* Planned Pro Summary Strip */}
        <div className="surface-card mt-6 grid gap-3 rounded-2xl p-4 sm:grid-cols-3 sm:p-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {copy.flagshipLabel}
            </p>
            <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
              {copy.flagshipValue}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {copy.priceLabel}
            </p>
            <p className="mt-1 font-mono text-sm font-bold text-[#2878FF] dark:text-[#31C8FF]">
              {copy.priceValue}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {copy.coreLabel}
            </p>
            <p className="mt-1 text-sm font-bold text-[#159B68] dark:text-[#38D996]">
              {copy.coreValue}
            </p>
          </div>
        </div>

        {submittedJustNow || alreadySubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="surface-card mt-7 rounded-3xl p-7 text-center sm:p-10"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#159B68]/30 bg-[#159B68]/12 text-[#159B68] dark:border-[#38D996]/30 dark:bg-[#38D996]/15 dark:text-[#38D996]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              {copy.thanksTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {copy.thanksBody}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="wizzly-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition"
              >
                {nav.backHome}
              </Link>
              {!submittedJustNow && (
                <button
                  type="button"
                  onClick={() => setAlreadySubmitted(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  {copy.resubmit}
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="surface-card mt-7 space-y-7 rounded-3xl p-6 sm:p-8"
          >
            {/* Q1 */}
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                <Monitor className="h-4 w-4 text-[#2878FF] dark:text-[#31C8FF]" />
                {copy.q1}
              </label>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {MONITOR_SETUP_OPTIONS.map((opt) => {
                  const active = monitorSetup === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMonitorSetup(opt.id)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        active
                          ? "border-[#2878FF] bg-[#2878FF]/12 text-[#2878FF] dark:border-[#31C8FF] dark:bg-[#31C8FF]/15 dark:text-[#31C8FF]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {tr(opt.label, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q2 */}
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)]">{copy.q2}</p>
              <div className="mt-3 space-y-2">
                {DUAL_MONITOR_INTEREST_OPTIONS.map((opt) => {
                  const active = dualMonitorInterest === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDualMonitorInterest(opt.id)}
                      className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? "border-[#2878FF] bg-[#2878FF]/10 dark:border-[#31C8FF] dark:bg-[#31C8FF]/12"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          active
                            ? "border-[#2878FF] bg-[#2878FF] text-white dark:border-[#31C8FF] dark:bg-[#31C8FF] dark:text-[#080F24]"
                            : "border-[var(--border-strong)]"
                        }`}
                      >
                        {active && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-primary)] sm:text-[13px]">
                          {tr(opt.label, lang)}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                          {tr(opt.hint, lang)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q3 */}
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)]">{copy.q3}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {PRICE_FEEDBACK_OPTIONS.map((opt) => {
                  const active = priceFeedback === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPriceFeedback(opt.id)}
                      className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? "border-[#2878FF] bg-[#2878FF]/10 dark:border-[#31C8FF] dark:bg-[#31C8FF]/12"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          active
                            ? "border-[#2878FF] bg-[#2878FF] text-white dark:border-[#31C8FF] dark:bg-[#31C8FF] dark:text-[#080F24]"
                            : "border-[var(--border-strong)]"
                        }`}
                      >
                        {active && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                      </span>
                      <span className="text-xs font-semibold leading-snug text-[var(--text-primary)]">
                        {tr(opt.label, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q4 */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-[var(--text-primary)]">{copy.q4}</p>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {copy.multiSelectHint}
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {PRO_FEATURE_CANDIDATES.map((feat) => {
                  const checked = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                        checked
                          ? "border-[#2878FF] bg-[#2878FF]/10 text-[var(--text-primary)] dark:border-[#31C8FF] dark:bg-[#31C8FF]/12"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          checked
                            ? "border-[#2878FF] bg-[#2878FF] text-white dark:border-[#31C8FF] dark:bg-[#31C8FF] dark:text-[#080F24]"
                            : "border-[var(--border-strong)]"
                        }`}
                      >
                        {checked && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-primary)] sm:text-[13px]">
                          {tr(feat.label, lang)}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                          {tr(feat.hint, lang)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q5 */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="survey-notes"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                >
                  {copy.notesLabel}
                </label>
                <textarea
                  id="survey-notes"
                  rows={3}
                  maxLength={1000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={copy.notesPlaceholder}
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
                />
              </div>

              <div>
                <label
                  htmlFor="survey-contact"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                >
                  {copy.contactLabel}
                </label>
                <input
                  id="survey-contact"
                  type="text"
                  maxLength={120}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Email / Telegram @username / Threads"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#2878FF] focus:outline-none dark:focus:border-[#31C8FF]"
                />
                <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">{copy.contactHint}</p>
              </div>
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#DC405B]/35 bg-[#DC405B]/10 px-4 py-3 text-xs text-[#DC405B] dark:border-[#FF647C]/35 dark:bg-[#FF647C]/12 dark:text-[#FF647C]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
              <p className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#159B68] dark:text-[#38D996]" />
                {copy.anonHint}
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="wizzly-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold transition disabled:opacity-60 sm:text-sm"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {copy.submitting}
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    {copy.submitBtn}
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
