import type { Metadata } from "next";
import { FaqJsonLd } from "@/components/JsonLd";
import { WizzlyLanding } from "@/components/WizzlyLanding";
import { homeMetadata } from "@/lib/homeMetadata";

export const metadata: Metadata = homeMetadata("id");

/** The home page in Indonesian for search engines, which read "/" in English. */
export default function IndonesianHomePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="id"' }} />
      <FaqJsonLd lang="id" />
      <WizzlyLanding pageLang="id" />
    </>
  );
}
