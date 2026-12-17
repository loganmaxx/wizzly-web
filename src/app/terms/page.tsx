import type { Metadata } from "next";
import { TermsConditionsPage } from "@/components/TermsConditionsPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions for Wizzly & Wizzly Pro covering Free vs Pro features, 7-Day Free Trial, Web & Microsoft Store lifetime licenses, 2-PC limit, and refund policy.",
};

export default function TermsRoutePage() {
  return <TermsConditionsPage />;
}
