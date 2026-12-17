import type { Metadata } from "next";
import { TutorialPage } from "@/components/TutorialPage";

export const metadata: Metadata = {
  title: "Wiki & Q&A",
  alternates: {
    canonical: "/tutorial/",
  },
  description:
    "Official Wizzly Wiki, Q&A, shortcut cheat sheets, and step-by-step tutorials for Windows 10 & 11.",
};

export default function WikiRoutePage() {
  return <TutorialPage />;
}
