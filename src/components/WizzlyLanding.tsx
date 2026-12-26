"use client";

import React, { useEffect, useState } from "react";
import { COFFEE_TIERS } from "@/data/wizzlyData";
import { DonorConnectPanel } from "@/components/DonorConnectPanel";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PostDownloadModal, QrisModal } from "@/components/SupportSection";
import { getHomeCopy } from "@/components/home/homeCopy";
import { HomeDonate } from "@/components/home/HomeDonate";
import { HomeFeatures } from "@/components/home/HomeFeatures";
import { HomeHero, HomeNumbers } from "@/components/home/HomeHero";
import { HomeDownload, HomeSpecs } from "@/components/home/HomeInfo";
import { HomePreview } from "@/components/home/HomePreview";
import { HomePro } from "@/components/home/HomePro";
import { HomeReleases } from "@/components/home/HomeReleases";
import { getLanguageMeta } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";
import { useWizzlyLiveData } from "@/lib/wizzlyLive";

export function WizzlyLanding() {
  const { lang, setLang } = useSiteLang("en");
  const copy = getHomeCopy(lang);
  const locale = getLanguageMeta(lang).localeTag;
  const { milestone, supporters, roadmapItems, loaded } = useWizzlyLiveData();

  const [tier, setTier] = useState(COFFEE_TIERS.find((t) => t.recommended) ?? COFFEE_TIERS[0]);
  const [qrisOpen, setQrisOpen] = useState(false);
  const [thanksOpen, setThanksOpen] = useState(false);
  const [proofOpen, setProofOpen] = useState(false);

  const showProof = () => {
    setProofOpen(true);
    document.getElementById("donor-connect")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (proofOpen) {
      document.getElementById("donor-connect")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [proofOpen]);

  const catchProofLink = (event: React.MouseEvent) => {
    if (!(event.target as Element).closest('a[href="#donor-connect"]')) return;
    event.preventDefault();
    showProof();
  };

  const download = () => setThanksOpen(true);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Atmospheric backdrop aligned with the rest of the site */}
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none fixed inset-x-0 top-0 -z-10 h-[640px]"
      />
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px]"
        style={{
          maskImage: "radial-gradient(ellipse 75% 65% at 50% 0%, black 18%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 0%, black 18%, transparent 80%)",
        }}
      />

      <SiteHeader lang={lang} onSelectLang={setLang} />

      <main className="relative">
        <HomeHero copy={copy} locale={locale} onDownload={download} />
        <HomeNumbers copy={copy} locale={locale} />
        <HomePreview copy={copy} locale={locale} />
        <HomeFeatures copy={copy} locale={locale} />
        <HomePro copy={copy} />
        <HomeSpecs copy={copy} lang={lang} roadmap={loaded ? roadmapItems : undefined} />
        <HomeDownload copy={copy} lang={lang} onDownload={download} />
        <HomeReleases copy={copy} lang={lang} />
        <HomeDonate
          copy={copy}
          lang={lang}
          tier={tier}
          onSelectTier={setTier}
          onOpenQris={() => setQrisOpen(true)}
          onOpenProof={showProof}
          milestone={milestone}
          supporters={supporters}
        />

        {proofOpen && (
          <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
            <DonorConnectPanel
              lang={lang}
              selectedTier={tier}
              supporters={supporters}
              formOpen
              onToggleForm={() => setProofOpen(false)}
            />
          </section>
        )}
      </main>

      <SiteFooter lang={lang} />

      <div onClickCapture={catchProofLink}>
        <PostDownloadModal
          open={thanksOpen}
          onClose={() => setThanksOpen(false)}
          lang={lang}
          selectedTier={tier}
          onSelectTier={setTier}
        />
        <QrisModal
          open={qrisOpen}
          onClose={() => setQrisOpen(false)}
          lang={lang}
          selectedTier={tier}
        />
      </div>
    </div>
  );
}
