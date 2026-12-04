import type { Metadata } from "next";
import { SurveyPage } from "@/components/SurveyPage";

export const metadata: Metadata = {
  title: "Wizzly Pro Survey",
  description:
    "Help shape Wizzly Pro (Dual-Monitor Dock & Notch, ~$3.99 Lifetime for 2 devices) while keeping current v0.1.4 features free forever.",
};

export default function SurveyRoutePage() {
  return <SurveyPage />;
}
