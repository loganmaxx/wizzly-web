"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { COFFEE_TIERS } from "@/data/wizzlyData";
import { DonorConnectPanel } from "@/components/DonorConnectPanel";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PostDownloadModal, QrisModal } from "@/components/SupportSection";
import { getHomeCopy } from "@/components/home/homeCopy";
import { HomeDonate } from "@/components/home/HomeDonate";
import { HomeFeatures } from "@/components/home/HomeFeatures";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeDownload, HomeQuestions } from "@/components/home/HomeInfo";
import { HomePro } from "@/components/home/HomePro";
import { HomeRam } from "@/components/home/HomeRam";
import { HomeReleases } from "@/components/home/HomeReleases";
import { SECTION } from "@/components/home/HomeParts";
import { useEntrances } from "@/components/home/motion";
import { getLanguageMeta, type Lang } from "@/lib/i18n";
import { useSiteLang } from "@/lib/sitePreferences";
import { useWizzlyLiveData } from "@/lib/wizzlyLive";

/** With `pageLang`, the page is in that language for everyone, whatever the browser prefers. */
export function WizzlyLanding({ pageLang }: { pageLang?: Lang }) {
  const { lang, setLang } = useSiteLang(pageLang ?? "en", Boolean(pageLang));
  const router = useRouter();
  const selectLang = (next: Lang) => {
    setLang(next);
    if ((next === "id") !== (pageLang === "id")) router.push(next === "id" ? "/id/" : "/", { scroll: false });
  };
  const locale = getLanguageMeta(lang).localeTag;
  const mainRef = useRef<HTMLElement>(null);
  useEntrances(mainRef);
  const copy = getHomeCopy(lang);
  const { milestone, supporters } = useWizzlyLiveData();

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
      <SiteHeader lang={lang} onSelectLang={selectLang} />

      <main ref={mainRef} className="relative flex flex-col">
        <HomeHero copy={copy} lang={lang} locale={locale} onDownload={download} />
        <HomeFeatures copy={copy} locale={locale} />
        <HomeRam copy={copy} locale={locale} />
        <HomePro copy={copy} lang={lang} />
        <HomeQuestions copy={copy} lang={lang} />
        <HomeReleases copy={copy} lang={lang} locale={locale} />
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
          <section className="bg-[var(--band-clean)] pb-8">
            <div className={SECTION}>
              <DonorConnectPanel
                lang={lang}
                selectedTier={tier}
                supporters={supporters}
                formOpen
                onToggleForm={() => setProofOpen(false)}
              />
            </div>
          </section>
        )}

        <HomeDownload copy={copy} locale={locale} onDownload={download} />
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
