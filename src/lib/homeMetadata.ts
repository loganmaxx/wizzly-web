import type { Metadata } from "next";
import { WIZZLY_META } from "@/data/wizzlyData";

/** Address of the home page in each language that has its own. */
export const HOME_URLS = { en: "/", id: "/id/", "x-default": "/" };

const TEXT = {
  en: {
    title: "Wizzly: a Notch and Dock for Windows 10 and 11",
    description:
      "Free Notch, Dock, Spotlight, and 13 desktop widgets for Windows. Control music with lyrics, run a focus timer, and get files from your phone. No ads.",
    locale: "en_US",
    other: "id_ID",
    cover: "The Wizzly Notch playing music, a habit widget, and the Dock on a Windows desktop",
  },
  id: {
    title: "Wizzly: Notch dan Dock untuk Windows 10 dan 11",
    description:
      "Notch, Dock, Spotlight, dan 13 widget desktop gratis untuk Windows. Atur lagu dengan lirik, jalankan timer fokus, dan terima file dari HP. Tanpa iklan.",
    locale: "id_ID",
    other: "en_US",
    cover: "Notch Wizzly memutar musik, widget kebiasaan, dan Dock di desktop Windows",
  },
};

export function homeMetadata(lang: "en" | "id"): Metadata {
  const { title, description, locale, other, cover } = TEXT[lang];
  const image = { url: "/images/og-cover.jpg", width: 1200, height: 630, type: "image/jpeg", alt: cover };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: HOME_URLS[lang], languages: HOME_URLS },
    openGraph: {
      type: "website",
      locale,
      alternateLocale: [other],
      url: `${WIZZLY_META.siteUrl}${HOME_URLS[lang]}`,
      siteName: "Wizzly",
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
