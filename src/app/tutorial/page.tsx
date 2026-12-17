import type { Metadata } from "next";
import { TutorialPage } from "@/components/TutorialPage";

export const metadata: Metadata = {
  title: "Wiki, Q&A & Tutorials",
  description:
    "Official Wizzly Wiki, Q&A, shortcut cheat sheets, and step-by-step tutorials for Spotlight, Fullscreen Exceptions, Multi-Window CAD/MDI, Keyboard Layout, Window Tiling, and Workspaces on Windows 10 & 11.",
};

export default function TutorialRoutePage() {
  return <TutorialPage />;
}
