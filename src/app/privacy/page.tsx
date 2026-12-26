import type { Metadata } from "next";
import { PrivacyPolicyPage } from "@/components/PrivacyPolicyPage";

export const metadata: Metadata = {
  alternates: {
    canonical: "/privacy/",
  },
  title: "Privacy Policy",
  description:
    "Privacy Policy for Wizzly & Wizzly Pro covering local-first Windows desktop processing, anonymous SHA-256 device licensing, Ed25519 offline tokens, Microsoft Store & Web payments, and optional third-party services.",
};

export default function PrivacyRoutePage() {
  return <PrivacyPolicyPage />;
}
