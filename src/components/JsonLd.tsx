import { getHomeCopy } from "@/components/home/homeCopy";
import { GOOGLE_CALENDAR_FAQ } from "@/data/googleCalendarData";
import { WIZZLY_META } from "@/data/wizzlyData";
import { tr, type Lang } from "@/lib/i18n";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: WIZZLY_META.name,
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "UtilitiesApplication",
    softwareVersion: WIZZLY_META.version,
    fileSize: WIZZLY_META.installerSize,
    description:
      "A Notch, a Dock, Spotlight, and 13 desktop widgets for Windows 10 and 11, drawn natively with Rust and Direct2D. The core is free, and Wizzly Pro has a 7-day trial without a credit card.",
    url: WIZZLY_META.siteUrl,
    downloadUrl: WIZZLY_META.downloadUrl,
    sameAs: [WIZZLY_META.githubUrl, WIZZLY_META.msStoreUrl],
    image: `${WIZZLY_META.siteUrl}/images/wizzly-icon.png`,
    author: {
      "@type": "Person",
      name: "Adrian",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Dock on the left, bottom, or right of the screen, with the Genie effect",
      "Notch with music controls, word-by-word lyrics, notifications, and a focus timer",
      "13 desktop widgets, including calendar, weather, prayer times, notes, habits, and photos",
      "Spotlight search for apps, files, calculations, and unit conversion",
      "Wizzly Drop file transfer between phone and PC over Wi-Fi",
      "Wizzly Pro: window tiling, workspaces, multiple monitors, top menu bar, and Dock folders",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/** The questions of the home page, word for word as the page shows them. */
export function FaqJsonLd({ lang }: { lang: Lang }) {
  const questions = [
    ...getHomeCopy(lang).download.faq,
    ...GOOGLE_CALENDAR_FAQ.map((item): [string, string] => [tr(item.q, lang), tr(item.a, lang)]),
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: questions.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
