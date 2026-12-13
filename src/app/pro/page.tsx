import type { Metadata } from "next";
import { ProCheckoutPage } from "@/components/ProCheckoutPage";

export const metadata: Metadata = {
  title: "Wizzly Pro",
  description:
    "Upgrade to Wizzly Pro Lifetime (2 Windows PCs) — Simultaneous Multi-Monitor Dock & Dynamic Island, macOS-Style Top Menu Bar, Window Tiling Manager, and Dock App Folders.",
};

export default function ProRoutePage() {
  return <ProCheckoutPage />;
}
