"use client";

import React from "react";
import { LegalDocumentPage } from "@/components/LegalDocumentPage";
import { TERMS_CONDITIONS_DOCS } from "@/data/termsConditionsData";

export function TermsConditionsPage() {
  return (
    <LegalDocumentPage
      variant="terms"
      docs={TERMS_CONDITIONS_DOCS}
      crossLinkHref="/privacy"
    />
  );
}
