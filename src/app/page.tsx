import type { Metadata } from "next";
import { FaqJsonLd } from "@/components/JsonLd";
import { WizzlyLanding } from "@/components/WizzlyLanding";
import { homeMetadata } from "@/lib/homeMetadata";

export const metadata: Metadata = homeMetadata("en");

/**
 * Sends Indonesian visitors to "/id/" before anything shows, so the page does not
 * change language in front of them. The choice from the language menu comes first.
 */
const TO_INDONESIAN = `(function(){try{var l=localStorage.getItem("wizzly_lang")||navigator.language||"";if(/^id/i.test(l)){location.replace("/id/"+location.search+location.hash);}}catch(e){}})();`;

export default function HomePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: TO_INDONESIAN }} />
      <FaqJsonLd lang="en" />
      <WizzlyLanding />
    </>
  );
}
