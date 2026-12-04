import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Wizzly, its local-first Windows architecture, core philosophy, and attributions including LRCLIB.",
};

export default function AboutRoutePage() {
  return <AboutPage />;
}
