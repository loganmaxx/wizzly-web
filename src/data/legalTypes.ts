export interface LegalBullet {
  label?: string;
  text: string;
  subItems?: string[];
}

export interface LegalSection {
  title: string;
  intro?: string[];
  bullets?: LegalBullet[];
  ordered?: LegalBullet[];
  note?: {
    label: string;
    text: string;
  };
  outro?: string[];
  links?: Array<{ label: string; href: string }>;
}

export interface LegalDocument {
  badge: string;
  heading: string;
  updatedLabel: string;
  updatedDate: string;
  appLabel: string;
  appValue: string;
  websiteLabel: string;
  intro: string;
  sections: LegalSection[];
  crossLinkPrompt: string;
  crossLinkLabel: string;
  contactEmailLabel: string;
  contactTelegramLabel: string;
}
