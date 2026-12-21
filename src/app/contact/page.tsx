import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Wizzly support for Pro license keys, key redemption issues, payment assistance, or general inquiries via Email, Threads, or Telegram.",
};

export default function ContactRoutePage() {
  return <ContactPage />;
}
