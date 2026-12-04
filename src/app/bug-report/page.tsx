import type { Metadata } from "next";
import { BugReportPage } from "@/components/BugReportPage";

export const metadata: Metadata = {
  title: "Bug Report",
  description:
    "Report bugs or issues in Wizzly directly to the developer so they can be tracked and fixed.",
};

export default function BugReportRoutePage() {
  return <BugReportPage />;
}
