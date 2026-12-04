import type { Metadata } from "next";
import { TutorialPage } from "@/components/TutorialPage";

export const metadata: Metadata = {
  title: "Tutorials & Guides",
  description:
    "Step-by-step tutorials and common setup guides for Wizzly on Windows 10 & 11 (English & Bahasa Indonesia).",
};

export default function TutorialRoutePage() {
  return <TutorialPage />;
}
