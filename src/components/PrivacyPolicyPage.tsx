"use client";

import React from "react";
import { LegalDocumentPage } from "@/components/LegalDocumentPage";
import { PRIVACY_POLICY_DOCS } from "@/data/privacyPolicyData";

export function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      variant="privacy"
      docs={PRIVACY_POLICY_DOCS}
      crossLinkHref="/terms"
    />
  );
}
