import type { Metadata } from "next";
import { ProCheckoutPage } from "@/components/ProCheckoutPage";

export const metadata: Metadata = {
  title: "Wizzly Pro",
  description:
    "Try Wizzly Pro free for 7 days (no credit card required, no charge when it ends) or unlock Lifetime access for 2 Windows PCs — Simultaneous Multi-Monitor Dock & Dynamic Island, macOS-Style Top Menu Bar, Window Tiling Manager, Workspaces, Quick Convert, and Dock App Folders.",
};

export default function ProRoutePage() {
  return <ProCheckoutPage />;
}
