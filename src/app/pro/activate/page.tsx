import type { Metadata } from "next";
import { ProActivatePage } from "@/components/ProActivatePage";

export const metadata: Metadata = {
  title: "Activate Wizzly Pro",
  description:
    "Activate your Wizzly Pro license directly through your browser and get a signed activation token locked to your Windows PC.",
};

export default function ProActivateRoutePage() {
  return <ProActivatePage />;
}
