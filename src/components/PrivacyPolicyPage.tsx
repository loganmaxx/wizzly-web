"use client";

import React from "react";
import { LegalDocumentPage } from "@/components/LegalDocumentPage";
import { withGoogleCalendar } from "@/data/googleCalendarData";
import { PRIVACY_POLICY_DOCS } from "@/data/privacyPolicyData";

const DOCS = withGoogleCalendar(PRIVACY_POLICY_DOCS);

export function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      variant="privacy"
      docs={DOCS}
      crossLinkHref="/terms"
    />
  );
}
