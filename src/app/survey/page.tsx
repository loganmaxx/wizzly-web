import type { Metadata } from "next";
import { SurveyPage } from "@/components/SurveyPage";

export const metadata: Metadata = {
  title: "Wizzly Pro Survey",
  description:
    "Share feedback on Wizzly Pro (7-Day Free Trial, no credit card, no auto-charge; Lifetime for 2 devices) while keeping Wizzly v1.0.0 Core features free forever.",
};

export default function SurveyRoutePage() {
  return <SurveyPage />;
}
