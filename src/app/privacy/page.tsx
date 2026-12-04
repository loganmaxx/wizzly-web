import type { Metadata } from "next";
import { PrivacyPolicyPage } from "@/components/PrivacyPolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Wizzly Privacy Policy covering local-first Windows desktop storage, minimal LRCLIB lyrics lookup, and website forms.",
};

export default function PrivacyRoutePage() {
  return <PrivacyPolicyPage />;
}
